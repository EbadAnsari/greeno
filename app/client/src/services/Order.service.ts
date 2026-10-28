import { Collections, Order } from "@shared/types";
import { FirestoreWrapper } from "./firebase/firestore.utils";

export const orderCollection = new FirestoreWrapper(Collections.Order);

export namespace OrderService {
	export async function set(order: Order) {
		return orderCollection.setDoc(order.oid, order);
	}

	export async function update(oid: Order["oid"], order: Partial<Order>) {
		return orderCollection.updateDoc(oid, order);
	}
}

/**
 * Order & Logistics Firestore Service Layer
 */
export const orderService = {
	/**
	 * Listen to real-time order status updates for live logistics tracking timeline
	 */
	subscribeToOrderUpdates(
		oid: string,
		onUpdate: (order: Order) => void,
	): () => void {
		return orderCollection.onSnapshot((snapshot) => {
			if (snapshot.exists()) onUpdate(snapshot.data() as Order);
		}, orderCollection.doc(oid));
	},
};
