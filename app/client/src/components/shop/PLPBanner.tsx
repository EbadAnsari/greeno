// import { ProductsType } from "@shared/types";
// import { formatInr } from "@utils/product.utils";
// import { ChevronRight, Leaf, Minus, Plus } from "lucide-react";

// const CATEGORY_CONFIG = {
// 	fruits: {
// 		heading: "Fruits",
// 		searchPlaceholder: "Search fruits, veggies & more",
// 		freshPicksSubtitle: "Handpicked fruits, fresh & seasonal",
// 		subcategories: [
// 			"All",
// 			"Apples",
// 			"Bananas",
// 			"Mangoes",
// 			"Grapes",
// 			"Citrus",
// 		],
// 	},
// 	vegetables: {
// 		heading: "Vegetables",
// 		searchPlaceholder: "Search fruits, veggies & more",
// 		freshPicksSubtitle: "Farm fresh vegetables, handpicked for you",
// 		subcategories: ["All", "Fruiting", "Leafy", "Root", "Beans", "Exotic"],
// 	},
// 	"cut-veg": {
// 		heading: "Cut Vegetables",
// 		searchPlaceholder: "Search fresh produce, cut veg, flowers...",
// 		freshPicksSubtitle: "Ready to cook, clean & hygienic",
// 		subcategories: [
// 			"All",
// 			"Onion",
// 			"Carrot",
// 			"Capsicum",
// 			"Cabbage",
// 			"Mix Veg",
// 		],
// 	},
// 	flowers: {
// 		heading: "Flowers",
// 		searchPlaceholder: "Search flowers, bouquets & more...",
// 		freshPicksSubtitle: "Handpicked flowers, fresh & fragrant",
// 		subcategories: [
// 			"All",
// 			"Roses",
// 			"Marigold",
// 			"Jasmine",
// 			"Lily",
// 			"Bouquets",
// 		],
// 	},
// 	all: {
// 		heading: "All Products",
// 		searchPlaceholder: "Search fresh produce, cut veg, flowers...",
// 		freshPicksSubtitle: "Fruits, vegetables, cut veg, flowers & more",
// 		subcategories: ["All", "Fruits", "Vegetables", "Cut Veg", "Flowers"],
// 	},
// } as const;

// interface PLPBannerProps {
// 	activeCategory: ProductsType.Category["type"];
// }

// export function PLPBanner({ activeCategory }: PLPBannerProps) {
// 	return activeCategory === "all" ? (
// 		/* Explore All Products Hero Banner */
// 		<div className="flex justify-between items-center gap-2 bg-linear-to-r from-[#E6F3DB] via-[#F2F9EC] to-[#E5F2DA] px-3 py-2.5 border border-[#DCE8CE] rounded-2xl overflow-hidden">
// 			<div className="min-w-0 max-w-[44%] shrink-0">
// 				<div className="flex items-start gap-1">
// 					<h2 className="font-sans font-extrabold text-[#122008] text-[16px] min-[390px]:text-[17.5px] leading-[1.12] tracking-tight">
// 						Explore All Products
// 					</h2>
// 					<Leaf
// 						className="fill-[#4B8B20] mt-0.5 w-4 h-4 text-[#4B8B20] shrink-0"
// 						aria-hidden="true"
// 					/>
// 				</div>
// 				<p className="mt-1 text-[#3E4C31] text-[10px] min-[390px]:text-[11px] leading-tight">
// 					{CATEGORY_CONFIG[activeCategory].freshPicksSubtitle}
// 				</p>
// 			</div>

// 			<div className="flex flex-1 justify-end items-center gap-1 min-w-0">
// 				<div className="flex justify-center items-center w-[122px] min-[380px]:w-[144px] min-[410px]:w-[156px] aspect-[16/10] shrink-0">
// 					<img
// 						src="/banners/explore_all.webp"
// 						alt="Woven harvest basket overflowing with fruits, vegetables, cut produce, and flowers"
// 						loading="eager"
// 						fetchPriority="high"
// 						referrerPolicy="no-referrer"
// 						className="w-full h-full object-contain"
// 					/>
// 				</div>

