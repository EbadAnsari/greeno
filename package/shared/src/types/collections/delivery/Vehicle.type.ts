import z from "zod";

export namespace VehicleType {
	export enum Category {
		TwoWheeler = "2-wheeler",
		FourWheeler = "4-wheeler",
	}

	export enum Availability {
		Available = "available",
		Unavailable = "unavailable",
		OnDelivery = "on-delivery",
	}
}

export namespace VehicleSchema {
	export const Category = z.enum(VehicleType.Category);
	export const Availability = z.enum(VehicleType.Availability);
	export const VehicleDetails = z.object({
		numberPlate: z
			.string()
			.trim()
			.toUpperCase()
			.refine(
				(vehicleNumber) =>
					/^[A-Z]{2}[0-9]{2}[A-HJ-NP-Z]{1,2}[0-9]{4}$/.test(
						vehicleNumber,
					) ||
					/^[0-9]{2}BH[0-9]{4}[A-HJ-NP-Z]{1,2}$/.test(vehicleNumber),
				{
					message: "Invalid vehicle registration number",
				},
			),
	});
}

export namespace VehicleType {
	export type Details = z.infer<typeof VehicleSchema.VehicleDetails>;
}

export interface Vehicle {
	vid?: string;
	category: VehicleType.Category;
	availability: VehicleType.Availability;
	vehicleDetails: z.infer<typeof VehicleSchema.VehicleDetails>;
}
