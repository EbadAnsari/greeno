import z from "zod";
import { DocID, DocIDSchema } from "../../../utils/firestore.utils";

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

	export const Create = z
		.object({
			vid: DocIDSchema.optional(),
			category: Category,
			availability: Availability,
			vehicleDetails: VehicleDetails,
		})
		.strict();

	export const Update = z
		.deepPartial(Create)
		.extend({ vid: DocIDSchema })
		.nonempty({
			vid: true,
		})
		.strict();

	export namespace Types {
		export interface Create extends z.infer<typeof Create> {}
		export interface Update extends z.infer<typeof Update> {}
	}
}

export namespace VehicleType {
	export type Details = z.infer<typeof VehicleSchema.VehicleDetails>;
}

export interface Vehicle extends VehicleSchema.Types.Create {
	vid: DocID;
}
