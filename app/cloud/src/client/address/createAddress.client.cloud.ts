import {
	Address,
	CreateAddressPayload,
	CreateAddressResponse,
} from "@shared/types";
import { serverConfig } from "@utils/config";
import { userAuthenticated } from "@utils/error/error.utils";
import { addressCollection } from "@utils/firestore.utils";
import { Sanitize } from "@utils/sanitize/index.sanitize";
import { runTransaction } from "@utils/transaction";
import { FieldValue } from "firebase-admin/firestore";
import { logger } from "firebase-functions";
import { onCall } from "firebase-functions/https";

export const createAddress = onCall<
	CreateAddressPayload,
	CreateAddressResponse
>(serverConfig, async (request) => {
	userAuthenticated(request.auth);

	const { uid } = request.auth;

	logger.info(`Add address request: uid #${uid}`);

	const { coordinates, details, location } = Sanitize.Address(
		request.data.address,
		false,
	);
	const newAddressRef = addressCollection.subCollection(uid).doc();

	const addressToCreate: Address = {
		aid: newAddressRef.id,
		coordinates,
		details,
		location,
		createdAt: FieldValue.serverTimestamp(),
	};

	runTransaction(async (tx) => {
		// get previous default address(s)
		const previousDefaultAddressSnapshot = (await tx.get(
			addressCollection
				.subCollection(uid)
				.where("details.isDefault", "==", true),
		));

		if (addressToCreate.details.isDefault)
			// revoke previous default address(s)
			previousDefaultAddressSnapshot.docs.forEach(doc => tx.update(doc.ref, { "details.isDefault": false }))
		else if (previousDefaultAddressSnapshot.docs.length === 0)
			// make current address as default address
			addressToCreate.details.isDefault = true

		tx.set(newAddressRef, addressToCreate);
	});

	logger.info(`Added address: uid #${uid} aid #${addressToCreate.aid}`);

	return {
		success: true,
		address: addressToCreate,
	};
});
