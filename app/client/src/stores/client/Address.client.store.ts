import { AddressService } from "@services";
import {
	Address,
	CreateAddressPayload,
	RemoveAddressPayload,
	UpdateAddressPayload,
} from "@shared/types";
import { create } from "zustand";

export interface AddressStoreState {
	address: Address[];
	defaultAddress: Address | null;

	addressesLoading: boolean;
	addressOperationLoading: boolean;

	addAddress(createAddressPayload: CreateAddressPayload): Promise<void>;
	updateAddress(updatesAddressPayload: UpdateAddressPayload): Promise<void>;
	deleteAddress(deleteAddressPayload: RemoveAddressPayload): Promise<void>;

	initializeAddress(addresss: Address[]): void;

	setDefaultAddress(address: Address): Promise<void>;

	setAddresss(addresss: Address[]): void;
	getAddressById(aid?: Address["aid"]): Address | null;
}

export const useAddress = create<AddressStoreState>((set, get) => {
	return {
		address: [],
		defaultAddress: null,

		addressesLoading: true,
		addressOperationLoading: false,

		initializeAddress(address) {
			set({
				address: address,
				addressesLoading: false,
				defaultAddress:
					address.find(({ details: { isDefault } }) => isDefault) ??
					null,
			});
		},

		async addAddress(createAddressPayload) {
			set({ addressOperationLoading: true });
			await AddressService.create(createAddressPayload);
			set({ addressOperationLoading: false });
		},
		async updateAddress(updateAddressPayload) {
			set({ addressOperationLoading: true });
			await AddressService.update(updateAddressPayload);
			set({ addressOperationLoading: false });
		},
		async deleteAddress(deleteAddressPayload) {
			set({ addressOperationLoading: true });
			await AddressService.remove(deleteAddressPayload);
			set({ addressOperationLoading: false });
		},

		setAddresss(addresss) {
			set({ address: addresss, addressesLoading: false });
		},

		async setDefaultAddress(address) {
			const defaultAddress = await (async () => {
				set({ defaultAddress: address, addressOperationLoading: true });
				try {
					return (
						await AddressService.makeDefaultAddress({
							aid: address.aid,
						})
					).defaultAddress;
				} catch (err: any) {
					console.error(err);
					throw err;
				}
			})();
			set({ defaultAddress, addressOperationLoading: false });
		},

		getAddressById(aid) {
			if (!aid) return null;
			return get().address.find((address) => address.aid === aid) ?? null;
		},
	};
});
