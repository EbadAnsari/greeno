import { Product } from "@shared/types";

interface BaseProductCardVariantProps {
	product: Product;
}

export interface BasketCardVariantProps extends BaseProductCardVariantProps {
	variant: "basket";
	quantityInBasket: (product: Product) => number | undefined;
	onAddToBasket: (product: Product) => void;
	onRemoveFromBasket: (product: Product) => void;
}

export interface DefaultCardVariantProps extends BaseProductCardVariantProps {
	variant: "default";
}

export interface CompactCardVariantProps extends BaseProductCardVariantProps {
	variant: "compact";
}

export interface MiniCardVariantProps extends BaseProductCardVariantProps {
	variant: "mini";
}

export interface ReviewBasketCardVariantProps extends BaseProductCardVariantProps {
	variant: "review-basket";
	quantity: number;
	onQuantityChange: (product: Product, delta: number) => void;
	onRemove: (pid: string) => void;
}

export type ProductCardProps =
	| DefaultCardVariantProps
	| CompactCardVariantProps
	| MiniCardVariantProps
	| BasketCardVariantProps
	| ReviewBasketCardVariantProps;

export type ProductCardVariant = ProductCardProps["variant"];
export type StandardProductCardVariant = Exclude<
	ProductCardVariant,
	"basket" | "review-basket"
>;
