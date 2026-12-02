import { orderCollection } from "@services";
import {
	AssignmentType,
	Collections,
	DeliveryBoyProfile,
	DeliveryBoyType,
	DocID,
	Order,
	OrderType,
	Profile,
} from "@shared/types";
import { deliveryBoyProfileCollection } from "@stores/delivery";
import { doc, serverTimestamp, updateDoc } from "firebase/firestore";
import { firestore } from "./firebase/config.client";
import { FirestoreWrapper } from "./firebase/firestore.utils";

export const deliveryAssignmentCollection = new FirestoreWrapper(
	Collections.Assignment,
);

export namespace DeliveryService {
	/**
	 * Subscribe to delivery boy profile
	 */
	export function subscribeToDeliveryBoy(
		uid: string,
		callback: (boy: DeliveryBoyProfile | null) => void,
	) {
		const docRef = deliveryBoyProfileCollection.doc(uid);
		return deliveryBoyProfileCollection.onSnapshot((snap) => {
			const profile = snap.data() ?? null;
			callback(
				profile && profile.role === Profile.Role.DeliveryBoy
					? profile
					: null,
			);
		}, docRef);
	}

	/**
	 * Toggle duty status
	 */
	export async function updateDutyStatus(
		uid: string,
		presence: DeliveryBoyType.Presence,
	) {
		return deliveryBoyProfileCollection.updateDoc(
			uid as DocID,
			{
				presence,
				updatedAt: serverTimestamp(),
			} as any,
		);
	}

	/**
	 * Update GPS location coordinates
	 */
	export async function updateLocation(
		uid: Profile.Profile["uid"],
		coordinates: {
			latitude: number;
			longitude: number;
			addressName?: string;
		},
	) {
		return deliveryBoyProfileCollection.updateDoc(uid, {
			currentLocation: {
				coordinates: {
					latitude: coordinates.latitude,
					longitude: coordinates.longitude,
				},
				location: {
					name: coordinates.addressName || "Live Location",
					address: coordinates.addressName || "City Transit",
					city: "Current City",
					state: "State",
					pincode: 0,
				},
			},
			updatedAt: serverTimestamp(),
		} as any);
	}

	/**
	 * Fetch Order by ID
	 */
	export async function getOrder(oid: string): Promise<Order | null> {
		const snap = await orderCollection.getDoc(oid as DocID);
		return snap.exists() ? (snap.data() as Order) : null;
	}

	/**
	 * Mark order as picked up from the Hub / Store
	 */
	export async function markPickedUp(
		assignmentId: string,
		oid: string,
		uid: string,
	) {
		const assignRef = doc(firestore, Collections.Assignment, assignmentId);
		const orderRef = doc(firestore, Collections.Order, oid);
		const boyRef = doc(firestore, Collections.ClientProfile, uid);

		await updateDoc(assignRef, {
			status: AssignmentType.Status.PickedUp,
			pickedUpAt: serverTimestamp(),
		});

		await updateDoc(orderRef, {
			status: OrderType.Status.OutForDelivery,
		});

		await updateDoc(boyRef, {
			availability: DeliveryBoyType.Availability.OnDelivery,
		});
	}

	/**
	 * Verify customer OTP and complete delivery
	 */
	export async function completeDeliveryWithOtp(
		aid: string,
		oid: string,
		uid: string,
		enteredOtp: string,
		notes?: string,
	): Promise<{ success: boolean; message?: string }> {
		const orderSnap = await orderCollection.getDoc(oid as DocID);
		if (!orderSnap.exists()) {
			throw new Error("Order not found");
		}

		const orderData = orderSnap.data() as Order;
		const expectedOtp = orderData.delivery.boy?.otp;

		if (expectedOtp && expectedOtp.trim() !== enteredOtp.trim()) {
			return {
				success: false,
				message:
					"Invalid OTP! Please request the correct OTP from the customer.",
			};
		}

		const assignRef = doc(firestore, Collections.Assignment, aid);
		const boyRef = doc(firestore, Collections.ClientProfile, uid);

		await updateDoc(assignRef, {
			status: AssignmentType.Status.Delivered,
			deliveredAt: serverTimestamp(),
			proof: {
				otp: enteredOtp,
				otpVerified: true,
				deliveryNotes: notes || "Delivered successfully",
				deliveredAt: new Date().toISOString(),
			},
		});

		await orderCollection.updateDoc(
			oid as DocID,
			{
				status: OrderType.Status.Delivered,
			} as any,
		);

		const boySnap = await deliveryBoyProfileCollection.getDoc(uid as DocID);
		if (boySnap.exists()) {
			const boyData = boySnap.data() as DeliveryBoyProfile;
			const metrics = boyData.metrics || {
				totalDeliveries: 0,
				completedToday: 0,
				rating: 5,
			};
			await updateDoc(boyRef, {
				presence: DeliveryBoyType.Presence.Online,
				"metrics.totalDeliveries": (metrics.totalDeliveries || 0) + 1,
				"metrics.completedToday": (metrics.completedToday || 0) + 1,
			});
		}

		return { success: true };
	}
}
