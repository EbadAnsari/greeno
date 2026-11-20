import { AppRoutes } from "@/src/pages/router/index.router";
import { useAdminOrder } from "@/src/stores/admin/admin.store";
import { PaginationConfig, Table } from "@components/ui/Table";
import { Order } from "@shared/types";
import { ChevronRight, Clock, MapPin, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import { OrderStatusSelect } from "./OrderStatusSelect.ui";

interface OrderTableProps {
	orders: Order[];
	pagination?: PaginationConfig;
}

export function OrderTable({ orders, pagination }: OrderTableProps) {
	const { updateOrderStatus } = useAdminOrder();

	return orders.length === 0 ? (
		<div className="bg-white shadow-xs p-12 rounded-2xl ring-1 ring-slate-100 text-center">
			<ShoppingBag className="mx-auto mb-3 w-12 h-12 text-slate-300" />
			<h3 className="font-semibold text-slate-800 text-base">
				No orders found
			</h3>
			<p className="mt-1 text-slate-500 text-sm">
				Orders will appear here once customers complete purchases.
			</p>
		</div>
	) : (
		<Table
			heading={[
				"Order ID",
				"Customer",
				"Items",
				"Total",
				"Payment",
				"Status",
				"Details",
			]}
			items={orders}
			rowStructure={[
				({ item: order }) => (
					<>
						<Link
							to={AppRoutes.admin.orders.detail(order.oid)}
							className="font-mono font-bold text-emerald-600 hover:text-emerald-700 hover:underline"
						>
							#{order.oid}
						</Link>
						<div className="flex items-center gap-1 mt-0.5 text-slate-400 text-xs">
							<Clock className="w-3 h-3" />
							{order.delivery?.deliverySlot || "Standard"}
						</div>
					</>
				),

				({ item: order }) => (
					<>
						<div className="font-semibold text-slate-900">
							{order.delivery.address.details.fullName}
						</div>
						<div className="flex items-center gap-1 text-slate-400 text-xs">
							<MapPin className="w-3 h-3" />
							{order.delivery.address.location.streetArea}
						</div>
					</>
				),

				({ item: order }) => (
					<>
						<span className="font-semibold text-slate-900">
							{order.items?.length || 0}
						</span>{" "}
						items
					</>
				),

				({ item: order }) => `₹${order.price.totalAmount.toFixed(2)}`,

				({ item: order }) => (
					<span className="bg-slate-100 px-2.5 py-0.5 rounded-full font-semibold text-slate-600 text-xs tracking-wide">
						{order.paymentDetails.method.toUpperCase() ?? "COD"}
					</span>
				),

				({ item: order }) => (
					<OrderStatusSelect
						value={order.status}
						onChange={(status) =>
							updateOrderStatus(order.oid, status)
						}
					/>
				),

				({ item: order }) => (
					<Link
						to={AppRoutes.admin.orders.detail(order.oid)}
						className="inline-flex items-center gap-1 bg-slate-50 hover:bg-slate-100 px-3 py-1.5 rounded-xl ring-1 ring-slate-200/60 font-medium text-slate-600 hover:text-slate-900 text-xs transition-all"
					>
						<span>View</span>
						<ChevronRight className="w-3.5 h-3.5" />
					</Link>
				),
			]}
			pagination={pagination}
		/>
	);
}
