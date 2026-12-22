import {
	DeliveryBoyProfile,
	DeliveryBoyType,
	VehicleType,
} from "@shared/types";

export interface DeliveryBoyOption {
	boy: DeliveryBoyProfile;
	reasons: string[];
	isEligible: boolean;
}

export function getIneligibilityReasons(
	boy: DeliveryBoyProfile,
	vehicleCategory?: VehicleType.Category,
): string[] {
	const reasons: string[] = [];
	if (boy.details?.isBlocked) reasons.push("Account blocked");
	if (boy.presense !== DeliveryBoyType.Presence.Online)
		reasons.push("Offline");
	if (boy.availability !== DeliveryBoyType.Availability.Available)
		reasons.push(`Status: ${boy.availability ?? "unavailable"}`);
	if (vehicleCategory && boy.drivingLicense?.wheeler !== vehicleCategory)
		reasons.push(
			`License is ${boy.drivingLicense?.wheeler ?? "unknown"} (needs ${vehicleCategory})`,
		);
	return reasons;
}

export function buildDeliveryBoyOptions(
	deliveryBoys: DeliveryBoyProfile[],
	vehicleCategory?: VehicleType.Category,
): DeliveryBoyOption[] {
	return deliveryBoys
		.map((boy) => {
			const reasons = getIneligibilityReasons(boy, vehicleCategory);
			return {
				boy,
				reasons,
				isEligible: reasons.length === 0,
			};
		})
		.sort((a, b) => {
			if (a.isEligible !== b.isEligible) return a.isEligible ? -1 : 1;
			const aOnline =
				a.boy.presense === DeliveryBoyType.Presence.Online;
			const bOnline =
				b.boy.presense === DeliveryBoyType.Presence.Online;
			if (aOnline !== bOnline) return aOnline ? -1 : 1;
			return (a.boy.details?.fullName ?? "").localeCompare(
				b.boy.details?.fullName ?? "",
			);
		});
}

export function filterDeliveryBoyOptions(
	options: DeliveryBoyOption[],
	searchQuery: string,
): DeliveryBoyOption[] {
	const query = searchQuery.trim().toLowerCase();
	if (!query) return options;
	return options.filter(
		({ boy }) =>
			boy.details?.fullName?.toLowerCase().includes(query) ||
			boy.details?.mobileNumber?.toLowerCase().includes(query) ||
			boy.drivingLicense?.number?.toLowerCase().includes(query) ||
			boy.uid.toLowerCase().includes(query),
	);
}
