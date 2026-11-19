import { AdminFilterBar, ProductsAdminTable } from "@components/admin";
import { ModalType, ProductEntryFormModal, useModal } from "@modal";
import { usePage } from "@stores";
import { useAdminProduct } from "@stores/admin";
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

export default function ProductsPage() {
	const { products } = useAdminProduct();

	const [search, setSearch] = useState("");
	const [category, setCategory] = useState("");
	const [status, setStatus] = useState("");

	const { modal } = useModal();

	const { setTitle } = usePage();

	useEffect(() => {
		setTitle("Product List");
	}, []);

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

			<ProductsAdminTable filteredProducts={filteredProducts} />
		</>
	);
}
