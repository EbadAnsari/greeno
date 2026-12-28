import { OrderCard } from "@components/profile/ui/order-details";
import { OrderType } from "@shared/types";
import { useOrder } from "@stores/client";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";

type FilterTab = "ALL" | "ACTIVE" | "DELIVERED" | "CANCELLED";

export function OrdersView() {
	const { orders } = useOrder();

	const [filterTab, setFilterTab] = useState<FilterTab>("ALL");
	const [searchQuery, setSearchQuery] = useState("");

	function resetFilter() {
		setFilterTab("ALL");
		setSearchQuery("");
	}

	// Filter and search orders
	const filteredOrders = useMemo(() => {
		return orders.filter((ord) => {
			// 1. Status Filter
			if (filterTab === "ACTIVE") {
				const activeStatuses: OrderType.Status[] = [
					OrderType.Status.Placed,
					OrderType.Status.Preparing,
					OrderType.Status.Shipped,
					OrderType.Status.OutForDelivery,
				];
				if (!activeStatuses.includes(ord.status)) return false;
			} else if (filterTab === "DELIVERED") {
				if (ord.status !== OrderType.Status.Delivered) return false;
			} else if (filterTab === "CANCELLED") {
				if (ord.status !== OrderType.Status.Cancelled) return false;
			}

			// 2. Search Query
			if (searchQuery.trim()) {
				const q = searchQuery.toLowerCase().trim();
				const matchesOid = ord.oid?.toLowerCase().includes(q);
				const matchesSlot = ord.delivery?.deliverySlot
					?.toLowerCase()
					.includes(q);
				const matchesCity = ord.delivery?.address?.location?.city
					?.toLowerCase()
					.includes(q);
				const matchesProduct = ord.items.some(
					(i) =>
						i.product?.name?.toLowerCase().includes(q) ||
						i.product?.tag?.toLowerCase().includes(q),
				);

				if (
					!matchesOid &&
					!matchesSlot &&
					!matchesCity &&
					!matchesProduct
				) {
					return false;
				}
			}

			return true;
		});
	}, [orders, filterTab, searchQuery]);

	return (
		<div className="space-y-6 animate-fade-in">
			{/* Filter Tabs & Search Bar */}
			{orders.length > 0 && (
				<div className="flex sm:flex-row flex-col sm:justify-between sm:items-center gap-3">
					{/* Status Filters */}
					<div className="flex items-center gap-1.5 bg-gray-100/80 p-1 rounded-2xl overflow-x-auto scrollbar-none">
						{(
							[
								{ key: "ALL", label: "All Orders" },
								{ key: "ACTIVE", label: "In Progress" },
								{ key: "DELIVERED", label: "Delivered" },
								{ key: "CANCELLED", label: "Cancelled" },
							] as const
						).map(({ key, label }) => {
							const isActive = filterTab === key;
							return (
								<button
									key={key}
									type="button"
									onClick={() => setFilterTab(key)}
									className={`px-3.5 py-1.5 rounded-xl font-bold text-xs whitespace-nowrap transition-all cursor-pointer ${
										isActive
											? "bg-white text-gray-900 shadow-xs"
											: "text-gray-600 hover:text-gray-900"
									}`}
								>
									{label}
								</button>
							);
						})}
					</div>

					{/* Search */}
					<div className="relative w-full sm:w-64">
						<Search className="top-1/2 left-3 absolute w-4 h-4 text-gray-400 -translate-y-1/2 pointer-events-none" />
						<input
							type="text"
							value={searchQuery}
							onChange={(e) => setSearchQuery(e.target.value)}
							placeholder="Search by ID, produce..."
							className="bg-gray-50 focus:bg-white py-2 pr-3 pl-9 border border-gray-200 focus:border-emerald-500 rounded-xl focus:outline-none w-full font-medium text-gray-900 text-xs transition-colors"
						/>
					</div>
				</div>
			)}

			{/* Orders Content */}
			<OrderCard
				filteredOrders={filteredOrders}
				resetFilter={resetFilter}
			/>
		</div>
	);
}
