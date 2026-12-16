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
			className="flex items-center gap-2.5 md:gap-4 bg-[linear-gradient(155deg,#f1f9e7_65%,#d9f2b7)] shadow-[0_3px_10px_#00000012] hover:shadow-[0_6px_18px_#00000016] p-3.5 md:p-5 rounded-[17px] overflow-hidden transition-shadow"
		>
			<div className="place-items-center grid bg-[#edf8dd] rounded-[10px] w-12.25 md:w-14 h-10 md:h-12 shrink-0">
				<BadgePercent
					className="w-6.5 md:w-7 h-6.5 md:h-7 text-[#287b0b]"
					strokeWidth={1.8}
					aria-hidden="true"
				/>
			</div>

			<div className="flex-1 min-w-0">
				<strong className="block font-bold text-[#151515] text-[17px] md:text-lg leading-snug">
					{title}
				</strong>
				<p className="m-0 mt-0.5 text-[#414541] text-[13px] md:text-sm leading-snug">
					{subtitle}
				</p>
			</div>

			<button
				type="button"
				onClick={onExplore}
				className="bg-[#246c0b] hover:bg-[#1d5809] max-[380px]:p-2.25 px-3.25 md:px-5 py-2.5 rounded-[25px] focus-visible:outline-[#287b0b] focus-visible:outline-2 focus-visible:outline-offset-2 font-bold text-[13px] text-white max-[380px]:text-[11px] md:text-sm whitespace-nowrap transition-colors cursor-pointer shrink-0"
			>
				{ctaLabel}
			</button>
		</section>
	);
}
