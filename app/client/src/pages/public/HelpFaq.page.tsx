import { Accordion } from "@components/ui/Accordion.ui";
import { Input } from "@components/ui/Input.ui";
import { Mail, MapPin, Phone, SearchX } from "lucide-react";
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
		question: "What is the Greeno Standard Guarantee?",
		answer: "The Greeno Standard means: 0% toxic chemical spray residues, verified overnight harvest, hygienic ozonated surface cleaning, and hand-sorted quality. Every single crate undergoes batch quality checks before dispatch.",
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
		question: "Where are GREENO farms located?",
		answer: "Our partner orchards and farms are situated in the fertile belts around Nagpur, including Kalmeshwar, Katol, Saoner, Wardha borders, and Ramtek. Most farms are within a 40–80 km radius of our central Dharampeth sorting hub.",
	},
	{
		id: "farm-2",
		category: "Farmers & Sourcing",
		question: "How does GREENO support local farmers?",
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
		<div className="space-y-10 mx-auto animate-fade-in">
			{/* Hero Header & Search */}
			<div className="space-y-6 bg-linear-to-br from-[#123115] via-[#1c381e] to-[#254d28] shadow-xl p-8 sm:p-12 rounded-3xl text-white text-center">
				<div className="inline-flex items-center gap-2 bg-emerald-500/20 px-3.5 py-1 border border-emerald-500/30 rounded-full font-black text-emerald-300 text-xs uppercase tracking-wide">
					<span>💡</span>
					<span>Knowledge Base & Support</span>
				</div>
				<div className="space-y-2 mx-auto max-w-2xl">
					<h1 className="font-heading font-black text-3xl sm:text-4xl tracking-tight">
						How can we help you today?
					</h1>
					<p className="font-medium text-emerald-100/90 text-xs sm:text-sm">
						Find fast answers to questions regarding our 6:00 PM
						cutoff, morning deliveries in Nagpur, produce quality
						guarantees, and order support.
					</p>
				</div>

				{/* Search Input */}
				<div className="relative mx-auto max-w-xl">
					<Input
						type="text"
						prefix="search"
						value={searchQuery}
						onChange={(e) => setSearchQuery(e.target.value)}
						placeholder="Search answers (e.g. cutoff, refund, Nagpur areas, payment)..."
						className="text-black"
					/>
					{searchQuery && (
						<button
							onClick={() => setSearchQuery("")}
							className="top-1/2 right-4 absolute font-bold text-gray-400 hover:text-gray-600 text-xs -translate-y-1/2"
						>
							Clear
						</button>
					)}
				</div>
			</div>

			{/* Category Filter Pills */}
			<div className="flex gap-2 pb-2 overflow-x-auto scrollbar-none">
				{categories.map((cat) => (
					<button
						key={cat}
						onClick={() => setActiveCategory(cat)}
						className={`px-4 py-2 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all ${
							activeCategory === cat
								? "bg-primary text-white shadow-xs scale-102"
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
					<div className="space-y-3 bg-white p-10 border border-gray-200 rounded-2xl text-center">
						<SearchX className="stroke-gray-300" />
						<h3 className="font-bold text-gray-900 text-sm">
							No matching questions found
						</h3>
						<p className="mx-auto max-w-sm text-gray-500 text-xs">
							Try adjusting your keywords or reach out directly to
							our Nagpur support desk below.
						</p>
						<button
							onClick={() => {
								setSearchQuery("");
								setActiveCategory("All");
							}}
							className="font-bold text-primary text-xs hover:underline"
						>
							Reset filters
						</button>
					</div>
				) : (
					filteredFaqs.map((faq) => {
						const isOpen = expandedId === faq.id;
						return (
							<Accordion
								key={faq.id}
								variant="bordered"
								size="lg"
							>
								<Accordion.Title>
									<span className="flex items-center gap-2.5 font-extrabold">
										<span className="bg-emerald-50 px-2 py-0.5 border border-emerald-100 rounded-md font-black text-[10px] text-emerald-800 uppercase tracking-wider shrink-0">
											{faq.category}
										</span>
										<span>{faq.question}</span>
									</span>
								</Accordion.Title>
								<Accordion.Content>
									{faq.answer}
								</Accordion.Content>
							</Accordion>
						);
					})
				)}
			</div>

			{/* Contact & Support Grid */}
			<div className="space-y-6 bg-white shadow-sm p-6 sm:p-8 border border-emerald-200 rounded-3xl">
				<div className="space-y-1">
					<span className="font-black text-primary text-xs uppercase tracking-wider">
						Customer Happiness Team
					</span>
					<h3 className="font-heading font-black text-gray-900 text-xl">
						Still have questions? We're right here in Nagpur.
					</h3>
					<p className="font-medium text-gray-500 text-xs">
						Our support desk is open every day from 7:00 AM to 9:00
						PM IST.
					</p>
				</div>

				<div className="gap-4 grid grid-cols-1 sm:grid-cols-3 text-xs">
					<div className="space-y-2 bg-gray-50 p-4 border border-gray-100 rounded-2xl">
						<div className="flex justify-center items-center bg-emerald-100 rounded-xl w-9 h-9 text-primary">
							<Mail />
						</div>
						<div className="font-extrabold text-gray-900">
							Email Support
						</div>
						<div className="text-[11px] text-gray-500">
							Fast response within 2 hours
						</div>
						<a
							href="mailto:support@greenomandi.com"
							className="block pt-1 font-bold text-primary hover:underline"
						>
							support@greenomandi.com
						</a>
					</div>

					<div className="space-y-2 bg-gray-50 p-4 border border-gray-100 rounded-2xl">
						<div className="flex justify-center items-center bg-emerald-100 rounded-xl w-9 h-9 text-primary">
							<Phone />
						</div>
						<div className="font-extrabold text-gray-900">
							Phone Helpline
						</div>
						<div className="text-[11px] text-gray-500">
							Mon - Sun: 7 AM - 9 PM
						</div>
						<a
							href="tel:+917122345678"
							className="block pt-1 font-bold text-primary hover:underline"
						>
							+91 712 234 5678
						</a>
					</div>

					<div className="space-y-2 bg-gray-50 p-4 border border-gray-100 rounded-2xl">
						<div className="flex justify-center items-center bg-emerald-100 rounded-xl w-9 h-9 text-primary">
							<MapPin />
						</div>
						<div className="font-extrabold text-gray-900">
							Central Hub
						</div>
						<div className="text-[11px] text-gray-500">
							Sorting & Dispatch Center
						</div>
						<div className="pt-1 font-bold text-[11px] text-gray-800">
							Dharampeth Central, Nagpur 440010
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
