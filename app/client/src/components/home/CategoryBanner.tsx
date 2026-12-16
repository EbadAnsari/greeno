import { Category } from "@/src/types";
import { AppRoutes } from "@routes";
import { Vomit } from "@shared/types";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export const CATEGORIES_LIST: (Vomit<Category, "category"> & {
	image: string;
	to: string;
	bgClass: string;
	category: Category["category"] | "all";
})[] = [
	{
		category: "all",
		label: "All",
		to: AppRoutes.app.shop.index,
		bgClass: "bg-[#f2f7e5]",
		icon: "layout-grid",
		image: "/categories/all.jpg",
	},
	{
		category: "fruits",
		label: "Fruits",
		to: AppRoutes.app.shop.category("fruits"),
		bgClass: "bg-[#f2f7e5]",
		icon: "citrus",
		image: "/categories/fruits.jpg",
	},
	{
		category: "vegetables",
		label: "Vegetables",
		to: AppRoutes.app.shop.category("vegetables"),
		bgClass: "bg-[#f2f7e5]",
		icon: "leafy-green",
		image: "/categories/vegetables.jpg",
	},
	{
		category: "flowers",
		label: "Flowers",
		to: AppRoutes.app.shop.category("flowers"),
		bgClass: "bg-[#fdf0ec]",
		icon: "flower-2",
		image: "/categories/flowers.jpg",
	},
	{
		category: "cut-veg",
		label: "Cut Veg",
		to: AppRoutes.app.shop.category("cut-veg"),
		bgClass: "bg-[#fff4e6]",
		icon: "salad",
		image: "/categories/cut-veg.jpg",
	},
] as const;

export function CategoryBanner({ className }: { className?: string }) {
	return (
		<section className={className}>
			<div className="flex justify-between items-center mb-3.5 px-1">
				<h2 className="flex items-center gap-2.5 before:bg-linear-to-b before:from-[#82d400] before:to-[#008600] before:rounded-[5px] before:w-1.25 before:h-[1em] font-bold text-[clamp(18px,3.7vw,32px)] text-gray-900 tracking-[-0.5px] before:shrink-0">
					Shop by Category
				</h2>
				<Link
					to={AppRoutes.app.shop.index}
					className="flex items-center gap-1 font-bold text-primary text-xs sm:text-sm hover:underline"
				>
					<span>View All</span>
					<ArrowRight className="w-4 h-4" />
				</Link>
			</div>

			<div className="gap-2 grid grid-cols-5">
				{CATEGORIES_LIST.map((category) => (
					<Link
						key={category.category}
						to={category.to}
						className={`group flex flex-col items-center justify-center gap-1.5 rounded-2xl px-0.75 pt-1.5 pb-2.5 min-w-0 text-center font-bold text-[clamp(10px,2.3vw,20px)] text-gray-900 transition-transform active:scale-95 hover:brightness-95 ${category.bgClass}`}
					>
						<div className="rounded-xl w-full aspect-[1.4] overflow-hidden">
							<img
								src={category.image}
								alt={category.label}
								className="w-full h-full object-contain"
								loading="lazy"
							/>
						</div>
						<span className="px-0.5 w-full truncate leading-tight">
							{category.label}
						</span>
					</Link>
				))}
			</div>
		</section>
	);
}
