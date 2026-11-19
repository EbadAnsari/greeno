import { Flame } from "lucide-react";
import React from "react";

interface OffersProps {
	onClaimOffer: (offerName: string) => void;
}

export const Offers: React.FC<OffersProps> = ({ onClaimOffer }) => {
	return (
		<section className="pb-12">
			<div className="flex items-center gap-3 mb-6 px-6">
				<span className="flex justify-center items-center bg-orange-100 rounded-full w-8 h-8">
					<Flame className="w-4 h-4 text-[#ff9800]" />
				</span>
				<h2 className="font-heading font-extrabold text-gray-900 text-2xl tracking-tight">
					Today's Selection
				</h2>
			</div>

			<div className="flex gap-5 px-6 pb-4 overflow-x-auto no-scrollbar">
				{/* Banner 1: Seasonal Summer Mangoes */}
				<div className="group relative flex flex-col justify-end bg-[#2e7d32] premium-shadow p-7 rounded-[2.2rem] min-w-75 sm:min-w-82.5 aspect-16/10 overflow-hidden text-white shrink-0">
					<div className="z-10 relative">
						<span className="block opacity-85 mb-1.5 font-extrabold text-[11px] uppercase tracking-widest">
							Seasonal
						</span>
						<h3 className="mb-4 font-heading font-extrabold text-2xl leading-tight">
							Summer Mangoes <br />
							<span className="text-green-200">Flat 20% Off</span>
						</h3>
						<button
							onClick={() =>
								onClaimOffer("Summer Mangoes 20% Off")
							}
							className="bg-white hover:bg-gray-100 shadow-sm px-6 py-2.5 rounded-full font-bold text-[#2e7d32] text-sm card-interaction"
						>
							Get Now
						</button>
					</div>
					<div className="-top-10 -right-10 absolute bg-white/10 blur-2xl rounded-full w-48 h-48 group-hover:scale-125 transition-transform"></div>
				</div>

				{/* Banner 2: Exotic Greens BOGO */}
				<div className="group relative flex flex-col justify-end bg-[#ff9800] premium-shadow p-7 rounded-[2.2rem] min-w-75 sm:min-w-82.5 aspect-16/10 overflow-hidden text-white shrink-0">
					<div className="z-10 relative">
						<span className="block opacity-85 mb-1.5 font-extrabold text-[11px] uppercase tracking-widest">
							Daily Fresh
						</span>
						<h3 className="mb-4 font-heading font-extrabold text-2xl leading-tight">
							Exotic Greens <br />
							<span className="text-amber-100">
								Buy 1 Get 1 Free
							</span>
						</h3>
						<button
							onClick={() => onClaimOffer("Exotic Greens BOGO")}
							className="bg-black hover:bg-gray-900 shadow-sm px-6 py-2.5 rounded-full font-bold text-white text-sm card-interaction"
						>
							Claim Offer
						</button>
					</div>
					<div className="-top-10 -right-10 absolute bg-black/10 blur-2xl rounded-full w-48 h-48 group-hover:scale-125 transition-transform"></div>
				</div>

				{/* Banner 3: Organic Citrus Pack */}
				<div className="group relative flex flex-col justify-end bg-gradient-to-br from-teal-800 to-emerald-900 premium-shadow p-7 rounded-[2.2rem] min-w-75 sm:min-w-[330px] aspect-[16/10] overflow-hidden text-white shrink-0">
					<div className="z-10 relative">
						<span className="block opacity-85 mb-1.5 font-extrabold text-[11px] uppercase tracking-widest">
							Immunity Boost
						</span>
						<h3 className="mb-4 font-heading font-extrabold text-2xl leading-tight">
							Vitamin C Boosters <br />
							<span className="text-teal-200">
								15% Off Citrus
							</span>
						</h3>
						<button
							onClick={() =>
								onClaimOffer("Vitamin C Citrus 15% Off")
							}
							className="bg-white hover:bg-gray-100 shadow-sm px-6 py-2.5 rounded-full font-bold text-teal-900 text-sm card-interaction"
						>
							Explore Pack
						</button>
					</div>
					<div className="-top-10 -right-10 absolute bg-teal-400/20 blur-2xl rounded-full w-48 h-48 group-hover:scale-125 transition-transform"></div>
				</div>
			</div>
		</section>
	);
};
