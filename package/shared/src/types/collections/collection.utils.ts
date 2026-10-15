import { Cart, Order, Product, Profile } from ".";

type SubCollectionInitials = "p";

type CollectionInitials = "o" | "p" | "u";

export enum SubCollections {
	Cart = "profiles:carts",
}

export enum Collections {
	Order = "orders",
	Product = "products",
	Profile = "profiles",
}

export interface CollectionType {
	[Collections.Order]: Order;
	[Collections.Product]: Product;
	[Collections.Profile]: Profile;

	[SubCollections.Cart]: Cart;
}

export const CollectionIDs: Record<
	keyof CollectionType,
	`${CollectionInitials | SubCollectionInitials}id`
> = {
	[Collections.Order]: "oid",
	[Collections.Product]: "pid",
	[Collections.Profile]: "uid",

	[SubCollections.Cart]: "pid",
} as const;
