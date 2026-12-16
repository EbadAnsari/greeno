import { AiNutritionistBanner } from "@components/AiNutritionistBanner";
import { AppCTA } from "@components/AppCTA";
import { DeliveryAreas } from "@components/DeliveryAreas";
import { Hero } from "@components/Hero";
import { JourneySection } from "@components/JourneySection";
import { UpgradeStandard } from "@components/UpgradeStandard";

export function LandingPage() {
	return (
		<>
			{/* Hero Section */}
			<Hero />

			{/* AI Nutritionist Banner */}
			<AiNutritionistBanner
				onOpenModalWithPrompt={(prompt) => {
					// setAiInitialPrompt(prompt || "");
					// setIsAiModalOpen(true);
				}}
			/>

			{/* Delivery Areas */}
			<DeliveryAreas />

			{/* The Upgrade Standard */}
			<UpgradeStandard />

			{/* 15-Hour Journey */}
			<JourneySection />

			{/* App CTA Download */}
			<AppCTA />
		</>
	);
}
