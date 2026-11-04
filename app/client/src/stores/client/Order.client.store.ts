import { CartService, OrderService } from "@services";
import { Order, OrderType } from "@shared/types";
import { timestampToDate } from "@utils/time.utils";
import { serverTimestamp } from "firebase/firestore";
import { create } from "zustand";
import { useCart } from "./Cart.client.store";
import { useProduct } from "./Product.client.store";

export interface OrderStoreState {
	orders: Order[];
	loading: boolean;
	error: string | null;

	initializeOrder(orders: Order[]): void;

	placeOrder(payload: Order): Promise<Order>;
	cancelOrder(oid: Order["oid"]): Promise<void>;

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
		const { productMap } = useProduct.getState();
		if (productMap.size)
			set({
				orders: orders.map((order) => {
					const cartItems = order.items.map((cartItem) => {
						const product = productMap.get(cartItem.pid);
						if (!product) throw new Error("Product not found");
						return { ...cartItem, product: { ...product } };
					});

					return { ...order, items: { ...cartItems } };
				}),
			});
	},

	async placeOrder(order) {
		set({ loading: true, error: null });

		const orderData: Order = {
			...order,
			status: OrderType.Status.PLACED,
			createdAt: serverTimestamp(),
		};

		try {
			await OrderService.set(orderData);
			await CartService.clear(useCart.getState().cartItems);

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
			await OrderService.update(oid, {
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
