import {
	AdminProfile,
	AdminProfileSchema,
	DeepPartial,
	UpdateData,
} from "@shared/types";
import { ServerError } from "@utils/error/error.utils";
import { logger } from "firebase-functions";

export function sanitizeAdminProfile(
	adminProfile: UpdateData<AdminProfile>,
): DeepPartial<AdminProfile> {
	const result = AdminProfileSchema.Update.safeParse(adminProfile);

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
