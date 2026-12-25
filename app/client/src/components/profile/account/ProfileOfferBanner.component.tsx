import { BadgePercent } from "lucide-react";

interface ProfileOfferBannerProps {
	title?: string;
	subtitle?: string;
	ctaLabel?: string;
	onExplore: () => void;
}

export function ProfileOfferBanner({
	title = "Offers & Coupons",
	subtitle = "Discover your available savings",
	ctaLabel = "Explore Offers →",
	onExplore,
}: ProfileOfferBannerProps) {
	return (
		<section
			aria-label={title}
			className="flex items-center gap-2.5 sm:gap-3.5 md:gap-4 bg-linear-to-br from-[#F4FAED] via-[#EEF7E2] to-[#E5F1D4] sm:shadow-xs hover:sm:shadow-sm p-3 sm:px-5 sm:py-3.5 md:px-6 md:py-4 border border-[#E2ECD5] hover:border-[#CFE0B8] rounded-[14px] sm:rounded-2xl overflow-hidden transition-all"
		>
			<div className="place-items-center grid bg-white/85 border border-[#D4E4BC] rounded-lg sm:rounded-xl w-9 sm:w-10 md:w-11 h-9 sm:h-10 md:h-11 shrink-0">
				<BadgePercent
					className="w-4.5 sm:w-5 h-4.5 sm:h-5 text-[#3D7E1C]"
					strokeWidth={1.8}
					aria-hidden="true"
				/>
			</div>

			<div className="flex-1 min-w-0">
				<strong className="block font-sans font-bold text-[#111D07] text-[14px] sm:text-base md:text-lg leading-tight tracking-tight">
					{title}
				</strong>
				<p className="m-0 mt-0.5 font-sans text-[#455139] text-[11px] sm:text-xs md:text-[13px] leading-snug">
					{subtitle}
				</p>
			</div>

			<button
				type="button"
				onClick={onExplore}
				className="inline-flex items-center bg-linear-to-r from-[#589C23] to-[#2F7514] shadow-sm hover:sm:shadow-md hover:brightness-105 px-3 sm:px-4 md:px-5 rounded-full focus-visible:outline-primary focus-visible:outline-2 focus-visible:outline-offset-2 h-7 sm:h-8 md:h-9 font-sans font-semibold text-[10.5px] text-white sm:text-xs md:text-[13px] whitespace-nowrap active:scale-95 transition-all cursor-pointer shrink-0"
			>
				{ctaLabel}
			</button>
		</section>
	);
}
