import { FirestoreWrapper } from "@services";
import { Collections, Product, ProductsType } from "@shared/types";
import { fetchProducts } from "@utils/fetchProducts";
import { DocumentSnapshot } from "firebase/firestore";
import { create } from "zustand";

export const productCollection = new FirestoreWrapper(Collections.Product);

export interface CategoryMeta {
	limit: number;
	lastDocument?: DocumentSnapshot<Product>;
}

export interface ProductStoreState {
	loading: boolean;
	productsByCategory: Record<
		Exclude<ProductsType.Category["type"], "all">,
		Product[]
	>;

	categoryMeta: Record<
		Exclude<ProductsType.Category["type"], "all">,
		CategoryMeta
	>;

	next(
		category: Exclude<ProductsType.Category["type"], "all">,
		n: number,
	): Promise<void>;

	initializeProducts(products: ProductStoreState["productsByCategory"]): void;
	getAllProducts(): Product[];
	getProductById(pid: Product["pid"]): Product | null;
}

export const useProduct = create<ProductStoreState>((set, get) => {
	function updateCategoryMeta(
		category: Exclude<ProductsType.Category["type"], "all">,
		meta: Partial<CategoryMeta>,
		products: Product[],
	) {
		const currentMeta = get().categoryMeta[category];
		const categoryProducts = {
			...get().productsByCategory[category],
			products,
		};
		set({
			categoryMeta: {
				...get().categoryMeta,
				[category]: { ...currentMeta, ...meta },
			},
			productsByCategory: {
				...get().productsByCategory,
				[category]: categoryProducts,
			},
		});
	}

	return {
		loading: true,
		productsByCategory: {
			"cut-veg": [],
			flowers: [],
			fruits: [],
			vegetables: [],
		},

		categoryMeta: {
			"cut-veg": { limit: 10 },
			flowers: { limit: 10 },
			fruits: { limit: 10 },
			vegetables: { limit: 10 },
		},

		initializeProducts(products) {
			set({
				productsByCategory: products,
				loading: false,
			});
		},

		async next(category, n) {
			const meta = get().categoryMeta[category];

			const result = await fetchProducts({ [category]: meta });

			updateCategoryMeta(
				category,
				{
					limit: meta.limit + n,
				},
				result[category],
			);
		},

		getAllProducts() {
			return Object.values(get().productsByCategory).flat();
		},

		getProductById: (pid) =>
			get()
				.getAllProducts()
				.find((product) => pid === product.pid) ?? null,
	};
});
