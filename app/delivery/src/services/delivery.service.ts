import {
	Collections,
	DeliveryAssignment,
	DeliveryBoy,
	DeliveryBoyType,
	DeliveryOrderType,
	Order,
	OrderType,
} from "@shared/types";
import {
	collection,
	doc,
	getDoc,
	getDocs,
	onSnapshot,
	query,
	serverTimestamp,
	setDoc,
	updateDoc,
	where,
} from "firebase/firestore";
import { firestore } from "./firebase";

export const deliveryBoyCollection = collection(firestore, Collections.DeliveryBoy);
export const deliveryAssignmentCollection = collection(firestore, Collections.DeliveryAssignment);
export const orderCollection = collection(firestore, Collections.Order);

export namespace DeliveryService {
	/**
	 * Get or listen to delivery boy profile
	 */
	export function subscribeToDeliveryBoy(did: string, callback: (boy: DeliveryBoy | null) => void) {
		const docRef = doc(firestore, Collections.DeliveryBoy, did);
		return onSnapshot(docRef, (snap) => {
			if (snap.exists()) {
				callback(snap.data() as DeliveryBoy);
			} else {
				callback(null);
			}
		});
	}

	/**
	 * Register or save delivery partner details
	 */
	export async function upsertDeliveryBoy(boy: DeliveryBoy) {
		const docRef = doc(firestore, Collections.DeliveryBoy, boy.did);
		return setDoc(docRef, {
			...boy,
			updatedAt: serverTimestamp(),
		}, { merge: true });
	}

	/**
	 * Toggle duty status (ONLINE / OFFLINE / BUSY)
	 */
	export async function updateDutyStatus(did: string, status: DeliveryBoyType.Status) {
		const docRef = doc(firestore, Collections.DeliveryBoy, did);
		return updateDoc(docRef, {
			status,
			updatedAt: serverTimestamp(),
		});
	}

	/**
	 * Update GPS location of delivery partner
	 */
	export async function updateLocation(did: string, location: DeliveryBoyType.Location) {
		const docRef = doc(firestore, Collections.DeliveryBoy, did);
		return updateDoc(docRef, {
			currentLocation: location,
			updatedAt: serverTimestamp(),
		});
	}

	/**
	 * Listen to active assigned orders for a specific delivery partner
	 */
	export function subscribeToMyAssignments(did: string, callback: (assignments: DeliveryAssignment[]) => void) {
		const q = query(deliveryAssignmentCollection, where("did", "==", did));
		return onSnapshot(q, (snap) => {
			const list = snap.docs.map((d) => d.data() as DeliveryAssignment);
			callback(list);
		});
	}

	/**
	 * Listen to real-time available orders in the city/pool
	 */
	export function subscribeToAvailableOrders(callback: (orders: Order[]) => void) {
		const q = query(orderCollection, where("status", "in", [OrderType.Status.PREPARING, OrderType.Status.SHIPPED]));
		return onSnapshot(q, (snap) => {
			const orders = snap.docs.map((d) => d.data() as Order);
			callback(orders);
		});
	}

	/**
	 * Accept a delivery order
	 */
	export async function acceptAssignment(assignmentId: string, oid: string) {
		const assignRef = doc(firestore, Collections.DeliveryAssignment, assignmentId);
		const orderRef = doc(firestore, Collections.Order, oid);

		await updateDoc(assignRef, {
			status: DeliveryOrderType.AssignmentStatus.ACCEPTED,
			acceptedAt: serverTimestamp(),
		});

		await updateDoc(orderRef, {
			status: OrderType.Status.OUT_FOR_DELIVERY,
		});
	}

	/**
	 * Mark order as picked up from hub/store
	 */
	export async function markPickedUp(assignmentId: string, oid: string) {
		const assignRef = doc(firestore, Collections.DeliveryAssignment, assignmentId);
		const orderRef = doc(firestore, Collections.Order, oid);

		await updateDoc(assignRef, {
			status: DeliveryOrderType.AssignmentStatus.PICKED_UP,
			pickedUpAt: serverTimestamp(),
		});

		await updateDoc(orderRef, {
			status: OrderType.Status.OUT_FOR_DELIVERY,
		});
	}

	/**
	 * Complete delivery with OTP/Proof
	 */
	export async function completeDelivery(
		assignmentId: string,
		oid: string,
		did: string,
		proof: DeliveryOrderType.ProofOfDelivery,
	) {
		const assignRef = doc(firestore, Collections.DeliveryAssignment, assignmentId);
		const orderRef = doc(firestore, Collections.Order, oid);
		const boyRef = doc(firestore, Collections.DeliveryBoy, did);

		await updateDoc(assignRef, {
			status: DeliveryOrderType.AssignmentStatus.DELIVERED,
			deliveredAt: serverTimestamp(),
			proof,
		});

		await updateDoc(orderRef, {
			status: OrderType.Status.DELIVERED,
		});

		// Increment delivery boy metrics
		const boySnap = await getDoc(boyRef);
		if (boySnap.exists()) {
			const currentMetrics = boySnap.data()?.metrics || { totalDeliveries: 0, completedToday: 0 };
			await updateDoc(boyRef, {
				"metrics.totalDeliveries": (currentMetrics.totalDeliveries || 0) + 1,
				"metrics.completedToday": (currentMetrics.completedToday || 0) + 1,
			});
		}
	}
}
