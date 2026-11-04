import { Profile } from "../index.type";

export interface ClientProfile extends Profile.BaseProfile {
	type: Profile.Type.Client;
	primaryHealthGoal?: string;

	// TODO either delivery boy or admin
	emailVarified: boolean;
}
