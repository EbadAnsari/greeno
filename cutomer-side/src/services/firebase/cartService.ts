import { CartItem } from "@shared/types";
import { firestoreBase } from "./firestoreBase";

export interface FirestoreUserCart {
	uid: string;
	items: CartItem[];
	updatedAt: string;
}

/**
 * User Cart Firestore Service Layer
 */
export const cartService = {
	/**
	 * Fetch customer cart items from Firestore `carts/{uid}`
	 */
	async getUserCart(uid: string): Promise<CartItem[]> {
		const cartDoc = await firestoreBase.getDocument<FirestoreUserCart>(
			"carts",
			uid,
		);
		return cartDoc?.items || [];
	},

	/**
	 * Save customer cart items to Firestore `carts/{uid}`
	 */
	async saveUserCart(uid: string, items: CartItem[]): Promise<void> {
		await firestoreBase.createDocument<FirestoreUserCart>("carts", uid, {
			uid,
			items,
			updatedAt: new Date().toISOString(),
		});
	},

	/**
	 * Clear user cart from Firestore
	 */
	async clearUserCart(uid: string): Promise<void> {
		await firestoreBase.deleteDocument("carts", uid);
	},
};
