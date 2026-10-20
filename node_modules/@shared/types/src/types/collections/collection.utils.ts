import { Address, Cart, Order, Product, Profile } from ".";

type SubCollectionInitials = "p" | "a";

type CollectionInitials = "o" | "p" | "u";

export enum SubCollections {
	Cart = "profiles:carts",
	Order = "profiles:orders",
	Address = "profiles:address",
}

export enum Collections {
	Product = "products",
	Profile = "profiles",
}

export interface CollectionType {
	[Collections.Product]: Product;
	[Collections.Profile]: Profile;

	[SubCollections.Cart]: Cart;
	[SubCollections.Order]: Order;
	[SubCollections.Address]: Address;
}

export const CollectionIDs: Record<
	keyof CollectionType,
	`${CollectionInitials | SubCollectionInitials}id`
> = {
	[Collections.Product]: "pid",
	[Collections.Profile]: "uid",

	[SubCollections.Cart]: "pid",
	[SubCollections.Order]: "oid",
	[SubCollections.Address]: "aid",
} as const;
