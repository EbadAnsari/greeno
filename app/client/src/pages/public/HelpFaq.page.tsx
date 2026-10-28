import { useState } from "react";

interface FAQItem {
	id: string;
	question: string;
	answer: string;
	category:
		| "Delivery"
		| "Quality"
		| "Orders & Payments"
		| "Boxes & Subscriptions"
		| "Farmers & Sourcing";
}

const FAQS: FAQItem[] = [
	{
		id: "del-1",
		category: "Delivery",
		question: "When will my produce arrive after ordering?",
		answer: "All orders placed before our 6:00 PM cutoff arrive the very next morning between 9:00 AM and 12:00 PM. This schedule ensures vegetables and fruits are harvested overnight, inspected at dawn, and delivered fresh for your day's cooking.",
	},
	{
		id: "del-2",
		category: "Delivery",
		question: "What happens if I place an order after 6:00 PM?",
		answer: "Orders placed after the 6:00 PM cutoff roll forward to the next harvest cycle (day after tomorrow morning). We never hold old produce overnight to fulfill a delayed order—freshness always comes first.",
	},
	{
		id: "del-3",
		category: "Delivery",
		question: "Which areas in Nagpur do you currently deliver to?",
		answer: "We currently deliver daily to Dharampeth, Gokulpeth, Khamla, Civil Lines, Ramdas Peth, Sadar, Shankar Nagar, Pratap Nagar, Bajaj Nagar, Laxmi Nagar, Wardha Road, and Mihan. If your pincode is outside this zone, use our location selector to request early access.",
	},
	{
		id: "del-4",
		category: "Delivery",
		question: "Is there a minimum order amount or delivery charge?",
		answer: "Orders above ₹249 qualify for FREE morning delivery across Nagpur! For orders under ₹249, a nominal ₹29 logistics fee applies to cover cold-chain handling.",
	},
	{
		id: "qual-1",
		category: "Quality",
		question: "What is the Upgrade Standard Guarantee?",
		answer: "The Upgrade Standard means: 0% toxic chemical spray residues, verified overnight harvest, hygienic ozonated surface cleaning, and hand-sorted quality. Every single crate undergoes batch quality checks before dispatch.",
	},
	{
		id: "qual-2",
		category: "Quality",
		question: "What if I receive damaged or unsatisfactory vegetables?",
		answer: "We offer a 100% No-Questions-Asked Freshness Guarantee. If any item fails your quality expectation, simply report it via My Orders or message support within 24 hours of delivery. We will issue an instant refund credit or provide a free replacement in your next morning delivery.",
	},
	{
		id: "qual-3",
		category: "Quality",
		question: "How are the items cleaned and packed?",
		answer: "Items pass through a mild organic ozonated bath that neutralizes external dust and pathogens without breaking produce skins. Everything is packed in reusable breathable bags or ventilated cartons to avoid moisture condensation.",
	},
	{
		id: "ord-1",
		category: "Orders & Payments",
		question: "What payment methods are supported?",
		answer: "We support UPI (Google Pay, PhonePe, Paytm, CRED), Net Banking, major Debit & Credit cards, and Cash on Delivery (COD) for ultimate convenience.",
	},
	{
		id: "ord-2",
		category: "Orders & Payments",
		question: "Can I modify or cancel my order?",
		answer: "You can modify delivery instructions or cancel your order anytime before 6:00 PM on the day you placed it. After 6:00 PM, orders lock because farm harvest dispatches begin immediately.",
	},
	{
		id: "ord-3",
		category: "Orders & Payments",
		question: "How do discount coupons and promo codes work?",
		answer: "Browse active vouchers under My Account -> Offers & Vouchers, copy the coupon code (like FRESH10 or FIRSTORDER), and apply it at the Checkout screen to receive instant percentage discounts.",
	},
	{
		id: "box-1",
		category: "Boxes & Subscriptions",
		question: "What are Health Boxes?",
		answer: "Health Boxes are curated, nutritionist-designed vegetable and fruit assortments tailored for specific dietary goals (e.g., Immunity Booster, Diabetic Friendly, Green Detox, Salad Craver, Family Staple). They save shopping time and come with a bundle discount.",
	},
	{
		id: "box-2",
		category: "Boxes & Subscriptions",
		question: "Can I swap items inside a Health Box?",
		answer: "Yes, you can customize your box items or use our AI Nutritionist Assistant in the app to get tailor-made suggestions matching your family's calorie, diabetic, or regional recipe preferences.",
	},
	{
		id: "farm-1",
		category: "Farmers & Sourcing",
		question: "Where are Upgrade Mandi farms located?",
		answer: "Our partner orchards and farms are situated in the fertile belts around Nagpur, including Kalmeshwar, Katol, Saoner, Wardha borders, and Ramtek. Most farms are within a 40–80 km radius of our central Dharampeth sorting hub.",
	},
	{
		id: "farm-2",
		category: "Farmers & Sourcing",
		question: "How does Upgrade Mandi support local farmers?",
		answer: "By removing tier-1, tier-2, and mandi middle brokers, we pay farmers 30–35% above wholesale market rates directly upon daily harvest collection. Farmers enjoy guaranteed off-take and zero transit spoilage risk.",
	},
];

