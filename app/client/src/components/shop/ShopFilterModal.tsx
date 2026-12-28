import { ModalLayout, useModal } from "@modal";
import { useState } from "react";

export type PriceRangeOption = "all" | "under100" | "100to250" | "above250";

export interface ShopFilterModalProps {
	priceRange: PriceRangeOption;
	inStockOnly: boolean;
	totalResults?: number;

	onReset?: () => void;
	onResetFilters?: () => void;
	onInStockChange?: (inStock: boolean) => void;
	onPriceRangeChange: (range: PriceRangeOption) => void;
	onToggleInStockOnly?: () => void;
}

export function ShopFilterModal({
	priceRange,
	inStockOnly,
	totalResults,

	onReset,
	onResetFilters,
	onInStockChange,
	onPriceRangeChange,
	onToggleInStockOnly,
}: ShopFilterModalProps) {
	const { event } = useModal();
	const [tempPriceRange, setTempPriceRange] =
		useState<PriceRangeOption>(priceRange);
	const [tempInStockOnly, setTempInStockOnly] =
		useState<boolean>(inStockOnly);

	function handleApply() {
		onPriceRangeChange(tempPriceRange);

		if (onInStockChange) onInStockChange(tempInStockOnly);
		else if (onToggleInStockOnly && tempInStockOnly !== inStockOnly)
			onToggleInStockOnly();

		event.onClose();
	}

	function handleReset() {
		setTempPriceRange("all");
		setTempInStockOnly(false);

		const resetCallback = onResetFilters || onReset;
		if (resetCallback) resetCallback();
	}

	return (
		<ModalLayout
			icon="filter"
			title="Filter Produce"
			subtitle={`${totalResults !== undefined && `${totalResults} ${totalResults === 1 ? "item" : "items"} available`}`}
		>
			<div className="space-y-6">
				<div>
					<label className="block mb-2.5 font-bold text-gray-500 text-xs uppercase tracking-wider">
						Price Range
					</label>
					<div className="gap-2 grid grid-cols-2">
						{[
							{ id: "all", label: "All Prices" },
							{ id: "under100", label: "Under ₹100" },
							{ id: "100to250", label: "₹100 - ₹250" },
							{ id: "above250", label: "Above ₹250" },
						].map((p) => (
							<button
								key={p.id}
								onClick={() =>
									setTempPriceRange(p.id as PriceRangeOption)
								}
								className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all border ${
									tempPriceRange === p.id
										? "bg-primary text-white border-primary shadow-sm"
										: "bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100"
								}`}
							>
								{p.label}
							</button>
						))}
					</div>
				</div>

				<div className="flex justify-between items-center pt-2">
					<span className="font-bold text-gray-800 text-sm">
						In Stock Only
					</span>
					<button
						type="button"
						onClick={() => setTempInStockOnly((prev) => !prev)}
						className={`w-12 h-6 rounded-full transition-colors relative p-0.5 ${
							tempInStockOnly ? "bg-primary" : "bg-gray-300"
						}`}
						aria-label="Toggle in stock only"
					>
						<div
							className={`w-5 h-5 rounded-full bg-white transition-transform shadow-md ${
								tempInStockOnly
									? "translate-x-6"
									: "translate-x-0"
							}`}
						/>
					</button>
				</div>
			</div>

			{/* Action Buttons */}
			<div className="flex items-center gap-3 pt-6 border-gray-100">
				<button
					type="button"
					onClick={handleReset}
					className="flex-1 hover:bg-gray-50 py-3 border border-gray-200 rounded-xl font-bold text-gray-600 text-xs transition-colors"
				>
					Reset All
				</button>
				<button
					type="button"
					onClick={handleApply}
					className="flex-1 bg-primary hover:bg-[#256828] shadow-lg shadow-primary/25 py-3 rounded-xl font-bold text-white text-xs transition-all"
				>
					Apply Filters
				</button>
			</div>
		</ModalLayout>
	);
}
