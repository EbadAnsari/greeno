import { Category } from "@/src/types";
import { DynamicIcon } from "@components/icons/DynamicIcon";
import { CATEGORIES } from "../../data/mockData";

interface CategoryScrollerProps {
	selectedCategory: string;
	onSelectCategory: (categoryId: string) => void;
}

export function CategoryScroller({
	selectedCategory,
	onSelectCategory,
}: CategoryScrollerProps) {
	const categoriesList: Category[] = [
		{
			category: "all",
			name: "All Produce",
			icon: "layout-grid",
			colorClass: "text-[#2e7d32]",
		},
		...CATEGORIES,
	];

	return (
		<div className="mb-6 overflow-hidden">
			<div className="flex justify-between items-center mb-3">
				<h3 className="font-bold text-gray-400 text-xs uppercase tracking-wider">
					Categories
				</h3>
				{selectedCategory !== "all" && (
					<button
						onClick={() => onSelectCategory("all")}
						className="font-semibold text-[#2e7d32] text-xs hover:underline"
					>
						Reset filter
					</button>
				)}
			</div>

			<div className="flex items-center gap-2.5 -mx-4 sm:mx-0 px-4 sm:px-0 pt-1 pb-2 overflow-x-auto scroll-smooth no-scrollbar">
				{categoriesList.map((cat) => {
					const isSelected = selectedCategory === cat.category;
					return (
						<button
							key={cat.category}
							onClick={() => onSelectCategory(cat.category)}
							className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold transition-all whitespace-nowrap shrink-0 card-interaction ${
								isSelected
									? "bg-[#2e7d32] text-white shadow-md shadow-[#2e7d32]/25 scale-[1.02]"
									: "bg-white text-gray-700 hover:bg-gray-100 border border-gray-100 shadow-sm"
							}`}
						>
							<span
								className={`text-[18px] ${
									isSelected
										? "stroke-white"
										: cat.colorClass || "stroke-gray-500"
								}`}
							>
								<DynamicIcon name={cat.icon} />
							</span>
							<span>{cat.name}</span>
						</button>
					);
				})}
			</div>
		</div>
	);
}
