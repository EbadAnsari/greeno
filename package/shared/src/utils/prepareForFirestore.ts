import { Order, Product, Profile } from "../types/collections";
import { CollectionType } from "../types/collections/collection.utils";

function profiles(profile: Profile): Profile {
	return {
		...profile,
		cartItems: profile.cartItems.map((item) => ({
			...item,
			product: { pid: item.product.pid },
		})) as Profile["cartItems"],
		wishlist: profile.wishlist.map((item) => ({
			...item,
			products: { pid: item.product.pid },
		})) as Profile["wishlist"],
	};
}
function orders(order: Order): Order {
	return order;
}
function products(product: Product): Product {
	return product;
}

export const prepareForFirestore: {
	[K in keyof CollectionType]: (
		schema: CollectionType[K],
	) => CollectionType[K];
} = {
	profiles,
	orders,
	products,
};
