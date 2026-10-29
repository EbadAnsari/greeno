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
		<div className="bg-white shadow-[0_1px_3px_0_rgba(0,0,0,0.03),0_1px_2px_-1px_rgba(0,0,0,0.02)] ring-1 ring-slate-100 rounded-2xl p-5 sm:p-6 space-y-4">
			<h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
				Order Items ({items.length})
			</h4>

			<div className="divide-y divide-slate-100">
				{items.map((item, index) => {
					const prod = item.product;
					const itemPrice = prod?.pricing?.price || 0;
					const totalItemPrice = itemPrice * item.quantity;

					return (
						<div
							key={item.pid || index}
							className="py-3.5 flex items-center justify-between gap-4 first:pt-0 last:pb-0"
						>
							<div className="flex items-center gap-3">
								<div className="w-12 h-12 rounded-xl bg-slate-100 overflow-hidden shrink-0 ring-1 ring-slate-200/50">
									{prod?.media?.image ? (
										<img
											src={prod.media.image}
											alt={prod.name}
											className="w-full h-full object-cover"
										/>
									) : (
										<div className="w-full h-full flex items-center justify-center text-slate-400">
											<Package className="w-5 h-5" />
										</div>
									)}
								</div>
								<div>
									<div className="font-bold text-slate-900 text-sm">
										{prod?.name || "Product"}
									</div>
									<div className="text-xs text-slate-500 mt-0.5">
										₹{itemPrice} / {prod?.pricing?.unit || "unit"} × {item.quantity}
									</div>
								</div>
							</div>

							<div className="text-right">
								<div className="font-extrabold text-sm text-slate-900">
									₹{totalItemPrice.toFixed(2)}
								</div>
								<div className="text-xs font-semibold text-emerald-600 mt-0.5">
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
