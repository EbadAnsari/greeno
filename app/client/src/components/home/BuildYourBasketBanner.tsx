import { AppRoutes } from "@routes";
import { ArrowRight, Leaf } from "lucide-react";
import { Link } from "react-router-dom";
import { twMerge } from "tailwind-merge";

interface BuildYourBasketBannerProps {
	onAction?: () => void;
	className?: string;
	subtitle?: string;
	showAction?: boolean;
}

export function BuildYourBasketBanner({
	onAction,
	className,
	subtitle = "Your favorites. Your budget. Handpicked fresh to order.",
	showAction = true,
}: BuildYourBasketBannerProps) {
	return (
		<section
			className={twMerge(
				"group relative bg-linear-to-br from-[#f3f8ea] via-[#eaf3d8] to-[#dfecc7] shadow-sm px-5 sm:px-10 py-6 sm:py-8 border border-[#d6e5be] rounded-3xl overflow-hidden",
				className,
			)}
		>
			{/* Subtle organic dot matrix across the background */}
			<div
				aria-hidden="true"
				className="absolute inset-0 bg-[radial-gradient(#7cb342_1px,transparent_1px)] opacity-35 bg-size-[20px_20px] pointer-events-none mask-[radial-gradient(ellipse_at_center,black_30%,transparent_85%)] sm:mask-[linear-gradient(to_right,transparent_5%,black_45%,black_80%,transparent_100%)]"
			/>

			{/* Soft ambient glows */}
			<div
				aria-hidden="true"
				className="-top-16 left-1/3 absolute bg-[#aed581]/25 blur-3xl rounded-full w-64 h-64 pointer-events-none"
			/>
			<div
				aria-hidden="true"
				className="right-1/4 -bottom-20 absolute bg-[#689f38]/15 blur-3xl rounded-full w-72 h-72 pointer-events-none"
			/>

			{/* Mobile botanical waves (proportioned for vertical card layout) */}
			<svg
				aria-hidden="true"
				viewBox="0 0 400 320"
				fill="none"
				preserveAspectRatio="xMidYMid slice"
				className="sm:hidden absolute inset-0 w-full h-full pointer-events-none"
			>
				<path
					d="M-20 230 C 80 175, 190 250, 290 190 C 340 160, 385 175, 420 145"
					stroke="#558b2f"
					strokeOpacity="0.14"
					strokeWidth="2"
					strokeDasharray="6 8"
				/>
				<path
					d="M-10 265 C 110 220, 220 275, 330 225 C 370 205, 400 220, 420 200"
					stroke="#7cb342"
					strokeOpacity="0.16"
					strokeWidth="1.5"
				/>
				<g opacity="0.14" fill="#33691e">
					<path d="M48 44c16-10 34-6 40 6-12 12-30 12-40-6Z" />
					<path d="M320 56c16-6 28 4 30 18-16 6-28-4-30-18Z" />
					<circle cx="72" cy="118" r="3.5" />
					<circle cx="342" cy="126" r="4" />
				</g>
			</svg>

			{/* Flowing botanical wave & accent silhouettes bridging left to right */}
			<svg
				aria-hidden="true"
				viewBox="0 0 1200 260"
				fill="none"
				preserveAspectRatio="xMaxYMid slice"
				className="hidden sm:block absolute inset-0 w-full h-full pointer-events-none"
			>
				<path
					d="M-40 220 C 220 120, 420 260, 720 150 C 920 75, 1080 140, 1240 60"
					stroke="#558b2f"
					strokeOpacity="0.14"
					strokeWidth="2"
					strokeDasharray="6 8"
				/>
				<path
					d="M-20 245 C 280 185, 520 250, 820 165 C 980 120, 1110 170, 1240 115"
					stroke="#7cb342"
					strokeOpacity="0.16"
					strokeWidth="1.5"
				/>
				<path
					d="M360 260 C 480 180, 620 180, 740 260 Z"
					fill="#8bc34a"
					fillOpacity="0.08"
				/>
				{/* Floating minimalist botanical leaf motifs in the middle-right field */}
				<g opacity="0.14" fill="#33691e">
					<path d="M510 54c18-12 38-8 46 6-14 14-34 14-46-6Z" />
					<path d="M598 182c-16-14-14-34 2-46 16 12 18 32-2 46Z" />
					<path d="M715 74c20-6 34 6 36 22-18 8-34-4-36-22Z" />
					<circle cx="645" cy="96" r="5" />
					<circle cx="468" cy="148" r="3.5" />
					<circle cx="772" cy="176" r="4" />
				</g>
				{/* Concentric harvest rings framing the basket */}
				<circle
					cx="1010"
					cy="130"
					r="145"
					stroke="#558b2f"
					strokeOpacity="0.12"
					strokeWidth="1.5"
				/>
				<circle
					cx="1010"
					cy="130"
					r="195"
					stroke="#7cb342"
					strokeOpacity="0.09"
					strokeWidth="1"
					strokeDasharray="4 6"
				/>
			</svg>

			<div className="z-10 relative flex sm:flex-row flex-col-reverse sm:justify-between items-center gap-4 sm:gap-6">
				<div className="z-10 relative flex flex-col items-center sm:items-start w-full sm:w-auto min-w-0 max-w-lg sm:text-left text-center">
					<div className="inline-flex items-center gap-1.5 bg-white/80 mb-2.5 px-3 py-1 rounded-full ring-[#c5dc9d] ring-1 font-bold text-[10px] text-primary sm:text-[11px] uppercase tracking-wider">
						<Leaf className="w-3 h-3 shrink-0" />
						<span>Custom Fresh Selection</span>
					</div>

					<h2 className="mb-1.5 font-heading font-extrabold text-neutral-900 text-2xl md:text-3xl tracking-tight">
						Build Your Basket
					</h2>
					<p
						className={twMerge(
							"sm:max-w-none max-w-md text-neutral-700 text-sm sm:text-base leading-relaxed",
							showAction && "mb-4 sm:mb-5",
						)}
					>
						{subtitle}
					</p>

					{showAction && (
						<Link
							to={AppRoutes.app.basket.index}
							onClick={onAction}
							className="inline-flex justify-center items-center gap-2 bg-primary hover:bg-[#256628] shadow-sm hover:shadow-md px-6 py-2.5 rounded-full w-full sm:w-auto sm:max-w-none max-w-xs font-bold text-white text-sm active:scale-[0.98] transition-all duration-200 cursor-pointer"
						>
							<span>Build My Basket</span>
							<ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 duration-200" />
						</Link>
					)}
				</div>

				<div className="relative flex justify-center items-center shrink-0">
					{/* Concentric harvest rings framing the basket on mobile */}
					<div
						aria-hidden="true"
						className="sm:hidden absolute border border-[#558b2f]/15 rounded-full w-36 h-36 pointer-events-none"
					/>
					<div
						aria-hidden="true"
						className="sm:hidden absolute border border-[#7cb342]/15 border-dashed rounded-full w-48 h-48 pointer-events-none"
					/>
					<div
						aria-hidden="true"
						className="absolute inset-2 bg-white/60 blur-2xl rounded-full pointer-events-none"
					/>
					<img
						src="/banners/banner_basket_wicker.webp"
						alt="Fresh fruit and vegetable basket"
						className="relative w-32 sm:w-36 md:w-44 lg:w-52 object-contain group-hover:scale-105 transition-transform duration-500 mask-[radial-gradient(closest-side,black_68%,transparent_100%)]"
					/>
				</div>
			</div>
		</section>
	);
}
