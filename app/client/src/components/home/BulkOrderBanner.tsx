import {
	ArrowRight,
	BadgePercent,
	Boxes,
	PackageCheck,
	Truck,
} from "lucide-react";
import { twMerge } from "tailwind-merge";

interface BulkOrderBannerProps {
	onAction?: () => void;
	className?: string;
}

const BULK_BENEFITS = [
	{ icon: BadgePercent, label: "Better Prices" },
	{ icon: Boxes, label: "Bulk Packs" },
	{ icon: Truck, label: "Reliable Supply" },
];

export function BulkOrderBanner({ onAction, className }: BulkOrderBannerProps) {
	return (
		<section
			className={twMerge(
				"group relative bg-linear-to-r from-[#163b1b] via-[#1d4c23] to-[#26602d] shadow-md border border-[#1d4d23] rounded-3xl overflow-hidden",
				className,
			)}
		>
			{/* Subtle architectural diagonal grid across the dark green canvas */}
			<div
				aria-hidden="true"
				className="absolute inset-0 bg-[repeating-linear-gradient(-45deg,#ffffff_0,#ffffff_1px,transparent_1px,transparent_18px)] opacity-[0.07] pointer-events-none"
			/>

			{/* Soft ambient glows */}
			<div
				aria-hidden="true"
				className="-top-24 right-12 absolute bg-[#a3e635]/15 blur-3xl rounded-full w-72 h-72 pointer-events-none"
			/>
			<div
				aria-hidden="true"
				className="-bottom-24 left-1/3 absolute bg-[#4ade80]/10 blur-3xl rounded-full w-64 h-64 pointer-events-none"
			/>

			{/* Right-side geometric wholesale watermark motif */}
			<svg
				aria-hidden="true"
				viewBox="0 0 360 260"
				fill="none"
				className="hidden md:block top-0 right-0 absolute opacity-[0.12] w-80 h-full pointer-events-none"
			>
				<rect
					x="150"
					y="34"
					width="140"
					height="140"
					rx="24"
					transform="rotate(14 150 34)"
					stroke="#d9f99d"
					strokeWidth="2"
				/>
				<rect
					x="184"
					y="68"
					width="120"
					height="120"
					rx="20"
					transform="rotate(-8 184 68)"
					stroke="#ffffff"
					strokeWidth="1.5"
					strokeDasharray="6 6"
				/>
				<circle
					cx="255"
					cy="135"
					r="95"
					stroke="#bef264"
					strokeWidth="1"
				/>
				<path
					d="M115 215 C 175 165, 245 205, 340 130"
					stroke="#d9f99d"
					strokeWidth="2"
				/>
				<path
					d="M210 112 h52 v44 a6 6 0 0 1-6 6 h-40 a6 6 0 0 1-6-6 Z M204 112 h64 M222 126 h28"
					stroke="#ffffff"
					strokeWidth="2"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
			</svg>

			<div className="z-10 relative flex md:flex-row flex-col md:items-stretch">
				{/* Left light sage showcase stage so the crate image blends seamlessly */}
				<div className="relative flex justify-center items-center bg-[#f4f8eb] px-8 py-6 md:py-7 md:rounded-r-[5rem] md:w-72 lg:w-80 shrink-0">
					<div
						aria-hidden="true"
						className="absolute inset-4 bg-white/70 blur-xl rounded-full pointer-events-none"
					/>
					<img
						src="/banners/bulk-order.png"
						alt="Fresh vegetables in a crate"
						className="relative w-40 md:w-48 object-contain group-hover:scale-105 transition-transform duration-500 mask-[radial-gradient(closest-side,black_70%,transparent_100%)]"
					/>
				</div>

				{/* Right content block: copy, benefits, and CTA grouped tightly together */}
				<div className="flex flex-col flex-1 justify-center px-6 sm:px-10 py-6 sm:py-8">
					<div className="max-w-xl">
						<div className="inline-flex items-center gap-1.5 bg-[#a3e635]/15 mb-2.5 px-3 py-1 border border-[#a3e635]/30 rounded-full font-bold text-[#d9f99d] text-[11px] uppercase tracking-wider">
							<PackageCheck className="w-3.5 h-3.5" />
							<span>Wholesale &amp; Events</span>
						</div>

						<h2 className="mb-1 font-heading font-extrabold text-white text-2xl sm:text-3xl tracking-tight">
							Bulk Order
						</h2>
						<p className="mb-4 text-emerald-100/85 text-sm sm:text-base">
							Buy in larger quantities &amp; save more
						</p>

						<div className="flex flex-wrap items-center gap-x-5 gap-y-2 mb-5 font-semibold text-[#dcfce7] text-xs sm:text-sm">
							{BULK_BENEFITS.map(({ icon: Icon, label }) => (
								<span
									key={label}
									className="inline-flex items-center gap-1.5"
								>
									<Icon className="w-4 h-4 text-[#bef264] shrink-0" />
									<span>{label}</span>
								</span>
							))}
						</div>

						<button
							type="button"
							data-action="Bulk Offers"
							onClick={onAction}
							className="inline-flex items-center gap-2 bg-white hover:bg-[#ecf7dc] shadow-sm hover:shadow-md px-6 py-2.5 rounded-full font-bold text-[#173e1c] text-sm active:scale-[0.98] transition-all duration-200 cursor-pointer"
						>
							<span>Explore Bulk Offers</span>
							<ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 duration-200" />
						</button>
					</div>
				</div>
			</div>
		</section>
	);
}
