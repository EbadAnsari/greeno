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
			<span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-600/15">
				<span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
				Deactivated
			</span>
		);
	}

	if (!inStock) {
		return (
			<span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-600/15">
				<span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
				Out of Stock
			</span>
		);
	}

	return (
		<span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/15">
			<span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
			In Stock
		</span>
	);
};
