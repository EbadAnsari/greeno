import { Order } from "@shared/types";
import { InvoiceButton } from "./InvoiceButton";

interface OrderConfirmationPageProps {
	order: Order;
	onContinueShopping: () => void;
}

export function OrderConfirmationPage({
	order,
	onContinueShopping,
}: OrderConfirmationPageProps) {
	return (
		<div className="flex flex-col justify-center items-center bg-[#fcfcfc] p-4 sm:p-6 min-h-[80vh]">
			<div className="bg-white shadow-xl p-6 sm:p-8 border border-gray-100 rounded-[2.5rem] w-full max-w-md text-center animate-scale-up">
				{/* Animated Success Badge */}
				<div className="relative mx-auto mb-6 w-20 h-20">
					<div className="absolute inset-0 bg-emerald-100 opacity-40 rounded-full animate-ping" />
					<div className="relative flex justify-center items-center bg-[#2e7d32] shadow-[#2e7d32]/30 shadow-lg rounded-full w-20 h-20 text-white">
						<span className="text-4xl material-symbols-outlined">
							task_alt
						</span>
					</div>
				</div>

				<div className="inline-block bg-emerald-50 mb-2 px-3 py-1 border border-emerald-100 rounded-full font-black text-[#2e7d32] text-[10px] uppercase tracking-widest">
					ORDER PLACED ✓
				</div>

				<h1 className="mb-2 font-black text-gray-900 text-2xl sm:text-3xl">
					Your fresh order is being prepared.
				</h1>

				<p className="bg-emerald-50/80 mx-auto mb-5 p-3 border border-emerald-100 rounded-2xl max-w-xs font-medium text-gray-600 text-xs">
					Selected from today's harvest and prepared overnight for
					your morning delivery.
				</p>

				{/* Download Invoice PDF Prominent Action */}
				<div className="mb-6">
					<InvoiceButton
						order={order}
						variant="secondary"
						buttonText="DOWNLOAD INVOICE PDF"
					/>
				</div>

				{/* Order Details Card */}
				<div className="space-y-3 bg-gray-50/80 mb-6 p-4 sm:p-5 border border-gray-100 rounded-2xl text-xs text-left">
					<div className="flex justify-between items-center pb-2 border-gray-200/60 border-b">
						<span className="font-semibold text-gray-500">
							Order Number
						</span>
						<span className="font-mono font-black text-gray-900 text-sm">
							{order.oid}
						</span>
					</div>

					<div className="flex justify-between items-center">
						<span className="font-semibold text-gray-500">
							Delivery Slot
						</span>
						<span className="font-extrabold text-[#2e7d32]">
							{order.deliveryDetails.deliverySlot ||
								"Standard Delivery"}
						</span>
					</div>

					<div className="flex justify-between items-center">
						<span className="font-semibold text-gray-500">
							Deliver To
						</span>
						<span className="max-w-45 font-bold text-gray-800 truncate">
							{order.deliveryDetails.address.details.type ||
								"Address"}
							:{" "}
							{order.deliveryDetails.address.location.streetArea},{" "}
							{order.deliveryDetails.address.location.city}
						</span>
					</div>

					<div className="flex justify-between items-center">
						<span className="font-semibold text-gray-500">
							Payment Method
						</span>
						<span className="font-bold text-gray-800">
							{order.price.paymentMethod === "COD"
								? "Cash on Delivery"
								: order.price.paymentMethod === "UPI"
									? "UPI Paid"
									: "Card / Net Banking"}
						</span>
					</div>

					<div className="flex justify-between items-center pt-2 border-gray-200/60 border-t">
						<span className="font-extrabold text-gray-900 text-sm">
							Amount Paid
						</span>
						<span className="font-black text-[#2e7d32] text-base">
							₹{order.price.totalAmount}
						</span>
					</div>
				</div>

				{/* Items Summary Snippet */}
				<div className="mb-6 text-left">
					<div className="mb-2 font-extrabold text-[11px] text-gray-400 uppercase tracking-widest">
						Items Included ({order.items.length})
					</div>
					<div className="flex items-center gap-2 pb-1 overflow-x-auto scrollbar-none">
						{order.items.map((item, idx) => (
							<div
								key={idx}
								className="flex items-center gap-2 bg-gray-50 p-2 border border-gray-100 rounded-xl shrink-0"
							>
								<img
									src={item.product.media.image}
									alt={item.product.name}
									className="rounded-lg w-8 h-8 object-cover"
								/>
								<div className="text-[11px]">
									<p className="max-w-25 font-bold text-gray-800 line-clamp-1">
										{item.product.name}
									</p>
									<p className="text-[10px] text-gray-500">
										Qty: {item.quantity}
									</p>
								</div>
							</div>
						))}
					</div>
				</div>

				{/* Primary Actions */}
				<div className="space-y-3">
					<button className="flex justify-center items-center gap-2 bg-[#2e7d32] hover:bg-[#256828] shadow-[#2e7d32]/20 shadow-md py-3.5 rounded-2xl w-full font-black text-white text-sm active:scale-[0.98] transition-all">
						<span className="text-lg material-symbols-outlined">
							local_shipping
						</span>
						<span>TRACK ORDER</span>
					</button>

					<button
						onClick={onContinueShopping}
						className="bg-gray-100 hover:bg-gray-200 py-3 rounded-2xl w-full font-extrabold text-gray-800 text-xs transition-colors"
					>
						CONTINUE SHOPPING
					</button>
				</div>
			</div>
		</div>
	);
}
