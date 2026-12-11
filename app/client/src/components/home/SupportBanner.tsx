import { Headset, MessageCircle, PhoneCall } from "lucide-react";
import { twMerge } from "tailwind-merge";

interface SupportBannerProps {
	onWhatsApp?: () => void;
	onCall?: () => void;
	className?: string;
}

export function SupportBanner({
	onWhatsApp,
	onCall,
	className,
}: SupportBannerProps) {
	return (
		<section
			className={twMerge(
				"relative bg-linear-to-r from-white via-[#fafcf6] to-[#f1f6e8] shadow-sm px-5 sm:px-8 py-5 sm:py-6 border border-neutral-200/90 rounded-3xl overflow-hidden",
				className,
			)}
		>
			{/* Subtle soft ambient glow & gentle acoustic/connection arcs */}
			<div
				aria-hidden="true"
				className="-top-12 -right-12 absolute bg-primary/8 blur-3xl rounded-full w-52 h-52 pointer-events-none"
			/>
			<svg
				aria-hidden="true"
				viewBox="0 0 1200 180"
				fill="none"
				preserveAspectRatio="none"
				className="absolute inset-0 w-full h-full pointer-events-none"
			>
				<circle
					cx="740"
					cy="90"
					r="110"
					stroke="#2e7d32"
					strokeOpacity="0.06"
					strokeWidth="1.5"
				/>
				<circle
					cx="740"
					cy="90"
					r="165"
					stroke="#2e7d32"
					strokeOpacity="0.05"
					strokeWidth="1"
					strokeDasharray="5 7"
				/>
				<path
					d="M420 165 C 580 95, 760 155, 960 75"
					stroke="#7cb342"
					strokeOpacity="0.12"
					strokeWidth="1.5"
				/>
			</svg>

			<div className="z-10 relative flex md:flex-row flex-col md:justify-between md:items-center gap-5 md:gap-8">
				{/* Left: Concierge medallion + copy */}
				<div className="flex items-start sm:items-center gap-4">
					<div className="relative flex justify-center items-center bg-[#eaf4e4] rounded-2xl ring-[#cde2c1] ring-1 w-12 sm:w-14 h-12 sm:h-14 text-primary shrink-0">
						<Headset className="w-6 sm:w-7 h-6 sm:h-7" />
						<span
							aria-hidden="true"
							className="-top-1 -right-1 absolute flex justify-center items-center bg-white shadow-xs rounded-full w-3.5 h-3.5"
						>
							<span className="bg-emerald-500 rounded-full w-2 h-2" />
						</span>
					</div>

					<div className="min-w-0">
						<span className="inline-block mb-1 font-bold text-[11px] text-primary uppercase tracking-wider">
							Direct Customer Support
						</span>
						<h2 className="font-heading font-extrabold text-neutral-900 text-xl sm:text-2xl tracking-tight">
							We’re Here to Help
						</h2>
						<p className="mt-0.5 text-neutral-600 text-sm sm:text-base">
							Have a question? Connect with our team.
						</p>
					</div>
				</div>

				{/* Right: Paired contact pills */}
				<div className="sm:flex sm:items-center gap-3 grid grid-cols-2 sm:shrink-0">
					<button
						type="button"
						data-action="WhatsApp Us"
						onClick={onWhatsApp}
						className="inline-flex justify-center items-center gap-2 bg-[#16a34a] hover:bg-[#15803d] shadow-sm hover:shadow-md px-5 py-2.5 rounded-full font-bold text-white text-sm active:scale-[0.98] transition-all duration-200 cursor-pointer"
					>
						<MessageCircle className="w-4 h-4 shrink-0" />
						<span>WhatsApp Us</span>
					</button>

					<button
						type="button"
						data-action="Call Us"
						onClick={onCall}
						className="inline-flex justify-center items-center gap-2 bg-white hover:bg-[#f4f8ee] shadow-xs px-5 py-2.5 border border-neutral-300 hover:border-primary/40 rounded-full font-bold text-neutral-900 text-sm active:scale-[0.98] transition-all duration-200 cursor-pointer"
					>
						<PhoneCall className="w-4 h-4 text-primary shrink-0" />
						<span>Call Us</span>
					</button>
				</div>
			</div>
		</section>
	);
}
