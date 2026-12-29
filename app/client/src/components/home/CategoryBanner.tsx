import { CategoryListing } from "@components/shop/product/CategoryListing";
import { useNavigate } from "react-router-dom";

export function CategoryBanner({ className }: { className?: string }) {
	const navigate = useNavigate();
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

			<CategoryListing
				size="sm"
				onCategorySelected={(category) => {
					navigate(category.to);
				}}
			/>
		</section>
	);
}
