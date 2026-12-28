import { AppRoutes } from "@routes";
import { useWishlist } from "@stores/client";
import { Heart, Minus, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { BasketCardVariantProps } from "./ProductCard.types";
import { ProductCardWrapper } from "./card/ProductCardWrapper";

export function BasketProductCard({
	product,
	quantityInBasket,
	onAddToBasket,
	onRemoveFromBasket,
}: BasketCardVariantProps) {
	const { isInWishlist, toggleWishItem } = useWishlist();

	const handleIncrement = () => onAddToBasket(product);
	const handleDecrement = () => onRemoveFromBasket(product);

	const quantity = quantityInBasket(product) ?? 0;

	const isWishlisted = isInWishlist(product.pid);

	return (
		<ProductCardWrapper
			layout="row"
			className="relative flex items-center gap-3.5 bg-white shadow-[0_2px_10px_rgba(0,0,0,0.06)] p-3 border min-w-0"
		>
			{/* Product Image */}
			<Link
				to={AppRoutes.app.product.pdp(product.pid)}
				className="flex justify-center items-center w-22 sm:w-24 h-20 sm:h-22 cursor-pointer shrink-0"
			>
				<img
					src={product.media.image}
					alt={product.name}
					className="block rounded-xl w-full h-full object-cover sm:group-hover:scale-105 transition-all duration-300"
					loading="lazy"
				/>
			</Link>

			{/* Middle Info + Right Controls */}
			<div className="flex flex-col flex-1 justify-between min-w-0 min-h-20">
				{/* Top Row: Name + Wishlist */}
				<div className="flex justify-between items-start gap-2">
					<div className="flex flex-col min-w-0">
						<Link
							to={AppRoutes.app.product.pdp(product.pid)}
							className="max-w-full font-bold text-[#101510] text-[15px] sm:group-hover:text-primary sm:text-[16px] truncate leading-tight transition-all duration-300 cursor-pointer"
						>
							{product.name}
						</Link>
						<span className="mt-0.5 text-[#4f5965] text-[12px] sm:text-[13px] truncate leading-snug">
							{product.pricing.unit}
						</span>
					</div>

					<button
						type="button"
						onClick={(e) => {
							e.preventDefault();
							toggleWishItem(product);
						}}
						aria-label={
							isWishlisted
								? `Remove ${product.name} from wishlist`
								: `Add ${product.name} to wishlist`
						}
						className="flex justify-center items-center bg-transparent p-0.5 border-0 rounded-full active:scale-95 transition-transform cursor-pointer shrink-0"
					>
						<Heart
							className={`w-5 h-5 ${
								isWishlisted
									? "fill-red-500 stroke-red-500"
									: "stroke-[#101510]"
							}`}
							strokeWidth={1.8}
						/>
					</button>
				</div>

				{/* Bottom Row: Price + Pill Stepper / Add */}
				<div className="flex justify-between items-center gap-2 mt-2">
					<div className="flex items-baseline gap-1.5 min-w-0">
						<b className="font-extrabold text-[#101510] text-[17px] sm:text-[18px] leading-none whitespace-nowrap">
							₹{product.pricing.price}
						</b>
						{product.pricing.originalPrice &&
							product.pricing.originalPrice >
								product.pricing.price && (
								<del className="text-[#666] text-[12px] leading-none whitespace-nowrap">
									₹{product.pricing.originalPrice}
								</del>
							)}
					</div>

					{quantity === 0 ? (
						<button
							type="button"
							onClick={handleIncrement}
							disabled={!product.availability.inStock}
							aria-label={`Add ${product.name}`}
							className={`flex items-center gap-1 px-3.5 py-1.5 border rounded-full font-bold text-[12px] sm:text-[13px] leading-none whitespace-nowrap transition-all shrink-0 ${
								product.availability.inStock
									? "border-[#b5de7a] bg-linear-to-b from-[#f5fce8] to-[#dff5b8] text-[#185b12] hover:brightness-95 active:scale-95 cursor-pointer"
									: "border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed"
							}`}
						>
							{product.availability.inStock ? (
								<>
									<Plus
										className="size-3.5"
										strokeWidth={2.5}
									/>
									<span>ADD</span>
								</>
							) : (
								<span>OUT</span>
							)}
						</button>
					) : (
						<div className="flex items-center gap-2 bg-linear-to-b from-[#f5fce8] to-[#dff5b8] px-2 py-1 border border-[#b5de7a] rounded-full font-bold text-[#101510] text-[14px] leading-none shrink-0">
							<button
								type="button"
								onClick={handleDecrement}
								aria-label={`Decrease quantity of ${product.name}`}
								className="flex justify-center items-center bg-transparent hover:bg-[#185b12]/10 border-0 rounded-full size-6 text-[#185b12] cursor-pointer"
							>
								<Minus className="size-3.5" strokeWidth={2.5} />
							</button>
							<span className="min-w-4 text-center">
								{quantity}
							</span>
							<button
								type="button"
								onClick={handleIncrement}
								aria-label={`Increase quantity of ${product.name}`}
								className="flex justify-center items-center bg-transparent hover:bg-[#185b12]/10 border-0 rounded-full size-6 text-[#185b12] cursor-pointer"
							>
								<Plus className="size-3.5" strokeWidth={2.5} />
							</button>
						</div>
					)}
				</div>
			</div>
		</ProductCardWrapper>
	);
}
