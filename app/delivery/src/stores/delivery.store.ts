import {
	DeliveryAssignment,
	DeliveryBoy,
	DeliveryBoyType,
	DeliveryOrderType,
	Order,
} from "@shared/types";
import { create } from "zustand";
import { DeliveryService } from "../services/delivery.service";

interface DeliveryStoreState {
	profile: DeliveryBoy | null;
	assignments: DeliveryAssignment[];
	poolOrders: Order[];
	loading: boolean;
	dutyStatus: DeliveryBoyType.Status;

	setProfile: (boy: DeliveryBoy | null) => void;
	setAssignments: (assignments: DeliveryAssignment[]) => void;
	setPoolOrders: (orders: Order[]) => void;
	toggleDuty: () => Promise<void>;
	updateLocation: (lat: number, lng: number) => Promise<void>;
	acceptOrder: (assignmentId: string, oid: string) => Promise<void>;
	pickupOrder: (assignmentId: string, oid: string) => Promise<void>;
	completeOrder: (assignmentId: string, oid: string, otp: string, notes?: string) => Promise<void>;
}

export const useDeliveryStore = create<DeliveryStoreState>((set, get) => ({
	profile: null,
	assignments: [],
	poolOrders: [],
	loading: true,
	dutyStatus: DeliveryBoyType.Status.OFFLINE,

	setProfile: (profile) =>
		set({
			profile,
			dutyStatus: profile?.status || DeliveryBoyType.Status.OFFLINE,
			loading: false,
		}),

	setAssignments: (assignments) => set({ assignments }),
	setPoolOrders: (poolOrders) => set({ poolOrders }),

	toggleDuty: async () => {
		const { profile, dutyStatus } = get();
		if (!profile) return;
		const nextStatus =
			dutyStatus === DeliveryBoyType.Status.ONLINE
				? DeliveryBoyType.Status.OFFLINE
				: DeliveryBoyType.Status.ONLINE;

		await DeliveryService.updateDutyStatus(profile.did, nextStatus);
		set({ dutyStatus: nextStatus });
	},

	updateLocation: async (latitude: number, longitude: number) => {
		const { profile } = get();
		if (!profile) return;
		await DeliveryService.updateLocation(profile.did, {
			latitude,
			longitude,
			updatedAt: new Date().toISOString(),
		});
	},

	acceptOrder: async (assignmentId: string, oid: string) => {
		await DeliveryService.acceptAssignment(assignmentId, oid);
	},

	pickupOrder: async (assignmentId: string, oid: string) => {
		await DeliveryService.markPickedUp(assignmentId, oid);
	},

	completeOrder: async (assignmentId: string, oid: string, otp: string, notes?: string) => {
		const { profile } = get();
		if (!profile) return;
		await DeliveryService.completeDelivery(assignmentId, oid, profile.did, {
			otp,
			otpVerified: true,
			deliveryNotes: notes,
			deliveredAt: new Date().toISOString(),
		});
	},
}));
