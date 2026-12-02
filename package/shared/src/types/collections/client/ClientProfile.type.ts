import { z } from "zod";
import { Profile } from "../index.type";

export namespace ClientProfileSchema {
	export const Create = Profile.BaseProfileSchema.extend({
		role: z.literal(Profile.Role.User),
		primaryHealthGoal: z
			.string()
			.min(2, "Invalid Primary Haelth Goal")
			.optional(),
	}).strict();

	export const Update = Create.partial()
		.extend(Profile.UpdateBaseProfileSchema.shape)
		.strict();
}

export type CreateClientProfile = z.infer<typeof ClientProfileSchema.Create>;
export type UpdateClientProfile = z.infer<typeof ClientProfileSchema.Update>;

export interface ClientProfile extends z.infer<
	typeof ClientProfileSchema.Create
> {}
