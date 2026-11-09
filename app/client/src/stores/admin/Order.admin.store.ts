import { AdminService } from "@services";
import { Order, OrderType } from "@shared/types";
import { create } from "zustand";

export interface AdminOrderStoreState {
	orders: Order[];
	loading: boolean;
	error: string | null;
	actionLoading: boolean;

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
	actionLoading: false,

	initOrder(orders) {
		set({ loading: true, orders, error: null });
	},

	async updateOrderStatus(oid, status) {
		set({ actionLoading: true, error: null });
		try {
			await AdminService.Order.updateStatus({ oid, status });
		} catch (err: any) {
			const msg = err.message || "Failed to update order status";
			set({ error: msg });
			throw err;
		} finally {
			set({ actionLoading: false });
		}
	},

	async updateOrderDetails(oid, payload) {
		set({ actionLoading: true, error: null });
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
			set({ actionLoading: false });
		}
	},

	getOrderByOid(oid) {
		return get().orders.find((o) => o.oid === oid);
	},
}));
