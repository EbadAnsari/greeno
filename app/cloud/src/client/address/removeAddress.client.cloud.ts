import { RemoveAddressPayload, RemoveAddressResponse } from "@shared/types";
import { serverConfig } from "@utils/config";
import { ServerError, userAuthenticated } from "@utils/error/error.utils";
import { addressCollection } from "@utils/firestore.utils";
import { logger } from "firebase-functions";
import { onCall } from "firebase-functions/https";

export const removeAddress = onCall<
	RemoveAddressPayload,
	RemoveAddressResponse
>(serverConfig, async (request) => {
	userAuthenticated(request.auth);

	const { uid } = request.auth;
	const { aid } = request.data;

	logger.info(`Delete address request: uid #${uid} aid #${aid}`);

	const addressCollectionRef = addressCollection.subCollection(uid);

	const addressToDeleteRef = addressCollectionRef.doc(aid);
	const addressToDeleteData = (await addressToDeleteRef.get()).data();

	if (!addressToDeleteData)
		throw ServerError.notFound(`Address not found in database #${aid}`);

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

	await addressToDeleteRef.delete();

	logger.info(`Deleted address: uid #${uid} aid #${aid}`);

	return {
		success: true,
		deletedAddress: addressToDeleteData,
	};
});
