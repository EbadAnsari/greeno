import { Button } from "@components/ui/Button";
import { Product } from "@shared/types";
import { calculateDiscount } from "@utils/plp.utils";
import { useState } from "react";
import { twMerge } from "tailwind-merge";

interface ProductGalleryProps {
	product: Product;
	isWishlisted?: boolean;
	onToggleWishlist?: (id: string) => void;
	onShare?: () => void;
}

export function ProductGallery({
	product,
	isWishlisted,
	onToggleWishlist,
	onShare,
}: ProductGalleryProps) {
	const images =
		product.media.images && product.media.images.length > 0
			? product.media.images
			: [product.media.image];
	const [selectedImageIndex, setSelectedImageIndex] = useState(0);

	const discountPercent = calculateDiscount(product);

	const nextImage = () => {
		setSelectedImageIndex((prev) => (prev + 1) % images.length);
	};

	const prevImage = () => {
		setSelectedImageIndex(
			(prev) => (prev - 1 + images.length) % images.length,
		);
	};

	return (
		<div className="flex flex-col gap-3 w-full">
			{/* Main Image Stage */}
			<div className="group relative bg-white shadow-[0_2px_10px_rgba(0,0,0,0.04)] border border-[#edf0ea] rounded-2xl w-full aspect-7/6 overflow-hidden">
				<img
					src={images[selectedImageIndex]}
					alt={product.name}
					className="p-1 rounded-2xl w-full h-full object-center object-cover transition-all duration-300"
				/>

				{/* Previous Arrow Button */}
				{images.length > 1 && (
					<Button
						type="button"
						variant="outline"
						size="sm"
						fullWidth={false}
						iconOnly
						prefix="chevron-left"
						prefixClassName="w-4.5 h-4.5"
						onClick={(e) => {
							e.stopPropagation();
							prevImage();
						}}
						aria-label="Previous image"
						className="top-1/2 left-3 absolute bg-white/95 hover:bg-white shadow-sm p-0 border-[#dce4d8] hover:border-[#dce4d8] rounded-full w-8.5 h-8.5 text-[#185b12] hover:text-[#185b12] hover:scale-105 active:scale-95 -translate-y-1/2"
					/>
				)}

				{/* Next Arrow Button */}
				{images.length > 1 && (
					<Button
						type="button"
						variant="outline"
						size="sm"
						fullWidth={false}
						iconOnly
						prefix="chevron-right"
						prefixClassName="w-4.5 h-4.5"
						onClick={(e) => {
							e.stopPropagation();
							nextImage();
						}}
						aria-label="Next image"
						className="top-1/2 right-3 absolute bg-white/95 hover:bg-white shadow-sm p-0 border-[#dce4d8] hover:border-[#dce4d8] rounded-full w-8.5 h-8.5 text-[#185b12] hover:text-[#185b12] hover:scale-105 active:scale-95 -translate-y-1/2"
					/>
				)}

				{/* Share & Wishlist Buttons (Top Right over image) */}
				{(onShare || onToggleWishlist) && (
					<div className="top-3 right-3 z-10 absolute flex items-center gap-2">
						{onShare && (
							<Button
								type="button"
								variant="outline"
								size="sm"
								fullWidth={false}
								iconOnly
								prefix="share-2"
								prefixClassName="w-4 h-4"
								onClick={onShare}
								aria-label={`Share ${product.name}`}
								className="bg-white/95 hover:bg-[#edf8e5] shadow-sm backdrop-blur-sm p-0 border-[#dce4d8] hover:border-[#dce4d8] rounded-full w-9 h-9 text-[#185b12] hover:text-[#185b12] active:scale-95"
							/>
						)}
						{onToggleWishlist && (
							<Button
								type="button"
								variant={isWishlisted ? "danger" : "outline"}
								size="sm"
								fullWidth={false}
								iconOnly
								prefix="heart"
								prefixClassName={twMerge(
									"w-4.5 h-4.5",
									isWishlisted && "fill-rose-500",
								)}
								onClick={() => onToggleWishlist(product.pid)}
								aria-label={
									isWishlisted
										? `Remove ${product.name} from wishlist`
										: `Save ${product.name} to wishlist`
								}
								className={twMerge(
									"shadow-sm backdrop-blur-sm p-0 rounded-full w-9 h-9 active:scale-95",
									isWishlisted
										? "bg-rose-50/95 hover:bg-rose-100 border-rose-200 hover:border-rose-300 text-rose-500 hover:text-rose-500 scale-105"
										: "bg-white/95 hover:bg-[#edf8e5] border-[#dce4d8] hover:border-[#dce4d8] text-[#185b12] hover:text-rose-500",
								)}
							/>
						)}
					</div>
				)}

				{/* Top Left Badges */}
				<div className="top-3 left-3 z-10 absolute flex flex-col items-start gap-1.5">
					{product.freshness?.score > 0 && (
						<div className="flex items-center gap-1.5 bg-[#edf8e5]/95 shadow-2xs backdrop-blur-sm px-2.5 py-1 border border-[#cde4be] rounded-full font-extrabold text-[#174c16] text-[10px]">
							<span className="bg-[#398c19] rounded-full w-1.5 h-1.5 animate-pulse" />
							<span>{product.freshness.score}% FRESH</span>
						</div>
					)}

					{discountPercent > 0 && (
						<div className="bg-[#fde6e3] shadow-2xs px-2.5 py-0.5 border border-[#f8ccc6] rounded-full font-bold text-[#b71919] text-[10px] uppercase tracking-wide">
							{discountPercent}% Off
						</div>
					)}
				</div>
			</div>

			{/* Carousel Slide Dots */}
			{images.length > 1 && (
				<div
					className="flex justify-center items-center gap-2 py-0.5 shrink-0"
					role="tablist"
					aria-label="Product images"
				>
					{images.map((_, idx) => {
						const isSelected = selectedImageIndex === idx;
						return (
							<Button
								key={idx}
								type="button"
								variant={isSelected ? "primary" : "ghost"}
								size="xs"
								fullWidth={false}
								role="tab"
								aria-selected={isSelected}
								aria-label={`View image ${idx + 1}`}
								onClick={() => setSelectedImageIndex(idx)}
								className={twMerge(
									"p-0 border-0 rounded-full",
									isSelected
										? "bg-[#398c19] hover:bg-[#398c19] w-5 h-2"
										: "bg-[#cbd5c8] hover:bg-[#9fb09a] w-2 h-2",
								)}
							/>
						);
					})}
				</div>
			)}

			{/* Gallery Thumbnails Grid */}
			{images.length > 1 && (
				<div className="gap-2.5 sm:gap-3 grid grid-cols-4 md:grid-cols-none md:grid-flow-col md:auto-cols-[calc((100%-2.25rem)/4)] md:p-0.5 md:overflow-x-auto no-scrollbar shrink-0">
					{images.map((imgUrl, idx) => {
						const isSelected = selectedImageIndex === idx;
						return (
							<Button
								key={idx}
								type="button"
								variant="outline"
								size="sm"
								fullWidth={false}
								onClick={() => setSelectedImageIndex(idx)}
								className={twMerge(
									"bg-white hover:bg-white p-1 rounded-xl aspect-4/3",
									isSelected &&
										"border-[#39851e] hover:border-[#39851e] ring-2 ring-[#39851e]/30 opacity-100",
								)}
							>
								<img
									src={imgUrl}
									alt={`${product.name} preview ${idx + 1}`}
									className="rounded-lg w-full h-full object-cover"
								/>
							</Button>
						);
					})}
				</div>
			)}
		</div>
	);
}
