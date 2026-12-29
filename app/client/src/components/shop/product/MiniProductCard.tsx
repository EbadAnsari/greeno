import { AppRoutes } from "@routes";
import { useCart } from "@stores/client";
import { Minus, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { MiniCardVariantProps } from "./ProductCard.types";

export function MiniProductCard({ product }: MiniCardVariantProps) {
	const { getCartProductByID, addToCart } = useCart();

	const cartProduct = getCartProductByID(product.pid);

	return (
		<article className="relative flex flex-col justify-between bg-white shadow-[0_2px_8px_rgba(0,0,0,0.06)] p-2 sm:p-2.5 border border-[#edf0ea] rounded-lg min-w-0 overflow-hidden">
			<Link
				to={AppRoutes.app.product.pdp(product.pid)}
				className="block mb-1.5 w-full cursor-pointer"
			>
				<img
					src={product.media.image}
					alt={product.name}
					className="rounded-lg w-full h-18 sm:h-20 object-cover"
					loading="lazy"
				/>
			</Link>

			<div className="flex flex-col min-w-0">
				<Link
					to={AppRoutes.app.product.pdp(product.pid)}
					className="max-w-full font-bold text-[#101510] text-[12px] sm:text-[13px] hover:text-primary line-clamp-2 leading-tight transition-colors cursor-pointer"
				>
					{product.name}
				</Link>

				<span className="mt-0.5 text-[#59616a] text-[11px] sm:text-[12px] truncate leading-snug">
					{product.pricing.unit}
				</span>
			</div>

			<div className="flex justify-between items-center gap-1 mt-1.5 min-w-0">
				<div className="flex flex-col min-w-0">
					<b className="font-bold text-[#101510] text-[13px] sm:text-[14px] leading-none whitespace-nowrap">
						₹{product.pricing.price}
					</b>
					{product.pricing.originalPrice &&
						product.pricing.originalPrice >
							product.pricing.price && (
							<del className="mt-0.5 text-[#777] text-[10px] leading-none whitespace-nowrap">
								₹{product.pricing.originalPrice}
							</del>
						)}
				</div>

				{cartProduct ? (
					<div className="flex items-center gap-1 bg-[#e9f8dc] px-1 py-0.5 rounded-full font-bold text-[#185b12] text-[12px] leading-none shrink-0">
						<button
							type="button"
							onClick={() => addToCart(product, -1)}
							aria-label={`Decrease quantity of ${product.name}`}
							className="flex justify-center items-center bg-transparent hover:bg-[#185b12]/10 border-0 rounded-full size-5.5 text-[#185b12] cursor-pointer"
						>
							<Minus className="size-3" strokeWidth={2.4} />
						</button>
						<span className="min-w-3 text-center">
							{cartProduct.quantity}
						</span>
						<button
							type="button"
							onClick={() => addToCart(product, 1)}
							aria-label={`Increase quantity of ${product.name}`}
							className="flex justify-center items-center bg-transparent hover:bg-[#185b12]/10 border-0 rounded-full size-5.5 text-[#185b12] cursor-pointer"
						>
							<Plus className="size-3" strokeWidth={2.4} />
						</button>
					</div>
				) : (
					<button
						type="button"
						onClick={() => addToCart(product, 1)}
						disabled={!product.availability.inStock}
						aria-label={`Add ${product.name}`}
						className={`flex justify-center items-center border-0 rounded-full size-6.5 sm:size-7.5 transition-all shrink-0 ${
							product.availability.inStock
								? "bg-[#e9f8dc] text-[#185b12] hover:brightness-95 active:scale-95 cursor-pointer"
								: "bg-gray-100 text-gray-400 cursor-not-allowed"
						}`}
					>
						<Plus className="size-3.5 sm:size-4" strokeWidth={2.2} />
					</button>
				)}
			</div>
		</article>
	);
}
