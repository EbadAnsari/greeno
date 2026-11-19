import { OrderService } from "@services";
import {
	CancelOrderPayload,
	CancelOrderResponse,
	Order,
	PlaceOrderPayload,
	PlaceOrderResponse,
} from "@shared/types";
import { timestampToDate } from "@utils/time.utils";
import { create } from "zustand";

export interface OrderStoreState {
	orders: Order[];
	loading: boolean;
	error: string | null;

	initializeOrder(orders: Order[]): void;

	placeOrder(
		placeOrderPayload: PlaceOrderPayload,
	): Promise<Awaited<PlaceOrderResponse>["order"]>;
	cancelOrder(
		cancelOrderPayload: CancelOrderPayload,
	): Promise<Awaited<CancelOrderResponse>["isOrderCancelled"]>;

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
		set({
			orders,
		});
	},

	async placeOrder(placeOrderPayload) {
		set({ loading: true, error: null });

		try {
			return (await OrderService.place(placeOrderPayload)).order;
		} catch (err: any) {
			console.error("❌ [useOrder] Error placing order:", err);
			set({
				error: err.message || "Failed to place order",
				loading: false,
			});
			throw err;
		}
	},

	async cancelOrder(cancelOrderPayload) {
		set({ loading: true, error: null });
		try {
			return (await OrderService.cancel(cancelOrderPayload))
				.isOrderCancelled;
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
				(timestampToDate(b.createdAt)?.getTime() ?? 0) -
				(timestampToDate(a.createdAt)?.getTime() ?? 0),
		)[0];
	},

	getOrdersByStatus(status: Order["status"]) {
		return get().orders.filter((order) => order.status === status);
	},

	getTotalOrderCount() {
		return get().orders.length;
	},
}));
