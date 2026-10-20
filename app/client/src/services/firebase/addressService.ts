import { Address, DocID } from "@shared/types";
import { addressCollection } from "@stores";

export const addressService = {
	async getSavedAddresses() {
		try {
			return (await addressCollection.getDocs()).docs.map((doc) =>
				doc.data(),
			);
		} catch (error) {
			console.warn("Firestore getSavedAddresses error:", error);
			return [];
		}
	},

	async saveAddress(address: Address) {
		try {
			return addressCollection.setDoc(address.aid, { ...address });
		} catch (error) {
			console.warn("Firestore saveAddress error:", error);
		}
	},

	async deleteAddress(aid: DocID) {
		try {
			return addressCollection.deleteDoc(aid);
		} catch (error) {
			console.warn("Firestore deleteAddress error:", error);
		}
	},
};
