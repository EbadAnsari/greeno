import { memo } from "react";
import { BasketProductCard } from "./BasketProductCard";
import { CompactProductCard } from "./CompactProductCard";
import { DefaultProductCard } from "./DefaultProductCard";
import { MiniProductCard } from "./MiniProductCard";
import { ProductCardProps } from "./ProductCard.types";
import { ReviewBasketProductCard } from "./ReviewBasketProductCard";

export const ProductCard = memo((props: ProductCardProps) => {
	switch (props.variant) {
		case "basket":
			return (
				<BasketProductCard
					variant="basket"
					product={props.product}
					quantityInBasket={props.quantityInBasket}
					onAddToBasket={props.onAddToBasket}
					onRemoveFromBasket={props.onRemoveFromBasket}
				/>
			);
		case "compact":
			return (
				<CompactProductCard variant="compact" product={props.product} />
			);
		case "mini":
			return <MiniProductCard variant="mini" product={props.product} />;
		case "review-basket":
			return (
				<ReviewBasketProductCard
					variant="review-basket"
					product={props.product}
					quantity={props.quantity}
					onQuantityChange={props.onQuantityChange}
					onRemove={props.onRemove}
				/>
			);
		default:
			return (
				<DefaultProductCard variant="default" product={props.product} />
			);
	}
});
