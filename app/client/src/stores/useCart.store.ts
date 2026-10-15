import { cartCollection } from "@fb/cart.collection";
import { Cart, Product } from "@shared/types";
import { serverTimestamp } from "firebase/firestore";
import { create } from "zustand";

interface CartStoreState {
	cartItems: Cart[];

	populateProducts(products: Product[]): void;

	addToCart(product: Product, quantity?: number): Promise<void>;
	clearCart(): Promise<void>;

	getItemQuantity(pid: string): number;
	getCartQuantity(): number;

	getCartProductByID(pid: string): Cart | null;
}

export const useCart = create<CartStoreState>((set, get) => {
	function getCartProductByID(pid: Cart["pid"]) {
		return get().cartItems.find((item) => item.pid === pid) ?? null;
	}

	function createCart(product: Product): Cart {
		return {
			createdAt: serverTimestamp(),
			pid: product.pid,
			product,
			quantity: 0,
		};
	}

	async function updateCartQuantity(
		product: Product,
		quantity: Cart["quantity"],
	) {
		const cart =
			getCartProductByID(product.pid) ??
			(() => {
				get().cartItems.push(createCart(product));
				return get().cartItems.at(-1) as Cart;
			})();

		cart.quantity += quantity;

		if (cart.quantity > 0)
			await cartCollection.setDoc(cart.pid, {
				...cart,
			});
		else await cartCollection.deleteDoc(cart.pid);

		set({
			cartItems: get().cartItems.filter((item) => item.quantity > 0),
		});
	}

	return {
		cartItems: [],
		uid: null,

		populateProducts(products: Product[]) {
			set({
				cartItems: get().cartItems.map((cartItem) => {
					const product = products.find(
						(product) => product.pid === cartItem.pid,
					)!;
					if (!product) throw new Error("Product not found");
					cartItem.product = { ...product };
					return cartItem;
				}),
			});
		},

		async addToCart(product, quantity = 1) {
			updateCartQuantity(product, quantity);
		},

		async clearCart() {
			await cartCollection.deleteDocs(
				get().cartItems.map((cart) => cart.pid),
			);
			set({ cartItems: [] });
		},

		getItemQuantity(pid) {
			return getCartProductByID(pid)?.quantity ?? 0;
		},
		getCartQuantity() {
			return get().cartItems.reduce(
				(total, item) => total + item.quantity,
				0,
			);
		},

		getCartProductByID(pid) {
			return getCartProductByID(pid);
		},
	};
});
