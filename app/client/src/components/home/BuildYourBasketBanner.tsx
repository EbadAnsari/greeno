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
				"group relative bg-linear-to-br from-[#f3f8ea] via-[#eaf3d8] to-[#dfecc7] shadow-sm px-6 sm:px-10 py-6 sm:py-8 border border-[#d6e5be] rounded-3xl overflow-hidden",
				className,
			)}
		>
			{/* Subtle organic dot matrix across the background */}
			<div
				aria-hidden="true"
				className="absolute inset-0 bg-[radial-gradient(#7cb342_1px,transparent_1px)] opacity-35 bg-size-[20px_20px] pointer-events-none mask-[linear-gradient(to_right,transparent_5%,black_45%,black_80%,transparent_100%)]"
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

			{/* Flowing botanical wave & accent silhouettes bridging left to right */}
			<svg
				aria-hidden="true"
				viewBox="0 0 1200 260"
				fill="none"
				preserveAspectRatio="none"
				className="absolute inset-0 w-full h-full pointer-events-none"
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

			<div className="z-10 relative flex justify-between items-center gap-6">
				<div className="max-w-lg">
					<div className="inline-flex items-center gap-1.5 bg-white/75 mb-2.5 px-3 py-1 rounded-full ring-[#c5dc9d] ring-1 font-bold text-[11px] text-primary uppercase tracking-wider">
						<Leaf className="w-3 h-3" />
						<span>Custom Fresh Selection</span>
					</div>

					<h2 className="mb-1.5 font-heading font-extrabold text-neutral-900 text-2xl sm:text-3xl tracking-tight">
						Build Your Basket
					</h2>
					<p className="mb-5 text-neutral-700 text-sm sm:text-base">
						{subtitle}
					</p>

					{showAction && (
						<Link
							to={AppRoutes.app.basket.index}
							type="button"
							onClick={onAction}
							className="inline-flex items-center gap-2 bg-primary hover:bg-[#256628] shadow-sm hover:shadow-md px-6 py-2.5 rounded-full font-bold text-white text-sm active:scale-[0.98] transition-all duration-200 cursor-pointer"
						>
							<span>Build My Basket</span>
							<ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 duration-200" />
						</Link>
					)}
				</div>

				<div className="relative shrink-0">
					<div
						aria-hidden="true"
						className="absolute inset-2 bg-white/60 blur-2xl rounded-full pointer-events-none"
					/>
					<img
						src="/banners/build-your-basket.png"
						alt="Fresh fruit and vegetable basket"
						className="relative w-36 sm:w-52 md:w-60 lg:w-72 object-contain group-hover:scale-105 transition-transform duration-500 mask-[radial-gradient(closest-side,black_68%,transparent_100%)]"
					/>
				</div>
			</div>
		</section>
	);
}
