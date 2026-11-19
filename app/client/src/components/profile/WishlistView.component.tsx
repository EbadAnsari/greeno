import { AppRoutes } from "@routes";
import { useCart, useWishlist } from "@stores/client";
import { Heart, Leaf, ShoppingCart, Store } from "lucide-react";
import { Link } from "react-router-dom";

export function WishlistView() {
	const { addToCart } = useCart();
	const { wishlist, toggleWishItem } = useWishlist();

	const wishlistItems = Array.from(wishlist.values());
	const totalWishlisted = wishlist.length;

	return totalWishlisted === 0 ? (
		<div className="space-y-4 bg-gray-50/50 p-6 py-12 border border-gray-200 border-dashed rounded-3xl text-center">
			<div className="flex justify-center items-center bg-rose-50 shadow-xs mx-auto rounded-full w-16 h-16 text-rose-400">
				<Heart />
			</div>
			<div>
				<h3 className="font-extrabold text-gray-900 text-base">
					Your wishlist is waiting for fresh picks.
				</h3>
				<p className="mx-auto mt-1 max-w-xs font-medium text-gray-500 text-xs">
					Save your favorite zero-pesticide veggies, fruits, and
					health boxes to reorder anytime.
				</p>
			</div>
			<Link
				to={AppRoutes.app.shop.index}
				className="inline-flex items-center gap-2 bg-[#2e7d32] hover:bg-[#256828] shadow-md px-6 py-3 rounded-full font-black text-white text-xs transition-colors"
			>
				<Store />
				<span>EXPLORE SHOP</span>
			</Link>
		</div>
	) : (
		/* Wishlist Items List */
		<div className="gap-3.5 grid grid-cols-1 sm:grid-cols-2">
			{wishlistItems.map(({ product }) => (
				<div
					key={product.pid}
					className="group relative flex flex-col justify-between bg-white shadow-xs p-3.5 border border-gray-100 hover:border-emerald-200 rounded-2xl transition-all"
				>
					<button
						onClick={() => toggleWishItem(product)}
						className="top-3 right-3 z-10 absolute flex justify-center items-center bg-rose-50 hover:bg-rose-100 shadow-xs rounded-full w-8 h-8 text-rose-500 transition-colors"
						title="Remove from wishlist"
					>
						<Heart />
					</button>

					<div className="flex items-start gap-3">
						<img
							src={product.media.image}
							alt={product.name}
							className="border border-gray-100 rounded-xl w-20 h-20 object-cover"
						/>
						<div className="flex-1 pr-6">
							<span className="bg-emerald-50 px-2 py-0.5 rounded-md font-extrabold text-[10px] text-emerald-800 uppercase tracking-wider">
								{product.pricing.unit}
							</span>
							<h4 className="mt-1 font-bold text-gray-900 text-xs line-clamp-1">
								{product.name}
							</h4>
							<div className="flex items-center gap-1 mt-0.5">
								<Leaf className="stroke-[#2e7d32]" />
								<span className="font-extrabold text-[#2e7d32] text-[10px]">
									{product.freshness.score}% Freshness
								</span>
							</div>
							<p className="mt-1 font-black text-gray-900 text-xs">
								₹{product.pricing.price}
								{product.pricing.originalPrice && (
									<span className="ml-1.5 font-normal text-[10px] text-gray-400 line-through">
										₹{product.pricing.originalPrice}
									</span>
								)}
							</p>
						</div>
					</div>

					<div className="flex items-center gap-2 mt-3 pt-2 border-gray-100 border-t">
						<button
							onClick={() => addToCart(product, 1)}
							className="flex flex-1 justify-center items-center gap-1.5 bg-[#2e7d32] hover:bg-[#256828] py-2 rounded-xl font-bold text-white text-xs transition-colors"
						>
							<ShoppingCart />
							<span>Add to Basket</span>
						</button>
					</div>
				</div>
			))}
		</div>
	);
}
