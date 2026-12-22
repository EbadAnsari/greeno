import { AdminFilterBar, UserTable } from "@components/admin";
import { Profile } from "@shared/types";
import { usePage } from "@stores";
import { useAdminUser } from "@stores/admin";
import {
	ColumnDef,
	getCoreRowModel,
	getPaginationRowModel,
	PaginationState,
	useReactTable,
} from "@tanstack/react-table";
import { useEffect, useMemo, useState } from "react";

const columns: ColumnDef<Profile.Profile>[] = [
	{
		id: "uid",
		accessorKey: "uid",
	},
	{
		id: "role",
		accessorKey: "role",
		filterFn: (row, _, filterValue) => {
			if (!filterValue) return true;
			const role = row.original.role;
			if (filterValue === "all-staff") {
				return (
					role === Profile.Role.Admin ||
					role === Profile.Role.DeliveryBoy
				);
			}
			return role === filterValue;
		},
	},
	{
		id: "status",
		accessorFn: (row) => (row.details?.isBlocked ? "blocked" : "active"),
		filterFn: (row, _, filterValue) => {
			if (!filterValue) return true;
			if (filterValue === "blocked") {
				return !!row.original.details?.isBlocked;
			}
			if (filterValue === "active") {
				return !row.original.details?.isBlocked;
			}
			return true;
		},
	},
];

export default function UsersAdminPage() {
	const { users, filter, setFilter } = useAdminUser();

	// const [search, setSearch] = useState("");
	const [roleFilter, setRoleFilter] = useState<Profile.Role>(
		Profile.Role.User,
	);
	const [statusFilter, setStatusFilter] = useState<string>("");

	const [pagination, setPagination] = useState<PaginationState>({
		pageIndex: 0,
		pageSize: 10,
	});

	const { setTitle } = usePage();

	const table = useReactTable({
		data: users[roleFilter],
		columns,
		state: {
			pagination,
		},
		onPaginationChange: setPagination,
		getCoreRowModel: getCoreRowModel(),
		getPaginationRowModel: getPaginationRowModel(),
		autoResetPageIndex: true,
	});

	const currentPageUsers = useMemo(
		() => table.getRowModel().rows.map((row) => row.original),
		[table.getRowModel().rows],
	);

	useEffect(() => {
		setTitle("User & Staff");
	}, []);

	return (
		<div className="space-y-6">
			{/* Header */}
			<div className="flex sm:flex-row flex-col sm:justify-between sm:items-center gap-4">
				<div>
					<h1 className="font-bold text-slate-900 text-xl tracking-tight">
						User & Staff Management
					</h1>
					<p className="mt-1 text-slate-500 text-sm">
						Manage, promote, block, and assign roles for customers,
						delivery boys, and admins.
					</p>
				</div>
			</div>

			{/* Filter Tabs */}
			<div className="flex items-center gap-2 py-1 overflow-x-auto no-scrollbar">
				<button
					onClick={() => setRoleFilter(Profile.Role.User)}
					className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
						roleFilter === Profile.Role.User
							? "bg-emerald-600 text-white shadow-xs"
							: "bg-emerald-50 text-emerald-700 hover:bg-emerald-100/80 ring-1 ring-emerald-600/15"
					}`}
				>
					Customers ({users.user.length})
				</button>
				<button
					onClick={() => setRoleFilter(Profile.Role.DeliveryBoy)}
					className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
						roleFilter === Profile.Role.DeliveryBoy
							? "bg-blue-600 text-white shadow-xs"
							: "bg-blue-50 text-blue-700 hover:bg-blue-100/80 ring-1 ring-blue-600/15"
					}`}
				>
					Delivery Boys ({users["delivery-boy"].length})
				</button>
				<button
					onClick={() => setRoleFilter(Profile.Role.Admin)}
					className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
						roleFilter === Profile.Role.Admin
							? "bg-purple-600 text-white shadow-xs"
							: "bg-purple-50 text-purple-700 hover:bg-purple-100/80 ring-1 ring-purple-600/15"
					}`}
				>
					Admins ({users.admin.length})
				</button>
			</div>

			{/* Filter & Search Bar */}
			<AdminFilterBar
				searchPlaceholder="Search users by name, phone, email, or UID..."
				searchValue={filter.query}
				onSearchChange={(query) =>
					setFilter({
						query,
						userType: roleFilter,
					})
				}
				statusFilter={statusFilter}
				onStatusChange={setStatusFilter}
				statuses={[
					{ label: "Active", value: "active" },
					{ label: "Blocked", value: "blocked" },
				]}
			/>

			{/* Fused User Table */}
			<UserTable
				users={currentPageUsers}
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
		</div>
	);
}
