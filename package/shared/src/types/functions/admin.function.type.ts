import { DocID } from "@utils/firestore.utils";
import { Vomit } from "../../utility";
import { Order, OrderType, Product, Profile } from "../collections/index.type";
import { Response } from "./client.function.type";

export interface CreateProductPayload {
	product: Vomit<Product, "pid">;
}
export type CreateProductResponse = Response<{ pid: DocID }>;

export interface UpdateProductPayload {
	pid: DocID;
	product: Partial<Product>;
}
export type UpdateProductResponse = Response<{ pid: DocID }>;

export interface ToggleProductStatusPayload {
	pid: DocID;
	inStock?: boolean;
	isDeactivated?: boolean;
}
export type ToggleProductStatusResponse = Response<{ pid: DocID }>;

export interface DeleteProductPayload {
	pid: DocID;
}
export type DeleteProductResponse = Response<{ pid: DocID }>;

export interface UpdateOrderStatusPayload {
	oid: DocID;
	status: OrderType.Status;
}
export type UpdateOrderStatusResponse = Response<{ oid: DocID }>;

export interface UpdateOrderDetailsPayload {
	oid: DocID;
	deliveryDetails?: Order["deliveryDetails"];
	status?: OrderType.Status;
	items?: Order["items"];
	price?: Partial<Order["price"]>;
}
export type UpdateOrderDetailsResponse = Response<{ oid: DocID }>;

export interface ToggleUserBlockPayload {
	uid: DocID;
	isBlocked: boolean;
}
export type ToggleUserBlockResponse = Response<{
	uid: DocID;
	isBlocked: boolean;
}>;

export interface UpdateAdminProfilePayload {
	profile: Partial<Profile>;
}
export type UpdateAdminProfileResponse = Response<{ uid: DocID }>;
