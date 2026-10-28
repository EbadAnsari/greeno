import { Order } from "@shared/types";
import { Package } from "lucide-react";
import React from "react";

interface OrderItemsEditorProps {
	items: Order["items"];
}

export const OrderItemsEditor: React.FC<OrderItemsEditorProps> = ({
	items,
}) => {
	return (
		<div className="bg-card/70 border border-border/60 rounded-2xl p-5 shadow-sm space-y-4">
			<h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
				Order Items ({items.length})
			</h4>

			<div className="divide-y divide-border/40">
				{items.map((item, index) => {
					const prod = item.product;
					const itemPrice = prod?.pricing?.price || 0;
					const totalItemPrice = itemPrice * item.quantity;

					return (
						<div
							key={item.pid || index}
							className="py-3 flex items-center justify-between gap-4 first:pt-0 last:pb-0"
						>
							<div className="flex items-center gap-3">
								<div className="w-12 h-12 rounded-xl bg-muted/60 overflow-hidden flex-shrink-0 border border-border/60">
									{prod?.media?.image ? (
										<img
											src={prod.media.image}
											alt={prod.name}
											className="w-full h-full object-cover"
										/>
									) : (
										<div className="w-full h-full flex items-center justify-center text-muted-foreground">
											<Package className="w-5 h-5" />
										</div>
									)}
								</div>
								<div>
									<div className="font-semibold text-foreground text-sm">
										{prod?.name || "Product"}
									</div>
									<div className="text-xs text-muted-foreground">
										₹{itemPrice} / {prod?.pricing?.unit || "unit"} × {item.quantity}
									</div>
								</div>
							</div>

							<div className="text-right">
								<div className="font-bold text-sm text-foreground">
									₹{totalItemPrice.toFixed(2)}
								</div>
								<div className="text-xs text-emerald-500 font-medium">
									Qty: {item.quantity}
								</div>
							</div>
						</div>
					);
				})}
			</div>
		</div>
	);
};
