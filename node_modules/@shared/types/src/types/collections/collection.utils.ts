import { Order, Product, Profile } from ".";

type CollectionInitials = "o" | "p" | "u";

export enum Collections {
	Order = "orders",
	Product = "products",
	Profile = "profiles",
}

export interface CollectionType {
	[Collections.Order]: Order;
	[Collections.Product]: Product;
	[Collections.Profile]: Profile;
}

export const CollectionIDs: Record<
	keyof CollectionType,
	`${CollectionInitials}id`
> = {
	orders: "oid",
	products: "pid",
	profiles: "uid",
} as const;
