import {
	AssignmentType,
	DeliveryBoyType,
	DocIDSchema,
	OrderType,
	RemoveAssignmentPayload,
	RemoveAssignmentResponse,
	VehicleType,
} from "@shared/types";
import { serverConfig } from "@utils/config";
import { ServerError } from "@utils/error/error.utils";
import {
	assignmentCollection,
	deliveryBoyCollection,
	orderCollection,
	vehicleCollection,
} from "@utils/firestore.utils";
import { runTransaction } from "@utils/transaction";
import { verifyAdmin } from "@utils/verifyAdmin.utils";
import { logger } from "firebase-functions";
import { onCall } from "firebase-functions/https";

export const removeAssignment = onCall<
	RemoveAssignmentPayload,
	RemoveAssignmentResponse
>(serverConfig, async (request) => {
	await verifyAdmin(request.auth);

	const result = DocIDSchema.safeParse(request.data.aid);

	if (result.error)
		throw ServerError.invalidArgument(result.error.issues[0].message);

	const assignmentToDeleteDocRef = assignmentCollection.doc(result.data);

	runTransaction(async (tx) => {
		const assignmentToDeleteData = (
			await tx.get(assignmentToDeleteDocRef)
		).data();

		if (!assignmentToDeleteData)
			throw ServerError.notFound("Assignment not found.");
		else if (
			assignmentToDeleteData.status ===
			AssignmentType.Status.OutForDelivery
		)
			throw ServerError.permissionDenied(
				"Delivery Boy is out for the delivery.",
			);

		logger.debug(assignmentToDeleteData);

		assignmentToDeleteData.orders.forEach(({ oid }) =>
			orderCollection.update(oid, {
				status: OrderType.Status.Preparing,
			}),
		);

		vehicleCollection.update(assignmentToDeleteData.deliveryVehicle.vid, {
			availability: VehicleType.Availability.Available,
		});

		if (assignmentToDeleteData.deliveryBoy)
			deliveryBoyCollection.update(
				assignmentToDeleteData.deliveryBoy.uid,
				{
					availability: DeliveryBoyType.Availability.Assigned,
				},
			);

		assignmentToDeleteDocRef.delete();
	});
	return { success: true };
});
