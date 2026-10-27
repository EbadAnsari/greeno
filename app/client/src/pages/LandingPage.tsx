import { AiNutritionistBanner } from "../components/AiNutritionistBanner";
import { AppCTA } from "../components/AppCTA";
import { DeliveryAreas } from "../components/DeliveryAreas";
import { Hero } from "../components/Hero";
import { JourneySection } from "../components/JourneySection";
import { UpgradeStandard } from "../components/UpgradeStandard";

interface LandingPageProps {
	onOpenAiExpert: (prompt?: string) => void;
	onOpenAppStoreModal: (platform: "ios" | "android") => void;
}

export function LandingPage({
	onOpenAiExpert,
	onOpenAppStoreModal,
}: LandingPageProps) {
	return (
		<>
			{/* Hero Section */}
			<Hero />

			{/* AI Nutritionist Banner */}
			<AiNutritionistBanner
				onOpenModalWithPrompt={(promptText) =>
					onOpenAiExpert(promptText)
				}
			/>

			{/* Delivery Areas */}
			<DeliveryAreas />

			{/* The Upgrade Standard */}
			<UpgradeStandard />

			{/* 15-Hour Journey */}
			<JourneySection />

			{/* App CTA Download */}
			<AppCTA onOpenAppStoreModal={onOpenAppStoreModal} />
		</>
	);
}
