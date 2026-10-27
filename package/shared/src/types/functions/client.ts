import { DocID } from "@utils/firestore.utils";
import { Order } from "../collections";

export type Response<T = null | undefined> = Promise<
	{
		success: true;
	} & T
>;

export interface PlaceOrder {
	orderPayload: Order;
}
export type PlaceOrderResponse = Response<{ oid: DocID }>;
