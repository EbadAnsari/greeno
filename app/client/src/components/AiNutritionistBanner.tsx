import { motion } from "framer-motion";

interface AiNutritionistBannerProps {
	onOpenModalWithPrompt: (promptText: string) => void;
}

export function AiNutritionistBanner({
	onOpenModalWithPrompt,
}: AiNutritionistBannerProps) {
	const quickPrompts = [
		{
			label: "Diabetes & Low GI",
			prompt: "I have diabetes, suggest low-GI veggies and fruits",
		},
		{
			label: "Weight Loss",
			prompt: "I want weight loss, recommend high-fiber low-calorie foods",
		},
		{
			label: "Iron & Energy",
			prompt: "Boost hemoglobin and iron levels naturally",
		},
		{
			label: "Skin & Collagen",
			prompt: "Glowing skin nutrition and antioxidant-rich foods",
		},
	];

	return (
		<motion.section
			initial={{
				scale: 0.9,
			}}
			whileInView={{
				scale: 1,
			}}
			viewport={{
				once: true,
				amount: 0.9,
			}}
			transition={{ duration: 0.6 }}
			className="relative mt-5 mb-32 px-4 sm:px-6 py-12 w-full"
		>
			<div className="relative bg-linear-to-br from-[#242426] via-[#1c1c1e] to-[#141416] shadow-2xl mx-auto p-8 sm:p-12 md:p-16 border border-white/10 rounded-[2.5rem] max-w-5xl overflow-hidden">
				{/* Soft ambient backlight inside the dark box */}
				<div className="-top-24 -right-24 absolute bg-linear-to-br from-[#2e7d32]/25 to-transparent blur-[110px] rounded-full w-96 h-96 pointer-events-none"></div>
				<div className="-bottom-24 -left-24 absolute bg-linear-to-tr from-[#ff9800]/15 to-transparent blur-[110px] rounded-full w-80 h-80 pointer-events-none"></div>

				<div className="z-10 relative flex flex-col items-center mx-auto max-w-2xl text-center">
					{/* Heading */}
					<h2 className="font-heading font-extrabold text-white text-3xl sm:text-4xl md:text-5xl leading-[1.15] tracking-tight">
						Not sure what to buy for your health?
					</h2>

					<p className="mt-4 max-w-xl font-normal text-gray-400 text-base sm:text-lg leading-relaxed">
						Share your dietary goals, health needs, or routine — our
						AI builds your ideal fresh basket in seconds.
					</p>

					{/* Prompt Chips with ample spacing */}
					<div className="flex flex-wrap justify-center items-center gap-2.5 sm:gap-3 mt-10 mb-6">
						{quickPrompts.map((item, idx) => (
							<button
								key={idx}
								onClick={() =>
									onOpenModalWithPrompt(item.prompt)
								}
								className="bg-white/5 hover:bg-white/15 px-4 py-2 border border-white/10 hover:border-white/25 rounded-full font-medium text-gray-300 hover:text-white text-xs sm:text-sm transition-all duration-200"
							>
								{item.label}
							</button>
						))}
					</div>

					{/* Breathing interactive prompt bar */}
					<div className="w-full">
						<div
							onClick={() =>
								onOpenModalWithPrompt(
									"Hello! Tell me about your health goals or dietary needs.",
								)
							}
							className="group flex justify-between items-center gap-4 bg-white/4 hover:bg-white/8 shadow-lg p-4 sm:p-5 border border-white/10 hover:border-emerald-500/40 rounded-2xl text-left transition-all duration-200 cursor-pointer"
						>
							<div className="flex items-center gap-3.5 pl-1 min-w-0">
								<span className="text-emerald-400 text-2xl material-symbols-outlined shrink-0">
									auto_awesome
								</span>
								<span className="font-medium text-gray-300 group-hover:text-white text-sm sm:text-base truncate">
									"What produce helps with energy & glowing
									skin?"
								</span>
							</div>

							<button className="flex items-center gap-1.5 bg-emerald-600 group-hover:bg-emerald-500 px-4 py-2 rounded-xl font-semibold text-white text-xs sm:text-sm transition-colors shrink-0">
								<span>Ask AI</span>
								<span className="text-base material-symbols-outlined">
									arrow_forward
								</span>
							</button>
						</div>
					</div>
				</div>
			</div>
		</motion.section>
	);
}
