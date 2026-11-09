import { Button } from "@components/ui/Button";
import { useModal } from "@modal";
import { AppRoutes } from "@routes";
import { useAddress } from "@stores/client";
import { Verified } from "lucide-react";
import { Link } from "react-router-dom";

export function AddressesView() {
	const { address } = useAddress();
	const { modal } = useModal();

	return (
		<div className="space-y-5 animate-fade-in">
			{/* Top Bar */}
			<div className="flex justify-between items-center pb-3 border-gray-100 border-b">
				<div className="flex items-center gap-3">
					<Link
						to={AppRoutes.app.profile.index}
						className="flex justify-center items-center bg-gray-100 hover:bg-gray-200 rounded-full w-9 h-9 text-gray-600 transition-colors"
					>
						<span className="text-xl material-symbols-outlined">
							arrow_back
						</span>
					</Link>
					<div>
						<h2 className="font-heading font-extrabold text-gray-900 text-base">
							Saved Delivery Addresses
						</h2>
						<p className="font-medium text-gray-500 text-xs">
							Manage your Nagpur delivery locations
						</p>
					</div>
				</div>
			</div>

			{/* Address List */}
			<div className="space-y-3">
				{address.map((addr) => (
					<div
						key={addr.aid}
						className="relative space-y-2 bg-white shadow-xs p-4 border border-gray-200 hover:border-emerald-200 rounded-2xl transition-all"
					>
						<div className="flex justify-between items-start gap-2">
							<div className="flex items-center gap-2">
								<span className="bg-emerald-100 px-2.5 py-0.5 rounded-md font-extrabold text-[10px] text-emerald-800 uppercase tracking-wider">
									{addr.details.type}
								</span>
								{addr.details.isDefault && (
									<span className="bg-amber-100 px-2 py-0.5 rounded-md font-extrabold text-[10px] text-amber-800 uppercase tracking-wider">
										Default
									</span>
								)}
								<h4 className="font-bold text-gray-900 text-xs">
									{addr.details.fullName}
								</h4>
							</div>

							<div className="flex items-center gap-2">
								<button
									onClick={() => {
										modal(
											{
												type: "modal",
												name: "address",
											},
											{
												state: { aid: addr.aid },
											},
										);
									}}
									className="font-extrabold text-[#2e7d32] text-xs hover:underline"
								>
									Edit
								</button>

								{address.length > 1 && (
									<button className="flex items-center gap-0.5 ml-1 font-extrabold text-rose-500 text-xs hover:underline">
										<span className="text-sm material-symbols-outlined">
											delete
										</span>
									</button>
								)}
							</div>
						</div>

						<p className="font-medium text-gray-700 text-xs leading-relaxed">
							{addr.location.houseBuilding},{" "}
							{addr.location.streetArea}
							{addr.location.landmark
								? `, Near ${addr.location.landmark}`
								: ""}
						</p>

						<div className="flex justify-between items-center pt-1 border-gray-100 border-t font-medium text-gray-500 text-xs">
							<span>
								{addr.location.city} - {addr.location.pincode}
							</span>
							<span className="font-semibold text-gray-700">
								Ph: {addr.details.mobileNumber}
							</span>
						</div>
					</div>
				))}

				<Button
					onClick={() => {
						open("address");
					}}
					prefix="map-pin-plus"
					className="flex justify-center items-center gap-2 bg-emerald-50/40 hover:bg-emerald-50 py-3.5 border-2 border-emerald-600 border-dashed rounded-2xl w-full font-black text-[#2e7d32] text-xs transition-colors"
				>
					{/* <span className="text-base material-symbols-outlined">
						add_location_alt
					</span> */}
					<span>ADD NEW DELIVERY ADDRESS</span>
				</Button>
			</div>

			<div className="flex items-start gap-2.5 bg-gray-50 p-3.5 border border-gray-100 rounded-2xl text-gray-600 text-xs">
				<Verified className="stroke-[#2e7d32]" size={16} />
				<p className="font-medium text-[11px] leading-snug">
					Addresses saved here will automatically be available at
					1-tap checkout for your next-morning harvest orders in
					Nagpur.
				</p>
			</div>
		</div>
	);
}
