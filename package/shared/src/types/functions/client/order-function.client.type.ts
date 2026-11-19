import { Order, PlaceOrder } from "../../collections/index.type";
import { Response } from "../index.function.type";

export interface PlaceOrderPayload {
	orderPayload: PlaceOrder;
}
export type PlaceOrderResponse = Response<{ order: Order }>;

export interface CancelOrderPayload extends Pick<Order, "oid"> {}
export type CancelOrderResponse = Response<{ isOrderCancelled: boolean }>;
