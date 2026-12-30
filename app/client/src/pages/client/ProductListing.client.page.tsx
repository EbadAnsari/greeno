import { useProductListing } from "@/src/hook";
import { PLPBanner } from "@components/shop/PLPBanner";
import { PLPHeaderBar } from "@components/shop/PLPHeaderBar";
import { ProductComponent } from "@components/shop/product";
import { ProductsType } from "@shared/types";
import { useParams } from "react-router-dom";

export default function ProductListingPage() {
	const { category } = useParams<{
		category: ProductsType.Category["type"];
	}>();
	const selectedCategory = category!;

	const {
		filteredProducts,

		sortBy,
		toggleSort,

		handleResetFilters,

		priceRange,
		inStockOnly,

		setPriceRange,
		setInStockOnly,
	} = useProductListing(selectedCategory);

	return (
		<>
			<PLPBanner activeCategory={selectedCategory} />
			<PLPHeaderBar
				sortBy={sortBy}
				selectedCategory={selectedCategory}
				priceRange={priceRange}
				inStockOnly={inStockOnly}
				filteredProducts={filteredProducts}
				setPriceRange={setPriceRange}
				setInStockOnly={setInStockOnly}
				onResetFilters={handleResetFilters}
				onSortClick={toggleSort}
			/>

			<ProductComponent.Grid
				variant="compact"
				category={selectedCategory}
				products={filteredProducts}
				onResetFilters={handleResetFilters}
			/>
		</>
	);
}
