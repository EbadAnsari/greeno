import { Button } from "@components/ui/Button";
import { AppRoutes } from "@routes";
import { Product } from "@shared/types";
import { useCart, useWishlist } from "@stores/client";
import { Heart } from "lucide-react";
import { memo, useState } from "react";
import { Link } from "react-router-dom";

export type ProductCardVariant = "default" | "compact";

interface ProductCardProps {
	product: Product;
	variant?: ProductCardVariant;
	unitOptions?: string[];
}

export const ProductCard = memo(
	({ product, variant = "default", unitOptions }: ProductCardProps) => {
		const discountPercent =
			product.pricing.originalPrice &&
			product.pricing.originalPrice > product.pricing.price
				? Math.round(
						((product.pricing.originalPrice -
							product.pricing.price) /
							product.pricing.originalPrice) *
							100,
					)
				: 0;

		const { addToCart, getItemQuantity } = useCart();
		const { isInWishlist, toggleWishItem: toggleWishlist } = useWishlist();

		const isWishlisted = isInWishlist(product.pid);
		const quantityInCart = getItemQuantity(product.pid);

		const availableUnits =
			unitOptions && unitOptions.length > 0
				? unitOptions
				: [product.pricing.unit];
		const [selectedUnit, setSelectedUnit] = useState(availableUnits[0]);

		const badgeText =
			discountPercent > 0
				? `${discountPercent}% OFF`
				: product.tag || null;

		if (variant === "compact") {
			return (
				<article className="relative flex flex-col justify-between bg-white rounded-[13px] shadow-[0_2px_5px_#0002] p-[10px] min-w-0 overflow-hidden">
					{/* Wishlist Button */}
					<button
						type="button"
						onClick={(e) => {
							e.preventDefault();
							toggleWishlist(product);
						}}
						aria-label={
							isWishlisted
								? `Remove ${product.name} from wishlist`
								: `Add ${product.name} to wishlist`
						}
						className="absolute top-[6px] right-[7px] z-10 flex items-center justify-center rounded-full bg-[#fff9] p-1 cursor-pointer border-0 transition-transform active:scale-95"
					>
						<Heart
							className={`w-[18px] h-[18px] ${
								isWishlisted
									? "fill-red-500 stroke-red-500"
									: "stroke-[#101510]"
							}`}
							strokeWidth={1.8}
						/>
					</button>

					{/* Top Section: Details + Product Image */}
					<div className="flex items-center justify-between gap-2 min-w-0">
						<div className="flex-1 min-w-0 flex flex-col items-start gap-[3px]">
							{badgeText && (
								<span className="inline-block bg-[#ffece4] text-[#d20b00] text-[10px] font-bold rounded-[20px] px-[6px] py-[4px] leading-none whitespace-nowrap mb-[2px]">
									{badgeText}
								</span>
							)}

							<Link
								to={AppRoutes.app.product.pdp(product.pid)}
								className="font-bold text-[14px] leading-tight text-[#101510] hover:text-primary transition-colors truncate max-w-full cursor-pointer"
							>
								{product.name}
							</Link>

							{product.description && (
								<p className="text-[12px] text-[#30384a] leading-snug truncate max-w-full m-0">
									{product.description}
								</p>
							)}

							<select
								aria-label="Pack size"
								value={selectedUnit}
								onChange={(e) =>
									setSelectedUnit(e.target.value)
								}
								className="mt-[2px] bg-[#fff0b7] border-0 rounded-[15px] px-[7px] py-[3px] font-bold text-[12px] text-[#101510] cursor-pointer max-w-full focus:outline-none"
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
							className="shrink-0 w-[90px] sm:w-[110px] h-[84px] pr-4 flex items-center justify-center cursor-pointer"
						>
							<img
								src={product.media.image}
								alt={product.name}
								className="w-full h-full object-contain block"
								loading="lazy"
							/>
						</Link>
					</div>

					{/* Bottom Row: Price & Add Button */}
					<div className="flex items-center gap-[5px] mt-[8px] flex-wrap">
						<b className="text-[19px] font-bold text-[#101510] leading-none">
							₹{product.pricing.price}
						</b>

						{product.pricing.originalPrice &&
							product.pricing.originalPrice >
								product.pricing.price && (
								<del className="text-[12px] text-[#666] leading-none">
									₹{product.pricing.originalPrice}
								</del>
							)}

						{quantityInCart === 0 ? (
							<button
								type="button"
								onClick={() => addToCart(product, 1)}
								disabled={!product.availability.inStock}
								aria-label={`Add ${product.name}`}
								className="ml-auto rounded-[20px] px-[10px] py-[7px] text-[12px] font-bold leading-none text-white bg-gradient-to-b from-[#70b800] to-[#205900] border-0 cursor-pointer hover:brightness-95 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
							>
								{product.availability.inStock ? "ADD +" : "OUT"}
							</button>
						) : (
							<div className="ml-auto flex items-center gap-1.5 rounded-[20px] px-[6px] py-[4px] text-[12px] font-bold leading-none text-white bg-gradient-to-b from-[#70b800] to-[#205900]">
								<button
									type="button"
									onClick={() => addToCart(product, -1)}
									aria-label={`Decrease quantity of ${product.name}`}
									className="w-5 h-5 flex items-center justify-center rounded-full bg-transparent border-0 text-white cursor-pointer hover:bg-white/20"
								>
									−
								</button>
								<span className="min-w-3 text-center">
									{quantityInCart}
								</span>
								<button
									type="button"
									onClick={() => addToCart(product, 1)}
									aria-label={`Increase quantity of ${product.name}`}
									className="w-5 h-5 flex items-center justify-center rounded-full bg-transparent border-0 text-white cursor-pointer hover:bg-white/20"
								>
									+
								</button>
							</div>
						)}
					</div>
				</article>
			);
		}

		return (
			<article className="group relative flex flex-col bg-white shadow-[0_3px_6px_rgba(0,0,0,0.133)] p-2 sm:p-3 rounded-[clamp(12px,3vw,28px)] min-w-0">
				{/* Discount Badge */}
				{badgeText && (
					<span className="self-start bg-[#e8f8b1] px-2 py-1 rounded-[20px] font-extrabold text-[clamp(9px,2.1vw,18px)] whitespace-nowrap">
						{badgeText}
					</span>
				)}

				{/* Wishlist Button */}
				<Button
					variant="secondary"
					onClick={(e) => {
						e.preventDefault();
						toggleWishlist(product);
					}}
					aria-label={
						isWishlisted
							? `Remove ${product.name} from wishlist`
							: `Add ${product.name} to wishlist`
					}
					prefix="heart"
					prefixClassName={
						isWishlisted
							? "fill-red-500 stroke-red-500"
							: "text-gray-400"
					}
					className="top-2.5 right-2.5 z-10 absolute p-0 rounded-full size-8"
				/>

				{/* Product Image */}
				<Link
					to={AppRoutes.app.product.pdp(product.pid)}
					className="block w-full cursor-pointer"
				>
					<img
						src={product.media.image}
						alt={product.name}
						className="w-full object-contain aspect-[1.65]"
						loading="lazy"
					/>
				</Link>

				{/* Product Name */}
				<Link
					to={AppRoutes.app.product.pdp(product.pid)}
					className="font-bold text-[clamp(11px,2.35vw,20px)] hover:text-primary tracking-[-0.3px] transition-colors cursor-pointer"
				>
					{product.name}
				</Link>

				{/* Weight / Unit */}
				<div className="my-0.75 text-[#333] text-[clamp(10px,2vw,17px)]">
					{product.pricing.unit}
				</div>

				{/* Price */}
				<div className="font-extrabold text-[clamp(15px,3.2vw,28px)] whitespace-nowrap">
					₹{product.pricing.price}
					{product.pricing.originalPrice &&
						product.pricing.originalPrice >
							product.pricing.price && (
							<del className="ml-1 text-[#666] text-[0.65em]">
								₹{product.pricing.originalPrice}
							</del>
						)}
				</div>

				{/* Add / Quantity Controller */}
				{quantityInCart === 0 ? (
					<Button
						variant="primary"
						tone="subtle"
						onClick={() => addToCart(product, 1)}
						disabled={!product.availability.inStock}
						aria-label={`Add ${product.name}`}
						className={`mt-auto w-full min-h-9 px-0.5 py-1 rounded-[30px] border font-bold text-[clamp(11px,2.4vw,20px)] gap-1.5 ${
							product.availability.inStock
								? "border-[#d7ebae] bg-linear-to-b from-[#f8fbea] to-[#e9f6ce] text-[green] hover:brightness-95 hover:border-[#d7ebae] hover:text-[green]"
								: "border-gray-200 bg-gray-100 text-gray-400"
						}`}
					>
						<svg
							aria-hidden="true"
							fill="none"
							stroke="currentColor"
							strokeLinecap="round"
							strokeLinejoin="round"
							strokeWidth="1.7"
							viewBox="0 0 24 24"
							className="w-[1.3em] h-[1.3em]"
						>
							<path d="M2 3h3l4 13h11l3-10H6" />
							<circle cx="10" cy="21" r="1" />
							<circle cx="19" cy="21" r="1" />
						</svg>
						<span>
							{product.availability.inStock ? "ADD" : "OUT"}
						</span>
					</Button>
				) : (
					<div className="flex justify-between items-center mt-auto px-2 border border-[#d7ebae] rounded-[20px] min-h-9 font-bold text-[green]">
						<Button
							variant="ghost"
							size="xs"
							onClick={() => addToCart(product, -1)}
							className="hover:bg-[#e9f6ce] p-0 rounded-full w-7 h-7 text-[green] hover:text-[green]"
							aria-label={`Decrease quantity of ${product.name}`}
						>
							−
						</Button>
						<span className="px-2 min-w-5 text-center">
							{quantityInCart}
						</span>
						<Button
							variant="ghost"
							size="xs"
							onClick={() => addToCart(product, 1)}
							className="hover:bg-[#e9f6ce] p-0 rounded-full w-7 h-7 text-[green] hover:text-[green]"
							aria-label={`Increase quantity of ${product.name}`}
						>
							+
						</Button>
					</div>
				)}
			</article>
		);
	},
);
