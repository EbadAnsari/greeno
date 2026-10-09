import { Order } from "@shared/types";
import {
	collection,
	doc,
	getDocs,
	onSnapshot,
	query,
	setDoc,
	where,
} from "firebase/firestore";
import { firestore, isFirebaseConfigured } from "./config";

/**
 * Order & Logistics Firestore Service Layer
 */
export const orderService = {
	/**
	 * Create new order in Firestore `orders` collection
	 */
	async createOrder(order: Order, customerId?: string): Promise<string> {
		if (!isFirebaseConfigured() || !firestore) return order.oid;
		try {
			const orderId = order.oid.replace("#", "");
			const orderRef = doc(firestore, "orders", orderId);
			const uid = customerId || order.customerId || "anonymous";
			const payload = {
				...order,
				orderId: order.oid,
				customerId: uid,
				uid: uid,
				grandTotal: order.total,
				deliveryAddress: order.address,
				createdAt: order.createdAt || new Date().toISOString(),
				updatedAt: new Date().toISOString(),
			};
			console.log(
				`📦 [Order Creation Audit] Order document created in Firestore (orders/${orderId}) for customer UID: ${uid}`,
			);
			await setDoc(orderRef, payload);
			return order.oid;
		} catch (error) {
			console.warn(
				"❌ [Order Audit Error] Firestore createOrder error:",
				error,
			);
			return order.oid;
		}
	},

	/**
	 * Fetch customer order history
	 */
	async getCustomerOrders(customerId: string): Promise<Order[]> {
		if (!isFirebaseConfigured() || !firestore) return [];
		try {
			const ordersRef = collection(firestore, "orders");
			const q = query(ordersRef, where("customerId", "==", customerId));
			const snapshot = await getDocs(q);
			const orders = snapshot.docs.map((doc) => doc.data() as Order);
			console.log(
				`📜 [Order Audit] Queried ${orders.length} orders for customerId == ${customerId}`,
			);
			return orders;
		} catch (error) {
			console.warn(
				"❌ [Order Audit Error] Firestore getCustomerOrders error:",
				error,
			);
			return [];
		}
	},

	/**
	 * Listen to real-time order status updates for live logistics tracking timeline
	 */
	subscribeToOrderUpdates(
		orderId: string,
		onUpdate: (order: Order) => void,
	): () => void {
		if (!isFirebaseConfigured() || !firestore) return () => {};
		const cleanId = orderId.replace("#", "");
		const orderRef = doc(firestore, "orders", cleanId);

		return onSnapshot(orderRef, (snapshot) => {
			if (snapshot.exists()) {
				onUpdate(snapshot.data() as Order);
			}
		});
	},
};
