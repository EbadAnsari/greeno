import {
	AssignDeliveryBoyForAssignmentPayload,
	AssignDeliveryBoyForAssignmentResponse,
	AssignmentType,
	DeliveryBoyType,
	DocIDSchema,
	Profile,
} from "@shared/types";
import { serverConfig } from "@utils/config";
import { ServerError } from "@utils/error/error.utils";
import {
	assignmentCollection,
	deliveryBoyCollection,
} from "@utils/firestore.utils";
import { runTransaction } from "@utils/transaction";
import { verifyAdmin } from "@utils/verifyAdmin.utils";
import { onCall } from "firebase-functions/https";
import { z } from "zod";

const AssignDeliveryBoyPayloadSchema = z.object({
	aid: DocIDSchema,
	uid: DocIDSchema,
});

export const assignDeliveryBoyForAssignment = onCall<
	AssignDeliveryBoyForAssignmentPayload,
	AssignDeliveryBoyForAssignmentResponse
>(serverConfig, async (request) => {
	await verifyAdmin(request.auth);

	const result = AssignDeliveryBoyPayloadSchema.safeParse(request.data);
	if (!result.success) {
		throw ServerError.invalidArgument(result.error.issues[0].message);
	}

	const { aid, uid } = result.data;
	const assignmentRef = assignmentCollection.doc(aid);
	const boyRef = deliveryBoyCollection.doc(uid);

	await runTransaction(async (tx) => {
		const [assignmentSnap, boySnap] = await Promise.all([
			tx.get(assignmentRef),
			tx.get(boyRef),
		]);

		const assignmentData = assignmentSnap.data();
		if (!assignmentData)
			throw ServerError.notFound("Assignment not found.");

		if (
			assignmentData.deliveryBoy ||
			assignmentData.status !== AssignmentType.Status.Unassigned
		)
			throw ServerError.failedPrecondition(
				`Cannot assign delivery boy to an assignment with status "${assignmentData.status}".`,
			);

		const boyData = boySnap.data();
		if (!boyData || boyData.role !== Profile.Role.DeliveryBoy)
			throw ServerError.notFound("Delivery boy not found.");

		if (boyData.details.isBlocked)
			throw ServerError.failedPrecondition(
				"Delivery boy account is blocked.",
			);

		if (boyData.presense !== DeliveryBoyType.Presence.Online)
			throw ServerError.failedPrecondition("Delivery boy is offline.");

		if (boyData.availability !== DeliveryBoyType.Availability.Available)
			throw ServerError.failedPrecondition(
				`Delivery boy is currently "${boyData.availability}".`,
			);

		if (
			boyData.drivingLicense.wheeler !==
			assignmentData.deliveryVehicle.category
		)
			throw ServerError.failedPrecondition(
				"Delivery boy license does not match vehicle category.",
			);

		tx.update(boyRef, {
			availability: DeliveryBoyType.Availability.Assigned,
			aid: assignmentRef.id,
		});

		tx.update(assignmentRef, {
			status: AssignmentType.Status.Assigned,
			deliveryBoy: {
				uid: boyData.uid,
				details: boyData.details,
			},
		});
	});

	return { success: true };
});
