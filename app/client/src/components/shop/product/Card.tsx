import { useCart, useWishlist } from "@stores/client";
import { memo } from "react";
import { BasketProductCard } from "./BasketProductCard";
import { CompactProductCard } from "./CompactProductCard";
import { DefaultProductCard } from "./DefaultProductCard";
import { MiniProductCard } from "./MiniProductCard";
import { ProductCardProps } from "./ProductCard.types";

export const ProductCard = memo(
	({
		product,
		variant = "default",
		unitOptions,
		quantity,
		onQuantityChange,
	}: ProductCardProps) => {
		const discountPercent =
			product.pricing.originalPrice &&
			product.pricing.originalPrice > product.pricing.price
				? Math.round(
						((product.pricing.originalPrice -
							product.pricing.price) /
							product.pricing.originalPrice) *
							100,
					)
				: 0;

		const { addToCart, getItemQuantity } = useCart();
		const { isInWishlist, toggleWishItem: toggleWishlist } = useWishlist();

		const isWishlisted = isInWishlist(product.pid);
		const quantityInCart = quantity ?? getItemQuantity(product.pid);
		const handleQuantityChange = onQuantityChange ?? addToCart;

		const badgeText =
			discountPercent > 0
				? `${discountPercent}% OFF`
				: product.tag || null;

		if (variant === "compact")
			return (
				<CompactProductCard
					product={product}
					badgeText={badgeText}
					isWishlisted={isWishlisted}
					quantityInCart={quantityInCart}
					onToggleWishlist={toggleWishlist}
					onQuantityChange={handleQuantityChange}
					unitOptions={unitOptions}
				/>
			);

		if (variant === "mini")
			return (
				<MiniProductCard
					product={product}
					quantityInCart={quantityInCart}
					onQuantityChange={handleQuantityChange}
				/>
			);

		if (variant === "basket")
			return (
				<BasketProductCard
					product={product}
					isWishlisted={isWishlisted}
					quantityInCart={quantityInCart}
					onToggleWishlist={toggleWishlist}
					onQuantityChange={handleQuantityChange}
				/>
			);

		return (
			<DefaultProductCard
				product={product}
				badgeText={badgeText}
				isWishlisted={isWishlisted}
				quantityInCart={quantityInCart}
				onToggleWishlist={toggleWishlist}
				onQuantityChange={handleQuantityChange}
			/>
		);
	},
);
