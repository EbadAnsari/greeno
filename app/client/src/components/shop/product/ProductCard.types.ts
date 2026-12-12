import { Product } from "@shared/types";

export type ProductCardVariant = "default" | "compact" | "mini" | "basket";

export interface ProductCardProps {
	product: Product;
	variant?: ProductCardVariant;
	unitOptions?: string[];
	quantity?: number;
	onQuantityChange?: (product: Product, delta: number) => void;
}

export interface ProductCardVariantProps {
	product: Product;
	badgeText: string | null;
	isWishlisted: boolean;
	quantityInCart: number;
	onToggleWishlist: (product: Product) => void;
	onQuantityChange: (product: Product, delta: number) => void;
}
