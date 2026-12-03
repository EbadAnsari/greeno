import { z } from "zod";
import { Profile, ProfileSchema } from "../index.type";

export namespace AdminProfileSchema {
	export const Create = ProfileSchema.BaseProfile.extend({
		role: z.literal(Profile.Role.Admin),
	}).strict();

	export const Update = Create.partial()
		.extend(ProfileSchema.UpdateBaseProfile.shape)
		.strict();
}

export type CreateAdminProfile = z.infer<typeof AdminProfileSchema.Create>;
export type UpdateAdminProfile = z.infer<typeof AdminProfileSchema.Update>;

export interface AdminProfile extends z.infer<
	typeof AdminProfileSchema.Create
> {}