// 				<button
// 					id="explore-all-scroll-btn"
// 					type="button"
// 					// onClick={() =>
// 					// catalogGridRef.current?.scrollIntoView({
// 					// 	behavior: "smooth",
// 					// 	block: "start",
// 					// })
// 					// }
// 					aria-label="Jump to all products catalog"
// 					className="flex justify-center items-center bg-white hover:bg-[#F3F8EC] shadow-sm border border-[#DDE7D2] rounded-full w-7 h-7 text-[#1F3A0D] active:scale-90 cursor-pointer shrink-0"
// 				>
// 					<ChevronRight className="w-4 h-4" aria-hidden="true" />
// 				</button>
// 			</div>
// 		</div>
// 	) : (
// 		/* Today's Fresh Picks Category Banner with Scrollable Featured Carousel */
// 		<div className="flex items-center gap-2 bg-gradient-to-r from-[#EBF6DF] via-[#F2F9EA] to-[#E6F3D9] p-2.5 border border-[#DCE8CE] rounded-[16px] overflow-hidden">
// 			{/* Left Editorial Banner Intro */}
// 			<div className="w-[96px] min-[375px]:w-[104px] min-[400px]:w-[112px] shrink-0">
// 				<div className="flex items-start gap-1">
// 					<h2 className="font-sans font-extrabold text-[#122008] text-[14.5px] min-[390px]:text-[16px] leading-[1.12] tracking-tight">
// 						Today&apos;s Fresh Picks
// 					</h2>
// 					<Leaf
// 						className="fill-[#4B8B20] mt-0.5 w-3.5 h-3.5 text-[#4B8B20] shrink-0"
// 						aria-hidden="true"
// 					/>
// 				</div>
// 				<p className="mt-1 text-[#3E4C31] text-[9.5px] min-[390px]:text-[10px] leading-[1.25]">
// 					{CATEGORY_CONFIG[activeCategory].freshPicksSubtitle}
// 				</p>
// 			</div>

// 			{/* Right Scrollable Featured Mini-Cards */}
// 			<div className="relative flex flex-1 items-center gap-1 min-w-0">
// 				<div className="flex flex-1 gap-1.5 py-0.5 min-w-0 overflow-x-auto snap-x no-scrollbar">
// 					{CATEGORY_CONFIG[activeCategory].freshPicksProducts.map(
// 						(product) => {
// 							const defaultVariant = product.variants[0];
// 							const unitPrice =
// 								defaultVariant?.price ?? product.price;
// 							const origPrice =
// 								defaultVariant?.originalPrice ??
// 								product.originalPrice;
// 							const discountPct = calcDiscountPercent(
// 								unitPrice,
// 								origPrice,
// 							);
// 							const qty = getVariantQty(
// 								product.id,
// 								defaultVariant?.id ?? "default",
// 							);

// 							return (
// 								<article
// 									key={`pick-${product.id}`}
// 									data-fresh-pick={product.id}
// 									className="flex flex-col justify-between bg-white shadow-[0_1px_2px_rgba(20,31,10,0.04)] p-1 border border-[#E6EEE0] rounded-[10px] w-[82px] min-[390px]:w-[86px] snap-start shrink-0"
// 								>
// 									<div>
// 										<div className="flex items-center mb-0.5 h-[13px]">
// 											{discountPct !== null ? (
// 												<span className="inline-block bg-[#FFEBE4] px-1 py-[0.5px] rounded-[4px] font-extrabold tabular-nums text-[#D8491C] text-[7.5px] leading-tight whitespace-nowrap">
// 													{discountPct}% OFF
// 												</span>
// 											) : null}
// 										</div>

