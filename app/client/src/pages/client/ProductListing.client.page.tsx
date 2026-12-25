import { useProductListing } from "@/src/hook";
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
		setSortBy,

		handleResetFilters,
	} = useProductListing(selectedCategory);

	return (
		<div className="min-h-screen">
			{/* <PLPBanner activeCategory={selectedCategory} /> */}

			<PLPHeaderBar
				itemCount={filteredProducts.length}
				selectedCategory={selectedCategory}
				onSortClick={() =>
					setSortBy(
						sortBy === "price-low" ? "price-high" : "price-low",
					)
				}
			/>

			<ProductComponent.Grid
				products={filteredProducts}
				onResetFilters={handleResetFilters}
			/>
		</div>
	);
}
