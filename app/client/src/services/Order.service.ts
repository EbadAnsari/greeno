import { functions } from "@services";
import {
	CancelOrderPayload,
	CancelOrderResponse,
	Collections,
	Order,
	PlaceOrderPayload,
	PlaceOrderResponse,
	UpdateData,
} from "@shared/types";
import { httpsCallable } from "firebase/functions";
import { FirestoreWrapper } from "./firebase/firestore.utils";

export const orderCollection = new FirestoreWrapper(Collections.Order);

export namespace OrderService {
	export async function set(order: Order) {
		return orderCollection.setDoc(order.oid, order);
	}

	export async function update(oid: Order["oid"], order: UpdateData<Order>) {
		return orderCollection.updateDoc(oid, order);
	}

	export const cancel = (orderCancelPayload: CancelOrderPayload) =>
		httpsCallable<CancelOrderPayload, CancelOrderResponse>(
			functions,
			"cancelOrder",
		)(orderCancelPayload).then((res) => res.data);

	export const place = (orderPayload: PlaceOrderPayload) =>
		httpsCallable<PlaceOrderPayload, Awaited<PlaceOrderResponse>>(
			functions,
			"placeOrder",
		)(orderPayload).then((res) => res.data);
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
			if (snapshot.exists()) onUpdate(snapshot.data());
		}, orderCollection.doc(oid));
	},
};
