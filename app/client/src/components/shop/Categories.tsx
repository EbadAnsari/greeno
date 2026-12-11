import { CATEGORIES } from "@components/home/CategoryBanner";

interface CategoriesProps {
	selectedCategory: string;
	onSelectCategory: (category: string) => void;
	categories?: string[];
}

export function Categories({
	selectedCategory,
	onSelectCategory,
	categories = CATEGORIES.map(({ category }) =>
		category.replaceAll("-", " ").toUpperCase(),
	),
}: CategoriesProps) {
	return (
		<div
			className="flex flex-wrap gap-1.5 pt-1.25 pb-2.5"
			role="tablist"
			aria-label="Product categories"
		>
			{categories.map((category) => {
				const isActive =
					selectedCategory.toLowerCase() === category.toLowerCase();

				return (
					<button
						key={category}
						type="button"
						role="tab"
						aria-selected={isActive}
						onClick={() => onSelectCategory(category)}
						className={`whitespace-nowrap rounded-3xl grow px-6 py-2.25 text-[14px] font-bold shadow-[0_2px_4px_#0002] cursor-pointer border-0 transition-opacity ${
							isActive
								? "bg-linear-to-b from-[#70b800] to-[#205900] text-white"
								: "bg-white text-[#101510] hover:opacity-90"
						}`}
					>
						{category}
					</button>
				);
			})}
		</div>
	);
}
