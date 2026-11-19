import { FirestoreWrapper } from "@services";
import { SubCollections, Wishlist } from "@shared/types";

export const wishlistCollection = new FirestoreWrapper(SubCollections.Wishlist);

export namespace WishlistService {
	export function add(pid: Wishlist["pid"], wishlist: Wishlist) {
		return wishlistCollection.setDoc(pid, wishlist);
	}

	export function remove(pid: Wishlist["pid"]) {
		return wishlistCollection.deleteDoc(pid);
	}
}
