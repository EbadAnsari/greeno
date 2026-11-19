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
			{/* Address List */}
			<div className="space-y-3">
				<AddressSelect
					address={address}
					selectedAddress={defaultAddress}
					onSelectAddress={handleSelectAddress}
					onAddAddress={handleAddAddress}
					onEditAddress={handleEditAddress}
					// onDeleteAddress={handleDeleteAddress}
				/>

				{/* <Button
					onClick={() => {
						modal({
							type: ModalType.Modal,
							name: <AddressModal />,
						});
					}}
					prefix="map-pin-plus"
					className="flex justify-center items-center gap-2 bg-emerald-50/40 hover:bg-emerald-50 py-3.5 border-2 border-emerald-600 border-dashed rounded-2xl w-full font-black text-[#2e7d32] text-xs transition-colors"
				>
					<span>ADD NEW DELIVERY ADDRESS</span>
				</Button> */}
			</div>

			<div className="flex items-start gap-2.5 bg-gray-50 p-3.5 border border-gray-100 rounded-2xl text-gray-600 text-xs">
				<Verified className="stroke-[#2e7d32]" size={16} />
				<p className="font-medium text-[11px] leading-snug">
					Addresses saved here will automatically be available at
					1-tap checkout for your next-morning harvest orders in
					Nagpur.
				</p>
			</div>
		</>
	);
}
