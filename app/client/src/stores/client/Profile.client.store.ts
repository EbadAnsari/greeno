import { Profile } from "@shared/types";
import { useProfile } from "../Profile.store";

export function useClientProfile() {
	const { user, profile, logOut } = useProfile<Profile.Client>();
	if (!user || !profile) throw new Error("Hook used after authentication");
	else if (profile.type !== Profile.Type.Client)
		throw new Error("Hook only for Client Profile");

	return { user, profile, logOut };
}
