import { FirestoreWrapper } from "@services";
import { ClientProfile, Collections, Profile, UpdateData } from "@shared/types";
import { useProfile } from "../Profile.store";

export const clientProfileCollection = new FirestoreWrapper(
	Collections.ClientProfile,
);

export function useClientProfile() {
	const { user, profile, logOut, createProfile, updateProfile } =
		useProfile();

	if (!user || !profile) throw new Error("Hook used after authentication");
	else if (profile.role !== Profile.Role.User)
		throw new Error("Hook only for Client Profile");

	return {
		user,
		profile,
		logOut,
		createProfile,
		updateClientProfile(profile: UpdateData<ClientProfile>) {
			updateProfile(clientProfileCollection, profile);
		},
	};
}
