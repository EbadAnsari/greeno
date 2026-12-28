import { Address, AddressSchema } from "@shared/types";

export const NAGPUR_CENTER = {
	lat: 21.1458,
	lng: 79.076,
} as const;

export const NAGPUR_AREA_CENTERS: Record<string, { lat: number; lng: number }> =
	{
		"Main City": { lat: 21.1458, lng: 79.0882 },
		Khamla: { lat: 21.1127, lng: 79.0558 },
		Gokulpeth: { lat: 21.1419, lng: 79.0626 },
		"Ramdas peth": { lat: 21.1371, lng: 79.0725 },
		Sadar: { lat: 21.1591, lng: 79.0792 },
		"Civil Lines": { lat: 21.1536, lng: 79.0669 },
		Dharampeth: { lat: 21.1404, lng: 79.0596 },
		"Wardha Road": { lat: 21.1069, lng: 79.0686 },
		Mihan: { lat: 21.0558, lng: 79.0357 },
		"Pratap Nagar": { lat: 21.1165, lng: 79.0488 },
		Manewada: { lat: 21.1038, lng: 79.1045 },
		"Laxmi Nagar": { lat: 21.1277, lng: 79.0642 },
	};

export function roundCoordinate(value: number): number {
	return Number(value.toFixed(6));
}

export function isValidLatitude(lat: unknown): lat is number {
	return (
		typeof lat === "number" &&
		Number.isFinite(lat) &&
		lat >= -90 &&
		lat <= 90
	);
}

export function isValidLongitude(lng: unknown): lng is number {
	return (
		typeof lng === "number" &&
		Number.isFinite(lng) &&
		lng >= -180 &&
		lng <= 180
	);
}

export function hasValidCoordinates(
	coords?: { lat?: unknown; lng?: unknown } | null,
): coords is { lat: number; lng: number } {
	if (!coords) return false;
	const { lat, lng } = coords;
	if (!isValidLatitude(lat) || !isValidLongitude(lng)) return false;
	return !(lat === 0 && lng === 0);
}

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
	{ value: "Home", label: "Home", icon: "home" },
	{ value: "Work", label: "Work", icon: "briefcase" },
	{ value: "Other", label: "Other", icon: "map-pin" },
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
