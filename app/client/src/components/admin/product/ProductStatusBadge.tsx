import React from "react";

interface ProductStatusBadgeProps {
	inStock: boolean;
	isDeactivated?: boolean;
}

export const ProductStatusBadge: React.FC<ProductStatusBadgeProps> = ({
	inStock,
	isDeactivated,
}) => {
	if (isDeactivated) {
		return (
			<span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-500 border border-rose-500/20">
				<span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
				Deactivated
			</span>
		);
	}

	if (!inStock) {
		return (
			<span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-500 border border-amber-500/20">
				<span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
				Out of Stock
			</span>
		);
	}

	return (
		<span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
			<span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
			In Stock
		</span>
	);
};
