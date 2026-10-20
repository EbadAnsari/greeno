import {
	Address,
	Cart,
	Order,
	Product,
	Profile,
	Wishlist,
} from "../types/collections";
import { CollectionType } from "../types/collections/collection.utils";

function profiles(profile: Profile): Profile {
	return {
		...profile,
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

function address(address: Address): Address {
	return address;
}

function wishlist(wishlist: Wishlist): Wishlist {
	return wishlist;
}

export const prepareForFirestore: {
	[K in keyof CollectionType]: (
		schema: CollectionType[K],
	) => CollectionType[K];
} = {
	profiles,
	products,
	"profiles:address": address,
	"profiles:orders": orders,
	"profiles:carts": cart,
};
