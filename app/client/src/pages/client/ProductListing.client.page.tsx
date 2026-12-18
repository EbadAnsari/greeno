import { useProductListing } from "@/src/hook";
import { SearchBar } from "@components/home/SearchBar";
import { PLPBanner } from "@components/shop/PLPBanner";
import { PLPHeaderBar } from "@components/shop/PLPHeaderBar";
import { ProductComponent } from "@components/shop/product";

export default function ProductListingPage() {
	const {
		filteredProducts,

		searchQuery,
		setSearchQuery,

		selectedCategory,
		handleCategoryChange,

		sortBy,
		setSortBy,

		handleResetFilters,
	} = useProductListing();

	return (
		<div className="bg-[#fcfcfc] min-h-screen">
			{/* Header Search Component */}
			<SearchBar query={searchQuery} onQueryChange={setSearchQuery} />

			<PLPBanner />

			<PLPHeaderBar
				itemCount={filteredProducts.length}
				selectedCategory={selectedCategory}
				onSelectCategory={handleCategoryChange}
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
