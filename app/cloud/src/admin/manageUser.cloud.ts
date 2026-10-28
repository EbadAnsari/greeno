import { ToggleUserBlockPayload, ToggleUserBlockResponse } from "@shared/types";
import { serverConfig } from "@utils/config";
import { ServerError } from "@utils/error/error.utils";
import { profileCollection } from "@utils/firestore.utils";
import { Sanitize } from "@utils/sanitize";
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

	const sanitized = Sanitize.UserBlock(request.data);

	const existingDoc = await profileCollection.get(sanitized.uid);
	if (!existingDoc.exists)
		throw ServerError.notFound(
			`User with UID ${sanitized.uid} does not exist.`,
		);

	await profileCollection.update(sanitized.uid, {
		isBlocked: sanitized.isBlocked,
	});

	return {
		success: true,
		uid: sanitized.uid,
		isBlocked: sanitized.isBlocked,
	};
});
