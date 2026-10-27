import { FirestoreWrapper } from "@fb/firestore.utils";
import { Address, SubCollections } from "@shared/types";
import { create } from "zustand";

export const addressCollection = new FirestoreWrapper(SubCollections.Address, {
	subID: [""],
});

export interface AddressStoreState {
	loading: boolean;

	address: Address[];
	addAddress(address: Address): Promise<void>;
	initializeAddress(addresss: Address[]): void;

	setAddresss(addresss: Address[]): void;
	getAddressById(aid: Address["aid"]): Address | null;
}

export const useAddress = create<AddressStoreState>((set, get) => {
	return {
		loading: true,
		address: [],

		async addAddress(address) {
			if (address.aid)
				await addressCollection.setDoc(address.aid, address);
			else await addressCollection.addDoc(address);
		},

		initializeAddress(address) {
			set({ address: address });
		},

		setAddresss(addresss) {
			set({ address: addresss, loading: false });
		},

		getAddressById(aid) {
			return get().address.find((address) => address.aid === aid) ?? null;
		},
	};
});
