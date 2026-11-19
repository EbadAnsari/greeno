import { DocID } from "@shared/types";
import { addressCollection } from "./firestore.utils";
import { Transaction } from "./transaction";

export async function findPreviousDefaultAddresses(
	uid: DocID,
	tx: Transaction,
) {
	const query = addressCollection
		.subCollection(uid)
		.where("details.isDefault", "==", true);
	return (await tx.get(query)).docs.map((doc) => doc.ref);
}
