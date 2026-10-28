import { Product } from "@shared/types";
import { useAdminProduct } from "@stores/admin";
import { Check, X } from "lucide-react";
import React, { useEffect, useState } from "react";

interface ProductModalProps {
	isOpen: boolean;
	product: Product | null; // null means create mode
	onClose: () => void;
	onSave: (productData: any) => Promise<void>;
}

export function ProductModal({
	isOpen,
	product,
	onClose,
	onSave,
}: ProductModalProps) {
	const { actionLoading } = useAdminProduct();

	const isEdit = !!product;

	const [formData, setFormData] = useState({
		name: "",
		description: "",
		tag: "",
		price: 0,
		originalPrice: 0,
		unit: "kg",
		image: "",
		categoryName: "Vegetables",
		categoryType: "vegetable" as Product["category"]["type"],
		freshnessScore: 95,
		shelfLifeMin: 3,
		shelfLifeMax: 5,
		shelfLifeUnit: "day" as "day" | "month",
		inStock: true,
		popular: false,
		recommended: false,
		isDeactivated: false,
		farmSource: "",
	});

	useEffect(() => {
		if (product) {
			setFormData({
				name: product.name || "",
				description: product.description || "",
				tag: product.tag || "",
				price: product.pricing?.price || 0,
				originalPrice: product.pricing?.originalPrice || 0,
				unit: product.pricing?.unit || "kg",
				image: product.media?.image || "",
				categoryName: product.category?.name || "Vegetables",
				categoryType: product.category?.type || "vegetable",
				freshnessScore: product.freshness?.score || 95,
				shelfLifeMin:
					"min" in (product.freshness?.shelfLife || {})
						? (product.freshness.shelfLife as any).min
						: 3,
				shelfLifeMax:
					"max" in (product.freshness?.shelfLife || {})
						? (product.freshness.shelfLife as any).max
						: 5,
				shelfLifeUnit: product.freshness?.shelfLife?.unit || "day",
				inStock: product.availability?.inStock ?? true,
				popular: product.availability?.popular ?? false,
				recommended: product.availability?.recommended ?? false,
				isDeactivated: product.availability?.isDeactivated ?? false,
				farmSource: product.source?.farm || "",
			});
		} else {
			setFormData({
				name: "",
				description: "",
				tag: "",
				price: 0,
				originalPrice: 0,
				unit: "kg",
				image: "",
				categoryName: "Vegetables",
				categoryType: "vegetable",
				freshnessScore: 95,
				shelfLifeMin: 3,
				shelfLifeMax: 5,
				shelfLifeUnit: "day",
				inStock: true,
				popular: false,
				recommended: false,
				isDeactivated: false,
				farmSource: "",
			});
		}
	}, [product, isOpen]);

	if (!isOpen) return null;

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		const payload: any = {
			name: formData.name,
			description: formData.description,
			tag: formData.tag || undefined,
			pricing: {
				price: Number(formData.price),
				unit: formData.unit,
				originalPrice: formData.originalPrice
					? Number(formData.originalPrice)
					: undefined,
			},
			media: {
				image: formData.image,
			},
			freshness: {
				score: Number(formData.freshnessScore),
				shelfLife: {
					unit: formData.shelfLifeUnit,
					min: Number(formData.shelfLifeMin),
					max: Number(formData.shelfLifeMax),
				},
			},
			category: {
				name: formData.categoryName,
				type: formData.categoryType,
			},
			availability: {
				inStock: formData.inStock,
				popular: formData.popular,
				recommended: formData.recommended,
				isDeactivated: formData.isDeactivated,
			},
			source: formData.farmSource
				? { farm: formData.farmSource }
				: undefined,
		};

		await onSave(payload);
	};

	return (
		<div className="z-50 fixed inset-0 flex justify-center items-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto animate-in duration-200 fade-in">
			<div className="relative bg-card shadow-2xl my-8 p-6 border border-border/80 rounded-2xl w-full max-w-2xl">
				<div className="flex justify-between items-center pb-4 border-border/60 border-b">
					<h3 className="font-bold text-foreground text-xl">
						{isEdit ? "Edit Product" : "New Farm-Fresh Product"}
					</h3>
					<button
						onClick={onClose}
						className="hover:bg-muted/60 p-1 rounded-xl text-muted-foreground hover:text-foreground transition-all"
					>
						<X className="w-5 h-5" />
					</button>
				</div>

				<form onSubmit={handleSubmit} className="space-y-4 mt-4">
					<div className="gap-4 grid grid-cols-1 sm:grid-cols-2">
						{/* Product Name */}
						<div className="space-y-1.5 sm:col-span-2">
							<label className="font-semibold text-muted-foreground text-xs">
								Product Name *
							</label>
							<input
								required
								type="text"
								value={formData.name}
								onChange={(e) =>
									setFormData({
										...formData,
										name: e.target.value,
									})
								}
								placeholder="e.g. Farm Fresh Hydroponic Spinach"
								className="bg-background/80 px-3.5 py-2 border border-border focus:border-primary rounded-xl outline-none w-full text-foreground text-sm"
							/>
						</div>

						{/* Tagline / Subtitle */}
						<div className="space-y-1.5 sm:col-span-2">
							<label className="font-semibold text-muted-foreground text-xs">
								Badge / Tag
							</label>
							<input
								type="text"
								value={formData.tag}
								onChange={(e) =>
									setFormData({
										...formData,
										tag: e.target.value,
									})
								}
								placeholder="e.g. Chemical-Free, 100% Organic"
								className="bg-background/80 px-3.5 py-2 border border-border focus:border-primary rounded-xl outline-none w-full text-foreground text-sm"
							/>
						</div>

						{/* Price */}
						<div className="space-y-1.5">
							<label className="font-semibold text-muted-foreground text-xs">
								Selling Price (₹) *
							</label>
							<input
								required
								type="number"
								min="0"
								step="0.01"
								value={formData.price}
								onChange={(e) =>
									setFormData({
										...formData,
										price: parseFloat(e.target.value) || 0,
									})
								}
								className="bg-background/80 px-3.5 py-2 border border-border focus:border-primary rounded-xl outline-none w-full text-foreground text-sm"
							/>
						</div>

						{/* Original Price */}
						<div className="space-y-1.5">
							<label className="font-semibold text-muted-foreground text-xs">
								Original / MRP (₹)
							</label>
							<input
								type="number"
								min="0"
								step="0.01"
								value={formData.originalPrice}
								onChange={(e) =>
									setFormData({
										...formData,
										originalPrice:
											parseFloat(e.target.value) || 0,
									})
								}
								className="bg-background/80 px-3.5 py-2 border border-border focus:border-primary rounded-xl outline-none w-full text-foreground text-sm"
							/>
						</div>

						{/* Unit */}
						<div className="space-y-1.5">
							<label className="font-semibold text-muted-foreground text-xs">
								Unit *
							</label>
							<input
								required
								type="text"
								value={formData.unit}
								onChange={(e) =>
									setFormData({
										...formData,
										unit: e.target.value,
									})
								}
								placeholder="e.g. 500g, 1kg, 1 bunch, piece"
								className="bg-background/80 px-3.5 py-2 border border-border focus:border-primary rounded-xl outline-none w-full text-foreground text-sm"
							/>
						</div>

						{/* Category Type */}
						<div className="space-y-1.5">
							<label className="font-semibold text-muted-foreground text-xs">
								Category Type
							</label>
							<select
								value={formData.categoryType}
								onChange={(e) =>
									setFormData({
										...formData,
										categoryType: e.target.value as any,
									})
								}
								className="bg-background/80 px-3.5 py-2 border border-border focus:border-primary rounded-xl outline-none w-full text-foreground text-sm"
							>
								<option value="vegetable">Vegetable</option>
								<option value="fruit">Fruit</option>
								<option value="ready">Ready to Cook</option>
								<option value="premium">Premium Exotic</option>
								<option value="bouquet">Bouquet</option>
								<option value="immunity">Immunity</option>
							</select>
						</div>

						{/* Image URL */}
						<div className="space-y-1.5 sm:col-span-2">
							<label className="font-semibold text-muted-foreground text-xs">
								Image URL *
							</label>
							<input
								required
								type="url"
								value={formData.image}
								onChange={(e) =>
									setFormData({
										...formData,
										image: e.target.value,
									})
								}
								placeholder="https://images.unsplash.com/..."
								className="bg-background/80 px-3.5 py-2 border border-border focus:border-primary rounded-xl outline-none w-full text-foreground text-sm"
							/>
						</div>

						{/* Description */}
						<div className="space-y-1.5 sm:col-span-2">
							<label className="font-semibold text-muted-foreground text-xs">
								Description *
							</label>
							<textarea
								required
								rows={3}
								value={formData.description}
								onChange={(e) =>
									setFormData({
										...formData,
										description: e.target.value,
									})
								}
								placeholder="Nutritional highlights, freshness guarantees..."
								className="bg-background/80 px-3.5 py-2 border border-border focus:border-primary rounded-xl outline-none w-full text-foreground text-sm resize-none"
							/>
						</div>

						{/* Freshness Score & Shelf Life */}
						<div className="space-y-1.5">
							<label className="font-semibold text-muted-foreground text-xs">
								Freshness Score (0-100)
							</label>
							<input
								type="number"
								min="0"
								max="100"
								value={formData.freshnessScore}
								onChange={(e) =>
									setFormData({
										...formData,
										freshnessScore:
											parseInt(e.target.value) || 0,
									})
								}
								className="bg-background/80 px-3.5 py-2 border border-border focus:border-primary rounded-xl outline-none w-full text-foreground text-sm"
							/>
						</div>

						<div className="space-y-1.5">
							<label className="font-semibold text-muted-foreground text-xs">
								Farm Source
							</label>
							<input
								type="text"
								value={formData.farmSource}
								onChange={(e) =>
									setFormData({
										...formData,
										farmSource: e.target.value,
									})
								}
								placeholder="e.g. Mandi Certified Partner Farms"
								className="bg-background/80 px-3.5 py-2 border border-border focus:border-primary rounded-xl outline-none w-full text-foreground text-sm"
							/>
						</div>

						{/* Toggles */}
						<div className="flex flex-wrap gap-4 sm:col-span-2 pt-2">
							<label className="flex items-center gap-2 font-medium text-sm cursor-pointer">
								<input
									type="checkbox"
									checked={formData.inStock}
									onChange={(e) =>
										setFormData({
											...formData,
											inStock: e.target.checked,
										})
									}
									className="rounded focus:ring-emerald-500 w-4 h-4 text-emerald-500"
								/>
								<span>In Stock</span>
							</label>

							<label className="flex items-center gap-2 font-medium text-sm cursor-pointer">
								<input
									type="checkbox"
									checked={formData.popular}
									onChange={(e) =>
										setFormData({
											...formData,
											popular: e.target.checked,
										})
									}
									className="rounded focus:ring-emerald-500 w-4 h-4 text-emerald-500"
								/>
								<span>Popular</span>
							</label>

							<label className="flex items-center gap-2 font-medium text-sm cursor-pointer">
								<input
									type="checkbox"
									checked={formData.recommended}
									onChange={(e) =>
										setFormData({
											...formData,
											recommended: e.target.checked,
										})
									}
									className="rounded focus:ring-emerald-500 w-4 h-4 text-emerald-500"
								/>
								<span>Recommended</span>
							</label>

							<label className="flex items-center gap-2 font-medium text-rose-500 text-sm cursor-pointer">
								<input
									type="checkbox"
									checked={formData.isDeactivated}
									onChange={(e) =>
										setFormData({
											...formData,
											isDeactivated: e.target.checked,
										})
									}
									className="rounded focus:ring-rose-500 w-4 h-4 text-rose-500"
								/>
								<span>Deactivated</span>
							</label>
						</div>
					</div>

					<div className="flex justify-end items-center gap-3 pt-4 border-border/60 border-t">
						<button
							type="button"
							onClick={onClose}
							disabled={actionLoading}
							className="hover:bg-muted/60 px-4 py-2 border border-border rounded-xl font-medium text-muted-foreground hover:text-foreground text-sm transition-all"
						>
							Cancel
						</button>
						<button
							type="submit"
							disabled={actionLoading}
							className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 shadow-emerald-500/20 shadow-md px-5 py-2 rounded-xl font-semibold text-white text-sm transition-all"
						>
							{actionLoading ? (
								<div className="border-2 border-white border-t-transparent rounded-full w-4 h-4 animate-spin" />
							) : (
								<Check className="w-4 h-4" />
							)}
							<span>
								{isEdit ? "Update Product" : "Save Product"}
							</span>
						</button>
					</div>
				</form>
			</div>
		</div>
	);
}
