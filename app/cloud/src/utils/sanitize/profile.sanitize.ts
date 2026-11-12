import { Profile, UpdateData } from "@shared/types";
import { ServerError } from "@utils/error/error.utils";

// TODO
// see app/cloud/src/admin/updateAdminProfile.cloud.ts
// Only for admin
export function sanitizeProfile(
	payload: UpdateData<Profile.Profile>,
): Partial<Profile.Profile> {
	if (!payload || typeof payload !== "object")
		throw ServerError.invalidArgument("Profile payload must be an object.");
	else if (payload.role !== Profile.Role.Admin)
		throw ServerError.permissionDenied("Profile payload admin user.");

	// const details: Partial<T["details"]> = { ...payload.details };

	if (payload["details.fullName"] !== undefined) {
		if (
			typeof payload["details.fullName"] !== "string" ||
			!payload["details.fullName"].trim()
		)
			throw ServerError.invalidArgument("Full name cannot be empty.");
		payload["details.fullName"] = payload["details.fullName"].trim();
	}

	if (payload["details.email"] !== undefined)
		payload["details.email"] = String(payload["details.email"]).trim();

	if (payload["details.mobileNumber"] !== undefined)
		payload["details.mobileNumber"] = String(
			payload["details.mobileNumber"],
		).trim();

	// if (details.primaryHealthGoal !== undefined)
	// 	details.primaryHealthGoal = String(details.primaryHealthGoal).trim();

	return {
		createdAt: payload.createdAt,
		role: Profile.Role.Admin,
		uid: payload.uid,
		details: payload.details,
	};
}
