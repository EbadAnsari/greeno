import { Profile } from "@shared/types";
import {
	documentFound,
	ServerError,
	userAuthenticated,
} from "@utils/error/error.utils";
import { profileCollection } from "@utils/firestore.utils";
import { getAuth } from "firebase-admin/auth";
import { AuthData } from "firebase-functions/tasks";

export async function verifyAdmin(auth: AuthData | undefined): Promise<void> {
	// TODO manage this customClaims
	userAuthenticated(auth);

	const user = await getAuth().getUser(auth.uid);
	if (!user.customClaims?.admin) {
		const adminProfile = (await profileCollection.get(auth.uid)).data();
		documentFound(adminProfile, "User profile");
		if (adminProfile.role !== Profile.Role.Admin)
			throw ServerError.permissionDenied("Admin only");
	}
}
