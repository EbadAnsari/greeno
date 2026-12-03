import { Assignment } from "./delivery/Assignment.type";
import { Vehicle } from "./delivery/Vehicle.type";
import {
	Address,
	AdminProfile,
	Cart,
	DeliveryBoyProfile,
	Order,
	Product,
	UserProfile,
	Wishlist,
} from "./index.type";

export enum Collections {
	AdminProfile = "admin-profiles",
	UserProfile = "user-profiles",

	DeliveryBoyProfile = "delivery-boy-profiles",
	Assignment = "delivery-assignments",
	Vehicle = "vehicles",

	Product = "products",
	Order = "orders",
}

export enum SubCollections {
	Cart = `${Collections.UserProfile}:cart`,
	Address = `${Collections.UserProfile}:address`,
	Wishlist = `${Collections.UserProfile}:wishlist`,
}

export interface CollectionType {
	[Collections.AdminProfile]: AdminProfile;
	[Collections.UserProfile]: UserProfile;

	[Collections.DeliveryBoyProfile]: DeliveryBoyProfile;
	[Collections.Assignment]: Assignment;
	[Collections.Vehicle]: Vehicle;

	[Collections.Product]: Product;
	[Collections.Order]: Order;

	[SubCollections.Cart]: Cart;
	[SubCollections.Address]: Address;
	[SubCollections.Wishlist]: Wishlist;
}

export const CollectionIDs = {
	[Collections.AdminProfile]: "uid" as const,
	[Collections.UserProfile]: "uid" as const,

	[Collections.DeliveryBoyProfile]: "uid" as const,
	[Collections.Assignment]: "aid" as const,
	[Collections.Vehicle]: "vid" as const,

	[Collections.Product]: "pid" as const,
	[Collections.Order]: "oid" as const,

	[SubCollections.Cart]: "pid" as const,
	[SubCollections.Address]: "aid" as const,
	[SubCollections.Wishlist]: "pid" as const,
} as const;
