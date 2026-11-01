import { Address, Cart, Order, Product, Profile, Wishlist } from "./index.type";

type SubCollectionInitials = "p" | "a";

type CollectionInitials = "o" | "p" | "u";

export enum SubCollections {
	Cart = "profiles:carts",
	Address = "profiles:address",
	Wishlist = "profiles:wishlist",
}

export enum Collections {
	Product = "products",
	Profile = "profiles",
	Order = "orders",
}

export interface CollectionType {
	[Collections.Product]: Product;
	[Collections.Profile]: Profile;
	[Collections.Order]: Order;

	[SubCollections.Cart]: Cart;
	[SubCollections.Address]: Address;
	[SubCollections.Wishlist]: Wishlist;
}

export const CollectionIDs = {
	[Collections.Product]: "pid",
	[Collections.Profile]: "uid",
	[Collections.Order]: "oid",

	[SubCollections.Cart]: "pid",
	[SubCollections.Address]: "aid",
	[SubCollections.Wishlist]: "pid",
} as const;

type Type = Collections.Product;

const a: (typeof CollectionIDs)[Type] = "pid";
