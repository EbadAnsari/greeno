import { DynamicIcon } from "@components/icons/DynamicIcon";
import { Button } from "@components/ui/Button";
import { AppRoutes } from "@routes";
import { ProductsType } from "@shared/types";
import { twMerge } from "tailwind-merge";

export const CATEGORIES_LIST = [
	{
		type: "fruits",
		label: "Fruits",
		to: AppRoutes.app.categories.category("fruits"),
		bgClass: "bg-[#f2f7e5]",
		icon: "apple",
		image: "/categories/fruits.webp",
	},
	{
		type: "vegetables",
		label: "Vegetables",
		to: AppRoutes.app.categories.category("vegetables"),
		bgClass: "bg-[#f2f7e5]",
		icon: "sprout",
		image: "/categories/vegetables.webp",
	},
	{
		type: "flowers",
		label: "Flowers",
		to: AppRoutes.app.categories.category("flowers"),
		bgClass: "bg-[#fdf0ec]",
		icon: "flower-2",
		image: "/categories/flowers.webp",
	},
	{
		type: "cut-veg",
		label: "Cut Veg",
		to: AppRoutes.app.categories.category("cut-veg"),
		bgClass: "bg-[#fff4e6]",
		icon: "shopping-basket",
		image: "/categories/cut-veg.webp",
	},
	{
		type: "all",
		label: "All",
		to: AppRoutes.app.categories.category("all"),
		bgClass: "bg-[#f2f7e5]",
		icon: "layout-grid",
	},
] as const;

export type CategoryListingSize = "xs" | "sm" | "md" | "lg" | "xl";

interface CategoriesProps {
	selectedCategory?: ProductsType.Category["type"];
	onCategorySelected?: (category: (typeof CATEGORIES_LIST)[number]) => void;
	size?: CategoryListingSize;
	className?: string;
}

const SIZE_STYLES: Record<
	CategoryListingSize,
	{
		grid: string;
		card: string;
		media: string;
		iconBox: string;
		icon: string;
		label: string;
	}
> = {
	xs: {
		grid: "gap-1 sm:gap-1.5 md:gap-2",
		card: "px-1.5 sm:px-2 py-1 sm:py-1.5 rounded-lg sm:rounded-xl min-h-12 sm:min-h-14",
		media: "max-h-6.5 sm:max-h-8",
		iconBox: "w-6 h-6 sm:w-7 sm:h-7 rounded-lg",
		icon: "w-4 h-4 sm:w-4.5 sm:h-4.5",
		label: "mt-0.5 text-[9px] sm:text-[10.5px]",
	},
	sm: {
		grid: "gap-1.5 sm:gap-2.5 md:gap-3",
		card: "px-1.5 sm:px-2.5 py-1.5 sm:py-2 rounded-xl min-h-15 sm:min-h-20 md:min-h-22",
		media: "max-h-8 sm:max-h-11 md:max-h-12",
		iconBox:
			"w-7 h-7 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-lg sm:rounded-xl",
		icon: "w-4.5 h-4.5 sm:w-5.5 sm:h-5.5 md:w-6 md:h-6",
		label: "mt-1 text-[9.5px] sm:text-[11px] md:text-xs",
	},
	md: {
		grid: "gap-1.5 sm:gap-3 md:gap-3.5 lg:gap-4",
		card: "px-1.5 sm:px-2.5 md:px-3 py-1.5 sm:py-2.5 md:py-3 rounded-xl sm:rounded-2xl min-h-17 sm:min-h-24 md:min-h-28 lg:min-h-30",
		media: "max-h-10 sm:max-h-14 md:max-h-16 lg:max-h-18",
		iconBox:
			"w-8 h-8 sm:w-11 sm:h-11 md:w-13 md:h-13 lg:w-14 lg:h-14 rounded-xl sm:rounded-2xl",
		icon: "w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7",
		label: "mt-1 sm:mt-1.5 md:mt-2 text-[9.5px] min-[380px]:text-[10.5px] sm:text-xs md:text-[13px] lg:text-sm",
	},
	lg: {
		grid: "gap-2 sm:gap-3 md:gap-4 lg:gap-5",
		card: "px-2 sm:px-3 md:px-3.5 lg:px-4 py-2 sm:py-3 md:py-3.5 lg:py-4 rounded-xl sm:rounded-2xl min-h-20 sm:min-h-28 md:min-h-34 lg:min-h-38",
		media: "max-h-11 sm:max-h-16 md:max-h-20 lg:max-h-24",
		iconBox:
			"w-9 h-9 sm:w-13 sm:h-13 md:w-15 md:h-15 lg:w-17 lg:h-17 rounded-xl sm:rounded-2xl",
		icon: "w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 lg:w-9 lg:h-9",
		label: "mt-1 sm:mt-2 md:mt-2.5 text-[10px] sm:text-xs md:text-sm lg:text-[15px]",
	},
	xl: {
		grid: "gap-2 sm:gap-3.5 md:gap-4.5 lg:gap-6",
		card: "px-2.5 sm:px-3.5 md:px-4 lg:px-5 py-2.5 sm:py-3.5 md:py-4 lg:py-5 rounded-2xl sm:rounded-3xl min-h-24 sm:min-h-32 md:min-h-38 lg:min-h-44",
		media: "max-h-13 sm:max-h-18 md:max-h-22 lg:max-h-28",
		iconBox:
			"w-10 h-10 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-19 lg:h-19 rounded-2xl",
		icon: "w-6.5 h-6.5 sm:w-8 sm:h-8 md:w-9 md:h-9 lg:w-10 lg:h-10",
		label: "mt-1.5 sm:mt-2 md:mt-3 text-[10.5px] sm:text-[13px] md:text-[15px] lg:text-base",
	},
};

