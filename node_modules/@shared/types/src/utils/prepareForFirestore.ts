import { Cart, Order, Product, Profile } from "../types/collections";
import { CollectionType } from "../types/collections/collection.utils";

function profiles(profile: Profile): Profile {
	return {
		...profile,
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

function cart(cart: Cart): Cart {
	const { product, ...restCartItem } = cart;
	return restCartItem as Cart;
}

export const prepareForFirestore: {
	[K in keyof CollectionType]: (
		schema: CollectionType[K],
	) => CollectionType[K];
} = {
	profiles,
	orders,
	products,
	"profiles:carts": cart,
};
