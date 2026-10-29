import { AddressModal } from "@components/modal/Address.modal";
import { AiNutritionistModal } from "@components/modal/AiNutritionist.modal";
import { LocationModal } from "@components/modal/Location.modal";
import { OrderHistoryModal } from "@components/modal/OrderHistory.modal";
import { useModal } from "@modal";
import { useEffect } from "react";
import { Outlet } from "react-router-dom";
import { Footer } from "./Footer.layout";
import { Header } from "./Header.layout";

export function ClientLayout() {
	const { initModal } = useModal();

	useEffect(() => {
		initModal({
			address: AddressModal,
			location: LocationModal,
			"order-history": OrderHistoryModal,
			"ai-nutritionist": AiNutritionistModal,
		});
	}, []);

	return (
		<div className="bg-[#fcfcfc] min-h-screen font-sans text-[#1d1d1f] antialiased">
			<Header />

			{/* Main Routed Page Content with UI/UX Standard Responsive Margins */}
			<main className="mx-auto px-4 sm:px-6 md:px-8 lg:px-12 pt-24 pb-14 w-full max-w-7xl transition-all">
				<Outlet />
			</main>

			<Footer />

			{/* Floating Bottom Navigation */}
			{/* <BottomNav onOpenAiExpert={onOpenAiExpert} /> */}
		</div>
	);
}
