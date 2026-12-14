import { Product, ProductsType } from "@shared/types";
import {
	CategoryMeta,
	productCollection,
	ProductStoreState,
} from "@stores/client";

function startAfter(meta: CategoryMeta) {
	return meta.lastDocument
		? [productCollection.startAfter(meta.lastDocument)]
		: [];
}

export async function fetchProducts(
	categoryMeta: Partial<ProductStoreState["categoryMeta"]>,
) {
	const categories = Object.entries(categoryMeta);

	return (
		await Promise.all(
			categories.map(([category, meta]) =>
				productCollection.getDocs(
					productCollection.query(
						productCollection.where(
							"category.type",
							"==",
							category,
						),
						productCollection.orderBy("name"),
						productCollection.orderBy("__name__"),
						...startAfter(meta),
						productCollection.limit(meta.limit),
					),
				),
			),
		)
	).reduce(
		(prev, curr, index) => {
			return {
				...prev,
				[categories[index][0]]: curr.docs.map((doc) => doc.data()),
			};
		},
		categories.reduce(
			(past, [present, _]) => ({ ...past, [present]: [] }),
			{} as Record<ProductsType.Category["type"], Product[]>,
		),
	);
}
