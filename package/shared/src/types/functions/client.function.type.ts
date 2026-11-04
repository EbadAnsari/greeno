import { DocID } from "../../utils/firestore.utils";
import { Order } from "../collections/index.type";

export type Response<T = null | undefined> = Promise<
	{
		success: true;
	} & T
>;

export interface PlaceOrderPayload {
	orderPayload: Order;
}
export type PlaceOrderResponse = Response<{ oid: DocID }>;
