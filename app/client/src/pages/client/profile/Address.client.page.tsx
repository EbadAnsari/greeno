import { AddressSelect } from "@components/modal/client/address-modal/AddressSelect.component";
import { useToast } from "@components/toast/Toast.toast";
import { AppRoutes } from "@routes";
import { Address } from "@shared/types";
import { useAddress } from "@stores/client";
import { Verified } from "lucide-react";
import { useNavigate } from "react-router-dom";

export function AddressesView() {
	const navigate = useNavigate();
	const { address, defaultAddress, setDefaultAddress, deleteAddress } =
		useAddress();
	const { error } = useToast();

	function handleEditAddress(addr: Address) {
		navigate(AppRoutes.app.profile.address.edit(addr.aid));
	}

	function handleSelectAddress(addr: Address) {
		if (defaultAddress?.aid !== addr.aid) {
			void setDefaultAddress(addr);
		}
	}

	function handleAddAddress() {
		navigate(AppRoutes.app.profile.address.add());
	}

	async function handleDeleteAddress(addr: Address) {
		try {
			await deleteAddress({ aid: addr.aid });
		} catch (err: any) {
			error(err?.message || "Failed to delete address.");
		}
	}

	return (
		<div className="space-y-4">
			<AddressSelect
				address={address}
				selectedAddress={defaultAddress}
				onSelectAddress={handleSelectAddress}
				onAddAddress={handleAddAddress}
				onEditAddress={handleEditAddress}
				onDeleteAddress={handleDeleteAddress}
			/>

			<div className="flex items-start gap-2.5 bg-gray-50 p-3.5 border border-gray-100 rounded-2xl text-gray-600 text-xs">
				<Verified
					className="stroke-primary shrink-0"
					size={16}
					aria-hidden="true"
				/>
				<p className="font-medium text-[11px] leading-snug">
					Addresses saved here will automatically be available at
					1-tap checkout for your next-morning harvest orders in
					Nagpur.
				</p>
			</div>
		</div>
	);
}
