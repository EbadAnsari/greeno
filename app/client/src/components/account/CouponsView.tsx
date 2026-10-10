import React, { useState } from "react";

interface CouponsViewProps {
	onBack: () => void;
	showToast?: (msg: string) => void;
}

interface CouponOffer {
	code: string;
	discountTitle: string;
	description: string;
	minOrder: string;
	badge: string;
	expiry: string;
	tagColor: string;
}

export const COUPON_LIST: CouponOffer[] = [
	{
		code: "UPGRADE20",
		discountTitle: "20% OFF ON HEALTH BOXES",
		description:
			"Get 20% discount on all zero-pesticide daily health boxes.",
		minOrder: "Min order: ₹399",
		badge: "Most Popular",
		expiry: "Valid till end of month",
		tagColor: "bg-emerald-100 text-emerald-800",
	},
	{
		code: "MANGO20",
		discountTitle: "FLAT ₹20 OFF ON ORGANIC FRUITS",
		description:
			"Applicable on naturally ripened Nagpur fruits and berries.",
		minOrder: "Min order: ₹299",
		badge: "Seasonal Offer",
		expiry: "Valid today",
		tagColor: "bg-amber-100 text-amber-800",
	},
	{
		code: "HEALTH10",
		discountTitle: "10% OFF ON ALL GREENS & ROOTS",
		description: "Enjoy 10% instant discount on fresh iron-rich greens.",
		minOrder: "No minimum order",
		badge: "Doctor Approved",
		expiry: "Valid for all members",
		tagColor: "bg-teal-100 text-teal-800",
	},
	{
		code: "FRESH50",
		discountTitle: "FLAT ₹50 OFF ON MEGA BASKET",
		description: "Flat ₹50 savings on large weekly grocery baskets.",
		minOrder: "Min order: ₹499",
		badge: "Nagpur Special",
		expiry: "Valid till Sunday",
		tagColor: "bg-purple-100 text-purple-800",
	},
];

export const CouponsView: React.FC<CouponsViewProps> = ({
	onBack,
	showToast,
}) => {
	const [copiedCode, setCopiedCode] = useState<string | null>(null);

	const handleCopyCode = (code: string) => {
		navigator.clipboard.writeText(code).catch(() => {});
		setCopiedCode(code);
		if (showToast) {
			showToast(`✓ Code ${code} copied! Apply at checkout.`);
		}
		// setTimeout(() => {
		//   setCopiedCode(null);
		// }, 2000);
	};

	return (
		<div className="space-y-5 animate-fade-in">
			{/* Top Bar */}
			<div className="flex items-center gap-3 pb-3 border-gray-100 border-b">
				<button
					onClick={onBack}
					className="flex justify-center items-center bg-gray-100 hover:bg-gray-200 rounded-full w-9 h-9 text-gray-600 transition-colors"
				>
					<span className="text-xl material-symbols-outlined">
						arrow_back
					</span>
				</button>
				<div>
					<h2 className="font-heading font-extrabold text-gray-900 text-base">
						Coupons & Offers
					</h2>
					<p className="font-medium text-gray-500 text-xs">
						Available discounts for your next harvest order
					</p>
				</div>
			</div>

			{/* Coupons Grid */}
			<div className="space-y-3">
				{COUPON_LIST.map((offer) => (
					<div
						key={offer.code}
						className="group relative flex sm:flex-row flex-col justify-between sm:items-center gap-3 bg-white shadow-xs p-4 border border-gray-200 hover:border-emerald-200 rounded-2xl overflow-hidden transition-all"
					>
						{/* Left Accent Bar */}
						<div className="top-0 bottom-0 left-0 absolute bg-[#2e7d32] w-1.5" />

						<div className="space-y-1 pl-2">
							<div className="flex items-center gap-2">
								<span
									className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md uppercase tracking-wider ${offer.tagColor}`}
								>
									{offer.badge}
								</span>
								<span className="font-semibold text-[10px] text-gray-400">
									{offer.minOrder}
								</span>
							</div>

							<h3 className="font-extrabold text-gray-900 text-xs sm:text-sm">
								{offer.discountTitle}
							</h3>

							<p className="font-medium text-gray-500 text-xs leading-relaxed">
								{offer.description}
							</p>

							<p className="flex items-center gap-1 pt-0.5 font-semibold text-[10px] text-gray-400">
								<span className="text-xs material-symbols-outlined">
									schedule
								</span>
								<span>{offer.expiry}</span>
							</p>
						</div>

						{/* Copy Code Box */}
						<div className="flex sm:flex-col justify-between sm:justify-center items-center gap-2 pt-2 sm:pt-0 sm:pl-4 border-gray-200 border-t sm:border-t-0 sm:border-l border-dashed">
							<div className="bg-emerald-50 px-3 py-1.5 border border-emerald-200/80 rounded-xl font-mono font-black text-[#2e7d32] text-xs tracking-wider">
								{offer.code}
							</div>

							<button
								onClick={() => handleCopyCode(offer.code)}
								className="flex items-center gap-1.5 bg-[#2e7d32] hover:bg-[#256828] shadow-xs px-4 py-2 rounded-xl font-bold text-white text-xs transition-all"
							>
								<span className="text-sm material-symbols-outlined">
									{copiedCode === offer.code
										? "check"
										: "content_copy"}
								</span>
								<span>
									{copiedCode === offer.code
										? "Copied!"
										: "COPY CODE"}
								</span>
							</button>
						</div>
					</div>
				))}
			</div>
		</div>
	);
};
