import z from "zod";
import { DocIDSchema } from "../../../utils/firestore.utils";

export namespace VehicleType {
	export enum Category {
		TwoWheeler = "2-wheeler",
		FourWheeler = "4-wheeler",
	}

	export enum Availability {
		Available = "available",
		Unavailable = "unavailable",
		Assigned = "assigned",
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
						vehicleNumber.replaceAll(" ", ""),
					) ||
					/^[0-9]{2}BH[0-9]{4}[A-HJ-NP-Z]{1,2}$/.test(
						vehicleNumber.replaceAll(" ", ""),
					),
				{
					message: "Invalid vehicle registration number",
				},
			),
	});

	export const Vehicle = z
		.object({
			vid: DocIDSchema,
			category: Category,
			availability: Availability,
			vehicleDetails: VehicleDetails,
		})
		.strict();

	export const Create = Vehicle.omit({ vid: true }).strict();

	export const Update = z
		.deepPartial(Create)
		.extend({ vid: DocIDSchema })
		.nonempty({
			vid: true,
		})
		.strict();

	export namespace Types {
		export interface Vehicle extends z.infer<typeof Vehicle> {}
		export interface Create extends z.infer<typeof Create> {}
		export interface Update extends z.infer<typeof Update> {}
	}
}

export namespace VehicleType {
	export type Details = z.infer<typeof VehicleSchema.VehicleDetails>;
}

export interface Vehicle extends VehicleSchema.Types.Vehicle {}
