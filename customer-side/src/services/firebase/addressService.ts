import {
	collection,
	deleteDoc,
	doc,
	getDocs,
	setDoc,
} from "firebase/firestore";
import { DeliveryAddress } from "../../types";
import { firestore, isFirebaseConfigured } from "./config";

/**
 * Saved Addresses Firestore Service Layer
 */
export const addressService = {
	/**
	 * Fetch customer saved addresses from `users/{uid}/addresses`
	 */
	async getSavedAddresses(uid: string): Promise<DeliveryAddress[]> {
		if (!isFirebaseConfigured() || !firestore) return [];
		try {
			const addressesRef = collection(
				firestore,
				"users",
				uid,
				"addresses",
			);
			const snapshot = await getDocs(addressesRef);
			return snapshot.docs.map((doc) => ({
				id: doc.id,
				...doc.data(),
			})) as DeliveryAddress[];
		} catch (error) {
			console.warn("Firestore getSavedAddresses error:", error);
			return [];
		}
	},

	/**
	 * Save or update an address in `users/{uid}/addresses/{addressId}`
	 */
	async saveAddress(uid: string, address: DeliveryAddress): Promise<void> {
		if (!isFirebaseConfigured() || !firestore) return;
		try {
			const addressRef = doc(
				firestore,
				"users",
				uid,
				"addresses",
				address.id,
			);
			await setDoc(addressRef, address, { merge: true });
		} catch (error) {
			console.warn("Firestore saveAddress error:", error);
		}
	},

	/**
	 * Delete an address from `users/{uid}/addresses/{addressId}`
	 */
	async deleteAddress(uid: string, addressId: string): Promise<void> {
		if (!isFirebaseConfigured() || !firestore) return;
		try {
			const addressRef = doc(
				firestore,
				"users",
				uid,
				"addresses",
				addressId,
			);
			await deleteDoc(addressRef);
		} catch (error) {
			console.warn("Firestore deleteAddress error:", error);
		}
	},
};
