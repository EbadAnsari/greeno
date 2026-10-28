import {
	AdminLayout,
	OrderItemsEditor,
	OrderPricingSummary,
	OrderStatusSelect,
} from "@/src/components/admin";
import { AppRoute } from "@routes";
import { useAdminOrder } from "@stores/admin";
import { ArrowLeft, Calendar, Clock, MapPin, Phone, User } from "lucide-react";
import { Link, useParams } from "react-router-dom";

export default function OrderDetailPage() {
	const { oid } = useParams<{ oid: string }>();
	const { getOrderByOid, updateOrderStatus, actionLoading } = useAdminOrder();

	const order = oid ? getOrderByOid(oid) : undefined;

	if (!order) {
		return (
			<AdminLayout title="Order Details">
				<div className="space-y-4">
					<Link
						to={AppRoute.admin.orders.index}
						className="inline-flex items-center gap-2 font-semibold text-muted-foreground hover:text-foreground text-xs"
					>
						<ArrowLeft className="w-4 h-4" />
						Back to Orders
					</Link>
					<div className="bg-card/40 p-12 border border-border/60 rounded-2xl text-center">
						<h3 className="font-semibold text-foreground text-base">
							Order not found
						</h3>
						<p className="mt-1 text-muted-foreground text-sm">
							The requested order does not exist or has been
							removed.
						</p>
					</div>
				</div>
			</AdminLayout>
		);
	}

	const address = order.deliveryDetails?.address;

	return (
		<AdminLayout title={`Order #${order.oid.slice(-8).toUpperCase()}`}>
			<div className="space-y-6">
				{/* Back link & Top status action */}
				<div className="flex sm:flex-row flex-col justify-between sm:items-center gap-4">
					<Link
						to={AppRoute.admin.orders.index}
						className="inline-flex items-center gap-2 font-semibold text-muted-foreground hover:text-foreground text-sm transition-all"
					>
						<ArrowLeft className="w-4 h-4" />
						Back to Orders
					</Link>

					<div className="flex items-center gap-3">
						<span className="font-semibold text-muted-foreground text-xs">
							Status:
						</span>
						<OrderStatusSelect
							value={order.status}
							onChange={(newStatus) =>
								updateOrderStatus(order.oid, newStatus)
							}
							disabled={actionLoading}
							size="md"
						/>
					</div>
				</div>

				<div className="gap-6 grid grid-cols-1 lg:grid-cols-3">
					{/* Left Column: Items and Customer Info */}
					<div className="space-y-6 lg:col-span-2">
						{/* Items list */}
						<OrderItemsEditor items={order.items || []} />

						{/* Delivery Information Card */}
						<div className="space-y-4 bg-card/70 shadow-sm p-5 border border-border/60 rounded-2xl">
							<h4 className="font-bold text-muted-foreground text-sm uppercase tracking-wider">
								Delivery & Customer Info
							</h4>

							<div className="gap-4 grid grid-cols-1 sm:grid-cols-2 text-sm">
								<div className="space-y-1">
									<span className="flex items-center gap-1 text-muted-foreground text-xs">
										<User className="w-3.5 h-3.5" />{" "}
										Customer Name
									</span>
									<p className="font-semibold text-foreground">
										{address?.details?.fullName ||
											"Customer"}
									</p>
								</div>

								<div className="space-y-1">
									<span className="flex items-center gap-1 text-muted-foreground text-xs">
										<Phone className="w-3.5 h-3.5" />{" "}
										Contact Phone
									</span>
									<p className="font-semibold text-foreground">
										{address?.details?.mobileNumber ||
											"N/A"}
									</p>
								</div>

								<div className="space-y-1 sm:col-span-2">
									<span className="flex items-center gap-1 text-muted-foreground text-xs">
										<MapPin className="w-3.5 h-3.5" />{" "}
										Shipping Address
									</span>
									<p className="font-medium text-foreground">
										{[
											address?.location?.houseBuilding,
											address?.location?.streetArea,
											address?.location?.landmark,
											address?.location?.city,
											address?.location?.pincode,
										]
											.filter(Boolean)
											.join(", ") ||
											"No address provided"}
									</p>
								</div>

								<div className="space-y-1">
									<span className="flex items-center gap-1 text-muted-foreground text-xs">
										<Clock className="w-3.5 h-3.5" />{" "}
										Delivery Slot
									</span>
									<p className="font-semibold text-foreground">
										{order.deliveryDetails?.deliverySlot ||
											"Standard Delivery"}
									</p>
								</div>

								<div className="space-y-1">
									<span className="flex items-center gap-1 text-muted-foreground text-xs">
										<Calendar className="w-3.5 h-3.5" />{" "}
										Estimated Delivery
									</span>
									<p className="font-semibold text-foreground">
										{order.deliveryDetails
											?.estimatedDelivery || "N/A"}
									</p>
								</div>
							</div>
						</div>
					</div>

					{/* Right Column: Pricing & Timeline Summary */}
					<div className="space-y-6">
						{order.price && (
							<OrderPricingSummary price={order.price} />
						)}

						<div className="space-y-3 bg-card/70 shadow-sm p-5 border border-border/60 rounded-2xl">
							<h4 className="font-bold text-muted-foreground text-sm uppercase tracking-wider">
								Order Identifier
							</h4>
							<p className="font-mono text-muted-foreground text-xs break-all">
								{order.oid}
							</p>
						</div>
					</div>
				</div>
			</div>
		</AdminLayout>
	);
}
