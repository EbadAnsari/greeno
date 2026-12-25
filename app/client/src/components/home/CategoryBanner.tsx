import { DynamicIcon } from "@components/icons/DynamicIcon";
import { AppRoutes } from "@routes";
import { Link } from "react-router-dom";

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

export function CategoryBanner({ className }: { className?: string }) {
	return (
		<section
			id="shop-by-category-section"
			aria-label="Shop by Category"
			className={className}
		>
			<div className="flex items-center gap-2 sm:gap-2.5 md:gap-3 mb-2 sm:mb-3 md:mb-3.5">
				<span
					className="bg-[#4B8B20] rounded-full w-0.75 sm:w-1 h-4 sm:h-5 md:h-6 lg:h-6.5 shrink-0"
					aria-hidden="true"
				/>
				<h2 className="font-sans font-bold text-[#111D07] text-[16px] lg:text-[22px] sm:text-lg md:text-xl leading-tight tracking-tight">
					Shop by Category
				</h2>
			</div>

			<div className="gap-1.5 sm:gap-3 md:gap-4 lg:gap-5 grid grid-cols-5">
				{CATEGORIES_LIST.map((cat) => (
					<Link
						to={cat.to}
						key={cat.type}
						className="group flex flex-col justify-between items-center bg-[#FAFDF8] hover:bg-[#EFF7E4] sm:shadow-2xs hover:sm:shadow-sm px-1 sm:px-2.5 md:px-3.5 lg:px-4 py-1.5 sm:py-3 md:py-3.5 lg:py-4 border border-[#EDF2E7] hover:border-[#CFE0B8] rounded-xl sm:rounded-2xl min-h-17 sm:min-h-28 md:min-h-34 lg:min-h-38 active:scale-[0.97] transition-all duration-200 cursor-pointer"
					>
						<div className="flex justify-center items-center w-full max-h-11 sm:max-h-16 md:max-h-20 lg:max-h-24 aspect-4/3 overflow-hidden">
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
								<span className="inline-flex justify-center items-center sm:bg-[#EFF7E4] sm:group-hover:bg-[#E4F2D1] sm:border sm:border-[#DCEBC8] sm:rounded-2xl sm:w-14 md:w-16 lg:w-18 sm:h-14 md:h-16 lg:h-18 transition-colors">
									<DynamicIcon
										name={cat.icon}
										className="w-6 sm:w-7 md:w-8 lg:w-9 h-6 sm:h-7 md:h-8 lg:h-9 text-[#498B1E]"
										aria-hidden="true"
									/>
								</span>
							)}
						</div>
						<span className="mt-1 sm:mt-2 md:mt-2.5 font-bold text-[#162409] text-[9.5px] min-[380px]:text-[10.5px] lg:text-[15px] sm:text-xs md:text-sm leading-tight whitespace-nowrap">
							{cat.label}
						</span>
					</Link>
				))}
			</div>
		</section>
	);
}
