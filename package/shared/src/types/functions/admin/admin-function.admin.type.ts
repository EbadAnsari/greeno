import { AdminProfile } from "../../collections/admin";
import { Response } from "../index.function.type";

export interface UpdateAdminProfilePayload {
	profile: Partial<AdminProfile>;
}
export interface UpdateAdminProfileResponse extends Response {}
