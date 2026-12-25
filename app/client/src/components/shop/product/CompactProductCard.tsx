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

		const discount =
			product.pricing.originalPrice &&
			product.pricing.originalPrice > product.pricing.price
				? Math.floor(
						((product.pricing.originalPrice -
							product.pricing.price) /
							product.pricing.originalPrice) *
							100,
					)
				: 0;

		const productInCart = getCartProductByID(product.pid);

		return (
			<article
				key={product.pid}
				data-product-id={product.pid}
				className="group flex flex-col justify-between bg-white shadow-[0_1px_2px_rgba(20,31,10,0.03)] sm:shadow-xs hover:sm:shadow-md p-1.5 sm:p-2 md:p-2.5 xl:p-3 border border-[#EAEFE4] hover:sm:border-[#CFE0B8] rounded-xl sm:rounded-2xl w-auto transition-all duration-200 snap-start shrink-0"
			>
				<div>
					<div className="flex items-center mb-0.5 sm:mb-1.5 min-h-3.5 sm:min-h-4.5">
						{discount > 0 && (
							<span className="inline-block bg-[#E8F4DC] px-1.5 sm:px-2 py-px sm:py-0.5 rounded-sm sm:rounded-md font-bold tabular-nums text-[#255D10] text-[9px] sm:text-[10.5px] md:text-[11px] leading-tight whitespace-nowrap">
								{discount}% OFF
							</span>
						)}
					</div>

					<Link
						to={AppRoutes.app.product.pdp(product.pid)}
						aria-label={`View ${product.name}`}
						className="block bg-white rounded-md sm:rounded-lg md:rounded-xl focus-visible:outline-2 focus-visible:outline-primary w-full aspect-4/3 overflow-hidden cursor-pointer"
					>
						{product.media.image ? (
							<img
								src={product.media.image}
								alt={product.name}
								decoding="async"
								referrerPolicy="no-referrer"
								className="w-full h-full object-cover sm:group-hover:scale-105 transition-transform duration-300"
							/>
						) : (
							<div className="flex justify-center items-center bg-[#F5F9EE] w-full h-full text-[#3D7E1C]">
								<Leaf
									className="w-5 sm:w-6 md:w-7 h-5 sm:h-6 md:h-7"
									aria-hidden="true"
								/>
							</div>
						)}
					</Link>
				</div>

				<div className="mt-1 sm:mt-2 md:mt-2.5">
					<Link
						to={AppRoutes.app.product.pdp(product.pid)}
						className="block w-full text-left cursor-pointer"
					>
						<h3 className="font-sans font-bold text-[#111D07] text-[11.5px] sm:group-hover:text-primary sm:text-[13px] min-[405px]:text-[12px] md:text-[13.5px] lg:text-sm truncate leading-[1.15] sm:leading-snug transition-colors">
							{product.name}
						</h3>
					</Link>
					<p className="mt-px sm:mt-0.5 text-[#66725B] text-[10px] sm:text-[11.5px] md:text-xs truncate leading-tight">
						{product.pricing.unit}
					</p>

					<div className="flex flex-wrap items-baseline gap-1 sm:gap-1.5 mt-0.5 sm:mt-1.5 mb-1 sm:mb-2 md:mb-2.5">
						<span className="font-bold tabular-nums text-[#111D07] text-[13px] sm:text-[14.5px] min-[405px]:text-[13.5px] md:text-[15px] xl:text-base">
							{formatInr(product.pricing.price)}
						</span>
						{product.pricing.originalPrice &&
							product.pricing.originalPrice >
								product.pricing.price && (
								<span className="tabular-nums text-[#8E9685] text-[9.5px] sm:text-[11px] md:text-xs line-through">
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
							prefixClassName="sm:w-3.5 sm:h-3.5 md:w-4 md:h-4"
							suffixClassName="sm:w-3.5 sm:h-3.5 md:w-4 md:h-4"
							prefixOnClick={() => {
								addToCart(product, -1);
							}}
							suffixOnClick={() => {
								addToCart(product);
							}}
							className="flex-1 justify-between sm:px-3 sm:rounded-xl sm:h-8 md:h-9"
							aria-label={`${product.name} quantity controls`}
						>
							<span className="font-bold tabular-nums text-[11px] md:text-[13px] sm:text-xs">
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
							prefixClassName="sm:w-3.5 sm:h-3.5 md:w-4 md:h-4"
							className="sm:px-3 sm:rounded-xl sm:h-8 md:h-9 md:text-[13px] sm:text-xs"
						>
							Add
						</Button>
					)}
				</div>
			</article>
		);
	},
);
