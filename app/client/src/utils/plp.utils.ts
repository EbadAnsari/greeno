import { Product } from "@shared/types";
import {
	ColumnDef,
	ColumnFiltersState,
	createColumnHelper,
	FilterFn,
	Row,
	SortingFn,
	SortingState,
} from "@tanstack/react-table";
import { SortOption } from "../components/shop/ShopFilterBar";

const columnHelper = createColumnHelper<Product>();

/**
 * Deterministic multi-factor recommendation score calculation
 */
export function getRecommendationScore(p: Product): number {
	let score = 0;
	if (p.availability?.inStock) score += 1000;
	if (p.availability?.recommended) score += 500;
	if (p.availability?.popular) score += 250;
	if (typeof p.freshness?.score === "number") score += p.freshness.score;
	if (typeof p.reviews?.rating === "number") score += p.reviews.rating * 10;
	if (typeof p.reviews?.count === "number")
		score += Math.min(p.reviews.count, 200) * 0.1;
	return score;
}

/**
 * TanStack Table Filter Functions
 */
export const categoryFilterFn: FilterFn<Product> = (
	row: Row<Product>,
	_columnId: string,
	filterVal: any,
) => {
	if (!filterVal || filterVal === "all" || filterVal === "boxes") return true;
	const catLower = String(filterVal).toLowerCase().trim();
	const prod = row.original;
	const prodCatLower = (prod.category?.name || "").toLowerCase().trim();
	const prodTypeLower = (prod.category?.type || "").toLowerCase().trim();
	return catLower === prodCatLower || catLower === prodTypeLower;
};

export const productTypeFilterFn: FilterFn<Product> = (
	row: Row<Product>,
	_columnId: string,
	filterVal: any,
) =>
	!filterVal || filterVal === "all"
		? true
		: (row.original.category?.type || "").toLowerCase() ===
			String(filterVal).toLowerCase();

export const priceFilterFn: FilterFn<Product> = (
	row: Row<Product>,
	_columnId: string,
	filterVal: any,
) => {
	if (!filterVal || filterVal === "all") return true;
	const price = row.original.pricing?.price ?? 0;
	if (filterVal === "under100") return price < 100;
	if (filterVal === "100to250") return price >= 100 && price <= 250;
	if (filterVal === "above250") return price > 250;
	return true;
};

export const freshnessFilterFn: FilterFn<Product> = (
	row: Row<Product>,
	_columnId: string,
	filterVal: any,
) =>
	!filterVal || Number(filterVal) <= 0
		? true
		: (row.original.freshness?.score || 0) >= Number(filterVal);

export const inStockFilterFn: FilterFn<Product> = (
	row: Row<Product>,
	_columnId: string,
	filterVal: any,
) => (!filterVal ? true : Boolean(row.original.availability?.inStock));

export const healthGoalFilterFn: FilterFn<Product> = (
	row: Row<Product>,
	_columnId: string,
	filterVal: any,
) => {
	if (!filterVal || filterVal === "all") return true;
	const goalLower = String(filterVal).toLowerCase().trim();
	const prod = row.original;
	const hasTagMatch = prod.category?.healthTags?.some((t) => {
		const tLower = t.toLowerCase().trim();
		return tLower.includes(goalLower) || goalLower.includes(tLower);
	});
	const nameDescLower =
		`${prod.name} ${prod.description} ${prod.category?.name}`.toLowerCase();
	return Boolean(hasTagMatch || nameDescLower.includes(goalLower));
};

export const plpGlobalFilterFn: FilterFn<Product> = (
	row: Row<Product>,
	_columnId: string,
	filterValue: any,
) => {
	if (!filterValue || typeof filterValue !== "string" || !filterValue.trim())
		return true;
	const q = filterValue.toLowerCase().trim();
	const product = row.original;
	const matchesName = (product.name || "").toLowerCase().includes(q);
	const matchesDesc = (product.description || "").toLowerCase().includes(q);
	const matchesCat = (product.category?.name || "").toLowerCase().includes(q);
	const matchesTag = product.category?.healthTags?.some((t) =>
		t.toLowerCase().includes(q),
	);
	return Boolean(matchesName || matchesDesc || matchesCat || matchesTag);
};

/**
 * TanStack Table Sorting Functions
 */
export const priceSortingFn: SortingFn<Product> = (
	rowA: Row<Product>,
	rowB: Row<Product>,
) => (rowA.original.pricing?.price ?? 0) - (rowB.original.pricing?.price ?? 0);

