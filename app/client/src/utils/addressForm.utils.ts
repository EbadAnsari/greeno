import { Address, AddressSchema } from "@shared/types";
import { Briefcase, Home, MapPin } from "lucide-react";

export const INITIAL_ADDRESS_FORM: AddressSchema.Types.Create = {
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

export const ADDRESS_TYPES = [
	{ value: "Home", label: "Home", Icon: Home },
	{ value: "Work", label: "Work", Icon: Briefcase },
	{ value: "Other", label: "Other", Icon: MapPin },
] as const;

export function formatProfileMobile(raw?: string | null): string {
	const digits = (raw ?? "").replace(/\D/g, "");
	return digits.length >= 10 ? digits.slice(-10) : digits;
}

export function buildFormDefaults(
	existing: Address | null,
	profileName: string,
	profileMobile: string,
): AddressSchema.Types.Create | AddressSchema.Types.Update {
	if (!existing) {
		return {
			...INITIAL_ADDRESS_FORM,
			details: {
				...INITIAL_ADDRESS_FORM.details,
				fullName: profileName,
				mobileNumber: profileMobile,
			},
		};
	}

	return {
		aid: existing.aid,
		details: {
			fullName: existing.details?.fullName ?? "",
			mobileNumber: existing.details?.mobileNumber ?? "",
			type: existing.details?.type ?? "Home",
			isDefault: Boolean(existing.details?.isDefault),
		},
		location: {
			houseBuilding: existing.location?.houseBuilding ?? "",
			streetArea: existing.location?.streetArea ?? "",
			landmark: existing.location?.landmark ?? "",
			city: existing.location?.city ?? "Nagpur",
			pincode: existing.location?.pincode ?? "440010",
		},
		coordinates: existing.coordinates ?? INITIAL_ADDRESS_FORM.coordinates,
	};
}
