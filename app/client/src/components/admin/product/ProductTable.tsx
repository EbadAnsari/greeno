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
			<div className="bg-card/40 border border-border/60 rounded-2xl p-12 text-center">
				<Package className="w-12 h-12 mx-auto text-muted-foreground/50 mb-3" />
				<h3 className="font-semibold text-foreground text-base">
					No products found
				</h3>
				<p className="text-sm text-muted-foreground mt-1">
					No products match the filter or search criteria.
				</p>
			</div>
		);
	}

	return (
		<div className="bg-card/70 border border-border/60 rounded-2xl shadow-sm backdrop-blur-md overflow-hidden">
			<div className="overflow-x-auto">
				<table className="w-full text-left border-collapse">
					<thead>
						<tr className="border-b border-border/60 bg-muted/30 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
							<th className="py-3.5 px-4 sm:px-6">Product</th>
							<th className="py-3.5 px-4">Category</th>
							<th className="py-3.5 px-4">Price</th>
							<th className="py-3.5 px-4">Freshness</th>
							<th className="py-3.5 px-4">Status</th>
							<th className="py-3.5 px-4 sm:px-6 text-right">Actions</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-border/40 text-sm">
						{products.map((p) => {
							const inStock = p.availability?.inStock ?? true;
							const isDeactivated = p.availability?.isDeactivated ?? false;

							return (
								<tr
									key={p.pid}
									className="hover:bg-muted/30 transition-colors duration-150"
								>
									{/* Product Thumbnail & Details */}
									<td className="py-3.5 px-4 sm:px-6">
										<div className="flex items-center gap-3">
											<div className="w-12 h-12 rounded-xl bg-muted/60 overflow-hidden flex-shrink-0 border border-border/60">
												{p.media?.image ? (
													<img
														src={p.media.image}
														alt={p.name}
														className="w-full h-full object-cover"
													/>
												) : (
													<div className="w-full h-full flex items-center justify-center text-muted-foreground">
														<Package className="w-5 h-5" />
													</div>
												)}
											</div>
											<div className="min-w-0">
												<div className="font-semibold text-foreground truncate max-w-[200px] sm:max-w-[280px]">
													{p.name}
												</div>
												<div className="text-xs text-muted-foreground truncate max-w-[180px]">
													{p.tag || p.source?.farm || `ID: ${p.pid}`}
												</div>
											</div>
										</div>
									</td>

									{/* Category */}
									<td className="py-3.5 px-4 text-muted-foreground whitespace-nowrap capitalize">
										{p.category?.name || p.category?.type || "General"}
									</td>

									{/* Price */}
									<td className="py-3.5 px-4 whitespace-nowrap font-medium text-foreground">
										₹{p.pricing?.price}
										<span className="text-xs text-muted-foreground ml-1">
											/{p.pricing?.unit || "kg"}
										</span>
									</td>

									{/* Freshness */}
									<td className="py-3.5 px-4 whitespace-nowrap">
										<div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-500 font-semibold text-xs border border-emerald-500/20">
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
												className={`p-1.5 rounded-lg border transition-all text-xs font-medium ${
													inStock
														? "border-amber-500/30 text-amber-500 hover:bg-amber-500/10"
														: "border-emerald-500/30 text-emerald-500 hover:bg-emerald-500/10"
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
												className="p-1.5 rounded-lg border border-border text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-all"
											>
												{isDeactivated ? (
													<Eye className="w-4 h-4 text-emerald-500" />
												) : (
													<EyeOff className="w-4 h-4" />
												)}
											</button>

											{/* Edit Product */}
											<button
												onClick={() => onEdit(p)}
												className="p-1.5 rounded-lg border border-border text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-all"
												title="Edit"
											>
												<Edit2 className="w-4 h-4" />
											</button>

											{/* Delete Product */}
											<button
												onClick={() => onDelete(p)}
												className="p-1.5 rounded-lg border border-rose-500/20 text-rose-500 hover:bg-rose-500/10 transition-all"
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
