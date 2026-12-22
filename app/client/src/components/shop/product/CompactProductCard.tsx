import { Button } from "@components/ui/Button";
import { AppRoutes } from "@routes";
import { useCart } from "@stores/client";
import { formatInr } from "@utils/product.utils";
import { Leaf } from "lucide-react";
import { memo } from "react";
import { Link } from "react-router-dom";
import { ProductCardVariantProps } from "./ProductCard.types";

interface CompactProductCardProps extends ProductCardVariantProps {}

export const CompactProductCard = memo(
	({ product }: CompactProductCardProps) => {
		const { getCartProductByID, addToCart } = useCart();

		const discount = Math.floor(
			((product.pricing.originalPrice - product.pricing.price) /
				product.pricing.originalPrice) *
				100,
		);

		const productInCart = getCartProductByID(product.pid);

		return (
			<article
				key={product.pid}
				data-product-id={product.pid}
				className="flex flex-col justify-between bg-white shadow-[0_1px_2px_rgba(20,31,10,0.03)] p-1.5 border border-[#EAEFE4] rounded-xl w-24 min-[385px]:w-auto min-[385px]:min-w-0 snap-start shrink-0"
			>
				<div>
					<div className="flex items-center mb-0.5">
						<span className="inline-block bg-[#E8F4DC] px-1.5 py-px rounded-sm font-bold tabular-nums text-[#255D10] text-[9px] leading-tight whitespace-nowrap">
							{discount}% OFF
						</span>
					</div>

					<Link
						to={AppRoutes.app.product.pdp(product.pid)}
						aria-label={`View ${product.name}`}
						className="block bg-white rounded-md focus-visible:outline-2 focus-visible:outline-primary w-full aspect-4/3 overflow-hidden cursor-pointer"
					>
						{product.media.image ? (
							<img
								src={product.media.image}
								alt={product.name}
								decoding="async"
								referrerPolicy="no-referrer"
								className="w-full h-full object-contain"
							/>
						) : (
							<div className="flex justify-center items-center bg-[#F5F9EE] w-full h-full text-[#3D7E1C]">
								<Leaf className="w-5 h-5" aria-hidden="true" />
							</div>
						)}
					</Link>
				</div>

				<div className="mt-1">
					<Link
						to={AppRoutes.app.product.pdp(product.pid)}
						className="block w-full text-left cursor-pointer"
					>
						<h3 className="font-sans font-bold text-[#111D07] text-[11.5px] min-[405px]:text-[12px] truncate leading-[1.15]">
							{product.name}
						</h3>
					</Link>
					<p className="mt-px text-[#66725B] text-[10px] leading-tight">
						{product.pricing.unit}
					</p>

					<div className="flex items-baseline gap-1 mt-0.5 mb-1">
						<span className="font-bold tabular-nums text-[#111D07] text-[13px] min-[405px]:text-[13.5px]">
							{formatInr(product.pricing.price)}
						</span>
						{product.pricing.originalPrice &&
							product.pricing.originalPrice >
								product.pricing.price && (
								<span className="tabular-nums text-[#8E9685] text-[9.5px] line-through">
									{formatInr(product.pricing.originalPrice)}
								</span>
							)}
					</div>

					{productInCart ? (
						<Button
							variant="primary"
							size="xs"
							prefix="minus"
							suffix="plus"
							prefixOnClick={() => {
								addToCart(product, -1);
							}}
							suffixOnClick={() => {
								addToCart(product);
							}}
							className="flex-1 justify-between"
							aria-label={`${product.name} quantity controls`}
						>
							<span className="font-bold tabular-nums text-[11px]">
								{productInCart.quantity}
							</span>
						</Button>
					) : (
						<Button
							variant="secondary"
							size="xs"
							onClick={() => addToCart(product)}
							aria-label={`Add ${product.name} to cart`}
							prefix="shopping-cart"
						>
							Add
						</Button>
					)}
				</div>
			</article>
		);
	},
);
