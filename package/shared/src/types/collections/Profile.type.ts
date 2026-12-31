import { z } from "zod";
import { DocIDSchema } from "../../utils/firestore.utils";
import { AdminProfile } from "./admin/AdminProfile.type";
import { UserProfile } from "./client/UserProfile.type";
import { DeliveryBoyProfile } from "./delivery/DeliveryBoyProfile.type";

export namespace ProfileSchema {
	export const Details = z.object({
		fullName: z.string().min(1, "Full name is required"),
		mobileNumber: z.string().min(10).max(15),

		email: z.email("Invalid email address"),
		emailVerified: z.boolean(),

		photoUrl: z.url().optional(),

		isBlocked: z.boolean(),
	});

	export const BaseProfile = z.object({
		uid: DocIDSchema,
		createdAt: z.any(),
		details: Details,
	});

	export const UpdateBaseProfile = BaseProfile.extend({
		details: Details.partial(),
	})
		.partial()
		.required({ uid: true });
}

export namespace Profile {
	export enum Role {
		DeliveryBoy = "delivery-boy",
		User = "user",
		Admin = "admin",
	}

	export interface ProfileDetails extends z.infer<
		typeof ProfileSchema.Details
	> {}

	export type Profile = UserProfile | AdminProfile | DeliveryBoyProfile;
}
