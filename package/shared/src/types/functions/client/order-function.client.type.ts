import { Order, OrderSchema } from "../../collections/index.type";
import { Response } from "../index.function.type";

export interface PlaceOrderPayload {
	orderPayload: OrderSchema.Types.PlaceOrder;
}
export type PlaceOrderResponse = Response<{ order: Order }>;

export interface CancelOrderPayload extends Pick<Order, "oid"> { }
export type CancelOrderResponse = Response<{ isOrderCancelled: boolean }>;
