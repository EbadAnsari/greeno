import { Button } from "@components/ui/Button";
import { AppRoutes } from "@routes";
import { Product } from "@shared/types";
import { useCart, useWishlist } from "@stores/client";
import { Heart, Minus, Plus } from "lucide-react";
import { memo, useState } from "react";
import { Link } from "react-router-dom";

export type ProductCardVariant = "default" | "compact" | "mini";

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
				<article className="relative flex flex-col justify-between bg-white shadow-[0_2px_5px_#0002] p-2.5 rounded-[13px] min-w-0 overflow-hidden">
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
								onChange={(e) =>
									setSelectedUnit(e.target.value)
								}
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
								onClick={() => addToCart(product, 1)}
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
									onClick={() => addToCart(product, -1)}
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
									onClick={() => addToCart(product, 1)}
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
		}

		if (variant === "mini") {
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
								onClick={() => addToCart(product, 1)}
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
									onClick={() => addToCart(product, -1)}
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
									onClick={() => addToCart(product, 1)}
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
