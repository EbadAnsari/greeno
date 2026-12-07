import { DynamicIcon, IconName } from "@components/icons/DynamicIcon";
import { AppRoutes } from "@routes";
import { ArrowRight, Clock, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

export function AboutPage() {
	return (
		<div className="space-y-12 mx-auto py-4 max-w-5xl animate-fade-in">
			{/* Breadcrumb / Top bar */}
			<div className="flex items-center gap-2 font-medium text-gray-500 text-xs">
				<Link
					to={AppRoutes.public.landing}
					className="hover:text-[#2e7d32] transition-colors"
				>
					Home
				</Link>
				<span>/</span>
				<span className="font-bold text-gray-900">About Us</span>
			</div>

			{/* Hero Section */}
			<div className="relative bg-linear-to-br from-[#123115] via-[#1c381e] to-[#254d28] shadow-xl p-8 sm:p-12 rounded-3xl overflow-hidden text-white">
				<div className="z-10 relative space-y-4 max-w-2xl">
					<div className="inline-flex items-center gap-2 bg-emerald-500/20 px-3.5 py-1 border border-emerald-500/30 rounded-full font-black text-emerald-300 text-xs uppercase tracking-wide">
						<span>🌱</span>
						<span>Nagpur's Farm-To-Fork Revolution</span>
					</div>
					<h1 className="font-heading font-black text-3xl sm:text-5xl leading-tight tracking-tight">
						Fresh Today. <br />
						<span className="text-emerald-400">
							Healthy Tomorrow.
						</span>
					</h1>
					<p className="font-medium text-emerald-100/90 text-sm sm:text-base leading-relaxed">
						Upgrade Mandi was built with a singular mission:
						eliminating multi-day middleman cold storage, chemical
						preservation sprays, and market markups. We connect
						Nagpur households straight to verified local farmer
						orchards within hours of harvest.
					</p>
					<div className="flex flex-wrap items-center gap-4 pt-2">
						<Link
							to={AppRoutes.app.shop.index}
							className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 shadow-md px-6 py-3 rounded-full font-black text-[#0c220e] text-xs uppercase tracking-wider active:scale-95 transition-all"
						>
							<span>Explore Fresh Produce</span>
							<ArrowRight />
						</Link>
						<Link
							to={AppRoutes.public.help}
							className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 px-5 py-3 border border-white/15 rounded-full font-bold text-white text-xs transition-colors"
						>
							<span>How It Works</span>
						</Link>
					</div>
				</div>

				{/* Decorative Background Accents */}
				<div className="-right-10 -bottom-10 absolute bg-emerald-500/10 blur-3xl rounded-full w-96 h-96 pointer-events-none" />
				<div className="hidden top-1/2 right-12 absolute lg:flex flex-col justify-center items-center space-y-2 bg-white/10 backdrop-blur-md p-6 border border-white/20 rounded-3xl text-center -translate-y-1/2">
					<span className="text-5xl">🚜</span>
					<span className="font-black text-white text-2xl">
						15 Hours
					</span>
					<span className="font-extrabold text-emerald-200 text-xs uppercase tracking-widest">
						Farm to Door
					</span>
				</div>
			</div>

			{/* Core Numbers / Impact */}
			<div className="gap-4 grid grid-cols-2 md:grid-cols-4">
				{(
					[
						{
							label: "Partner Farms",
							value: "85+",
							icon: "tractor",
							desc: "Across Nagpur district",
						},
						{
							label: "Pesticide Tested",
							value: "100%",
							icon: "bug-off",
							desc: "Batch test certified",
						},
						{
							label: "Transit Time",
							value: "<15 Hrs",
							icon: "gauge",
							desc: "Harvest to kitchen",
						},
						{
							label: "Nagpur Families",
							value: "12,000+",
							icon: "heart",
							desc: "Daily morning deliveries",
						},
					] as {
						label: string;
						value: string;
						icon: IconName;
						desc: string;
					}[]
				).map((stat, i) => (
					<div
						key={i}
						className="space-y-2 bg-white shadow-xs p-5 border border-gray-100 hover:border-emerald-200 rounded-2xl transition-colors"
					>
						<div className="flex justify-center items-center bg-emerald-50 rounded-xl w-10 h-10 text-[#2e7d32]">
							<DynamicIcon name={stat.icon} />
						</div>
						<div className="font-heading font-black text-gray-900 text-2xl sm:text-3xl">
							{stat.value}
						</div>
						<div className="font-bold text-gray-800 text-xs">
							{stat.label}
						</div>
						<div className="font-medium text-[11px] text-gray-500">
							{stat.desc}
						</div>
					</div>
				))}
			</div>

			{/* The 15-Hour Freshness Timeline */}
			<div className="space-y-6 bg-white shadow-xs p-6 sm:p-8 border border-gray-200/80 rounded-3xl">
				<div className="space-y-1">
					<div className="inline-flex items-center gap-1.5 font-black text-[#2e7d32] text-xs uppercase tracking-wider">
						<Clock size={16} />
						<span>Hyper-Fresh Logistical Standard</span>
					</div>
					<h2 className="font-heading font-black text-gray-900 text-2xl">
						The 15-Hour Freshness Journey
					</h2>
					<p className="max-w-2xl font-medium text-gray-600 text-xs sm:text-sm leading-relaxed">
						Traditional retail vegetables sit in trucks, mandis, and
						storefront displays for 48 to 72 hours, losing over 40%
						of vital nutrients. Here is how Upgrade Mandi eliminates
						every delay:
					</p>
				</div>

				<div className="relative gap-4 grid grid-cols-1 md:grid-cols-4">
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
							className="relative space-y-2 bg-gray-50/70 p-5 border border-gray-100 rounded-2xl"
						>
							<div className="flex justify-between items-center">
								<span className="font-heading font-black text-emerald-600 text-2xl">
									{item.step}
								</span>
								<span className="bg-emerald-100 px-2 py-0.5 rounded-md font-black text-[#1b5e20] text-[10px] uppercase tracking-wider">
									{item.time}
								</span>
							</div>
							<h3 className="pt-1 font-extrabold text-gray-900 text-sm">
								{item.title}
							</h3>
							<p className="font-medium text-gray-600 text-xs leading-relaxed">
								{item.desc}
							</p>
						</div>
					))}
				</div>
			</div>

			{/* The Upgrade Standard Guarantees */}
			<div className="space-y-4">
				<div className="space-y-1 mx-auto max-w-xl text-center">
					<h2 className="font-heading font-black text-gray-900 text-2xl">
						The Upgrade Standard
					</h2>
					<p className="font-medium text-gray-500 text-xs">
						We hold our produce to four unbreakable commitments.
					</p>
				</div>

				<div className="gap-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
					{(
						[
							{
								icon: "bug-off",
								title: "Zero Toxic Pesticides",
								desc: "Every crop batch is lab-screened for residue limits to ensure pure, chemical-safe produce for your kids and family.",
							},
							{
								icon: "scale",
								title: "Fair Farmer Pay",
								desc: "By cutting out 3 middlemen tiers, our farmers receive 35% higher real earnings directly into their bank accounts.",
							},
							{
								icon: "leaf",
								title: "Plastic-Minimized Packing",
								desc: "Delivered in reusable jute or biodegradable ventilated cartons that keep greens crisp without landfill pollution.",
							},
							{
								icon: "verified",
								title: "100% Freshness Guarantee",
								desc: "If any tomato, leaf, or apple doesn't meet your standard, request a refund or free replacement with 1 tap.",
							},
						] as { icon: IconName; title: string; desc: string }[]
					).map((g, idx) => (
						<div
							key={idx}
							className="space-y-2.5 bg-white shadow-xs hover:shadow-md p-5 border border-emerald-100 rounded-2xl transition-shadow"
						>
							<div className="flex justify-center items-center bg-emerald-50 rounded-xl w-10 h-10 text-[#2e7d32]">
								<DynamicIcon name={g.icon} />
							</div>
							<h3 className="font-extrabold text-gray-900 text-sm">
								{g.title}
							</h3>
							<p className="font-medium text-gray-600 text-xs leading-relaxed">
								{g.desc}
							</p>
						</div>
					))}
				</div>
			</div>

			{/* Nagpur Hub & Community Callout */}
			<div className="flex md:flex-row flex-col justify-between items-center gap-6 bg-linear-to-r from-emerald-50 to-green-50/70 p-6 sm:p-8 border border-emerald-100 rounded-3xl">
				<div className="space-y-2 md:text-left text-center">
					<div className="inline-flex items-center gap-1.5 font-bold text-emerald-800 text-xs">
						<MapPin />
						<span>Centrally Located in Dharampeth, Nagpur</span>
					</div>
					<h3 className="font-heading font-black text-gray-900 text-xl">
						Delivering across all major Nagpur neighbourhoods
					</h3>
					<p className="max-w-xl font-medium text-gray-600 text-xs">
						Currently serving Dharampeth, Gokulpeth, Khamla, Civil
						Lines, Ramdaspeth, Pratap Nagar, Wardha Road, and Mihan
						with morning delivery slots.
					</p>
				</div>
				<Link
					to={AppRoutes.app.shop.index}
					className="bg-[#2e7d32] hover:bg-[#256629] shadow-sm px-6 py-3 rounded-full font-black text-white text-xs uppercase tracking-wider transition-colors shrink-0"
				>
					Start Your Daily Basket
				</Link>
			</div>
		</div>
	);
}
