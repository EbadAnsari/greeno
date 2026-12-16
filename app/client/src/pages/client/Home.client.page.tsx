import { Banner } from "@components/home/BannerCard";
import { BuildYourBasketBanner } from "@components/home/BuildYourBasketBanner";
import { BulkOrderBanner } from "@components/home/BulkOrderBanner";
import { CategoryBanner } from "@components/home/CategoryBanner";
import { SearchBar } from "@components/home/SearchBar";
import { SupportBanner } from "@components/home/SupportBanner";
import { ProductComponent } from "@components/shop/product";
import { AppRoutes } from "@routes";
import { useProduct } from "@stores/client";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export function HomePage() {
	const { productsByCategory: products } = useProduct();
	const [query, setQuery] = useState("");
	const navigate = useNavigate();

	return (
		<div className="space-y-6">
			{/* Search Bar */}
			<SearchBar
				query={query}
				onQueryChange={setQuery}
				onSubmit={() => {
					navigate(
						AppRoutes.app.shop.search(
							encodeURIComponent(query.trim()),
						),
					);
				}}
			/>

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
			<ProductComponent.Section
				icon="tag"
				className="my-16"
				products={products.flowers.slice(0, 6)}
				title="Great Deals Today"
				subtitle="Fresh choices, selected for your everyday."
			/>

			{/* Categories */}
			<CategoryBanner />

			<BuildYourBasketBanner />

			<ProductComponent.Section
				icon="cooking-pot"
				className="my-16"
				products={products.fruits.slice(0, 6)}
				title="Ready to Cook"
				more={{ to: AppRoutes.app.shop.index, label: "View All" }}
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
