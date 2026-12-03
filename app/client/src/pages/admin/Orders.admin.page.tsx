import { useAdminOrder } from "@/src/stores/admin/admin.store";
import { AdminFilterBar, OrderTable } from "@components/admin/admin.component";
import { Order, OrderType } from "@shared/types";
import { usePage } from "@stores";
import {
	ColumnDef,
	ColumnFiltersState,
	getCoreRowModel,
	getFilteredRowModel,
	getPaginationRowModel,
	PaginationState,
	useReactTable,
} from "@tanstack/react-table";
import { useEffect, useMemo, useState } from "react";

const ORDER_STATUSES = [
	{ label: "Placed", value: OrderType.Status.Placed },
	{ label: "Preparing", value: OrderType.Status.Preparing },
	{ label: "Out for Delivery", value: OrderType.Status.OutForDelivery },
	{ label: "Delivered", value: OrderType.Status.Delivered },
];

const columns: ColumnDef<Order>[] = [
	{
		id: "oid",
		accessorKey: "oid",
	},
	{
		id: "status",
		accessorKey: "status",
		filterFn: (row, columnId, filterValue) => {
			if (!filterValue) return true;
			const orderStatus = row.original.status;
			if (filterValue === "action_needed") {
				return (
					orderStatus === OrderType.Status.Placed ||
					orderStatus === OrderType.Status.Preparing
				);
			}
			return orderStatus === filterValue;
		},
	},
];

export default function OrdersPage() {
	const { orders } = useAdminOrder();

	const [search, setSearch] = useState("");
	const [status, setStatus] = useState("");

	const [pagination, setPagination] = useState<PaginationState>({
		pageIndex: 0,
		pageSize: 10,
	});

	const { setTitle } = usePage();

	useEffect(() => {
		setTitle("Order Details");
	}, []);

	const pendingCount = useMemo(
		() =>
			orders.filter(
				(o) =>
					o.status === OrderType.Status.Placed ||
					o.status === OrderType.Status.Preparing,
			).length,
		[orders],
	);

	const deliveringCount = useMemo(
		() =>
			orders.filter((o) => o.status === OrderType.Status.OutForDelivery)
				.length,
		[orders],
	);

	const deliveredCount = useMemo(
		() =>
			orders.filter((o) => o.status === OrderType.Status.Delivered)
				.length,
		[orders],
	);

	const columnFilters = useMemo<ColumnFiltersState>(() => {
		const filters: ColumnFiltersState = [];
		if (status) {
			filters.push({ id: "status", value: status });
		}
		return filters;
	}, [status]);

	// TanStack Table Instance
	const table = useReactTable({
		data: orders,
		columns,
		state: {
			globalFilter: search,
			columnFilters,
			pagination,
		},
		onPaginationChange: setPagination,
		globalFilterFn: (row, _, filterValue) => {
			if (!filterValue) return true;
			const query = String(filterValue).toLowerCase();
			const o = row.original;
			return (
				o.oid?.toLowerCase().includes(query) ||
				o.delivery?.address?.details?.fullName
					?.toLowerCase()
					.includes(query) ||
				o.delivery?.address?.details?.mobileNumber?.includes(query)
			);
		},
		getCoreRowModel: getCoreRowModel(),
		getFilteredRowModel: getFilteredRowModel(),
		getPaginationRowModel: getPaginationRowModel(),
		autoResetPageIndex: true,
	});

	const currentPageOrders = useMemo(
		() => table.getRowModel().rows.map((row) => row.original),
		[table.getRowModel().rows],
	);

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
					onClick={() => setStatus(OrderType.Status.OutForDelivery)}
					className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
						status === OrderType.Status.OutForDelivery
							? "bg-purple-600 text-white shadow-xs"
							: "bg-purple-50 text-purple-700 hover:bg-purple-100/80 ring-1 ring-purple-600/15"
					}`}
				>
					Out for Delivery ({deliveringCount})
				</button>
				<button
					onClick={() => setStatus(OrderType.Status.Delivered)}
					className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
						status === OrderType.Status.Delivered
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

			<OrderTable
				orders={currentPageOrders}
				pagination={{
					currentPage: table.getState().pagination.pageIndex + 1,
					totalPages: table.getPageCount(),
					canPreviousPage: table.getCanPreviousPage(),
					canNextPage: table.getCanNextPage(),
					onPreviousPage: () => table.previousPage(),
					onNextPage: () => table.nextPage(),
					onPageChange: (newPage) => table.setPageIndex(newPage - 1),
					pageSize: table.getState().pagination.pageSize,
					pageSizeOptions: [10, 25, 50],
					onPageSizeChange: (newSize) => table.setPageSize(newSize),
					totalItems: table.getPrePaginationRowModel().rows.length,
				}}
			/>
		</>
	);
}
