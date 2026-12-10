import { Button } from "@components/ui/Button";
import { AppRoutes } from "@routes";
import { Product } from "@shared/types";
import { useCart, useWishlist } from "@stores/client";
import { memo } from "react";
import { Link } from "react-router-dom";

interface ProductCardProps {
	product: Product;
}

export const ProductCard = memo(({ product }: ProductCardProps) => {
	const discountPercent =
		product.pricing.originalPrice &&
		product.pricing.originalPrice > product.pricing.price
			? Math.round(
					((product.pricing.originalPrice - product.pricing.price) /
						product.pricing.originalPrice) *
						100,
				)
			: 0;

	const { addToCart, getItemQuantity } = useCart();
	const { isInWishlist, toggleWishItem: toggleWishlist } = useWishlist();

	const isWishlisted = isInWishlist(product.pid);
	const quantityInCart = getItemQuantity(product.pid);

	return (
		<article className="group relative flex flex-col bg-white shadow-[0_3px_6px_rgba(0,0,0,0.133)] p-2 sm:p-3 rounded-[clamp(12px,3vw,28px)] min-w-0">
			{/* Discount Badge */}
			{discountPercent > 0 ? (
				<span className="self-start bg-[#e8f8b1] px-2 py-1 rounded-[20px] font-extrabold text-[clamp(9px,2.1vw,18px)] whitespace-nowrap">
					{discountPercent}% OFF
				</span>
			) : product.tag ? (
				<span className="self-start bg-[#e8f8b1] px-2 py-1 rounded-[20px] font-extrabold text-[clamp(9px,2.1vw,18px)] whitespace-nowrap">
					{product.tag}
				</span>
			) : null}

			{/* Wishlist Button */}
			<Button
				variant="secondary"
				onClick={(e) => {
					e.preventDefault();
					toggleWishlist(product);
				}}
				aria-label={
					isWishlisted
						? `Remove ${product.name} from wishlist`
						: `Add ${product.name} to wishlist`
				}
				prefix="heart"
				prefixClassName={
					isWishlisted
						? "fill-red-500 stroke-red-500"
						: "text-gray-400"
				}
				className="top-2.5 right-2.5 z-10 absolute p-0 rounded-full size-8"
			/>

			{/* Product Image */}
			<Link
				to={AppRoutes.app.product.pdp(product.pid)}
				className="block w-full cursor-pointer"
			>
				<img
					src={product.media.image}
					alt={product.name}
					className="w-full object-contain aspect-[1.65]"
					loading="lazy"
				/>
			</Link>

			{/* Product Name */}
			<Link
				to={AppRoutes.app.product.pdp(product.pid)}
				className="font-bold text-[clamp(11px,2.35vw,20px)] hover:text-primary tracking-[-0.3px] transition-colors cursor-pointer"
			>
				{product.name}
			</Link>

			{/* Weight / Unit */}
			<div className="my-0.75 text-[#333] text-[clamp(10px,2vw,17px)]">
				{product.pricing.unit}
			</div>

			{/* Price */}
			<div className="font-extrabold text-[clamp(15px,3.2vw,28px)] whitespace-nowrap">
				₹{product.pricing.price}
				{product.pricing.originalPrice &&
					product.pricing.originalPrice > product.pricing.price && (
						<del className="ml-1 text-[#666] text-[0.65em]">
							₹{product.pricing.originalPrice}
						</del>
					)}
			</div>

			{/* Add / Quantity Controller */}
			{quantityInCart === 0 ? (
				<Button
					variant="primary"
					tone="subtle"
					onClick={() => addToCart(product, 1)}
					disabled={!product.availability.inStock}
					aria-label={`Add ${product.name}`}
					className={`mt-auto w-full min-h-9 px-0.5 py-1 rounded-[30px] border font-bold text-[clamp(11px,2.4vw,20px)] gap-1.5 ${
						product.availability.inStock
							? "border-[#d7ebae] bg-linear-to-b from-[#f8fbea] to-[#e9f6ce] text-[green] hover:brightness-95 hover:border-[#d7ebae] hover:text-[green]"
							: "border-gray-200 bg-gray-100 text-gray-400"
					}`}
				>
					<svg
						aria-hidden="true"
						fill="none"
						stroke="currentColor"
						strokeLinecap="round"
						strokeLinejoin="round"
						strokeWidth="1.7"
						viewBox="0 0 24 24"
						className="w-[1.3em] h-[1.3em]"
					>
						<path d="M2 3h3l4 13h11l3-10H6" />
						<circle cx="10" cy="21" r="1" />
						<circle cx="19" cy="21" r="1" />
					</svg>
					<span>{product.availability.inStock ? "ADD" : "OUT"}</span>
				</Button>
			) : (
				<div className="flex justify-between items-center mt-auto px-2 border border-[#d7ebae] rounded-[20px] min-h-9 font-bold text-[green]">
					<Button
						variant="ghost"
						size="xs"
						onClick={() => addToCart(product, -1)}
						className="hover:bg-[#e9f6ce] p-0 rounded-full w-7 h-7 text-[green] hover:text-[green]"
						aria-label={`Decrease quantity of ${product.name}`}
					>
						−
					</Button>
					<span className="px-2 min-w-5 text-center">
						{quantityInCart}
					</span>
					<Button
						variant="ghost"
						size="xs"
						onClick={() => addToCart(product, 1)}
						className="hover:bg-[#e9f6ce] p-0 rounded-full w-7 h-7 text-[green] hover:text-[green]"
						aria-label={`Increase quantity of ${product.name}`}
					>
						+
					</Button>
				</div>
			)}
		</article>
	);
});
