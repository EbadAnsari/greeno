import {
	Address,
	UpdateAddressPayload,
	UpdateAddressResponse,
} from "@shared/types";
import { serverConfig } from "@utils/config";
import { ServerError, userAuthenticated } from "@utils/error/error.utils";
import { findPreviousDefaultAddresses } from "@utils/findDefaultAddress.utils";
import { addressCollection } from "@utils/firestore.utils";
import { Sanitize } from "@utils/sanitize/index.sanitize";
import { runTransaction } from "@utils/transaction";
import { logger } from "firebase-functions";
import { onCall } from "firebase-functions/https";

export const updateAddress = onCall<
	UpdateAddressPayload,
	UpdateAddressResponse
>(serverConfig, async (request) => {
	userAuthenticated(request.auth);

	const { uid } = request.auth;

	logger.info(`Address update request: uid #${uid} aid #${request.data.aid}`);

	const { aid, coordinates, details, location } = Sanitize.Address(
		{
			...request.data.addressUpdates,
			aid: request.data.aid,
		},
		true,
	);
	const addressCollectionPath = addressCollection.subCollection(uid);
	const targetAddressRef = addressCollectionPath.doc(aid);

	const addressAfterUpdate = await runTransaction(async (tx) => {
		const targetAddressData = (await tx.get(targetAddressRef)).data();

		if (!targetAddressData)
			throw ServerError.notFound(`Address not found #${aid}`);

		const previousPrimaryAddressRef = await findPreviousDefaultAddresses(
			uid,
			tx,
		);

		const addressUpdates: Address = {
			aid,
			coordinates: {
				lat: coordinates?.lat ?? targetAddressData.coordinates?.lat ?? 0,
				lng: coordinates?.lng ?? targetAddressData.coordinates?.lng ?? 0,
			},
			details: {
				...targetAddressData.details,
				...details,
			},
			location: {
				...targetAddressData.location,
				...location,
			},
			createdAt: targetAddressData.createdAt,
		};

		try {
			if (
				addressUpdates.details.isDefault &&
				previousPrimaryAddressRef?.length
			) {
				previousPrimaryAddressRef.map((ref) =>
					tx.update(ref, {
						"details.isDefault": false,
					}),
				);
			} else if (
				!addressUpdates.details.isDefault &&
				!previousPrimaryAddressRef?.length
			)
				addressUpdates.details.isDefault = true;

			tx.update(targetAddressRef, addressUpdates);
		} catch (err: any) {
			if (err instanceof Error)
				throw ServerError.invalidArgument(err.message);
		}

		return addressUpdates;
	});

	logger.info(`Address updated: uid #${uid} aid #${request.data.aid}`);

	return {
		success: true,
		addressAfterUpdate,
	};
});
