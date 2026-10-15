import { Product } from "@shared/types";
import { create } from "zustand";
import { productCollection } from "../services/firebase/productService";
import { useCart } from "./useCart.store";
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

useProduct.subscribe(({ products }) => {
	const { profile } = useProfile.getState();
	if (!profile) return;
	useCart.getState().populateProducts(products);
});
