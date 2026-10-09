import { Collections, DocID, Order } from "@shared/types";
import { Unsubscribe } from "firebase/firestore";
import { create } from "zustand";
import { FirestoreWrapper } from "../services/firebase/firestore.utils";
import { useCart } from "./useCart.store";
import { useProfile } from "./useProfile.store";

export const orderCollection = new FirestoreWrapper(Collections.Order);

export type OrderPlacementPayload = Omit<
	Order,
	"oid" | "customerId" | "createdAt" | "status"
> & {
	oid?: string;
	status?: Order["status"];
	createdAt?: string;
};

export interface OrderStoreState {
	orders: Order[];
	activeOrder: Order | null;
	loading: boolean;
	error: string | null;
	uid: DocID | null;

	// Core Actions
	setOrders(orders: Order[]): void;
	setActiveOrder(order: Order | null): void;
	fetchCustomerOrders(): Promise<void>;
	subscribeCustomerOrders(): () => void;
	subscribeToOrder(oid: string): () => void;

	// Place order from payload or directly converting current cart
	placeOrder(payload: OrderPlacementPayload): Promise<Order>;
	cancelOrder(oid: string): Promise<void>;

	// Selectors / Helpers
	getOrderByID(oid: string): Order | null;
	getRecentOrder(): Order | null;
	getOrdersByStatus(status: Order["status"]): Order[];
	getTotalSpent(): number;
}

// Track active subscription internally
let activeOrdersUnsubscribe: Unsubscribe | null = null;
let activeSingleOrderUnsubscribe: Unsubscribe | null = null;

export const useOrder = create<OrderStoreState>((set, get) => ({
	orders: [],
	activeOrder: null,
	loading: false,
	error: null,
	uid: null,

	setOrders(orders) {
		set({ orders, loading: false });
	},

	setActiveOrder(activeOrder) {
		set({ activeOrder });
	},

	async fetchCustomerOrders() {
		const { uid } = get();
		if (!uid) return;

		set({ loading: true, error: null });
		try {
			const q = orderCollection.query(
				orderCollection.where("customerId", "==", uid),
			);
			const snapshot = await orderCollection.getDocs(q);
			const orders = snapshot.docs.map((docSnap) => docSnap.data());
			set({ orders, loading: false });
		} catch (err: any) {
			console.error("❌ [useOrder] Error fetching orders:", err);
			set({ error: err.message || "Failed to fetch orders", loading: false });
		}
	},

	subscribeCustomerOrders() {
		const { uid } = get();
		if (!uid) {
			return () => {};
		}

		if (activeOrdersUnsubscribe) {
			activeOrdersUnsubscribe();
			activeOrdersUnsubscribe = null;
		}

		set({ loading: true, error: null });

		const q = orderCollection.query(
			orderCollection.where("customerId", "==", uid),
		);

		activeOrdersUnsubscribe = orderCollection.onSnapshot((snapshot) => {
			const orders = snapshot.docs.map((docSnap) => docSnap.data());
			set({ orders, loading: false });
		}, q);

		return () => {
			if (activeOrdersUnsubscribe) {
				activeOrdersUnsubscribe();
				activeOrdersUnsubscribe = null;
			}
		};
	},

	subscribeToOrder(oid: string) {
		if (activeSingleOrderUnsubscribe) {
			activeSingleOrderUnsubscribe();
			activeSingleOrderUnsubscribe = null;
		}

		const cleanOid = oid.replace(/^#/, "");
		const q = orderCollection.query(
			orderCollection.where("oid", "==", cleanOid),
		);

		activeSingleOrderUnsubscribe = orderCollection.onSnapshot((snapshot) => {
			if (!snapshot.empty) {
				const updatedOrder = snapshot.docs[0].data();
				set((state) => ({
					activeOrder:
						state.activeOrder?.oid === cleanOid
							? updatedOrder
							: state.activeOrder,
					orders: state.orders.map((o) =>
						o.oid === cleanOid ? updatedOrder : o,
					),
				}));
			}
		}, q);

		return () => {
			if (activeSingleOrderUnsubscribe) {
				activeSingleOrderUnsubscribe();
				activeSingleOrderUnsubscribe = null;
			}
		};
	},

	async placeOrder(payload: OrderPlacementPayload): Promise<Order> {
		const { uid } = get();
		const customerId = uid || "anonymous";

		set({ loading: true, error: null });

		try {
			const orderIdNum = Math.floor(10000 + Math.random() * 90000);
			const orderId = payload.oid ? payload.oid.replace(/^#/, "") : `UM${orderIdNum}`;

			const orderData: Order = {
				...payload,
				oid: orderId,
				customerId,
				status: payload.status ?? "PLACED",
				createdAt: payload.createdAt ?? new Date().toISOString(),
			};

			// Save to Firestore using orderCollection
			await orderCollection.setDoc(orderId, orderData);

			// Automatically clear the cart after successful order creation
			await useCart.getState().clearCart();

			// Update state optimistically
			set((state) => ({
				orders: [orderData, ...state.orders.filter((o) => o.oid !== orderId)],
				activeOrder: orderData,
				loading: false,
			}));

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

	async cancelOrder(oid: string) {
		set({ loading: true, error: null });
		try {
			const cleanOid = oid.replace(/^#/, "");
			await orderCollection.updateDoc(cleanOid, {
				status: "PLACED", // or cancelled status if extended
			} as any);

			set((state) => ({
				orders: state.orders.map((ord) =>
					ord.oid === cleanOid ? { ...ord, status: "PLACED" } : ord,
				),
				loading: false,
			}));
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
		const cleanOid = oid.replace(/^#/, "");
		return (
			get().orders.find(
				(order) => order.oid === cleanOid || order.oid === oid,
			) || null
		);
	},

	getRecentOrder() {
		const { orders } = get();
		if (!orders.length) return null;
		return [...orders].sort(
			(a, b) =>
				new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
		)[0];
	},

	getOrdersByStatus(status: Order["status"]) {
		return get().orders.filter((order) => order.status === status);
	},

	getTotalSpent() {
		return get().orders.reduce((acc, curr) => acc + (curr.total || 0), 0);
	},
}));

// Reusable pattern: Keep store synchronized with active authenticated user
useProfile.subscribe(({ profile, user }) => {
	const currentUid = profile?.uid || user?.uid || null;
	const prevUid = useOrder.getState().uid;

	if (currentUid !== prevUid) {
		useOrder.setState({ uid: currentUid });
		if (currentUid) {
			useOrder.getState().subscribeCustomerOrders();
		} else {
			useOrder.setState({ orders: [], activeOrder: null });
		}
	}
});
