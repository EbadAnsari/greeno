import {
	AdminFilterBar,
	AdminLayout,
	OrderTable,
} from "@/src/components/admin";
import { OrderType } from "@shared/types";
import { useAdminOrder } from "@stores/admin";
import { useMemo, useState } from "react";

const ORDER_STATUSES = [
	{ label: "Placed", value: OrderType.Status.PLACED },
	{ label: "Preparing", value: OrderType.Status.PREPARING },
	{ label: "Out for Delivery", value: OrderType.Status.OUT_FOR_DELIVERY },
	{ label: "Delivered", value: OrderType.Status.DELIVERED },
];

export default function OrdersPage() {
	const { orders, actionLoading, updateOrderStatus } = useAdminOrder();

	const [search, setSearch] = useState("");
	const [status, setStatus] = useState("");

	const filteredOrders = useMemo(() => {
		return orders.filter((o) => {
			const matchesSearch =
				!search ||
				o.oid?.toLowerCase().includes(search.toLowerCase()) ||
				o.deliveryDetails?.address?.details?.fullName
					?.toLowerCase()
					.includes(search.toLowerCase()) ||
				o.deliveryDetails?.address?.details?.mobileNumber?.includes(
					search,
				);

			const matchesStatus = !status || o.status === status;

			return matchesSearch && matchesStatus;
		});
	}, [orders, search, status]);

	return (
		<AdminLayout title="Orders Management">
			<AdminFilterBar
				searchPlaceholder="Search by Order ID, customer name or phone..."
				searchValue={search}
				onSearchChange={setSearch}
				statusFilter={status}
				onStatusChange={setStatus}
				statuses={ORDER_STATUSES}
			/>

			<OrderTable orders={filteredOrders} />
		</AdminLayout>
	);
}
