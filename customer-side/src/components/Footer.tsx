import React from "react";

export interface FooterProps {
	onOpenPageModal: (title: string, content: string) => void;
	onShare: () => void;
	onNavigateTab?: (tab: "home" | "shop" | "boxes" | "ai" | "profile") => void;
	onSelectCategory?: (category: string) => void;
	onOpenAccountModal?: () => void;
	onOpenOrdersModal?: () => void;
	onOpenAppStoreModal?: (platform: "android" | "ios") => void;
}

export const Footer: React.FC<FooterProps> = ({
	onOpenPageModal,
	onShare,
	onNavigateTab,
	onSelectCategory,
	onOpenAccountModal,
	onOpenOrdersModal,
	onOpenAppStoreModal,
}) => {
	const handleNavCategory = (category: string) => {
		if (onSelectCategory) {
			onSelectCategory(category);
		} else if (onNavigateTab) {
			onNavigateTab("shop");
		}
	};

	const handleNavShop = () => {
		if (onNavigateTab) {
			onNavigateTab("shop");
		} else {
			handleNavCategory("all");
		}
	};

	return (
		<footer className="bg-white px-4 sm:px-6 md:px-8 pt-10 pb-8 border-gray-200/80 border-t w-full text-gray-800">
			<div className="space-y-8 mx-auto w-full max-w-7xl">
				{/* A. BRAND BLOCK & UPGRADE STANDARD GRID */}
				<div className="gap-6 grid grid-cols-1 md:grid-cols-12 pb-6 border-gray-100 border-b">
					{/* Brand Info */}
					<div className="space-y-3 md:col-span-6">
						<div className="flex items-center gap-2.5">
							<div className="flex justify-center items-center bg-[#2e7d32] shadow-sm rounded-full w-9 h-9 font-black text-white text-lg">
								<span className="text-xl material-symbols-outlined">
									spa
								</span>
							</div>
							<div>
								<h3 className="font-heading font-black text-gray-900 text-xl tracking-tight">
									UPGRADE MANDI
								</h3>
								<p className="font-extrabold text-[#2e7d32] text-[11px] uppercase tracking-wide">
									Fresh today. Healthy tomorrow.
								</p>
							</div>
						</div>
						<p className="max-w-md font-medium text-gray-600 text-xs leading-relaxed">
							Fresh produce selected from daily harvests,
							carefully sorted overnight and delivered fresh the
							next morning across Nagpur.
						</p>
					</div>

					{/* Upgrade Standard Checklist */}
					<div className="space-y-3 md:col-span-6 bg-emerald-50/80 p-4 border border-emerald-100/80 rounded-2xl">
						<div className="flex justify-between items-center">
							<h4 className="flex items-center gap-1.5 font-extrabold text-gray-900 text-xs uppercase tracking-wider">
								<span className="text-[#2e7d32] text-base material-symbols-outlined">
									verified
								</span>
								THE UPGRADE STANDARD
							</h4>
							<span className="bg-[#2e7d32] px-2 py-0.5 rounded-full font-black text-[10px] text-white">
								Zero-Pesticide
							</span>
						</div>

						<div className="gap-2 grid grid-cols-2 font-bold text-[11px] text-emerald-950">
							<div className="flex items-center gap-1.5">
								<span className="text-[#2e7d32] text-sm material-symbols-outlined">
									check_circle
								</span>
								<span>Freshness checked</span>
							</div>
							<div className="flex items-center gap-1.5">
								<span className="text-[#2e7d32] text-sm material-symbols-outlined">
									check_circle
								</span>
								<span>Daily harvest selection</span>
							</div>
							<div className="flex items-center gap-1.5">
								<span className="text-[#2e7d32] text-sm material-symbols-outlined">
									check_circle
								</span>
								<span>Overnight quality check</span>
							</div>
							<div className="flex items-center gap-1.5">
								<span className="text-[#2e7d32] text-sm material-symbols-outlined">
									check_circle
								</span>
								<span>Next-morning delivery</span>
							</div>
						</div>

						<div className="flex justify-between items-center pt-2 border-emerald-200/60 border-t font-extrabold text-[10px] text-emerald-800">
							<span>ORDER BY 6:00 PM</span>
							<span>→ OVERNIGHT SORTING</span>
							<span>→ MORNING 9 AM - 12 PM</span>
						</div>
					</div>
				</div>

				{/* B & C. EXPLORE & CUSTOMER SUPPORT LINKS */}
				<div className="gap-6 grid grid-cols-2 md:grid-cols-4 text-xs">
					{/* Explore Column */}
					<div className="space-y-3">
						<h4 className="font-extrabold text-[10px] text-gray-400 uppercase tracking-widest">
							EXPLORE PRODUCE
						</h4>
						<ul className="space-y-2 font-medium text-gray-700">
							<li>
								<button
									onClick={handleNavShop}
									className="font-bold hover:text-[#2e7d32] text-left transition-colors"
								>
									Shop Fresh Produce
								</button>
							</li>
							<li>
								<button
									onClick={() => handleNavCategory("fresh")}
									className="hover:text-[#2e7d32] text-left transition-colors"
								>
									Fresh Vegetables
								</button>
							</li>
							<li>
								<button
									onClick={() => handleNavCategory("fresh")}
									className="hover:text-[#2e7d32] text-left transition-colors"
								>
									Fresh Fruits
								</button>
							</li>
							<li>
								<button
									onClick={() => handleNavCategory("boxes")}
									className="font-bold text-[#2e7d32] hover:text-[#2e7d32] text-left transition-colors"
								>
									Health Boxes
								</button>
							</li>
							<li>
								<button
									onClick={() => handleNavCategory("premium")}
									className="hover:text-[#2e7d32] text-left transition-colors"
								>
									Premium Produce
								</button>
							</li>
							<li>
								<button
									onClick={() => handleNavCategory("ready")}
									className="hover:text-[#2e7d32] text-left transition-colors"
								>
									Ready to Eat
								</button>
							</li>
							<li>
								<button
									onClick={() =>
										handleNavCategory("immunity")
									}
									className="hover:text-[#2e7d32] text-left transition-colors"
								>
									Immunity Picks
								</button>
							</li>
						</ul>
					</div>

					{/* Customer Support Column */}
					<div className="space-y-3">
						<h4 className="font-extrabold text-[10px] text-gray-400 uppercase tracking-widest">
							CUSTOMER SUPPORT
						</h4>
						<ul className="space-y-2 font-medium text-gray-700">
							<li>
								<button
									onClick={() =>
										onOpenPageModal(
											"About UPGRADE MANDI",
											"Upgrade Mandi is Nagpur's premier AI-curated fresh produce service. Sourced directly from Maharashtra farm orchards, our zero-pesticide veggies and daily health boxes undergo overnight quality verification for 9 AM – 12 PM next-morning doorstep delivery.",
										)
									}
									className="hover:text-[#2e7d32] text-left transition-colors"
								>
									About UPGRADE MANDI
								</button>
							</li>
							<li>
								<button
									onClick={() =>
										onOpenPageModal(
											"Contact Us",
											"Have questions about your order or daily harvest slots? Reach Nagpur customer support at support@upgrademandi.com or call +91 712 234 5678 (Mon-Sat, 7 AM - 9 PM).",
										)
									}
									className="hover:text-[#2e7d32] text-left transition-colors"
								>
									Contact Us
								</button>
							</li>
							<li>
								<button
									onClick={() =>
										onOpenPageModal(
											"Frequently Asked Questions",
											"Q: How does next-morning delivery work?\nA: Place your order before 6:00 PM. Our team harvests and sorts produce overnight for delivery between 9:00 AM and 12:00 PM next morning.\n\nQ: Are the health boxes customizable?\nA: Yes! Use our AI Nutritionist Assistant to filter produce based on your specific health goals.",
										)
									}
									className="hover:text-[#2e7d32] text-left transition-colors"
								>
									FAQs
								</button>
							</li>
							<li>
								<button
									onClick={() =>
										onOpenPageModal(
											"Delivery Information",
											"Upgrade Mandi operates on a Next-Morning Harvest Delivery model in Nagpur.\n\nCutoff Time: 6:00 PM Daily\nDelivery Window: 9:00 AM – 12:00 PM Next Morning\nService Areas: Dharampeth, Gokulpeth, Khamla, Civil Lines, Ramdaspeth, and surrounding areas.",
										)
									}
									className="hover:text-[#2e7d32] text-left transition-colors"
								>
									Delivery Information
								</button>
							</li>
							<li>
								<button
									onClick={() => {
										if (onOpenOrdersModal) {
											onOpenOrdersModal();
										} else if (onOpenAccountModal) {
											onOpenAccountModal();
										} else {
											onOpenPageModal(
												"Order Tracking",
												"Open My Account -> My Orders to view live logistics tracking.",
											);
										}
									}}
									className="font-bold text-[#2e7d32] hover:text-[#2e7d32] text-left transition-colors"
								>
									Order Tracking
								</button>
							</li>
							<li>
								<button
									onClick={() => {
										if (onOpenAccountModal) {
											onOpenAccountModal();
										} else {
											onOpenPageModal(
												"My Account",
												"Manage your profile, saved addresses, and active orders.",
											);
										}
									}}
									className="hover:text-[#2e7d32] text-left transition-colors"
								>
									My Account
								</button>
							</li>
						</ul>
					</div>

					{/* Social & Stay Connected Column */}
					<div className="space-y-3">
						<h4 className="font-extrabold text-[10px] text-gray-400 uppercase tracking-widest">
							STAY CONNECTED
						</h4>
						<p className="font-medium text-[11px] text-gray-500 leading-relaxed">
							Follow Upgrade Mandi for fresh harvest picks, health
							tips & daily offers in Nagpur.
						</p>
						<div className="flex items-center gap-3">
							<button
								onClick={() =>
									onOpenPageModal(
										"Scan QR Code",
										"Scan this QR code with your mobile camera to instantly open Upgrade Mandi or share with family across Nagpur.",
									)
								}
								className="flex justify-center items-center bg-gray-100 hover:bg-[#2e7d32] shadow-xs rounded-xl w-10 h-10 text-gray-700 hover:text-white transition-colors"
								title="Scan QR Code"
								aria-label="Scan QR Code"
							>
								<span className="text-lg material-symbols-outlined">
									qr_code_2
								</span>
							</button>

							<button
								onClick={onShare}
								className="flex justify-center items-center bg-gray-100 hover:bg-[#2e7d32] shadow-xs rounded-xl w-10 h-10 text-gray-700 hover:text-white transition-colors"
								title="Share Upgrade Mandi App"
								aria-label="Share Upgrade Mandi App"
							>
								<span className="text-lg material-symbols-outlined">
									share
								</span>
							</button>
						</div>
					</div>

					{/* App Download Column */}
					<div className="space-y-3">
						<h4 className="font-extrabold text-[10px] text-gray-400 uppercase tracking-widest">
							GET THE MOBILE APP
						</h4>
						<p className="font-medium text-[11px] text-gray-500">
							Shop smarter. Track your fresh delivery in real
							time.
						</p>
						<div className="space-y-2">
							<button
								onClick={() => {
									if (onOpenAppStoreModal) {
										onOpenAppStoreModal("android");
									} else {
										onOpenPageModal(
											"Google Play Store",
											"Upgrade Mandi Android App coming soon to Nagpur! Join our early access list for ₹200 off vouchers.",
										);
									}
								}}
								className="flex items-center gap-2.5 bg-gray-900 hover:bg-black px-3 py-2 rounded-xl w-full text-white text-left transition-colors"
							>
								<span className="text-emerald-400 text-xl material-symbols-outlined">
									android
								</span>
								<div>
									<div className="font-medium text-[9px] text-gray-400 uppercase leading-none">
										Get it on
									</div>
									<div className="font-bold text-xs leading-tight">
										Google Play
									</div>
								</div>
							</button>

							<button
								onClick={() => {
									if (onOpenAppStoreModal) {
										onOpenAppStoreModal("ios");
									} else {
										onOpenPageModal(
											"Apple App Store",
											"Upgrade Mandi iOS App coming soon to Nagpur! Join our early access list for ₹200 off vouchers.",
										);
									}
								}}
								className="flex items-center gap-2.5 bg-gray-900 hover:bg-black px-3 py-2 rounded-xl w-full text-white text-left transition-colors"
							>
								<span className="text-amber-400 text-xl material-symbols-outlined">
									apple
								</span>
								<div>
									<div className="font-medium text-[9px] text-gray-400 uppercase leading-none">
										Download on the
									</div>
									<div className="font-bold text-xs leading-tight">
										App Store
									</div>
								</div>
							</button>
						</div>
					</div>
				</div>

				{/* FOOTER HERO CARD */}
				<div className="flex md:flex-row flex-col justify-between items-center gap-4 bg-linear-to-br from-[#2e7d32] to-[#1b5e20] shadow-lg p-6 rounded-3xl text-white">
					<div className="space-y-1 md:text-left text-center">
						<h4 className="font-heading font-black text-lg tracking-tight">
							"Freshness isn't a promise. It's our process."
						</h4>
						<p className="font-medium text-emerald-100 text-xs">
							Selected from today's harvest. Sorted overnight. At
							your doorstep tomorrow morning.
						</p>
					</div>
					<button
						onClick={handleNavShop}
						className="bg-white hover:bg-emerald-50 shadow-md px-6 py-3 rounded-full font-black text-[#2e7d32] text-xs transition-all cursor-pointer shrink-0 card-interaction"
					>
						SHOP FRESH PRODUCE
					</button>
				</div>

				{/* H. LEGAL AREA & BOTTOM ROW */}
				<div className="flex sm:flex-row flex-col justify-between items-center gap-3 pt-4 border-gray-100 border-t text-gray-500 text-xs">
					<div className="flex items-center gap-4 font-semibold text-[11px]">
						<button
							onClick={() =>
								onOpenPageModal(
									"Terms of Service",
									"UPGRADE MANDI TERMS OF SERVICE\n\n1. Next-Morning Delivery: Orders placed before 6:00 PM are harvested & delivered between 9:00 AM and 12:00 PM next morning across serviceable Nagpur pincodes.\n2. Freshness Guarantee: If any item does not meet our 98% freshness score, report within 12 hours for instant refund or replacement.\n3. Zero-Pesticide Commitment: All produce is verified by agricultural batch testing.",
								)
							}
							className="hover:text-[#2e7d32] transition-colors"
						>
							Terms of Service
						</button>
						<span>•</span>
						<button
							onClick={() =>
								onOpenPageModal(
									"Privacy Policy",
									"UPGRADE MANDI PRIVACY POLICY\n\n1. Data Protection: Your contact information & delivery address in Nagpur are used strictly for order fulfillment and delivery logistics.\n2. Security: We do not store financial card credentials.\n3. Communication: Order updates are sent via WhatsApp/SMS.",
								)
							}
							className="hover:text-[#2e7d32] transition-colors"
						>
							Privacy Policy
						</button>
					</div>

					<p className="font-bold text-[11px] text-gray-400">
						© 2026 UPGRADE MANDI. All rights reserved.
					</p>
				</div>
			</div>
		</footer>
	);
};
