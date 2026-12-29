import { DynamicIcon, IconName } from "@components/icons/DynamicIcon";
import { Product } from "@shared/types";
import { ArrowRight } from "lucide-react";
import { memo, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { twMerge } from "tailwind-merge";
import { ProductCard } from "./ProductCard";
import { StandardProductCardVariant } from "./ProductCard.types";

interface ProductSectionProps {
	icon?: IconName;
	title?: string;
	subtitle?: string;
	products: Product[];
	more?: { to: string; label: string };
	className?: string;
	productCardVariant?: StandardProductCardVariant;
	columns?: number;
}

function getResponsiveColumns(baseCols: number): number {
	if (typeof window === "undefined") return baseCols;
	const width = window.innerWidth;
	if (width < 640) return baseCols;
	if (width < 1024) return Math.min(6, baseCols + 1);
	return Math.min(6, baseCols + 2);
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
		columns = 6,
	}: ProductSectionProps) => {
		const [effectiveCols, setEffectiveCols] = useState(() =>
			getResponsiveColumns(columns),
		);

		useEffect(() => {
			const update = () =>
				setEffectiveCols(getResponsiveColumns(columns));
			update();
			window.addEventListener("resize", update);
			return () => window.removeEventListener("resize", update);
		}, [columns]);

		if (products.length === 0) return null;

		return (
			<section className={twMerge("relative", className)}>
				<div className="flex justify-between items-center gap-3 mb-2.5 sm:mb-3.5 md:mb-4">
					<div className="flex items-start gap-2 sm:gap-2 h-min">
						{icon === "line" ? (
							<span
								className="bg-[#4B8B20] rounded-full w-0.75 sm:w-1 h-4 sm:h-5 md:h-6 lg:h-6.5 shrink-0"
								aria-hidden="true"
							/>
						) : (
							icon && (
								<span className="inline-flex justify-center items-center mt-1 lg:mt-1.5 aspect-square shrink-0">
									<DynamicIcon
										name={icon}
										className="size-4 sm:size-5 md:size-5.5 lg:size-6 text-primary"
										strokeWidth={1.8}
										aria-hidden="true"
									/>
								</span>
							)
						)}

						<div className="flex flex-col justify-center h-min">
							<h2 className="font-sans font-bold text-[#111D07] text-[16px] lg:text-[22px] sm:text-lg md:text-xl leading-tight tracking-tight">
								{title}
							</h2>
							{subtitle && (
								<p className="mt-0.5 text-[#556348] text-[11px] md:text-[13px] sm:text-xs truncate leading-snug">
									{subtitle}
								</p>
							)}
						</div>
					</div>

					{more && (
						<Link
							to={more.to}
							className="inline-flex items-center gap-1 hover:bg-[#F2F8EA] px-2 sm:px-3 py-1 sm:py-1.5 rounded-full font-semibold text-primary sm:text-[13px] hover:text-primary-hover text-xs md:text-sm whitespace-nowrap transition-colors shrink-0"
						>
							<span>{more.label}</span>
							<ArrowRight
								className="w-3.5 sm:w-4 h-3.5 sm:h-4"
								aria-hidden="true"
							/>
						</Link>
					)}
				</div>

				{/* Horizontal scrollable strip with responsive column count */}
				<div
					className="gap-2 sm:gap-3 md:gap-3.5 xl:gap-4 grid grid-flow-col pb-1 overflow-x-auto scroll-smooth snap-mandatory snap-x no-scrollbar"
					style={{
						gridAutoColumns: `calc((100% - ${(effectiveCols - 1) * 0.75}rem) / ${effectiveCols})`,
					}}
				>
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
