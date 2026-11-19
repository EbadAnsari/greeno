import {
	MakeDefaultAddressPayload,
	MakeDefaultAddressResponse,
} from "@shared/types";
import { serverConfig } from "@utils/config";
import { ServerError, userAuthenticated } from "@utils/error/error.utils";
import { findPreviousDefaultAddresses } from "@utils/findDefaultAddress.utils";
import { addressCollection } from "@utils/firestore.utils";
import { runTransaction } from "@utils/transaction";
import { logger } from "firebase-functions";
import { onCall } from "firebase-functions/https";

export const makeDefaultAddress = onCall<
	MakeDefaultAddressPayload,
	MakeDefaultAddressResponse
>(serverConfig, async (request) => {
	userAuthenticated(request.auth);

	const { uid } = request.auth;

	logger.info(
		`Make default address request: uid #${uid} aid #${request.data.aid}`,
	);

	if (typeof request.data.aid !== "string")
		throw ServerError.invalidArgument(
			`Invalid address id i.e. type (${typeof request.data.aid}).`,
		);

	const targetDefaultAddressRef = addressCollection
		.subCollection(uid)
		.doc(request.data.aid);

	const defaultAddress = await runTransaction(async (tx) => {
		const previousDefaultAddressesRef = await findPreviousDefaultAddresses(
			uid,
			tx,
		);

		if (
			previousDefaultAddressesRef.length === 1 &&
			previousDefaultAddressesRef.at(0)?.id === targetDefaultAddressRef.id
		)
			throw ServerError.alreadyExists("Already a default address");

		const targetDefaultAddressData = (
			await tx.get(targetDefaultAddressRef)
		).data();

		if (!targetDefaultAddressData)
			throw ServerError.notFound(
				`Address not found with id ${request.data.aid}`,
			);

		try {
			previousDefaultAddressesRef.map((ref) =>
				tx.update(ref, {
					"details.isDefault": false,
				}),
			);

			tx.update(targetDefaultAddressRef, {
				"details.isDefault": true,
			});
			return targetDefaultAddressData;
		} catch (err: any) {
			throw ServerError.internal(err.message);
		}
	});

	logger.info(`Made default address: uid #${uid} aid #${request.data.aid}`);

	return {
		success: true,
		defaultAddress,
	};
});
