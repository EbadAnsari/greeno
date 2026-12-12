import { AppRoutes } from "@routes";
import { Heart } from "lucide-react";
import { memo, useState } from "react";
import { Link } from "react-router-dom";
import { ProductCardVariantProps } from "./ProductCard.types";

interface CompactProductCardProps extends ProductCardVariantProps {
	unitOptions?: string[];
}

export const CompactProductCard = memo(
	({
		product,
		badgeText,
		isWishlisted,
		quantityInCart,
		onToggleWishlist,
		onQuantityChange,
		unitOptions,
	}: CompactProductCardProps) => {
		const availableUnits =
			unitOptions && unitOptions.length > 0
				? unitOptions
				: [product.pricing.unit];
		const [selectedUnit, setSelectedUnit] = useState(availableUnits[0]);

		return (
			<article className="relative flex flex-col justify-between bg-white shadow-[0_2px_5px_#0002] p-2.5 rounded-[13px] min-w-0 overflow-hidden">
				{/* Wishlist Button */}
				<button
					type="button"
					onClick={(e) => {
						e.preventDefault();
						onToggleWishlist(product);
					}}
					aria-label={
						isWishlisted
							? `Remove ${product.name} from wishlist`
							: `Add ${product.name} to wishlist`
					}
					className="top-1.5 right-1.75 z-10 absolute flex justify-center items-center bg-[#fff9] p-1 border-0 rounded-full active:scale-95 transition-transform cursor-pointer"
				>
					<Heart
						className={`w-4.5 h-4.5 ${
							isWishlisted
								? "fill-red-500 stroke-red-500"
								: "stroke-[#101510]"
						}`}
						strokeWidth={1.8}
					/>
				</button>

				{/* Top Section: Details + Product Image */}
				<div className="flex justify-between items-center gap-2 min-w-0">
					<div className="flex flex-col flex-1 items-start gap-0.75 min-w-0">
						{badgeText && (
							<span className="inline-block bg-[#ffece4] mb-0.5 px-1.5 py-1 rounded-[20px] font-bold text-[#d20b00] text-[10px] leading-none whitespace-nowrap">
								{badgeText}
							</span>
						)}

						<Link
							to={AppRoutes.app.product.pdp(product.pid)}
							className="max-w-full font-bold text-[#101510] text-[14px] hover:text-primary truncate leading-tight transition-colors cursor-pointer"
						>
							{product.name}
						</Link>

						{product.description && (
							<p className="m-0 max-w-full text-[#30384a] text-[12px] truncate leading-snug">
								{product.description}
							</p>
						)}

						<select
							aria-label="Pack size"
							value={selectedUnit}
							onChange={(e) => setSelectedUnit(e.target.value)}
							className="bg-[#fff0b7] mt-0.5 px-1.75 py-0.75 border-0 rounded-[15px] focus:outline-none max-w-full font-bold text-[#101510] text-[12px] cursor-pointer"
						>
							{availableUnits.map((unit) => (
								<option key={unit} value={unit}>
									{unit}
								</option>
							))}
						</select>
					</div>

					<Link
						to={AppRoutes.app.product.pdp(product.pid)}
						className="flex justify-center items-center pr-4 w-22.5 sm:w-27.5 h-21 cursor-pointer shrink-0"
					>
						<img
							src={product.media.image}
							alt={product.name}
							className="block w-full h-full object-contain"
							loading="lazy"
						/>
					</Link>
				</div>

				{/* Bottom Row: Price & Add Button */}
				<div className="flex flex-wrap items-center gap-1.25 mt-2">
					<b className="font-bold text-[#101510] text-[19px] leading-none">
						₹{product.pricing.price}
					</b>

					{product.pricing.originalPrice &&
						product.pricing.originalPrice >
							product.pricing.price && (
							<del className="text-[#666] text-[12px] leading-none">
								₹{product.pricing.originalPrice}
							</del>
						)}

					{quantityInCart === 0 ? (
						<button
							type="button"
							onClick={() => onQuantityChange(product, 1)}
							disabled={!product.availability.inStock}
							aria-label={`Add ${product.name}`}
							className="bg-linear-to-b from-[#70b800] to-[#205900] disabled:opacity-50 hover:brightness-95 ml-auto px-2.5 py-1.75 border-0 rounded-[20px] font-bold text-[12px] text-white leading-none whitespace-nowrap cursor-pointer disabled:cursor-not-allowed"
						>
							{product.availability.inStock ? "ADD +" : "OUT"}
						</button>
					) : (
						<div className="flex items-center gap-1.5 bg-linear-to-b from-[#70b800] to-[#205900] ml-auto px-1.5 py-1 rounded-[20px] font-bold text-[12px] text-white leading-none">
							<button
								type="button"
								onClick={() => onQuantityChange(product, -1)}
								aria-label={`Decrease quantity of ${product.name}`}
								className="flex justify-center items-center bg-transparent hover:bg-white/20 border-0 rounded-full w-5 h-5 text-white cursor-pointer"
							>
								−
							</button>
							<span className="min-w-3 text-center">
								{quantityInCart}
							</span>
							<button
								type="button"
								onClick={() => onQuantityChange(product, 1)}
								aria-label={`Increase quantity of ${product.name}`}
								className="flex justify-center items-center bg-transparent hover:bg-white/20 border-0 rounded-full w-5 h-5 text-white cursor-pointer"
							>
								+
							</button>
						</div>
					)}
				</div>
			</article>
		);
	},
);
