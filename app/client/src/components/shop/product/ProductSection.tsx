import { DynamicIcon, IconName } from "@components/icons/DynamicIcon";
import { Product } from "@shared/types";
import { memo } from "react";
import { Link } from "react-router-dom";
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
				{/* Section Header */}
				<div className="flex justify-between items-center mb-3.5 px-1">
					<div className="items-center gap-x-2.5 grid grid-cols-[auto_1fr]">
						{icon && (
							<DynamicIcon
								name={icon}
								className="col-start-1 row-start-1 w-6 sm:w-7 h-6 sm:h-7 text-primary shrink-0"
								strokeWidth={1.7}
								aria-hidden="true"
							/>
						)}
						<h2 className="col-start-2 row-start-1 font-bold text-[clamp(18px,3.7vw,32px)] text-gray-900 tracking-[-0.5px]">
							{title}
						</h2>
						{subtitle && (
							<p className="col-start-2 row-start-2 mt-0.5 font-medium text-gray-500 text-xs">
								{subtitle}
							</p>
						)}
					</div>
					{more && (
						<Link
							className="font-bold text-primary hover:underline"
							to={more.to}
						>
							{more.label}
						</Link>
					)}
				</div>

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
