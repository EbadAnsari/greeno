import { AdminFilterBar, OrderTable } from "@/src/components/admin";
import { useAdminOrder } from "@/src/stores/admin/admin.store";
import { useLayout } from "@components/layout/index.layout";
import { OrderType } from "@shared/types";
import { useEffect, useMemo, useState } from "react";

const ORDER_STATUSES = [
	{ label: "Placed", value: OrderType.Status.PLACED },
	{ label: "Preparing", value: OrderType.Status.PREPARING },
	{ label: "Out for Delivery", value: OrderType.Status.OUT_FOR_DELIVERY },
	{ label: "Delivered", value: OrderType.Status.DELIVERED },
];

export default function OrdersPage() {
	const { orders } = useAdminOrder();

	const [search, setSearch] = useState("");
	const [status, setStatus] = useState("");

	const { setTitle } = useLayout();

	useEffect(() => {
		setTitle("Order Details");
	}, []);

	const pendingCount = orders.filter(
		(o) =>
			o.status === OrderType.Status.PLACED ||
			o.status === OrderType.Status.PREPARING,
	).length;
	const deliveringCount = orders.filter(
		(o) => o.status === OrderType.Status.OUT_FOR_DELIVERY,
	).length;
	const deliveredCount = orders.filter(
		(o) => o.status === OrderType.Status.DELIVERED,
	).length;

	const filteredOrders = useMemo(() => {
		return orders.filter((o) => {
			const matchesSearch =
				!search ||
				o.oid?.toLowerCase().includes(search.toLowerCase()) ||
				o.delivery?.address?.details?.fullName
					?.toLowerCase()
					.includes(search.toLowerCase()) ||
				o.delivery?.address?.details?.mobileNumber?.includes(search);

			let matchesStatus = true;
			if (status === "action_needed") {
				matchesStatus =
					o.status === OrderType.Status.PLACED ||
					o.status === OrderType.Status.PREPARING;
			} else if (status) {
				matchesStatus = o.status === status;
			}

			return matchesSearch && matchesStatus;
		});
	}, [orders, search, status]);

	return (
		<>
			{/* Quick Status Filter Tabs */}
			<div className="flex items-center gap-2 py-1 overflow-x-auto no-scrollbar">
				<button
					onClick={() => setStatus("")}
					className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
						!status
							? "bg-slate-900 text-white shadow-xs"
							: "bg-white text-slate-600 hover:bg-slate-50 ring-1 ring-slate-100"
					}`}
				>
					All Orders ({orders.length})
				</button>
				<button
					onClick={() => setStatus("action_needed")}
					className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
						status === "action_needed"
							? "bg-amber-500 text-white shadow-xs"
							: "bg-amber-50 text-amber-700 hover:bg-amber-100/80 ring-1 ring-amber-600/15"
					}`}
				>
					Needs Action ({pendingCount})
				</button>
				<button
					onClick={() => setStatus(OrderType.Status.OUT_FOR_DELIVERY)}
					className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
						status === OrderType.Status.OUT_FOR_DELIVERY
							? "bg-purple-600 text-white shadow-xs"
							: "bg-purple-50 text-purple-700 hover:bg-purple-100/80 ring-1 ring-purple-600/15"
					}`}
				>
					Out for Delivery ({deliveringCount})
				</button>
				<button
					onClick={() => setStatus(OrderType.Status.DELIVERED)}
					className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
						status === OrderType.Status.DELIVERED
							? "bg-emerald-600 text-white shadow-xs"
							: "bg-emerald-50 text-emerald-700 hover:bg-emerald-100/80 ring-1 ring-emerald-600/15"
					}`}
				>
					Delivered ({deliveredCount})
				</button>
			</div>

			<AdminFilterBar
				searchPlaceholder="Search by Order ID, customer name or phone..."
				searchValue={search}
				onSearchChange={setSearch}
				statusFilter={status === "action_needed" ? "" : status}
				onStatusChange={setStatus}
				statuses={ORDER_STATUSES}
			/>

			<OrderTable orders={filteredOrders} />
		</>
	);
}
