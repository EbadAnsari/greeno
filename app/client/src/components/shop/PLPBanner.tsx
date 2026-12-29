import { ProductsType } from "@shared/types";
import { useCart, useProduct } from "@stores/client";
import { Leaf } from "lucide-react";
import { ProductSection } from "./product/ProductSection";

const CATEGORY_CONFIG = {
	fruits: {
		heading: "Fruits",
		searchPlaceholder: "Search fruits, veggies & more",
		freshPicksSubtitle: "Handpicked fruits, fresh & seasonal",
		subcategories: [
			"All",
			"Apples",
			"Bananas",
			"Mangoes",
			"Grapes",
			"Citrus",
		],
	},
	vegetables: {
		heading: "Vegetables",
		searchPlaceholder: "Search fruits, veggies & more",
		freshPicksSubtitle: "Farm fresh vegetables, handpicked for you",
		subcategories: ["All", "Fruiting", "Leafy", "Root", "Beans", "Exotic"],
	},
	"cut-veg": {
		heading: "Cut Vegetables",
		searchPlaceholder: "Search fresh produce, cut veg, flowers...",
		freshPicksSubtitle: "Ready to cook, clean & hygienic",
		subcategories: [
			"All",
			"Onion",
			"Carrot",
			"Capsicum",
			"Cabbage",
			"Mix Veg",
		],
	},
	flowers: {
		heading: "Flowers",
		searchPlaceholder: "Search flowers, bouquets & more...",
		freshPicksSubtitle: "Handpicked flowers, fresh & fragrant",
		subcategories: [
			"All",
			"Roses",
			"Marigold",
			"Jasmine",
			"Lily",
			"Bouquets",
		],
	},
	all: {
		heading: "All Products",
		searchPlaceholder: "Search fresh produce, cut veg, flowers...",
		freshPicksSubtitle: "Fruits, vegetables, cut veg, flowers & more",
		subcategories: ["All", "Fruits", "Vegetables", "Cut Veg", "Flowers"],
	},
} as const;

interface PLPBannerProps {
	activeCategory: ProductsType.Category["type"];
}

export function PLPBanner({ activeCategory }: PLPBannerProps) {
	const { productsByCategory } = useProduct();
	useCart();

	return (
		<section
			aria-label={
				activeCategory === "all"
					? "Explore All Products"
					: "Today's Fresh Picks"
			}
		>
			{activeCategory === "all" ? (
				/* Explore All Products Hero Banner */
				<div className="flex justify-between items-center gap-2 bg-linear-to-r from-[#E6F3DB] via-[#F2F9EC] to-[#E5F2DA] px-3 py-2.5 border border-[#DCE8CE] rounded-2xl overflow-hidden">
					<div className="min-w-0 max-w-[44%] shrink-0">
						<div className="flex items-start gap-1">
							<h2 className="font-sans font-extrabold text-[#122008] text-[16px] min-[390px]:text-[17.5px] leading-[1.12] tracking-tight">
								Explore All Products
							</h2>
							<Leaf
								className="fill-[#4B8B20] mt-0.5 w-4 h-4 text-[#4B8B20] shrink-0"
								aria-hidden="true"
							/>
						</div>
						<p className="mt-1 text-[#3E4C31] text-[10px] min-[390px]:text-[11px] leading-tight">
							{CATEGORY_CONFIG[activeCategory].freshPicksSubtitle}
						</p>
					</div>

					<div className="flex flex-1 justify-end items-center gap-1 min-w-0">
						<div className="flex justify-center items-center w-30.5 min-[380px]:w-36 min-[410px]:w-39 aspect-16/10 shrink-0">
							<img
								src="/banners/explore_all.webp"
								alt="Woven harvest basket overflowing with fruits, vegetables, cut produce, and flowers"
								loading="eager"
								fetchPriority="high"
								referrerPolicy="no-referrer"
								className="w-full h-full object-contain"
							/>
						</div>
					</div>
				</div>
			) : (
				/* Today's Fresh Picks Category Banner with Scrollable Featured Carousel */
				<div className="flex items-center gap-2 bg-linear-to-r from-[#EBF6DF] via-[#F2F9EA] to-[#E6F3D9] p-2.5 border border-[#DCE8CE] rounded-2xl overflow-hidden">
					<ProductSection
						title="Today's fresh picks"
						subtitle={
							CATEGORY_CONFIG[activeCategory].freshPicksSubtitle
						}
						columns={3}
						icon="leaf"
						products={productsByCategory[activeCategory]
							.sort(
								(productA, productB) =>
									productB.freshness.score -
									productA.freshness.score,
							)
							.slice(0, 6)}
						productCardVariant="mini"
					/>
				</div>
			)}
		</section>
	);
}
