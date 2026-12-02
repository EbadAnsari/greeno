import { Vomit } from "../../utility";
import { DocID } from "../../utils/firestore.utils";
import {
	AdminProfile,
	DeliveryBoyProfile,
	Order,
	Product,
	Profile,
} from "../collections/index.type";
import { Response } from "./index.function.type";

export interface CreateProductPayload {
	product: Vomit<Product, "pid">;
}
export interface CreateProductResponse extends Response<{ pid: DocID }> {}

export interface UpdateProductPayload {
	pid: DocID;
	product: Partial<Product>;
}
export interface UpdateProductResponse extends Response<{ pid: DocID }> {}

export interface ToggleProductStatusPayload {
	pid: DocID;
	inStock?: boolean;
	isDeactivated?: boolean;
}
export interface ToggleProductStatusResponse extends Response<{ pid: DocID }> {}

export interface DeleteProductPayload {
	pid: DocID;
}
export interface DeleteProductResponse extends Response<{ pid: DocID }> {}

export interface ToggleUserBlockPayload {
	uid: DocID;
	isBlocked: boolean;
}
export interface ToggleUserBlockResponse extends Response<{ uid: DocID }> {}

export interface UpdateAdminProfilePayload {
	profile: Partial<AdminProfile>;
}
export interface UpdateAdminProfileResponse extends Response<{
	success: true;
}> {}

export interface UpdateOrderStatusPayload {
	oid: DocID;
	status: Order["status"];
}
export interface UpdateOrderStatusResponse extends Response<{ oid: DocID }> {}

export interface UpdateOrderDetailsPayload {
	oid: DocID;
	deliverySlot?: string;
	estimatedDelivery?: string;
	paymentMethod?: Order["paymentDetails"]["method"];
	deliveryBoyId?: string;
	deliveryBoyName?: string;
	deliveryBoyPhone?: string;
}
export interface UpdateOrderDetailsResponse extends Response<{ oid: DocID }> {}

export type ChangeUserRolePayload = {
	targetUid: DocID;
	secret: string;
} & (
	| {
			roleToSet: Exclude<Profile.Role, Profile.Role.DeliveryBoy>;
	  }
	| ({
			roleToSet: Profile.Role.DeliveryBoy;
	  } & Pick<DeliveryBoyProfile, "drivingLicense">)
);
export interface ChangeUserRoleResponse extends Response<{
	targetUid: DocID;
	role: Profile.Role;
}> {}

export interface MakeDeliveryBoyPayload {
	uid: DocID;
}
export interface MakeDeliveryBoyResponse extends Response<{
	uid: DocID;
	type: Profile.Role.DeliveryBoy;
}> {}
