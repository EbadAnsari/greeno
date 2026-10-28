import { FirestoreWrapper } from "@fb/firestore.utils";
import { AdminService } from "@services";
import { Collections, Order, OrderType } from "@shared/types";
import { create } from "zustand";

export const adminOrderCollection = new FirestoreWrapper(Collections.Order);

export interface AdminOrderStoreState {
	orders: Order[];
	loading: boolean;
	error: string | null;
	actionLoading: boolean;

	initOrderListener(): () => void;
	updateOrderStatus(oid: string, status: OrderType.Status): Promise<void>;
	updateOrderDetails(
		oid: string,
		payload: Parameters<typeof AdminService.updateOrderDetails>[0],
	): Promise<void>;
	getOrderByOid(oid: string): Order | undefined;
}

export const useAdminOrder = create<AdminOrderStoreState>((set, get) => ({
	orders: [],
	loading: true,
	error: null,
	actionLoading: false,

	initOrderListener() {
		set({ loading: true });
		return adminOrderCollection.onSnapshot((snapshot) => {
			const orderArray = snapshot.docs.map((doc) => doc.data());
			set({
				orders: orderArray,
				loading: false,
				error: null,
			});
		});
	},

	async updateOrderStatus(oid, status) {
		set({ actionLoading: true, error: null });
		try {
			await AdminService.updateOrderStatus({ oid, status });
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
			await AdminService.updateOrderDetails({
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
