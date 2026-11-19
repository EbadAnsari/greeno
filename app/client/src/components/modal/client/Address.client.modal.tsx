import { useToast } from "@components/toast/Toast.toast";
import { Button } from "@components/ui/Button";
import { useModal } from "@modal";
import { Address } from "@shared/types";
import { useAddress } from "@stores/client";
import { Plus } from "lucide-react";
import { useState } from "react";
import { AddressForm } from "./address-modal/AddressForm.component";
import { AddressModalHeader } from "./address-modal/AddressModalHeader.component";
import { AddressSelect } from "./address-modal/AddressSelect.component";

type AddressModalTab = "select" | "form";

interface AddressModalProps {
	onSelectAddress?: (address: Address) => void;
}

export function AddressModal({ onSelectAddress }: AddressModalProps) {
	const { address, defaultAddress } = useAddress();
	const { event, setState, removeState } = useModal();
	const { error } = useToast();

	const initialMode: AddressModalTab =
		event.state.aid || address.length === 0 || event.state?.mode === "add"
			? "form"
			: "select";
	const [activeTab, setActiveTab] = useState<AddressModalTab>(initialMode);

	const [selectedAddress, setSelectedAddress] = useState<Address | null>(
		defaultAddress,
	);

	// Switch to edit mode for a specific address
	function handleEditAddress(addr: Address) {
		setState({ aid: addr.aid });
		setActiveTab("form");
	}

	// Switch to add mode with blank form
	function handleAddAddress() {
		removeState("aid");
		setActiveTab("form");
	}

	// Delete address handler
	async function handleDeleteAddress(address: Address) {
		// e.stopPropagation();
		try {
			// FIXME
			// await AddressService.remove(address.aid);
			// success("Address removed successfully.");
			if (selectedAddress?.aid === address.aid) {
				// FIXME
				// const remaining = address.filter((a) => a.aid !== address.aid);
				// setSelectedAddress(remaining[0] ?? null);
			}
		} catch (err: any) {
			error(err?.message || "Failed to delete address.");
		}
	}

	return (
		<div className="relative flex flex-col bg-white shadow-2xl p-5 sm:p-7 border border-gray-100 rounded-4xl w-full max-w-lg max-h-[90vh] animate-scale-up">
			{/* Modal Header */}
			<AddressModalHeader />

			{/* Clean Segmented Tab Navigation */}
			<div className="pt-3">
				<div className="grid grid-cols-2 bg-gray-100/80 p-1 rounded-2xl">
					<button
						type="button"
						onClick={() => setActiveTab("select")}
						className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl font-extrabold text-xs transition-all cursor-pointer ${
							activeTab === "select"
								? "bg-white text-gray-900 shadow-xs"
								: "text-gray-500 hover:text-gray-800"
						}`}
					>
						<span>Select Address</span>
						{address.length > 0 && (
							<span
								className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
									activeTab === "select"
										? "bg-emerald-100 text-[#2e7d32]"
										: "bg-gray-200 text-gray-600"
								}`}
							>
								{address.length}
							</span>
						)}
					</button>

					<button
						type="button"
						onClick={() => {
							setActiveTab("form");
						}}
						className={`flex items-center justify-center gap-1 py-2 px-3 rounded-xl font-extrabold text-xs transition-all cursor-pointer ${
							activeTab === "form"
								? "bg-white text-gray-900 shadow-xs"
								: "text-gray-500 hover:text-gray-800"
						}`}
					>
						<Plus className="w-3.5 h-3.5" />
						<span>
							{event.state?.aid ? "Edit Address" : "Add Address"}
						</span>
					</button>
				</div>
			</div>

			{/* Modal Body with Scrollable Area */}
			<div className="flex-1 py-3 overflow-y-auto">
				{/* TAB 1: SELECT EXISTING ADDRESS */}
				{activeTab === "select" && (
					<AddressSelect
						address={address}
						selectedAddress={selectedAddress}
						onAddAddress={handleAddAddress}
						onEditAddress={handleEditAddress}
						onDeleteAddress={handleDeleteAddress}
						onSelectAddress={setSelectedAddress}
					/>
				)}

				{/* TAB 2: ADD OR EDIT ADDRESS FORM */}
				{activeTab === "form" && (
					<AddressForm
						onCancel={() => setActiveTab("select")}
						onSubmit={() => setActiveTab("select")}
					/>
				)}
			</div>

			{/* Modal Footer for Select Tab */}
			{activeTab === "select" && address.length > 0 && (
				<div className="flex justify-between items-center gap-3 pt-3 border-gray-100 border-t">
					<Button
						variant="secondary"
						onClick={() => event.onClose()}
						className="w-full"
					>
						Cancel
					</Button>
					<Button
						variant="primary"
						onClick={() => {
							if (selectedAddress)
								onSelectAddress?.(selectedAddress);
						}}
						disabled={!selectedAddress}
						className="w-full"
						prefix="check-circle-2"
					>
						Selected
					</Button>
				</div>
			)}
		</div>
	);
}
