import { CATEGORIES_LIST } from "@components/home/CategoryBanner";
import { ProductsType } from "@shared/types";
import { Link } from "react-router-dom";

interface CategoriesProps {
	selectedCategory: ProductsType.Category["type"];
}

export function Categories({ selectedCategory }: CategoriesProps) {
	return (
		<div
			className="flex gap-1.5 pt-1.25 pb-2.5 overflow-y-scroll"
			role="tablist"
			aria-label="Product categories"
		>
			{CATEGORIES_LIST.map(({ type, to }) => {
				const label = type.replaceAll("-", " ").toUpperCase();
				const isActive = selectedCategory === type;

				return (
					<Link
						key={type}
						to={to}
						type="button"
						role="tab"
						aria-selected={isActive}
						className={`whitespace-nowrap rounded-3xl grow px-2 text-xs sm:text-base py-1 font-bold shadow-[0_2px_4px_#0002] cursor-pointer border-0 transition-opacity ${
							isActive
								? "bg-linear-to-b from-[#70b800] to-[#205900] text-white"
								: "bg-white text-[#101510] hover:opacity-90"
						}`}
					>
						{label}
					</Link>
				);
			})}
		</div>
	);
}
