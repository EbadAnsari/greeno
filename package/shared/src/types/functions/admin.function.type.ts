import { Vomit } from "../../utility";
import { DocID } from "../../utils/firestore.utils";
import {
	DeliveryBoyType,
	Order,
	Product,
	Profile,
} from "../collections/index.type";
import { Response } from "./index.function.type";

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

export interface ToggleUserBlockPayload {
	uid: DocID;
	isBlocked: boolean;
}
export type ToggleUserBlockResponse = Response<{ uid: DocID }>;

export interface UpdateAdminProfilePayload {
	profile: Partial<Profile.Admin>;
}
export type UpdateAdminProfileResponse = Response<{ success: true }>;

export interface UpdateOrderStatusPayload {
	oid: DocID;
	status: Order["status"];
}
export type UpdateOrderStatusResponse = Response<{ oid: DocID }>;

export interface UpdateOrderDetailsPayload {
	oid: DocID;
	deliverySlot?: string;
	estimatedDelivery?: string;
	paymentMethod?: Order["paymentDetails"]["method"];
	deliveryBoyId?: string;
	deliveryBoyName?: string;
	deliveryBoyPhone?: string;
}
export type UpdateOrderDetailsResponse = Response<{ oid: DocID }>;

export type ChangeUserRolePayload = {
	targetUid: DocID;
	secret: string;
} & (
	| {
			roleToSet: Profile.Role.User | Profile.Role.Admin;
	  }
	| {
			roleToSet: Profile.Role.DeliveryBoy;
			vehicleDetails: DeliveryBoyType.VehicleDetails;
	  }
);
export type ChangeUserRoleResponse = Response<{
	targetUid: DocID;
	role: Profile.Role;
}>;

export interface MakeDeliveryBoyPayload {
	uid?: DocID;
	vehicleDetails?: DeliveryBoyType.VehicleDetails;
	assignedZone?: Profile.DeliveryBoy["assignedZone"];
}
export type MakeDeliveryBoyResponse = Response<{
	uid: DocID;
	type: Profile.Role.DeliveryBoy;
}>;
