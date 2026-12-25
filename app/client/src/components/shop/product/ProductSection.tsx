import { DynamicIcon, IconName } from "@components/icons/DynamicIcon";
import { Product } from "@shared/types";
import { ArrowRight } from "lucide-react";
import { memo } from "react";
import { Link } from "react-router-dom";
import { twMerge } from "tailwind-merge";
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
			<section className={twMerge("relative", className)}>
				<div className="flex justify-between items-center gap-3 mb-2.5 sm:mb-3.5 md:mb-4">
					<div className="flex items-center gap-2 sm:gap-2.5 md:gap-3 min-w-0">
						{icon === "line" ? (
							<span
								className="bg-[#4B8B20] rounded-full w-0.75 sm:w-1 h-4 sm:h-5 md:h-6 lg:h-6.5 shrink-0"
								aria-hidden="true"
							/>
						) : (
							icon && (
								<span className="inline-flex justify-center items-center sm:bg-[#F2F8EA] sm:p-1.5 md:p-2 sm:border sm:border-[#DDEBCB] sm:rounded-lg md:rounded-xl shrink-0">
									<DynamicIcon
										name={icon}
										className="w-4 sm:w-4.5 md:w-5 lg:w-5.5 h-4 sm:h-4.5 md:h-5 lg:h-5.5 text-primary"
										strokeWidth={1.8}
										aria-hidden="true"
									/>
								</span>
							)
						)}

						<div className="min-w-0">
							<h2 className="font-sans font-bold text-[#111D07] text-[16px] sm:text-lg md:text-xl lg:text-[22px] leading-tight tracking-tight">
								{title}
							</h2>
							{subtitle && (
								<p className="mt-0.5 text-[#556348] text-[11px] sm:text-xs md:text-[13px] truncate leading-snug">
									{subtitle}
								</p>
							)}
						</div>
					</div>

					{more && (
						<Link
							to={more.to}
							className="inline-flex items-center gap-1 hover:bg-[#F2F8EA] px-2 sm:px-3 py-1 sm:py-1.5 rounded-full font-semibold text-primary hover:text-primary-hover text-xs sm:text-[13px] md:text-sm whitespace-nowrap transition-colors shrink-0"
						>
							<span>{more.label}</span>
							<ArrowRight
								className="w-3.5 sm:w-4 h-3.5 sm:h-4"
								aria-hidden="true"
							/>
						</Link>
					)}
				</div>

				{/* Horizontal 6-column-on-laptop scrollable strip */}
				<div className="gap-2.5 sm:gap-3 md:gap-3.5 xl:gap-4 grid grid-flow-col auto-cols-[calc((100%-1.25rem)/3.25)] min-[480px]:auto-cols-[calc((100%-1.875rem)/4)] sm:auto-cols-[calc((100%-2.25rem)/4)] md:auto-cols-[calc((100%-3.5rem)/5)] lg:auto-cols-[calc((100%-4.375rem)/6)] xl:auto-cols-[calc((100%-5rem)/6)] pb-1 overflow-x-auto snap-mandatory snap-x no-scrollbar scroll-smooth">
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
