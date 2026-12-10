import { BannerCard, BannerGrid } from "@components/BannerCard";
import { Categories } from "@components/Categories";
import { Offers } from "@components/Offers";
import { SearchBar } from "@components/SearchBar";
import { ProductSection } from "@components/shop/ProductSection";
import { useProduct } from "@stores/client";

export function HomePage() {
	const { products } = useProduct();

	return (
		<>
			{/* Search Bar */}
			<SearchBar />

			{/* Banners */}
			<BannerGrid className="mb-8">
				<BannerCard
					imageSrc="/banners/catering.png"
					alt="Catering — Explore"
					action="Catering"
					onClick={() => {}}
				/>
				<BannerCard
					imageSrc="/banners/family event.png"
					alt="Catering — Explore"
					action="Catering"
					onClick={() => {}}
				/>
			</BannerGrid>

			{/* Categories */}
			<Categories />

			{/* Special Offers Carousel */}
			<div id="offers-section">
				<Offers onClaimOffer={(offerName) => {}} />
			</div>

			{/* Product Discovery Strip */}
			<ProductSection
				products={products.slice(0, 6)}
				title="TODAY'S UPGRADE PICKS"
				subtitle="Fresh choices, selected for your everyday."
			/>

			{/* Health Boxes Section */}
			{/* TODO Handle this */}
			{/* <div className="mt-2">
				<HealthBoxes boxes={products} />
			</div> */}
		</>
	);
}
