import { z } from "zod";
import { DocIDSchema } from "../../utils/firestore.utils";
import { AdminProfile } from "./admin/AdminProfile.type";
import { ClientProfile } from "./client/ClientProfile.type";
import { DeliveryBoyProfile } from "./delivery/DeliveryBoyProfile.type";

export namespace Profile {
	export enum Role {
		DeliveryBoy = "delivery-boy",
		User = "user",
		Admin = "admin",
	}

	export const ProfileDetailsSchema = z.object({
		fullName: z.string().min(1, "Full name is required"),
		mobileNumber: z.string().min(10).max(15),

		email: z.email("Invalid email address"),
		emailVerified: z.boolean(),

		isBlocked: z.boolean(),
	});

	export interface ProfileDetails extends z.infer<
		typeof ProfileDetailsSchema
	> {}

	export const BaseProfileSchema = z.object({
		uid: DocIDSchema,
		createdAt: z.any(),
		details: ProfileDetailsSchema,
	});

	export const UpdateBaseProfileSchema = BaseProfileSchema.extend({
		details: Profile.ProfileDetailsSchema.partial(),
	})
		.partial()
		.required({ uid: true });

	export interface BaseProfile extends z.infer<typeof BaseProfileSchema> {}

	export interface Client extends ClientProfile {}

	export type Profile = Client | AdminProfile | DeliveryBoyProfile;
}
