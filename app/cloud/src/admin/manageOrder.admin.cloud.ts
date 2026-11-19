import {
	UpdateOrderDetailsPayload,
	UpdateOrderDetailsResponse,
	UpdateOrderStatusPayload,
	UpdateOrderStatusResponse,
} from "@shared/types";
import { serverConfig } from "@utils/config";
import { ServerError } from "@utils/error/error.utils";
import { orderCollection } from "@utils/firestore.utils";
import { Sanitize } from "@utils/sanitize/index.sanitize";
import { verifyAdmin } from "@utils/verifyAdmin.utils";
import { onCall } from "firebase-functions/https";

/**
 * Update order status (Admin Only)
 */
export const updateOrderStatus = onCall<
	UpdateOrderStatusPayload,
	UpdateOrderStatusResponse
>(serverConfig, async (request) => {
	await verifyAdmin(request.auth);

	const { oid, status } = request.data || {};
	if (!oid) throw ServerError.invalidArgument("Order ID (oid) is required.");

	const existingDoc = await orderCollection.get(oid);
	if (!existingDoc.exists)
		throw ServerError.notFound(`Order with ID ${oid} does not exist.`);

	const sanitized = Sanitize.OrderUpdate({ status });
	await orderCollection.update(oid, sanitized);

	return {
		success: true,
		oid,
	};
});

/**
 * Update order details (Admin Only)
 */
export const updateOrderDetails = onCall<
	UpdateOrderDetailsPayload,
	UpdateOrderDetailsResponse
>(serverConfig, async (request) => {
	await verifyAdmin(request.auth);

	throw ServerError.internal("Fnction not imlemented");

	const { oid, ...updateFields } = request.data || {};
	if (!oid) throw ServerError.invalidArgument("Order ID (oid) is required.");

	const existingDoc = await orderCollection.get(oid);
	if (!existingDoc.exists)
		throw ServerError.notFound(`Order with ID ${oid} does not exist.`);

	// const sanitized = Sanitize.OrderUpdate(updateFields);
	// await orderCollection.update(oid, sanitized);

	return {
		success: true,
		oid,
	};
});
