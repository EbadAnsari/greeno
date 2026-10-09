import { Product } from "@shared/types";
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { HealthBoxes } from "../components/HealthBoxes";
import { CategoryScroller } from "../components/shop/CategoryScroller";
import { ProductGrid } from "../components/shop/ProductGrid";
import { ProductSection } from "../components/shop/ProductSection";
import { ShopFilterBar, SortOption } from "../components/shop/ShopFilterBar";
import { ShopFilterModal } from "../components/shop/ShopFilterModal";
import { ShopSearch } from "../components/shop/ShopSearch";
import { useProduct } from "../stores";

export function ProductListingPage() {
	const { products } = useProduct();

	const [searchParams, setSearchParams] = useSearchParams();
	const [searchQuery, setSearchQuery] = useState("");

	const selectedCategory = searchParams.get("category") ?? "all";

	function setSelectedCategory(category: string) {
		const currentCategory = searchParams.get("category");
		if (currentCategory === category) return;
		setSearchParams(
			{ category },
			{ replace: ["all", null].includes(searchParams.get("category")) },
		);
	}

	const [selectedProductType, setSelectedProductType] = useState<
		"vegetable" | "fruit" | "all"
	>("all");
	const [sortBy, setSortBy] = useState<SortOption>("recommended");
	const [inStockOnly, setInStockOnly] = useState(false);
	const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);

	// Filters
	const [priceRange, setPriceRange] = useState<
		"all" | "under100" | "100to250" | "above250"
	>("all");
	const [minFreshness, setMinFreshness] = useState(0);
	const [selectedHealthGoal, setSelectedHealthGoal] = useState("all");

	const activeFilterCount = useMemo(() => {
		let count = 0;
		if (priceRange !== "all") count++;
		if (minFreshness > 0) count++;
		if (selectedHealthGoal !== "all") count++;
		if (inStockOnly) count++;
		if (selectedProductType !== "all") count++;
		return count;
	}, [
		priceRange,
		minFreshness,
		selectedHealthGoal,
		inStockOnly,
		selectedProductType,
	]);

	const handleResetFilters = () => {
		setPriceRange("all");
		setMinFreshness(0);
		setSelectedHealthGoal("all");
		setInStockOnly(false);
		setSelectedCategory("all");
		setSelectedProductType("all");
		setSearchQuery("");
	};

	const handleCategoryChange = (cat: string) => {
		setSelectedCategory(cat);
		setSelectedProductType("all");
	};

	// Helper: Deterministic Multi-Factor Recommendation Score (using existing fields only)
	const getRecommendationScore = (p: Product): number => {
		let score = 0;
		if (p.availability.inStock) score += 1000;
		if (p.availability.recommended) score += 500;
		if (p.availability.popular) score += 250;
		if (typeof p.freshness.score === "number") score += p.freshness.score;
		if (typeof p.reviews?.rating === "number")
			score += p.reviews.rating * 10;
		if (typeof p.reviews?.count === "number")
			score += Math.min(p.reviews.count, 200) * 0.1;
		return score;
	};

	// Filtered & Sorted Product List Pipeline
	const filteredProducts = useMemo(() => {
		// Stage 1: Filter pipeline
		const list = products.filter((product) => {
			// 1. Query match
			if (searchQuery.trim()) {
				const q = searchQuery.toLowerCase().trim();
				const matchesName = (product.name || "")
					.toLowerCase()
					.includes(q);
				const matchesDesc = (product.description || "")
					.toLowerCase()
					.includes(q);
				const matchesCat = (product.category.name || "")
					.toLowerCase()
					.includes(q);
				const matchesTag = product.category.healthTags?.some((t) =>
					t.toLowerCase().includes(q),
				);
				if (
					!matchesName &&
					!matchesDesc &&
					!matchesCat &&
					!matchesTag
				) {
					return false;
				}
			}

			// 2. Category match
			if (selectedCategory !== "all" && selectedCategory !== "boxes") {
				const catLower = selectedCategory.toLowerCase().trim();
				const prodCatLower = (product.category.name || "")
					.toLowerCase()
					.trim();
				const prodTypeLower = (product.category.type || "")
					.toLowerCase()
					.trim();

				if (catLower !== prodCatLower && catLower !== prodTypeLower) {
					return false;
				}
			}

			// 3. Product Type match (Fresh Vegetables vs Fresh Fruits)
			if (selectedProductType !== "all") {
				if (
					(product.category.type || "").toLowerCase() !==
					selectedProductType.toLowerCase()
				) {
					return false;
				}
			}

			// 4. Price match
			if (priceRange === "under100" && product.pricing.price >= 100)
				return false;
			if (
				priceRange === "100to250" &&
				(product.pricing.price < 100 || product.pricing.price > 250)
			) {
				return false;
			}
			if (priceRange === "above250" && product.pricing.price <= 250)
				return false;

			// 5. Freshness match
			if (
				minFreshness > 0 &&
				(product.freshness.score || 0) < minFreshness
			) {
				return false;
			}

			// 6. Health Goal match
			if (selectedHealthGoal !== "all") {
				const goalLower = selectedHealthGoal.toLowerCase().trim();
				const hasTagMatch = product.category.healthTags?.some((t) => {
					const tLower = t.toLowerCase().trim();
					return (
						tLower.includes(goalLower) || goalLower.includes(tLower)
					);
				});

				const nameDescLower =
					`${product.name} ${product.description} ${product.category}`.toLowerCase();
				const textMatch = nameDescLower.includes(goalLower);

				if (!hasTagMatch && !textMatch) {
					return false;
				}
			}

			// 7. Stock match
			if (inStockOnly && !product.availability.inStock) {
				return false;
			}

			return true;
		});

		// Stage 2: Sort pipeline
		const sorted = [...list].sort((a, b) => {
			if (sortBy === "price-low") {
				const diff = a.pricing.price - b.pricing.price;
				if (diff !== 0) return diff;
			} else if (sortBy === "price-high") {
				const diff = b.pricing.price - a.pricing.price;
				if (diff !== 0) return diff;
			} else if (sortBy === "freshest") {
				const diff =
					(b.freshness.score || 0) - (a.freshness.score || 0);
				if (diff !== 0) return diff;
			} else if (sortBy === "popular") {
				const popDiff =
					(b.availability.popular ? 1 : 0) -
					(a.availability.popular ? 1 : 0);
				if (popDiff !== 0) return popDiff;
				const ratingDiff =
					(b.reviews?.rating || 0) - (a.reviews?.rating || 0);
				if (ratingDiff !== 0) return ratingDiff;
			}

			// Default "recommended" or tie-breaking recommendation sort
			const scoreDiff =
				getRecommendationScore(b) - getRecommendationScore(a);
			if (scoreDiff !== 0) return scoreDiff;
			return (a.name || a.pid).localeCompare(b.name || b.pid);
		});

		return sorted;
	}, [
		products,
		searchQuery,
		selectedCategory,
		selectedProductType,
		priceRange,
		minFreshness,
		selectedHealthGoal,
		inStockOnly,
		sortBy,
	]);

	// Sectioned produce for default view
	const popularProduce = useMemo(
		() =>
			products.filter(
				(p) => p.availability.popular || p.availability.recommended,
			),
		[products],
	);
	const freshVegetables = useMemo(
		() => products.filter((p) => p.category.type === "vegetable"),
		[products],
	);
	const freshFruits = useMemo(
		() => products.filter((p) => p.category.type === "fruit"),
		[products],
	);

	const isDefaultView =
		selectedCategory === "all" &&
		selectedProductType === "all" &&
		!searchQuery &&
		activeFilterCount === 0;

	const isBoxView = selectedCategory === "boxes";

	return (
		<div className="bg-[#fcfcfc] pb-12 min-h-screen">
			{/* Header Search Component */}
			<ShopSearch
				query={searchQuery}
				onQueryChange={setSearchQuery}
				onOpenAiSearch={() => {}}
			/>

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
