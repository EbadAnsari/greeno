import { Profile } from "../index.type";

export interface AdminProfile extends Profile.BaseProfile {
	details: Profile.ProfileDetails;
	role: Profile.Role.Admin;
}
