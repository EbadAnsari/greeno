import { AiNutritionistBanner } from "@/src/components/AiNutritionistBanner";
import { AppCTA } from "@/src/components/AppCTA";
import { DeliveryAreas } from "@/src/components/DeliveryAreas";
import { Hero } from "@/src/components/Hero";
import { JourneySection } from "@/src/components/JourneySection";
import { UpgradeStandard } from "@/src/components/UpgradeStandard";

interface LandingPageProps {
	// onOpenAiExpert: (prompt?: string) => void;
	// onOpenAppStoreModal: (platform: "ios" | "android") => void;
}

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
			<AppCTA
				onOpenAppStoreModal={() => {
					// setGenericModal({
					// 	isOpen: true,
					// 	title:
					// 		platform === "android"
					// 			? "Google Play Store"
					// 			: "Apple App Store",
					// 	content: `Upgrade Mandi Mobile App is coming to Nagpur! Scan or tap below to join our early access list for exclusive ₹200 off vouchers on 1-tap fresh grocery checkout.\n\nPincode priority: Khamla, Dharampeth, Gokulpeth, Civil Lines.`,
					// });
				}}
			/>
		</>
	);
}