export function CategoryListing({
	selectedCategory,
	onCategorySelected,
	size = "md",
	className,
}: CategoriesProps) {
	const sizeStyles = SIZE_STYLES[size];

	return (
		<div
			aria-label="Product categories"
			role="tablist"
			className={twMerge("grid grid-cols-5", sizeStyles.grid, className)}
		>
			{CATEGORIES_LIST.map((cat) => {
				const isSelected = cat.type === selectedCategory;

				return (
					<Button
						key={cat.type}
						type="button"
						variant="ghost"
						role="tab"
						aria-selected={isSelected}
						onClick={() => {
							onCategorySelected?.(cat);
						}}
						className={twMerge(
							"group flex flex-col justify-between items-center gap-0 border active:scale-[0.97] transition-all duration-200 cursor-pointer",
							sizeStyles.card,
							isSelected
								? "bg-secondary-subtle hover:bg-secondary-subtle border-primary/50 hover:border-primary/60 ring-1 ring-primary/20 text-primary-dark shadow-xs"
								: "bg-white hover:bg-[#FAFDF8] border-[#E6EBE2] hover:border-[#CFE0B8] text-[#1D2D0E] shadow-2xs hover:shadow-xs",
						)}
					>
						<div
							className={twMerge(
								"flex justify-center items-center w-full aspect-4/3 overflow-hidden",
								sizeStyles.media,
							)}
						>
							{cat.type !== "all" ? (
								<img
									src={cat.image}
									alt={cat.label}
									loading="lazy"
									decoding="async"
									referrerPolicy="no-referrer"
									className="w-full h-full object-contain sm:group-hover:scale-105 transition-transform duration-300 select-none"
								/>
							) : (
								<span
									className={twMerge(
										"inline-flex justify-center items-center transition-colors",
										sizeStyles.iconBox,
										isSelected
											? "bg-[#DFEFCE] text-secondary"
											: "bg-[#F4F9ED] group-hover:bg-[#E8F3DA] text-[#498B1E]",
									)}
								>
									<DynamicIcon
										name={cat.icon}
										className={sizeStyles.icon}
										aria-hidden="true"
									/>
								</span>
							)}
						</div>
						<span
							className={twMerge(
								"max-w-full font-bold truncate leading-tight transition-colors",
								sizeStyles.label,
								isSelected
									? "text-primary-dark"
									: "text-[#162409]",
							)}
						>
							{cat.label}
						</span>
					</Button>
				);
			})}
		</div>
	);
}
