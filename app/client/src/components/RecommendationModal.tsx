import { Sparkles, X } from "lucide-react";
import React from "react";

interface GoalOption {
	id: string;
	emoji: string;
	title: string;
	subtitle: string;
	targetCategory: string;
}

const GOAL_OPTIONS: GoalOption[] = [
	{
		id: "family",
		emoji: "🥗",
		title: "Everyday Family",
		subtitle: "Farm-fresh daily essential produce",
		targetCategory: "fresh",
	},
	{
		id: "fitness",
		emoji: "💪",
		title: "Fitness & Energy",
		subtitle: "High-protein & nutrient dense picks",
		targetCategory: "immunity",
	},
	{
		id: "nutrition",
		emoji: "🩸",
		title: "Iron & Nutrition",
		subtitle: "Curated goal-focused health boxes",
		targetCategory: "boxes",
	},
	{
		id: "wellness",
		emoji: "✨",
		title: "Skin & Wellness",
		subtitle: "Antioxidant-rich organic superfoods",
		targetCategory: "immunity",
	},
	{
		id: "kids",
		emoji: "👶",
		title: "Kids & Family",
		subtitle: "Wholesome, chemical-free fruits & greens",
		targetCategory: "ready",
	},
	{
		id: "healthy",
		emoji: "🌱",
		title: "Healthy Eating",
		subtitle: "Low-GI & clean lifestyle staples",
		targetCategory: "fresh",
	},
];

interface RecommendationModalProps {
	isOpen: boolean;
	onClose: () => void;
}

export const RecommendationModal: React.FC<RecommendationModalProps> = ({
	isOpen,
	onClose,
}) => {
	if (!isOpen) return null;

	return (
		<div className="z-50 fixed inset-0 flex justify-center items-center bg-gray-900/60 backdrop-blur-md p-4 animate-fade-in">
			<div
				className="relative bg-white shadow-2xl p-6 sm:p-8 border border-gray-100 rounded-3xl w-full max-w-lg overflow-hidden transition-all animate-scale-up transform"
				onClick={(e) => e.stopPropagation()}
			>
				{/* Header */}
				<div className="flex justify-between items-center mb-6">
					<div className="inline-flex items-center gap-2 bg-[#2e7d32]/10 px-3 py-1 border border-[#2e7d32]/20 rounded-full font-bold text-[#2e7d32] text-xs">
						<span className="text-sm material-symbols-outlined">
							auto_awesome
						</span>
						<span>PERSONALIZED RECOMMENDATIONS</span>
					</div>

					<button
						onClick={onClose}
						className="flex justify-center items-center bg-gray-100 hover:bg-gray-200 rounded-full w-8 h-8 text-gray-500 transition-colors"
						aria-label="Close modal"
					>
						<span className="text-lg material-symbols-outlined">
							close
						</span>
					</button>
				</div>

				<h3 className="mb-2 font-heading font-black text-gray-900 text-xl sm:text-2xl tracking-tight">
					What are you shopping for today?
				</h3>
				<p className="mb-6 font-medium text-gray-500 text-xs sm:text-sm">
					Select your primary goal to explore tailored Upgrade Mandi
					picks.
				</p>

				{/* Goal Choices Grid */}
				<div className="gap-3 grid grid-cols-2 mb-6 pr-1 max-h-[340px] overflow-y-auto no-scrollbar">
					{GOAL_OPTIONS.map((goal) => (
						<button
							key={goal.id}
							onClick={() => {
								onClose();
							}}
							className="group flex flex-col bg-gray-50 hover:bg-[#2e7d32]/5 p-3.5 sm:p-4 border border-gray-100 hover:border-[#2e7d32]/30 rounded-2xl text-left transition-all cursor-pointer card-interaction"
						>
							<span className="mb-2 text-2xl group-hover:scale-110 transition-transform">
								{goal.emoji}
							</span>
							<span className="font-heading font-extrabold text-gray-900 group-hover:text-[#2e7d32] text-xs sm:text-sm transition-colors">
								{goal.title}
							</span>
							<span className="mt-0.5 font-medium text-[10px] text-gray-500 sm:text-[11px] line-clamp-2">
								{goal.subtitle}
							</span>
						</button>
					))}
				</div>

				{/* Footer info */}
				<div className="flex justify-between items-center pt-4 border-gray-100 border-t font-medium text-gray-400 text-xs">
					<span>No login required</span>
					<span className="font-bold text-[#2e7d32]">
						Upgrade Standard Certified
					</span>
				</div>
			</div>
		</div>
	);
};
