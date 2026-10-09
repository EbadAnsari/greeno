export type SortOption =
	| "recommended"
	| "price-low"
	| "price-high"
	| "freshest"
	| "popular";

interface ShopFilterBarProps {
	sortBy: SortOption;
	onSortChange: (sort: SortOption) => void;
	inStockOnly: boolean;
	onToggleInStockOnly: () => void;
	onOpenFilterModal: () => void;
	activeFilterCount: number;
	totalResults: number;
}

export function ShopFilterBar({
	sortBy,
	onSortChange,
	inStockOnly,
	onToggleInStockOnly,
	onOpenFilterModal,
	activeFilterCount,
	totalResults,
}: ShopFilterBarProps) {
	return (
		<div className="flex flex-wrap justify-between items-center gap-3 bg-white/80 shadow-sm backdrop-blur-md mb-6 p-3 border border-gray-100 rounded-2xl">
			<div className="flex items-center gap-2">
				<span className="font-bold text-gray-500 text-xs uppercase tracking-wide">
					{totalResults} {totalResults === 1 ? "Item" : "Items"}
				</span>

				{inStockOnly && (
					<span className="bg-emerald-50 px-2.5 py-0.5 border border-emerald-200 rounded-full font-bold text-[11px] text-emerald-700">
						In Stock
					</span>
				)}
			</div>

			<div className="flex items-center gap-2">
				{/* In Stock Quick Toggle */}
				<button
					onClick={onToggleInStockOnly}
					className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all card-interaction ${
						inStockOnly
							? "bg-[#2e7d32]/10 text-[#2e7d32] border border-[#2e7d32]/30"
							: "bg-gray-100/80 text-gray-600 hover:bg-gray-200"
					}`}
				>
					<span className="text-[16px] material-symbols-outlined">
						{inStockOnly
							? "check_circle"
							: "radio_button_unchecked"}
					</span>
					<span>In Stock</span>
				</button>

				{/* Filter Modal Trigger */}
				<button
					onClick={onOpenFilterModal}
					className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all card-interaction ${
						activeFilterCount > 0
							? "bg-[#2e7d32] text-white"
							: "bg-gray-100/80 text-gray-600 hover:bg-gray-200"
					}`}
				>
					<span className="text-[16px] material-symbols-outlined">
						tune
					</span>
					<span>Filter</span>
					{activeFilterCount > 0 && (
						<span className="flex justify-center items-center bg-white rounded-full w-4 h-4 font-black text-[#2e7d32] text-[10px]">
							{activeFilterCount}
						</span>
					)}
				</button>

				{/* Sort Select Dropdown */}
				<div className="relative flex items-center bg-gray-100/80 px-3 py-1.5 rounded-full font-bold text-gray-700 text-xs">
					<span className="mr-1 text-[16px] text-gray-500 material-symbols-outlined">
						swap_vert
					</span>
					<select
						value={sortBy}
						onChange={(e) =>
							onSortChange(e.target.value as SortOption)
						}
						className="bg-transparent pr-2 border-none outline-none font-bold text-gray-800 text-xs cursor-pointer"
						aria-label="Sort produce list"
					>
						<option value="recommended">Recommended</option>
						<option value="freshest">Freshest First</option>
						<option value="price-low">Price: Low to High</option>
						<option value="price-high">Price: High to Low</option>
						<option value="popular">Bestsellers</option>
					</select>
				</div>
			</div>
		</div>
	);
}
