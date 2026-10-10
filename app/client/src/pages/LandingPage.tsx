import { AiNutritionistBanner } from "../components/AiNutritionistBanner";
import { AppCTA } from "../components/AppCTA";
import { DeliveryAreas } from "../components/DeliveryAreas";
import { Hero } from "../components/Hero";
import { JourneySection } from "../components/JourneySection";
import { UpgradeStandard } from "../components/UpgradeStandard";

interface LandingPageProps {
	onOpenAiExpert: (prompt?: string) => void;
	onOpenLocationModal: () => void;
	onOpenAppStoreModal: (platform: "ios" | "android") => void;
	showToast: (msg: string) => void;
	setCurrentArea: (area: string) => void;
}

export function LandingPage({
	onOpenAiExpert,
	onOpenLocationModal,
	onOpenAppStoreModal,
	showToast,
	setCurrentArea,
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
			<DeliveryAreas
				onSelectArea={(area) => {
					setCurrentArea(area);
					showToast(`Location set to ${area}, Nagpur`);
				}}
				onRequestAreaModal={onOpenLocationModal}
			/>

			{/* The Upgrade Standard */}
			<UpgradeStandard />

			{/* 15-Hour Journey */}
			<JourneySection />

			{/* App CTA Download */}
			<AppCTA onOpenAppStoreModal={onOpenAppStoreModal} />
		</>
	);
}
