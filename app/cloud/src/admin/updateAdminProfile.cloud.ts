import {
	UpdateAdminProfilePayload,
	UpdateAdminProfileResponse,
} from "@shared/types";
import { serverConfig } from "@utils/config";
import { ServerError } from "@utils/error/error.utils";
import { adminProfileCollection } from "@utils/firestore.utils";
import { Sanitize } from "@utils/sanitize/index.sanitize";
import { verifyAdmin } from "@utils/verifyAdmin.utils";
import { onCall } from "firebase-functions/https";

/**
 * Update Admin Profile (Admin Only)
 */
export const updateAdminProfile = onCall<
	UpdateAdminProfilePayload,
	UpdateAdminProfileResponse
>(serverConfig, async (request) => {
	await verifyAdmin(request.auth);

	const uid = request.auth!.uid;
	const { profile } = request.data || {};
	if (!profile)
		throw ServerError.invalidArgument("Profile payload is required.");

	const sanitized = Sanitize.AdminProfile(profile);

	await adminProfileCollection.update(uid, sanitized);

	return {
		success: true,
		uid,
	};
});