export const freshnessSortingFn: SortingFn<Product> = (
	rowA: Row<Product>,
	rowB: Row<Product>,
) =>
	(rowA.original.freshness?.score ?? 0) -
	(rowB.original.freshness?.score ?? 0);

export const recommendedSortingFn: SortingFn<Product> = (
	rowA: Row<Product>,
	rowB: Row<Product>,
) => {
	const scoreDiff =
		getRecommendationScore(rowA.original) -
		getRecommendationScore(rowB.original);
	if (scoreDiff !== 0) return scoreDiff;
	return (rowA.original.name || rowA.original.pid).localeCompare(
		rowB.original.name || rowB.original.pid,
	);
};

export const popularitySortingFn: SortingFn<Product> = (
	rowA: Row<Product>,
	rowB: Row<Product>,
) => {
	const a = rowA.original;
	const b = rowB.original;
	const popDiff =
		(a.availability?.popular ? 1 : 0) - (b.availability?.popular ? 1 : 0);
	if (popDiff !== 0) return popDiff;
	return (a.reviews?.rating || 0) - (b.reviews?.rating || 0);
};

/**
 * Creates ColumnDef array for TanStack Table
 */
export function getProductListingColumns(): ColumnDef<Product, any>[] {
	return [
		columnHelper.accessor("name", {
			id: "name",
			header: "Product",
		}),
		columnHelper.accessor((row) => row.category?.name ?? "", {
			id: "category",
			header: "Category",
			filterFn: categoryFilterFn,
		}),
		columnHelper.accessor((row) => row.category?.type ?? "", {
			id: "productType",
			header: "Product Type",
			filterFn: productTypeFilterFn,
		}),
		columnHelper.accessor((row) => row.pricing?.price ?? 0, {
			id: "price",
			header: "Price",
			sortingFn: priceSortingFn,
			filterFn: priceFilterFn,
		}),
		columnHelper.accessor((row) => row.freshness?.score ?? 0, {
			id: "freshness",
			header: "Freshness",
			sortingFn: freshnessSortingFn,
			filterFn: freshnessFilterFn,
		}),
		columnHelper.accessor((row) => row.availability?.inStock ?? false, {
			id: "inStock",
			header: "In Stock",
			filterFn: inStockFilterFn,
		}),
		columnHelper.accessor((row) => row.category?.healthTags ?? [], {
			id: "healthGoal",
			header: "Health Goal",
			filterFn: healthGoalFilterFn,
		}),
		columnHelper.accessor((row) => getRecommendationScore(row), {
			id: "recommended",
			header: "Recommended Score",
			sortingFn: recommendedSortingFn,
		}),
		columnHelper.accessor(
			(row) => ({
				popular: Boolean(row.availability?.popular),
				rating: row.reviews?.rating || 0,
			}),
			{
				id: "popularity",
				header: "Popularity",
				sortingFn: popularitySortingFn,
			},
		),
	];
}

/**
 * Maps SortOption into TanStack SortingState
 */
export function mapSortOptionToSorting(sortBy: SortOption): SortingState {
	switch (sortBy) {
		case "price-low":
			return [{ id: "price", desc: false }];
		case "price-high":
			return [{ id: "price", desc: true }];
		case "freshest":
			return [{ id: "freshness", desc: true }];
		case "popular":
			return [{ id: "popularity", desc: true }];
		case "recommended":
		default:
			return [{ id: "recommended", desc: true }];
	}
}

export interface PlpFilterParams {
	selectedCategory: string;
	selectedProductType: "vegetable" | "fruit" | "all";
	priceRange: "all" | "under100" | "100to250" | "above250";
	minFreshness: number;
	selectedHealthGoal: string;
	inStockOnly: boolean;
}

/**
 * Builds TanStack ColumnFiltersState from UI filter states
 */
export function buildColumnFilters(
	params: PlpFilterParams,
): ColumnFiltersState {
	const filters: ColumnFiltersState = [];

	if (params.selectedCategory !== "all")
		filters.push({ id: "category", value: params.selectedCategory });
	if (params.selectedProductType !== "all")
		filters.push({ id: "productType", value: params.selectedProductType });
	if (params.priceRange !== "all")
		filters.push({ id: "price", value: params.priceRange });
	if (params.minFreshness > 0)
		filters.push({ id: "freshness", value: params.minFreshness });
	if (params.selectedHealthGoal !== "all")
		filters.push({ id: "healthGoal", value: params.selectedHealthGoal });
	if (params.inStockOnly) filters.push({ id: "inStock", value: true });

	return filters;
}
