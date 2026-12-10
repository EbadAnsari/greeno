import { ArrowRight, Leaf } from "lucide-react";

interface BuildYourBasketBannerProps {
	onAction?: () => void;
}

export function BuildYourBasketBanner({ onAction }: BuildYourBasketBannerProps) {
	return (
		<section className="group relative mb-8 overflow-hidden rounded-3xl border border-[#d6e5be] bg-gradient-to-br from-[#f3f8ea] via-[#eaf3d8] to-[#dfecc7] px-6 py-6 shadow-sm sm:px-10 sm:py-8">
			{/* Subtle organic dot matrix across the background */}
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 opacity-35 [background-image:radial-gradient(#7cb342_1px,transparent_1px)] [background-size:20px_20px] [mask-image:linear-gradient(to_right,transparent_5%,black_45%,black_80%,transparent_100%)]"
			/>

			{/* Soft ambient glows */}
			<div
				aria-hidden="true"
				className="pointer-events-none -top-16 left-1/3 absolute h-64 w-64 rounded-full bg-[#aed581]/25 blur-3xl"
			/>
			<div
				aria-hidden="true"
				className="pointer-events-none -bottom-20 right-1/4 absolute h-72 w-72 rounded-full bg-[#689f38]/15 blur-3xl"
			/>

			{/* Flowing botanical wave & accent silhouettes bridging left to right */}
			<svg
				aria-hidden="true"
				viewBox="0 0 1200 260"
				fill="none"
				preserveAspectRatio="none"
				className="pointer-events-none absolute inset-0 h-full w-full"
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

			<div className="relative z-10 flex items-center justify-between gap-6">
				<div className="max-w-lg">
					<div className="mb-2.5 inline-flex items-center gap-1.5 rounded-full bg-white/75 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#2e7d32] ring-1 ring-[#c5dc9d]">
						<Leaf className="h-3 w-3" />
						<span>Custom Fresh Selection</span>
					</div>

					<h2 className="font-heading mb-1.5 text-2xl font-extrabold tracking-tight text-neutral-900 sm:text-3xl">
						Build Your Basket
					</h2>
					<p className="mb-5 text-sm text-neutral-700 sm:text-base">
						Your favorites. Your budget. Handpicked fresh to order.
					</p>

					<button
						type="button"
						onClick={onAction}
						className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#2e7d32] px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:bg-[#256628] hover:shadow-md active:scale-[0.98]"
					>
						<span>Build My Basket</span>
						<ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
					</button>
				</div>

				<div className="relative shrink-0">
					<div
						aria-hidden="true"
						className="pointer-events-none absolute inset-2 rounded-full bg-white/60 blur-2xl"
					/>
					<img
						src="/banners/build-your-basket.png"
						alt="Fresh fruit and vegetable basket"
						className="relative w-36 object-contain transition-transform duration-500 [mask-image:radial-gradient(closest-side,black_68%,transparent_100%)] group-hover:scale-105 sm:w-52 md:w-60 lg:w-72"
					/>
				</div>
			</div>
		</section>
	);
}