// 										<button
// 											type="button"
// 											onClick={() =>
// 												handleProductClick(product)
// 											}
// 											aria-label={`Inspect ${product.name}`}
// 											className="block bg-white rounded w-full aspect-[4/3] overflow-hidden cursor-pointer"
// 										>
// 											{product.image ? (
// 												<img
// 													src={product.image}
// 													alt={product.name}
// 													loading="eager"
// 													fetchPriority="high"
// 													referrerPolicy="no-referrer"
// 													className="w-full h-full object-contain"
// 												/>
// 											) : (
// 												<div className="flex justify-center items-center bg-[#F5F9EE] w-full h-full text-[#3D7E1C]">
// 													<Leaf
// 														className="w-4 h-4"
// 														aria-hidden="true"
// 													/>
// 												</div>
// 											)}
// 										</button>
// 									</div>

// 									<div className="mt-1">
// 										<button
// 											type="button"
// 											onClick={() =>
// 												handleProductClick(product)
// 											}
// 											className="block w-full text-left cursor-pointer"
// 										>
// 											<h3 className="font-bold text-[#141F0A] text-[9.5px] truncate leading-tight">
// 												{product.name}
// 											</h3>
// 										</button>
// 										<p className="text-[#66725B] text-[8.5px] truncate leading-tight">
// 											{defaultVariant?.label ??
// 												product.unit}
// 										</p>

// 										<div className="flex justify-between items-center gap-1 mt-1">
// 											<span className="font-extrabold tabular-nums text-[#111D07] text-[10.5px] leading-none">
// 												{formatInr(unitPrice)}
// 											</span>

// 											{qty > 0 ? (
// 												<div className="flex items-center gap-0.5 bg-[#2F7514] px-1 rounded-full h-[19px] text-white shrink-0">
// 													<button
// 														type="button"
// 														onClick={() =>
// 															onUpdateQuantity(
// 																product.id,
// 																defaultVariant?.id ??
// 																	"default",
// 																-1,
// 															)
// 														}
// 														aria-label={`Remove one ${product.name}`}
// 														className="flex justify-center items-center w-3.5 h-3.5 cursor-pointer"
// 													>
// 														<Minus
// 															className="w-2.5 h-2.5"
// 															aria-hidden="true"
// 														/>
// 													</button>
// 													<span className="font-bold tabular-nums text-[8.5px]">
// 														{qty}
// 													</span>
// 													<button
// 														type="button"
// 														onClick={() =>
// 															onUpdateQuantity(
// 																product.id,
// 																defaultVariant?.id ??
// 																	"default",
// 																1,
// 															)
// 														}
// 														aria-label={`Add one more ${product.name}`}
// 														className="flex justify-center items-center w-3.5 h-3.5 cursor-pointer"
// 													>
// 														<Plus
// 															className="w-2.5 h-2.5"
// 															aria-hidden="true"
// 														/>
// 													</button>
// 												</div>
// 											) : (
// 												<button
// 													type="button"
// 													onClick={() =>
// 														onAddToCart(
// 															product.id,
// 															defaultVariant?.id ??
// 																"default",
// 															1,
// 														)
// 													}
// 													aria-label={`Quick add ${product.name}`}
// 													className="bg-[#3A8418] hover:bg-[#2B6810] px-1.5 rounded-full h-[19px] font-bold text-[8px] text-white tracking-wide whitespace-nowrap active:scale-95 cursor-pointer shrink-0"
// 												>
// 													ADD
// 												</button>
// 											)}
// 										</div>
// 									</div>
// 								</article>
// 							);
// 						},
// 					)}
// 				</div>

// 				{/* Right Scroll Affordance Arrow */}
// 				<button
// 					id="fresh-picks-scroll-next-btn"
// 					type="button"
// 					onClick={scrollFreshPicksRight}
// 					aria-label="Scroll featured picks right"
// 					className="flex justify-center items-center bg-white hover:bg-[#F3F8EC] shadow-sm border border-[#DDE7D2] rounded-full w-6 h-6 text-[#1F3A0D] active:scale-90 cursor-pointer shrink-0"
// 				>
// 					<ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
// 				</button>
// 			</div>
// 		</div>
// 	);
// }
