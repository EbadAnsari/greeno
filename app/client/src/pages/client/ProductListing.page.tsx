import { HealthBoxes } from "../../components/HealthBoxes";
import { CategoryScroller } from "../../components/shop/CategoryScroller.component";
import { ProductGrid } from "../../components/shop/ProductGrid";
import { ProductSection } from "../../components/shop/ProductSection";
import { ShopFilterBar } from "../../components/shop/ShopFilterBar";
import { ShopFilterModal } from "../../components/shop/ShopFilterModal";
import { ShopSearch } from "../../components/shop/ShopSearch.component";
import { useProductListing } from "../../hook";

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
		isDefaultView,
		isBoxView,
	} = useProductListing();

	return (
		<div className="bg-[#fcfcfc] pb-12 min-h-screen">
			{/* Header Search Component */}
			<ShopSearch query={searchQuery} onQueryChange={setSearchQuery} />

			{/* Category Horizontal Pill Selector */}
			<CategoryScroller
				selectedCategory={selectedCategory}
				onSelectCategory={handleCategoryChange}
			/>

			{/* Main Content Area */}
			<div className="px-4 sm:px-6">
				{/* Filter Bar (Sort + Filter Modal Trigger) */}
				{!isBoxView && (
					<ShopFilterBar
						totalResults={filteredProducts.length}
						sortBy={sortBy}
						onSortChange={setSortBy}
						inStockOnly={inStockOnly}
						onToggleInStockOnly={() =>
							setInStockOnly((prev) => !prev)
						}
						activeFilterCount={activeFilterCount}
						onOpenFilterModal={() => setIsFilterModalOpen(true)}
					/>
				)}

				{/* Dynamic Display */}
				{isBoxView ? (
					<div className="py-2">
						<HealthBoxes boxes={products} />
					</div>
				) : isDefaultView ? (
					<div className="space-y-8">
						{/* Section 1: Popular Choices */}
						<ProductSection
							title="🔥 Popular & Recommended"
							subtitle="Daily staples loved by Nagpur families"
							products={popularProduce}
						/>

						{/* Section 2: Fresh Farm Vegetables */}
						<ProductSection
							title="🥬 Fresh Farm Vegetables"
							subtitle="Harvested overnight from local farms"
							products={freshVegetables}
						/>

						{/* Section 3: Seasonal & Fresh Fruits */}
						<ProductSection
							title="🍎 Seasonal & Fresh Fruits"
							subtitle="Naturally ripened, sweet & nutrient-dense"
							products={freshFruits}
						/>
					</div>
				) : (
					<ProductGrid
						products={filteredProducts}
						onResetFilters={handleResetFilters}
					/>
				)}
			</div>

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
