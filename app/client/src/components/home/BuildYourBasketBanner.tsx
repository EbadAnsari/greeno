import { Leaf } from "lucide-react";

export function BuildYourBasketBanner() {
	return (
		<div className="relative flex justify-between items-center gap-2 bg-linear-to-r from-[#F0F7E6] via-[#EBF5DD] to-[#F4FAEC] px-3.5 py-2.5 border border-[#E0EBD2] rounded-2xl overflow-hidden">
			<div className="z-10 flex-1 min-w-0">
				<div className="flex items-center gap-1.5">
					<h1 className="font-sans font-extrabold text-[#164A09] text-[19px] min-[390px]:text-[21px] leading-tight tracking-tight">
						Build Your Basket
					</h1>
					<Leaf
						className="fill-[#4B911D]/70 w-4 h-4 text-[#4B911D] shrink-0"
						aria-hidden="true"
					/>
				</div>
				<p className="mt-0.5 max-w-53.75 text-[#3E4C31] text-[11px] min-[390px]:text-[11.5px] leading-snug">
					Choose products, set your budget and build your own basket.
				</p>
			</div>

			<div className="flex justify-center items-center w-24 min-[390px]:w-28 aspect-4/3 shrink-0">
				<img
					src="/banners/banner_basket_wicker.webp"
					alt="Fresh woven harvest basket"
					loading="eager"
					fetchPriority="high"
					className="w-full h-full object-contain"
				/>
			</div>
		</div>
	);
}
