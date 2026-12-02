import {
	ClientProfile,
	ClientProfileSchema,
	DeepPartial,
	UpdateData,
} from "@shared/types";
import { ServerError } from "@utils/error/error.utils";
import { logger } from "firebase-functions";

export function sanitizeClientProfile(
	adminProfile: UpdateData<ClientProfile>,
): DeepPartial<ClientProfile> {
	const result = ClientProfileSchema.Update.safeParse(adminProfile);

	if (!result.success) {
		logger.error(
			`Admin Profile validation failed for: uid #${adminProfile.uid}`,
			{
				issues: result.error.issues.map((issue) => ({
					path: issue.path.join("."),
					message: issue.message,
					code: issue.code,
				})),
			},
		);
		throw ServerError.invalidArgument("Invalid admin profile data");
	}
	return result.data;
}
