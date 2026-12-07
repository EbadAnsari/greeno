import { Button } from "@components/ui/Button";
import { useModal } from "@modal";
import { Address } from "@shared/types";
import { useAddress } from "@stores/client";
import { Edit3, MapPin, Plus, Trash2 } from "lucide-react";

interface AddressSelectProps {
	address: Address[];
	selectedAddress?: Address | null;

	onAddAddress?: () => void;
	onEditAddress?: (address: Address) => void;
	onDeleteAddress?: (address: Address) => void;
	onSelectAddress?: (address: Address) => void;
}

export function AddressSelect({
	address,
	selectedAddress,

	onAddAddress,
	onEditAddress,
	onDeleteAddress,
	onSelectAddress,
}: Readonly<AddressSelectProps>) {
	const { setState } = useModal();
	const { addressOperationLoading } = useAddress();
	return (
		<div className="space-y-4">
			{address.length === 0 ? (
				<div className="space-y-3 py-10 text-center">
					<div className="flex justify-center items-center bg-emerald-50 mx-auto rounded-full w-12 h-12 text-[#2e7d32]">
						<MapPin className="w-6 h-6" />
					</div>
					<div>
						<h4 className="font-bold text-gray-900 text-sm">
							No saved addresses yet
						</h4>
						<p className="mx-auto mt-0.5 max-w-xs text-gray-500 text-xs">
							Add your Nagpur delivery address to receive daily
							farm harvest.
						</p>
					</div>
					<div className="flex justify-center w-full">
						<Button
							onClick={onAddAddress}
							loading={addressOperationLoading}
							// className="inline-flex items-center gap-1.5 bg-[#2e7d32] hover:bg-[#256828] shadow-xs px-4 py-2 rounded-xl font-bold text-white text-xs transition-colors cursor-pointer"
						>
							<Plus className="w-3.5 h-3.5" />
							<span>Add Your First Address</span>
						</Button>
					</div>
				</div>
			) : (
				<div className="space-y-2.5">
					{address.map((addr) => {
						const isSelected = selectedAddress?.aid === addr.aid;
						return (
							<div
								key={addr.aid}
								onClick={() => onSelectAddress?.(addr)}
								className={`relative p-3.5 sm:p-4 rounded-2xl border transition-all cursor-pointer ${
									isSelected
										? "border-[#2e7d32] bg-emerald-50/40 ring-1 ring-[#2e7d32]/25 shadow-xs"
										: "border-gray-200/80 bg-white hover:border-gray-300"
								}`}
							>
								<div className="flex justify-between items-start gap-2">
									{/* Radio & Title */}
									<div className="flex items-center gap-2.5">
										<div
											className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
												isSelected
													? "border-[#2e7d32]"
													: "border-gray-300"
											}`}
										>
											{isSelected && (
												<div className="bg-[#2e7d32] rounded-full w-2 h-2" />
											)}
										</div>

										<div className="flex flex-wrap items-center gap-1.5">
											<span className="bg-emerald-100 px-2 py-0.5 rounded-md font-extrabold text-[#2e7d32] text-[10px] uppercase tracking-wider">
												{addr.details?.type || "Home"}
											</span>
											{addr.details?.isDefault && (
												<span className="bg-amber-100 px-1.5 py-0.5 rounded-md font-extrabold text-[10px] text-amber-800 uppercase">
													Default
												</span>
											)}
											<h4 className="font-bold text-gray-900 text-xs">
												{addr.details?.fullName}
											</h4>
										</div>
									</div>

									{/* Card Actions: Edit & Delete */}
									<div className="flex items-center gap-4">
										<Button
											variant="ghost"
											onClick={(e) => {
												e.stopPropagation();
												setState({ aid: addr.aid });
												onEditAddress?.(addr);
											}}
											disabled={addressOperationLoading}
											className="hover:bg-gray-100 p-1 rounded-lg text-gray-400 hover:text-[#2e7d32] transition-colors cursor-pointer"
											title="Edit Address"
										>
											<Edit3 className="w-3.5 h-3.5" />
										</Button>

										<Button
											variant="ghost"
											onClick={(e) => {
												e.stopPropagation();
												onDeleteAddress?.(addr);
											}}
											disabled={addressOperationLoading}
											className="hover:bg-rose-50 p-1 rounded-lg text-gray-400 hover:text-rose-500 transition-colors cursor-pointer"
											title="Delete Address"
										>
											<Trash2 className="w-3.5 h-3.5" />
										</Button>
									</div>
								</div>

								{/* Address Text */}
								<p className="mt-2 pl-6.5 font-medium text-gray-700 text-xs leading-relaxed">
									{[
										addr.location?.houseBuilding,
										addr.location?.streetArea,
										addr.location?.landmark
											? `Near ${addr.location.landmark}`
											: null,
									]
										.filter(Boolean)
										.join(", ")}
								</p>

								<div className="flex justify-between items-center mt-2 pt-2 pl-6.5 border-gray-100 border-t text-[11px] text-gray-500">
									<span>
										{addr.location?.city} -{" "}
										{addr.location?.pincode}
									</span>
									<span className="font-semibold text-gray-700">
										Ph: {addr.details?.mobileNumber}
									</span>
								</div>
							</div>
						);
					})}

					{/* Add new address trigger */}
					<Button
						variant="outline"
						onClick={onAddAddress}
						loading={addressOperationLoading}
						className="w-full"
					>
						<Plus className="w-4 h-4" />
						<span>Add Another Address</span>
					</Button>
				</div>
			)}
		</div>
	);
}
