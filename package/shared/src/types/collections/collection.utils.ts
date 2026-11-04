import {
	Address,
	Cart,
	DeliveryAssignment,
	Order,
	Product,
	Profile,
	Wishlist,
} from "./index.type";

export enum SubCollections {
	Cart = "profiles:carts",
	Address = "profiles:address",
	Wishlist = "profiles:wishlist",
}

export enum Collections {
	Product = "products",
	Profile = "profiles",
	Order = "orders",
	DeliveryAssignment = "deliveryAssignments",
}

export interface CollectionType {
	[Collections.Product]: Product;
	[Collections.Profile]: Profile.Profile;
	[Collections.Order]: Order;
	[Collections.DeliveryAssignment]: DeliveryAssignment;

	[SubCollections.Cart]: Cart;
	[SubCollections.Address]: Address;
	[SubCollections.Wishlist]: Wishlist;
}

export const CollectionIDs = {
	[Collections.Product]: "pid",
	[Collections.Profile]: "uid",
	[Collections.Order]: "oid",
	[Collections.DeliveryAssignment]: "assignmentId",

	[SubCollections.Cart]: "pid",
	[SubCollections.Address]: "aid",
	[SubCollections.Wishlist]: "pid",
} as const;
