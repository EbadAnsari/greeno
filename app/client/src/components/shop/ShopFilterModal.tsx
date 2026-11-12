import { Sliders, X } from "lucide-react";
import React, { useEffect, useState } from "react";

export type PriceRangeOption = "all" | "under100" | "100to250" | "above250";

export interface ShopFilterModalProps {
	isOpen: boolean;
	onClose: () => void;
	priceRange: PriceRangeOption;
	onPriceRangeChange: (range: PriceRangeOption) => void;
	minFreshness: number;
	onMinFreshnessChange?: (score: number) => void;
	onFreshnessChange?: (score: number) => void;
	selectedHealthGoal: string;
	onSelectHealthGoal?: (goal: string) => void;
	onHealthGoalChange?: (goal: string) => void;
	inStockOnly: boolean;
	onToggleInStockOnly?: () => void;
	onInStockChange?: (inStock: boolean) => void;
	onResetFilters?: () => void;
	onReset?: () => void;
	totalResults?: number;
}

export const ShopFilterModal: React.FC<ShopFilterModalProps> = ({
	isOpen,
	onClose,
	priceRange,
	onPriceRangeChange,
	minFreshness,
	onMinFreshnessChange,
	onFreshnessChange,
	selectedHealthGoal,
	onSelectHealthGoal,
	onHealthGoalChange,
	inStockOnly,
	onToggleInStockOnly,
	onInStockChange,
	onResetFilters,
	onReset,
	totalResults,
}) => {
	// Temporary controlled state inside modal
	const [tempPriceRange, setTempPriceRange] =
		useState<PriceRangeOption>(priceRange);
	const [tempMinFreshness, setTempMinFreshness] =
		useState<number>(minFreshness);
	const [tempHealthGoal, setTempHealthGoal] =
		useState<string>(selectedHealthGoal);
	const [tempInStockOnly, setTempInStockOnly] =
		useState<boolean>(inStockOnly);

	// Sync temporary state whenever modal opens or parent props update
	useEffect(() => {
		if (isOpen) {
			setTempPriceRange(priceRange);
			setTempMinFreshness(minFreshness);
			setTempHealthGoal(selectedHealthGoal);
			setTempInStockOnly(inStockOnly);
		}
	}, [isOpen, priceRange, minFreshness, selectedHealthGoal, inStockOnly]);

	if (!isOpen) return null;

	const healthGoals = [
		{ id: "all", name: "All Goals" },
		{ id: "iron", name: "Iron & Hemoglobin" },
		{ id: "weight loss", name: "Weight Loss" },
		{ id: "diabetes", name: "Blood Sugar / Diabetes" },
		{ id: "immunity", name: "Immunity Boost" },
		{ id: "glowing skin", name: "Glowing Skin" },
	];

	const handleApply = () => {
		onPriceRangeChange(tempPriceRange);

		const freshnessCallback = onMinFreshnessChange || onFreshnessChange;
		if (freshnessCallback) freshnessCallback(tempMinFreshness);

		const goalCallback = onSelectHealthGoal || onHealthGoalChange;
		if (goalCallback) goalCallback(tempHealthGoal);

		if (onInStockChange) {
			onInStockChange(tempInStockOnly);
		} else if (onToggleInStockOnly && tempInStockOnly !== inStockOnly) {
			onToggleInStockOnly();
		}

		onClose();
	};

	const handleReset = () => {
		setTempPriceRange("all");
		setTempMinFreshness(0);
		setTempHealthGoal("all");
		setTempInStockOnly(false);

		const resetCallback = onResetFilters || onReset;
		if (resetCallback) resetCallback();
	};

	return (
		<div className="z-50 fixed inset-0 flex justify-center items-end sm:items-center bg-black/60 backdrop-blur-sm p-0 sm:p-4 animate-fade-in">
			<div
				className="bg-white shadow-2xl p-6 border border-gray-100 sm:rounded-3xl rounded-t-3xl w-full max-w-md max-h-[85vh] overflow-y-auto"
				onClick={(e) => e.stopPropagation()}
			>
				{/* Header */}
				<div className="flex justify-between items-center mb-5 pb-4 border-gray-100 border-b">
					<div className="flex items-center gap-2">
						<Sliders className="stroke-[#2e7d32]" />
						<div>
							<h3 className="font-black text-gray-900 text-lg tracking-tight">
								Filter Produce
							</h3>
							{totalResults !== undefined && (
								<span className="font-semibold text-gray-400 text-xs">
									{totalResults}{" "}
									{totalResults === 1 ? "item" : "items"}{" "}
									available
								</span>
							)}
						</div>
					</div>
					<button
						onClick={onClose}
						className="flex justify-center items-center bg-gray-100 hover:bg-gray-200 rounded-full w-9 h-9 text-gray-500 transition-colors"
						aria-label="Close filters"
					>
						<X />
					</button>
				</div>

				<div className="space-y-6">
					{/* Price Filter */}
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
										setTempPriceRange(
											p.id as PriceRangeOption,
										)
									}
									className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all border ${
										tempPriceRange === p.id
											? "bg-[#2e7d32] text-white border-[#2e7d32] shadow-sm"
											: "bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100"
									}`}
								>
									{p.label}
								</button>
							))}
						</div>
					</div>

					{/* Min Freshness Score */}
					<div>
						<div className="flex justify-between items-center mb-2">
							<label className="font-bold text-gray-500 text-xs uppercase tracking-wider">
								Min Freshness Score
							</label>
							<span className="font-black text-[#2e7d32] text-xs">
								{tempMinFreshness > 0
									? `${tempMinFreshness}%+ Fresh`
									: "Any"}
							</span>
						</div>
						<input
							type="range"
							min="0"
							max="98"
							step="2"
							value={tempMinFreshness}
							onChange={(e) =>
								setTempMinFreshness(Number(e.target.value))
							}
							className="w-full accent-[#2e7d32] cursor-pointer"
						/>
						<div className="flex justify-between mt-1 font-semibold text-[10px] text-gray-400">
							<span>All</span>
							<span>90%</span>
							<span>95%</span>
							<span>98%</span>
						</div>
					</div>

					{/* Health Goals Filter */}
					<div>
						<label className="block mb-2.5 font-bold text-gray-500 text-xs uppercase tracking-wider">
							Health & Wellness Goal
						</label>
						<div className="flex flex-wrap gap-2">
							{healthGoals.map((g) => {
								const isSelected = tempHealthGoal === g.id;
								return (
									<button
										key={g.id}
										onClick={() => setTempHealthGoal(g.id)}
										className={`px-3 py-2 rounded-full text-xs font-bold transition-all border ${
											isSelected
												? "bg-[#ff9800] text-white border-[#ff9800] shadow-sm"
												: "bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100"
										}`}
									>
										{g.name}
									</button>
								);
							})}
						</div>
					</div>

					{/* In Stock Only Switch */}
					<div className="flex justify-between items-center pt-2">
						<span className="font-bold text-gray-800 text-sm">
							In Stock Only
						</span>
						<button
							type="button"
							onClick={() => setTempInStockOnly((prev) => !prev)}
							className={`w-12 h-6 rounded-full transition-colors relative p-0.5 ${
								tempInStockOnly ? "bg-[#2e7d32]" : "bg-gray-300"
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
				<div className="flex items-center gap-3 mt-8 pt-4 border-gray-100 border-t">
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
						className="flex-1 bg-[#2e7d32] hover:bg-[#256828] shadow-[#2e7d32]/25 shadow-lg py-3 rounded-xl font-bold text-white text-xs transition-all"
					>
						Apply Filters
					</button>
				</div>
			</div>
		</div>
	);
};
