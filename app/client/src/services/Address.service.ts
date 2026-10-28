import { FirestoreWrapper } from "@services";
import { Address, DocID, SubCollections } from "@shared/types";

export const addressCollection = new FirestoreWrapper(SubCollections.Address);

export namespace AddressService {
	export function remove(aid: DocID) {
		return addressCollection.deleteDoc(aid);
	}

	export function set(aid: Address["aid"], address: Address) {
		return addressCollection.setDoc(aid, address);
	}

	export function add(address: Address) {
		return addressCollection.addDoc(address);
	}
}
