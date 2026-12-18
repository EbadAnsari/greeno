import { Product } from "@shared/types";
import { ChevronLeft, ChevronRight, Heart, Share2 } from "lucide-react";
import { useState } from "react";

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

	const discountPercent =
		product.pricing.originalPrice &&
		product.pricing.originalPrice > product.pricing.price
			? Math.round(
					((product.pricing.originalPrice - product.pricing.price) /
						product.pricing.originalPrice) *
						100,
				)
			: 0;

	const nextImage = () => {
		setSelectedImageIndex((prev) => (prev + 1) % images.length);
	};

	const prevImage = () => {
		setSelectedImageIndex(
			(prev) => (prev - 1 + images.length) % images.length,
		);
	};

	return (
		<div className="flex flex-col gap-3">
			{/* Main Image Stage */}
			<div className="group relative bg-white shadow-[0_2px_10px_rgba(0,0,0,0.04)] p-1 border border-[#edf0ea] rounded-4xl w-full aspect-4/3 sm:aspect-square overflow-hidden">
				<img
					src={images[selectedImageIndex]}
					alt={product.name}
					className="rounded-3xl w-full h-full object-center object-cover transition-all duration-300"
				/>

				{/* Previous Arrow Button */}
				{images.length > 1 && (
					<button
						type="button"
						onClick={(e) => {
							e.stopPropagation();
							prevImage();
						}}
						aria-label="Previous image"
						className="top-1/2 left-3 absolute flex justify-center items-center bg-white/95 hover:bg-white shadow-sm border border-[#dce4d8] rounded-full w-8.5 h-8.5 text-[#185b12] hover:scale-105 active:scale-95 transition-all -translate-y-1/2 cursor-pointer"
					>
						<ChevronLeft className="w-4.5 h-4.5" />
					</button>
				)}

				{/* Next Arrow Button */}
				{images.length > 1 && (
					<button
						type="button"
						onClick={(e) => {
							e.stopPropagation();
							nextImage();
						}}
						aria-label="Next image"
						className="top-1/2 right-3 absolute flex justify-center items-center bg-white/95 hover:bg-white shadow-sm border border-[#dce4d8] rounded-full w-8.5 h-8.5 text-[#185b12] hover:scale-105 active:scale-95 transition-all -translate-y-1/2 cursor-pointer"
					>
						<ChevronRight className="w-4.5 h-4.5" />
					</button>
				)}

				{/* Share & Wishlist Buttons (Top Right over image) */}
				{(onShare || onToggleWishlist) && (
					<div className="top-3 right-3 z-10 absolute flex items-center gap-2">
						{onShare && (
							<button
								type="button"
								onClick={onShare}
								aria-label={`Share ${product.name}`}
								className="flex justify-center items-center bg-white/95 hover:bg-[#edf8e5] shadow-sm backdrop-blur-sm border border-[#dce4d8] rounded-full w-9 h-9 text-[#185b12] active:scale-95 transition-all cursor-pointer"
							>
								<Share2 className="w-4 h-4" />
							</button>
						)}
						{onToggleWishlist && (
							<button
								type="button"
								onClick={() => onToggleWishlist(product.pid)}
								aria-label={
									isWishlisted
										? `Remove ${product.name} from wishlist`
										: `Save ${product.name} to wishlist`
								}
								className={`w-9 h-9 rounded-full flex items-center justify-center transition-all border shadow-sm backdrop-blur-sm active:scale-95 cursor-pointer ${
									isWishlisted
										? "bg-rose-50/95 border-rose-200 text-rose-500 scale-105"
										: "bg-white/95 border-[#dce4d8] text-[#185b12] hover:text-rose-500 hover:bg-[#edf8e5]"
								}`}
							>
								<Heart
									className={`w-4.5 h-4.5 ${isWishlisted ? "fill-rose-500" : ""}`}
								/>
							</button>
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
					className="flex justify-center items-center gap-2 py-0.5"
					role="tablist"
					aria-label="Product images"
				>
					{images.map((_, idx) => {
						const isSelected = selectedImageIndex === idx;
						return (
							<button
								key={idx}
								type="button"
								role="tab"
								aria-selected={isSelected}
								aria-label={`View image ${idx + 1}`}
								onClick={() => setSelectedImageIndex(idx)}
								className={`rounded-full transition-all cursor-pointer ${
									isSelected
										? "bg-[#398c19] w-5 h-2"
										: "bg-[#cbd5c8] hover:bg-[#9fb09a] w-2 h-2"
								}`}
							/>
						);
					})}
				</div>
			)}

			{/* Gallery Thumbnails Grid */}
			{images.length > 1 && (
				<div className="gap-2.5 sm:gap-3 grid grid-cols-4">
					{images.map((imgUrl, idx) => {
						const isSelected = selectedImageIndex === idx;
						return (
							<button
								key={idx}
								type="button"
								onClick={() => setSelectedImageIndex(idx)}
								className={`relative aspect-square rounded-xl overflow-hidden bg-white border p-1 transition-all cursor-pointer ${
									isSelected
										? "border-[#39851e] ring-2 ring-[#39851e]/30 opacity-100"
										: "border-[#edf0ea] opacity-75 hover:opacity-100 hover:border-[#cde4be]"
								}`}
							>
								<img
									src={imgUrl}
									alt={`${product.name} preview ${idx + 1}`}
									className="rounded-lg w-full h-full object-contain"
								/>
							</button>
						);
					})}
				</div>
			)}
		</div>
	);
}
