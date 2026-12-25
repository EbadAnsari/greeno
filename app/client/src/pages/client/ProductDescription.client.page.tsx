import { PDPAccordion } from "@components/shop/product/PDPAccordion";
import { ProductGallery } from "@components/shop/product/ProductGallery";
import { useToast } from "@components/toast/Toast.toast";
import { Button } from "@components/ui/Button";
import { AddressModal, ModalType, useModal } from "@modal";
import { Skeleton } from "@skeleton";
import { useAddress, useCart, useProduct, useWishlist } from "@stores/client";
import { calculateDiscount } from "@utils/plp.utils";
import { Check, ChevronRight, Minus, Plus, SearchX, Truck } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const QUICK_QTY_OPTIONS = [1, 2, 3, 5] as const;

export function ProductDescriptionPage() {
	const { pid } = useParams<{ pid: string }>();
	const { loading, getProductById } = useProduct();
	const { addToCart, getItemQuantity } = useCart();
	const { isInWishlist, toggleWishItem } = useWishlist();
	const { defaultAddress } = useAddress();
	const { modal } = useModal();
	const toast = useToast();
	const navigate = useNavigate();

	const [selectedQty, setSelectedQty] = useState<number>(1);

	useEffect(() => {
		setSelectedQty(1);
	}, [pid]);

	if (!pid) return "Not Found";
	const product = getProductById(pid);

	if (loading) return <Skeleton.Client.ProductDescription />;
	if (!product) {
		return (
			<div className="flex flex-col justify-center items-center p-6 min-h-[60vh] text-center">
				<div className="flex justify-center items-center bg-[#edf8e5] mb-4 rounded-full w-16 h-16 text-[#185b12]">
					<SearchX />
				</div>
				<h2 className="mb-2 font-black text-[#174c16] text-xl">
					Product Unavailable
				</h2>
				<p className="mb-6 max-w-xs font-medium text-[#59616a] text-sm">
					Sorry, we couldn't find this fresh pick in our current
					inventory.
				</p>
				<button
					type="button"
					onClick={() => navigate(-1)}
					className="bg-linear-to-b from-3d-from to-3d-to shadow-md hover:brightness-105 px-6 py-3 rounded-full font-bold text-white text-sm transition-all cursor-pointer"
				>
					Back to Produce
				</button>
			</div>
		);
	}

	const isWishlisted = isInWishlist(product.pid);
	const inCartQty = getItemQuantity(product.pid);
	const hasDiscount = Boolean(
		product.pricing.originalPrice &&
		product.pricing.originalPrice > product.pricing.price,
	);
	const discountPercent = calculateDiscount(product);

	const totalPrice = product.pricing.price * selectedQty;

	const deliveryArea =
		defaultAddress?.location?.streetArea ||
		defaultAddress?.location?.city ||
		"Nagpur";

	const subtitleText = [
		product.tag || product.category.type,
		product.source?.farm,
	]
		.filter(Boolean)
		.join(" · ");

	async function handleAddAction() {
		if (!product || !product.availability.inStock) return;
		try {
			await addToCart(product, selectedQty);
			toast.success(`Added ${selectedQty} × ${product.name} to cart`);
			setSelectedQty(1);
		} catch (e: any) {
			toast.error(e?.message || "Failed to add item to cart");
		}
	}

	async function handleToggleWishlist() {
		if (!product) return;
		const nextState = !isWishlisted;
		await toggleWishItem(product);
		toast.info(
			nextState
				? `${product.name} saved to wishlist`
				: `${product.name} removed from wishlist`,
		);
	}

	async function handleShare() {
		if (!product) return;
		try {
			if (navigator.share) {
				await navigator.share({
					title: `greenO · ${product.name}`,
					text: `${product.name} on greenO`,
					url: window.location.href,
				});
			} else if (navigator.clipboard) {
				await navigator.clipboard.writeText(window.location.href);
				toast.success("Product link copied to clipboard");
			} else {
				toast.info("Copy the page URL from your browser");
			}
		} catch (err: any) {
			if (err?.name !== "AbortError") {
				toast.warn("Sharing unavailable right now");
			}
		}
	}

	function handleOpenDeliveryModal() {
		modal({
			type: ModalType.Modal,
			name: <AddressModal />,
		});
	}

	return (
		<div className="md:items-start gap-6 md:gap-10 lg:gap-12 grid grid-cols-1 md:grid-cols-12 mx-auto">
			{/* Left Column: Product Image Gallery */}
			<div className="md:top-28 md:sticky md:col-span-6 lg:col-span-5">
				<ProductGallery
					key={product.pid}
					product={product}
					isWishlisted={isWishlisted}
					onToggleWishlist={handleToggleWishlist}
					onShare={handleShare}
				/>
			</div>

			{/* Right Column: Product Info, Delivery, Item Quantity, Accordions */}
			<div className="flex flex-col md:col-span-6 lg:col-span-7">
				{/* Title & Subtitle */}
				<h1 className="font-heading font-extrabold text-[#174c16] text-[25px] sm:text-3xl leading-tight tracking-tight">
					{product.name}
				</h1>
				{subtitleText && (
					<p className="mt-1 font-medium text-[#59616a] sm:text-[15px] text-sm">
						{subtitleText}
					</p>
				)}

				{/* Price Row */}
				<div className="flex flex-wrap items-center gap-2.5 mt-3 mb-4">
					<strong className="font-extrabold text-[#196313] text-[29px] sm:text-[32px] leading-none">
						₹{product.pricing.price}
					</strong>
					{hasDiscount && (
						<del className="text-[#737782] text-base sm:text-lg">
							₹{product.pricing.originalPrice}
						</del>
					)}
					{discountPercent > 0 && (
						<span className="bg-[#fde6e3] px-2.5 py-1 rounded-full font-bold text-[#b71919] text-xs leading-none">
							{discountPercent}% Off
						</span>
					)}
					<span className="font-semibold text-[#59616a] text-xs sm:text-sm">
						· {product.pricing.unit}
					</span>
				</div>

				{/* Delivery Banner */}
				<button
					type="button"
					onClick={handleOpenDeliveryModal}
					className="flex items-center gap-3 bg-[#edf8e5] hover:bg-[#e4f4d8] px-3.5 py-3 rounded-[14px] w-full text-left transition-colors cursor-pointer"
				>
					<span className="pr-3 border-[#cde4be] border-r text-[#174c16] shrink-0">
						<Truck className="w-6 h-6" strokeWidth={1.8} />
					</span>
					<span className="min-w-0">
						<span className="block font-bold text-[#174c16] text-sm truncate leading-snug">
							Delivering to {deliveryArea}
						</span>
						<small className="block mt-0.5 text-[#344333] text-xs">
							Check available delivery slots
						</small>
					</span>
					<ChevronRight className="ml-auto w-5 h-5 text-[#174c16] shrink-0" />
				</button>

				{/* Item Quantity Selector (User selects number of items rather than kg packs) */}
				<div className="mt-5 mb-5">
					<div className="flex flex-wrap justify-between items-baseline gap-2 mb-2.5">
						<h2 className="font-bold text-[#185b12] text-[17px]">
							Select Quantity
						</h2>
						<span className="font-medium text-[#59616a] text-xs">
							{product.pricing.unit} per item
							{inCartQty > 0 && (
								<span className="ml-1.5 font-bold text-[#185b12]">
									· {inCartQty} in cart
								</span>
							)}
						</span>
					</div>

					<div className="flex flex-wrap items-center gap-2.5">
						{/* Number of Items Stepper */}
						<div className="flex items-center bg-[#eff9e6] shadow-[0_2px_4px_rgba(0,0,0,0.04)] px-1.5 border-[#39851e] border-2 rounded-[14px] h-12">
							<button
								type="button"
								onClick={() =>
									setSelectedQty((q) => Math.max(1, q - 1))
								}
								disabled={
									!product.availability.inStock ||
									selectedQty <= 1
								}
								aria-label="Decrease quantity"
								className="flex justify-center items-center hover:bg-white/75 disabled:opacity-40 rounded-lg w-9 h-9 font-bold text-[#185b12] transition-colors cursor-pointer disabled:cursor-not-allowed"
							>
								<Minus className="w-4 h-4" strokeWidth={2.4} />
							</button>
							<span className="px-3 min-w-18 font-extrabold text-[#185b12] text-sm text-center">
								{selectedQty}{" "}
								{selectedQty === 1 ? "item" : "items"}
							</span>
							<button
								type="button"
								onClick={() => setSelectedQty((q) => q + 1)}
								disabled={!product.availability.inStock}
								aria-label="Increase quantity"
								className="flex justify-center items-center hover:bg-white/75 disabled:opacity-40 rounded-lg w-9 h-9 font-bold text-[#185b12] transition-colors cursor-pointer disabled:cursor-not-allowed"
							>
								<Plus className="w-4 h-4" strokeWidth={2.4} />
							</button>
						</div>

						{/* Quick Item Count Presets */}
						<div className="flex flex-wrap items-center gap-2">
							{QUICK_QTY_OPTIONS.map((qty) => {
								const isSelected = selectedQty === qty;
								return (
									<button
										key={qty}
										type="button"
										disabled={!product.availability.inStock}
										onClick={() => setSelectedQty(qty)}
										aria-pressed={isSelected}
										className={`relative h-12 min-w-12 px-3 rounded-[14px] font-bold text-xs transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
											isSelected
												? "border-2 border-[#39851e] bg-[#eff9e6] text-[#185b12] shadow-[0_2px_4px_rgba(0,0,0,0.05)]"
												: "border border-[#dce4d8] bg-white text-[#18231b] hover:border-[#39851e]/50 shadow-[0_2px_4px_rgba(0,0,0,0.03)]"
										}`}
									>
										{isSelected && (
											<span className="-top-1.5 -right-1.5 absolute flex justify-center items-center bg-[#39851e] rounded-full w-4 h-4 text-white">
												<Check
													className="w-2.5 h-2.5"
													strokeWidth={3}
												/>
											</span>
										)}
										<span>×{qty}</span>
									</button>
								);
							})}
						</div>
					</div>
				</div>

				{/* Inline Action Buttons */}
				<div className="flex flex-wrap items-center gap-3 mb-6">
					<Button
						variant="3d"
						onClick={handleAddAction}
						disabled={!product.availability.inStock}
						prefix="shopping-cart"
						size="lg"
						className="flex-1 rounded-[14px] min-w-44 h-12 font-bold text-sm"
					>
						{product.availability.inStock
							? `Add to Cart · ₹${totalPrice}`
							: "Out of Stock"}
					</Button>
				</div>

				{/* Single-Open Collapsible Sections */}
				<PDPAccordion product={product} selectedQty={selectedQty} />
			</div>
		</div>
	);
}
