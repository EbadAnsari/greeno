import { ChangeUserRolePayload, Profile } from "@shared/types";
import { USER_ROLE_UPDATE_SECRET } from "@utils/config";
import { ServerError } from "@utils/error/error.utils";
import { clientProfileCollection } from "@utils/firestore.utils";

export async function sanitizeUserRole(payload: ChangeUserRolePayload) {
	const { secret, targetUid, roleToSet: updateRole } = payload;
	if (!secret || typeof secret !== "string")
		throw ServerError.invalidArgument("Secret key is required.");

	// updateRole should Client, Admin, Delivery Boy only
	if (!Object.values(Profile.Role).includes(updateRole))
		throw ServerError.invalidArgument("Invalid user type provided.");

	const trimmedSecret = secret.trim();

	// Validate 16-character alphanumeric key format
	const isValidKeyFormat = /^[A-Za-z0-9]{16}$/.test(trimmedSecret);
	if (!isValidKeyFormat)
		throw ServerError.invalidArgument(
			"Admin key must be exactly 16 alphanumeric characters.",
		);
	if (trimmedSecret !== USER_ROLE_UPDATE_SECRET.value())
		throw ServerError.permissionDenied("Invalid admin invitation key.");

	// Target user exist
	const targetUidDocument = await clientProfileCollection.get(targetUid);
	const profile = targetUidDocument.data();
	if (!profile)
		throw ServerError.notFound(
			`Profile for user ${targetUid} does not exist. Please set up a profile first.`,
		);

	if (updateRole !== Profile.Role.DeliveryBoy) return { ...payload, profile };

	const { drivingLicense } = payload;

	if (typeof drivingLicense.number !== "string")
		throw ServerError.invalidArgument("Invalid driving license number.");

	return { ...payload, profile };
}
