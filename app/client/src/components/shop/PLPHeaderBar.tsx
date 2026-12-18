import { useProductListing } from "@/src/hook";
import { ModalType, useModal } from "@modal";
import { ArrowUpDown, SlidersHorizontal } from "lucide-react";
import { Categories } from "./Categories";
import { ShopFilterModal } from "./ShopFilterModal";

interface ProductHeaderBarProps {
	title?: string;
	itemCount: number;
	selectedCategory: string;

	onSelectCategory: (category: string) => void;
	onSortClick?: () => void;
}

export function PLPHeaderBar({
	title = "All Products",
	itemCount,
	selectedCategory,
	onSelectCategory,
	onSortClick,
}: ProductHeaderBarProps) {
	const {
		priceRange,
		inStockOnly,
		filteredProducts,

		setPriceRange,
		setInStockOnly,
		handleResetFilters,
	} = useProductListing();

	const { modal } = useModal();
	return (
		<section className="my-2">
			<div className="flex flex-wrap justify-between items-center gap-2 my-2">
				<div className="flex flex-wrap items-baseline gap-2">
					<h1 className="m-0 font-[Georgia,serif] font-bold text-[#103d18] text-[25px]">
						{title}
					</h1>
					<span className="text-[#6b7280] text-[14px]">
						({itemCount} {itemCount === 1 ? "item" : "items"})
					</span>
				</div>

				<div className="flex items-center gap-3">
					<button
						type="button"
						onClick={onSortClick}
						className="flex items-center gap-1 bg-transparent hover:opacity-75 p-1 border-0 font-bold text-[#101510] text-[14px] cursor-pointer"
					>
						<ArrowUpDown className="w-4 h-4" />
						<span>Sort</span>
					</button>
					<button
						type="button"
						onClick={() => {
							modal({
								type: ModalType.Modal,
								name: (
									<ShopFilterModal
										priceRange={priceRange}
										inStockOnly={inStockOnly}
										totalResults={filteredProducts.length}
										onReset={handleResetFilters}
										onInStockChange={setInStockOnly}
										onPriceRangeChange={setPriceRange}
										onResetFilters={handleResetFilters}
										onToggleInStockOnly={() =>
											setInStockOnly((prev) => !prev)
										}
									/>
								),
							});
						}}
						className="flex items-center gap-1 bg-transparent hover:opacity-75 p-1 border-0 font-bold text-[#101510] text-[14px] cursor-pointer"
					>
						<SlidersHorizontal className="w-4 h-4" />
						<span>Filter</span>
					</button>
				</div>
			</div>

			<Categories
				selectedCategory={selectedCategory}
				onSelectCategory={onSelectCategory}
			/>
		</section>
	);
}
