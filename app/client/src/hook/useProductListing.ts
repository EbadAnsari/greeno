import { SortOption } from "@components/shop/ShopFilterBar";
import { ProductsType } from "@shared/types";
import { ProductStoreState, useProduct } from "@stores/client";
import {
	getCoreRowModel,
	getFilteredRowModel,
	getSortedRowModel,
	useReactTable,
} from "@tanstack/react-table";
import {
	buildColumnFilters,
	getProductListingColumns,
	mapSortOptionToSorting,
	PlpFilterParams,
	plpGlobalFilterFn,
} from "@utils/plp.utils";
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

function normalizeCategory(category: string | null | undefined): string {
	const normalized = category?.toLowerCase().trim().replaceAll(" ", "-");
	return normalized || "all";
}

function isProductCategory(
	category: string,
	products: ProductStoreState["productsByCategory"],
): category is ProductsType.Category["type"] {
	return Object.prototype.hasOwnProperty.call(products, category);
}

export function useProductListing() {
	const { getAllProducts, productsByCategory: products } = useProduct();

	const allProducts = useMemo(
		() => getAllProducts(),
		[getAllProducts, products],
	);

	const [searchParams, setSearchParams] = useSearchParams();
	const [searchQuery, setSearchQuery] = useState("");

	const rawCategory = searchParams.get("category");
	const selectedCategory = useMemo(
		() => normalizeCategory(rawCategory),
		[rawCategory],
	);

	function setSelectedCategory(category: string) {
		const normalizedCategory = normalizeCategory(category);
		if (selectedCategory === normalizedCategory) return;

		const nextParams = new URLSearchParams(searchParams);
		if (normalizedCategory === "all") {
			nextParams.delete("category");
		} else {
			nextParams.set("category", normalizedCategory);
		}
		setSearchParams(nextParams, { replace: true });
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

	const categoryProducts = useMemo(() => {
		if (selectedCategory === "all" || selectedCategory === "boxes") {
			return allProducts;
		}
		if (isProductCategory(selectedCategory, products)) {
			return products[selectedCategory] ?? [];
		}
		return [];
	}, [allProducts, products, selectedCategory]);

	// Map Filters to TanStack ColumnFiltersState
	const columnFilters = useMemo(
		() =>
			buildColumnFilters({
				selectedProductType,
				priceRange,
				minFreshness,
				selectedHealthGoal,
				inStockOnly,
			}),
		[
			selectedProductType,
			priceRange,
			minFreshness,
			selectedHealthGoal,
			inStockOnly,
		],
	);

	// TanStack Table Instance
	const table = useReactTable({
		data: categoryProducts,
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
			allProducts.filter(
				(p) => p.availability.popular || p.availability.recommended,
			),
		[allProducts],
	);
	const freshVegetables = products["vegetables"];
	const freshFruits = products["fruits"];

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
	};
}
