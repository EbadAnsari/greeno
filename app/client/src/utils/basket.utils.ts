import { Category } from "@/src/types";
import { CATEGORIES_LIST } from "@components/home/CategoryBanner";
import { PriceRangeOption } from "@components/shop/ShopFilterModal";
import { ReviewBasketEntry } from "@modal";
import { Product } from "@shared/types";
import { getRecommendationScore } from "@utils/plp.utils";

export type BasketMode = "smart" | "custom";
export type BasketSort = "default" | "price-low" | "price-high" | "freshest";

export interface SavedBasketState {
	basketType: (typeof CATEGORIES_LIST)[number]["category"];
	budget: number | null;
	basket: Record<string, number>;
}

export interface BasketFilterCriteria {
	filterCategory: string;
	selectedOnly: boolean;
	basket: Record<string, number>;
	inStockOnly: boolean;
	priceRange: PriceRangeOption;
	minFreshness: number;
	selectedHealthGoal: string;
	searchQuery: string;
	sortBy: BasketSort;
}

export const BASKET_STORAGE_KEY = "greeno-basket-builder-v1";
export const BASKET_BUDGET_PRESETS = [100, 200, 300, 500, 1000] as const;

const VALID_BASKET_CATEGORIES = new Set(CATEGORIES_LIST.map((c) => c.category));

/**
 * Checks whether a product matches the selected basket category chip.
 */
export function matchesCategoryFilter(
	product: Product,
	filter: string,
): boolean {
	const normalized = filter.toLowerCase().trim();
	if (!normalized || normalized === "all") return true;

	const type = product.category.type.toLowerCase();
	const name = product.category.label.toLowerCase();

	switch (normalized) {
		case "fruits":
		case "fruit":
			return type === "fruit" || name.includes("fruit");
		case "vegetables":
		case "vegetable":
			return type === "vegetable" || name.includes("vegetable");
		case "cut veg":
		case "cut-veg":
		case "ready":
			return (
				type === "ready" ||
				name.includes("cut") ||
				name.includes("ready")
			);
		case "flowers":
		case "flower":
		case "bouquets":
			return (
				type === "bouquet" ||
				name.includes("flower") ||
				name.includes("bouquet")
			);
		default:
			return true;
	}
}

/**
 * Checks whether a product price falls inside the active filter range.
 */
export function matchesPriceRange(
	price: number,
	range: PriceRangeOption,
): boolean {
	if (range === "under100") return price < 100;
	if (range === "100to250") return price >= 100 && price <= 250;
	if (range === "above250") return price > 250;
	return true;
}

/**
 * Generates a suggested basket of in-stock products within the target budget.
 */
export function buildSmartBasket(
	products: Product[],
	basketCategoryType: (typeof CATEGORIES_LIST)[number]["category"],
	budget: number | null,
	variantSeed = 0,
): Record<string, number> {
	const eligible = products
		.filter(
			(p) =>
				p.availability?.inStock &&
				!p.availability?.isDeactivated &&
				matchesCategoryFilter(p, basketCategoryType),
		)
		.sort((a, b) => getRecommendationScore(b) - getRecommendationScore(a));

	if (eligible.length === 0) return {};

	const ordered =
		variantSeed > 0
			? [
					...eligible.slice(variantSeed % eligible.length),
					...eligible.slice(0, variantSeed % eligible.length),
				]
			: eligible;

	const cap = budget ?? 300;
	const picked: Record<string, number> = {};
	let remaining = cap;

	// If Mixed/All, prioritize diversity across product types first
	if (basketCategoryType === "all") {
		const seenTypes = new Set<string>();
		for (const item of ordered) {
			const itemType = item.category?.type || "other";
			if (seenTypes.has(itemType)) continue;
			if (item.pricing.price <= remaining) {
				picked[item.pid] = 1;
				remaining -= item.pricing.price;
				seenTypes.add(itemType);
				if (Object.keys(picked).length >= 5) break;
			}
		}
	}

	for (const item of ordered) {
		if (picked[item.pid]) continue;
		if (item.pricing.price <= remaining) {
			picked[item.pid] = 1;
			remaining -= item.pricing.price;
			if (Object.keys(picked).length >= 5) break;
		}
	}

	// Fallback to the cheapest eligible item if budget is smaller than every item
	if (Object.keys(picked).length === 0) {
		const cheapest = [...eligible].sort(
			(a, b) => a.pricing.price - b.pricing.price,
		)[0];
		if (cheapest) picked[cheapest.pid] = 1;
	}

	return picked;
}

/**
 * Filters and sorts products for the basket builder catalogue.
 */
