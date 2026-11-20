import { AdminService } from "@services";
import { Order, OrderType } from "@shared/types";
import { create } from "zustand";

export interface AdminOrderStoreState {
	orders: Order[];
	error: string | null;
	loading: boolean;

	initOrder(orders: Order[]): void;
	updateOrderStatus(oid: string, status: OrderType.Status): Promise<void>;
	updateOrderDetails(
		oid: string,
		payload: Parameters<typeof AdminService.Order.updateDetails>[0],
	): Promise<void>;
	getOrderByOid(oid: string): Order | undefined;
}

export const useAdminOrder = create<AdminOrderStoreState>((set, get) => ({
	orders: [],
	loading: true,
	error: null,

	initOrder(orders) {
		set({ loading: false, orders, error: null });
	},

	async updateOrderStatus(oid, status) {
		set({ loading: true, error: null });
		try {
			await AdminService.Order.updateStatus({ oid, status });
		} catch (err: any) {
			const msg = err.message || "Failed to update order status";
			set({ error: msg });
			throw err;
		} finally {
			set({ loading: false });
		}
	},

	async updateOrderDetails(oid, payload) {
		set({ loading: true, error: null });
		try {
			await AdminService.Order.updateDetails({
				...payload,
				oid,
			});
		} catch (err: any) {
			const msg = err.message || "Failed to update order details";
			set({ error: msg });
			throw err;
		} finally {
			set({ loading: false });
		}
	},

	getOrderByOid(oid) {
		return get().orders.find((o) => o.oid === oid);
	},
}));
