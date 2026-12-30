import {
	AssignmentType,
	CreateAssignmentPayload,
	CreateAssignmentResponse,
	VehicleType,
} from "@shared/types";
import { serverConfig } from "@utils/config";
import {
	assignmentCollection,
	vehicleCollection,
} from "@utils/firestore.utils";
import { Sanitize } from "@utils/sanitize/index.sanitize";
import { runTransaction } from "@utils/transaction";
import { verifyAdmin } from "@utils/verifyAdmin.utils";
import { onCall } from "firebase-functions/https";

export const createAssignment = onCall<
	CreateAssignmentPayload,
	CreateAssignmentResponse
>(serverConfig, async (request) => {
	await verifyAdmin(request.auth);

	const assign = Sanitize.Assign(request.data.assignment);

	const assignmentDocRef = assignmentCollection.doc();
	const vehicleCollectionDocRef = vehicleCollection.doc(
		assign.deliveryVehicle.vid,
	);

	runTransaction(async (tx) => {
		tx.set(assignmentDocRef, {
			...assign,
			orders: [],
			status: AssignmentType.Status.Unassigned,
			aid: assignmentDocRef.id,
		});

		tx.update(vehicleCollectionDocRef, {
			availability: VehicleType.Availability.Assigned,
		});
	});

	return { success: true };
});
