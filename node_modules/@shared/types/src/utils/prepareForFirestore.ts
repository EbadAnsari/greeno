import { CollectionType } from "../types/collections/collection.utils";
import {
	Address,
	Cart,
	DeliveryAssignment,
	Order,
	Product,
	Profile,
	Wishlist,
} from "../types/collections/index.type";

function profiles(profile: Profile.Profile): Profile.Profile {
	return profile;
}
function orders(order: Order): Order {
	return order;
}
function products(product: Product): Product {
	return product;
}

function cart(cart: Cart): Cart {
	return cart;
}

function address(address: Address): Address {
	return address;
}

function wishlist(wishlist: Wishlist): Wishlist {
	return wishlist;
}

function deliveryAssignments(
	assignment: DeliveryAssignment,
): DeliveryAssignment {
	return assignment;
}

export const prepareForFirestore: {
	[K in keyof CollectionType]: (
		schema: CollectionType[K],
	) => CollectionType[K];
} = {
	profiles,
	products,
	orders,
	"profiles:address": address,
	"profiles:cart": cart,
	"profiles:wishlist": wishlist,
	deliveryAssignments,
};
