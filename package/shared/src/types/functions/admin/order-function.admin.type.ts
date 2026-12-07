import { DocID } from "../../../utils/firestore.utils";
import { Order } from "../../collections/client";
import { Response } from "../index.function.type";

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
