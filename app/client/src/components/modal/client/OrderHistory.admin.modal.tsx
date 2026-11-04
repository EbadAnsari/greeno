import { InvoiceButton } from "@components/checkout/InvoiceButton";
import { orderService } from "@services";
import { Order } from "@shared/types";
import { useOrder } from "@stores/client";
import { timeAgo } from "@utils/time.utils";
import { useEffect } from "react";

interface OrderHistoryModalProps {
	isOpen: boolean;
	onClose: () => void;
	currentOrder: Order | undefined;
	onContinueShopping: () => void;
	onOrderUpdate?: (updatedOrder: Order) => void;
}

export function OrderHistoryModal({
	isOpen,
	onClose,
	currentOrder,
	onContinueShopping,
	onOrderUpdate,
}: OrderHistoryModalProps) {
	const { orders } = useOrder();

	// Real-time Logistics Order Status Subscription
	useEffect(() => {
		if (!isOpen || !orders || orders.length === 0) return;

		const unsubscribes = orders.map((order) => {
			console.log(
				`📡 [Order Tracker Audit] Subscribing to real-time status updates for Order ID: (${order.oid})`,
			);

			return orderService.subscribeToOrderUpdates(
				order.oid,
				(updatedOrder) => {
					console.log(
						`🔔 [Order Tracker Audit] Live status update received for Order ${updatedOrder.oid}: Status = ${updatedOrder.status}`,
					);
					if (onOrderUpdate) {
						onOrderUpdate(updatedOrder);
					}
				},
			);
		});

		return () => {
			unsubscribes.forEach((unsub) => unsub());
		};
	}, [isOpen, orders, onOrderUpdate]);

	if (!isOpen) return null;

	const displayOrders = currentOrder
		? [currentOrder, ...orders.filter((o) => o.oid !== currentOrder.oid)]
		: orders;

	return (
		<div className="z-50 fixed inset-0 flex justify-center items-center bg-black/60 backdrop-blur-xs p-4 animate-fade-in">
			<div className="relative flex flex-col bg-white shadow-2xl p-5 sm:p-7 border border-gray-100 rounded-[2.5rem] w-full max-w-lg max-h-[90vh] animate-scale-up">
				{/* Header */}
				<div className="flex justify-between items-center pb-4 border-gray-100 border-b">
					<div className="flex items-center gap-3">
						<div className="flex justify-center items-center bg-emerald-50 rounded-full w-10 h-10 text-[#2e7d32]">
							<span className="text-xl material-symbols-outlined">
								local_shipping
							</span>
						</div>
						<div>
							<h3 className="font-extrabold text-gray-900 text-lg">
								My Orders & Live Tracking
							</h3>
							<p className="font-medium text-gray-500 text-xs">
								Upgrade Mandi Farm-to-Door Logistics
							</p>
						</div>
					</div>
					<button
						onClick={onClose}
						className="flex justify-center items-center bg-gray-100 hover:bg-gray-200 rounded-full w-8 h-8 text-gray-500 transition-colors"
					>
						<span className="text-lg material-symbols-outlined">
							close
						</span>
					</button>
				</div>

				{/* Content Body */}
				<div className="flex-1 space-y-6 py-4 overflow-y-auto">
					{displayOrders.length === 0 ? (
						<div className="py-12 text-center">
							<span className="mb-2 text-gray-300 text-4xl material-symbols-outlined">
								receipt_long
							</span>
							<p className="font-bold text-gray-800 text-sm">
								No orders placed yet
							</p>
							<p className="mx-auto mt-1 mb-4 max-w-xs text-gray-500 text-xs">
								When you place an order, live tracking details
								will appear here.
							</p>
							<button
								onClick={() => {
									onClose();
									onContinueShopping();
								}}
								className="bg-[#2e7d32] shadow-xs px-5 py-2.5 rounded-full font-extrabold text-white text-xs"
							>
								Browse Produce
							</button>
						</div>
					) : (
						displayOrders.map((ord) => (
							<div
								key={ord.oid}
								className="space-y-4 bg-gray-50/80 p-4 sm:p-5 border border-gray-200/80 rounded-2xl"
							>
								{/* Top Order ID & Status */}
								<div className="flex justify-between items-center">
									<div>
										<span className="font-mono font-black text-gray-900 text-sm">
											{ord.oid}
										</span>
										<span className="block font-semibold text-[10px] text-gray-400">
											Placed on {timeAgo(ord.createdAt)}
										</span>
									</div>

									<span className="flex items-center gap-1.5 bg-emerald-100 px-3 py-1 border border-emerald-200 rounded-full font-black text-emerald-900 text-xs">
										<span className="bg-emerald-500 rounded-full w-2 h-2 animate-ping" />
										<span>{ord.status}</span>
									</span>
								</div>

								{/* Progress Timeline Tracker */}
								<div className="bg-white p-3.5 border border-gray-100 rounded-xl">
									<div className="flex justify-between items-center mb-2 font-extrabold text-[11px] text-gray-700 uppercase tracking-wider">
										<span>Order Progress</span>
										<span className="text-[#2e7d32]">
											{/* {ord.deliveryDetails.deliverySlot} */}
										</span>
									</div>

									<div className="relative gap-1 grid grid-cols-4 pt-1 text-center">
										{(() => {
											const statusRankMap: Record<
												Order["status"],
												number
											> = {
												PLACED: 1,
												PREPARING: 2,
												SHIPPED: 3,
												OUT_FOR_DELIVERY: 4,
												DELIVERED: 5,
												CANCELLED: 0,
											};
											const rank =
												statusRankMap[ord.status] || 1;
											return [
												{
													step: "Order Placed",
													icon: "check_circle",
													active: rank >= 1,
												},
												{
													step: "Fresh Harvest",
													icon: "eco",
													active: rank >= 2,
												},
												{
													step: "In Transit",
													icon: "local_shipping",
													active: rank >= 3,
												},
												{
													step: "Delivered",
													icon: "home",
													active: rank >= 4,
												},
											];
										})().map((s, idx) => (
											<div
												key={idx}
												className="flex flex-col items-center gap-1"
											>
												<span
													className={`material-symbols-outlined text-lg ${
														s.active
															? "text-[#2e7d32]"
															: "text-gray-300"
													}`}
												>
													{s.icon}
												</span>
												<span
													className={`text-[9px] font-bold ${
														s.active
															? "text-gray-900"
															: "text-gray-400"
													}`}
												>
													{s.step}
												</span>
											</div>
										))}
									</div>
								</div>

								{/* Address & Payment summary */}
								<div className="space-y-1 text-gray-600 text-xs">
									<p>
										<span className="font-bold text-gray-900">
											Address:
										</span>{" "}
										{
											ord.deliveryDetails.address.location
												.houseBuilding
										}
										,{" "}
										{
											ord.deliveryDetails.address.location
												.streetArea
										}
										,{" "}
										{
											ord.deliveryDetails.address.location
												.city
										}
									</p>
									<p>
										<span className="font-bold text-gray-900">
											Payment:
										</span>{" "}
										{ord.price.paymentMethod} •{" "}
										<span className="font-extrabold text-[#2e7d32]">
											Total ₹{ord.price.totalAmount}
										</span>
									</p>
								</div>

								{/* Items preview */}
								<div className="space-y-1.5 pt-2 border-gray-200/60 border-t">
									<span className="block font-extrabold text-[10px] text-gray-400 uppercase tracking-widest">
										Ordered Items
									</span>
									<div className="space-y-1.5">
										{ord.items.map((item, idx) => (
											<div
												key={idx}
												className="flex justify-between items-center bg-white p-2 border border-gray-100 rounded-xl text-xs"
											>
												<div className="flex items-center gap-2">
													<img
														src={
															item.product.media
																.image
														}
														alt={item.product.name}
														className="rounded-lg w-7 h-7 object-cover"
													/>
													<span className="font-bold text-gray-800">
														{item.product.name}
													</span>
												</div>
												<span className="font-bold text-gray-500">
													x{item.quantity} • ₹
													{item.product.pricing
														.price * item.quantity}
												</span>
											</div>
										))}
									</div>
								</div>

								{/* Invoice Download Action */}
								<div className="pt-1">
									<InvoiceButton
										order={ord}
										variant="outline"
										buttonText="DOWNLOAD INVOICE"
									/>
								</div>
							</div>
						))
					)}
				</div>

				{/* Footer */}
				<div className="flex justify-end pt-3 border-gray-100 border-t">
					<button
						onClick={onClose}
						className="bg-gray-900 px-6 py-2.5 rounded-xl font-extrabold text-white text-xs"
					>
						Close
					</button>
				</div>
			</div>
		</div>
	);
}
