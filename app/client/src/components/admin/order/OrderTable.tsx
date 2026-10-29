import { AppRoutes } from "@/src/pages/router/index.router";
import { useAdminOrder } from "@/src/stores/admin/admin.store";
import { Order } from "@shared/types";
import { ChevronRight, Clock, MapPin, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import { OrderStatusSelect } from "./OrderStatusSelect";

interface OrderTableProps {
	orders: Order[];
}

export function OrderTable({ orders }: OrderTableProps) {
	const { updateOrderStatus, actionLoading } = useAdminOrder();
	if (orders.length === 0) {
		return (
			<div className="bg-white shadow-xs p-12 rounded-2xl ring-1 ring-slate-100 text-center">
				<ShoppingBag className="mx-auto mb-3 w-12 h-12 text-slate-300" />
				<h3 className="font-semibold text-slate-800 text-base">
					No orders found
				</h3>
				<p className="mt-1 text-slate-500 text-sm">
					Orders will appear here once customers complete purchases.
				</p>
			</div>
		);
	}

	return (
		<div className="bg-white shadow-[0_1px_3px_0_rgba(0,0,0,0.03),0_1px_2px_-1px_rgba(0,0,0,0.02)] rounded-2xl ring-1 ring-slate-100 overflow-hidden">
			<div className="overflow-x-auto">
				<table className="w-full text-left border-collapse">
					<thead>
						<tr className="bg-slate-50/80 border-slate-100 border-b font-semibold text-slate-500 text-xs uppercase tracking-wider">
							<th className="px-4 sm:px-6 py-3.5">Order ID</th>
							<th className="px-4 py-3.5">Customer</th>
							<th className="px-4 py-3.5">Items</th>
							<th className="px-4 py-3.5">Total</th>
							<th className="px-4 py-3.5">Payment</th>
							<th className="px-4 py-3.5">Status</th>
							<th className="px-4 sm:px-6 py-3.5 text-right">
								Details
							</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-slate-100 text-sm">
						{orders.map((order) => {
							const customerName =
								order.deliveryDetails?.address?.details
									?.fullName || "Customer";
							const addressCity =
								order.deliveryDetails?.address?.location
									?.city ||
								order.deliveryDetails?.address?.location
									?.streetArea ||
								"";

							return (
								<tr
									key={order.oid}
									className="hover:bg-slate-50/70 transition-colors duration-150"
								>
									{/* Order ID & slot */}
									<td className="px-4 sm:px-6 py-3.5">
										<Link
											to={AppRoutes.admin.orders.detail(
												order.oid,
											)}
											className="font-mono font-bold text-emerald-600 hover:text-emerald-700 hover:underline"
										>
											#{order.oid.slice(-8).toUpperCase()}
										</Link>
										<div className="flex items-center gap-1 mt-0.5 text-slate-400 text-xs">
											<Clock className="w-3 h-3" />
											{order.deliveryDetails
												?.deliverySlot || "Standard"}
										</div>
									</td>

									{/* Customer */}
									<td className="px-4 py-3.5">
										<div className="font-semibold text-slate-900">
											{customerName}
										</div>
										{addressCity && (
											<div className="flex items-center gap-1 text-slate-400 text-xs">
												<MapPin className="w-3 h-3" />
												{addressCity}
											</div>
										)}
									</td>

									{/* Items */}
									<td className="px-4 py-3.5 text-slate-500 whitespace-nowrap">
										<span className="font-semibold text-slate-900">
											{order.items?.length || 0}
										</span>{" "}
										items
									</td>

									{/* Total */}
									<td className="px-4 py-3.5 font-extrabold text-slate-900 whitespace-nowrap">
										₹{order.price?.totalAmount?.toFixed(2)}
									</td>

									{/* Payment Method */}
									<td className="px-4 py-3.5 whitespace-nowrap">
										<span className="bg-slate-100 px-2.5 py-0.5 rounded-full font-semibold text-slate-600 text-xs tracking-wide">
											{order.price?.paymentMethod ||
												"COD"}
										</span>
									</td>

									{/* Status selector */}
									<td className="px-4 py-3.5 whitespace-nowrap">
										<OrderStatusSelect
											value={order.status}
											onChange={(newStatus) =>
												updateOrderStatus(
													order.oid,
													newStatus,
												)
											}
											disabled={actionLoading}
										/>
									</td>

									{/* View Details Link */}
									<td className="px-4 sm:px-6 py-3.5 text-right whitespace-nowrap">
										<Link
											to={AppRoutes.admin.orders.detail(
												order.oid,
											)}
											className="inline-flex items-center gap-1 bg-slate-50 hover:bg-slate-100 px-3 py-1.5 rounded-xl ring-1 ring-slate-200/60 font-medium text-slate-600 hover:text-slate-900 text-xs transition-all"
										>
											<span>View</span>
											<ChevronRight className="w-3.5 h-3.5" />
										</Link>
									</td>
								</tr>
							);
						})}
					</tbody>
				</table>
			</div>
		</div>
	);
}
