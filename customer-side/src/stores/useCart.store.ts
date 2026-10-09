import { CartItem, DocID } from "@shared/types";
import { serverTimestamp } from "firebase/firestore";
import { create } from "zustand";
import { profileCollection, useProfile } from "./useProfile.store";

interface CartStoreState {
	cartItems: CartItem[];
	uid: DocID | null;

	setCartItems(cartItems: CartItem[]): Promise<void>;
	addToCart(
		type: CartItem["type"],
		product: CartItem["product"],
		quantity?: number,
	): Promise<void>;
	updateCartProductQuantity(pid: string, quantity: number): Promise<void>;
	clearCart(): Promise<void>;

	getItemQuantity(pid: string): number;
	getCartQuantity(): number;
	getTotalCartAmount(): number;

	getProductByID(pid: string): CartItem | null;
}

export const useCart = create<CartStoreState>((set, get) => {
	return {
		cartItems: [],
		uid: null,

		async setCartItems(cartItems) {
			const { uid } = get();
			if (!uid) return;
			set({ cartItems: { ...cartItems } });
			await profileCollection.updateDoc(uid, { cartItems });
		},

		async addToCart(type, product, quantity = 1) {
			const { uid, cartItems } = get();
			if (!uid) return;

			const cartItem: CartItem = {
				type,
				product,
				quantity,
				addedAt: serverTimestamp(),
			};

			const itemInCart = cartItems.find(
				(item) => item.product.pid === cartItem.product.pid,
			);

			if (itemInCart) itemInCart.quantity += 1;
			else cartItems.push(cartItem);

			await profileCollection.updateDoc(uid, {
				cartItems,
			});

			set({ cartItems: { ...cartItems } });
		},

		async updateCartProductQuantity(pid, quantity) {
			const { uid, cartItems } = get();
			if (!uid) return;

			const itemInCart = cartItems.find(
				(item) => item.product.pid === pid,
			);
			if (!itemInCart) return;

			itemInCart.quantity += quantity;

			await profileCollection.updateDoc(uid, {
				cartItems,
			});

			set({ cartItems: { ...cartItems } });
		},

		async clearCart() {
			const { uid } = get();
			if (!uid) return;

			await profileCollection.updateDoc(uid, {
				cartItems: [],
			});

			set({ cartItems: [] });
		},

		getItemQuantity(pid) {
			return get().getProductByID(pid)?.quantity ?? 0;
		},
		getCartQuantity() {
			return get().cartItems.reduce(
				(total, item) => total + item.quantity,
				0,
			);
		},

		getTotalCartAmount() {
			return get().cartItems.reduce(
				(total, item) =>
					total + item.quantity * item.product.pricing.price,
				0,
			);
		},

		getProductByID(pid) {
			return (
				get().cartItems.find((item) => item.product.pid === pid) || null
			);
		},
	};
});

useProfile.subscribe(({ profile }) => {
	if (!profile?.uid) return;
	useCart.setState({ uid: profile.uid, cartItems: profile.cartItems });
});
