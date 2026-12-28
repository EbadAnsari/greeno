import { ProductsType } from "@shared/types";
import { useProduct } from "@stores/client";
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
	SortOption,
	SortOptionType,
} from "@utils/plp.utils";
import { useMemo, useState } from "react";

export function useProductListing(
	selectedCategory: ProductsType.Category["type"],
) {
	const { getAllProducts, productsByCategory: products } = useProduct();

	const allProducts = useMemo(
		() => getAllProducts(),
		[getAllProducts, products],
	);

	const [searchQuery, setSearchQuery] = useState("");

	const [sortBy, setSortBy] = useState<SortOptionType>({
		key: "none",
		label: "Sort",
		icon: "arrow-up-down",
	});
	const [inStockOnly, setInStockOnly] = useState(false);

	function toggleSort() {
		setSortBy(
			(prev) =>
				SortOption[
					(SortOption.findIndex((option) => option.key === prev.key) +
						1) %
						SortOption.length
				],
		);
	}

	// Filters
	const [priceRange, setPriceRange] =
		useState<PlpFilterParams["priceRange"]>("all");

	const activeFilterCount = useMemo(() => {
		let count = 0;
		if (priceRange !== "all") count++;
		if (inStockOnly) count++;
		return count;
	}, [priceRange, inStockOnly]);

	const handleResetFilters = () => {
		setPriceRange("all");
		setInStockOnly(false);
		setSearchQuery("");
	};

	// TanStack Table Column Definitions
	const columns = useMemo(() => getProductListingColumns(), []);

	// Map SortOption to TanStack SortingState
	const sorting = useMemo(() => mapSortOptionToSorting(sortBy.key), [sortBy]);

	const categoryProducts = useMemo(() => {
		if (selectedCategory === "all") return allProducts;
		return products[selectedCategory];
	}, [allProducts, products, selectedCategory]);

	// Map Filters to TanStack ColumnFiltersState
	const columnFilters = useMemo(
		() =>
			buildColumnFilters({
				priceRange,
				inStockOnly,
			}),
		[priceRange, inStockOnly],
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

		// Sorting & Stock
		sortBy,
		toggleSort,
		inStockOnly,
		setInStockOnly,

		// Filters & Modal
		priceRange,
		setPriceRange,
		activeFilterCount,
		handleResetFilters,
	};
}
