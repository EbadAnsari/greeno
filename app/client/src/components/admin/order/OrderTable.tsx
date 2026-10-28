import { AppRoute } from "@routes";
import { Order } from "@shared/types";
import { useAdminOrder } from "@stores/admin";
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
			<div className="bg-card/40 p-12 border border-border/60 rounded-2xl text-center">
				<ShoppingBag className="mx-auto mb-3 w-12 h-12 text-muted-foreground/50" />
				<h3 className="font-semibold text-foreground text-base">
					No orders found
				</h3>
				<p className="mt-1 text-muted-foreground text-sm">
					Orders will appear here once customers complete purchases.
				</p>
			</div>
		);
	}

	return (
		<div className="bg-card/70 shadow-sm backdrop-blur-md border border-border/60 rounded-2xl overflow-hidden">
			<div className="overflow-x-auto">
				<table className="w-full text-left border-collapse">
					<thead>
						<tr className="bg-muted/30 border-border/60 border-b font-semibold text-muted-foreground text-xs uppercase tracking-wider">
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
					<tbody className="divide-y divide-border/40 text-sm">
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
									className="hover:bg-muted/30 transition-colors duration-150"
								>
									{/* Order ID & slot */}
									<td className="px-4 sm:px-6 py-3.5">
										<Link
											to={AppRoute.admin.orders.detail(
												order.oid,
											)}
											className="font-mono font-semibold text-primary hover:underline"
										>
											#{order.oid.slice(-8).toUpperCase()}
										</Link>
										<div className="flex items-center gap-1 mt-0.5 text-muted-foreground text-xs">
											<Clock className="w-3 h-3" />
											{order.deliveryDetails
												?.deliverySlot || "Standard"}
										</div>
									</td>

									{/* Customer */}
									<td className="px-4 py-3.5">
										<div className="font-medium text-foreground">
											{customerName}
										</div>
										{addressCity && (
											<div className="flex items-center gap-1 text-muted-foreground text-xs">
												<MapPin className="w-3 h-3" />
												{addressCity}
											</div>
										)}
									</td>

									{/* Items */}
									<td className="px-4 py-3.5 text-muted-foreground whitespace-nowrap">
										<span className="font-semibold text-foreground">
											{order.items?.length || 0}
										</span>{" "}
										items
									</td>

									{/* Total */}
									<td className="px-4 py-3.5 font-bold text-foreground whitespace-nowrap">
										₹{order.price?.totalAmount?.toFixed(2)}
									</td>

									{/* Payment Method */}
									<td className="px-4 py-3.5 whitespace-nowrap">
										<span className="bg-muted px-2 py-0.5 border border-border rounded-full font-semibold text-xs">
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
											to={AppRoute.admin.orders.detail(
												order.oid,
											)}
											className="inline-flex items-center gap-1 hover:bg-muted/60 px-3 py-1.5 border border-border rounded-xl font-medium text-muted-foreground hover:text-foreground text-xs transition-all"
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