export function filterAndSortBasketProducts(
	products: Product[],
	{
		filterCategory,
		selectedOnly,
		basket,
		inStockOnly,
		priceRange,
		minFreshness,
		selectedHealthGoal,
		searchQuery,
		sortBy,
	}: BasketFilterCriteria,
): Product[] {
	const q = searchQuery.trim().toLowerCase();

	const filtered = products.filter((p) => {
		if (p.availability?.isDeactivated) return false;
		if (!matchesCategoryFilter(p, filterCategory)) return false;
		if (selectedOnly && (basket[p.pid] ?? 0) <= 0) return false;
		if (inStockOnly && !p.availability?.inStock) return false;
		if (!matchesPriceRange(p.pricing.price, priceRange)) return false;
		if (minFreshness > 0 && (p.freshness?.score ?? 0) < minFreshness)
			return false;
		if (selectedHealthGoal !== "all") {
			const goalLower = selectedHealthGoal.toLowerCase();
			const hasTag = p.category?.healthTags?.some((t) =>
				t.toLowerCase().includes(goalLower),
			);
			const textMatch = `${p.name} ${p.description}`
				.toLowerCase()
				.includes(goalLower);
			if (!hasTag && !textMatch) return false;
		}
		if (q) {
			const matchesText =
				p.name.toLowerCase().includes(q) ||
				p.description.toLowerCase().includes(q) ||
				p.category.label.toLowerCase().includes(q);
			if (!matchesText) return false;
		}
		return true;
	});

	if (sortBy === "price-low") {
		return [...filtered].sort((a, b) => a.pricing.price - b.pricing.price);
	}
	if (sortBy === "price-high") {
		return [...filtered].sort((a, b) => b.pricing.price - a.pricing.price);
	}
	if (sortBy === "freshest") {
		return [...filtered].sort(
			(a, b) => (b.freshness?.score ?? 0) - (a.freshness?.score ?? 0),
		);
	}
	return filtered;
}

/**
 * Resolves basket product IDs against live product objects.
 */
export function getSelectedBasketEntries(
	products: Product[],
	basket: Record<string, number>,
): ReviewBasketEntry[] {
	return products
		.filter((p) => (basket[p.pid] ?? 0) > 0)
		.map((product) => ({
			product,
			quantity: basket[product.pid],
		}));
}

/**
 * Computes summary totals and budget progress for the current basket.
 */
export function getBasketMetrics(
	entries: ReviewBasketEntry[],
	budget: number | null,
) {
	const distinctProducts = entries.length;
	const totalPacks = entries.reduce((sum, item) => sum + item.quantity, 0);
	const totalAmount = entries.reduce(
		(sum, item) => sum + item.product.pricing.price * item.quantity,
		0,
	);
	const progressPercent =
		budget && budget > 0 ? Math.min(100, (totalAmount / budget) * 100) : 0;
	const isOverBudget = budget !== null && totalAmount > budget;
	const isCustomBudget =
		budget !== null &&
		!BASKET_BUDGET_PRESETS.includes(
			budget as (typeof BASKET_BUDGET_PRESETS)[number],
		);

	return {
		distinctProducts,
		totalPacks,
		totalAmount,
		progressPercent,
		isOverBudget,
		isCustomBudget,
	};
}

/**
 * Updates item quantity in an immutable basket quantity map.
 */
export function updateBasketQuantity(
	prev: Record<string, number>,
	pid: string,
	delta: number,
): Record<string, number> {
	const nextQty = Math.max(0, (prev[pid] ?? 0) + delta);
	if (nextQty === 0) {
		const { [pid]: _, ...rest } = prev;
		return rest;
	}
	return { ...prev, [pid]: nextQty };
}

/**
 * Removes a product from an immutable basket quantity map.
 */
export function removeBasketItem(
	prev: Record<string, number>,
	pid: string,
): Record<string, number> {
	const { [pid]: _, ...rest } = prev;
	return rest;
}

/**
 * Loads saved basket builder state from localStorage with safe defaults.
 */
export function loadSavedBasketState(): SavedBasketState {
	try {
		const saved = JSON.parse(
			localStorage.getItem(BASKET_STORAGE_KEY) || "{}",
		);
		const basketType: Category["category"] = VALID_BASKET_CATEGORIES.has(
			saved.basketType,
		)
			? saved.basketType
			: "all";
		const budget: number | null =
			saved.budget === null ||
			(typeof saved.budget === "number" && saved.budget > 0)
				? saved.budget
				: 300;
		const basket: Record<string, number> =
			saved.basket && typeof saved.basket === "object"
				? saved.basket
				: {};
		return { basketType, budget, basket };
	} catch {
		return { basketType: "all", budget: 300, basket: {} };
	}
}

/**
 * Persists basket builder state to localStorage.
 */
export function saveBasketState(state: SavedBasketState): void {
	try {
		localStorage.setItem(BASKET_STORAGE_KEY, JSON.stringify(state));
	} catch {
		// Ignore storage quota / privacy mode failures
	}
}
