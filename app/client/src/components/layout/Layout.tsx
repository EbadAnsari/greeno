import { ReactNode } from "react";
import { Outlet } from "react-router-dom";
import { Footer } from "./Footer.layout";
import { Header } from "./Header.layout";

interface LayoutProps {
	onOpenPageModal: (title: string, content: string) => void;
	onShare: () => void;
	onOpenOrdersModal: () => void;
	onOpenAppStoreModal: (platform: "android" | "ios") => void;
	children?: ReactNode;
}

export function Layout({ onOpenPageModal, onShare, children }: LayoutProps) {
	return (
		<div className="bg-[#fcfcfc] min-h-screen font-sans text-[#1d1d1f] antialiased">
			{/* Header */}
			<Header />

			{/* Main Routed Page Content with UI/UX Standard Responsive Margins */}
			<main className="mx-auto px-4 sm:px-6 md:px-8 lg:px-12 pt-24 pb-14 w-full max-w-7xl transition-all">
				{children || <Outlet />}
			</main>

			{/* Footer */}
			<Footer onOpenPageModal={onOpenPageModal} onShare={onShare} />

			{/* Floating Bottom Navigation */}
			{/* <BottomNav onOpenAiExpert={onOpenAiExpert} /> */}
		</div>
	);
}
