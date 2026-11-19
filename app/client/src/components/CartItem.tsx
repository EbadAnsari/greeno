import { AppRoutes } from "@routes";
import { Cart } from "@shared/types";
import { useCart, useWishlist } from "@stores/client";
import { Heart, Trash2, Zap } from "lucide-react";
import { Link } from "react-router-dom";

interface CartItemProps {
	item: Cart;
}

export function CartItem({ item }: CartItemProps) {
	const { isInWishlist, toggleWishItem } = useWishlist();
	const { addToCart } = useCart();
	const product = item.product;
	const price = product.pricing?.price ?? 0;
	const originalPrice = product.pricing?.originalPrice;
	const itemTotal = price * item.quantity;
	const isFav = isInWishlist(product.pid);

	return (
		<div
			key={product.pid}
			className="flex sm:flex-row flex-col justify-between items-start sm:items-center gap-4 hover:bg-gray-50/50 p-4 sm:p-5 transition-colors"
		>
			{/* Product details and image */}
			<div className="flex flex-1 items-center gap-4 min-w-0">
				<Link
					to={AppRoutes.app.product.pdp(product.pid)}
					className="group bg-gray-50 border border-gray-100 rounded-xl w-20 sm:w-22 h-20 sm:h-22 overflow-hidden shrink-0"
				>
					<img
						src={product.media?.image}
						alt={product.name}
						className="w-full h-full object-center object-cover group-hover:scale-105 transition-transform"
					/>
				</Link>

				<div className="flex-1 min-w-0">
					<div className="flex items-center gap-2 mb-1">
						<span className="bg-emerald-50 px-2 py-0.5 border border-emerald-100/60 rounded-md font-extrabold text-[#2e7d32] text-[10px] uppercase tracking-widest">
							Fresh Mandi
						</span>
						{product.freshness.score && (
							<span className="flex items-center gap-0.5 font-bold text-[10px] text-gray-500">
								<Zap className="fill-amber-500 w-3.5 h-3.5 text-amber-500" />
								{product.freshness.score}% Fresh
							</span>
						)}
					</div>

					<Link
						to={AppRoutes.app.product.pdp(product.pid)}
						className="block font-bold text-gray-900 hover:text-[#2e7d32] text-base sm:text-lg truncate transition-colors"
					>
						{product.name}
					</Link>

					<p className="mt-0.5 font-medium text-gray-500 text-xs">
						{product.pricing?.unit || "Per Unit"}
					</p>

					{/* Price breakdown */}
					<div className="flex items-baseline gap-2 mt-2">
						<span className="font-heading font-black text-gray-900 text-base">
							₹{price}
						</span>
						{originalPrice && originalPrice > price && (
							<span className="text-gray-400 text-xs line-through">
								₹{originalPrice}
							</span>
						)}
						<span className="font-semibold text-gray-400 text-xs">
							× {item.quantity} =
						</span>
						<span className="font-bold text-[#2e7d32] text-sm">
							₹{itemTotal}
						</span>
					</div>
				</div>
			</div>

			{/* Action buttons (Quantity controls, wishlist & remove) */}
			<div className="flex justify-between sm:justify-end items-center gap-4 pt-2 sm:pt-0 border-gray-100 border-t sm:border-t-0 w-full sm:w-auto">
				{/* Stepper */}
				<div className="flex items-center bg-gray-100 shadow-inner p-1 border border-gray-200/80 rounded-full">
					<button
						onClick={() => addToCart(product, -1)}
						aria-label={`Decrease quantity of ${product.name}`}
						className="flex justify-center items-center bg-white hover:bg-gray-200 shadow-xs rounded-full w-8 h-8 font-bold text-gray-800 text-sm transition-colors"
					>
						-
					</button>
					<span className="w-8 font-extrabold text-gray-900 text-xs text-center">
						{item.quantity}
					</span>
					<button
						onClick={() => addToCart(product, 1)}
						aria-label={`Increase quantity of ${product.name}`}
						className="flex justify-center items-center bg-[#2e7d32] hover:bg-[#256628] shadow-xs rounded-full w-8 h-8 font-bold text-white text-sm transition-colors"
					>
						+
					</button>
				</div>

				{/* Action Icons */}
				<div className="flex items-center gap-1">
					<button
						onClick={() => toggleWishItem(product)}
						title={
							isFav ? "Remove from Wishlist" : "Move to Wishlist"
						}
						className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors ${
							isFav
								? "text-rose-500 bg-rose-50"
								: "text-gray-400 hover:text-rose-500 hover:bg-gray-100"
						}`}
					>
						<Heart
							className={`w-4 h-4 ${isFav ? "fill-current" : ""}`}
						/>
					</button>

					<button
						onClick={() => addToCart(product, -item.quantity)}
						title="Remove item"
						className="flex justify-center items-center hover:bg-gray-100 rounded-full w-9 h-9 text-gray-400 hover:text-rose-600 transition-colors"
					>
						<Trash2 className="w-4 h-4" />
					</button>
				</div>
			</div>
		</div>
	);
}
