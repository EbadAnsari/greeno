import z from "zod";
import { DocIDSchema } from "../../../utils/firestore.utils";
import { AddressSchema, Profile, ProfileSchema } from "../index.type";
import { VehicleType } from "./Vehicle.type";

export namespace DeliveryBoyType {
	export enum Presence {
		Online = "online",
		Offline = "offline",
	}

	export enum Availability {
		Available = "available",
		Assigned = "assigned",
		Unavailable = "unavailable",
		OnDelivery = "on-delivery",
	}
}

export namespace DeliveryBoyProfileSchema {
	export const Location = z
		.object({
			updatedAt: z.any().optional(),
		})
		.extend(
			AddressSchema.Coordinates.pick({
				lat: true,
				lng: true,
			}).shape,
		);

	export const Metrics = z.object({
		totalDeliveries: z.number(),
		rating: z.number(),
		completedToday: z.number(),
		totalEarnings: z.number().optional(),
	});

	export const DrivingLicense = z.object({
		number: z
			.string()
			.trim()
			.toUpperCase()
			.refine(
				(drivingLicenseNumber) =>
					/^[A-Z]{2}[0-9]{2}(19|20)[0-9]{2}[0-9]{7}$/.test(
						drivingLicenseNumber,
					),
				{
					message: "Invalid driving license number",
				},
			),
		wheeler: z.enum(VehicleType.Category),
	});

	export const Create = ProfileSchema.BaseProfile.extend({
		role: z.literal(Profile.Role.DeliveryBoy),
		aid: DocIDSchema.optional(),

		drivingLicense: DrivingLicense,

		presense: z.enum(DeliveryBoyType.Presence),
		availability: z.enum(DeliveryBoyType.Availability),

		metrics: Metrics,

		tracking: z
			.object({
				location: Location,
			})
			.optional(),
	}).strict();

	export const Update = Create.partial()
		.extend(ProfileSchema.UpdateBaseProfile.shape)
		.strict();
}

export namespace DeliveryBoyType {
	export type Location = z.infer<typeof DeliveryBoyProfileSchema.Location>;

	export type Metrics = z.infer<typeof DeliveryBoyProfileSchema.Metrics>;

	export type DrivingLicense = z.infer<
		typeof DeliveryBoyProfileSchema.DrivingLicense
	>;
}

export interface DeliveryBoyProfile extends z.infer<
	typeof DeliveryBoyProfileSchema.Create
> {}
