import { ToggleUserBlockPayload, ToggleUserBlockResponse } from "@shared/types";
import { serverConfig } from "@utils/config";
import { ServerError } from "@utils/error/error.utils";
import { clientProfileCollection } from "@utils/firestore.utils";
import { Sanitize } from "@utils/sanitize/index.sanitize";
import { verifyAdmin } from "@utils/verifyAdmin.utils";
import { onCall } from "firebase-functions/https";

/**
 * Block or unblock a customer (Admin Only)
 */
export const toggleUserBlock = onCall<
	ToggleUserBlockPayload,
	ToggleUserBlockResponse
>(serverConfig, async (request) => {
	await verifyAdmin(request.auth);

	const { uid, isBlocked } = Sanitize.UserBlock(request.data);

	const existingDoc = await clientProfileCollection.get(uid);
	if (!existingDoc.exists)
		throw ServerError.notFound(`User with UID ${uid} does not exist.`);

	await clientProfileCollection.update(uid, {
		"details.isBlocked": isBlocked,
	});

	return {
		success: true,
		uid,
		isBlocked,
	};
});
