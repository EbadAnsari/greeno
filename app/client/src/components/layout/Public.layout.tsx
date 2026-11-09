import { Outlet } from "react-router-dom";
import { Footer } from "./client/Footer.layout";
import { Header } from "./client/Header.layout";

export function PublicLayout() {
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
