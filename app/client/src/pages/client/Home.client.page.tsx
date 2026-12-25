import { Banner } from "@components/home/Banner";
import { CategoryBanner } from "@components/home/CategoryBanner";
import { SupportBanner } from "@components/home/SupportBanner";
import { ProductComponent } from "@components/shop/product";
import { AppRoutes } from "@routes";
import { useProduct } from "@stores/client";
import { Box, Percent, Truck } from "lucide-react";

const BULK_ORDER_HIGHLIGHTS = [
	{ icon: Percent, label: "Better Prices" },
	{ icon: Box, label: "Bulk Packs" },
	{ icon: Truck, label: "Reliable Supply" },
] as const;

export function HomePage() {
	const { productsByCategory: products } = useProduct();

	return (
		<div className="space-y-6">
			{/* Banners */}
			<Banner
				title="Catering Solutions"
				subTitle="Fresh ingredients. Seamless catering."
				description="Bulk orders · Custom quotes · Regular supply"
				to={AppRoutes.app.basket.index}
				actionText="Explore"
				icon="chef-hat"
				imageSrc="/banners/banner_bulk_crate.webp"
			/>

			{/* Product Discovery Strip */}
			<ProductComponent.Section
				icon="tag"
				productCardVariant="compact"
				products={products.fruits.slice(0, 6)}
				title="Great Deals Today"
				subtitle="Fresh choices, selected for your everyday."
			/>

			{/* Categories */}
			<CategoryBanner />

			<Banner
				title="Build Your Basket"
				description="Your favorites. Your budget."
				actionText="Build My Basket"
				imageSrc="/banners/banner_basket_wicker.webp"
				icon="leaf"
				to={AppRoutes.app.basket.index}
			/>

			<ProductComponent.Section
				icon="line"
				productCardVariant="compact"
				products={products.fruits.slice(0, 6)}
				title="Ready to Cook"
				more={{ to: AppRoutes.app.shop.index, label: "View All" }}
				// subtitle="Fresh choices, selected for your everyday."
			/>

			<Banner
				title="Bulk Order"
				description="Buy in larger quantities & save more"
				actionText="Explore Bulk Offers"
				imageSrc="/banners/banner_bulk_crate.webp"
				reverse
				to={AppRoutes.app.basket.index}
			>
				<Banner.SubTitle>
					<div className="flex flex-wrap items-center gap-2 sm:gap-2.5 md:gap-3 mt-1.5 font-semibold text-[#1E320E] text-[9px] sm:text-[11px] min-[390px]:text-[9.5px] md:text-xs">
						{BULK_ORDER_HIGHLIGHTS.map(({ icon: Icon, label }) => (
							<span
								key={label}
								className="inline-flex items-center gap-0.5 sm:gap-1 whitespace-nowrap"
							>
								<Icon
									className="w-3 sm:w-3.5 h-3 sm:h-3.5 text-[#3F7E1C] shrink-0"
									aria-hidden="true"
								/>
								<span>{label}</span>
							</span>
						))}
					</div>
				</Banner.SubTitle>
			</Banner>

			<SupportBanner />
		</div>
	);
}
