import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AppRoute } from "../routes/route";
import { RecommendationModal } from "./RecommendationModal";
import { DynamicIcon, IconName } from "./icons/DynamicIcon";

export interface HeroProps {}

export function Hero({}: HeroProps) {
	const [isRecommendationOpen, setIsRecommendationOpen] = useState(false);
	const [isFreshnessExpanded, setIsFreshnessExpanded] = useState(false);
	const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
	const navigate = useNavigate();

	// Mouse move parallax calculations
	function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
		if (window.innerWidth < 768) return; // Disable parallax on mobile
		const { clientX, clientY } = e;
		const x = (clientX / window.innerWidth - 0.5) * 16;
		const y = (clientY / window.innerHeight - 0.5) * 16;
		setMousePos({ x, y });
	}

	const list: {
		iconLabel: string;
		icon: IconName;
		title: string;
		description: string;
		onClick: () => void;
	}[] = [
		{
			iconLabel: "🥬",
			icon: "ArrowRight",
			title: "Shop Fresh",
			description: "Farm-fresh fruits & vegetables",
			onClick: () => {
				navigate(AppRoute.app.shop.index);
			},
		},
		{
			iconLabel: "❤️",
			icon: "ArrowRight",
			title: "Health Boxes",
			description: "Curated boxes for wellness goals",
			onClick: () => {
				navigate(AppRoute.app.shop.index);
			},
		},
		{
			iconLabel: "✨",
			icon: "Sparkles",
			title: "Explore For Me",
			description: "Personalized picks experience",
			onClick: () => {
				setIsRecommendationOpen(true);
			},
		},
	];

	return (
		<section
			onMouseMove={handleMouseMove}
			className="relative px-4 sm:px-6 pt-3 pb-8 overflow-hidden"
		>
			<div className="z-10 relative items-center gap-8 grid grid-cols-1 md:grid-cols-12 lg:my-14">
				{/* Left Column: Brand Copy & CTAs */}
				<div className="flex flex-col items-start md:col-span-7">
					<h1 className="flex flex-col mb-4 font-heading font-black text-[#1d1d1f] text-[32px] sm:text-[44px] md:text-[48px] leading-[1.08] tracking-tight">
						<span>Healthy Shopping</span>
						<span className="font-serif font-normal text-[#2e7d32] italic">
							Starts Here.
						</span>
					</h1>

					<p className="mb-6 max-w-xl font-medium text-gray-600 text-sm sm:text-base leading-relaxed">
						Fresh produce, healthy boxes, and everyday essentials —
						thoughtfully selected for your family.
					</p>

					<div className="gap-3 grid grid-cols-1 sm:grid-cols-3 mb-6 w-full">
						{/* OPTION 1 — SHOP FRESH */}
						{list.map(
							(
								{
									description,
									icon,
									iconLabel,
									onClick,
									title,
								},
								index,
							) => (
								<button
									onClick={onClick}
									key={index}
									className="group flex flex-col justify-between bg-white/90 shadow-xs hover:shadow-md backdrop-blur-md p-4 border border-gray-100 hover:border-[#2e7d32]/40 rounded-2xl min-h-27.5 text-left transition-all duration-300 cursor-pointer"
								>
									<div className="flex justify-between items-center mb-2">
										<span className="text-2xl group-hover:scale-110 transition-transform">
											{iconLabel}
										</span>
										<span className="text-gray-400 group-hover:text-[#2e7d32] text-lg transition-all group-hover:translate-x-1 material-symbols-outlined">
											<DynamicIcon iconName={icon} />
										</span>
									</div>
									<div>
										<h3 className="font-heading font-extrabold text-gray-900 group-hover:text-[#2e7d32] text-sm transition-colors">
											{title}
										</h3>
										<p className="mt-0.5 font-medium text-[11px] text-gray-500 line-clamp-1">
											{description}
										</p>
									</div>
								</button>
							),
						)}
					</div>

					{/* Primary CTA & AI Assist button */}
					<div className="flex items-center gap-3 w-full sm:w-auto">
						<Link
							to={AppRoute.app.shop.index}
							className="group flex justify-center items-center gap-2 bg-[#2e7d32] hover:bg-[#256628] shadow-[#2e7d32]/25 shadow-lg px-8 py-3.5 rounded-full font-extrabold text-white text-sm sm:text-base tracking-wide cursor-pointer card-interaction"
						>
							<span>Start Shopping</span>
							<span className="text-lg transition-transform group-hover:translate-x-1.5 material-symbols-outlined">
								arrow_forward
							</span>
						</Link>
					</div>
				</div>

				{/* Right Column: Floating Produce Visual & Freshness Badge */}
				<div className="relative flex flex-col justify-center items-center md:col-span-5 min-h-75 sm:min-h-90">
					{/* Parallax Container */}
					<div
						className="relative flex justify-center items-center w-full max-w-85 aspect-square"
						style={{
							transform: `translate3d(${mousePos.x}px, ${mousePos.y}px, 0)`,
							transition: "transform 0.15s ease-out",
						}}
					>
						{/* Ambient Background Glow */}
						<div className="absolute inset-0 bg-linear-to-tr from-emerald-200/40 via-teal-100/30 to-amber-100/30 blur-3xl rounded-full" />

						{/* Central Realistic Produce Composition Card */}
						<div className="z-10 relative flex flex-col justify-center items-center bg-white/70 shadow-xl backdrop-blur-xl p-5 border border-white/80 rounded-[2.5rem] w-64 sm:w-72 h-64 sm:h-72 text-center">
							<div className="relative flex justify-center items-center bg-linear-to-b from-emerald-50 to-amber-50/30 p-3 rounded-2xl w-full h-full overflow-hidden">
								<img
									src="https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&q=80&w=600"
									alt="Fresh Organic Produce Basket"
									className="shadow-md rounded-xl w-full h-full object-cover hover:scale-105 transition-transform duration-700 transform"
								/>
							</div>
						</div>

						{/* Floating Floating Produce Badges (Parallax Layers) */}
						{/* Produce 1: Mango */}
						<div
							className="-top-2 left-2 z-20 float-produce-1 absolute flex items-center gap-2 shadow-md px-3.5 py-2 border border-white/80 rounded-2xl glass"
							style={{
								transform: `translate3d(${mousePos.x * -0.5}px, ${mousePos.y * -0.5}px, 0)`,
							}}
						>
							<span className="text-xl">🥭</span>
							<div className="text-left">
								<div className="font-black text-[10px] text-gray-900 leading-none">
									Alphonso Mango
								</div>
								<div className="font-bold text-[9px] text-emerald-700">
									Direct Farm Pick
								</div>
							</div>
						</div>

						{/* Produce 2: Baby Spinach */}
						<div
							className="right-0 -bottom-3 z-20 float-produce-2 absolute flex items-center gap-2 shadow-md px-3.5 py-2 border border-white/80 rounded-2xl glass"
							style={{
								transform: `translate3d(${mousePos.x * 0.7}px, ${mousePos.y * 0.7}px, 0)`,
							}}
						>
							<span className="text-xl">🥬</span>
							<div className="text-left">
								<div className="font-black text-[10px] text-gray-900 leading-none">
									Baby Spinach
								</div>
								<div className="font-bold text-[9px] text-emerald-700">
									99% Freshness
								</div>
							</div>
						</div>

						{/* Produce 3: Pomegranate */}
						<div
							className="top-1/2 -right-4 z-20 float-produce-3 absolute flex items-center gap-1.5 shadow-md px-3 py-1.5 border border-white/80 rounded-2xl glass"
							style={{
								transform: `translate3d(${mousePos.x * -0.3}px, ${mousePos.y * -0.3}px, 0)`,
							}}
						>
							<span className="text-lg">🍎</span>
							<span className="font-extrabold text-[10px] text-gray-800">
								Pomegranate
							</span>
						</div>
					</div>

					{/* FRESHNESS CHECK Interactive Expandable Badge */}
					<div
						onMouseLeave={() => setIsFreshnessExpanded(false)}
						onMouseEnter={() => setIsFreshnessExpanded(true)}
						className="z-30 relative mt-4"
					>
						<button
							type="button"
							className="inline-flex items-center gap-2 bg-gray-900/90 hover:bg-gray-900 shadow-lg backdrop-blur-md px-4 py-2 border border-white/20 rounded-full font-extrabold text-white text-xs transition-all cursor-pointer card-interaction"
							aria-label="Toggle Freshness Check Details"
						>
							<span className="bg-emerald-400 rounded-full w-2 h-2 animate-pulse" />
							<span>FRESHNESS CHECK</span>
							<span className="text-emerald-400 text-sm material-symbols-outlined">
								{isFreshnessExpanded
									? "expand_less"
									: "expand_more"}
							</span>
						</button>

						{/* Expandable Freshness Promise Card */}
						{isFreshnessExpanded && (
							<div
								onMouseLeave={() =>
									setIsFreshnessExpanded(false)
								}
								onMouseEnter={() =>
									setIsFreshnessExpanded(true)
								}
								className="bottom-full left-1/2 z-40 absolute"
							>
								<div className="bg-white shadow-2xl mb-2 p-4 border border-gray-100 rounded-2xl w-64 text-left -translate-x-1/2 animate-fade-in">
									<div className="flex items-center gap-1.5 mb-2 font-heading font-black text-[#2e7d32] text-xs">
										<span className="text-base material-symbols-outlined">
											verified
										</span>
										<span>Today's Freshness Promise</span>
									</div>
									<ul className="space-y-1.5 font-bold text-[11px] text-gray-700">
										<li className="flex items-center gap-1.5">
											<span className="font-bold text-emerald-600">
												✓
											</span>
											<span>
												Quality Checked (98%+ Standard)
											</span>
										</li>
										<li className="flex items-center gap-1.5">
											<span className="font-bold text-emerald-600">
												✓
											</span>
											<span>
												Freshly Sourced Same-Day
											</span>
										</li>
										<li className="flex items-center gap-1.5">
											<span className="font-bold text-emerald-600">
												✓
											</span>
											<span>
												Hygienically Handled & Packed
											</span>
										</li>
										<li className="flex items-center gap-1.5">
											<span className="font-bold text-emerald-600">
												✓
											</span>
											<span>
												Next-Morning Delivery Guaranteed
											</span>
										</li>
									</ul>
								</div>
							</div>
						)}
					</div>
				</div>
			</div>

			{/* Live Market Micro-Ticker at Lower Hero Portion */}
			<div className="z-10 relative mt-8 pt-4 border-gray-200/60 border-t overflow-hidden">
				<div className="flex items-center gap-3">
					{/* Ticker Header Badge */}
					<div className="flex items-center gap-1 bg-[#2e7d32] shadow-xs px-3 py-1 rounded-full font-black text-[10px] text-white uppercase tracking-widest shrink-0">
						<span className="bg-white rounded-full w-1.5 h-1.5 animate-pulse" />
						<span>TODAY AT UPGRADE MANDI</span>
					</div>

					{/* Marquee Track */}
					<div className="relative w-full overflow-hidden">
						<div className="flex items-center gap-8 font-bold text-gray-700 text-xs ticker-marquee-track">
							<span className="flex items-center gap-1">
								🥭 <span>Alphonso Mangoes • Fresh Stock</span>
							</span>
							<span className="text-gray-300">•</span>
							<span className="flex items-center gap-1">
								🥬 <span>Baby Spinach • Harvested Today</span>
							</span>
							<span className="text-gray-300">•</span>
							<span className="flex items-center gap-1">
								🍎 <span>Premium Fruits • Quality Checked</span>
							</span>
							<span className="text-gray-300">•</span>
							<span className="flex items-center gap-1">
								🚚 <span>Next-Morning Delivery • Nagpur</span>
							</span>

							{/* Duplicate track for infinite loop */}
							<span className="text-gray-300">•</span>
							<span className="flex items-center gap-1">
								🥭 <span>Alphonso Mangoes • Fresh Stock</span>
							</span>
							<span className="text-gray-300">•</span>
							<span className="flex items-center gap-1">
								🥬 <span>Baby Spinach • Harvested Today</span>
							</span>
							<span className="text-gray-300">•</span>
							<span className="flex items-center gap-1">
								🍎 <span>Premium Fruits • Quality Checked</span>
							</span>
							<span className="text-gray-300">•</span>
							<span className="flex items-center gap-1">
								🚚 <span>Next-Morning Delivery • Nagpur</span>
							</span>
						</div>
					</div>
				</div>
			</div>

			{/* Lightweight Recommendation Modal */}
			<RecommendationModal
				isOpen={isRecommendationOpen}
				onClose={() => setIsRecommendationOpen(false)}
			/>
		</section>
	);
}
