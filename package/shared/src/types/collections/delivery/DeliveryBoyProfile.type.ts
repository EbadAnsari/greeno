import { FieldValue } from "../../../utils/firestore.utils";
import { AddressType, Profile } from "../index.type";

export namespace DeliveryBoyType {
	export enum Presence {
		Online = "online",
		Offline = "offline",
	}

	export enum Availability {
		Available = "available",
		Unavailable = "unavailable",
		Busy = "busy",
		OnDelivery = "on-delivery",
	}

	export enum VehicleType {
		Bike = "bike",
		Scooter = "scooter",
		ElectricBike = "electric-bike",
		Van = "van",
	}

	export interface Location {
		latitude: number;
		longitude: number;
		updatedAt?: FieldValue | string;
		addressName?: string;
	}

	export interface Metrics {
		totalDeliveries: number;
		rating: number;
		completedToday: number;
		totalEarnings?: number;
	}

	export interface VehicleDetails {
		vehicleType: VehicleType;
		vehicleNumber: string;
		drivingLicenseNumber: string;
	}
}

export interface DeliveryBoyProfile extends Profile.BaseProfile {
	details: Profile.ProfileDetails;
	role: Profile.Role.DeliveryBoy;

	vehicleDetails: DeliveryBoyType.VehicleDetails;

	presense: DeliveryBoyType.Presence;
	availability: DeliveryBoyType.Availability;

	metrics: DeliveryBoyType.Metrics;

	currentLocation?: {
		location: AddressType.Location;
		coordinates: AddressType.Coordinates;
	};

	assignedZone?: string;

	isActive: boolean;
}
