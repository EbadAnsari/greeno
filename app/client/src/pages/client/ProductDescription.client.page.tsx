import { ProductGallery } from "@components/shop/product/ProductGallery";
import { useToast } from "@components/toast/Toast.toast";
import Accordion from "@components/ui/Accordion.ui";
import { LocationModal, ModalType, useModal } from "@modal";
import { AppRoutes } from "@routes";
import { Skeleton } from "@skeleton";
import { useAddress, useCart, useProduct, useWishlist } from "@stores/client";
import {
	Check,
	ChevronRight,
	Info,
	Leaf,
	Minus,
	Plus,
	SearchX,
	ShoppingCart,
	Sparkles,
	Truck,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

type AccordionSection = "details" | "storage" | "nutrition";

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
	const [openSection, setOpenSection] = useState<AccordionSection | null>(
		null,
	);

	useEffect(() => {
		setSelectedQty(1);
		setOpenSection(null);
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
					className="bg-linear-to-b from-[#438e0a] to-[#205c0c] shadow-md hover:brightness-105 px-6 py-3 rounded-full font-bold text-white text-sm transition-all cursor-pointer"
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
	const discountPercent = hasDiscount
		? Math.round(
				((product.pricing.originalPrice - product.pricing.price) /
					product.pricing.originalPrice) *
					100,
			)
		: 0;

	const totalPrice = product.pricing.price * selectedQty;
	const totalOriginalPrice = hasDiscount
		? product.pricing.originalPrice * selectedQty
		: 0;

	const shelfLifeText =
		"count" in product.freshness.shelfLife
			? `${product.freshness.shelfLife.count} ${product.freshness.shelfLife.unit}${product.freshness.shelfLife.count === 1 ? "" : "s"}`
			: `${product.freshness.shelfLife.min} – ${product.freshness.shelfLife.max} ${product.freshness.shelfLife.unit}s`;

	const deliveryArea =
		defaultAddress?.location?.streetArea ||
		defaultAddress?.location?.city ||
		"Nagpur";

	const subtitleText = [
		product.tag || product.category?.name,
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

	async function handleBuyNow() {
		if (!product || !product.availability.inStock) return;
		try {
			if (inCartQty === 0) {
				await addToCart(product, selectedQty);
			}
			navigate(AppRoutes.app.checkout.index);
		} catch (e: any) {
			toast.error(e?.message || "Unable to proceed to checkout");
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
			name: <LocationModal />,
		});
	}

	function toggleAccordion(section: AccordionSection, isOpen: boolean) {
		setOpenSection(isOpen ? section : null);
	}

	return (
		<>
			<div className="mx-auto px-2 sm:px-4 pt-2 sm:pt-4 max-w-6xl">
				{/* Main 2-Column Responsive PDP Layout */}
				<div className="gap-6 md:gap-12 grid grid-cols-1 md:grid-cols-12">
					{/* Left Column: Product Image Gallery */}
					<div className="md:col-span-6">
						<ProductGallery
							key={product.pid}
							product={product}
							isWishlisted={isWishlisted}
							onToggleWishlist={handleToggleWishlist}
							onShare={handleShare}
						/>
					</div>

					{/* Right Column: Product Info, Delivery, Item Quantity, Accordions */}
					<div className="flex flex-col md:col-span-6">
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
											setSelectedQty((q) =>
												Math.max(1, q - 1),
											)
										}
										disabled={
											!product.availability.inStock ||
											selectedQty <= 1
										}
										aria-label="Decrease quantity"
										className="flex justify-center items-center hover:bg-white/75 disabled:opacity-40 rounded-lg w-9 h-9 font-bold text-[#185b12] transition-colors cursor-pointer disabled:cursor-not-allowed"
									>
										<Minus
											className="w-4 h-4"
											strokeWidth={2.4}
										/>
									</button>
									<span className="px-3 min-w-18 font-extrabold text-[#185b12] text-sm text-center">
										{selectedQty}{" "}
										{selectedQty === 1 ? "item" : "items"}
									</span>
									<button
										type="button"
										onClick={() =>
											setSelectedQty((q) => q + 1)
										}
										disabled={!product.availability.inStock}
										aria-label="Increase quantity"
										className="flex justify-center items-center hover:bg-white/75 disabled:opacity-40 rounded-lg w-9 h-9 font-bold text-[#185b12] transition-colors cursor-pointer disabled:cursor-not-allowed"
									>
										<Plus
											className="w-4 h-4"
											strokeWidth={2.4}
										/>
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
												disabled={
													!product.availability
														.inStock
												}
												onClick={() =>
													setSelectedQty(qty)
												}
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
							<button
								type="button"
								onClick={handleAddAction}
								disabled={!product.availability.inStock}
								className={`flex-1 min-w-44 h-12 px-5 rounded-[14px] font-bold text-sm flex items-center justify-center gap-2 transition-all active:scale-[0.99] shadow-sm ${
									product.availability.inStock
										? "bg-linear-to-b from-[#438e0a] to-[#205c0c] hover:brightness-105 text-white cursor-pointer"
										: "bg-gray-200 text-gray-400 cursor-not-allowed"
								}`}
							>
								<ShoppingCart className="w-4.5 h-4.5" />
								<span>
									{product.availability.inStock
										? `Add to Cart · ₹${totalPrice}`
										: "Out of Stock"}
								</span>
							</button>

							<button
								type="button"
								onClick={handleBuyNow}
								disabled={!product.availability.inStock}
								className="flex justify-center items-center bg-white hover:bg-[#eff9e6] disabled:opacity-50 px-5 border border-[#dce4d8] hover:border-[#39851e] rounded-[14px] min-w-36 h-12 font-bold text-[#174c16] text-sm transition-all cursor-pointer disabled:cursor-not-allowed"
							>
								Buy Now · ₹{totalPrice}
							</button>
						</div>

						{/* Single-Open Collapsible Sections */}
						<div className="space-y-2.5">
							<Accordion
								variant="bordered"
								open={openSection === "details"}
								onOpenChange={(isOpen) =>
									toggleAccordion("details", isOpen)
								}
								className="shadow-[0_2px_4px_rgba(0,0,0,0.04)] border-[#dce4d8] rounded-xl"
								contentClassName="bg-[#f3f8ee] border-t border-[#dce4d8]/70"
							>
								<Accordion.Title className="flex items-center gap-2.5 font-bold text-[#174c16] sm:text-[15px] text-sm">
									<Info
										className="w-4.5 h-4.5 text-[#185b12] shrink-0"
										strokeWidth={1.9}
									/>
									<span>Product Details</span>
								</Accordion.Title>
								<Accordion.Content>
									<div className="flex sm:flex-row flex-col items-start sm:items-center gap-3.5 text-[#18231b] text-[13px] leading-relaxed">
										<img
											src={product.media.image}
											alt={product.name}
											className="bg-white p-1.5 border border-[#dce4d8] rounded-xl w-20 sm:w-24 h-20 sm:h-24 object-contain shrink-0"
										/>
										<ul className="space-y-1 pl-4 marker:text-[#39851e] list-disc">
											<li>{product.description}</li>
											<li>
												<b>Product:</b> {product.name}
											</li>
											<li>
												<b>Selected quantity:</b>{" "}
												{selectedQty} ×{" "}
												{product.pricing.unit}
											</li>
											<li>
												<b>Origin:</b>{" "}
												{product.source?.farm ||
													"Local Partner Farms"}
											</li>
											<li>
												<b>Quality:</b>{" "}
												{product.freshness?.score
													? `Grade A Harvest (${product.freshness.score}% Fresh)`
													: "Grade A Harvest"}
											</li>
											<li>
												<b>Best before:</b>{" "}
												{shelfLifeText} from delivery
											</li>
										</ul>
									</div>
								</Accordion.Content>
							</Accordion>

							<Accordion
								variant="bordered"
								open={openSection === "storage"}
								onOpenChange={(isOpen) =>
									toggleAccordion("storage", isOpen)
								}
								className="shadow-[0_2px_4px_rgba(0,0,0,0.04)] border-[#dce4d8] rounded-xl"
								contentClassName="bg-[#f3f8ee] border-t border-[#dce4d8]/70"
							>
								<Accordion.Title className="flex items-center gap-2.5 font-bold text-[#174c16] sm:text-[15px] text-sm">
									<Leaf
										className="w-4.5 h-4.5 text-[#185b12] shrink-0"
										strokeWidth={1.9}
									/>
									<span>Storage &amp; Care</span>
								</Accordion.Title>
								<Accordion.Content>
									<ul className="space-y-1.5 pl-4 text-[#18231b] text-[13px] marker:text-[#39851e] leading-relaxed list-disc">
										{product.nutrition
											?.storageInstructions && (
											<li>
												{
													product.nutrition
														.storageInstructions
												}
											</li>
										)}
										<li>
											Consume within {shelfLifeText} of
											delivery for peak freshness.
										</li>
										<li>
											Wash thoroughly under running water
											before consumption.
										</li>
										<li>
											Do not wash before storage to retain
											natural shelf life.
										</li>
										<li>
											Keep away from strong-smelling foods
											and check freshness before use.
										</li>
									</ul>
								</Accordion.Content>
							</Accordion>

							<Accordion
								variant="bordered"
								open={openSection === "nutrition"}
								onOpenChange={(isOpen) =>
									toggleAccordion("nutrition", isOpen)
								}
								className="shadow-[0_2px_4px_rgba(0,0,0,0.04)] border-[#dce4d8] rounded-xl"
								contentClassName="bg-[#f3f8ee] border-t border-[#dce4d8]/70"
							>
								<Accordion.Title className="flex items-center gap-2.5 font-bold text-[#174c16] sm:text-[15px] text-sm">
									<Sparkles
										className="w-4.5 h-4.5 text-[#185b12] shrink-0"
										strokeWidth={1.9}
									/>
									<span>Nutrition &amp; Health</span>
								</Accordion.Title>
								<Accordion.Content>
									<div className="space-y-2.5 text-[#18231b] text-[13px] leading-relaxed">
										{product.nutrition?.highlights &&
										product.nutrition.highlights.length >
											0 ? (
											<ul className="space-y-1 pl-4 marker:text-[#39851e] list-disc">
												{product.nutrition.highlights.map(
													(h, i) => (
														<li key={i}>{h}</li>
													),
												)}
											</ul>
										) : (
											<p className="m-0">
												Natural, fresh farm produce
												loaded with essential minerals
												and vitamins.
											</p>
										)}
										{product.category?.healthTags &&
											product.category.healthTags.length >
												0 && (
												<div className="flex flex-wrap gap-1.5 pt-1">
													{product.category.healthTags.map(
														(tag, i) => (
															<span
																key={i}
																className="bg-white px-2.5 py-0.5 border border-[#cde4be] rounded-full font-bold text-[#174c16] text-[11px]"
															>
																#{tag}
															</span>
														),
													)}
												</div>
											)}
									</div>
								</Accordion.Content>
							</Accordion>
						</div>
					</div>
				</div>
			</div>

			{/* Mobile Sticky Bottom Bar */}
			<div className="md:hidden right-0 bottom-0 left-0 z-30 fixed pb-[max(12px,env(safe-area-inset-bottom))] flex items-center gap-3 bg-white/95 shadow-[0_-3px_12px_rgba(0,0,0,0.08)] backdrop-blur-md px-4 py-3 border-[#edf0ea] border-t">
				<div className="min-w-0">
					<div className="flex items-baseline gap-1.5">
						<strong className="font-extrabold text-[#185b12] text-[22px] leading-none">
							₹{totalPrice}
						</strong>
						{totalOriginalPrice > 0 && (
							<del className="text-[#737782] text-xs">
								₹{totalOriginalPrice}
							</del>
						)}
					</div>
					<small className="block mt-0.5 text-[#59616a] text-xs truncate">
						{product.name} · {selectedQty} × {product.pricing.unit}
					</small>
				</div>

				<button
					type="button"
					onClick={handleAddAction}
					disabled={!product.availability.inStock}
					className={`ml-auto flex-1 max-w-56 h-11 px-4 rounded-full font-bold text-sm flex items-center justify-center gap-2 transition-all active:scale-[0.99] ${
						product.availability.inStock
							? "bg-linear-to-b from-[#438e0a] to-[#205c0c] text-white cursor-pointer"
							: "bg-gray-200 text-gray-400 cursor-not-allowed"
					}`}
				>
					<ShoppingCart className="w-4 h-4" />
					<span>
						{product.availability.inStock
							? "Add to Cart"
							: "Out of Stock"}
					</span>
				</button>
			</div>
		</>
	);
}
