import {
	DocIDSchema,
	RemoveAddressPayload,
	RemoveAddressResponse,
} from "@shared/types";
import { serverConfig } from "@utils/config";
import { ServerError, userAuthenticated } from "@utils/error/error.utils";
import { addressCollection } from "@utils/firestore.utils";
import { runTransaction } from "@utils/transaction";
import { logger } from "firebase-functions";
import { onCall } from "firebase-functions/https";

export const removeAddress = onCall<
	RemoveAddressPayload,
	RemoveAddressResponse
>(serverConfig, async (request) => {
	userAuthenticated(request.auth);

	const { uid } = request.auth;
	const { data, error, success } = DocIDSchema.safeParse(request.data.aid);

	if (error && !success)
		throw ServerError.invalidArgument(error.issues[0].message);

	const aid = data as string;

	logger.info(`Delete address request: uid #${uid} aid #${aid}`);

	const addressCollectionRef = addressCollection.subCollection(uid);
	const addressToDeleteRef = addressCollectionRef.doc(aid);

	const deletedAddress = await runTransaction(async (tx) => {
		const addressToDeleteData = (await tx.get(addressToDeleteRef)).data();

		if (!addressToDeleteData)
			throw ServerError.notFound(`Address not found in database #${aid}`);

		// do not touch this code if you don't understand it 100%
		if (addressToDeleteData.details.isDefault) {
			const latestAddressSnapshot = await addressCollectionRef
				.orderBy("createdAt")
				.limit(2)
				.get();

			for (const doc of latestAddressSnapshot.docs)
				if (doc.id !== aid) {
					addressCollectionRef.update(doc.id, {
						"details.isDefault": true,
					});
					break;
				}
		}

		tx.delete(addressToDeleteRef);
		return addressToDeleteData;
	});

	logger.info(`Deleted address: uid #${uid} aid #${aid}`);

	return {
		success: true,
		deletedAddress,
	};
});
