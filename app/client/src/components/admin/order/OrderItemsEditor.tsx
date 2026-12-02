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
		<div className="space-y-4 bg-white shadow-[0_1px_3px_0_rgba(0,0,0,0.03),0_1px_2px_-1px_rgba(0,0,0,0.02)] p-5 sm:p-6 rounded-2xl ring-1 ring-slate-100">
			<h4 className="font-semibold text-slate-500 text-xs uppercase tracking-wider">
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
							className="flex justify-between items-center gap-4 py-3.5 first:pt-0 last:pb-0"
						>
							<div className="flex items-center gap-3">
								<div className="bg-slate-100 rounded-xl ring-1 ring-slate-200/50 w-12 h-12 overflow-hidden shrink-0">
									{prod?.media?.image ? (
										<img
											src={prod.media.image}
											alt={prod.name}
											className="w-full h-full object-cover"
										/>
									) : (
										<div className="flex justify-center items-center w-full h-full text-slate-400">
											<Package className="w-5 h-5" />
										</div>
									)}
								</div>
								<div>
									<div className="font-bold text-slate-900 text-sm">
										{prod?.name || "Product"}
									</div>
									<div className="mt-0.5 text-slate-500 text-xs">
										₹{itemPrice} /{" "}
										{prod?.pricing?.unit || "unit"} ×{" "}
										{item.quantity}
									</div>
								</div>
							</div>

							<div className="text-right">
								<div className="font-extrabold text-slate-900 text-sm">
									₹{totalItemPrice.toFixed(2)}
								</div>
								<div className="mt-0.5 font-semibold text-emerald-600 text-xs">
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
