import { AppRoutes } from "@/src/pages/router/index.router";
import { useAdminOrder } from "@/src/stores/admin/admin.store";
import {
	OrderItemsEditor,
	OrderPricingSummary,
} from "@components/admin/admin.component";
import { OrderStatusSelect } from "@components/admin/order/OrderStatusSelect.ui";
import { usePage } from "@stores";
import { ArrowLeft, Calendar, Clock, MapPin, Phone, User } from "lucide-react";
import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";

export default function OrderDetailPage() {
	const { oid } = useParams<{ oid: string }>();
	const {
		getOrderByOid,
		updateOrderStatus,
		loading: actionLoading,
	} = useAdminOrder();
	const { setTitle } = usePage();

	useEffect(() => {
		setTitle("Order Details");
	}, []);

	const order = oid ? getOrderByOid(oid) : undefined;

	if (!order) {
		return (
			<div className="space-y-4">
				<Link
					to={AppRoutes.admin.orders.index}
					className="inline-flex items-center gap-2 font-semibold text-slate-500 hover:text-slate-900 text-xs transition-colors"
				>
					<ArrowLeft className="w-4 h-4" />
					Back to Orders
				</Link>
				<div className="bg-white shadow-xs p-12 rounded-2xl ring-1 ring-slate-100 text-center">
					<h3 className="font-semibold text-slate-800 text-base">
						Order not found
					</h3>
					<p className="mt-1 text-slate-500 text-sm">
						The requested order does not exist or has been removed.
					</p>
				</div>
			</div>
		);
	}

	const address = order.delivery?.address;

	return (
		<div className="space-y-6">
			{/* Back link & Top status action */}
			<div className="flex sm:flex-row flex-col justify-between sm:items-center gap-4">
				<Link
					to={AppRoutes.admin.orders.index}
					className="inline-flex items-center gap-2 font-semibold text-slate-600 hover:text-slate-900 text-sm transition-all"
				>
					<ArrowLeft className="w-4 h-4" />
					Back to Orders
				</Link>

				<div className="flex items-center gap-3 bg-white shadow-xs px-3.5 py-1.5 rounded-2xl ring-1 ring-slate-100">
					<span className="font-semibold text-slate-500 text-xs">
						Update Status:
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
					<div className="space-y-4 bg-white shadow-[0_1px_3px_0_rgba(0,0,0,0.03),0_1px_2px_-1px_rgba(0,0,0,0.02)] p-5 sm:p-6 rounded-2xl ring-1 ring-slate-100">
						<h4 className="font-semibold text-slate-500 text-xs uppercase tracking-wider">
							Delivery & Customer Info
						</h4>

						<div className="gap-4 grid grid-cols-1 sm:grid-cols-2 pt-1 text-sm">
							<div className="space-y-1">
								<span className="flex items-center gap-1.5 font-medium text-slate-400 text-xs">
									<User className="w-3.5 h-3.5" /> Customer
									Name
								</span>
								<p className="font-bold text-slate-900">
									{address?.details?.fullName || "Customer"}
								</p>
							</div>

							<div className="space-y-1">
								<span className="flex items-center gap-1.5 font-medium text-slate-400 text-xs">
									<Phone className="w-3.5 h-3.5" /> Contact
									Phone
								</span>
								<p className="font-bold text-slate-900">
									{address?.details?.mobileNumber || "N/A"}
								</p>
							</div>

							<div className="space-y-1 sm:col-span-2 pt-1 border-slate-100 border-t">
								<span className="flex items-center gap-1.5 font-medium text-slate-400 text-xs">
									<MapPin className="w-3.5 h-3.5" /> Shipping
									Address
								</span>
								<p className="font-medium text-slate-800 leading-relaxed">
									{[
										address?.location?.houseBuilding,
										address?.location?.streetArea,
										address?.location?.landmark,
										address?.location?.city,
										address?.location?.pincode,
									]
										.filter(Boolean)
										.join(", ") || "No address provided"}
								</p>
							</div>

							<div className="space-y-1 pt-1 border-slate-100 border-t">
								<span className="flex items-center gap-1.5 font-medium text-slate-400 text-xs">
									<Clock className="w-3.5 h-3.5" /> Delivery
									Slot
								</span>
								<p className="font-bold text-slate-900">
									{order.delivery?.deliverySlot ||
										"Standard Delivery"}
								</p>
							</div>

							<div className="space-y-1 pt-1 border-slate-100 border-t">
								<span className="flex items-center gap-1.5 font-medium text-slate-400 text-xs">
									<Calendar className="w-3.5 h-3.5" />{" "}
									Estimated Delivery
								</span>
								<p className="font-bold text-slate-900">
									{order.delivery?.estimatedDelivery || "N/A"}
								</p>
							</div>
						</div>
					</div>
				</div>

				{/* Right Column: Pricing & Timeline Summary */}
				<div className="space-y-6">
					{order.price && (
						<OrderPricingSummary
							price={order.price}
							paymentDetails={order.paymentDetails}
						/>
					)}

					<div className="space-y-2 bg-white shadow-[0_1px_3px_0_rgba(0,0,0,0.03),0_1px_2px_-1px_rgba(0,0,0,0.02)] p-5 rounded-2xl ring-1 ring-slate-100">
						<h4 className="font-semibold text-slate-500 text-xs uppercase tracking-wider">
							Order Identifier
						</h4>
						<p className="font-mono text-slate-500 text-xs break-all">
							{order.oid}
						</p>
					</div>
				</div>
			</div>
		</div>
	);
}
