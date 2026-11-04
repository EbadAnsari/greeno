import { FieldValue } from "@utils/firestore.utils";
import { Profile } from "../index.type";

export namespace DeliveryBoyType {
	export enum Status {
		Online = "online",
		Offline = "offline",
		OnDelivery = "on-delivery",
		Busy = "busy",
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

export interface AdminProfile extends Profile.BaseProfile {
	type: Profile.Type.Admin;
}
