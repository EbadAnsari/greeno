import { AppRoutes } from "@routes";
import { DocID, Order } from "@shared/types";
import { useOrder } from "@stores/client";
import { Leaf, Package, ShoppingBag, Store } from "lucide-react";
import { memo, useState } from "react";
import { Link } from "react-router-dom";
import { ActionButtons } from "./ActionButtons.component";
import { AddressDetails } from "./AddressDetails.component";
import { CardTopBanner } from "./CardTopBanner.component";
import { DeliveryOTP } from "./DeliveryOTP.component";
import { LiveDeliveryProgress } from "./LiveDeliveryProgress.component";
import { OrderedProductList } from "./OrderedProductList.component";
import { PaymentDetails } from "./PaymentDetails.component";

interface OrderCardProps {
	filteredOrders: Order[];
	resetFilter(): void;
}

export const OrderCard = memo(
	({ filteredOrders, resetFilter }: Readonly<OrderCardProps>) => {
		const { orders } = useOrder();
		const [expandedOrders, setExpandedOrders] = useState(
			filteredOrders.reduce(
				(prev, curr) => ({ ...prev, [curr.oid]: false }),
				{} as Record<DocID, boolean>,
			),
		);

		function toggleExpand(oid: string) {
			setExpandedOrders((prev) => ({
				...prev,
				[oid]: !prev[oid],
			}));
		}

		function isOrderExpanded(oid: string) {
			return expandedOrders[oid];
		}

		return orders.length === 0 ? (
			/* Zero Orders Placed */
			<div className="space-y-4 bg-gray-50/50 px-6 py-16 border border-gray-200 border-dashed rounded-3xl text-center">
				<div className="flex justify-center items-center bg-emerald-50 shadow-xs mx-auto rounded-full w-16 h-16 text-[#2e7d32]">
					<ShoppingBag className="w-8 h-8" />
				</div>
				<div>
					<h3 className="font-extrabold text-gray-900 text-base">
						No harvest orders placed yet
					</h3>
					<p className="mx-auto mt-1 max-w-xs font-medium text-gray-500 text-xs">
						When you order fresh zero-pesticide veggies and fruits,
						live tracking and item breakdowns will appear here.
					</p>
				</div>
				<Link
					to={AppRoutes.app.shop.index}
					className="inline-flex items-center gap-2 bg-[#2e7d32] hover:bg-[#256828] shadow-md px-6 py-3 rounded-full font-black text-white text-xs transition-colors"
				>
					<Store className="w-4 h-4" />
					<span>BROWSE FRESH PRODUCE</span>
				</Link>
			</div>
		) : filteredOrders.length === 0 ? (
			/* Filter/Search yielded 0 results */
			<div className="px-4 py-12 text-center">
				<Package className="mx-auto mb-2 w-10 h-10 text-gray-300" />
				<h3 className="font-bold text-gray-800 text-sm">
					No orders match your filter
				</h3>
				<p className="mt-1 text-gray-500 text-xs">
					Try clearing your search query or selecting a different
					status tab.
				</p>
				<button
					type="button"
					onClick={resetFilter}
					className="mt-3 font-bold text-[#2e7d32] text-xs hover:underline cursor-pointer"
				>
					Reset Filters
				</button>
			</div>
		) : (
			/* Order List Cards */
			<div className="space-y-4">
				{filteredOrders.map((ord, idx) => {
					const isExpanded = isOrderExpanded(ord.oid);

					return (
						<div
							key={ord.oid}
							className={`bg-white border rounded-2xl sm:rounded-3xl shadow-xs transition-all duration-200 overflow-hidden ${
								isExpanded
									? "border-emerald-200/90 ring-1 ring-emerald-500/10"
									: "border-gray-200/80 hover:border-gray-300"
							}`}
						>
							{/* Card Top Banner / Summary */}
							<CardTopBanner
								order={ord}
								isExpanded={isExpanded}
								toggleExpand={toggleExpand}
							/>

							{/* Expanded Body */}
							{isExpanded && (
								<div className="space-y-6 bg-gray-50/40 p-4 sm:p-6 border-gray-100 border-t animate-fade-in">
									{/* 1. Progress Step Tracker (for non-cancelled orders) */}
									<LiveDeliveryProgress order={ord} />

									{/* 2. Delivery Partner & Secret Delivery OTP Alert */}
									<DeliveryOTP
										deliveryBoy={ord.delivery.boy}
									/>

									{/* 3. Produce Details Section (The Core of the Order) */}
									<div className="space-y-3">
										<div className="flex justify-between items-center">
											<h4 className="flex items-center gap-2 font-heading font-black text-gray-900 text-sm">
												<Leaf className="w-4 h-4 text-[#2e7d32]" />
												<span>
													Harvest Produce Details (
													{ord.items.length})
												</span>
											</h4>
											<span className="font-semibold text-gray-500 text-xs">
												Farm-Fresh & Zero-Pesticide
											</span>
										</div>

										<OrderedProductList order={ord} />
									</div>

									{/* 4. Order Details: Address & Bill Summary (2 Columns) */}
									<div className="gap-4 grid grid-cols-1 md:grid-cols-2">
										{/* Delivery Address */}
										<AddressDetails order={ord} />

										{/* Payment & Bill Summary */}
										<PaymentDetails order={ord} />
									</div>

									{/* 5. Order Action Buttons */}
									<ActionButtons order={ord} />
								</div>
							)}
						</div>
					);
				})}
			</div>
		);
	},
);
