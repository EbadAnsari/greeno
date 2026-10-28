import {
	getCoreRowModel,
	getFilteredRowModel,
	getSortedRowModel,
	useReactTable,
} from "@tanstack/react-table";
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { SortOption } from "../components/shop/ShopFilterBar";
import { useProduct } from "../stores/index.store";
import {
	buildColumnFilters,
	getProductListingColumns,
	mapSortOptionToSorting,
	PlpFilterParams,
	plpGlobalFilterFn,
} from "../utils/plp.utils";

export function useProductListing() {
	const { products } = useProduct();

	const [searchParams, setSearchParams] = useSearchParams();
	const [searchQuery, setSearchQuery] = useState("");

	const selectedCategory = searchParams.get("category") ?? "all";

	function setSelectedCategory(category: string) {
		const currentCategory = searchParams.get("category");
		if (currentCategory === category) return;
		setSearchParams({ category }, { replace: true });
	}

	const [selectedProductType, setSelectedProductType] =
		useState<PlpFilterParams["selectedProductType"]>("all");
	const [sortBy, setSortBy] = useState<SortOption>("recommended");
	const [inStockOnly, setInStockOnly] = useState(false);
	const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);

	// Filters
	const [priceRange, setPriceRange] =
		useState<PlpFilterParams["priceRange"]>("all");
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

	// TanStack Table Column Definitions
	const columns = useMemo(() => getProductListingColumns(), []);

	// Map SortOption to TanStack SortingState
	const sorting = useMemo(() => mapSortOptionToSorting(sortBy), [sortBy]);

	// Map Filters to TanStack ColumnFiltersState
	const columnFilters = useMemo(
		() =>
			buildColumnFilters({
				selectedCategory,
				selectedProductType,
				priceRange,
				minFreshness,
				selectedHealthGoal,
				inStockOnly,
			}),
		[
			selectedCategory,
			selectedProductType,
			priceRange,
			minFreshness,
			selectedHealthGoal,
			inStockOnly,
		],
	);

	// TanStack Table Instance
	const table = useReactTable({
		data: products,
		columns,
		state: {
			sorting,
			columnFilters,
			globalFilter: searchQuery,
		},
		globalFilterFn: plpGlobalFilterFn,
		getCoreRowModel: getCoreRowModel(),
		getFilteredRowModel: getFilteredRowModel(),
		getSortedRowModel: getSortedRowModel(),
	});

	// Get sorted and filtered products from TanStack Table Row Model
	const filteredProducts = useMemo(() => {
		return table.getRowModel().rows.map((row) => row.original);
	}, [table.getRowModel().rows]);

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

	return {
		products,
		filteredProducts,
		popularProduce,
		freshVegetables,
		freshFruits,
		table,

		// Search
		searchQuery,
		setSearchQuery,

		// Categories & Types
		selectedCategory,
		handleCategoryChange,
		selectedProductType,
		setSelectedProductType,

		// Sorting & Stock
		sortBy,
		setSortBy,
		inStockOnly,
		setInStockOnly,

		// Filters & Modal
		priceRange,
		setPriceRange,
		minFreshness,
		setMinFreshness,
		selectedHealthGoal,
		setSelectedHealthGoal,
		activeFilterCount,
		handleResetFilters,
		isFilterModalOpen,
		setIsFilterModalOpen,

		// Layout view states
		isDefaultView,
		isBoxView,
	};
}
