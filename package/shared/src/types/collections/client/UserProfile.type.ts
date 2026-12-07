import { z } from "zod";
import { DocIDSchema } from "../../../utils/firestore.utils";
import { Profile, ProfileSchema } from "../index.type";

export namespace UserProfileSchema {
	export const Create = ProfileSchema.BaseProfile.extend({
		role: z.literal(Profile.Role.User),
		primaryHealthGoal: z
			.string()
			.min(2, "Invalid Primary Haelth Goal")
			.optional(),
	}).strict();

	export const Update = z.deepPartial(Create)
		.extend({ uid: DocIDSchema })
		.nonempty({
			uid: true,
		})
		.strict();
}

export type CreateUserProfile = z.infer<typeof UserProfileSchema.Create>;
export type UpdateUserProfile = z.infer<typeof UserProfileSchema.Update>;

export interface UserProfile extends z.infer<typeof UserProfileSchema.Create> { }
