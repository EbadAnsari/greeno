import { FirestoreWrapper } from "@services";
import { Collections, Product } from "@shared/types";
import { create } from "zustand";

export const productCollection = new FirestoreWrapper(Collections.Product);

export interface ProductStoreState {
	loading: boolean;
	products: Product[];
	productMap: Map<string, Product>;

	initializeProducts(products: Product[]): void;
	getProductById(pid: Product["pid"]): Product | null;
}

export const useProduct = create<ProductStoreState>((set, get) => ({
	loading: true,
	products: [],
	productMap: new Map(),

	initializeProducts(products) {
		set({
			products: products,
			productMap: new Map(products.map((doc) => [doc.pid, doc])),
			loading: false,
		});
	},

	getProductById: (pid) => get().productMap.get(pid) ?? null,
}));
