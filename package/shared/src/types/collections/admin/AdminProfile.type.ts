import { z } from "zod";
import { Profile } from "../index.type";

export namespace AdminProfileSchema {
	export const Create = Profile.BaseProfileSchema.extend({
		role: z.literal(Profile.Role.Admin),
	}).strict();

	export const Update = Create.partial()
		.extend(Profile.UpdateBaseProfileSchema.shape)
		.strict();
}

export type CreateAdminProfile = z.infer<typeof AdminProfileSchema.Create>;
export type UpdateAdminProfile = z.infer<typeof AdminProfileSchema.Update>;

export interface AdminProfile extends z.infer<
	typeof AdminProfileSchema.Create
> {}
