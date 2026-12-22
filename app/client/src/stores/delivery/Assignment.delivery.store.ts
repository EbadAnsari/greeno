import { DeliveryService } from "@services";
import { Assignment, Order } from "@shared/types";
import { create } from "zustand";

interface AssignmentStoreState {
	assignments: Assignment | null;
	activeOrder: Order | null;
	isLoading: boolean;
	error: string | null;

	// Actions
	setAssignments: (assignments: Assignment | null) => void;
	setActiveOrder: (order: Order | null) => void;
	updateLocation: (
		uid: string,
		latitude: number,
		longitude: number,
		addressName?: string,
	) => Promise<void>;
	pickupAssignment: (
		assignmentId: string,
		oid: string,
		uid: string,
	) => Promise<void>;
	verifyAndCompleteDelivery: (
		aid: string,
		oid: string,
		uid: string,
		otp: string,
		notes?: string,
	) => Promise<{ success: boolean; message?: string }>;
}

export const useDeliveryAssignment = create<AssignmentStoreState>((set) => ({
	assignments: null,
	activeOrder: null,
	isLoading: true,
	error: null,

	setAssignments(assignments) {
		set({ assignments, isLoading: false });
	},

	setActiveOrder(activeOrder) {
		set({ activeOrder });
	},

	async updateLocation(
		uid: string,
		latitude: number,
		longitude: number,
		addressName?: string,
	) {
		try {
			await DeliveryService.updateLocation(uid, {
				latitude,
				longitude,
				addressName,
			});
		} catch (err: any) {
			console.error("Failed to sync location to Firestore:", err);
		}
	},

	async pickupAssignment(assignmentId: string, oid: string, uid: string) {
		await DeliveryService.markPickedUp(assignmentId, oid, uid);
	},

	async verifyAndCompleteDelivery(
		aid: string,
		oid: string,
		uid: string,
		otp: string,
		notes?: string,
	) {
		return DeliveryService.completeDeliveryWithOtp(
			aid,
			oid,
			uid,
			otp,
			notes,
		);
	},
}));
