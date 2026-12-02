import {
	AdminProfile,
	ChangeUserRolePayload,
	ChangeUserRoleResponse,
	ClientProfile,
	DeliveryBoyProfile,
	DeliveryBoyType,
	Profile,
} from "@shared/types";
import { auth, serverConfig } from "@utils/config";
import { ServerError, verifySecret } from "@utils/error/error.utils";
import {
	adminProfileCollection,
	clientProfileCollection,
	deliveryBoyCollection,
} from "@utils/firestore.utils";
import { Sanitize } from "@utils/sanitize/index.sanitize";
import { verifyAdmin } from "@utils/verifyAdmin.utils";
import { FieldValue } from "firebase-admin/firestore";
import { onCall } from "firebase-functions/https";

function createClientUser(profile: Profile.Profile): ClientProfile {
	return {
		uid: profile.uid,
		role: Profile.Role.User,
		details: profile.details,

		createdAt: FieldValue.serverTimestamp(),
	};
}

function createAdminUser(profile: Profile.Profile): AdminProfile {
	return {
		uid: profile.uid,
		role: Profile.Role.Admin,
		details: profile.details,

		createdAt: FieldValue.serverTimestamp(),
	};
}

function createdeliveryBoyUser(
	profile: Profile.Profile & Pick<DeliveryBoyProfile, "drivingLicense">,
): DeliveryBoyProfile {
	return {
		uid: profile.uid,
		role: Profile.Role.DeliveryBoy,
		details: profile.details,
		metrics: {
			completedToday: 0,
			rating: 0,
			totalDeliveries: 0,
		},
		presense: DeliveryBoyType.Presence.Offline,
		availability: DeliveryBoyType.Availability.Unavailable,
		drivingLicense: profile.drivingLicense,

		createdAt: FieldValue.serverTimestamp(),
	};
}

/**
 * Cloud Function to change user role using a 16-character alphanumeric key.
 */
export const changeUserRole = onCall<
	ChangeUserRolePayload,
	ChangeUserRoleResponse
>(serverConfig, async (request) => {
	const { uid } = await verifyAdmin(request.auth);
	verifySecret(request.data.secret);

	const { targetUid, ...user } = await Sanitize.UserRole(request.data);

	if (uid === targetUid && user.roleToSet !== Profile.Role.Admin)
		throw ServerError.permissionDenied(
			"You can't revoke admin to your self",
		);

	if (user.roleToSet === Profile.Role.User)
		clientProfileCollection.set(
			user.profile.uid,
			createClientUser(user.profile),
		);
	else if (user.roleToSet === Profile.Role.Admin)
		adminProfileCollection.set(
			user.profile.uid,
			createAdminUser(user.profile),
		);
	else if (user.roleToSet === Profile.Role.DeliveryBoy)
		deliveryBoyCollection.set(
			user.profile.uid,
			createdeliveryBoyUser({
				...user.profile,
				drivingLicense: user.drivingLicense,
			}),
		);

	// Set custom Firebase auth claims for admin authorization
	await auth.setCustomUserClaims(targetUid, {
		admin: true,
		role: user.roleToSet,
	});

	return {
		success: true,
		targetUid,
		role: user.roleToSet,
	};
});
