import { Product } from "@shared/types";
import { create } from "zustand";
import { productCollection } from "../services/firebase/productService";
import { useProfile } from "./useProfile.store";

export interface ProductStoreState {
	loading: boolean;

	products: Product[];
	setProducts(products: Product[]): void;

	getProductById(pid: Product["pid"]): Product | null;
}

export const useProduct = create<ProductStoreState>((set, get) => {
	productCollection.onSnapshot((snapshot) => {
		set({
			products: snapshot.docs.map((doc) => doc.data()),
			loading: false,
		});
	});

	return {
		loading: true,

		products: [],
		setProducts: (products) => set({ products, loading: false }),

		getProductById: (pid) =>
			get().products.find((product) => product.pid === pid) ?? null,
	};
});

useProfile.subscribe(({ profile }) => {
	const { products } = useProduct.getState();
	if (!profile || !products.length) return;

	profile.cartItems = profile.cartItems.map((cartItem) => {
		const product = products.find(
			(product) => product.pid === cartItem.product.pid,
		)!;
		if (!product) throw new Error("Product not found");
		cartItem.product = { ...product, pid: cartItem.product.pid };
		return cartItem;
	});
});
