import { Order, OrderType, SubCollections } from "@shared/types";
import { serverTimestamp } from "firebase/firestore";
import { create } from "zustand";
import { FirestoreWrapper } from "../services/firebase/firestore.utils";
import { timestampToDate } from "../utils/time.utils";
import { useCart } from "./cart.store";
import { useProduct } from "./product.store";

export const orderCollection = new FirestoreWrapper(SubCollections.Order, [""]);

export interface OrderStoreState {
	orders: Order[];
	loading: boolean;
	error: string | null;

	initializeOrder(orders: Order[]): void;

	setOrders(orders: Order[]): void;

	// Place order from payload or directly converting current cart
	placeOrder(payload: Order): Promise<Order>;
	cancelOrder(oid: Order["oid"]): Promise<void>;

	// Selectors / Helpers
	getOrderByID(oid: string): Order | null;
	getRecentOrder(): Order | null;
	getOrdersByStatus(status: Order["status"]): Order[];
	getTotalOrderCount(): number;
}

export const useOrder = create<OrderStoreState>((set, get) => ({
	orders: [],
	loading: true,
	error: null,
	uid: null,

	initializeOrder(orders) {
		const { products } = useProduct.getState();
		if (products.length)
			set({
				orders: orders.map((order) => {
					const cartItems = order.items.map((cartItem) => {
						const product = products.find(
							(product) => product.pid === cartItem.pid,
						);
						if (!product) throw new Error("Product not found");
						return { ...cartItem, product: { ...product } };
					});

					return { ...order, items: { ...cartItems } };
				}),
			});
	},

	setOrders(orders) {
		set({ orders, loading: false });
	},

	async placeOrder(order) {
		set({ loading: true, error: null });

		const orderData: Order = {
			...order,
			status: OrderType.Status.PLACED,
			createdAt: serverTimestamp(),
		};

		try {
			await orderCollection.setDoc(orderData.oid, orderData);
			await useCart.getState().clearCart();

			return orderData;
		} catch (err: any) {
			console.error("❌ [useOrder] Error placing order:", err);
			set({
				error: err.message || "Failed to place order",
				loading: false,
			});
			throw err;
		}
	},

	async cancelOrder(oid) {
		set({ loading: true, error: null });
		try {
			await orderCollection.updateDoc(oid, {
				status: OrderType.Status.PLACED,
			});
		} catch (err: any) {
			console.error("❌ [useOrder] Error cancelling order:", err);
			set({
				error: err.message || "Failed to cancel order",
				loading: false,
			});
			throw err;
		}
	},

	getOrderByID(oid: string) {
		return get().orders.find((order) => order.oid === oid) ?? null;
	},

	getRecentOrder() {
		const { orders } = get();
		if (!orders.length) return null;
		return [...orders].sort(
			(a, b) =>
				new Date(timestampToDate(b.createdAt)).getTime() -
				new Date(timestampToDate(a.createdAt)).getTime(),
		)[0];
	},

	getOrdersByStatus(status: Order["status"]) {
		return get().orders.filter((order) => order.status === status);
	},

	getTotalOrderCount() {
		return get().orders.length;
	},
}));
