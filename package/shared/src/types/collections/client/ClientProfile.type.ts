import { Profile } from "../index.type";

export interface ClientProfile extends Profile.BaseProfile {
	details: Profile.ProfileDetails;
	role: Profile.Role.User;
	primaryHealthGoal?: string;
}
