import { Product } from "@shared/types";
import { create } from "zustand";
import { productCollection } from "../services/firebase/productService";

export interface ProductStoreState {
	loading: boolean;
	products: Product[];
	productMap: Map<string, Product>;
	getProductById(pid: Product["pid"]): Product | null;
}

export const useProduct = create<ProductStoreState>((set, get) => {
	productCollection.onSnapshot((snapshot) => {
		const productArray = snapshot.docs.map((doc) => doc.data());
		set({
			products: productArray,
			productMap: new Map(productArray.map((doc) => [doc.pid, doc])),
			loading: false,
		});
	});

	return {
		loading: true,
		products: [],
		productMap: new Map(),

		getProductById: (pid) => get().productMap.get(pid) ?? null,
	};
});
