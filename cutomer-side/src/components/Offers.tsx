import React from "react";

interface OffersProps {
  onClaimOffer: (offerName: string) => void;
}

export const Offers: React.FC<OffersProps> = ({ onClaimOffer }) => {
  return (
    <section className="pb-12">
      <div className="px-6 mb-6 flex items-center gap-3">
        <span className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center">
          <span className="material-symbols-outlined text-[#ff9800] text-base">
            local_fire_department
          </span>
        </span>
        <h2 className="text-2xl font-extrabold tracking-tight text-gray-900 font-heading">
          Today's Selection
        </h2>
      </div>

      <div className="flex gap-5 overflow-x-auto px-6 pb-4 no-scrollbar">
        {/* Banner 1: Seasonal Summer Mangoes */}
        <div className="min-w-[300px] sm:min-w-[330px] aspect-[16/10] rounded-[2.2rem] bg-[#2e7d32] relative overflow-hidden flex flex-col justify-end p-7 text-white premium-shadow shrink-0 group">
          <div className="relative z-10">
            <span className="text-[11px] font-extrabold uppercase tracking-widest opacity-85 mb-1.5 block">
              Seasonal
            </span>
            <h3 className="text-2xl font-extrabold leading-tight mb-4 font-heading">
              Summer Mangoes <br />
              <span className="text-green-200">Flat 20% Off</span>
            </h3>
            <button
              onClick={() => onClaimOffer("Summer Mangoes 20% Off")}
              className="bg-white hover:bg-gray-100 text-[#2e7d32] px-6 py-2.5 rounded-full font-bold text-sm card-interaction shadow-sm"
            >
              Get Now
            </button>
          </div>
          <div className="absolute -right-10 -top-10 w-48 h-48 bg-white/10 rounded-full blur-2xl group-hover:scale-125 transition-transform"></div>
        </div>

        {/* Banner 2: Exotic Greens BOGO */}
        <div className="min-w-[300px] sm:min-w-[330px] aspect-[16/10] rounded-[2.2rem] bg-[#ff9800] relative overflow-hidden flex flex-col justify-end p-7 text-white premium-shadow shrink-0 group">
          <div className="relative z-10">
            <span className="text-[11px] font-extrabold uppercase tracking-widest opacity-85 mb-1.5 block">
              Daily Fresh
            </span>
            <h3 className="text-2xl font-extrabold leading-tight mb-4 font-heading">
              Exotic Greens <br />
              <span className="text-amber-100">Buy 1 Get 1 Free</span>
            </h3>
            <button
              onClick={() => onClaimOffer("Exotic Greens BOGO")}
              className="bg-black hover:bg-gray-900 text-white px-6 py-2.5 rounded-full font-bold text-sm card-interaction shadow-sm"
            >
              Claim Offer
            </button>
          </div>
          <div className="absolute -right-10 -top-10 w-48 h-48 bg-black/10 rounded-full blur-2xl group-hover:scale-125 transition-transform"></div>
        </div>

        {/* Banner 3: Organic Citrus Pack */}
        <div className="min-w-[300px] sm:min-w-[330px] aspect-[16/10] rounded-[2.2rem] bg-gradient-to-br from-teal-800 to-emerald-900 relative overflow-hidden flex flex-col justify-end p-7 text-white premium-shadow shrink-0 group">
          <div className="relative z-10">
            <span className="text-[11px] font-extrabold uppercase tracking-widest opacity-85 mb-1.5 block">
              Immunity Boost
            </span>
            <h3 className="text-2xl font-extrabold leading-tight mb-4 font-heading">
              Vitamin C Boosters <br />
              <span className="text-teal-200">15% Off Citrus</span>
            </h3>
            <button
              onClick={() => onClaimOffer("Vitamin C Citrus 15% Off")}
              className="bg-white hover:bg-gray-100 text-teal-900 px-6 py-2.5 rounded-full font-bold text-sm card-interaction shadow-sm"
            >
              Explore Pack
            </button>
          </div>
          <div className="absolute -right-10 -top-10 w-48 h-48 bg-teal-400/20 rounded-full blur-2xl group-hover:scale-125 transition-transform"></div>
        </div>
      </div>
    </section>
  );
};
