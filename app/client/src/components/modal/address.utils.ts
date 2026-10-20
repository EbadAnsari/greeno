import { Address, AddressType } from "@shared/types";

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

export const INITIAL_ADDRESS_FORM: Address = {
	aid: "",
	details: { fullName: "", mobileNumber: "", type: "Home", isDefault: false },
	location: {
		houseBuilding: "",
		streetArea: "",
		landmark: "",
		city: "Nagpur",
		pincode: "440010",
	},
	coordinates: {
		lat: 0,
		lng: 0,
	},
};

import { z } from "zod";

export const addressFormSchema = z.object({
	details: z.object({
		fullName: z.string().trim().min(1, "Full name is required"),
		mobileNumber: z
			.string()
			.transform((val) => val.replace(/\D/g, ""))
			.refine((val) => val.length === 10, {
				message: "Enter a valid 10-digit mobile number",
			}),
		type: z.enum(["Home", "Work", "Other"]),
		isDefault: z.boolean().optional(),
	}),
	location: z.object({
		houseBuilding: z
			.string()
			.trim()
			.min(1, "House / Building details required"),
		streetArea: z.string().trim().min(1, "Street / Area is required"),
		city: z.string().trim().min(1, "City is required"),
		pincode: z
			.string()
			.transform((val) => val.replace(/\D/g, ""))
			.refine((val) => val.length === 6, {
				message: "Enter a valid 6-digit pincode",
			}),
		landmark: z.string().optional(),
	}),
	coordinates: z.object({
		lat: z.number(),
		lng: z.number(),
	}),
});

export type AddressFormData = z.infer<typeof addressFormSchema>;

export type AddressFormErrors = {
	details?: Partial<Record<keyof Address["details"], string>>;
	location?: Partial<Record<keyof Address["location"], string>>;
};

export function validateAddressForm(formData: Address): AddressFormErrors {
	const result = addressFormSchema.safeParse(formData);
	if (result.success) {
		return {};
	}

	const errors: AddressFormErrors = {};
	for (const issue of result.error.issues) {
		const [section, field] = issue.path as [
			keyof AddressFormErrors,
			string,
		];
		if (section === "details" || section === "location") {
			if (!errors[section]) {
				errors[section] = {};
			}
			(errors[section] as Record<string, string>)[field] = issue.message;
		}
	}

	return errors;
}

export function checkIsAreaSupported(location: AddressType.Location): boolean {
	return (
		location.city.toLowerCase().includes("nagpur") &&
		SUPPORTED_NAGPUR_AREAS.some(
			(area) =>
				location.streetArea
					.toLowerCase()
					.includes(area.toLowerCase()) ||
				location.landmark
					?.toLowerCase()
					?.includes(area.toLowerCase()) ||
				area.toLowerCase().includes(location.streetArea.toLowerCase()),
		)
	);
}

export const createAddressFromForm = (formData: Address): Address => ({
	...formData,
	details: {
		...formData.details,
		fullName: formData.details.fullName.trim(),
		mobileNumber: formData.details.mobileNumber.trim(),
	},

	location: {
		houseBuilding: formData.location.houseBuilding.trim(),
		streetArea: formData.location.streetArea.trim(),
		landmark: formData.location.landmark?.trim(),
		city: formData.location.city.trim(),
		pincode: formData.location.pincode.trim(),
	},
	coordinates: { ...formData.coordinates },
});
