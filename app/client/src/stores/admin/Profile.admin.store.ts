import { Profile } from "@shared/types";
import { useProfile } from "../Profile.store";

export function useAdminProfile() {
	const {
		user,
		profile,
		loading,
		updateProfile: updateAdminProfile,
	} = useProfile<Profile.Admin>();

	if (!user || !profile) throw new Error("Hook used after authentication");
	else if (profile.type !== Profile.Type.Admin)
		throw new Error("Hook only for Client Admin");

	return { user, profile, loading, updateAdminProfile };
}
