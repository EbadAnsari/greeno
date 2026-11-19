import { Order } from "@shared/types";
import { CreditCard } from "lucide-react";

interface PaymentDetailsProps {
	order: Order;
}

export function PaymentDetails({ order }: Readonly<PaymentDetailsProps>) {
	const discount = Math.max(
		0,
		(order.price?.subTotal ?? 0) - (order.price?.totalAmount ?? 0),
	);
	return (
		<div className="space-y-3 bg-white shadow-2xs p-4 sm:p-5 border border-gray-200/80 rounded-2xl">
			<div className="flex justify-between items-center pb-2.5 border-gray-100 border-b">
				<div className="flex items-center gap-2 font-bold text-gray-900 text-xs">
					<CreditCard className="w-4 h-4 text-[#2e7d32]" />
					<span>Payment & Bill Breakdown</span>
				</div>
				<span className="bg-gray-100 px-2.5 py-0.5 rounded-md font-black text-[10px] text-gray-800 uppercase tracking-wider">
					{order.paymentDetails?.method || "PAID"}
				</span>
			</div>

			<div className="space-y-2 text-xs">
				<div className="flex justify-between items-center font-medium text-gray-600">
					<span>Items Subtotal</span>
					<span className="font-bold text-gray-900">
						₹
						{order.price?.subTotal ?? order.price?.totalAmount ?? 0}
					</span>
				</div>

				{discount > 0 && (
					<div className="flex justify-between items-center font-semibold text-emerald-700">
						<span>Harvest Promotion / Discount</span>
						<span>-₹{discount}</span>
					</div>
				)}

				{order.paymentDetails?.couponCode && (
					<div className="flex justify-between items-center font-semibold text-[#2e7d32] text-[11px]">
						<span>Coupon Code</span>
						<span className="bg-emerald-50 px-2 py-0.5 rounded-md font-mono font-bold">
							{order.paymentDetails.couponCode}
						</span>
					</div>
				)}

				<div className="flex justify-between items-center font-medium text-gray-600">
					<span>Farm Delivery Fee</span>
					<span className="font-extrabold text-[#2e7d32] text-[11px] uppercase">
						FREE
					</span>
				</div>

				<div className="flex justify-between items-center pt-2 border-gray-100 border-t">
					<span className="font-black text-gray-900 text-sm">
						Total Amount
					</span>
					<span className="font-black text-[#2e7d32] text-lg">
						₹{order.price?.totalAmount ?? 0}
					</span>
				</div>
			</div>
		</div>
	);
}
