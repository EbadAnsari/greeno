import { FirestoreWrapper } from "@services";
import { AdminProfile, Collections, Profile, UpdateData } from "@shared/types";
import { useProfile } from "../Profile.store";

export const adminProfileCollection = new FirestoreWrapper(
	Collections.AdminProfile,
);

export function useAdminProfile() {
	const { user, profile, loading, logOut } = useProfile();

	if (!user || !profile) throw new Error("Hook used after authentication");
	else if (profile.role !== Profile.Role.Admin)
		throw new Error("Hook only for Client Admin");

	async function updateAdminProfile(adminProfile: UpdateData<AdminProfile>) {
		if (!user) return;
		const targetUid = user.uid;
		await adminProfileCollection.updateDoc(targetUid, adminProfile);
	}

	return { user, profile, loading, logOut, updateAdminProfile };
}
