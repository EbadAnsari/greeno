import { Outlet } from "react-router-dom";
import { ClientFooter } from "./client/Footer.layout";
import { ClientHeader } from "./client/Header.client.layout";

export function PublicLayout() {
	return (
		<div className="min-h-screen font-sans text-[#1d1d1f] antialiased">
			<ClientHeader />

			{/* Main Routed Page Content with UI/UX Standard Responsive Margins */}
			<main className="mt-3 mb-6 px-3 pb-4 w-full transition-all">
				<div className="mx-auto max-w-7xl">
					<Outlet />
				</div>
			</main>

			<ClientFooter />

			{/* Floating Bottom Navigation */}
			{/* <BottomNav onOpenAiExpert={onOpenAiExpert} /> */}
		</div>
	);
}
