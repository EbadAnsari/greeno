import { Order, OrderType } from "@shared/types";
import { ServerError } from "@utils/error/error.utils";

export function sanitizeOrderUpdate(
	payload: Partial<Order>,
): Partial<Pick<Order, "status" | "delivery" | "price" | "items">> {
	if (!payload || typeof payload !== "object")
		throw ServerError.invalidArgument(
			"Order update payload must be an object.",
		);

	const sanitized: Partial<
		Pick<Order, "status" | "delivery" | "price" | "items">
	> = {};

	if (payload.status !== undefined) {
		if (!Object.values(OrderType.Status).includes(payload.status))
			throw ServerError.invalidArgument("Invalid order status.");
		sanitized.status = payload.status;
	}

	if (payload.delivery !== undefined) {
		if (typeof payload.delivery !== "object" || !payload.delivery)
			throw ServerError.invalidArgument("Invalid delivery details.");

		sanitized.delivery = {
			...payload.delivery,
			deliverySlot: String(payload.delivery.deliverySlot || "").trim(),
			estimatedDelivery: String(
				payload.delivery.estimatedDelivery || "",
			).trim(),
		};
	}

	if (payload.price !== undefined) {
		if (typeof payload.price !== "object" || !payload.price)
			throw ServerError.invalidArgument("Invalid price details.");

		sanitized.price = {
			...payload.price,
			totalAmount: Number(payload.price.totalAmount || 0),
			discount: Number(payload.price.discount || 0),
			deliveryFee: Number(payload.price.deliveryFee || 0),
		};
	}

	if (payload.items !== undefined) {
		if (!Array.isArray(payload.items))
			throw ServerError.invalidArgument("Items must be an array.");

		sanitized.items = payload.items.map((item: any) => ({
			pid: String(item.pid),
			product: item.product,
			quantity: Number(item.quantity || 1),
		}));
	}

	return sanitized;
}
