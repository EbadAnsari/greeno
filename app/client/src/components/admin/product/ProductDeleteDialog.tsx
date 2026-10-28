import { AlertTriangle, Trash2, X } from "lucide-react";
import React from "react";
import { Product } from "@shared/types";

interface ProductDeleteDialogProps {
	product: Product | null;
	isOpen: boolean;
	isDeleting: boolean;
	onClose: () => void;
	onConfirm: () => void;
}

export const ProductDeleteDialog: React.FC<ProductDeleteDialogProps> = ({
	product,
	isOpen,
	isDeleting,
	onClose,
	onConfirm,
}) => {
	if (!isOpen || !product) return null;

	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
			<div className="bg-card border border-border/80 rounded-2xl max-w-md w-full p-6 shadow-2xl relative overflow-hidden">
				<div className="flex items-start gap-4">
					<div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-500 flex-shrink-0">
						<AlertTriangle className="w-6 h-6" />
					</div>
					<div className="flex-1">
						<h3 className="text-lg font-bold text-foreground">
							Delete Product
						</h3>
						<p className="text-sm text-muted-foreground mt-1">
							Are you sure you want to permanently delete{" "}
							<span className="font-semibold text-foreground">
								"{product.name}"
							</span>
							? This action cannot be undone.
						</p>
					</div>
				</div>

				<div className="mt-6 flex items-center justify-end gap-3">
					<button
						type="button"
						onClick={onClose}
						disabled={isDeleting}
						className="px-4 py-2 rounded-xl text-sm font-medium border border-border hover:bg-muted/60 transition-all text-muted-foreground hover:text-foreground"
					>
						Cancel
					</button>
					<button
						type="button"
						onClick={onConfirm}
						disabled={isDeleting}
						className="px-4 py-2 rounded-xl text-sm font-semibold bg-rose-500 hover:bg-rose-600 text-white shadow-md shadow-rose-500/20 flex items-center gap-2 transition-all disabled:opacity-50"
					>
						{isDeleting ? (
							<div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
						) : (
							<Trash2 className="w-4 h-4" />
						)}
						<span>Delete</span>
					</button>
				</div>
			</div>
		</div>
	);
};
