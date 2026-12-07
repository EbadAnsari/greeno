import { Button } from "@components/ui/Button";
import { AddressModal, ModalType, useModal } from "@modal";
import { AppRoutes } from "@routes";
import { OrderSchema, OrderType, ZodError } from "@shared/types";
import { useAddress, useCart, useOrder } from "@stores/client";
import { getDeliverySlotInfo } from "@utils/delivery.utils";
import {
	AlertTriangle,
	ArrowRight,
	CheckCircle2,
	Clock,
	CreditCard,
	Info,
	MapPin,
	Plus,
	Receipt,
	ShoppingCart,
	Truck,
	X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export function CheckoutPage() {
	// Address Modal state
	const { cartItems } = useCart();
	const { address, defaultAddress } = useAddress();
	const { placeOrder, orderOperationLoading } = useOrder();

	const [selectedAddress, setSelectedAddress] = useState(
		(defaultAddress || address.at(0)) ?? null,
	);

	// Delivery Slot info calculation
	const deliverySlotInfo = getDeliverySlotInfo();

	// Delivery Slot state
	const [selectedSlot, setSelectedSlot] = useState<string>(
		`${deliverySlotInfo.dateLabel} · MORNING RUSH (9:00 AM – 12:00 PM)`,
	);

	// Coupon state
	const { modal } = useModal();

	const discountPercent = 0;

	// Payment Method state
	const [paymentMethod, setPaymentMethod] = useState<OrderType.PaymentMethod>(
		OrderType.PaymentMethod.UPI,
	);
	const [upiOption, setUpiOption] = useState<string>("GPay");

	// Loading & error state
	const [validationError, setValidationError] = useState<string | null>(null);

	// Calculate totals from cartItems
	const subtotal = cartItems.reduce(
		(sum, item) => sum + item.product.pricing.price * item.quantity,
		0,
	);
	const discountAmount = Math.round((subtotal * discountPercent) / 100);
	const deliveryFee = subtotal >= 399 || cartItems.length === 0 ? 0 : 49;
	const grandTotal = Math.max(0, subtotal - discountAmount + deliveryFee);

	useEffect(() => {
		setSelectedAddress(defaultAddress);
	}, [defaultAddress]);

	// Place Order handler
	async function handlePlaceOrder() {
		setValidationError(null);
		if (!selectedAddress) {
			setValidationError("Address not found");
			return;
		}

		const data: OrderSchema.Types.PlaceOrder = {
			delivery: {
				address: {
					coordinates: selectedAddress.coordinates,
					aid: selectedAddress.aid,
					details: selectedAddress.details,
					location: selectedAddress.location,
				},
				deliverySlot: "09:00 - 12:00",
			},
			items: cartItems.map(({ createdAt: _, ...item }) => item),
			paymentDetails: {
				method: paymentMethod,
			},
		};

		try {
			const placeOrderPayload = OrderSchema.PlaceOrder.parse(data);
			await placeOrder({ orderPayload: placeOrderPayload });
		} catch (error: any) {
			if (error instanceof ZodError) {
				console.log(error.issues);
				setValidationError(error.issues[0].message);
			} else if (error instanceof Error) {
				setValidationError(error.message);
			}
		}
	}

	function handleAddAddress() {
		modal({
			type: ModalType.Modal,
			name: <AddressModal onSelectAddress={setSelectedAddress} />,
		});
	}

	// Guard for empty cart
	if (cartItems.length === 0)
		return (
			<div className="flex flex-col justify-center items-center mx-auto p-6 max-w-5xl text-center">
				<div className="flex justify-center items-center bg-emerald-50 mb-4 rounded-full w-16 h-16 text-emerald-700">
					<ShoppingCart className="w-8 h-8" />
				</div>
				<h2 className="mb-2 font-black text-gray-900 text-xl">
					Your Basket is Empty
				</h2>
				<p className="mb-6 max-w-xs font-medium text-gray-500 text-sm">
					Add fresh produce or curated health boxes to your basket
					before checking out.
				</p>
				<Link
					to={AppRoutes.app.home}
					replace
					className="bg-[#2e7d32] hover:bg-[#256828] shadow-md px-6 py-3 rounded-full font-extrabold text-white text-sm transition-all"
				>
					Continue Shopping
				</Link>
			</div>
		);

	return (
		<div className="bg-[#fcfcfc] mx-auto max-w-5xl min-h-screen">
			{/* Validation Error Banner */}
			{validationError && (
				<div className="mx-auto mb-4 px-4 animate-fade-in">
					<div className="flex justify-between items-center bg-rose-50 shadow-xs px-4 py-3 border border-rose-200 rounded-2xl font-extrabold text-rose-800 text-xs">
						<span className="flex items-center gap-2">
							<AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
							<span>{validationError}</span>
						</span>
						<button
							onClick={() => setValidationError(null)}
							className="text-rose-500 hover:text-rose-800"
						>
							<X className="w-4 h-4" />
						</button>
					</div>
				</div>
			)}

			{/* Two Column Responsive Container */}
			<div className="items-start gap-6 grid grid-cols-1 md:grid-cols-12 mx-auto px-4">
				{/* Left Column: Address, Delivery Slot, Payment & Items */}
				<div className="flex flex-col gap-5 md:col-span-7">
					{/* Section 4: ORDER ITEMS */}
					<div className="bg-white shadow-sm p-4 sm:p-5 border border-gray-100 rounded-2xl">
						<div className="flex justify-between items-center mb-3 pb-2 border-gray-100 border-b">
							<div className="flex items-center gap-2">
								<ShoppingCart className="w-5 h-5 text-[#2e7d32]" />
								<h2 className="font-black text-gray-900 text-xs uppercase tracking-wider">
									YOUR ORDER ({cartItems.length} ITEMS)
								</h2>
							</div>
							<Link
								to={AppRoutes.app.cart.index}
								className="font-extrabold text-[#2e7d32] text-xs hover:underline"
							>
								Modify Basket
							</Link>
						</div>

						<div className="space-y-3">
							{cartItems.map((item) => (
								<div
									key={item.product.pid}
									className="flex justify-between items-center gap-3 bg-gray-50 p-2.5 border border-gray-100 rounded-xl"
								>
									<div className="flex items-center gap-3">
										<img
											src={item.product.media.image}
											alt={item.product.name}
											className="rounded-lg w-12 h-12 object-cover shrink-0"
										/>
										<div>
											<h3 className="font-bold text-gray-900 text-xs line-clamp-1">
												{item.product.name}
											</h3>
											<p className="font-medium text-[11px] text-gray-500">
												Unit:{" "}
												{item.product.pricing.unit} •
												Qty: {item.quantity}
											</p>
										</div>
									</div>

									<span className="font-black text-gray-900 text-xs">
										₹
										{item.product.pricing.price *
											item.quantity}
									</span>
								</div>
							))}
						</div>
					</div>
					{/* Section 1: DELIVER TO */}
					<div className="bg-white shadow-sm p-4 sm:p-5 border border-gray-100 rounded-2xl">
						<div className="flex justify-between items-center mb-3 pb-2 border-gray-100 border-b">
							<div className="flex items-center gap-2">
								<MapPin className="w-5 h-5 text-[#2e7d32]" />
								<h2 className="font-black text-gray-900 text-xs uppercase tracking-wider">
									DELIVER TO
								</h2>
							</div>

							<Button
								onClick={handleAddAddress}
								variant="ghost"
								className="w-max font-extrabold text-[#2e7d32] text-xs hover:underline"
							>
								{selectedAddress ? "Change" : "+ Add Address"}
							</Button>
						</div>

						{selectedAddress ? (
							<div>
								<div className="flex items-center gap-2 mb-1">
									<span className="bg-emerald-100 px-2 py-0.5 rounded-md font-extrabold text-[10px] text-emerald-800 uppercase tracking-wider">
										{selectedAddress.details.type}
									</span>
									<span className="font-bold text-gray-900 text-sm">
										{selectedAddress.details.fullName}
									</span>
									<span className="ml-auto font-semibold text-gray-400 text-xs">
										Ph:{" "}
										{selectedAddress.details.mobileNumber}
									</span>
								</div>

								<p className="font-medium text-gray-600 text-xs leading-relaxed">
									{selectedAddress.location.houseBuilding},{" "}
									{selectedAddress.location.streetArea}
									{selectedAddress.location.landmark
										? `, Near ${selectedAddress.location.landmark}`
										: ""}
								</p>

								<p className="mt-1 font-semibold text-gray-500 text-xs">
									{selectedAddress.location.city} -{" "}
									{selectedAddress.location.pincode}
								</p>
							</div>
						) : (
							<Button
								onClick={handleAddAddress}
								variant="ghost"
								className="flex justify-center items-center gap-2 hover:bg-emerald-50/50 py-4 border-2 border-emerald-600 border-dashed rounded-xl w-full font-black text-[#2e7d32] text-xs transition-colors"
							>
								<Plus className="w-4 h-4" />
								<span>SELECT DELIVERY ADDRESS FOR NAGPUR</span>
							</Button>
						)}
					</div>

					{/* Section 2: DELIVERY SLOT */}
					<div className="space-y-3 bg-white shadow-sm p-4 sm:p-5 border border-gray-100 rounded-2xl">
						<div className="flex justify-between items-center pb-2 border-gray-100 border-b">
							<div className="flex items-center gap-2">
								<Clock className="w-5 h-5 text-[#2e7d32]" />
								<div>
									<h2 className="font-black text-gray-900 text-xs uppercase tracking-wider">
										{deliverySlotInfo.isBeforeCutoff
											? "DELIVER TOMORROW"
											: "NEXT HARVEST DELIVERY"}
									</h2>
									<p className="font-medium text-[11px] text-gray-500">
										Freshly prepared from the daily harvest.
									</p>
								</div>
							</div>

							<span className="bg-emerald-50 px-2 py-1 border border-emerald-100 rounded-lg font-extrabold text-[#2e7d32] text-[10px]">
								{deliverySlotInfo.isBeforeCutoff
									? "Next Morning"
									: deliverySlotInfo.dateLabel}
							</span>
						</div>

						{/* Cutoff Notice Banner */}
						<div
							className={`p-3 rounded-xl border text-xs font-medium flex items-center gap-2 ${
								deliverySlotInfo.isBeforeCutoff
									? "bg-emerald-50/80 border-emerald-200 text-emerald-900"
									: "bg-amber-50/80 border-amber-200 text-amber-900"
							}`}
						>
							{deliverySlotInfo.isBeforeCutoff ? (
								<CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
							) : (
								<Info className="w-5 h-5 text-amber-700 shrink-0" />
							)}
							<div>
								<span className="block font-extrabold">
									{deliverySlotInfo.isBeforeCutoff
										? "Next-morning delivery available"
										: "Today's order cutoff (6:00 PM) has passed."}
								</span>
								<span className="opacity-90 font-semibold text-[11px]">
									{deliverySlotInfo.cutoffNotice}
								</span>
							</div>
						</div>

						{/* Primary Delivery Slot Option */}
						<div
							onClick={() =>
								setSelectedSlot(
									`${deliverySlotInfo.dateLabel} · MORNING RUSH (9:00 AM – 12:00 PM)`,
								)
							}
							className="flex justify-between items-center bg-emerald-50/60 shadow-xs p-3.5 border border-[#2e7d32] rounded-2xl cursor-pointer"
						>
							<div className="flex items-center gap-3">
								<div className="flex justify-center items-center border-[#2e7d32] border-2 rounded-full w-5 h-5">
									<div className="bg-[#2e7d32] rounded-full w-2.5 h-2.5" />
								</div>

								<div>
									<div className="flex items-center gap-2">
										<span className="font-extrabold text-gray-900 text-xs">
											MORNING RUSH (9:00 AM – 12:00 PM)
										</span>
										<span className="bg-emerald-100 px-2 py-0.5 rounded-md font-extrabold text-[10px] text-emerald-800">
											Next Morning
										</span>
									</div>
									<p className="mt-0.5 font-medium text-[11px] text-gray-600">
										Order by 6 PM • Picked overnight &
										delivered fresh
									</p>
								</div>
							</div>
						</div>
					</div>
				</div>

				{/* Right Column: Bill Summary, Coupon & Sticky Action */}
				<div className="flex flex-col gap-5 md:col-span-5">
					{/* Section 3: PAYMENT METHOD */}
					<div className="bg-white shadow-sm p-4 sm:p-5 border border-gray-100 rounded-2xl">
						<div className="flex items-center gap-2 mb-3 pb-2 border-gray-100 border-b">
							<CreditCard className="w-5 h-5 text-[#2e7d32]" />
							<h2 className="font-black text-gray-900 text-xs uppercase tracking-wider">
								PAYMENT METHOD
							</h2>
						</div>

						<div className="space-y-2.5">
							{/* UPI Option */}
							<div
								onClick={() =>
									setPaymentMethod(
										OrderType.PaymentMethod.UPI,
									)
								}
								className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
									paymentMethod ===
									OrderType.PaymentMethod.UPI
										? "border-[#2e7d32] bg-emerald-50/60 shadow-xs"
										: "border-gray-200 bg-white"
								}`}
							>
								<div className="flex justify-between items-center mb-2">
									<div className="flex items-center gap-2.5">
										<div
											className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
												paymentMethod ===
												OrderType.PaymentMethod.UPI
													? "border-[#2e7d32]"
													: "border-gray-300"
											}`}
										>
											{paymentMethod ===
												OrderType.PaymentMethod.UPI && (
												<div className="bg-[#2e7d32] rounded-full w-2.5 h-2.5" />
											)}
										</div>
										<div>
											<span className="block font-extrabold text-gray-900 text-xs">
												UPI Instant Payment
											</span>
											<span className="block font-medium text-[11px] text-gray-500">
												GPay, PhonePe, Paytm, BHIM
											</span>
										</div>
									</div>
									<span className="bg-emerald-100 px-2 py-0.5 rounded-md font-black text-emerald-700 text-xs">
										Fastest
									</span>
								</div>

								{paymentMethod ===
									OrderType.PaymentMethod.UPI && (
									<div className="flex gap-2 pt-2 border-emerald-100/80 border-t">
										{[
											"GPay",
											"PhonePe",
											"Paytm",
											"BHIM UPI",
										].map((upi) => (
											<button
												type="button"
												key={upi}
												onClick={(e) => {
													e.stopPropagation();
													setUpiOption(upi);
												}}
												className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition-all ${
													upiOption === upi
														? "bg-[#2e7d32] text-white shadow-xs"
														: "bg-white text-gray-700 border border-gray-200"
												}`}
											>
												{upi}
											</button>
										))}
									</div>
								)}
							</div>

							{/* COD Option */}
							<div
								onClick={() =>
									setPaymentMethod(
										OrderType.PaymentMethod.UPI,
									)
								}
								className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
									paymentMethod ===
									OrderType.PaymentMethod.COD
										? "border-[#2e7d32] bg-emerald-50/60 shadow-xs"
										: "border-gray-200 bg-white"
								}`}
							>
								<div className="flex items-center gap-2.5">
									<div
										className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
											paymentMethod ===
											OrderType.PaymentMethod.COD
												? "border-[#2e7d32]"
												: "border-gray-300"
										}`}
									>
										{paymentMethod ===
											OrderType.PaymentMethod.COD && (
											<div className="bg-[#2e7d32] rounded-full w-2.5 h-2.5" />
										)}
									</div>
									<div>
										<span className="block font-extrabold text-gray-900 text-xs">
											Cash on Delivery (COD)
										</span>
										<span className="block font-medium text-[11px] text-gray-500">
											Pay cash/UPI at door upon inspection
										</span>
									</div>
								</div>
								<Receipt className="w-5 h-5 text-gray-400" />
							</div>
						</div>
					</div>

					{/* Bill Details Summary */}
					<div className="space-y-3 bg-white shadow-sm p-4 sm:p-5 border border-gray-100 rounded-2xl">
						<h3 className="flex items-center gap-2 pb-2 border-gray-100 border-b font-black text-gray-900 text-xs uppercase tracking-wider">
							<Receipt className="w-4 h-4 text-[#2e7d32]" />
							BILL SUMMARY
						</h3>

						<div className="space-y-2 text-xs">
							<div className="flex justify-between text-gray-600">
								<span>Item Total</span>
								<span className="font-bold text-gray-900">
									₹{subtotal}
								</span>
							</div>

							{discountAmount > 0 && (
								<div className="flex justify-between font-medium text-emerald-700">
									<span>
										Coupon Discount ({discountPercent}%)
									</span>
									<span className="font-extrabold">
										-₹{discountAmount}
									</span>
								</div>
							)}

							<div className="flex justify-between text-gray-600">
								<span>Delivery Charge</span>
								<span className="font-bold">
									{deliveryFee === 0 ? (
										<span className="font-extrabold text-emerald-700">
											FREE
										</span>
									) : (
										`₹${deliveryFee}`
									)}
								</span>
							</div>

							<div className="flex justify-between items-center bg-emerald-50/50 p-2 pt-1.5 border-gray-100 border-t rounded-lg font-semibold text-[11px] text-emerald-800">
								<span className="flex items-center gap-1">
									<Truck className="w-3.5 h-3.5" />
									Delivery:
								</span>
								<span className="font-extrabold">
									{deliverySlotInfo.fullDeliveryDate}
								</span>
							</div>

							<div className="flex justify-between items-baseline pt-3 border-gray-200 border-t">
								<div>
									<span className="block font-black text-gray-900 text-sm">
										TO PAY
									</span>
									<span className="block font-bold text-[10px] text-gray-400">
										Includes all taxes & fresh handling
									</span>
								</div>

								<span className="font-black text-[#2e7d32] text-xl">
									₹{grandTotal}
								</span>
							</div>
						</div>
					</div>

					{/* Place Order CTA Button */}
					<Button
						onClick={handlePlaceOrder}
						disabled={orderOperationLoading}
						className="px-6 py-4 font-black text-base active:scale-[0.98] transition-all cursor-pointer"
					>
						{orderOperationLoading ? (
							<>
								<span className="border-2 border-white border-t-transparent rounded-full w-5 h-5 animate-spin" />
								<span>CONFIRMING ORDER...</span>
							</>
						) : (
							<>
								<span>PLACE ORDER — ₹{grandTotal}</span>
								<ArrowRight className="w-5 h-5" />
							</>
						)}
					</Button>
				</div>
			</div>
		</div>
	);
}
