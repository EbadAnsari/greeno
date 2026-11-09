import { Profile } from "@shared/types";
import { useProfile } from "../Profile.store";

export function useAdminProfile() {
	const {
		user,
		profile,
		loading,
		logOut,
		updateProfile: updateAdminProfile,
	} = useProfile();

	if (!user || !profile) throw new Error("Hook used after authentication");
	else if (profile.role !== Profile.Role.Admin)
		throw new Error("Hook only for Client Admin");

	return { user, profile, loading, logOut, updateAdminProfile };
}
