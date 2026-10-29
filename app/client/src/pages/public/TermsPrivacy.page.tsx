import { AppRoutes } from "@/src/pages/router/route";
import { useState } from "react";
import { useLocation } from "react-router-dom";

interface PolicySectionItem {
	id: number;
	title: string;
	description?: string;
	points?: string[];
}

const TERMS_SECTIONS: PolicySectionItem[] = [
	{
		id: 1,
		title: "Service Scope & Nagpur Operating Area",
		description:
			'Upgrade Mandi ("we", "our", or "us") provides overnight harvest compilation, quality sorting, and morning doorstep delivery of fruits, vegetables, and wellness health boxes exclusively within serviceable municipal limits and pincodes across Nagpur, Maharashtra.',
	},
	{
		id: 2,
		title: "6:00 PM Order Cutoff & Next-Morning Harvest Window",
		description: "To uphold our hyper-fresh 15-Hour farm-to-table model:",
		points: [
			"Orders placed before 6:00 PM IST will be harvested overnight and delivered between 9:00 AM and 12:00 PM the following morning.",
			"Orders placed after 6:00 PM IST will automatically enter the subsequent night's harvest schedule.",
			"Customers may cancel or adjust delivery addresses freely up until the 6:00 PM daily cutoff.",
		],
	},
	{
		id: 3,
		title: "The Upgrade Standard & Freshness Guarantee",
		description:
			"All produce is pesticide-screened and ozonated. In the unlikely scenario that any produce item arrives bruised, spoiled, or unsatisfactory, you are entitled to a 100% refund credit or replacement upon notifying us through the app or support within 24 hours of delivery.",
	},
	{
		id: 4,
		title: "Pricing, Weight Adjustments & Payments",
		description:
			"Fresh agricultural items naturally vary slightly in individual piece weight. We calibrate scales with high precision to ensure delivered weights meet or exceed stated values. We accept UPI, debit/credit cards, and Cash on Delivery. Prices shown are inclusive of applicable goods and services taxes.",
	},
	{
		id: 5,
		title: "Customer Code of Conduct",
		description:
			"Users agree to provide accurate address and contact information to allow delivery partners to complete morning drop-offs seamlessly. Refusal of verified Cash on Delivery orders without valid cause may lead to account restrictions.",
	},
];

const PRIVACY_SECTIONS: PolicySectionItem[] = [
	{
		id: 1,
		title: "Information We Collect",
		description: "To fulfill farm deliveries in Nagpur, we collect:",
		points: [
			"Basic Profile: Name, mobile telephone number, and email.",
			"Delivery Addresses: House number, apartment name, street area, landmark, and pincode.",
			"Order History & Preferences: Past produce items, health boxes, and dietary preferences for AI nutrition assistance.",
		],
	},
	{
		id: 2,
		title: "How Your Information Is Used",
		description:
			"Your information is strictly used for order processing, logistics routing for morning delivery, real-time SMS/WhatsApp order status alerts, and generating accurate invoices. We do not sell or monetize personal data to third-party ad networks.",
	},
	{
		id: 3,
		title: "Financial Security & Payment Gateways",
		description:
			"All online transactions are processed through RBI-authorized, PCI-DSS compliant secure payment gateways. Upgrade Mandi never stores your sensitive CVV numbers or banking passwords on its servers.",
	},
	{
		id: 4,
		title: "Your Data Rights & Deletion",
		description:
			"You have full control over your saved addresses and notifications. You can request account data export or permanent deletion at any time by contacting privacy@upgrademandi.com.",
	},
];

