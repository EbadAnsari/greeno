import { Button } from "@components/ui/Button";
import { ModalType, useModal } from "@modal";
import { Product, ProductsType } from "@shared/types";
import { PlpFilterParams, SortOptionType } from "@utils/plp.utils";
import { ShopFilterModal } from "./ShopFilterModal";

interface ProductHeaderBarProps {
	title?: string;
	sortBy: SortOptionType;
	selectedCategory: ProductsType.Category["type"];
	filteredProducts: Product[];
	inStockOnly: boolean;
	priceRange: PlpFilterParams["priceRange"];

	setPriceRange(priceRange: PlpFilterParams["priceRange"]): void;
	setInStockOnly(isStock: boolean): void;

	onSortClick?: () => void;
	onResetFilters(): void;
}

export function PLPHeaderBar({
	title = "All Products",
	sortBy,
	inStockOnly,
	priceRange,
	filteredProducts,

	setInStockOnly,
	setPriceRange,
	onSortClick,
	onResetFilters,
}: ProductHeaderBarProps) {
	const { modal } = useModal();
	const itemCount = filteredProducts.length;
	return (
		<section className="flex flex-wrap justify-between items-center gap-2 my-4">
			<div className="">
				<h1 className="font-bold text-[#103d18] text-lg lg:text-2xl">
					{title}
				</h1>
				<span className="text-[#6b7280] text-[14px]">
					({itemCount} {itemCount === 1 ? "item" : "items"})
				</span>
			</div>

			<div className="flex items-center gap-3">
				<Button
					variant={sortBy.key === "none" ? "outline" : "secondary"}
					onClick={onSortClick}
					autoResize
					minResize="sm"
					maxResize="md"
					prefix={sortBy.icon}
				>
					{sortBy.label}
				</Button>
				<Button
					variant="outline"
					autoResize
					minResize="sm"
					maxResize="md"
					onClick={() => {
						modal({
							type: ModalType.Modal,
							name: (
								<ShopFilterModal
									priceRange={priceRange}
									inStockOnly={inStockOnly}
									totalResults={filteredProducts.length}
									onReset={onResetFilters}
									onInStockChange={setInStockOnly}
									onPriceRangeChange={setPriceRange}
									onResetFilters={onResetFilters}
									onToggleInStockOnly={() =>
										setInStockOnly(!inStockOnly)
									}
								/>
							),
						});
					}}
					prefix="sliders-horizontal"
				>
					Filter
				</Button>
			</div>
		</section>
	);
}
