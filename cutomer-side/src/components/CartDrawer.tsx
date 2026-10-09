import { CartItem, Vomit } from "@shared/types";
import React, { FormEvent, useState } from "react";
import { useCart } from "../stores/useCart.store";
import { getDeliverySlotInfo } from "../utils/deliveryUtils";

export interface AddToCart extends Vomit<CartItem, "addedAt"> {}

interface CartDrawerProps {
	isOpen: boolean;
	onClose: () => void;

	currentArea: string;
	appliedCoupon?: string | null;
	discountPercent?: number;
	onApplyCoupon?: (code: string, discount: number) => void;
	onRemoveCoupon?: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
	isOpen,
	onClose,

	currentArea,
	appliedCoupon,
	discountPercent: propDiscountPercent = 0,
	onApplyCoupon,
	onRemoveCoupon,
}) => {
	const [promoCode, setPromoCode] = useState("");
	const [promoError, setPromoError] = useState("");
	const [isCheckingOut, setIsCheckingOut] = useState(false);

	const { cartItems, clearCart, updateCartProductQuantity } = useCart();

	if (!isOpen) return null;

	const activeDiscountPercent = propDiscountPercent;

	const totalItemQuantity = cartItems.reduce(
		(total, item) => total + item.quantity,
		0,
	);

	const subtotal = cartItems.reduce(
		(sum, item) =>
			sum +
			(item.product?.pricing.price ??
				(item.product as any)?.pricing?.price ??
				0) *
				item.quantity,
		0,
	);
	const discountAmount = Math.round((subtotal * activeDiscountPercent) / 100);
	const deliveryFee = subtotal >= 399 || cartItems.length === 0 ? 0 : 49;
	const total = Math.max(0, subtotal - discountAmount + deliveryFee);

	const handleApplyPromo = (e: FormEvent) => {
		e.preventDefault();
		setPromoError("");
		const clean = promoCode.trim().toUpperCase();
		if (!clean) return;

		let pct = 0;
		if (clean === "UPGRADE20" || clean === "MANGO20") {
			pct = 20;
		} else if (clean === "HEALTH10") {
			pct = 10;
		} else {
			setPromoError("Invalid coupon. Try UPGRADE20 for 20% off!");
			return;
		}

		if (onApplyCoupon) {
			onApplyCoupon(clean, pct);
		}
		setPromoCode("");
	};

	return (
		<div className="z-50 fixed inset-0 flex justify-end bg-black/60 backdrop-blur-xs transition-opacity animate-fade-in">
			<div className="relative flex flex-col bg-white shadow-2xl w-full max-w-md h-full animate-slide-left">
				{/* Header */}
				<div className="flex justify-between items-center bg-gray-50/50 p-6 border-gray-100 border-b">
					<div className="flex items-center gap-3">
						<div className="flex justify-center items-center bg-[#2e7d32]/10 rounded-full w-10 h-10 text-[#2e7d32]">
							<span className="text-[20px] material-symbols-outlined">
								shopping_basket
							</span>
						</div>
						<div>
							<h3 className="flex items-center gap-2 font-heading font-extrabold text-gray-900 text-xl">
								<span>Your Basket</span>
								{totalItemQuantity > 0 && (
									<span className="bg-emerald-100 px-2 py-0.5 rounded-full font-bold text-[#2e7d32] text-xs">
										{totalItemQuantity}{" "}
										{totalItemQuantity === 1
											? "item"
											: "items"}
									</span>
								)}
							</h3>
							<p className="font-medium text-gray-500 text-xs">
								Delivery to{" "}
								<span className="font-bold text-[#2e7d32]">
									{currentArea}, Nagpur
								</span>
							</p>
						</div>
					</div>
					<button
						onClick={onClose}
						className="flex justify-center items-center bg-gray-100 hover:bg-gray-200 rounded-full w-9 h-9 text-gray-500 transition-colors"
					>
						<span className="text-[20px] material-symbols-outlined">
							close
						</span>
					</button>
				</div>

				{/* Content */}
				<div className="flex-1 space-y-6 p-6 overflow-y-auto">
					{cartItems.length === 0 ? (
						<div className="flex flex-col justify-center items-center py-16 text-center">
							<div className="flex justify-center items-center bg-emerald-50 mb-4 rounded-full w-20 h-20 text-emerald-600">
								<span className="text-4xl material-symbols-outlined">
									shopping_basket
								</span>
							</div>
							<h4 className="mb-1 font-black text-gray-900 text-lg">
								Your basket is empty
							</h4>
							<p className="mb-6 max-w-xs font-medium text-gray-500 text-xs">
								Explore zero-pesticide veggies, fresh fruits,
								and curated daily health boxes.
							</p>
							<button
								onClick={onClose}
								className="bg-[#2e7d32] hover:bg-[#256628] shadow-md px-6 py-3 rounded-full font-extrabold text-white text-xs transition-colors"
							>
								Browse Fresh Harvest
							</button>
						</div>
					) : (
						<>
							{/* Free Delivery Bar */}
							<div className="bg-green-50 p-4 border border-green-100 rounded-2xl">
								<div className="flex justify-between items-center mb-1.5 font-bold text-[#2e7d32] text-xs">
									<span>
										{subtotal >= 399
											? "🎉 You qualified for Free Delivery!"
											: `Add ₹${399 - subtotal} more for Free Delivery`}
									</span>
									<span>₹399 Goal</span>
								</div>
								<div className="bg-green-200 rounded-full w-full h-2 overflow-hidden">
									<div
										className="bg-[#2e7d32] h-full transition-all duration-500"
										style={{
											width: `${Math.min(100, (subtotal / 399) * 100)}%`,
										}}
									></div>
								</div>
							</div>

							{/* Items List */}
							<div className="space-y-4">
								<h4 className="font-extrabold text-gray-400 text-xs uppercase tracking-widest">
									Items ({cartItems.length})
								</h4>
								{cartItems.map((item) => (
									<div
										key={item.product.pid}
										className="flex items-center gap-3.5 bg-gray-50 p-3 border border-gray-100 rounded-2xl"
									>
										<img
											src={item.product.media.image}
											alt={item.product.name}
											className="rounded-xl w-16 h-16 object-cover shrink-0"
										/>
										<div className="flex-1 min-w-0">
											<h5 className="font-bold text-gray-900 text-sm truncate">
												{item.product.name}
											</h5>
											<p className="font-bold text-[#2e7d32] text-xs">
												₹{item.product.pricing.price}
											</p>
										</div>

										<div className="flex items-center gap-2 bg-gray-100 p-1 border border-gray-200/60 rounded-full">
											<button
												onClick={() =>
													updateCartProductQuantity(
														item.product.pid,
														-1,
													)
												}
												className="flex justify-center items-center bg-white hover:bg-gray-200 rounded-full w-7 h-7 font-bold text-gray-700 text-sm transition-colors"
											>
												-
											</button>
											<span className="min-w-4 font-extrabold text-gray-800 text-xs text-center">
												{item.quantity}
											</span>
											<button
												onClick={() =>
													updateCartProductQuantity(
														item.product.pid,
														1,
													)
												}
												className="flex justify-center items-center bg-[#2e7d32] hover:bg-[#256628] rounded-full w-7 h-7 font-bold text-white text-sm transition-colors"
											>
												+
											</button>
										</div>
									</div>
								))}
							</div>

							{/* Next-Morning Delivery Info */}
							{(() => {
								const deliveryInfo = getDeliverySlotInfo();
								return (
									<div className="space-y-2.5">
										<div className="flex justify-between items-center">
											<label className="block font-extrabold text-gray-400 text-xs uppercase tracking-widest">
												Delivery Schedule
											</label>
											<span className="bg-emerald-50 px-2 py-0.5 border border-emerald-100 rounded-md font-extrabold text-[#2e7d32] text-[10px]">
												Next-Morning Harvest
											</span>
										</div>

										<div className="flex justify-between items-center bg-emerald-50/60 p-3.5 border border-[#2e7d32] rounded-2xl">
											<div>
												<div className="flex items-center gap-2">
													<span className="font-extrabold text-gray-900 text-xs">
														MORNING RUSH (9:00 AM –
														12:00 PM)
													</span>
												</div>
												<p className="mt-0.5 font-bold text-[11px] text-emerald-800">
													{deliveryInfo.dateLabel} ·
													Freshly prepared from daily
													harvest
												</p>
											</div>
											<span className="text-[#2e7d32] text-lg material-symbols-outlined">
												radio_button_checked
											</span>
										</div>

										<p className="flex items-center gap-1.5 bg-gray-50 p-2.5 border border-gray-100 rounded-xl font-medium text-[11px] text-gray-500">
											<span className="text-emerald-700 text-sm material-symbols-outlined">
												schedule
											</span>
											<span>
												{deliveryInfo.cutoffNotice}
											</span>
										</p>
									</div>
								);
							})()}

							{/* Promo Code Form */}
							<form
								onSubmit={handleApplyPromo}
								className="space-y-1.5"
							>
								<label className="block font-extrabold text-gray-400 text-xs uppercase tracking-widest">
									Promo / Coupon Code
								</label>
								<div className="flex gap-2">
									<input
										type="text"
										value={promoCode}
										onChange={(e) =>
											setPromoCode(e.target.value)
										}
										placeholder="Try UPGRADE20"
										className="flex-1 bg-gray-50 px-4 py-2.5 border border-gray-200 focus:border-[#2e7d32] rounded-xl focus:outline-none font-medium text-xs"
									/>
									<button
										type="submit"
										className="bg-gray-900 hover:bg-black px-4 py-2.5 rounded-xl font-bold text-white text-xs transition-colors"
									>
										Apply
									</button>
								</div>
								{appliedCoupon ? (
									<div className="flex justify-between items-center bg-emerald-50 px-3 py-1.5 border border-emerald-100 rounded-lg font-bold text-[#2e7d32] text-xs">
										<span>
											✓ {appliedCoupon} (
											{activeDiscountPercent}% OFF)
											applied
										</span>
										{onRemoveCoupon && (
											<button
												type="button"
												onClick={onRemoveCoupon}
												className="font-bold text-[11px] text-red-500 hover:text-red-700 underline"
											>
												Remove
											</button>
										)}
									</div>
								) : activeDiscountPercent > 0 ? (
									<p className="font-bold text-[#2e7d32] text-xs">
										✓ {activeDiscountPercent}% discount code
										applied!
									</p>
								) : null}
								{promoError && (
									<p className="font-semibold text-red-500 text-xs">
										{promoError}
									</p>
								)}
							</form>

							{/* Price Calculation */}
							<div className="space-y-2 bg-gray-50 p-4 border border-gray-100 rounded-2xl text-xs">
								<div className="flex justify-between text-gray-600">
									<span>
										Subtotal · {totalItemQuantity}{" "}
										{totalItemQuantity === 1
											? "item"
											: "items"}
									</span>
									<span className="font-bold text-gray-900">
										₹{subtotal}
									</span>
								</div>
								{discountAmount > 0 && (
									<div className="flex justify-between text-[#2e7d32]">
										<span>Coupon Discount</span>
										<span className="font-bold">
											-₹{discountAmount}
										</span>
									</div>
								)}
								<div className="flex justify-between text-gray-600">
									<span>Delivery Fee</span>
									<span className="font-bold text-gray-900">
										{deliveryFee === 0 ? (
											<span className="text-[#2e7d32]">
												FREE
											</span>
										) : (
											`₹${deliveryFee}`
										)}
									</span>
								</div>
								<div className="flex justify-between pt-2 border-gray-200 border-t font-extrabold text-gray-900 text-sm">
									<span>Grand Total</span>
									<span className="text-[#2e7d32] text-base">
										₹{total}
									</span>
								</div>
							</div>
						</>
					)}
				</div>

				{/* Footer Checkout CTA */}
				{cartItems.length > 0 && (
					<div className="bg-white p-6 border-gray-100 border-t">
						<button
							disabled={isCheckingOut}
							className="flex justify-center items-center gap-2 bg-[#2e7d32] hover:bg-[#256628] shadow-[#2e7d32]/30 shadow-lg py-4 rounded-full w-full font-bold text-white text-base card-interaction"
						>
							{isCheckingOut ? (
								<>
									<span className="border-2 border-white border-t-transparent rounded-full w-5 h-5 animate-spin"></span>
									<span>Processing Order...</span>
								</>
							) : (
								<>
									<span>Proceed to Pay ₹{total}</span>
									<span className="text-[20px] material-symbols-outlined">
										arrow_forward
									</span>
								</>
							)}
						</button>
					</div>
				)}
			</div>
		</div>
	);
};
