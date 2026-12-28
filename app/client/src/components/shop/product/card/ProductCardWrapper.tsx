import { PropsWithChildren } from "react";
import { twMerge } from "tailwind-merge";

interface ProductCardWrappeProps extends PropsWithChildren {
	className?: string;
	layout?: "row" | "col";
}

export function ProductCardWrapper({
	children,
	className,
	layout = "col",
}: Readonly<ProductCardWrappeProps>) {
	return (
		<article
			className={twMerge(
				"group flex justify-between bg-white shadow-[0_1px_2px_rgba(20,31,10,0.03)] sm:shadow-xs hover:sm:shadow-md p-1.5 sm:p-2 md:p-2.5 xl:p-3 border border-[#EAEFE4] hover:sm:border-[#CFE0B8] rounded-xl sm:rounded-2xl w-auto transition-all duration-200 snap-start shrink-0",
				layout === "row" ? "flex-row" : "flex-col",
				className,
			)}
		>
			{children}
		</article>
	);
}
