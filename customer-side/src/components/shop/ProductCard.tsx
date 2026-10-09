import { AppRoute } from "@/src/routes/route";
import { useWishlist } from "@/src/stores";
import { useCart } from "@/src/stores/useCart.store";
import { Product } from "@shared/types";
import { Link } from "react-router-dom";

interface ProductCardProps {
	product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
	const discountPercent =
		product.pricing.originalPrice &&
		product.pricing.originalPrice > product.pricing.price
			? Math.round(
					((product.pricing.originalPrice - product.pricing.price) /
						product.pricing.originalPrice) *
						100,
				)
			: 0;

	const { addToCart, updateCartProductQuantity, getItemQuantity } = useCart();
	const { isInWishlist, toggleWishlist } = useWishlist();

	const isWishlisted = isInWishlist(product.pid);
	const quantityInCart = getItemQuantity(product.pid);

	return (
		<div className="group relative flex flex-col justify-between bg-white shadow-sm hover:shadow-md p-3 sm:p-4 border border-gray-100 rounded-2xl transition-all">
			{/* Image Container & Badges */}
			<Link
				to={AppRoute.app.product.pdp(product.pid)}
				className="relative bg-gray-50 mb-3 rounded-xl w-full aspect-square overflow-hidden group-hover:scale-[1.01] transition-transform cursor-pointer"
			>
				<img
					src={product.media.image}
					alt={product.name}
					className="w-full h-full object-center object-cover"
					loading="lazy"
				/>

				{/* Wishlist Button */}
				<button
					onClick={(e) => {
						e.stopPropagation();
						toggleWishlist(product);
					}}
					aria-label={
						isWishlisted
							? `Remove ${product.name} from wishlist`
							: `Add ${product.name} to wishlist`
					}
					className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center transition-all backdrop-blur-md shadow-sm ${
						isWishlisted
							? "bg-rose-500 text-white scale-110"
							: "bg-white/80 text-gray-400 hover:text-rose-500 hover:bg-white"
					}`}
				>
					<span className="text-[18px] material-symbols-outlined">
						{isWishlisted ? "favorite" : "favorite"}
					</span>
				</button>

				{/* Freshness Score Badge */}
				{product.freshness.score > 0 && (
					<div className="top-2.5 left-2.5 absolute flex items-center gap-1 bg-gray-900/85 shadow-sm backdrop-blur-md px-2 py-0.5 rounded-full font-bold text-[10px] text-white">
						<span className="bg-emerald-400 rounded-full w-1.5 h-1.5 animate-pulse" />
						<span>{product.freshness.score}% Fresh</span>
					</div>
				)}

				{/* Tag / Discount Badge */}
				{discountPercent > 0 ? (
					<div className="bottom-2.5 left-2.5 absolute bg-[#ff9800] shadow-sm px-2 py-0.5 rounded-md font-black text-[10px] text-white uppercase tracking-wider">
						{discountPercent}% OFF
					</div>
				) : product.tag ? (
					<div className="bottom-2.5 left-2.5 absolute bg-[#2e7d32] shadow-sm px-2 py-0.5 rounded-md font-bold text-[10px] text-white">
						{product.tag}
					</div>
				) : null}
			</Link>

			{/* Product Content */}
			<div className="flex flex-col justify-between grow">
				<div>
					<div className="mb-0.5 font-bold text-[11px] text-gray-400 uppercase tracking-wide">
						{product.pricing.unit}
					</div>
					<h4 className="mb-1 font-bold text-gray-900 hover:text-[#2e7d32] text-sm line-clamp-2 leading-snug transition-colors cursor-pointer">
						{product.name}
					</h4>

					{/* Shelf life hint */}
					<div className="bg-emerald-50 mb-2 px-1.5 py-0.5 rounded w-max font-semibold text-[10px] text-emerald-700">
						Shelf Life: {product.freshness.shelfLife.unit}
						{/* TODO shelf life range or fixed value */}
					</div>
				</div>

				{/* Price & Action Button */}
				<div className="flex justify-between items-center mt-auto pt-2 border-gray-50 border-t">
					<div>
						<div className="flex items-baseline gap-1.5">
							<span className="font-extrabold text-gray-900 text-base">
								₹{product.pricing.price}
							</span>
							{product.pricing.originalPrice &&
								product.pricing.originalPrice >
									product.pricing.price && (
									<span className="text-gray-400 text-xs line-through">
										₹{product.pricing.originalPrice}
									</span>
								)}
						</div>
					</div>

					{/* Add / Quantity Controller */}
					{quantityInCart === 0 ? (
						<button
							onClick={() => addToCart("product", product, 1)}
							disabled={!product.availability.inStock}
							className={`px-3 py-1.5 rounded-full text-xs font-extrabold transition-all card-interaction flex items-center gap-1 ${
								product.availability.inStock
									? "bg-[#2e7d32] hover:bg-[#256828] text-white shadow-sm shadow-[#2e7d32]/20"
									: "bg-gray-200 text-gray-400 cursor-not-allowed"
							}`}
						>
							<span>+</span>
							<span>
								{product.availability.inStock ? "ADD" : "OUT"}
							</span>
						</button>
					) : (
						<div className="flex items-center bg-[#2e7d32] shadow-sm p-0.5 rounded-full text-white">
							<button
								onClick={() =>
									updateCartProductQuantity(product.pid, -1)
								}
								className="flex justify-center items-center hover:bg-white/20 rounded-full w-6 h-6 font-black text-sm transition-colors"
								aria-label={`Decrease quantity of ${product.name}`}
							>
								-
							</button>
							<span className="px-2 min-w-5 font-black text-xs text-center">
								{quantityInCart}
							</span>
							<button
								onClick={() =>
									updateCartProductQuantity(product.pid, 1)
								}
								className="flex justify-center items-center hover:bg-white/20 rounded-full w-6 h-6 font-black text-sm transition-colors"
								aria-label={`Increase quantity of ${product.name}`}
							>
								+
							</button>
						</div>
					)}
				</div>
			</div>
		</div>
	);
}
