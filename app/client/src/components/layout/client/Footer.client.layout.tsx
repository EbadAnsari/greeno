import { ModalType, useModal } from "@modal";
import { AppRoutes } from "@routes";
import { Apple, Play, QrCode, Share2, Sprout } from "lucide-react";
import { Link } from "react-router-dom";

export function ClientFooter() {
	const { modal } = useModal();

	return (
		<footer className="bg-white border-gray-200/80 border-t w-full text-gray-800">
			<div className="space-y-6 mx-auto px-4 sm:px-6 md:px-8 pt-10 pb-6 max-w-7xl">
				<div className="gap-8 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-[minmax(0,1.6fr)_repeat(3,minmax(0,1fr))]">
					{/* Brand Info */}
					<div className="space-y-3 sm:col-span-3 lg:col-span-1">
						<div className="flex items-center gap-2.5">
							<div className="flex justify-center items-center bg-primary shadow-sm rounded-full w-9 h-9 font-black text-white shrink-0">
								<Sprout className="w-5 h-5" />
							</div>
							<div>
								<h3 className="font-heading font-black text-gray-900 text-xl tracking-tight">
									GREENO
								</h3>
								<p className="font-extrabold text-[11px] text-primary uppercase tracking-wide">
									Fresh today. Healthy tomorrow.
								</p>
							</div>
						</div>
						<p className="max-w-sm font-medium text-gray-600 text-xs leading-relaxed">
							Fresh produce selected from daily harvests,
							carefully sorted overnight and delivered fresh the
							next morning across Nagpur.
						</p>
					</div>

					{/* Customer Support Column */}
					<div className="space-y-3">
						<h4 className="font-extrabold text-[10px] text-gray-400 uppercase tracking-widest">
							CUSTOMER SUPPORT
						</h4>
						<ul className="space-y-2 font-medium text-gray-700 text-xs">
							{[
								{
									label: "About GREENO",
									route: AppRoutes.public.about,
								},
								{
									label: "Help & FAQs",
									route: AppRoutes.public.help,
								},
								{
									label: "Order Tracking",
									route: AppRoutes.app.profile.page("orders"),
								},
								{
									label: "My Account",
									route: AppRoutes.app.profile.index,
								},
							].map(({ label, route }, index) => (
								<li key={index}>
									<Link
										to={route}
										className="block hover:text-primary text-left transition-colors"
									>
										{label}
									</Link>
								</li>
							))}

							<li>
								<button
									onClick={() =>
										modal({
											type: ModalType.Alert,
											title: "Delivery Information",
											description:
												"GREENO operates on a Next-Morning Harvest Delivery model in Nagpur.\n\nCutoff Time: 6:00 PM Daily\nDelivery Window: 9:00 AM – 12:00 PM Next Morning\nService Areas: Dharampeth, Gokulpeth, Khamla, Civil Lines, Ramdaspeth, and surrounding areas.",
											icon: "a-arrow-down",
											successButtonLabel: "Got It",
											variant: "primary",
										})
									}
									className="hover:text-primary text-left transition-colors cursor-pointer"
								>
									Delivery Information
								</button>
							</li>
						</ul>
					</div>

					{/* Social & Stay Connected Column */}
					<div className="space-y-3">
						<h4 className="font-extrabold text-[10px] text-gray-400 uppercase tracking-widest">
							STAY CONNECTED
						</h4>
						<p className="font-medium text-gray-500 text-xs leading-relaxed">
							Follow GREENO for fresh harvest picks, health tips &
							daily offers in Nagpur.
						</p>
						<div className="flex items-center gap-3">
							<button
								onClick={() =>
									modal({
										type: ModalType.Alert,
										title: "Scan QR Code",
										description:
											"Scan this QR code with your mobile camera to instantly open GREENO or share with family across Nagpur.",
										icon: "a-arrow-down",
										successButtonLabel: "Hiii",
										variant: "primary",
									})
								}
								className="flex justify-center items-center bg-gray-100 hover:bg-primary shadow-xs rounded-xl w-10 h-10 text-gray-700 hover:text-white transition-colors cursor-pointer"
								title="Scan QR Code"
								aria-label="Scan QR Code"
							>
								<QrCode className="w-5 h-5" />
							</button>

							<button
								onClick={() => {
									if (navigator.share) {
										navigator
											.share({
												title: "GREENO Nagpur",
												text: "Fresh today, healthy tomorrow. AI-curated groceries delivered to your doorstep in Nagpur!",
												url: window.location.href,
											})
											.catch(() => {});
									} else {
										// TODO
										// showToast("Link copied to clipboard!");
									}
								}}
								className="flex justify-center items-center bg-gray-100 hover:bg-primary shadow-xs rounded-xl w-10 h-10 text-gray-700 hover:text-white transition-colors cursor-pointer"
								title="Share GREENO App"
								aria-label="Share GREENO App"
							>
								<Share2 className="w-5 h-5" />
							</button>
						</div>
					</div>

					{/* App Download Column */}
					<div className="space-y-3">
						<h4 className="font-extrabold text-[10px] text-gray-400 uppercase tracking-widest">
							GET THE MOBILE APP
						</h4>
						<p className="font-medium text-gray-500 text-xs leading-relaxed">
							Shop smarter. Track your fresh delivery in real
							time.
						</p>
						<div className="gap-2 grid grid-cols-2 sm:grid-cols-1 max-w-xs sm:max-w-44">
							<button
								onClick={() =>
									modal({
										type: ModalType.Alert,
										title: "Google Play Store",
										description:
											"GREENO Android App coming soon to Nagpur! Join our early access list for ₹200 off vouchers.",
										icon: "a-arrow-down",
										successButtonLabel: "Hiii",
										variant: "primary",
									})
								}
								className="flex items-center gap-2.5 bg-gray-900 hover:bg-black px-3 py-2 rounded-xl w-full text-white text-left transition-colors cursor-pointer"
							>
								<Play className="fill-emerald-400 w-5 h-5 text-emerald-400 shrink-0" />
								<div className="min-w-0">
									<div className="font-medium text-[9px] text-gray-400 uppercase leading-none whitespace-nowrap">
										Get it on
									</div>
									<div className="font-bold text-xs leading-tight whitespace-nowrap">
										Google Play
									</div>
								</div>
							</button>

							<button
								onClick={() =>
									modal({
										type: ModalType.Alert,
										title: "Apple App Store",
										description:
											"GREENO iOS App coming soon to Nagpur! Join our early access list for ₹200 off vouchers.",
										icon: "a-arrow-down",
										successButtonLabel: "Hiii",
										variant: "primary",
									})
								}
								className="flex items-center gap-2.5 bg-gray-900 hover:bg-black px-3 py-2 rounded-xl w-full text-white text-left transition-colors cursor-pointer"
							>
								<Apple className="w-5 h-5 text-amber-400 shrink-0" />
								<div className="min-w-0">
									<div className="font-medium text-[9px] text-gray-400 uppercase leading-none whitespace-nowrap">
										Download on the
									</div>
									<div className="font-bold text-xs leading-tight whitespace-nowrap">
										App Store
									</div>
								</div>
							</button>
						</div>
					</div>
				</div>

				{/* H. LEGAL AREA & BOTTOM ROW */}
				<div className="flex sm:flex-row flex-col justify-between items-center gap-3 pt-5 border-gray-100 border-t text-gray-500 text-xs">
					<div className="flex items-center gap-4 font-semibold text-[11px]">
						<Link
							to={AppRoutes.public.terms}
							className="hover:text-primary transition-colors"
						>
							Terms of Service
						</Link>
						<span>•</span>
						<Link
							to={AppRoutes.public.privacy}
							className="hover:text-primary transition-colors"
						>
							Privacy Policy
						</Link>
					</div>

					<p className="font-bold text-[11px] text-gray-400">
						© 2026 GREENO. All rights reserved.
					</p>
				</div>
			</div>
		</footer>
	);
}
