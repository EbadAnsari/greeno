import { Order } from "@shared/types";
import { Percent, Truck } from "lucide-react";

interface OrderPricingSummaryProps {
	order: Order;
}

export function OrderPricingSummary({ order }: OrderPricingSummaryProps) {
	const discountAmount = order.price.subTotal;

	return (
		<div className="space-y-4 bg-white shadow-[0_1px_3px_0_rgba(0,0,0,0.03),0_1px_2px_-1px_rgba(0,0,0,0.02)] p-5 sm:p-6 rounded-2xl ring-1 ring-slate-100">
			<h4 className="flex justify-between items-center font-semibold text-slate-500 text-xs uppercase tracking-wider">
				<span>Pricing Breakdown</span>
				<span className="bg-slate-100 px-2.5 py-0.5 rounded-full font-semibold text-slate-700 text-xs">
					{order.paymentDetails.method}
				</span>
			</h4>

			<div className="space-y-2.5 pt-2 border-slate-100 border-t text-sm">
				<div className="flex justify-between text-slate-500">
					<span>Subtotal</span>
					<span className="font-semibold text-slate-900">
						₹{order.price.subTotal.toFixed(2)}
					</span>
				</div>

				{order.price.discount && order.price.discount > 0 && (
					<div className="flex justify-between font-medium text-emerald-600">
						<span className="flex items-center gap-1">
							<Percent className="w-3.5 h-3.5" />
							Discount ({order.price.discount}%)
							{order.paymentDetails.couponCode &&
								` - [${order.paymentDetails.couponCode}]`}
						</span>
						<span>-₹{discountAmount.toFixed(2)}</span>
					</div>
				)}

				<div className="flex justify-between text-slate-500">
					<span className="flex items-center gap-1">
						<Truck className="w-3.5 h-3.5" /> Delivery Fee
					</span>
					<span className="font-semibold text-slate-900">
						{order.price.deliveryFee === 0
							? "FREE"
							: `₹${order.price.deliveryFee}`}
					</span>
				</div>

				<div className="flex justify-between items-center pt-3 border-slate-100 border-t font-extrabold text-slate-900 text-base">
					<span>Total Amount</span>
					<span className="text-emerald-600 text-lg">
						₹{order.price.totalAmount.toFixed(2)}
					</span>
				</div>
			</div>
		</div>
	);
}
