import { Button } from "@components/ui/Button";
import { AppRoutes } from "@routes";
import { useCart } from "@stores/client";
import { calculateDiscount } from "@utils/plp.utils";
import { formatInr } from "@utils/product.utils";
import { Link } from "react-router-dom";
import { MiniCardVariantProps } from "./ProductCard.types";

export function MiniProductCard({ product }: MiniCardVariantProps) {
	const { getCartProductByID, addToCart } = useCart();

	const cartProduct = getCartProductByID(product.pid);
	const discount = calculateDiscount(product);

	return (
		<article
			key={`pick-${product.pid}`}
			data-fresh-pick={product.pid}
			className="flex flex-col justify-between bg-white shadow-[0_1px_2px_rgba(20,31,10,0.04)] p-1.5 border border-[#E6EEE0] rounded-xl w-full snap-start shrink-0"
		>
			<div className="flex items-center mb-1">
				<span className="inline-block bg-[#FFEBE4] px-1 py-[0.5px] rounded-sm font-extrabold tabular-nums text-[#D8491C] text-[7.5px] leading-tight whitespace-nowrap">
					{discount}% OFF
				</span>
			</div>

			<Link
				to={AppRoutes.app.product.pdp(product.pid)}
				aria-label={`Inspect ${product.name}`}
				className="block bg-white rounded w-full aspect-4/3 overflow-hidden cursor-pointer"
			>
				<img
					src={product.media.image}
					alt={product.name}
					loading="eager"
					fetchPriority="high"
					referrerPolicy="no-referrer"
					className="rounded-lg w-full h-full object-cover"
				/>
			</Link>

			<div className="mt-1">
				<Link
					to={AppRoutes.app.product.pdp(product.pid)}
					className="block w-full text-left cursor-pointer"
				>
					<h3 className="font-bold text-[#141F0A] text-[9.5px] truncate leading-tight">
						{product.name}
					</h3>
				</Link>
				<p className="text-[#66725B] text-[8.5px] truncate leading-tight">
					{product.pricing.unit}
				</p>

				<div className="flex justify-between items-center gap-1 mt-1">
					<span className="font-extrabold tabular-nums text-[#111D07] text-[10.5px] leading-none">
						{formatInr(product.pricing.price)}
					</span>

					{cartProduct ? (
						<Button
							prefix="minus"
							size="xxs"
							className="w-auto"
							prefixOnClick={() => addToCart(product, -1)}
							suffix="plus"
							suffixOnClick={() => addToCart(product, 1)}
						>
							{cartProduct.quantity}
						</Button>
					) : (
						<Button
							size="xxs"
							className="w-auto"
							onClick={() => addToCart(product, 1)}
							aria-label={`Quick add ${product.name}`}
						>
							ADD
						</Button>
					)}
				</div>
			</div>
		</article>
	);
}
