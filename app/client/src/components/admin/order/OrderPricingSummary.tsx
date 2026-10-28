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
		<div className="bg-card/70 border border-border/60 rounded-2xl p-5 shadow-sm space-y-3">
			<h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground flex items-center justify-between">
				<span>Pricing Breakdown</span>
				<span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
					{price.paymentMethod}
				</span>
			</h4>

			<div className="space-y-2 text-sm pt-2 border-t border-border/40">
				<div className="flex justify-between text-muted-foreground">
					<span>Subtotal</span>
					<span className="font-medium text-foreground">
						₹{price.subTotal.toFixed(2)}
					</span>
				</div>

				{price.discount > 0 && (
					<div className="flex justify-between text-emerald-500 font-medium">
						<span className="flex items-center gap-1">
							<Percent className="w-3.5 h-3.5" />
							Discount ({price.discount}%)
							{price.couponCode && ` - [${price.couponCode}]`}
						</span>
						<span>-₹{discountAmount.toFixed(2)}</span>
					</div>
				)}

				<div className="flex justify-between text-muted-foreground">
					<span className="flex items-center gap-1">
						<Truck className="w-3.5 h-3.5" /> Delivery Fee
					</span>
					<span className="font-medium text-foreground">
						{price.deliveryFee === 0 ? "FREE" : `₹${price.deliveryFee}`}
					</span>
				</div>

				<div className="flex justify-between text-base font-bold text-foreground pt-3 border-t border-border/60">
					<span>Total Amount</span>
					<span className="text-emerald-500">
						₹{price.totalAmount.toFixed(2)}
					</span>
				</div>
			</div>
		</div>
	);
};
