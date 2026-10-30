import { Order, OrderType } from "@shared/types";
import { ServerError } from "@utils/error/error.utils";

export function sanitizeOrderUpdate(
	payload: unknown,
): Partial<Pick<Order, "status" | "deliveryDetails" | "price" | "items">> {
	if (!payload || typeof payload !== "object")
		throw ServerError.invalidArgument(
			"Order update payload must be an object.",
		);

	const data = payload as Record<string, any>;
	const sanitized: Partial<
		Pick<Order, "status" | "deliveryDetails" | "price" | "items">
	> = {};

	if (data.status !== undefined) {
		if (!Object.values(OrderType.Status).includes(data.status))
			throw ServerError.invalidArgument("Invalid order status.");
		sanitized.status = data.status;
	}

	if (data.deliveryDetails !== undefined) {
		if (typeof data.deliveryDetails !== "object" || !data.deliveryDetails)
			throw ServerError.invalidArgument("Invalid delivery details.");

		sanitized.deliveryDetails = {
			...data.deliveryDetails,
			deliverySlot: String(
				data.deliveryDetails.deliverySlot || "",
			).trim(),
			estimatedDelivery: String(
				data.deliveryDetails.estimatedDelivery || "",
			).trim(),
		};
	}

	if (data.price !== undefined) {
		if (typeof data.price !== "object" || !data.price)
			throw ServerError.invalidArgument("Invalid price details.");

		sanitized.price = {
			...data.price,
			totalAmount: Number(data.price.totalAmount || 0),
			discount: Number(data.price.discount || 0),
			deliveryFee: Number(data.price.deliveryFee || 0),
		};
	}

	if (data.items !== undefined) {
		if (!Array.isArray(data.items))
			throw ServerError.invalidArgument("Items must be an array.");

		sanitized.items = data.items.map((item: any) => ({
			pid: String(item.pid),
			product: item.product,
			quantity: Number(item.quantity || 1),
		}));
	}

	return sanitized;
}
