import z from "zod";
import { DocID, DocIDSchema, FieldValue } from "../../../utils/firestore.utils";

export namespace AddressSchema {
	export const SUPPORTED_NAGPUR_AREAS = [
		"Main City",
		"Khamla",
		"Gokulpeth",
		"Ramdas peth",
		"Sadar",
		"Civil Lines",
		"Dharampeth",
		"Wardha Road",
		"Mihan",
		"Pratap Nagar",
		"Manewada",
		"Laxmi Nagar",
	];

	export const Location = z
		.object({
			houseBuilding: z
				.string()
				.trim()
				.min(1, "House / Building details required"),
			streetArea: z.enum(SUPPORTED_NAGPUR_AREAS),
			city: z.string().trim().min(1, "City is required"),
			pincode: z
				.string()
				.transform((val) => val.replace(/\D/g, ""))
				.refine((val) => val.length === 6, {
					message: "Enter a valid 6-digit pincode",
				}),
			landmark: z.string().optional(),
		})
		.strict();

	export const Details = z
		.object({
			fullName: z.string().trim().min(1, "Full name is required"),
			mobileNumber: z
				.string()
				.transform((val) => val.replace(/\D/g, ""))
				.refine((val) => val.length === 10, {
					message: "Enter a valid 10-digit mobile number",
				}),
			type: z.union([
				z.literal("Home"),
				z.literal("Work"),
				z.literal("Other"),
			]),
			isDefault: z.boolean(),
		})
		.strict();

	export const Coordinates = z
		.object({
			lat: z.number(),
			lng: z.number(),
		})
		.strict();

	export const Address = z
		.object({
			aid: DocIDSchema.optional(),
			details: Details,
			location: Location,
			coordinates: Coordinates,
		})
		.strict();

	export const Create = Address.partial({ aid: true })

	export const Update = z
		.deepPartial(Create)
		.extend({
			aid: DocIDSchema,
		})
		.nonempty({ aid: true }, "At least one field must be updated.")
		.strict();

	export namespace Types {
		export interface Create extends z.infer<typeof Create> { }
		export interface Update extends z.infer<typeof Update> { }
	}
}

export namespace AddressType {
	export type Location = z.infer<typeof AddressSchema.Location>;

	export type Details = z.infer<typeof AddressSchema.Details>;

	export type Coordinates = z.infer<typeof AddressSchema.Coordinates>;
}

export interface Address {
	aid: DocID;
	details: AddressType.Details;

	location: AddressType.Location;
	coordinates: AddressType.Coordinates;

	createdAt: FieldValue;
}
