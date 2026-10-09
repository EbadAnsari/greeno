import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

interface JourneyStep {
	time: string;
	badge: string;
	title: string;
	description: string;
	icon: string;
	accentColor: string;
	badgeBg: string;
}

export function JourneySection() {
	const containerRef = useRef<HTMLDivElement>(null);

	const { scrollYProgress } = useScroll({
		target: containerRef,
		offset: ["start 75%", "end 65%"],
	});

	// Smooth fill of the progress beam
	const progressHeight = useTransform(
		scrollYProgress,
		[0, 1],
		["0%", "100%"],
	);

	const list: JourneyStep[] = [
		{
			time: "06:00 PM",
			badge: "Cutoff & Lock-in",
			icon: "shopping_cart",
			title: "Daily Harvest Allocation",
			description:
				"Orders placed directly reserve crops freshly picked that afternoon from verified regional farms, locking in peak botanical freshness.",
			accentColor: "text-[#2e7d32]",
			badgeBg: "bg-emerald-50 text-[#2e7d32] border-emerald-200/60",
		},
		{
			time: "11:00 PM",
			badge: "Central Hub",
			icon: "inventory_2",
			title: "Hygienic Sorting & AI Checks",
			description:
				"Produce reaches our sanitized packing hub for overnight automated weight verification, gentle sanitization, and protective breathable boxing.",
			accentColor: "text-[#ff9800]",
			badgeBg: "bg-amber-50 text-[#d97706] border-amber-200/60",
		},
		{
			time: "04:00 AM",
			badge: "Quality Lab",
			icon: "verified",
			title: "Multi-Point Freshness Audit",
			description:
				"Every batch passes rigorous brix sweetness indexing, surface integrity scans, and pesticide-free purity verification before departure clearance.",
			accentColor: "text-[#2e7d32]",
			badgeBg: "bg-emerald-50 text-[#2e7d32] border-emerald-200/60",
		},
		{
			time: "09:00 AM – 12:00 PM",
			badge: "Cold-Chain Dispatch",
			icon: "local_shipping",
			title: "Crisp Doorstep Delivery",
			description:
				"Dispatched in temperature-controlled transit to ensure crunch, flavor, and live nutrition stay intact straight to your home.",
			accentColor: "text-[#ff9800]",
			badgeBg: "bg-amber-50 text-[#d97706] border-amber-200/60",
		},
	];

	return (
		<section className="relative bg-linear-to-b from-[#f3f4f5] via-[#f7f8f9] to-[#edf0ed] my-6 px-5 sm:px-8 py-20 pb-20 border-gray-200/60 border-t rounded-[3rem] overflow-hidden">
			{/* Decorative background glow */}
			<div className="top-10 left-1/2 absolute bg-emerald-500/5 blur-3xl rounded-full w-96 h-96 -translate-x-1/2 pointer-events-none" />

			{/* Section Header */}
			<motion.div
				initial={{ opacity: 0, y: 24 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ margin: "1000px -40px -40px -40px" }}
				transition={{ duration: 0.6, ease: "easeOut" }}
				className="z-10 relative mx-auto mb-16 max-w-lg text-center"
			>
				<span className="inline-flex items-center gap-1.5 bg-emerald-100/70 mb-3 px-3.5 py-1 border border-emerald-200/80 rounded-full font-semibold text-[#2e7d32] text-xs uppercase tracking-wide">
					<span className="bg-[#2e7d32] rounded-full w-1.5 h-1.5 animate-pulse" />
					Farm-to-Doorstep Logistics
				</span>
				<h2 className="font-heading font-extrabold text-gray-900 text-3xl sm:text-4xl tracking-tight">
					Our 15-Hour Journey
				</h2>
				<p className="mt-3 font-normal text-gray-600 text-sm sm:text-base leading-relaxed">
					From harvest field to your kitchen in under 15 hours — no
					cold storage aging, zero middlemen, complete traceability.
				</p>
			</motion.div>

			{/* Timeline Container */}
			<div ref={containerRef} className="relative mx-auto max-w-xl">
				{/* Background Static Line */}
				<div className="top-6 bottom-8 left-5 sm:left-6 absolute bg-gray-200/80 rounded-full w-0.75 -translate-x-1/2" />

				{/* Animated Gradient Progress Beam */}
				<motion.div
					style={{ height: progressHeight }}
					className="top-6 left-5 sm:left-6 absolute bg-linear-to-b from-emerald-500 via-amber-500 to-emerald-600 shadow-[0_0_8px_rgba(46,125,50,0.4)] rounded-full w-0.75 origin-top -translate-x-1/2 pointer-events-none"
				/>

				<div className="flex flex-col gap-8 sm:gap-10">
					{list.map((step, index) => (
						<motion.div
							key={step.title}
							initial={{ opacity: 0, x: 24 }}
							whileInView={{ opacity: 1, x: 0, y: 0 }}
							viewport={{ margin: "1000px 0px 0px 0px" }}
							transition={{
								duration: 0.55,
								delay: index * 0.1,
								ease: [0.25, 0.1, 0.25, 1],
							}}
							className="group relative flex items-start gap-4 sm:gap-6 pl-1"
						>
							{/* Node Icon Circle */}
							<motion.div
								whileInView={{ scale: [0.8, 1.15, 1] }}
								transition={{
									duration: 0.5,
									delay: index * 0.1 + 0.1,
								}}
								className="z-10 relative flex justify-center items-center bg-white shadow-sm group-hover:shadow-md border border-gray-100 rounded-full w-10 sm:w-12 h-10 sm:h-12 group-hover:scale-105 transition-transform duration-300 shrink-0"
							>
								<span
									className={`text-[20px] sm:text-[22px] material-symbols-outlined ${step.accentColor}`}
								>
									{step.icon}
								</span>
							</motion.div>

							{/* Step Content Card */}
							<div className="flex-1 bg-white/90 hover:bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.06)] backdrop-blur-sm p-4 sm:p-5 border border-gray-200/70 hover:border-emerald-200 rounded-2xl transition-all duration-300">
								{/* Header Badges */}
								<div className="flex flex-wrap justify-between items-center gap-2 mb-2">
									<span
										className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${step.badgeBg}`}
									>
										{step.badge}
									</span>
									<span className="flex items-center gap-1 font-mono font-medium text-gray-400 text-xs">
										<span className="text-[14px] material-symbols-outlined">
											schedule
										</span>
										{step.time}
									</span>
								</div>

								{/* Title & Description */}
								<h3 className="mb-1.5 font-heading font-extrabold text-gray-900 text-base sm:text-lg">
									{step.title}
								</h3>
								<p className="font-normal text-gray-600 text-xs sm:text-sm leading-relaxed">
									{step.description}
								</p>
							</div>
						</motion.div>
					))}
				</div>
			</div>

			{/* Bottom Transparency Summary Bar */}
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ margin: "1000px 0px 0px 0px" }}
				transition={{ duration: 0.5, delay: 0.3 }}
				className="flex sm:flex-row flex-col justify-between items-center gap-3 bg-white/80 backdrop-blur-md mx-auto mt-14 p-4 border border-emerald-100 rounded-2xl max-w-xl sm:text-left text-center"
			>
				<div className="flex items-center gap-3">
					<div className="flex justify-center items-center bg-emerald-100 rounded-xl w-9 h-9 text-[#2e7d32] shrink-0">
						<span className="text-[20px] material-symbols-outlined">
							bolt
						</span>
					</div>
					<div>
						<h4 className="font-bold text-gray-900 text-xs sm:text-sm">
							Guaranteed 15-Hour Freshness Cycle
						</h4>
						<p className="text-gray-500 text-xs">
							Zero prolonged storage • 100% Farm-origin
							verification
						</p>
					</div>
				</div>
				<span className="bg-emerald-50 px-3 py-1 border border-emerald-200/60 rounded-full font-bold text-[#2e7d32] text-xs shrink-0">
					Active Daily
				</span>
			</motion.div>
		</section>
	);
}
