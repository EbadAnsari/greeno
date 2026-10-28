import { addressCollection } from "@/src/stores/index.store";
import { DocID } from "@shared/types";

export namespace AddressService {
	export async function remove(aid: DocID) {
		return addressCollection.deleteDoc(aid);
	}
}
