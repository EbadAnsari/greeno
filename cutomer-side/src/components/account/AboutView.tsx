import React from "react";

interface AboutViewProps {
  onBack: () => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onBack }) => {
  return (
    <div className="space-y-5 animate-fade-in">
      {/* Top Bar */}
      <div className="flex items-center gap-3 pb-3 border-b border-gray-100">
        <button
          onClick={onBack}
          className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600 transition-colors"
        >
          <span className="material-symbols-outlined text-xl">arrow_back</span>
        </button>
        <div>
          <h2 className="text-base font-extrabold text-gray-900 font-heading">
            About Upgrade Mandi
          </h2>
          <p className="text-xs text-gray-500 font-medium">
            Next-Gen Farm-Fresh Produce Network in Nagpur
          </p>
        </div>
      </div>

      {/* Brand Hero Box */}
      <div className="bg-[#1c381e] text-white rounded-3xl p-5 sm:p-6 space-y-3 relative overflow-hidden shadow-lg">
        <div className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-lg">
            🌱
          </span>
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-400 bg-emerald-950/60 px-2.5 py-1 rounded-full border border-emerald-800">
            Nagpur Farm Network
          </span>
        </div>

        <h3 className="text-lg font-black font-heading leading-tight">
          Redefining How Fresh Produce Reaches Your Table.
        </h3>

        <p className="text-xs text-emerald-100/90 leading-relaxed font-medium">
          Upgrade Mandi was built to eliminate middleman storage delays and deliver 100% pesticide-tested, farm-harvested produce direct to Nagpur homes every morning.
        </p>
      </div>

      {/* The 15-Hour Journey */}
      <div className="bg-white rounded-2xl p-4 border border-gray-200 shadow-xs space-y-3">
        <div className="flex items-center gap-2 pb-2 border-b border-gray-100">
          <span className="material-symbols-outlined text-[#2e7d32] text-xl">
            schedule
          </span>
          <h4 className="font-extrabold text-xs text-gray-900 uppercase tracking-wider">
            THE 15-HOUR FRESHNESS TIMELINE
          </h4>
        </div>

        <div className="space-y-2.5 text-xs">
          <div className="flex items-start gap-3">
            <span className="w-6 h-6 rounded-full bg-emerald-100 text-[#2e7d32] font-black text-[11px] flex items-center justify-center flex-shrink-0">
              1
            </span>
            <div>
              <span className="font-extrabold text-gray-900 block text-[11px]">6:00 PM CUTOFF</span>
              <span className="text-[11px] text-gray-600 font-medium">Customer orders are compiled and sent directly to local farm partners.</span>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="w-6 h-6 rounded-full bg-emerald-100 text-[#2e7d32] font-black text-[11px] flex items-center justify-center flex-shrink-0">
              2
            </span>
            <div>
              <span className="font-extrabold text-gray-900 block text-[11px]">NIGHT HARVEST & CHILLED TRANSPORT</span>
              <span className="text-[11px] text-gray-600 font-medium">Produce is harvested overnight and brought in temperature-controlled vans.</span>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="w-6 h-6 rounded-full bg-emerald-100 text-[#2e7d32] font-black text-[11px] flex items-center justify-center flex-shrink-0">
              3
            </span>
            <div>
              <span className="font-extrabold text-gray-900 block text-[11px]">HYGIENIC SORTING & QUALITY CHECK</span>
              <span className="text-[11px] text-gray-600 font-medium">Items pass the Upgrade Standard inspection and are ozonated/packed.</span>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="w-6 h-6 rounded-full bg-emerald-100 text-[#2e7d32] font-black text-[11px] flex items-center justify-center flex-shrink-0">
              4
            </span>
            <div>
              <span className="font-extrabold text-gray-900 block text-[11px]">9:00 AM – 12:00 PM MORNING RUSH</span>
              <span className="text-[11px] text-gray-600 font-medium">Delivered directly to your kitchen counter ready for cooking.</span>
            </div>
          </div>
        </div>
      </div>

      {/* The Upgrade Standard Guarantees */}
      <div className="grid grid-cols-2 gap-2.5 text-xs">
        <div className="bg-emerald-50/60 border border-emerald-100 rounded-2xl p-3 space-y-1">
          <span className="material-symbols-outlined text-[#2e7d32] text-xl">
            sanitizer
          </span>
          <h5 className="font-extrabold text-gray-900 text-xs">0% Chemical Spray</h5>
          <p className="text-[11px] text-gray-600 font-medium leading-snug">
            All produce is lab-tested for pesticide residue compliance.
          </p>
        </div>

        <div className="bg-emerald-50/60 border border-emerald-100 rounded-2xl p-3 space-y-1">
          <span className="material-symbols-outlined text-[#2e7d32] text-xl">
            agriculture
          </span>
          <h5 className="font-extrabold text-gray-900 text-xs">Fair Farmer Pay</h5>
          <p className="text-[11px] text-gray-600 font-medium leading-snug">
            Direct farmer partnership ensures fair price rewards.
          </p>
        </div>
      </div>
    </div>
  );
};
