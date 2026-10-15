import { useCart } from "@/src/stores/useCart.store";
import { useWishlist } from "@/src/stores/useWishlist.store";
import { getDeliverySlotInfo } from "@/src/utils/deliveryUtils";
import { Link, useNavigate } from "react-router-dom";
import { AppRoute } from "../routes/route";

export function CartPage() {
	const navigate = useNavigate();
	const { cartItems, addToCart, clearCart } = useCart();
	const { toggleWishlist, isInWishlist } = useWishlist();

	const totalItemQuantity = cartItems.reduce(
		(total, item) => total + item.quantity,
		0,
	);

	const subtotal = cartItems.reduce(
		(sum, item) =>
			sum + (item.product?.pricing?.price ?? 0) * item.quantity,
		0,
	);

	const originalTotal = cartItems.reduce((sum, item) => {
		const orig =
			item.product?.pricing?.originalPrice ??
			item.product?.pricing?.price ??
			0;
		return sum + orig * item.quantity;
	}, 0);

	const productSavings = Math.max(0, originalTotal - subtotal);
	const deliveryFee = subtotal >= 399 || cartItems.length === 0 ? 0 : 49;
	const grandTotal = Math.max(0, subtotal + deliveryFee);
	const freeDeliveryThreshold = 399;
	const freeDeliveryProgress = Math.min(
		100,
		Math.round((subtotal / freeDeliveryThreshold) * 100),
	);
	const deliverySlot = getDeliverySlotInfo();

	if (cartItems.length === 0) {
		return (
			<div className="flex flex-col justify-center items-center px-4 py-12 min-h-[60vh] text-center">
				<div className="flex justify-center items-center bg-emerald-50 shadow-inner mb-6 border border-emerald-100 rounded-full w-24 sm:w-28 h-24 sm:h-28 text-[#2e7d32]">
					<span className="text-5xl sm:text-6xl material-symbols-outlined">
						shopping_basket
					</span>
				</div>
				<h1 className="font-heading font-black text-gray-900 text-2xl sm:text-3xl tracking-tight">
					Your Basket is Empty
				</h1>
				<p className="mt-2 max-w-md text-gray-500 text-sm sm:text-base">
					Looks like you haven't added anything fresh yet. Explore our
					farm-fresh vegetables, seasonal fruits, and curated health
					boxes!
				</p>
				<div className="flex flex-wrap justify-center gap-3 mt-8">
					<Link
						to={AppRoute.app.shop.index}
						className="inline-flex items-center gap-2 bg-[#2e7d32] hover:bg-[#256628] shadow-[#2e7d32]/25 shadow-lg px-6 py-3.5 rounded-full font-bold text-white text-sm hover:scale-[1.02] active:scale-95 transition-all"
					>
						<span className="text-[20px] material-symbols-outlined">
							storefront
						</span>
						<span>Browse Fresh Shop</span>
					</Link>
					<Link
						to="/app/boxes"
						className="inline-flex items-center gap-2 bg-emerald-50 hover:bg-emerald-100 px-6 py-3.5 border border-emerald-200 rounded-full font-bold text-[#2e7d32] text-sm transition-all"
					>
						<span className="text-[20px] material-symbols-outlined">
							inventory_2
						</span>
						<span>Health Boxes</span>
					</Link>
				</div>
			</div>
		);
	}

	return (
		<div className="pb-16 w-full">
			{/* Breadcrumb / Top Bar */}
			<div className="flex justify-between items-center mb-6 pb-4 border-gray-100 border-b">
				<div className="flex items-center gap-3">
					<button
						onClick={() => navigate(-1)}
						className="flex justify-center items-center bg-gray-100 hover:bg-gray-200 rounded-full w-9 h-9 text-gray-700 transition-colors"
						aria-label="Go back"
					>
						<span className="text-[20px] material-symbols-outlined">
							arrow_back
						</span>
					</button>
					<div>
						<h1 className="flex items-center gap-2 font-heading font-black text-gray-900 text-xl sm:text-2xl tracking-tight">
							<span>Shopping Cart</span>
							<span className="bg-emerald-100 px-2.5 py-0.5 rounded-full font-bold text-[#2e7d32] text-xs">
								{totalItemQuantity}{" "}
								{totalItemQuantity === 1 ? "item" : "items"}
							</span>
						</h1>
						<p className="font-medium text-gray-500 text-xs">
							Farm-fresh harvest delivered directly to your
							doorstep
						</p>
					</div>
				</div>

				<button
					onClick={() => {
						if (
							window.confirm(
								"Are you sure you want to clear your cart?",
							)
						) {
							clearCart();
						}
					}}
					className="flex items-center gap-1 hover:bg-rose-50 px-3 py-1.5 rounded-lg font-bold text-rose-600 hover:text-rose-700 text-xs transition-colors"
				>
					<span className="text-[16px] material-symbols-outlined">
						delete_sweep
					</span>
					<span>Clear All</span>
				</button>
			</div>

			{/* Free Delivery Banner Progress */}
			<div className="bg-linear-to-r from-emerald-50 to-teal-50 shadow-xs mb-6 p-4 border border-emerald-100/80 rounded-2xl">
				<div className="flex justify-between items-center mb-2 font-bold text-gray-800 text-xs">
					<span className="flex items-center gap-1.5 text-[#2e7d32]">
						<span className="text-sm material-symbols-outlined">
							local_shipping
						</span>
						{subtotal >= freeDeliveryThreshold
							? "🎉 You've unlocked FREE Delivery!"
							: `Add ₹${freeDeliveryThreshold - subtotal} more for FREE Delivery`}
					</span>
					<span className="text-gray-500">
						{freeDeliveryProgress}%
					</span>
				</div>
				<div className="bg-emerald-100 rounded-full w-full h-2 overflow-hidden">
					<div
						className="bg-[#2e7d32] rounded-full h-full transition-all duration-500"
						style={{ width: `${freeDeliveryProgress}%` }}
					/>
				</div>
			</div>

			{/* Layout: Main Items + Order Summary */}
			<div className="items-start gap-8 grid grid-cols-1 lg:grid-cols-12">
				{/* Items List (Left Column) */}
				<div className="space-y-4 lg:col-span-7 xl:col-span-8">
					<div className="bg-white shadow-xs border border-gray-100 rounded-2xl divide-y divide-gray-100 overflow-hidden">
						{cartItems.map((item) => {
							const product = item.product;
							const price = product.pricing?.price ?? 0;
							const originalPrice =
								product.pricing?.originalPrice;
							const itemTotal = price * item.quantity;
							const isFav = isInWishlist(product.pid);

							return (
								<div
									key={product.pid}
									className="flex sm:flex-row flex-col justify-between items-start sm:items-center gap-4 hover:bg-gray-50/50 p-4 sm:p-5 transition-colors"
								>
									{/* Product details and image */}
									<div className="flex flex-1 items-center gap-4 min-w-0">
										<Link
											to={AppRoute.app.product.pdp(
												product.pid,
											)}
											className="group bg-gray-50 border border-gray-100 rounded-xl w-20 sm:w-22 h-20 sm:h-22 overflow-hidden shrink-0"
										>
											<img
												src={product.media?.image}
												alt={product.name}
												className="w-full h-full object-center object-cover group-hover:scale-105 transition-transform"
											/>
										</Link>

										<div className="flex-1 min-w-0">
											<div className="flex items-center gap-2 mb-1">
												<span className="bg-emerald-50 px-2 py-0.5 border border-emerald-100/60 rounded-md font-extrabold text-[#2e7d32] text-[10px] uppercase tracking-widest">
													Fresh Mandi
												</span>
												{product.freshness.score && (
													<span className="flex items-center gap-0.5 font-bold text-[10px] text-gray-500">
														<span className="text-[13px] text-amber-500 material-symbols-outlined">
															bolt
														</span>
														{
															product.freshness
																.score
														}
														% Fresh
													</span>
												)}
											</div>

											<Link
												to={AppRoute.app.product.pdp(
													product.pid,
												)}
												className="block font-bold text-gray-900 hover:text-[#2e7d32] text-base sm:text-lg truncate transition-colors"
											>
												{product.name}
											</Link>

											<p className="mt-0.5 font-medium text-gray-500 text-xs">
												{product.pricing?.unit ||
													"Per Unit"}
											</p>

											{/* Price breakdown */}
											<div className="flex items-baseline gap-2 mt-2">
												<span className="font-heading font-black text-gray-900 text-base">
													₹{price}
												</span>
												{originalPrice &&
													originalPrice > price && (
														<span className="text-gray-400 text-xs line-through">
															₹{originalPrice}
														</span>
													)}
												<span className="font-semibold text-gray-400 text-xs">
													× {item.quantity} =
												</span>
												<span className="font-bold text-[#2e7d32] text-sm">
													₹{itemTotal}
												</span>
											</div>
										</div>
									</div>

									{/* Action buttons (Quantity controls, wishlist & remove) */}
									<div className="flex justify-between sm:justify-end items-center gap-4 pt-2 sm:pt-0 border-gray-100 border-t sm:border-t-0 w-full sm:w-auto">
										{/* Stepper */}
										<div className="flex items-center bg-gray-100 shadow-inner p-1 border border-gray-200/80 rounded-full">
											<button
												onClick={() =>
													addToCart(product, -1)
												}
												aria-label={`Decrease quantity of ${product.name}`}
												className="flex justify-center items-center bg-white hover:bg-gray-200 shadow-xs rounded-full w-8 h-8 font-bold text-gray-800 text-sm transition-colors"
											>
												-
											</button>
											<span className="w-8 font-extrabold text-gray-900 text-xs text-center">
												{item.quantity}
											</span>
											<button
												onClick={() =>
													addToCart(product, 1)
												}
												aria-label={`Increase quantity of ${product.name}`}
												className="flex justify-center items-center bg-[#2e7d32] hover:bg-[#256628] shadow-xs rounded-full w-8 h-8 font-bold text-white text-sm transition-colors"
											>
												+
											</button>
										</div>

										{/* Action Icons */}
										<div className="flex items-center gap-1">
											<button
												onClick={() =>
													toggleWishlist(product)
												}
												title={
													isFav
														? "Remove from Wishlist"
														: "Move to Wishlist"
												}
												className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors ${
													isFav
														? "text-rose-500 bg-rose-50"
														: "text-gray-400 hover:text-rose-500 hover:bg-gray-100"
												}`}
											>
												<span className="text-[18px] material-symbols-outlined">
													favorite
												</span>
											</button>

											<button
												onClick={() =>
													addToCart(
														product,
														-item.quantity,
													)
												}
												title="Remove item"
												className="flex justify-center items-center hover:bg-gray-100 rounded-full w-9 h-9 text-gray-400 hover:text-rose-600 transition-colors"
											>
												<span className="text-[18px] material-symbols-outlined">
													delete
												</span>
											</button>
										</div>
									</div>
								</div>
							);
						})}
					</div>

					{/* Next Morning Delivery Slot Info Banner */}
					<div className="space-y-3 bg-white shadow-xs p-5 border border-gray-100 rounded-2xl">
						<div className="flex justify-between items-center">
							<span className="font-extrabold text-gray-400 text-xs uppercase tracking-wider">
								Delivery Schedule
							</span>
							<span className="bg-emerald-50 px-2 py-0.5 border border-emerald-100 rounded-full font-bold text-[#2e7d32] text-[11px]">
								Guaranteed Fresh Harvest
							</span>
						</div>
						<div className="flex items-start gap-3 bg-emerald-50/50 p-4 border border-emerald-100 rounded-xl">
							<span className="mt-0.5 text-[#2e7d32] text-2xl material-symbols-outlined">
								wb_sunny
							</span>
							<div>
								<p className="font-extrabold text-gray-900 text-sm">
									MORNING HARVEST (9:00 AM – 12:00 PM)
								</p>
								<p className="mt-0.5 font-medium text-emerald-800 text-xs">
									{deliverySlot.dateLabel} · Farm freshly
									harvested at sunrise
								</p>
								<p className="mt-1 font-medium text-[11px] text-gray-500">
									{deliverySlot.cutoffNotice}
								</p>
							</div>
						</div>
					</div>
				</div>

				{/* Order Summary & Checkout Card (Right Column) */}
				<div className="space-y-5 lg:col-span-5 xl:col-span-4">
					{/* Price Breakdown Bill */}
					<div className="space-y-3.5 bg-white shadow-xs p-5 border border-gray-100 rounded-2xl">
						<h3 className="font-extrabold text-gray-400 text-xs uppercase tracking-widest">
							Bill Details
						</h3>

						<div className="space-y-2.5 text-xs">
							<div className="flex justify-between text-gray-600">
								<span>
									Item Total ({totalItemQuantity} items)
								</span>
								<span className="font-bold text-gray-900">
									₹{subtotal}
								</span>
							</div>

							{productSavings > 0 && (
								<div className="flex justify-between text-emerald-700">
									<span>Mandi Fresh Savings</span>
									<span className="font-bold">
										-₹{productSavings}
									</span>
								</div>
							)}

							<div className="flex justify-between text-gray-600">
								<span>Delivery Partner Fee</span>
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

							<div className="flex justify-between items-baseline pt-3 border-gray-100 border-t">
								<div>
									<span className="font-black text-gray-900 text-sm">
										To Pay
									</span>
									<p className="text-[10px] text-gray-400">
										Inclusive of all taxes & eco packaging
									</p>
								</div>
								<span className="font-heading font-black text-[#2e7d32] text-xl">
									₹{grandTotal}
								</span>
							</div>
						</div>

						{/* Checkout CTA Button */}
						<button
							onClick={() => navigate("/app/checkout")}
							className="flex justify-center items-center gap-2 bg-[#2e7d32] hover:bg-[#256628] shadow-[#2e7d32]/25 shadow-lg mt-4 py-4 rounded-xl w-full font-bold text-white text-base active:scale-[0.98] transition-all cursor-pointer"
						>
							<span>Proceed to Checkout</span>
							<span className="text-[20px] material-symbols-outlined">
								arrow_forward
							</span>
						</button>

						<div className="flex justify-center items-center gap-2 pt-2 font-medium text-[11px] text-gray-500">
							<span className="text-emerald-600 text-sm material-symbols-outlined">
								verified_user
							</span>
							<span>Safe & Secure UPI / Card / COD Checkout</span>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

export default CartPage;
