import { Button } from "@components/ui/Button";
import Pill from "@components/ui/Pill.ui";
import { PaginationConfig, Table } from "@components/ui/Table";
import Thumbnail from "@components/ui/Thumbnail.ui";
import { ModalType, ProductEntryFormModal, useModal } from "@modal";
import { Product } from "@shared/types";
import { useAdminProduct } from "@stores/admin";
import { Edit2, Eye, EyeOff, Package, Trash2 } from "lucide-react";

export interface ProductsAdminTableProps {
	filteredProducts: Product[];
	pagination?: PaginationConfig;
}

export function ProductsAdminTable({
	filteredProducts,
	pagination,
}: ProductsAdminTableProps) {
	const { loading, toggleStock, toggleDeactivated, deleteProduct } =
		useAdminProduct();

	const { modal } = useModal();

	if (filteredProducts.length === 0)
		return (
			<div className="bg-white shadow-xs p-12 rounded-2xl ring-1 ring-slate-100 text-center">
				<Package className="mx-auto mb-3 w-12 h-12 text-slate-300" />
				<h3 className="font-semibold text-slate-800 text-base">
					No products found
				</h3>
				<p className="mt-1 text-slate-500 text-sm">
					No products match the filter or search criteria.
				</p>
			</div>
		);

	return (
		<Table
			heading={[
				"Product",
				"Category",
				"Price",
				"Freshness",
				"Status",
				"Actions",
			]}
			items={filteredProducts}
			rowStructure={[
				({ item }) => (
					<Thumbnail
						title={item.name}
						description={
							item.tag || item.source?.farm || `ID: ${item.pid}`
						}
						imageUrl={item.media.image}
					/>
				),
				({ item }) => (
					<div className="font-medium text-slate-600 capitalize">
						{item.category?.name ||
							item.category?.type ||
							"General"}
					</div>
				),
				({ item }) => (
					<div className="font-extrabold text-slate-900">
						₹{item.pricing?.price}
						<span className="ml-1 font-normal text-slate-500 text-xs">
							/{item.pricing?.unit || "kg"}
						</span>
					</div>
				),
				({ item }) => (
					<Pill variant="success">
						{item.freshness?.score || 95}% fresh
					</Pill>
				),
				({ item }) => (
					<Pill
						variant={
							(item.availability.isDeactivated && "danger") ||
							(item.availability.inStock && "success") ||
							"warning"
						}
						className="py-2"
					>
						<div className="bg-current mr-0.5 rounded-full size-1.5 leading-1"></div>
						<span className="leading-none">
							{(item.availability.isDeactivated &&
								"Deactivated") ||
								(item.availability.inStock && "In Stock") ||
								"Out of Stock"}
						</span>
					</Pill>
				),
				({ item }) => (
					<div className="flex justify-end items-center gap-1.5">
						{/* Toggle In Stock */}
						<Button
							onClick={() =>
								toggleStock(
									item.pid,
									!item.availability.inStock,
								)
							}
							disabled={!loading}
							title={
								item.availability.inStock
									? "Mark as Out of Stock"
									: "Mark as In Stock"
							}
							className={`py-1 rounded-lg transition-all text-xs font-semibold ${
								item.availability.inStock
									? "bg-amber-50 text-amber-700 hover:bg-amber-100/80 ring-1 ring-amber-600/15"
									: "bg-emerald-50 text-emerald-700 hover:bg-emerald-100/80 ring-1 ring-emerald-600/15"
							}`}
						>
							{item.availability.inStock
								? "Stock Out"
								: "Restock"}
						</Button>

						{/* Toggle Deactivation */}
						<Button
							onClick={() =>
								toggleDeactivated(
									item.pid,
									!item.availability.isDeactivated,
								)
							}
							disabled={!loading}
							title={
								item.availability.isDeactivated
									? "Reactivate Product"
									: "Deactivate Product"
							}
							className="bg-slate-50 hover:bg-slate-100 p-1.5 rounded-lg ring-1 ring-slate-200/60 text-slate-600 hover:text-slate-900 transition-all"
						>
							{item.availability.isDeactivated ? (
								<Eye className="w-4 h-4 text-emerald-600" />
							) : (
								<EyeOff className="w-4 h-4" />
							)}
						</Button>

						{/* Edit Product */}
						<Button
							onClick={() =>
								modal(
									{
										type: ModalType.Modal,
										name: <ProductEntryFormModal />,
									},
									{
										state: { product: item },
									},
								)
							}
							className="bg-slate-50 hover:bg-slate-100 p-1.5 rounded-lg ring-1 ring-slate-200/60 text-slate-600 hover:text-slate-900 transition-all"
							title="Edit"
						>
							<Edit2 className="w-4 h-4" />
						</Button>

						{/* Delete Product */}
						<Button
							onClick={() => {
								modal(
									{
										type: ModalType.Prompt,
										title: "Delete Product",
										description: `Are you sure you want to permanently delete '${item.name}'? This action cannot be undone.`,
										icon: "alert-circle",
										variant: "danger",
										successButtonLabel: "Delete",
									},
									{
										async onConfirm() {
											await deleteProduct(item.pid);
										},
									},
								);
							}}
							className="bg-rose-50 hover:bg-rose-100/80 p-1.5 rounded-lg ring-1 ring-rose-600/15 text-rose-600 transition-all"
							title="Delete"
						>
							<Trash2 className="w-4 h-4" />
						</Button>
					</div>
				),
			]}
			pagination={pagination}
		/>
	);
}
