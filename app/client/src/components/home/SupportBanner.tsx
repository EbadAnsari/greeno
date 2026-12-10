import { Headset, MessageCircle, PhoneCall } from "lucide-react";

interface SupportBannerProps {
	onWhatsApp?: () => void;
	onCall?: () => void;
}

export function SupportBanner({ onWhatsApp, onCall }: SupportBannerProps) {
	return (
		<section className="relative mb-8 overflow-hidden rounded-3xl border border-neutral-200/90 bg-linear-to-r from-white via-[#fafcf6] to-[#f1f6e8] px-5 py-5 shadow-sm sm:px-8 sm:py-6">
			{/* Subtle soft ambient glow & gentle acoustic/connection arcs */}
			<div
				aria-hidden="true"
				className="pointer-events-none -right-12 -top-12 absolute h-52 w-52 rounded-full bg-primary/8 blur-3xl"
			/>
			<svg
				aria-hidden="true"
				viewBox="0 0 1200 180"
				fill="none"
				preserveAspectRatio="none"
				className="pointer-events-none absolute inset-0 h-full w-full"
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

			<div className="relative z-10 flex flex-col gap-5 md:flex-row md:items-center md:justify-between md:gap-8">
				{/* Left: Concierge medallion + copy */}
				<div className="flex items-start gap-4 sm:items-center">
					<div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#eaf4e4] text-primary ring-1 ring-[#cde2c1] sm:h-14 sm:w-14">
						<Headset className="h-6 w-6 sm:h-7 sm:w-7" />
						<span
							aria-hidden="true"
							className="absolute -right-1 -top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-white shadow-xs"
						>
							<span className="h-2 w-2 rounded-full bg-emerald-500" />
						</span>
					</div>

					<div className="min-w-0">
						<span className="mb-1 inline-block text-[11px] font-bold uppercase tracking-wider text-primary">
							Direct Customer Support
						</span>
						<h2 className="font-heading text-xl font-extrabold tracking-tight text-neutral-900 sm:text-2xl">
							We’re Here to Help
						</h2>
						<p className="mt-0.5 text-sm text-neutral-600 sm:text-base">
							Have a question? Connect with our team.
						</p>
					</div>
				</div>

				{/* Right: Paired contact pills */}
				<div className="grid grid-cols-2 gap-3 sm:flex sm:shrink-0 sm:items-center">
					<button
						type="button"
						data-action="WhatsApp Us"
						onClick={onWhatsApp}
						className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#16a34a] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:bg-[#15803d] hover:shadow-md active:scale-[0.98]"
					>
						<MessageCircle className="h-4 w-4 shrink-0" />
						<span>WhatsApp Us</span>
					</button>

					<button
						type="button"
						data-action="Call Us"
						onClick={onCall}
						className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-neutral-300 bg-white px-5 py-2.5 text-sm font-bold text-neutral-900 shadow-xs transition-all duration-200 hover:border-primary/40 hover:bg-[#f4f8ee] active:scale-[0.98]"
					>
						<PhoneCall className="h-4 w-4 shrink-0 text-primary" />
						<span>Call Us</span>
					</button>
				</div>
			</div>
		</section>
	);
}
