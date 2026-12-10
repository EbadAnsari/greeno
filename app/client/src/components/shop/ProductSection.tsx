import { DynamicIcon, IconName } from "@components/icons/DynamicIcon";
import { Product } from "@shared/types";
import { memo } from "react";
import { ProductCard } from "./ProductCard";

interface ProductSectionProps {
	icon: IconName;
	title: string;
	subtitle?: string;
	products: Product[];
}

export const ProductSection = memo(
	({ icon, title, subtitle, products }: ProductSectionProps) => {
		if (products.length === 0) return null;

		return (
			<section className="mb-8">
				{/* Section Header */}
				<div className="grid grid-cols-[auto_1fr] items-center gap-x-2.5 mb-3.5 px-1">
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

				{/* Grid */}
				<div className="gap-3 sm:gap-4 grid grid-flow-col auto-cols-[calc((100%-0.75rem)/2)] md:auto-cols-[calc((100%-3rem)/4)] pb-2 overflow-x-auto snap-x snap-mandatory">
					{products.map((p) => (
						<ProductCard key={p.pid} product={p} />
					))}
				</div>
			</section>
		);
	},
);
