import { Cart, SubCollections } from "@shared/types";
import { FirestoreWrapper } from "./firebase/firestore.utils";

export const cartCollection = new FirestoreWrapper(SubCollections.Cart);

/**
 * User Cart Firestore Service Layer
 */
export namespace CartService {
	export async function setItem(cart: Cart) {
		return cartCollection.setDoc(cart.pid, {
			...cart,
		});
	}

	export async function deleteItem(pid: Cart["pid"]) {
		return cartCollection.deleteDoc(pid);
	}

	export async function clear(cart: Cart[]) {
		return cartCollection.deleteDocs(cart.map((cart) => cart.pid));
	}
}
