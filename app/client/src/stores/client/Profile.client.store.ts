import { UpdateData } from "@services";
import { Profile } from "@shared/types";
import { useProfile } from "../Profile.store";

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
		updateClientProfile(profile: UpdateData<Profile.Client>) {
			updateProfile(profile);
		},
	};
}
