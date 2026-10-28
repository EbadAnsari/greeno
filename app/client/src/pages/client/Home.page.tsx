import { Product } from "@shared/types";
import { Link, useNavigate } from "react-router-dom";
import { Categories } from "../../components/Categories";
import { HealthBoxes } from "../../components/HealthBoxes";
import { Offers } from "../../components/Offers";
import { SearchBar } from "../../components/SearchBar";
import { AppRoute } from "../../routes/route";
import { useCart, useProduct } from "../../stores/index.store";

export function HomePage() {
	const { addToCart } = useCart();

	const { products } = useProduct();

	const navigate = useNavigate();

	function handlePDPNavigation(product: Product) {
		navigate(AppRoute.app.product.pdp(product.pid));
	}

	return (
		<>
			{/* Search Bar */}
			<SearchBar />

			{/* Categories */}
			<Categories />

			{/* Special Offers Carousel */}
			<div id="offers-section">
				<Offers onClaimOffer={(offerName) => {}} />
			</div>

			{/* Product Discovery Strip */}
			<div className="px-4 py-3">
				<div className="flex justify-between items-center mb-2">
					<div>
						<h3 className="font-heading font-black text-[#1d1d1f] text-base tracking-tight">
							TODAY'S UPGRADE PICKS
						</h3>
						<p className="font-medium text-[11px] text-gray-500">
							Fresh choices, selected for your everyday.
						</p>
					</div>
					<Link
						to={AppRoute.app.shop.index}
						className="flex items-center gap-0.5 font-bold text-[#2e7d32] text-xs cursor-pointer"
					>
						<span className="hover:underline">See All</span>
						<span className="text-sm material-symbols-outlined">
							chevron_right
						</span>
					</Link>
				</div>

				{/* Horizontal Scroll Product Picks */}
				<div className="flex gap-3 pb-2 overflow-x-auto snap-x scrollbar-none">
					{products.slice(0, 6).map((product) => (
						<div
							key={product.pid}
							onClick={() => handlePDPNavigation(product)}
							className="flex flex-col justify-between bg-white shadow-xs hover:shadow-md p-2.5 border border-gray-100 rounded-2xl w-36 transition-all snap-start cursor-pointer shrink-0"
						>
							<div className="relative bg-gray-50 mb-2 rounded-xl w-full aspect-square overflow-hidden">
								<img
									src={product.media.image}
									alt={product.name}
									className="w-full h-full object-cover group-hover:scale-105 transition-transform"
								/>
								<span className="top-1 left-1 absolute bg-emerald-600/90 backdrop-blur-xs px-1.5 py-0.5 rounded-md font-black text-[9px] text-white">
									{product.freshness.score}% Fresh
								</span>
							</div>

							<div>
								<h4 className="font-bold text-gray-900 text-xs truncate">
									{product.name}
								</h4>
								<p className="font-medium text-[10px] text-gray-400">
									{product.pricing.unit}
								</p>

								<div className="flex justify-between items-center mt-2 pt-1 border-gray-100 border-t">
									<span className="font-black text-gray-900 text-xs">
										₹{product.pricing.price}
									</span>
									<button
										onClick={(e) => {
											e.stopPropagation();
											addToCart(product, 1);
										}}
										className="flex justify-center items-center bg-[#2e7d32] hover:bg-[#256828] shadow-xs rounded-xl w-7 h-7 font-bold text-white active:scale-95 transition-all"
										aria-label={`Add ${product.name} to cart`}
									>
										+
									</button>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>

			{/* Health Boxes Section */}
			{/* TODO Handle this */}
			<div className="mt-2">
				<HealthBoxes boxes={products} />
			</div>
		</>
	);
}
