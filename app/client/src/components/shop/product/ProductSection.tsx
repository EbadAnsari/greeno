import { DynamicIcon, IconName } from "@components/icons/DynamicIcon";
import { Product } from "@shared/types";
import { memo } from "react";
import { ProductCard } from "./Card";
import { ProductCardVariant } from "./ProductCard.types";

interface ProductSectionProps {
	icon?: IconName;
	title: string;
	subtitle?: string;
	products: Product[];
	more?: { to: string; label: string };
	className?: string;
	productCardVariant?: ProductCardVariant;
}

export const ProductSection = memo(
	({
		icon,
		title,
		subtitle,
		products,
		className,
		more,
		productCardVariant = "default",
	}: ProductSectionProps) => {
		if (products.length === 0) return null;

		return (
			<section className={className}>
				<div className="flex items-center gap-1.5 mb-1.5">
					{icon && (
						<DynamicIcon
							name={icon}
							className="w-4 h-4 text-primary"
							strokeWidth={1.7}
							aria-hidden="true"
						/>
					)}
					<h2 className="font-sans font-bold text-[#111D07] text-[16px] tracking-tight">
						{title}
					</h2>
				</div>
				{/* {subtitle && (
							<p className="col-start-2 row-start-2 mt-0.5 font-medium text-gray-500 text-xs">
								{subtitle}
							</p>
						)} */}

				{/* Grid */}
				<div className="gap-3 sm:gap-4 grid grid-flow-col auto-cols-[calc((100%-0.75rem)/4)] md:auto-cols-[calc((100%-3rem)/4)] pb-2 overflow-x-auto snap-mandatory snap-x">
					{products.map((p) => (
						<ProductCard
							key={p.pid}
							product={p}
							variant={productCardVariant}
						/>
					))}
				</div>
			</section>
		);
	},
);
