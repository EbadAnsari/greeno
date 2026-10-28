import {
	AdminFilterBar,
	AdminLayout,
	ProductDeleteDialog,
	ProductModal,
	ProductTable,
} from "@/src/components/admin";
import { Product } from "@shared/types";
import { useAdminProduct } from "@stores/admin";
import { Plus } from "lucide-react";
import { useMemo, useState } from "react";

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

export default function ProductsPage() {
	const {
		products,
		actionLoading,
		createProduct,
		updateProduct,
		toggleStock,
		toggleDeactivated,
		deleteProduct,
	} = useAdminProduct();

	const [search, setSearch] = useState("");
	const [category, setCategory] = useState("");
	const [status, setStatus] = useState("");

	// Modal states
	const [modalOpen, setModalOpen] = useState(false);
	const [editingProduct, setEditingProduct] = useState<Product | null>(null);

	// Delete dialog states
	const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
	const [deletingProduct, setDeletingProduct] = useState<Product | null>(
		null,
	);
	const [isDeleting, setIsDeleting] = useState(false);

	// Filtered products list
	const filteredProducts = useMemo(() => {
		return products.filter((p) => {
			const matchesSearch =
				!search ||
				p.name?.toLowerCase().includes(search.toLowerCase()) ||
				p.pid?.toLowerCase().includes(search.toLowerCase()) ||
				p.tag?.toLowerCase().includes(search.toLowerCase());

			const matchesCategory =
				!category ||
				p.category?.type === category ||
				p.category?.name?.toLowerCase() === category.toLowerCase();

			let matchesStatus = true;
			if (status === "in_stock") {
				matchesStatus =
					!!p.availability?.inStock && !p.availability?.isDeactivated;
			} else if (status === "out_of_stock") {
				matchesStatus =
					!p.availability?.inStock && !p.availability?.isDeactivated;
			} else if (status === "deactivated") {
				matchesStatus = !!p.availability?.isDeactivated;
			}

			return matchesSearch && matchesCategory && matchesStatus;
		});
	}, [products, search, category, status]);

	// Handlers
	const handleOpenCreate = () => {
		setEditingProduct(null);
		setModalOpen(true);
	};

	const handleOpenEdit = (prod: Product) => {
		setEditingProduct(prod);
		setModalOpen(true);
	};

	const handleOpenDelete = (prod: Product) => {
		setDeletingProduct(prod);
		setDeleteDialogOpen(true);
	};

	const handleSaveProduct = async (data: any) => {
		if (editingProduct) {
			await updateProduct(editingProduct.pid, data);
		} else {
			await createProduct(data);
		}
		setModalOpen(false);
		setEditingProduct(null);
	};

	const handleConfirmDelete = async () => {
		if (!deletingProduct) return;
		try {
			setIsDeleting(true);
			await deleteProduct(deletingProduct.pid);
			setDeleteDialogOpen(false);
			setDeletingProduct(null);
		} finally {
			setIsDeleting(false);
		}
	};

	return (
		<AdminLayout title="Products Catalog">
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
						onClick={handleOpenCreate}
						className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 shadow-emerald-500/20 shadow-md px-4 py-2 rounded-xl font-semibold text-white text-sm transition-all"
					>
						<Plus className="w-4 h-4" />
						<span>Add Product</span>
					</button>
				}
			/>

			<ProductTable
				products={filteredProducts}
				onEdit={handleOpenEdit}
				onDelete={handleOpenDelete}
				onToggleStock={toggleStock}
				onToggleDeactivated={toggleDeactivated}
				actionLoading={actionLoading}
			/>

			{/* Create/Edit Modal */}
			<ProductModal
				isOpen={modalOpen}
				product={editingProduct}
				onClose={() => setModalOpen(false)}
				onSave={handleSaveProduct}
			/>

			{/* Delete Confirmation Dialog */}
			<ProductDeleteDialog
				isOpen={deleteDialogOpen}
				product={deletingProduct}
				isDeleting={isDeleting}
				onClose={() => setDeleteDialogOpen(false)}
				onConfirm={handleConfirmDelete}
			/>
		</AdminLayout>
	);
}
