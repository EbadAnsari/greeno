import { Link } from "react-router-dom";
import { CATEGORIES } from "../data/mockData";
import { AppRoutes } from "../pages/router/route";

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
					<span className="text-[16px] material-symbols-outlined">
						arrow_forward
					</span>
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
								<span
									className={`material-symbols-outlined text-[30px] font-light ${
										category.colorClass
									}`}
								>
									{category.icon}
								</span>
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
