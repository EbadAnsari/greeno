import { Product } from "@shared/types";
import { useState } from "react";

interface ProductGalleryProps {
	product: Product;
	isWishlisted?: boolean;
	onToggleWishlist?: (id: string) => void;
}

export function ProductGallery({
	product,
	isWishlisted,
	onToggleWishlist,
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
		<div className="flex flex-col gap-4">
			{/* Main Image Stage */}
			<div className="group relative bg-[#e5e5e5] rounded-2xl w-full aspect-4/3 sm:aspect-square overflow-hidden">
				<img
					src={images[selectedImageIndex]}
					alt={product.name}
					className="w-full h-full object-center object-cover transition-all duration-300"
				/>

				{/* Previous Arrow Button */}
				{images.length > 1 && (
					<button
						onClick={(e) => {
							e.stopPropagation();
							prevImage();
						}}
						aria-label="Previous image"
						className="top-1/2 left-3 absolute flex justify-center items-center bg-white/90 hover:bg-white opacity-90 shadow-md rounded-full w-8 h-8 text-gray-700 hover:scale-105 active:scale-95 transition-all -translate-y-1/2"
					>
						<span className="text-base material-symbols-outlined">
							chevron_left
						</span>
					</button>
				)}

				{/* Next Arrow Button */}
				{images.length > 1 && (
					<button
						onClick={(e) => {
							e.stopPropagation();
							nextImage();
						}}
						aria-label="Next image"
						className="top-1/2 right-3 absolute flex justify-center items-center bg-white/90 hover:bg-white opacity-90 shadow-md rounded-full w-8 h-8 text-gray-700 hover:scale-105 active:scale-95 transition-all -translate-y-1/2"
					>
						<span className="text-base material-symbols-outlined">
							chevron_right
						</span>
					</button>
				)}

				{/* Wishlist Button (Top Right) */}
				<div className="top-3 right-3 z-10 absolute flex items-center gap-2">
					<button
						onClick={() =>
							onToggleWishlist && onToggleWishlist(product.pid)
						}
						aria-label={
							isWishlisted
								? `Remove ${product.name} from wishlist`
								: `Add ${product.name} to wishlist`
						}
						className={`w-9 h-9 rounded-full flex items-center justify-center transition-all backdrop-blur-md shadow-md ${
							isWishlisted
								? "bg-rose-500 text-white scale-105"
								: "bg-white/90 text-gray-500 hover:text-rose-500 hover:bg-white"
						}`}
					>
						<span className="text-lg material-symbols-outlined">
							{isWishlisted ? "favorite" : "favorite"}
						</span>
					</button>
				</div>

				{/* Top Left Badges */}
				<div className="top-3 left-3 z-10 absolute flex flex-col items-start gap-1.5">
					{product.freshness?.score > 0 && (
						<div className="flex items-center gap-1.5 bg-gray-900/90 shadow-md backdrop-blur-md px-2.5 py-1 border border-white/10 rounded-full font-extrabold text-[10px] text-white">
							<span className="bg-emerald-400 rounded-full w-1.5 h-1.5 animate-pulse" />
							<span>{product.freshness.score}% FRESH</span>
						</div>
					)}

					{discountPercent > 0 && (
						<div className="bg-[#ff9800] shadow-sm px-2 py-0.5 rounded-md font-black text-[10px] text-white uppercase tracking-wider">
							{discountPercent}% OFF
						</div>
					)}
				</div>
			</div>

			{/* Gallery Thumbnails Grid (like the reference layout) */}
			<div className="gap-2.5 sm:gap-3 grid grid-cols-4">
				{images.map((imgUrl, idx) => {
					const actualIdx = idx < images.length ? idx : 0;
					const isSelected = selectedImageIndex === actualIdx;
					return (
						<button
							key={idx}
							onClick={() => setSelectedImageIndex(actualIdx)}
							className={`relative aspect-square rounded-xl overflow-hidden bg-gray-100 transition-all ${
								isSelected
									? "ring-2 ring-gray-900 ring-offset-2 opacity-100"
									: "opacity-70 hover:opacity-100 shadow-lg"
							}`}
						>
							<img
								src={imgUrl}
								alt={`${product.name} preview ${idx + 1}`}
								className="w-full h-full object-cover"
							/>
						</button>
					);
				})}
			</div>
		</div>
	);
}
