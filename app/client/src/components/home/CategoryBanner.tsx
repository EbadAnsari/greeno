import { AppRoutes } from "@routes";
import { LayoutGrid } from "lucide-react";
import { Link } from "react-router-dom";

export const CATEGORIES_LIST = [
	{
		type: "fruits",
		label: "Fruits",
		to: AppRoutes.app.shop.category("fruits"),
		bgClass: "bg-[#f2f7e5]",
		icon: "citrus",
		image: "/categories/fruits.webp",
	},
	{
		type: "vegetables",
		label: "Vegetables",
		to: AppRoutes.app.shop.category("vegetables"),
		bgClass: "bg-[#f2f7e5]",
		icon: "leafy-green",
		image: "/categories/vegetables.webp",
	},
	{
		type: "flowers",
		label: "Flowers",
		to: AppRoutes.app.shop.category("flowers"),
		bgClass: "bg-[#fdf0ec]",
		icon: "flower-2",
		image: "/categories/flowers.webp",
	},
	{
		type: "cut-veg",
		label: "Cut Veg",
		to: AppRoutes.app.shop.category("cut-veg"),
		bgClass: "bg-[#fff4e6]",
		icon: "salad",
		image: "/categories/cut-veg.webp",
	},
	{
		type: "all",
		label: "All",
		to: AppRoutes.app.shop.index,
		bgClass: "bg-[#f2f7e5]",
		icon: "layout-grid",
	},
];

export function CategoryBanner({}: { className?: string }) {
	return (
		<section id="shop-by-category-section" aria-label="Shop by Category">
			<div className="flex items-center gap-2 mb-1.5">
				<span
					className="bg-[#4B8B20] rounded-full w-0.75 h-3.75"
					aria-hidden="true"
				/>
				<h2 className="font-sans font-bold text-[#111D07] text-[16px] tracking-tight">
					Shop by Category
				</h2>
			</div>

			<div className="gap-1.5 grid grid-cols-5">
				{CATEGORIES_LIST.map((cat) => (
					<Link
						to={cat.to}
						key={cat.type}
						className="flex flex-col justify-between items-center bg-[#FAFDF8] hover:bg-[#EFF7E4] px-1 py-1.5 border border-[#EDF2E7] rounded-xl min-h-17 active:scale-[0.97] transition-all cursor-pointer"
					>
						<div className="flex justify-center items-center w-full max-h-11 aspect-4/3 overflow-hidden">
							{cat.image ? (
								<img
									src={cat.image}
									alt={cat.label}
									loading="lazy"
									decoding="async"
									referrerPolicy="no-referrer"
									className="w-full h-full object-contain"
								/>
							) : (
								<LayoutGrid
									className="w-6 h-6 text-[#498B1E]"
									aria-hidden="true"
								/>
							)}
						</div>
						<span className="mt-1 font-bold text-[#162409] text-[9.5px] min-[380px]:text-[10.5px] leading-tight whitespace-nowrap">
							{cat.label}
						</span>
					</Link>
				))}
			</div>
		</section>
	);
}
