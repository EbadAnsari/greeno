import { AppRoutes } from "@routes";
import {
	ArrowRight,
	Diamond,
	Gift,
	Package,
	ShieldCheck,
	Sprout,
	UtensilsCrossed,
} from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { CATEGORIES } from "../data/mockData";

const CATEGORY_ICON_MAP: Record<string, ReactNode> = {
	fresh: <Sprout className="w-7 h-7 text-[#2e7d32]" />,
	ready: <UtensilsCrossed className="w-7 h-7 text-[#ff9800]" />,
	premium: <Diamond className="w-7 h-7 text-[#2e7d32]" />,
	boxes: <Package className="w-7 h-7 text-gray-500" />,
	bouquets: <Gift className="w-7 h-7 text-gray-500" />,
	immunity: <ShieldCheck className="w-7 h-7 text-[#2e7d32]" />,
};

export function Categories() {
	return (
		<section className="pb-10">
			<div className="flex justify-between items-center mb-6 px-6">
				<h2 className="font-heading font-extrabold text-gray-900 text-2xl tracking-tight">
					Categories
				</h2>
				<Link
					to={AppRoutes.app.shop.index}
					className="flex items-center gap-1 font-bold text-[#2e7d32] text-sm hover:underline"
				>
					<span>View All</span>
					<ArrowRight className="w-4 h-4" />
				</Link>
			</div>

			<div className="flex gap-5 px-6 pb-4 overflow-x-auto scroll-smooth no-scrollbar">
				{CATEGORIES.map((category) => {
					return (
						<Link
							key={category.category}
							to={AppRoutes.app.shop.category(category.category)}
							className="group flex flex-col items-center gap-3 focus:outline-none min-w-19.5"
						>
							<div className="flex justify-center items-center bg-white premium-shadow border border-gray-100/80 hover:border-gray-200 rounded-4xl w-18 sm:w-20 h-18 sm:h-20 text-gray-700 transition-all card-interaction">
								{CATEGORY_ICON_MAP[category.category] || (
									<Sprout className="w-7 h-7 text-gray-500" />
								)}
							</div>
							<span className="font-bold text-[13px] text-gray-600 transition-colors">
								{category.name}
							</span>
						</Link>
					);
				})}
			</div>
		</section>
	);
}
