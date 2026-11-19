import { OrderType } from "@shared/types";
import { Phone, Truck } from "lucide-react";

interface DeliveryOTPProps {
	deliveryBoy: OrderType.DeliveryBoyDetails | null;
}

export function DeliveryOTP({ deliveryBoy }: Readonly<DeliveryOTPProps>) {
	return (
		deliveryBoy && (
			<div className="flex sm:flex-row flex-col justify-between items-start sm:items-center gap-4 bg-emerald-50/80 p-4 sm:p-5 border border-emerald-200/90 rounded-2xl">
				<div className="flex items-center gap-3">
					<div className="flex justify-center items-center bg-white shadow-xs border border-emerald-200 rounded-full w-11 h-11 text-[#2e7d32] shrink-0">
						<Truck className="w-5 h-5" />
					</div>
					<div>
						<div className="flex items-center gap-2">
							<span className="font-black text-gray-900 text-sm">
								{deliveryBoy.fullName || "Assigned Driver"}
							</span>
							<span className="bg-emerald-600 px-2 py-0.5 rounded-full font-extrabold text-[9px] text-white uppercase tracking-wider">
								Delivery Partner
							</span>
						</div>
						<div className="flex items-center gap-3 mt-1 text-gray-600 text-xs">
							{deliveryBoy.mobileNumber && (
								<a
									href={`tel:${deliveryBoy.mobileNumber}`}
									className="inline-flex items-center gap-1 font-semibold text-[#2e7d32] hover:underline"
								>
									<Phone className="w-3.5 h-3.5" />
									<span>{deliveryBoy.mobileNumber}</span>
								</a>
							)}
							{deliveryBoy.notes && (
								<span className="text-gray-500 italic">
									"{deliveryBoy.notes}"
								</span>
							)}
						</div>
					</div>
				</div>

				{/* Secret Delivery OTP */}
				{deliveryBoy.otp && (
					<div className="bg-white shadow-xs px-4 py-2.5 border border-emerald-300 rounded-xl w-full sm:w-auto text-left sm:text-right">
						<span className="block font-extrabold text-[10px] text-gray-400 uppercase tracking-widest">
							Delivery Verification OTP
						</span>
						<span className="font-mono font-black text-[#2e7d32] text-xl tracking-widest">
							{deliveryBoy.otp}
						</span>
						<span className="block text-[10px] text-gray-500">
							Share with partner upon delivery
						</span>
					</div>
				)}
			</div>
		)
	);
}
