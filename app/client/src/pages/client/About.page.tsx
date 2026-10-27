import { AppRoute } from "@/src/routes/route";
import { Link } from "react-router-dom";

export function AboutPage() {
	return (
		<div className="space-y-12 py-4 animate-fade-in max-w-5xl mx-auto">
			{/* Breadcrumb / Top bar */}
			<div className="flex items-center gap-2 text-xs text-gray-500 font-medium">
				<Link to={AppRoute.landing} className="hover:text-[#2e7d32] transition-colors">
					Home
				</Link>
				<span>/</span>
				<span className="text-gray-900 font-bold">About Us</span>
			</div>

			{/* Hero Section */}
			<div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-[#123115] via-[#1c381e] to-[#254d28] text-white p-8 sm:p-12 shadow-xl">
				<div className="relative z-10 max-w-2xl space-y-4">
					<div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-3.5 py-1 rounded-full text-xs font-black tracking-wide uppercase">
						<span>🌱</span>
						<span>Nagpur's Farm-To-Fork Revolution</span>
					</div>
					<h1 className="text-3xl sm:text-5xl font-black font-heading tracking-tight leading-tight">
						Fresh Today. <br />
						<span className="text-emerald-400">Healthy Tomorrow.</span>
					</h1>
					<p className="text-sm sm:text-base text-emerald-100/90 font-medium leading-relaxed">
						Upgrade Mandi was built with a singular mission: eliminating multi-day middleman cold storage, chemical preservation sprays, and market markups. We connect Nagpur households straight to verified local farmer orchards within hours of harvest.
					</p>
					<div className="flex flex-wrap items-center gap-4 pt-2">
						<Link
							to={AppRoute.app.shop.index}
							className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-[#0c220e] px-6 py-3 rounded-full font-black text-xs uppercase tracking-wider transition-all shadow-md active:scale-95"
						>
							<span>Explore Fresh Produce</span>
							<span className="material-symbols-outlined text-base">arrow_forward</span>
						</Link>
						<Link
							to={AppRoute.help}
							className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-5 py-3 rounded-full font-bold text-xs transition-colors border border-white/15"
						>
							<span>How It Works</span>
						</Link>
					</div>
				</div>

				{/* Decorative Background Accents */}
				<div className="absolute -right-10 -bottom-10 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
				<div className="absolute right-12 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center justify-center p-6 bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl text-center space-y-2">
					<span className="text-5xl">🚜</span>
					<span className="text-2xl font-black text-white">15 Hours</span>
					<span className="text-xs text-emerald-200 uppercase font-extrabold tracking-widest">Farm to Door</span>
				</div>
			</div>

			{/* Core Numbers / Impact */}
			<div className="grid grid-cols-2 md:grid-cols-4 gap-4">
				{[
					{ label: "Partner Farms", value: "85+", icon: "agriculture", desc: "Across Nagpur district" },
					{ label: "Pesticide Tested", value: "100%", icon: "sanitizer", desc: "Batch test certified" },
					{ label: "Transit Time", value: "<15 Hrs", icon: "speed", desc: "Harvest to kitchen" },
					{ label: "Nagpur Families", value: "12,000+", icon: "favorite", desc: "Daily morning deliveries" },
				].map((stat, i) => (
					<div
						key={i}
						className="bg-white border border-gray-100 rounded-2xl p-5 shadow-xs space-y-2 hover:border-emerald-200 transition-colors"
					>
						<div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#2e7d32] flex items-center justify-center">
							<span className="material-symbols-outlined text-2xl">{stat.icon}</span>
						</div>
						<div className="text-2xl sm:text-3xl font-black font-heading text-gray-900">{stat.value}</div>
						<div className="font-bold text-xs text-gray-800">{stat.label}</div>
						<div className="text-[11px] text-gray-500 font-medium">{stat.desc}</div>
					</div>
				))}
			</div>

			{/* The 15-Hour Freshness Timeline */}
			<div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200/80 shadow-xs space-y-6">
				<div className="space-y-1">
					<div className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#2e7d32]">
						<span className="material-symbols-outlined text-base">schedule</span>
						<span>Hyper-Fresh Logistical Standard</span>
					</div>
					<h2 className="text-2xl font-black font-heading text-gray-900">
						The 15-Hour Freshness Journey
					</h2>
					<p className="text-xs sm:text-sm text-gray-600 font-medium max-w-2xl leading-relaxed">
						Traditional retail vegetables sit in trucks, mandis, and storefront displays for 48 to 72 hours, losing over 40% of vital nutrients. Here is how Upgrade Mandi eliminates every delay:
					</p>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
					{[
						{
							step: "01",
							time: "6:00 PM CUTOFF",
							title: "Order Demand Sync",
							desc: "Daily customer orders close. We tally exact weights and ping partner farms in Kalmeshwar, Katol, and Saoner.",
						},
						{
							step: "02",
							time: "10:00 PM - 2:00 AM",
							title: "Night Harvest & Cool Transit",
							desc: "Produce is harvested at night under cool temperatures to preserve cellular moisture, crispness, and chlorophyll.",
						},
						{
							step: "03",
							time: "3:00 AM - 6:00 AM",
							title: "Ozonation & Quality Checks",
							desc: "Arrives at our Dharampeth hub. Items pass AI & expert inspection, organic ozonated cleaning, and food-grade packaging.",
						},
						{
							step: "04",
							time: "9:00 AM - 12:00 PM",
							title: "Doorstep Morning Delivery",
							desc: "Dispatched in temperature-safe crates directly to your kitchen counter, ready for lunch and healthy meal prep.",
						},
					].map((item, idx) => (
						<div
							key={idx}
							className="bg-gray-50/70 border border-gray-100 rounded-2xl p-5 space-y-2 relative"
						>
							<div className="flex items-center justify-between">
								<span className="text-2xl font-black text-emerald-600 font-heading">
									{item.step}
								</span>
								<span className="text-[10px] font-black uppercase tracking-wider bg-emerald-100 text-[#1b5e20] px-2 py-0.5 rounded-md">
									{item.time}
								</span>
							</div>
							<h3 className="font-extrabold text-sm text-gray-900 pt-1">{item.title}</h3>
							<p className="text-xs text-gray-600 font-medium leading-relaxed">{item.desc}</p>
						</div>
					))}
				</div>
			</div>

			{/* The Upgrade Standard Guarantees */}
			<div className="space-y-4">
				<div className="text-center max-w-xl mx-auto space-y-1">
					<h2 className="text-2xl font-black font-heading text-gray-900">
						The Upgrade Standard
					</h2>
					<p className="text-xs text-gray-500 font-medium">
						We hold our produce to four unbreakable commitments.
					</p>
				</div>

				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
					{[
						{
							icon: "sanitizer",
							title: "Zero Toxic Pesticides",
							desc: "Every crop batch is lab-screened for residue limits to ensure pure, chemical-safe produce for your kids and family.",
						},
						{
							icon: "balance",
							title: "Fair Farmer Pay",
							desc: "By cutting out 3 middlemen tiers, our farmers receive 35% higher real earnings directly into their bank accounts.",
						},
						{
							icon: "eco",
							title: "Plastic-Minimized Packing",
							desc: "Delivered in reusable jute or biodegradable ventilated cartons that keep greens crisp without landfill pollution.",
						},
						{
							icon: "verified",
							title: "100% Freshness Guarantee",
							desc: "If any tomato, leaf, or apple doesn't meet your standard, request a refund or free replacement with 1 tap.",
						},
					].map((g, idx) => (
						<div
							key={idx}
							className="bg-white rounded-2xl p-5 border border-emerald-100 shadow-xs space-y-2.5 hover:shadow-md transition-shadow"
						>
							<div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#2e7d32] flex items-center justify-center">
								<span className="material-symbols-outlined text-xl">{g.icon}</span>
							</div>
							<h3 className="font-extrabold text-sm text-gray-900">{g.title}</h3>
							<p className="text-xs text-gray-600 font-medium leading-relaxed">{g.desc}</p>
						</div>
					))}
				</div>
			</div>

			{/* Nagpur Hub & Community Callout */}
			<div className="bg-linear-to-r from-emerald-50 to-green-50/70 border border-emerald-100 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
				<div className="space-y-2 text-center md:text-left">
					<div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800">
						<span className="material-symbols-outlined text-sm">location_on</span>
						<span>Centrally Located in Dharampeth, Nagpur</span>
					</div>
					<h3 className="text-xl font-black font-heading text-gray-900">
						Delivering across all major Nagpur neighbourhoods
					</h3>
					<p className="text-xs text-gray-600 font-medium max-w-xl">
						Currently serving Dharampeth, Gokulpeth, Khamla, Civil Lines, Ramdaspeth, Pratap Nagar, Wardha Road, and Mihan with morning delivery slots.
					</p>
				</div>
				<Link
					to={AppRoute.app.shop.index}
					className="bg-[#2e7d32] hover:bg-[#256629] text-white px-6 py-3 rounded-full font-black text-xs uppercase tracking-wider transition-colors shadow-sm shrink-0"
				>
					Start Your Daily Basket
				</Link>
			</div>
		</div>
	);
}
