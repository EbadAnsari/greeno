import {
	CancelOrderPayload,
	CancelOrderResponse,
	Order,
	OrderType,
	PlaceOrderPayload,
	PlaceOrderResponse,
} from "@shared/types";
import { db, serverConfig } from "@utils/config";
import { ServerError, userAuthenticated } from "@utils/error/error.utils";
import { cartCollection, orderCollection } from "@utils/firestore.utils";
import { Sanitize } from "@utils/sanitize/index.sanitize";
import { logger } from "firebase-functions";
import { onCall } from "firebase-functions/https";

export const placeOrder = onCall<PlaceOrderPayload, PlaceOrderResponse>(
	serverConfig,
	async (request) => {
		userAuthenticated(request.auth);

		const { uid } = request.auth;
		const { orderPayload } = request.data;

		logger.info(
			`Order ${OrderType.Status.Placed} request: uid #${request.auth.uid}`,
		);

		// Sanitize the order object.
		const { createdAt, delivery, items, paymentDetails, price } =
			await Sanitize.PlaceOrder(orderPayload);

		const orderDocumentRef = orderCollection.doc();
		const orderToPlace: Order = {
			uid,
			oid: orderDocumentRef.id,
			createdAt,
			status: OrderType.Status.Placed,

			items,

			price,
			paymentDetails,
			delivery: { ...delivery, boy: null },
		};

		try {
			await db.runTransaction(async (tx) => {
				try {
					// Write order
					tx.create(orderDocumentRef, orderToPlace);
				} catch (err: any) {
					if (err instanceof Error) {
						throw ServerError.invalidArgument(err.message);
					}
				}

				// set oid for ui side
				orderToPlace.oid = orderDocumentRef.id;

				// clear user cart
				await cartCollection.subCollection(uid).deleteCollection();
			});
		} catch (err: any) {
			if (err instanceof Error) {
				logger.error("Transaction failed", {
					message: err.message,
					stack: err.stack,
				});
				throw ServerError.internal(err.message);
			}
		}

		logger.info(
			`Order ${OrderType.Status.Placed}: uid #${request.auth.uid} oid #${orderDocumentRef.id}`,
		);

		return {
			success: true,
			order: orderToPlace,
		};
	},
);

export const cancelOrder = onCall<CancelOrderPayload, CancelOrderResponse>(
	serverConfig,
	async (request) => {
		userAuthenticated(request.auth);

		const { oid } = request.data;

		if (typeof oid !== "string")
			throw ServerError.invalidArgument("Invalid order id");

		logger.info(
			`Order ${OrderType.Status.Cancelled} request: uid #${request.auth.uid} oid #${oid}`,
		);

		let isOrderCancelled = false;
		try {
			isOrderCancelled = await db.runTransaction(async (tx) => {
				const cancelOrderRef = orderCollection.doc(request.data.oid);
				const cancelOrderData = (await tx.get(cancelOrderRef)).data();

				if (!cancelOrderData)
					throw ServerError.notFound(
						`Order with id #${oid} not found.`,
					);

				const { status } = cancelOrderData;

				const isCancellable =
					status === OrderType.Status.Placed ||
					status === OrderType.Status.Preparing;

				if (!isCancellable)
					throw ServerError.failedAuthentication(
						`Order cancel before shippment, but not when ${status}.`,
					);

				try {
					tx.update(cancelOrderRef, {
						status: OrderType.Status.Cancelled,
					});
					return true;
				} catch (err: any) {
					if (err instanceof Error)
						throw ServerError.internal(err.message);
					return false;
				}
			});
		} catch (err: any) {
			if (err instanceof Error) {
				logger.error("Transaction failed", {
					message: err.message,
					stack: err.stack,
				});
				throw ServerError.internal(err.message);
			}
		}

		logger.info(
			`Order ${OrderType.Status.Cancelled}: uid #${request.auth.uid} oid #${oid}`,
		);

		return {
			success: true,
			isOrderCancelled,
		};
	},
);
