import { Product, Vomit } from "@shared/types";
import { SearchX } from "lucide-react";
import { memo } from "react";
import { ProductCard } from "./ProductCard";
import {
	ProductCardProps,
	ReviewBasketCardVariantProps,
} from "./ProductCard.types";

interface BaseProductGridProps {
	products: Product[];
	onResetFilters?: () => void;
}

type ProductGridProps = BaseProductGridProps &
	Vomit<
		Exclude<ProductCardProps, ReviewBasketCardVariantProps>,
		"product"
	>;

export const ProductGrid = memo((props: ProductGridProps) => {
	const { products, onResetFilters } = props;

	if (products.length === 0) {
		return (
			<div className="bg-white shadow-sm my-6 p-8 border border-gray-100 rounded-3xl text-center">
				<div className="flex justify-center items-center bg-emerald-50 mx-auto mb-4 rounded-full w-16 h-16 text-primary">
					<SearchX />
				</div>
				<h4 className="mb-1 font-bold text-gray-900 text-base">
					No produce matches your filters
				</h4>
				<p className="mx-auto mb-5 max-w-xs text-gray-500 text-xs leading-relaxed">
					Try clearing search filters or adjusting price and freshness
					parameters.
				</p>
				{onResetFilters && (
					<button
						onClick={onResetFilters}
						className="bg-primary hover:bg-[#256828] shadow-md shadow-primary/20 px-5 py-2.5 rounded-full font-bold text-white text-xs transition-all card-interaction"
					>
						Reset All Filters
					</button>
				)}
			</div>
		);
	}

	if (props.variant === "basket")
		return (
			<div className="gap-3 sm:gap-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
				{products.map((p) => (
					<ProductCard
						key={p.pid}
						product={p}
						variant="basket"
						quantityInBasket={props.quantityInBasket}
						onAddToBasket={props.onAddToBasket}
						onRemoveFromBasket={props.onRemoveFromBasket}
					/>
				))}
			</div>
		);

	const variant = props.variant ?? "compact";

	return (
		<div className="gap-3 md:gap-3.5 xl:gap-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
			{products.map((p) => (
				<ProductCard key={p.pid} product={p} variant={variant} />
			))}
		</div>
	);
});
