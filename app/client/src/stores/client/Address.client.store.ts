import { AddressService } from "@services";
import {
	Address,
	CreateAddressPayload,
	DocID,
	UpdateAddressPayload,
} from "@shared/types";
import { create } from "zustand";

export interface AddressStoreState {
	address: Address[];
	defaultAddress: Address | null;

	loading: boolean;

	addAddress(createAddressPayload: CreateAddressPayload): Promise<void>;
	updateAddress(updatesAddressPayload: UpdateAddressPayload): Promise<void>;
	deleteAddress(aid: DocID): Promise<void>;

	initializeAddress(addresss: Address[]): void;

	setDefaultAddress(address: Address): Promise<void>;

	setAddresss(addresss: Address[]): void;
	getAddressById(aid?: Address["aid"]): Address | null;
}

export const useAddress = create<AddressStoreState>((set, get) => {
	return {
		address: [],
		defaultAddress: null,

		loading: true,

		initializeAddress(address) {
			set({
				address: address,
				loading: false,
				defaultAddress:
					address.find(({ details: { isDefault } }) => isDefault) ??
					null,
			});
		},

		async addAddress(createAddressPayload) {
			set({ loading: true });
			await AddressService.create(createAddressPayload);
			set({ loading: false });
		},
		async updateAddress(updateAddressPayload) {
			set({ loading: true });
			await AddressService.update(updateAddressPayload);
			set({ loading: false });
		},
		async deleteAddress(aid) {
			set({ loading: true });
			await AddressService.remove(aid);
			const currentActive = get().defaultAddress;
			if (currentActive?.aid === aid) {
				set({ defaultAddress: currentActive });
			}
			set({ loading: false });
		},

		setAddresss(addresss) {
			set({ address: addresss, loading: false });
		},

		async setDefaultAddress(address) {
			const defaultAddress = await (async () => {
				set({ defaultAddress: address });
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
			set({ defaultAddress });
		},

		getAddressById(aid) {
			if (!aid) return null;
			return get().address.find((address) => address.aid === aid) ?? null;
		},
	};
});