export function HelpFaqPage() {
	const [activeCategory, setActiveCategory] = useState<string>("All");
	const [searchQuery, setSearchQuery] = useState<string>("");
	const [expandedId, setExpandedId] = useState<string | null>("del-1");

	const categories = [
		"All",
		"Delivery",
		"Quality",
		"Orders & Payments",
		"Boxes & Subscriptions",
		"Farmers & Sourcing",
	];

	const filteredFaqs = FAQS.filter((faq) => {
		const matchesCategory =
			activeCategory === "All" || faq.category === activeCategory;
		const matchesSearch =
			searchQuery.trim() === "" ||
			faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
			faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
		return matchesCategory && matchesSearch;
	});

	return (
		<div className="space-y-10 py-4 animate-fade-in max-w-5xl mx-auto">
			{/* Hero Header & Search */}
			<div className="bg-linear-to-br from-[#123115] via-[#1c381e] to-[#254d28] rounded-3xl p-8 sm:p-12 text-white shadow-xl space-y-6 text-center">
				<div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-3.5 py-1 rounded-full text-xs font-black tracking-wide uppercase">
					<span>💡</span>
					<span>Knowledge Base & Support</span>
				</div>
				<div className="space-y-2 max-w-2xl mx-auto">
					<h1 className="text-3xl sm:text-4xl font-black font-heading tracking-tight">
						How can we help you today?
					</h1>
					<p className="text-xs sm:text-sm text-emerald-100/90 font-medium">
						Find fast answers to questions regarding our 6:00 PM
						cutoff, morning deliveries in Nagpur, produce quality
						guarantees, and order support.
					</p>
				</div>

				{/* Search Input */}
				<div className="max-w-xl mx-auto relative">
					<span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl">
						search
					</span>
					<input
						type="text"
						value={searchQuery}
						onChange={(e) => setSearchQuery(e.target.value)}
						placeholder="Search answers (e.g. cutoff, refund, Nagpur areas, payment)..."
						className="w-full bg-white text-gray-900 pl-12 pr-4 py-3.5 rounded-2xl text-xs sm:text-sm font-medium shadow-md focus:outline-hidden focus:ring-2 focus:ring-emerald-400 placeholder:text-gray-400"
					/>
					{searchQuery && (
						<button
							onClick={() => setSearchQuery("")}
							className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xs font-bold"
						>
							Clear
						</button>
					)}
				</div>
			</div>

			{/* Category Filter Pills */}
			<div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
				{categories.map((cat) => (
					<button
						key={cat}
						onClick={() => setActiveCategory(cat)}
						className={`px-4 py-2 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all ${
							activeCategory === cat
								? "bg-[#2e7d32] text-white shadow-xs scale-102"
								: "bg-white text-gray-700 border border-gray-200/80 hover:bg-gray-50"
						}`}
					>
						{cat}
					</button>
				))}
			</div>

			{/* FAQ Accordion List */}
			<div className="space-y-3">
				{filteredFaqs.length === 0 ? (
					<div className="bg-white rounded-2xl p-10 text-center border border-gray-200 space-y-3">
						<span className="material-symbols-outlined text-4xl text-gray-300">
							search_off
						</span>
						<h3 className="font-bold text-gray-900 text-sm">
							No matching questions found
						</h3>
						<p className="text-xs text-gray-500 max-w-sm mx-auto">
							Try adjusting your keywords or reach out directly to
							our Nagpur support desk below.
						</p>
						<button
							onClick={() => {
								setSearchQuery("");
								setActiveCategory("All");
							}}
							className="text-xs font-bold text-[#2e7d32] hover:underline"
						>
							Reset filters
						</button>
					</div>
				) : (
					filteredFaqs.map((faq) => {
						const isOpen = expandedId === faq.id;
						return (
							<div
								key={faq.id}
								className={`bg-white rounded-2xl border transition-all shadow-xs ${
									isOpen
										? "border-emerald-300 ring-1 ring-emerald-200/50"
										: "border-gray-200/80 hover:border-gray-300"
								}`}
							>
								<button
									onClick={() =>
										setExpandedId(isOpen ? null : faq.id)
									}
									className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 font-extrabold text-xs sm:text-sm text-gray-900 cursor-pointer"
								>
									<span className="flex items-center gap-2.5">
										<span className="text-[10px] font-black uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100 shrink-0">
											{faq.category}
										</span>
										<span>{faq.question}</span>
									</span>
									<span
										className={`material-symbols-outlined text-xl text-gray-400 transition-transform duration-200 shrink-0 ${
											isOpen
												? "rotate-180 text-[#2e7d32]"
												: ""
										}`}
									>
										expand_more
									</span>
								</button>

								{isOpen && (
									<div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-gray-600 font-medium leading-relaxed border-t border-gray-100 bg-emerald-50/20 rounded-b-2xl">
										{faq.answer}
									</div>
								)}
							</div>
						);
					})
				)}
			</div>

			{/* Contact & Support Grid */}
			<div className="bg-white rounded-3xl p-6 sm:p-8 border border-emerald-200 shadow-sm space-y-6">
				<div className="space-y-1">
					<span className="text-xs font-black uppercase tracking-wider text-[#2e7d32]">
						Customer Happiness Team
					</span>
					<h3 className="text-xl font-black font-heading text-gray-900">
						Still have questions? We're right here in Nagpur.
					</h3>
					<p className="text-xs text-gray-500 font-medium">
						Our support desk is open every day from 7:00 AM to 9:00
						PM IST.
					</p>
				</div>

				<div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
					<div className="bg-gray-50 border border-gray-100 rounded-2xl p-4 space-y-2">
						<div className="w-9 h-9 rounded-xl bg-emerald-100 text-[#2e7d32] flex items-center justify-center">
							<span className="material-symbols-outlined text-lg">
								mail
							</span>
						</div>
						<div className="font-extrabold text-gray-900">
							Email Support
						</div>
						<div className="text-[11px] text-gray-500">
							Fast response within 2 hours
						</div>
						<a
							href="mailto:support@upgrademandi.com"
							className="font-bold text-[#2e7d32] hover:underline block pt-1"
						>
							support@upgrademandi.com
						</a>
					</div>

					<div className="bg-gray-50 border border-gray-100 rounded-2xl p-4 space-y-2">
						<div className="w-9 h-9 rounded-xl bg-emerald-100 text-[#2e7d32] flex items-center justify-center">
							<span className="material-symbols-outlined text-lg">
								call
							</span>
						</div>
						<div className="font-extrabold text-gray-900">
							Phone Helpline
						</div>
						<div className="text-[11px] text-gray-500">
							Mon - Sun: 7 AM - 9 PM
						</div>
						<a
							href="tel:+917122345678"
							className="font-bold text-[#2e7d32] hover:underline block pt-1"
						>
							+91 712 234 5678
						</a>
					</div>

					<div className="bg-gray-50 border border-gray-100 rounded-2xl p-4 space-y-2">
						<div className="w-9 h-9 rounded-xl bg-emerald-100 text-[#2e7d32] flex items-center justify-center">
							<span className="material-symbols-outlined text-lg">
								location_on
							</span>
						</div>
						<div className="font-extrabold text-gray-900">
							Central Hub
						</div>
						<div className="text-[11px] text-gray-500">
							Sorting & Dispatch Center
						</div>
						<div className="font-bold text-gray-800 text-[11px] pt-1">
							Dharampeth Central, Nagpur 440010
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