export function TermsPrivacyPage() {
	const location = useLocation();
	const initialTab =
		location.pathname === AppRoutes.privacy ? "privacy" : "terms";
	const [activeTab, setActiveTab] = useState<"terms" | "privacy">(initialTab);

	return (
		<div className="space-y-10 mx-auto py-4 max-w-5xl animate-fade-in">
			{/* Hero Banner */}
			<div className="space-y-4 bg-linear-to-br from-[#123115] via-[#1c381e] to-[#254d28] shadow-xl p-8 sm:p-10 rounded-3xl text-white">
				<div className="inline-flex items-center gap-2 bg-emerald-500/20 px-3.5 py-1 border border-emerald-500/30 rounded-full font-black text-emerald-300 text-xs uppercase tracking-wide">
					<span className="text-sm material-symbols-outlined">
						verified_user
					</span>
					<span>Legal, Compliance & User Trust</span>
				</div>
				<h1 className="font-heading font-black text-2xl sm:text-4xl tracking-tight">
					Transparency and Trust at Upgrade Mandi
				</h1>
				<p className="max-w-2xl font-medium text-emerald-100/90 text-xs sm:text-sm leading-relaxed">
					Clear terms, fair farmer practices, guaranteed product
					quality, and strict data privacy standards for all Nagpur
					residents.
				</p>
			</div>

			{/* Tab Switcher */}
			<div className="flex bg-gray-100/90 shadow-inner mx-auto p-1.5 rounded-2xl max-w-md">
				<button
					onClick={() => setActiveTab("terms")}
					className={`flex-1 py-3 rounded-xl text-xs sm:text-sm font-black transition-all ${
						activeTab === "terms"
							? "bg-white text-gray-900 shadow-xs"
							: "text-gray-500 hover:text-gray-900"
					}`}
				>
					Terms & Conditions
				</button>
				<button
					onClick={() => setActiveTab("privacy")}
					className={`flex-1 py-3 rounded-xl text-xs sm:text-sm font-black transition-all ${
						activeTab === "privacy"
							? "bg-white text-gray-900 shadow-xs"
							: "text-gray-500 hover:text-gray-900"
					}`}
				>
					Privacy Policy
				</button>
			</div>

			{/* Content Body */}
			<div className="bg-white shadow-xs p-6 sm:p-10 border border-gray-200/80 rounded-3xl">
				{activeTab === "terms" ? (
					<div className="space-y-8 font-medium text-gray-700 text-xs sm:text-sm leading-relaxed">
						<div className="pb-4 border-gray-100 border-b">
							<span className="font-extrabold text-[#2e7d32] text-[10px] uppercase tracking-widest">
								Effective Date: October 2026
							</span>
							<h2 className="pt-1 font-heading font-black text-gray-900 text-xl sm:text-2xl">
								Upgrade Mandi Terms of Service
							</h2>
							<p className="pt-1 text-gray-500 text-xs">
								Please review these terms governing your
								purchase and delivery of fresh produce in
								Nagpur.
							</p>
						</div>

						{TERMS_SECTIONS.map((section) => (
							<section key={section.id} className="space-y-2">
								<h3 className="flex items-center gap-2 font-extrabold text-gray-900 text-base">
									<span className="flex justify-center items-center bg-emerald-100 rounded-full w-6 h-6 font-black text-[#2e7d32] text-xs">
										{section.id}
									</span>
									<span>{section.title}</span>
								</h3>
								{section.description && (
									<p className="pl-8 text-gray-600">
										{section.description}
									</p>
								)}
								{section.points &&
									section.points.length > 0 && (
										<ul className="space-y-1.5 pl-10 text-gray-600 text-xs list-disc list-inside">
											{section.points.map((pt, idx) => (
												<li key={idx}>{pt}</li>
											))}
										</ul>
									)}
							</section>
						))}
					</div>
				) : (
					<div className="space-y-8 font-medium text-gray-700 text-xs sm:text-sm leading-relaxed">
						<div className="pb-4 border-gray-100 border-b">
							<span className="font-extrabold text-[#2e7d32] text-[10px] uppercase tracking-widest">
								Effective Date: October 2026
							</span>
							<h2 className="pt-1 font-heading font-black text-gray-900 text-xl sm:text-2xl">
								Upgrade Mandi Privacy Policy
							</h2>
							<p className="pt-1 text-gray-500 text-xs">
								Learn how we protect and honor your personal
								information and delivery details.
							</p>
						</div>

						{PRIVACY_SECTIONS.map((section) => (
							<section key={section.id} className="space-y-2">
								<h3 className="flex items-center gap-2 font-extrabold text-gray-900 text-base">
									<span className="flex justify-center items-center bg-emerald-100 rounded-full w-6 h-6 font-black text-[#2e7d32] text-xs">
										{section.id}
									</span>
									<span>{section.title}</span>
								</h3>
								{section.description && (
									<p className="pl-8 text-gray-600">
										{section.description}
									</p>
								)}
								{section.points &&
									section.points.length > 0 && (
										<ul className="space-y-1 pl-10 text-gray-600 text-xs list-disc list-inside">
											{section.points.map((pt, idx) => (
												<li key={idx}>{pt}</li>
											))}
										</ul>
									)}
							</section>
						))}
					</div>
				)}
			</div>

			{/* Contact legal box */}
			<div className="space-y-1 bg-gray-50 p-5 border border-gray-200 rounded-2xl text-xs text-center">
				<p className="font-extrabold text-gray-800">
					Have questions regarding our policies or local agricultural
					compliance?
				</p>
				<p className="text-gray-500">
					Write to our legal & compliance desk at{" "}
					<a
						href="mailto:legal@upgrademandi.com"
						className="font-bold text-[#2e7d32] hover:underline"
					>
						legal@upgrademandi.com
					</a>
				</p>
			</div>
		</div>
	);
}
