import {
	AssignVehicleForDeliveryPayload,
	AssignVehicleForDeliveryResponse,
} from "@shared/types";
import { serverConfig } from "@utils/config";
import { assignmentCollection } from "@utils/firestore.utils";
import { Sanitize } from "@utils/sanitize/index.sanitize";
import { runTransaction } from "@utils/transaction";
import { verifyAdmin } from "@utils/verifyAdmin.utils";
import { onCall } from "firebase-functions/https";

export const assignVehicleForDelivery = onCall<
	AssignVehicleForDeliveryPayload,
	AssignVehicleForDeliveryResponse
>(serverConfig, async (request) => {
	await verifyAdmin(request.auth);

	const assign = Sanitize.Assign(request.data.assignmentPayload);

	const assignmentDocRef = assignmentCollection.doc();

	runTransaction(async (tx) => {
		tx.set(assignmentDocRef, {
			...assign,
			aid: assignmentDocRef.id,
		});
	});

	return { success: true };
});
