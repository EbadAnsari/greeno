import {
	AssignmentType,
	DeliveryBoyType,
	DocIDSchema,
	RemoveDeliveryBoyFromAssignmentPayload,
	RemoveDeliveryBoyFromAssignmentResponse,
} from "@shared/types";
import { serverConfig } from "@utils/config";
import { ServerError } from "@utils/error/error.utils";
import {
	assignmentCollection,
	deliveryBoyCollection,
} from "@utils/firestore.utils";
import { runTransaction } from "@utils/transaction";
import { verifyAdmin } from "@utils/verifyAdmin.utils";
import { FieldValue } from "firebase-admin/firestore";
import { onCall } from "firebase-functions/https";
import { z } from "zod";

const RemoveDeliveryBoyPayloadSchema = z.object({
	aid: DocIDSchema,
});

export const removeDeliveryBoyFromAssignment = onCall<
	RemoveDeliveryBoyFromAssignmentPayload,
	RemoveDeliveryBoyFromAssignmentResponse
>(serverConfig, async (request) => {
	await verifyAdmin(request.auth);

	const result = RemoveDeliveryBoyPayloadSchema.safeParse(request.data);
	if (!result.success) {
		throw ServerError.invalidArgument(result.error.issues[0].message);
	}

	const { aid } = result.data;
	const assignmentRef = assignmentCollection.doc(aid);

	await runTransaction(async (tx) => {
		const assignmentData = (await tx.get(assignmentRef)).data();
		if (!assignmentData)
			throw ServerError.notFound("Assignment not found.");

		if (!assignmentData.deliveryBoy)
			throw ServerError.failedPrecondition(
				"No delivery boy is assigned to this assignment.",
			);

		if (
			assignmentData.status === AssignmentType.Status.PickedUp ||
			assignmentData.status === AssignmentType.Status.OutForDelivery ||
			assignmentData.status === AssignmentType.Status.Delivered ||
			assignmentData.status === AssignmentType.Status.Failed
		)
			throw ServerError.failedPrecondition(
				`Cannot remove delivery boy from an assignment with status "${assignmentData.status}".`,
			);

		const boyRef = deliveryBoyCollection.doc(
			assignmentData.deliveryBoy.uid,
		);
		const boySnap = await tx.get(boyRef);

		if (boySnap.exists) {
			const boyData = boySnap.data();
			const nextAvailability =
				boyData?.presense === DeliveryBoyType.Presence.Online
					? DeliveryBoyType.Availability.Available
					: DeliveryBoyType.Availability.Unavailable;

			tx.update(boyRef, {
				availability: nextAvailability,
				aid: FieldValue.delete() as unknown as undefined,
			});
		}

		tx.update(assignmentRef, {
			status: AssignmentType.Status.Unassigned,
			deliveryBoy: FieldValue.delete(),
		});
	});

	return { success: true };
});
