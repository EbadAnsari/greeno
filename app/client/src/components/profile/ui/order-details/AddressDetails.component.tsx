import { Order } from "@shared/types";
import { Clock, MapPin, User } from "lucide-react";

interface AddressDetailsProps {
	order: Order;
}

export function AddressDetails({ order }: Readonly<AddressDetailsProps>) {
	return (
		<div className="space-y-3 bg-white shadow-2xs p-4 sm:p-5 border border-gray-200/80 rounded-2xl">
			<div className="flex justify-between items-center pb-2.5 border-gray-100 border-b">
				<div className="flex items-center gap-2 font-bold text-gray-900 text-xs">
					<MapPin className="w-4 h-4 text-[#2e7d32]" />
					<span>Delivery Address</span>
				</div>
				{order.delivery?.address?.details?.type && (
					<span className="bg-emerald-100 px-2.5 py-0.5 rounded-md font-extrabold text-[10px] text-emerald-900 uppercase tracking-wider">
						{order.delivery.address.details.type}
					</span>
				)}
			</div>

			{order.delivery?.address ? (
				<div className="space-y-1.5 text-gray-600 text-xs">
					<div className="flex items-center gap-2 font-bold text-gray-900">
						<User className="w-3.5 h-3.5 text-gray-400" />
						<span>{order.delivery.address.details?.fullName}</span>
						{order.delivery.address.details?.mobileNumber && (
							<span className="font-medium text-gray-500">
								({order.delivery.address.details.mobileNumber})
							</span>
						)}
					</div>

					<p className="pt-1 font-medium text-gray-700 leading-relaxed">
						{[
							order.delivery.address.location?.houseBuilding,
							order.delivery.address.location?.streetArea,
							order.delivery.address.location?.landmark
								? `Near ${order.delivery.address.location.landmark}`
								: null,
							order.delivery.address.location?.city,
							order.delivery.address.location?.pincode,
						]
							.filter(Boolean)
							.join(", ")}
					</p>
				</div>
			) : (
				<p className="text-gray-400 text-xs italic">
					No address details attached.
				</p>
			)}

			{order.delivery?.deliverySlot && (
				<div className="flex items-center gap-2 pt-2 border-gray-100 border-t font-semibold text-gray-700 text-xs">
					<Clock className="w-3.5 h-3.5 text-[#2e7d32]" />
					<span>
						Slot: <strong>{order.delivery.deliverySlot}</strong>
					</span>
				</div>
			)}
		</div>
	);
}
