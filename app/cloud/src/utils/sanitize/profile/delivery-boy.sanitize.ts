import {
	DeepPartial,
	DeliveryBoyProfile,
	DeliveryBoyProfileSchema,
	UpdateData,
} from "@shared/types";
import { ServerError } from "@utils/error/error.utils";
import { logger } from "firebase-functions";

export function sanitizeDeliveryBoyProfile(
	adminProfile: UpdateData<DeliveryBoyProfile>,
): DeepPartial<DeliveryBoyProfile> {
	const result = DeliveryBoyProfileSchema.Update.safeParse(adminProfile);

	if (!result.success) {
		logger.error(
			`Delivery Boy Profile validation failed for: uid #${adminProfile.uid}`,
			{
				issues: result.error.issues.map((issue) => ({
					path: issue.path.join("."),
					message: issue.message,
					code: issue.code,
				})),
			},
		);
		throw ServerError.invalidArgument("Invalid delivery boy profile data");
	}
	return result.data;
}
