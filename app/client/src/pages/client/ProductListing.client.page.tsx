import { useProductListing } from "@/src/hook";
import { SearchBar } from "@components/home/SearchBar";
import { PLPBanner } from "@components/shop/PLPBanner";
import { PLPHeaderBar } from "@components/shop/PLPHeaderBar";
import { ProductComponent } from "@components/shop/product";
import { ShopFilterModal } from "@components/shop/ShopFilterModal";

export default function ProductListingPage() {
	const {
		products,
		filteredProducts,
		popularProduce,
		freshVegetables,
		freshFruits,

		searchQuery,
		setSearchQuery,

		selectedCategory,
		handleCategoryChange,

		sortBy,
		setSortBy,

		inStockOnly,
		setInStockOnly,

		activeFilterCount,
		isFilterModalOpen,
		setIsFilterModalOpen,

		priceRange,
		setPriceRange,

		minFreshness,
		setMinFreshness,

		selectedHealthGoal,
		setSelectedHealthGoal,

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
				onFilterClick={() => setIsFilterModalOpen(true)}
			/>

			{/* Category Horizontal Pill Selector */}
			{/* <CategoryScroller
				selectedCategory={selectedCategory}
				onSelectCategory={handleCategoryChange}
			/> */}

			{/* Main Content Area */}
			{/* Filter Bar (Sort + Filter Modal Trigger) */}
			{/* {!isBoxView && (
				<ShopFilterBar
					totalResults={filteredProducts.length}
					sortBy={sortBy}
					onSortChange={setSortBy}
					inStockOnly={inStockOnly}
					activeFilterCount={activeFilterCount}
					onOpenFilterModal={() => setIsFilterModalOpen(true)}
				/>
			)} */}

			{/* Dynamic Display */}

			<ProductComponent.Grid
				products={filteredProducts}
				onResetFilters={handleResetFilters}
			/>

			{/* Filter Modal */}
			<ShopFilterModal
				isOpen={isFilterModalOpen}
				onClose={() => setIsFilterModalOpen(false)}
				priceRange={priceRange}
				onPriceRangeChange={setPriceRange}
				minFreshness={minFreshness}
				onMinFreshnessChange={setMinFreshness}
				onFreshnessChange={setMinFreshness}
				selectedHealthGoal={selectedHealthGoal}
				onSelectHealthGoal={setSelectedHealthGoal}
				onHealthGoalChange={setSelectedHealthGoal}
				inStockOnly={inStockOnly}
				onToggleInStockOnly={() => setInStockOnly((prev) => !prev)}
				onInStockChange={setInStockOnly}
				onResetFilters={handleResetFilters}
				onReset={handleResetFilters}
				totalResults={filteredProducts.length}
			/>
		</div>
	);
}
