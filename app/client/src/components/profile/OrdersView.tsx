import { AppRoutes } from "@/src/pages/router/index.router";
import { timeAgo } from "@/src/utils/time.utils";
import { useOrder } from "@stores/client";
import { Link } from "react-router-dom";

export function OrdersView() {
	const { orders } = useOrder();
	return (
		<div className="space-y-4">
			<div className="flex justify-between items-center pb-3 border-gray-100 border-b">
				<div>
					<h2 className="font-heading font-black text-gray-900 text-base">
						My Harvest Orders
					</h2>
					<p className="font-medium text-gray-500 text-xs">
						Track live deliveries and view receipts
					</p>
				</div>
			</div>

			{orders.length === 0 ? (
				<div className="py-12 text-center">
					<span className="text-gray-300 text-4xl material-symbols-outlined">
						receipt_long
					</span>
					<p className="mt-2 font-bold text-gray-800 text-sm">
						No orders placed yet
					</p>
					<p className="mx-auto mt-1 mb-4 max-w-xs text-gray-500 text-xs">
						When you order farm-fresh produce, tracking and invoice
						details appear here.
					</p>
					<Link
						to={AppRoutes.app.shop.index}
						className="inline-block bg-[#2e7d32] px-5 py-2.5 rounded-full font-bold text-white text-xs"
					>
						Start Shopping
					</Link>
				</div>
			) : (
				<div className="space-y-3">
					{orders.map((ord) => (
						<div
							key={ord.oid}
							className="space-y-3 bg-gray-50/70 p-4 border border-gray-100 rounded-2xl"
						>
							<div className="flex justify-between items-center">
								<div>
									<span className="font-mono font-bold text-gray-900 text-sm">
										{ord.oid}
									</span>
									<span className="block text-[11px] text-gray-400">
										Placed on {timeAgo(ord.createdAt)}
									</span>
								</div>
								<span className="bg-emerald-100 px-3 py-1 rounded-full font-black text-[11px] text-emerald-900 uppercase">
									{ord.status}
								</span>
							</div>
							<div className="flex justify-between items-center pt-2 border-gray-200/60 border-t text-xs">
								<span className="text-gray-600">
									{ord.items.length} Produce item(s) • ₹
									{ord.price.totalAmount}
								</span>
							</div>
						</div>
					))}
				</div>
			)}
		</div>
	);
}
