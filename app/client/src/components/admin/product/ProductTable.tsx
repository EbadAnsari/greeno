import { Product } from "@shared/types";
import { Edit2, Eye, EyeOff, Package, Trash2 } from "lucide-react";
import React from "react";
import { ProductStatusBadge } from "./ProductStatusBadge";

interface ProductTableProps {
	products: Product[];
	onEdit: (product: Product) => void;
	onDelete: (product: Product) => void;
	onToggleStock: (pid: string, inStock: boolean) => void;
	onToggleDeactivated: (pid: string, isDeactivated: boolean) => void;
	actionLoading: boolean;
}

export const ProductTable: React.FC<ProductTableProps> = ({
	products,
	onEdit,
	onDelete,
	onToggleStock,
	onToggleDeactivated,
	actionLoading,
}) => {
	if (products.length === 0) {
		return (
			<div className="bg-white ring-1 ring-slate-100 rounded-2xl p-12 text-center shadow-xs">
				<Package className="w-12 h-12 mx-auto text-slate-300 mb-3" />
				<h3 className="font-semibold text-slate-800 text-base">
					No products found
				</h3>
				<p className="text-sm text-slate-500 mt-1">
					No products match the filter or search criteria.
				</p>
			</div>
		);
	}

	return (
		<div className="bg-white shadow-[0_1px_3px_0_rgba(0,0,0,0.03),0_1px_2px_-1px_rgba(0,0,0,0.02)] ring-1 ring-slate-100 rounded-2xl overflow-hidden">
			<div className="overflow-x-auto">
				<table className="w-full text-left border-collapse">
					<thead>
						<tr className="border-b border-slate-100 bg-slate-50/80 text-xs font-semibold text-slate-500 uppercase tracking-wider">
							<th className="py-3.5 px-4 sm:px-6">Product</th>
							<th className="py-3.5 px-4">Category</th>
							<th className="py-3.5 px-4">Price</th>
							<th className="py-3.5 px-4">Freshness</th>
							<th className="py-3.5 px-4">Status</th>
							<th className="py-3.5 px-4 sm:px-6 text-right">Actions</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-slate-100 text-sm">
						{products.map((p) => {
							const inStock = p.availability?.inStock ?? true;
							const isDeactivated = p.availability?.isDeactivated ?? false;

							return (
								<tr
									key={p.pid}
									className="hover:bg-slate-50/70 transition-colors duration-150"
								>
									{/* Product Thumbnail & Details */}
									<td className="py-3.5 px-4 sm:px-6">
										<div className="flex items-center gap-3">
											<div className="w-12 h-12 rounded-xl bg-slate-100 overflow-hidden shrink-0 ring-1 ring-slate-200/50">
												{p.media?.image ? (
													<img
														src={p.media.image}
														alt={p.name}
														className="w-full h-full object-cover"
													/>
												) : (
													<div className="w-full h-full flex items-center justify-center text-slate-400">
														<Package className="w-5 h-5" />
													</div>
												)}
											</div>
											<div className="min-w-0">
												<div className="font-bold text-slate-900 truncate max-w-[200px] sm:max-w-[280px]">
													{p.name}
												</div>
												<div className="text-xs text-slate-500 truncate max-w-[180px]">
													{p.tag || p.source?.farm || `ID: ${p.pid}`}
												</div>
											</div>
										</div>
									</td>

									{/* Category */}
									<td className="py-3.5 px-4 text-slate-600 whitespace-nowrap capitalize font-medium">
										{p.category?.name || p.category?.type || "General"}
									</td>

									{/* Price */}
									<td className="py-3.5 px-4 whitespace-nowrap font-extrabold text-slate-900">
										₹{p.pricing?.price}
										<span className="text-xs font-normal text-slate-500 ml-1">
											/{p.pricing?.unit || "kg"}
										</span>
									</td>

									{/* Freshness */}
									<td className="py-3.5 px-4 whitespace-nowrap">
										<div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 font-semibold text-xs ring-1 ring-inset ring-emerald-600/15">
											{p.freshness?.score || 95}% fresh
										</div>
									</td>

									{/* Status Badge */}
									<td className="py-3.5 px-4 whitespace-nowrap">
										<ProductStatusBadge
											inStock={inStock}
											isDeactivated={isDeactivated}
										/>
									</td>

									{/* Actions */}
									<td className="py-3.5 px-4 sm:px-6 text-right whitespace-nowrap">
										<div className="flex items-center justify-end gap-1.5">
											{/* Toggle In Stock */}
											<button
												onClick={() => onToggleStock(p.pid, !inStock)}
												disabled={actionLoading}
												title={
													inStock
														? "Mark as Out of Stock"
														: "Mark as In Stock"
												}
												className={`px-2.5 py-1 rounded-lg transition-all text-xs font-semibold ${
													inStock
														? "bg-amber-50 text-amber-700 hover:bg-amber-100/80 ring-1 ring-amber-600/15"
														: "bg-emerald-50 text-emerald-700 hover:bg-emerald-100/80 ring-1 ring-emerald-600/15"
												}`}
											>
												{inStock ? "Stock Out" : "Restock"}
											</button>

											{/* Toggle Deactivation */}
											<button
												onClick={() =>
													onToggleDeactivated(p.pid, !isDeactivated)
												}
												disabled={actionLoading}
												title={
													isDeactivated
														? "Reactivate Product"
														: "Deactivate Product"
												}
												className="p-1.5 rounded-lg bg-slate-50 text-slate-600 hover:text-slate-900 hover:bg-slate-100 ring-1 ring-slate-200/60 transition-all"
											>
												{isDeactivated ? (
													<Eye className="w-4 h-4 text-emerald-600" />
												) : (
													<EyeOff className="w-4 h-4" />
												)}
											</button>

											{/* Edit Product */}
											<button
												onClick={() => onEdit(p)}
												className="p-1.5 rounded-lg bg-slate-50 text-slate-600 hover:text-slate-900 hover:bg-slate-100 ring-1 ring-slate-200/60 transition-all"
												title="Edit"
											>
												<Edit2 className="w-4 h-4" />
											</button>

											{/* Delete Product */}
											<button
												onClick={() => onDelete(p)}
												className="p-1.5 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100/80 ring-1 ring-rose-600/15 transition-all"
												title="Delete"
											>
												<Trash2 className="w-4 h-4" />
											</button>
										</div>
									</td>
								</tr>
							);
						})}
					</tbody>
				</table>
			</div>
		</div>
	);
};
