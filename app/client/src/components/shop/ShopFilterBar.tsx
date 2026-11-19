import { Button } from "@components/ui/Button";
import { Input } from "@components/ui/Input.ui";

export type SortOption =
	| "recommended"
	| "price-low"
	| "price-high"
	| "freshest"
	| "popular";

interface ShopFilterBarProps {
	sortBy: SortOption;
	inStockOnly: boolean;

	totalResults: number;
	activeFilterCount: number;

	onOpenFilterModal: () => void;
	onSortChange: (sort: SortOption) => void;
}

export function ShopFilterBar({
	sortBy,
	inStockOnly,

	totalResults,
	activeFilterCount,

	onSortChange,
	onOpenFilterModal,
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
				{/* Filter Modal Trigger */}
				<Button
					variant="outline"
					prefix="sliders"
					onClick={() => {
						onOpenFilterModal();
					}}
					className={
						activeFilterCount > 0 ? "bg-[#2e7d32] text-white" : ""
					}
				>
					<span>Filter</span>
					{activeFilterCount > 0 && (
						<span className="flex justify-center items-center bg-white rounded-full w-4 h-4 font-black text-[#2e7d32] text-[10px]">
							{activeFilterCount}
						</span>
					)}
				</Button>

				{/* Sort Select Dropdown */}
				<Input
					type="select"
					value={sortBy}
					onChange={(e) => onSortChange(e.target.value as SortOption)}
					prefix="arrow-up-down"
					// className="font-bold"
					// className="bg-transparent pr-2 border-none outline-none font-bold text-gray-800 text-xs cursor-pointer"
					aria-label="Sort produce list"
					options={[
						"Recommended",
						"Freshest First",
						"Price: Low to High",
						"Price: High to Low",
						"Bestsellers",
					].map((item) => ({
						label: item.toUpperCase(),
						value: item.toUpperCase(),
					}))}
				/>
			</div>
		</div>
	);
}
