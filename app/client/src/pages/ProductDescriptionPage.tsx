import { useProduct } from "@/src/stores";
import { useCart } from "@/src/stores/useCart.store";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ProductGallery } from "../components/product/ProductGallery";

export function ProductDescriptionPage() {
	const { pid } = useParams<{ pid: string }>();
	const { loading, getProductById } = useProduct();

	if (!pid) return "404";
	const product = getProductById(pid);

	const { addToCart, getCartQuantity } = useCart();
	const navigate = useNavigate();

	const cartCount = getCartQuantity();

	const [selectedQty, setSelectedQty] = useState<number>(cartCount || 1);
	const [openAccordion, setOpenAccordion] = useState<string | null>("desc");

	// Sync selectedQty if cartQuantity changes externally
	useEffect(() => {
		setSelectedQty(cartCount || 1);
	}, [cartCount]);

	// Scroll to top when opening product detail
	useEffect(() => {
		window.scrollTo({ top: 0, behavior: "smooth" });
	}, [product?.pid]);

	if (loading && !product) return "Not Found";
	else if (!product) {
		return (
			<div className="flex flex-col justify-center items-center p-6 min-h-[60vh] text-center">
				<div className="flex justify-center items-center bg-emerald-50 mb-4 rounded-full w-16 h-16 text-emerald-700">
					<span className="text-3xl material-symbols-outlined">
						search_off
					</span>
				</div>
				<h2 className="mb-2 font-black text-gray-900 text-xl">
					Product Unavailable
				</h2>
				<p className="mb-6 max-w-xs font-medium text-gray-500 text-sm">
					Sorry, we couldn't find this fresh pick in our current
					inventory.
				</p>
				<button
					onClick={() => {
						navigate(-1);
					}}
					className="bg-[#2e7d32] hover:bg-[#256828] shadow-md px-6 py-3 rounded-full font-extrabold text-white text-sm transition-all"
				>
					Back to Produce
				</button>
			</div>
		);
	}

	function handleAddAction() {
		if (!product) return;
		addToCart("product", product, selectedQty);
	}

	function handleBuyNowAction() {
		if (!product) return;
		addToCart("product", product, selectedQty);
	}

	return (
		<>
			<div className="mx-auto px-4 pt-4 sm:pt-6 max-w-6xl">
				<div className="gap-8 md:gap-14 grid grid-cols-1 md:grid-cols-12 mb-12">
					{/* Left Column: Product Image Gallery */}
					<div className="md:col-span-6 xl:col-span-6">
						<ProductGallery product={product} />
					</div>

					{/* Right Column: Clean Produce Details using true Product Schema */}
					<div className="flex flex-col md:col-span-6 xl:col-span-6 md:pl-6">
						{/* Category & Farm Tag */}
						<div className="flex flex-wrap items-center gap-2 mb-2">
							<span className="bg-emerald-50 px-2 py-0.5 rounded font-bold text-[11px] text-emerald-800 uppercase tracking-widest">
								{product.category?.name || "FRESH PRODUCE"}
							</span>
							{product.source?.farm && (
								<span className="font-semibold text-[11px] text-gray-400">
									• {product.source.farm}
								</span>
							)}
						</div>

						{/* Product Title */}
						<h1 className="mb-2 font-heading font-black text-gray-900 text-2xl sm:text-3xl tracking-tight">
							{product.name}
						</h1>

						{/* Ratings & Freshness Score */}
						<div className="flex flex-wrap items-center gap-3 mb-4">
							{product.freshness?.score > 0 && (
								<div className="flex items-center gap-1.5 bg-emerald-500 shadow-xs px-2.5 py-0.5 rounded-full font-black text-white text-xs">
									<span className="bg-white rounded-full w-1.5 h-1.5 animate-pulse" />
									<span>
										{product.freshness.score}% FRESH
									</span>
								</div>
							)}
							{product.reviews?.rating ? (
								<div className="flex items-center gap-1 font-semibold text-gray-600 text-xs">
									<span className="text-amber-400">★</span>
									<span>
										{product.reviews.rating.toFixed(1)}
									</span>
									{product.reviews.count && (
										<span className="text-gray-400">
											({product.reviews.count} reviews)
										</span>
									)}
								</div>
							) : null}
						</div>

						{/* Price & Unit */}
						<div className="flex items-baseline gap-2.5 mb-5">
							<span className="font-extrabold text-gray-900 text-3xl">
								₹{product.pricing.price}
							</span>
							{product.pricing.originalPrice &&
								product.pricing.originalPrice >
									product.pricing.price && (
									<span className="text-gray-400 text-base line-through">
										₹{product.pricing.originalPrice}
									</span>
								)}
							<span className="font-bold text-gray-500 text-xs">
								per {product.pricing.unit}
							</span>
						</div>

						{/* Shelf Life & Storage Preview Card */}
						<div className="flex justify-between items-center bg-gray-50 mb-6 p-3 border border-gray-100 rounded-xl text-xs">
							<div className="flex items-center gap-2">
								<span className="text-emerald-600 text-lg material-symbols-outlined">
									schedule
								</span>
								<div>
									<div className="font-bold text-[10px] text-gray-400 uppercase">
										Expected Shelf Life
									</div>
									<div className="font-bold text-gray-800">
										{"count" in product.freshness.shelfLife
											? `${product.freshness.shelfLife.count} ${product.freshness.shelfLife.unit}s`
											: `${product.freshness.shelfLife.min} - ${product.freshness.shelfLife.max} ${product.freshness.shelfLife.unit}s`}
									</div>
								</div>
							</div>
							{product.freshness.score && (
								<div className="text-right">
									<div className="font-bold text-[10px] text-gray-400 uppercase">
										Quality Tested
									</div>
									<span className="font-bold text-emerald-700">
										Grade A Harvest
									</span>
								</div>
							)}
						</div>

						{/* Quantity Stepper & Add to Cart Action */}
						<div className="flex flex-wrap items-center gap-3 mb-6">
							{/* Minimal Quantity Stepper */}
							<div className="flex items-center bg-white shadow-xs px-2 border border-gray-300 rounded-lg h-12">
								<button
									onClick={() =>
										setSelectedQty((q) =>
											Math.max(1, q - 1),
										)
									}
									className="flex justify-center items-center w-8 h-8 font-bold text-gray-600 hover:text-gray-900 text-sm transition-colors"
									aria-label="Decrease quantity"
								>
									−
								</button>
								<span className="w-10 font-bold text-gray-900 text-xs text-center">
									{selectedQty}
								</span>
								<button
									onClick={() => setSelectedQty((q) => q + 1)}
									className="flex justify-center items-center w-8 h-8 font-bold text-gray-600 hover:text-gray-900 text-sm transition-colors"
									aria-label="Increase quantity"
								>
									+
								</button>
							</div>

							{/* Add to Basket Button */}
							<button
								onClick={handleAddAction}
								disabled={!product.availability.inStock}
								className={`flex-1 h-12 px-6 min-w-fit rounded-lg font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all active:scale-[0.99] shadow-sm ${
									product.availability.inStock
										? "bg-[#2e7d32] hover:bg-[#256828] text-white"
										: "bg-gray-200 text-gray-400 cursor-not-allowed"
								}`}
							>
								<span className="text-base material-symbols-outlined">
									shopping_basket
								</span>
								<span>
									{product.availability.inStock
										? `ADD TO BASKET ₹${product.pricing.price * selectedQty}`
										: "OUT OF STOCK"}
								</span>
							</button>

							{/* Buy Now Button */}
							<button
								onClick={handleBuyNowAction}
								disabled={!product.availability.inStock}
								className="hover:bg-gray-50 px-5 border border-gray-300 hover:border-gray-900 rounded-lg min-w-full h-12 font-bold text-gray-900 text-xs uppercase tracking-wider transition-all"
							>
								BUY NOW
							</button>
						</div>

						{/* Delivery Promise */}
						<div className="space-y-2 mb-8 pb-5 border-gray-100 border-b text-gray-600 text-xs">
							<div className="flex items-center gap-2">
								<span className="text-emerald-700 text-base material-symbols-outlined">
									local_shipping
								</span>
								<span>
									Harvested fresh • Delivered to your doorstep
									in &lt;15 hrs.
								</span>
							</div>
							<div className="flex items-center gap-2">
								<span className="text-emerald-700 text-base material-symbols-outlined">
									eco
								</span>
								<span>
									Zero chemical ripening • Quality inspected
									produce.
								</span>
							</div>
						</div>

						{/* Produce Accordions: Description, Storage & Shelf Life, Health & Nutrition */}
						<div className="border-gray-100 border-t border-b divide-y divide-gray-100">
							{/* Accordion 1: Description */}
							<div className="py-3.5">
								<button
									type="button"
									onClick={() =>
										setOpenAccordion((prev) =>
											prev === "desc" ? null : "desc",
										)
									}
									className="flex justify-between items-center w-full font-bold text-gray-900 text-xs text-left uppercase tracking-wider"
								>
									<span>ABOUT THIS FRESH PRODUCE</span>
									<span
										className={`material-symbols-outlined text-base text-gray-500 transition-transform duration-200 ${openAccordion === "desc" ? "rotate-180" : ""}`}
									>
										expand_more
									</span>
								</button>
								{openAccordion === "desc" && (
									<div className="pt-3 pb-1 text-gray-600 text-xs leading-relaxed animate-fade-in">
										<p>{product.description}</p>
										{product.source?.farm && (
											<p className="mt-2 font-semibold text-[11px] text-gray-400">
												Sourced from:{" "}
												{product.source.farm}
											</p>
										)}
									</div>
								)}
							</div>

							{/* Accordion 2: Storage & Shelf Life */}
							<div className="py-3.5">
								<button
									type="button"
									onClick={() =>
										setOpenAccordion((prev) =>
											prev === "details"
												? null
												: "details",
										)
									}
									className="flex justify-between items-center w-full font-bold text-gray-900 text-xs text-left uppercase tracking-wider"
								>
									<span>STORAGE & FRESHNESS CARE</span>
									<span
										className={`material-symbols-outlined text-base text-gray-500 transition-transform duration-200 ${openAccordion === "details" ? "rotate-180" : ""}`}
									>
										expand_more
									</span>
								</button>
								{openAccordion === "details" && (
									<div className="space-y-2 pt-3 pb-1 text-gray-600 text-xs leading-relaxed animate-fade-in">
										<p>
											<strong>
												Expected Shelf Life:
											</strong>{" "}
											{"count" in
											product.freshness.shelfLife
												? `${product.freshness.shelfLife.count} ${product.freshness.shelfLife.unit}s`
												: `${product.freshness.shelfLife.min} - ${product.freshness.shelfLife.max} ${product.freshness.shelfLife.unit}s`}
										</p>
										{product.nutrition
											?.storageInstructions && (
											<p>
												<strong>
													Storage Instructions:
												</strong>{" "}
												{
													product.nutrition
														.storageInstructions
												}
											</p>
										)}
									</div>
								)}
							</div>

							{/* Accordion 3: Nutrition & Health Highlights */}
							<div className="py-3.5">
								<button
									type="button"
									onClick={() =>
										setOpenAccordion((prev) =>
											prev === "commitment"
												? null
												: "commitment",
										)
									}
									className="flex justify-between items-center w-full font-bold text-gray-900 text-xs text-left uppercase tracking-wider"
								>
									<span>NUTRITION & HEALTH HIGHLIGHTS</span>
									<span
										className={`material-symbols-outlined text-base text-gray-500 transition-transform duration-200 ${openAccordion === "commitment" ? "rotate-180" : ""}`}
									>
										expand_more
									</span>
								</button>
								{openAccordion === "commitment" && (
									<div className="pt-3 pb-1 text-gray-600 text-xs leading-relaxed animate-fade-in">
										{product.nutrition?.highlights &&
										product.nutrition.highlights.length >
											0 ? (
											<ul className="space-y-1 mb-2 pl-4 list-disc">
												{product.nutrition.highlights.map(
													(h, i) => (
														<li key={i}>{h}</li>
													),
												)}
											</ul>
										) : null}
										{product.category?.healthTags &&
										product.category.healthTags.length >
											0 ? (
											<div className="flex flex-wrap gap-1 mt-2">
												{product.category.healthTags.map(
													(tag, i) => (
														<span
															key={i}
															className="bg-emerald-50 px-2 py-0.5 rounded-full font-bold text-[10px] text-emerald-800"
														>
															#{tag}
														</span>
													),
												)}
											</div>
										) : (
											<p>
												Natural, fresh farm produce
												loaded with essential minerals
												and vitamins.
											</p>
										)}
									</div>
								)}
							</div>
						</div>
					</div>
				</div>
			</div>
		</>
	);
}
