import { Banner } from "@components/home/BannerCard";
import { BuildYourBasketBanner } from "@components/home/BuildYourBasketBanner";
import { BulkOrderBanner } from "@components/home/BulkOrderBanner";
import { Categories } from "@components/home/Categories";
import { SearchBar } from "@components/home/SearchBar";
import { SupportBanner } from "@components/home/SupportBanner";
import { ProductSection } from "@components/shop/ProductSection";
import { AppRoutes } from "@routes";
import { useProduct } from "@stores/client";

export function HomePage() {
	const { products } = useProduct();

	return (
		<div className="space-y-6">
			{/* Search Bar */}
			<SearchBar />

			{/* Banners */}
			<Banner.Grid className="mb-8">
				<Banner.Card
					imageSrc="/banners/catering.png"
					alt="Catering — Explore"
					action="Catering"
					onClick={() => {}}
				/>
				<Banner.Card
					imageSrc="/banners/family event.png"
					alt="Catering — Explore"
					action="Catering"
					onClick={() => {}}
				/>
			</Banner.Grid>

			{/* Product Discovery Strip */}
			<ProductSection
				icon="tag"
				className="my-16"
				products={products.slice(0, 6)}
				title="Great Deals Today"
				subtitle="Fresh choices, selected for your everyday."
			/>

			{/* Categories */}
			<Categories />

			<BuildYourBasketBanner />

			<ProductSection
				icon="cooking-pot"
				className="my-16"
				products={products.slice(0, 6)}
				title="Ready to Cook"
				more={{ to: AppRoutes.app.product.index, label: "View All" }}
				// subtitle="Fresh choices, selected for your everyday."
			/>

			<BulkOrderBanner />

			<SupportBanner />

			{/* Special Offers Carousel */}
			{/* <div id="offers-section">
				<Offers onClaimOffer={(offerName) => {}} />
			</div> */}

			{/* Health Boxes Section */}
			{/* TODO Handle this */}
			{/* <div className="mt-2">
				<HealthBoxes boxes={products} />
			</div> */}
		</div>
	);
}
