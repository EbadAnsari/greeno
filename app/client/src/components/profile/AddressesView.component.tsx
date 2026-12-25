import { AddressSelect } from "@components/modal/client/address-modal/AddressSelect.component";
import { AddressModal, ModalType, useModal } from "@modal";
import { Address } from "@shared/types";
import { useAddress } from "@stores/client";
import { Verified } from "lucide-react";

export function AddressesView() {
	const { address, defaultAddress, setDefaultAddress } = useAddress();
	const { modal } = useModal();

	function handleEditAddress(address: Address) {
		modal(
			{
				type: ModalType.Modal,
				name: <AddressModal />,
			},
			{
				state: { aid: address.aid },
			},
		);
	}

	function handleSelectAddress(address: Address) {
		if (defaultAddress?.aid !== address.aid) setDefaultAddress(address);
	}

	function handleAddAddress() {
		modal({
			type: ModalType.Modal,
			name: <AddressModal />,
		});
	}

	return (
		<>
			<AddressSelect
				address={address}
				selectedAddress={defaultAddress}
				onSelectAddress={handleSelectAddress}
				onAddAddress={handleAddAddress}
				onEditAddress={handleEditAddress}
			/>

			<div className="flex items-start gap-2.5 bg-gray-50 mt-4 p-3.5 border border-gray-100 rounded-2xl text-gray-600 text-xs">
				<Verified className="stroke-primary" size={16} />
				<p className="font-medium text-[11px] leading-snug">
					Addresses saved here will automatically be available at
					1-tap checkout for your next-morning harvest orders in
					Nagpur.
				</p>
			</div>
		</>
	);
}
