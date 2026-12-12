import { AppRoutes } from "@routes";
import { Minus, Plus } from "lucide-react";
import { memo } from "react";
import { Link } from "react-router-dom";
import { ProductCardVariantProps } from "./ProductCard.types";

export const MiniProductCard = memo(
	({
		product,
		quantityInCart,
		onQuantityChange,
	}: Pick<
		ProductCardVariantProps,
		"product" | "quantityInCart" | "onQuantityChange"
	>) => {
		return (
			<article className="relative flex flex-col justify-between bg-white shadow-[0_2px_8px_rgba(0,0,0,0.06)] p-2.5 border border-[#edf0ea] rounded-[14px] min-w-0 overflow-hidden">
				<Link
					to={AppRoutes.app.product.pdp(product.pid)}
					className="block mb-1.5 w-full cursor-pointer"
				>
					<img
						src={product.media.image}
						alt={product.name}
						className="w-full h-18 sm:h-20 object-contain"
						loading="lazy"
					/>
				</Link>

				<div className="flex flex-col min-w-0">
					<Link
						to={AppRoutes.app.product.pdp(product.pid)}
						className="max-w-full font-bold text-[#101510] text-[13px] sm:text-[14px] hover:text-primary truncate leading-tight transition-colors cursor-pointer"
					>
						{product.name}
					</Link>

					<span className="mt-0.5 text-[#59616a] text-[11px] sm:text-[12px] truncate leading-snug">
						{product.pricing.unit}
					</span>
				</div>

				<div className="flex justify-between items-center gap-1.5 mt-1.5">
					<div className="flex items-baseline gap-1 min-w-0">
						<b className="font-bold text-[#101510] text-[14px] sm:text-[15px] leading-none whitespace-nowrap">
							₹{product.pricing.price}
						</b>
						{product.pricing.originalPrice &&
							product.pricing.originalPrice >
								product.pricing.price && (
								<del className="text-[#666] text-[10px] leading-none whitespace-nowrap">
									₹{product.pricing.originalPrice}
								</del>
							)}
					</div>

					{quantityInCart === 0 ? (
						<button
							type="button"
							onClick={() => onQuantityChange(product, 1)}
							disabled={!product.availability.inStock}
							aria-label={`Add ${product.name}`}
							className={`flex justify-center items-center border-0 rounded-full size-7.5 transition-all shrink-0 ${
								product.availability.inStock
									? "bg-[#e9f8dc] text-[#185b12] hover:brightness-95 active:scale-95 cursor-pointer"
									: "bg-gray-100 text-gray-400 cursor-not-allowed"
							}`}
						>
							<Plus className="size-4" strokeWidth={2.2} />
						</button>
					) : (
						<div className="flex items-center gap-1 bg-[#e9f8dc] px-1 py-0.5 rounded-full font-bold text-[#185b12] text-[12px] leading-none shrink-0">
							<button
								type="button"
								onClick={() => onQuantityChange(product, -1)}
								aria-label={`Decrease quantity of ${product.name}`}
								className="flex justify-center items-center bg-transparent hover:bg-[#185b12]/10 border-0 rounded-full size-5.5 text-[#185b12] cursor-pointer"
							>
								<Minus className="size-3" strokeWidth={2.4} />
							</button>
							<span className="min-w-3 text-center">
								{quantityInCart}
							</span>
							<button
								type="button"
								onClick={() => onQuantityChange(product, 1)}
								aria-label={`Increase quantity of ${product.name}`}
								className="flex justify-center items-center bg-transparent hover:bg-[#185b12]/10 border-0 rounded-full size-5.5 text-[#185b12] cursor-pointer"
							>
								<Plus className="size-3" strokeWidth={2.4} />
							</button>
						</div>
					)}
				</div>
			</article>
		);
	},
);
