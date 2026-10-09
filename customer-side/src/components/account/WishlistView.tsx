import { useCart, useWishlist } from "@/src/stores";
import React from "react";

interface WishlistViewProps {
	onNavigateToShop: () => void;
	onBack: () => void;
}

export const WishlistView: React.FC<WishlistViewProps> = ({
	onNavigateToShop,
	onBack,
}) => {
	const { addToCart } = useCart();
	const { wishlist, toggleWishlist } = useWishlist();

	const totalWishlisted = wishlist.length;

	return (
		<div className="space-y-5 animate-fade-in">
			{/* Top Bar */}
			<div className="flex justify-between items-center pb-3 border-gray-100 border-b">
				<div className="flex items-center gap-3">
					<button
						onClick={onBack}
						className="flex justify-center items-center bg-gray-100 hover:bg-gray-200 rounded-full w-9 h-9 text-gray-600 transition-colors"
					>
						<span className="text-xl material-symbols-outlined">
							arrow_back
						</span>
					</button>
					<div>
						<h2 className="font-heading font-extrabold text-gray-900 text-base">
							My Wishlist
						</h2>
						<p className="font-medium text-gray-500 text-xs">
							{totalWishlisted === 1
								? "1 item saved for your harvest"
								: `${totalWishlisted} items saved for your harvest`}
						</p>
					</div>
				</div>

				<span className="flex justify-center items-center bg-rose-50 rounded-full w-8 h-8 text-rose-500">
					<span className="fill-1 text-lg material-symbols-outlined">
						favorite
					</span>
				</span>
			</div>

			{totalWishlisted === 0 ? (
				/* Empty Wishlist State */
				<div className="space-y-4 bg-gray-50/50 p-6 py-12 border border-gray-200 border-dashed rounded-3xl text-center">
					<div className="flex justify-center items-center bg-rose-50 shadow-xs mx-auto rounded-full w-16 h-16 text-rose-400">
						<span className="text-3xl material-symbols-outlined">
							favorite_border
						</span>
					</div>
					<div>
						<h3 className="font-extrabold text-gray-900 text-base">
							Your wishlist is waiting for fresh picks.
						</h3>
						<p className="mx-auto mt-1 max-w-xs font-medium text-gray-500 text-xs">
							Save your favorite zero-pesticide veggies, fruits,
							and health boxes to reorder anytime.
						</p>
					</div>
					<button
						onClick={onNavigateToShop}
						className="inline-flex items-center gap-2 bg-[#2e7d32] hover:bg-[#256828] shadow-md px-6 py-3 rounded-full font-black text-white text-xs transition-colors"
					>
						<span className="text-base material-symbols-outlined">
							storefront
						</span>
						<span>EXPLORE SHOP</span>
					</button>
				</div>
			) : (
				/* Wishlist Items List */
				<div className="gap-3.5 grid grid-cols-1 sm:grid-cols-2">
					{/* Health Boxes */}
					{wishlist.map(({ product }) => (
						<div
							key={product.pid}
							className="group relative flex flex-col justify-between bg-white shadow-xs p-3.5 border border-gray-100 hover:border-emerald-200 rounded-2xl transition-all"
						>
							<button
								onClick={() => toggleWishlist(product)}
								className="top-3 right-3 z-10 absolute flex justify-center items-center bg-rose-50 hover:bg-rose-100 shadow-xs rounded-full w-8 h-8 text-rose-500 transition-colors"
								title="Remove from wishlist"
							>
								<span className="fill-1 text-lg material-symbols-outlined">
									favorite
								</span>
							</button>

							<div className="flex items-start gap-3">
								<img
									src={product.media.image}
									alt={product.name}
									className="border border-gray-100 rounded-xl w-20 h-20 object-cover"
								/>
								<div className="flex-1 pr-6">
									<span className="bg-emerald-50 px-2 py-0.5 rounded-md font-extrabold text-[#2e7d32] text-[10px] uppercase tracking-wider">
										{product.tag}
									</span>
									<h4 className="mt-1 font-bold text-gray-900 text-xs line-clamp-1">
										{product.name}
									</h4>
									<p className="font-medium text-[11px] text-gray-500 line-clamp-1">
										{/* {box.subtitle} */}
										{product.name}
									</p>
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
									onClick={() =>
										addToCart("product", product, 1)
									}
									className="flex flex-1 justify-center items-center gap-1.5 bg-[#2e7d32] hover:bg-[#256828] py-2 rounded-xl font-bold text-white text-xs transition-colors"
								>
									<span className="text-sm material-symbols-outlined">
										shopping_basket
									</span>
									<span>Add to Basket</span>
								</button>
							</div>
						</div>
					))}

					{/* Individual Products */}
					{wishlist.map(({ product }) => (
						<div
							key={product.pid}
							className="group relative flex flex-col justify-between bg-white shadow-xs p-3.5 border border-gray-100 hover:border-emerald-200 rounded-2xl transition-all"
						>
							<button
								onClick={() => toggleWishlist(product)}
								className="top-3 right-3 z-10 absolute flex justify-center items-center bg-rose-50 hover:bg-rose-100 shadow-xs rounded-full w-8 h-8 text-rose-500 transition-colors"
								title="Remove from wishlist"
							>
								<span className="fill-1 text-lg material-symbols-outlined">
									favorite
								</span>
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
										<span className="text-[#2e7d32] text-xs material-symbols-outlined">
											eco
										</span>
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
									onClick={() =>
										addToCart("product", product, 1)
									}
									className="flex flex-1 justify-center items-center gap-1.5 bg-[#2e7d32] hover:bg-[#256828] py-2 rounded-xl font-bold text-white text-xs transition-colors"
								>
									<span className="text-sm material-symbols-outlined">
										shopping_basket
									</span>
									<span>Add to Basket</span>
								</button>
							</div>
						</div>
					))}
				</div>
			)}
		</div>
	);
};
