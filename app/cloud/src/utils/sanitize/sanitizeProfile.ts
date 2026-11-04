import { ClientProfile } from "@shared/types/src/types/collections/client/Profile.type";
import { ServerError } from "@utils/error/error.utils";

export function sanitizeProfile(payload: unknown): Partial<ClientProfile> {
	if (!payload || typeof payload !== "object")
		throw ServerError.invalidArgument("Profile payload must be an object.");

	const data = payload as Record<string, any>;
	const sanitized: Partial<ClientProfile> = {};

	if (data.fullName !== undefined) {
		if (typeof data.fullName !== "string" || !data.fullName.trim())
			throw ServerError.invalidArgument("Full name cannot be empty.");
		sanitized.fullName = data.fullName.trim();
	}

	if (data.email !== undefined) sanitized.email = String(data.email).trim();

	if (data.mobileNumber !== undefined)
		sanitized.mobileNumber = String(data.mobileNumber).trim();

	if (data.photoURL !== undefined)
		sanitized.photoURL = String(data.photoURL).trim();

	if (data.dateOfBirth !== undefined)
		sanitized.dateOfBirth = String(data.dateOfBirth).trim();

	if (data.primaryHealthGoal !== undefined)
		sanitized.primaryHealthGoal = String(data.primaryHealthGoal).trim();

	return sanitized;
}
