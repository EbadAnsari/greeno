import { firestoreBase } from "./firestoreBase";

export interface FirestoreWishlist {
  uid: string;
  itemIds: string[];
  updatedAt: string;
}

/**
 * User Wishlist Firestore Service Layer
 */
export const wishlistService = {
  /**
   * Fetch customer wishlist IDs from Firestore `wishlists/{uid}`
   */
  async getUserWishlist(uid: string): Promise<string[]> {
    const wishlistDoc = await firestoreBase.getDocument<FirestoreWishlist>("wishlists", uid);
    return wishlistDoc?.itemIds || [];
  },

  /**
   * Save customer wishlist IDs to Firestore `wishlists/{uid}`
   */
  async saveUserWishlist(uid: string, itemIds: string[]): Promise<void> {
    await firestoreBase.createDocument<FirestoreWishlist>("wishlists", uid, {
      uid,
      itemIds,
      updatedAt: new Date().toISOString(),
    });
  },
};
