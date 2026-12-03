import {
	AdminFilterBar,
	ProductsAdminTable,
} from "@components/admin/admin.component";
import { ModalType, ProductEntryFormModal, useModal } from "@modal";
import { Product } from "@shared/types";
import { usePage } from "@stores";
import { useAdminProduct } from "@stores/admin";
import {
	ColumnDef,
	ColumnFiltersState,
	getCoreRowModel,
	getFilteredRowModel,
	getPaginationRowModel,
	PaginationState,
	useReactTable,
} from "@tanstack/react-table";
import { Plus } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

const CATEGORIES = [
	{ label: "Vegetables", value: "vegetable" },
	{ label: "Fruits", value: "fruit" },
	{ label: "Ready to Cook", value: "ready" },
	{ label: "Premium Exotic", value: "premium" },
	{ label: "Bouquet", value: "bouquet" },
	{ label: "Immunity", value: "immunity" },
];

const STATUSES = [
	{ label: "In Stock", value: "in_stock" },
	{ label: "Out of Stock", value: "out_of_stock" },
	{ label: "Deactivated", value: "deactivated" },
];

const columns: ColumnDef<Product>[] = [
	{
		id: "name",
		accessorKey: "name",
	},
	{
		id: "category",
		accessorFn: (row) => row.category?.type || row.category?.name || "",
		filterFn: (row, columnId, filterValue) => {
			if (!filterValue) return true;
			const p = row.original;
			return (
				p.category?.type === filterValue ||
				p.category?.name?.toLowerCase() ===
					String(filterValue).toLowerCase()
			);
		},
	},
	{
		id: "status",
		accessorFn: (row) => {
			if (row.availability?.isDeactivated) return "deactivated";
			if (row.availability?.inStock) return "in_stock";
			return "out_of_stock";
		},
		filterFn: (row, columnId, filterValue) => {
			if (!filterValue) return true;
			const p = row.original;
			if (filterValue === "in_stock") {
				return (
					!!p.availability?.inStock && !p.availability?.isDeactivated
				);
			}
			if (filterValue === "out_of_stock") {
				return (
					!p.availability?.inStock && !p.availability?.isDeactivated
				);
			}
			if (filterValue === "deactivated") {
				return !!p.availability?.isDeactivated;
			}
			return true;
		},
	},
];

export default function ProductsPage() {
	const { products } = useAdminProduct();

	const [search, setSearch] = useState("");
	const [category, setCategory] = useState("");
	const [status, setStatus] = useState("");

	const [pagination, setPagination] = useState<PaginationState>({
		pageIndex: 0,
		pageSize: 10,
	});

	const { modal } = useModal();
	const { setTitle } = usePage();

	useEffect(() => {
		setTitle("Product List");
	}, []);

	// TanStack column filters state mapped from controls
	const columnFilters = useMemo<ColumnFiltersState>(() => {
		const filters: ColumnFiltersState = [];
		if (category) {
			filters.push({ id: "category", value: category });
		}
		if (status) {
			filters.push({ id: "status", value: status });
		}
		return filters;
	}, [category, status]);

	// TanStack Table Instance
	const table = useReactTable({
		data: products,
		columns,
		state: {
			globalFilter: search,
			columnFilters,
			pagination,
		},
		onPaginationChange: setPagination,
		globalFilterFn: (row, columnId, filterValue) => {
			if (!filterValue) return true;
			const query = String(filterValue).toLowerCase();
			const p = row.original;
			return (
				p.name?.toLowerCase().includes(query) ||
				p.pid?.toLowerCase().includes(query) ||
				p.tag?.toLowerCase().includes(query)
			);
		},
		getCoreRowModel: getCoreRowModel(),
		getFilteredRowModel: getFilteredRowModel(),
		getPaginationRowModel: getPaginationRowModel(),
		autoResetPageIndex: true,
	});

	// Get current page's products and total filtered items from TanStack Table
	const currentPageProducts = useMemo(
		() => table.getRowModel().rows.map((row) => row.original),
		[table.getRowModel().rows],
	);

	const totalFilteredItems = table.getPaginationRowModel().rows.length;
	const pageCount = table.getPageCount();

	return (
		<>
			<AdminFilterBar
				searchPlaceholder="Search by name, SKU or tag..."
				searchValue={search}
				onSearchChange={setSearch}
				categoryFilter={category}
				onCategoryChange={setCategory}
				categories={CATEGORIES}
				statusFilter={status}
				onStatusChange={setStatus}
				statuses={STATUSES}
				actionButton={
					<button
						onClick={() =>
							modal(
								{
									type: ModalType.Modal,
									name: <ProductEntryFormModal />,
								},
								{ state: { product: null } },
							)
						}
						className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/25 shadow-sm hover:shadow px-4 py-2 rounded-xl font-semibold text-white text-sm transition-all"
					>
						<Plus className="w-4 h-4" />
						<span>Add Product</span>
					</button>
				}
			/>

			<ProductsAdminTable
				filteredProducts={currentPageProducts}
				pagination={{
					currentPage: table.getState().pagination.pageIndex + 1,
					totalPages: table.getPageCount(),
					pageSize: table.getState().pagination.pageSize,
					pageSizeOptions: [10, 25, 50],
					totalItems: table.getPrePaginationRowModel().rows.length,

					canPreviousPage: table.getCanPreviousPage(),
					canNextPage: table.getCanNextPage(),

					onPreviousPage: table.previousPage,
					onNextPage: table.nextPage,
					onPageChange: (newPage) => table.setPageIndex(newPage - 1),

					onPageSizeChange: (newSize) => table.setPageSize(newSize),
				}}
			/>
		</>
	);
}
