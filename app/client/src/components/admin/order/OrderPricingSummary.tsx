import { OrderType } from "@shared/types";
import { CreditCard, DollarSign, Percent, Truck } from "lucide-react";
import React from "react";

interface OrderPricingSummaryProps {
	price: OrderType.Pricing;
}

export const OrderPricingSummary: React.FC<OrderPricingSummaryProps> = ({
	price,
}) => {
	const discountAmount = price.subTotal * (price.discount / 100);

	return (
		<div className="bg-white shadow-[0_1px_3px_0_rgba(0,0,0,0.03),0_1px_2px_-1px_rgba(0,0,0,0.02)] ring-1 ring-slate-100 rounded-2xl p-5 sm:p-6 space-y-4">
			<h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 flex items-center justify-between">
				<span>Pricing Breakdown</span>
				<span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
					{price.paymentMethod}
				</span>
			</h4>

			<div className="space-y-2.5 text-sm pt-2 border-t border-slate-100">
				<div className="flex justify-between text-slate-500">
					<span>Subtotal</span>
					<span className="font-semibold text-slate-900">
						₹{price.subTotal.toFixed(2)}
					</span>
				</div>

				{price.discount > 0 && (
					<div className="flex justify-between text-emerald-600 font-medium">
						<span className="flex items-center gap-1">
							<Percent className="w-3.5 h-3.5" />
							Discount ({price.discount}%)
							{price.couponCode && ` - [${price.couponCode}]`}
						</span>
						<span>-₹{discountAmount.toFixed(2)}</span>
					</div>
				)}

				<div className="flex justify-between text-slate-500">
					<span className="flex items-center gap-1">
						<Truck className="w-3.5 h-3.5" /> Delivery Fee
					</span>
					<span className="font-semibold text-slate-900">
						{price.deliveryFee === 0 ? "FREE" : `₹${price.deliveryFee}`}
					</span>
				</div>

				<div className="flex justify-between items-center text-base font-extrabold text-slate-900 pt-3 border-t border-slate-100">
					<span>Total Amount</span>
					<span className="text-emerald-600 text-lg">
						₹{price.totalAmount.toFixed(2)}
					</span>
				</div>
			</div>
		</div>
	);
};
