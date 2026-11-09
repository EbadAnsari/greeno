import { PlaceOrderPayload, PlaceOrderResponse } from "@shared/types";
import { db, serverConfig } from "@utils/config";
import { userAuthenticated } from "@utils/error/error.utils";
import { cartCollection, orderCollection } from "@utils/firestore.utils";
import { Sanitize } from "@utils/sanitize/index.sanitize";
import { onCall } from "firebase-functions/https";

export const placeOrder = onCall<PlaceOrderPayload, PlaceOrderResponse>(
	serverConfig,
	async (request) => {
		userAuthenticated(request.auth);

		const uid = request.auth.uid;
		const { orderPayload } = request.data;

		// Sanitize the order object.
		const sanitizedOrder = await Sanitize.Order(orderPayload, uid);

		const orderDocumentRef = orderCollection.doc();

		db.runTransaction(async (tx) => {
			// Write order
			tx.create(orderDocumentRef, sanitizedOrder);

			// clear user cart
			await cartCollection.deleteCollection(
				cartCollection.subCollection(uid),
			);
		});

		return {
			success: true,
			oid: orderDocumentRef.id,
		};
	},
);
