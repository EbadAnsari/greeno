import { AdminService } from "@services";
import {
	Collections,
	DocID,
	Vehicle,
	VehicleSchema,
	VehicleType,
} from "@shared/types";
import { create } from "zustand";
import { FirestoreWrapper } from "../../services/firebase/firestore.utils";

export const vehicleCollection = new FirestoreWrapper(Collections.Vehicle);

export interface AdminVehicleStoreState {
	vehicles: Vehicle[];
	loading: boolean;
	error: string | null;

	initVehicle(vehicles: Vehicle[]): void;

	getAvailableVehicle(): Vehicle[];

	createVehicle(vehicle: VehicleSchema.Types.Create): Promise<string>;
	updateVehicle(vehicle: VehicleSchema.Types.Update): Promise<void>;
	deleteVehicle(vid: string): Promise<void>;
}

export const useAdminVehicle = create<AdminVehicleStoreState>((set, get) => ({
	vehicles: [],
	loading: true,
	error: null,

	initVehicle(vehicles) {
		set({ vehicles, loading: false, error: null });
	},

	getAvailableVehicle() {
		return get().vehicles.filter(
			({ availability }) =>
				availability === VehicleType.Availability.Available,
		);
	},

	async createVehicle(vehicle) {
		set({ error: null });
		try {
			const docRef = await AdminService.Vehicle.create(vehicle);
			return docRef.id;
		} catch (err: any) {
			const msg = err?.message || "Failed to create vehicle";
			set({ error: msg });
			throw err;
		}
	},

	async updateVehicle(vehicle) {
		set({ error: null });
		try {
			await AdminService.Vehicle.update(vehicle.vid, vehicle);
		} catch (err: any) {
			const msg = err?.message || "Failed to update vehicle";
			set({ error: msg });
			throw err;
		}
	},

	async deleteVehicle(vid) {
		set({ error: null });
		try {
			await vehicleCollection.deleteDoc(vid as DocID);
		} catch (err: any) {
			const msg = err?.message || "Failed to delete vehicle";
			set({ error: msg });
			throw err;
		}
	},
}));
