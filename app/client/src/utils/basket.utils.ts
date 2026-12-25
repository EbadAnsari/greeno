import { CATEGORIES_LIST } from "@components/shop/product/CategoryListing";
import { BasketEntry } from "@modal";
import { Product, ProductsType } from "@shared/types";

export type BasketSort = "default" | "price-low" | "price-high" | "freshest";

export type BasketItemsMap = Record<string, BasketEntry>;

export interface Basket {
	basketType: (typeof CATEGORIES_LIST)[number]["type"];
	budget: number | null;
	basket: BasketItemsMap;
}

export const BASKET_STORAGE_KEY = "greeno-basket-builder-v1";
export const BASKET_BUDGET_PRESETS = [100, 200, 300, 500, 1000] as const;

const VALID_BASKET_CATEGORIES = new Set(CATEGORIES_LIST.map((c) => c.type));

/**
 * Resolves selected basket entries from the basket state map.
 */
export function getSelectedBasketEntries(
	basket: BasketItemsMap,
): BasketEntry[] {
	return Object.values(basket).filter(
		(entry) => entry && entry.product && entry.quantity > 0,
	);
}

/**
 * Computes summary totals and budget progress for the current basket.
 */
export function getBasketMetrics(
	entries: BasketEntry[],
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
	prev: BasketItemsMap,
	product: Product,
	delta: number,
): BasketItemsMap {
	const currentQty = prev[product.pid]?.quantity ?? 0;
	const nextQty = Math.max(0, currentQty + delta);
	if (nextQty === 0) {
		const { [product.pid]: _, ...rest } = prev;
		return rest;
	}
	return {
		...prev,
		[product.pid]: { product, quantity: nextQty },
	};
}

/**
 * Removes a product from an immutable basket item map.
 */
export function removeBasketItem(
	prev: BasketItemsMap,
	pid: string,
): BasketItemsMap {
	const { [pid]: _, ...rest } = prev;
	return rest;
}

function isValidBasketEntry(value: unknown): value is BasketEntry {
	if (!value || typeof value !== "object") return false;
	const entry = value as { product?: unknown; quantity?: unknown };
	if (typeof entry.quantity !== "number" || entry.quantity <= 0) return false;
	if (!entry.product || typeof entry.product !== "object") return false;
	const prod = entry.product as Partial<Product>;
	return (
		typeof prod.pid === "string" &&
		typeof prod.name === "string" &&
		typeof prod.pricing?.price === "number"
	);
}

/**
 * Loads saved basket builder state from localStorage with safe defaults.
 */
export function loadSavedBasketState(): Basket {
	try {
		const saved = JSON.parse(
			localStorage.getItem(BASKET_STORAGE_KEY) || "{}",
		);
		const basketType: ProductsType.Category["type"] =
			VALID_BASKET_CATEGORIES.has(saved.basketType)
				? saved.basketType
				: "all";
		const budget: number | null =
			saved.budget === null ||
			(typeof saved.budget === "number" && saved.budget > 0)
				? saved.budget
				: 300;
		const basket: BasketItemsMap = {};
		if (saved.basket && typeof saved.basket === "object") {
			for (const [pid, entry] of Object.entries(saved.basket)) {
				if (isValidBasketEntry(entry)) {
					basket[pid] = entry;
				}
			}
		}
		return { basketType, budget, basket };
	} catch {
		return { basketType: "all", budget: 300, basket: {} };
	}
}

/**
 * Persists basket builder state to localStorage.
 */
export function saveBasketState(state: Basket): void {
	try {
		localStorage.setItem(BASKET_STORAGE_KEY, JSON.stringify(state));
	} catch {
		// Ignore storage quota / privacy mode failures
	}
}
