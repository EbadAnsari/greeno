import { Product } from "@shared/types";
import { memo } from "react";
import { ProductCard } from "./ProductCard";

interface ProductSectionProps {
	title: string;
	subtitle?: string;
	products: Product[];
}

export const ProductSection = memo(
	({ title, subtitle, products }: ProductSectionProps) => {
		if (products.length === 0) return null;

		return (
			<section className="mb-8">
				{/* Section Header */}
				<div className="flex justify-between items-center mb-3.5 px-1">
					<div>
						<div className="flex items-center gap-2">
							{/* {icon && (
							<span className="text-[#2e7d32] text-xl material-symbols-outlined">
								{icon}
							</span>
						)} */}
							<h3 className="font-extrabold text-gray-900 text-base sm:text-lg tracking-tight">
								{title}
							</h3>
						</div>
						{subtitle && (
							<p className="mt-0.5 font-medium text-gray-500 text-xs">
								{subtitle}
							</p>
						)}
					</div>
				</div>

				{/* Grid */}
				<div className="gap-3 sm:gap-4 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
					{products.map((p) => (
						<ProductCard key={p.pid} product={p} />
					))}
				</div>
			</section>
		);
	},
);
