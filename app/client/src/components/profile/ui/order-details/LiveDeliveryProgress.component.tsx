import { Order, OrderType } from "@shared/types";
import { AlertTriangle, Check, Truck } from "lucide-react";

const TIMELINE_STEPS = [
	{
		status: OrderType.Status.Placed,
		label: "Placed",
		desc: "Received at hub",
	},
	{
		status: OrderType.Status.Preparing,
		label: "Harvest & Pack",
		desc: "Farm fresh sorting",
	},
	{
		status: OrderType.Status.OutForDelivery,
		label: "Out for Delivery",
		desc: "On the route",
	},
	{
		status: OrderType.Status.Delivered,
		label: "Delivered",
		desc: "Completed",
	},
];

function getStatusRank(status: OrderType.Status): number {
	switch (status) {
		case OrderType.Status.Placed:
			return 1;
		case OrderType.Status.Preparing:
			return 2;
		case OrderType.Status.Shipped:
		case OrderType.Status.OutForDelivery:
			return 3;
		case OrderType.Status.Delivered:
			return 4;
		case OrderType.Status.Cancelled:
		default:
			return 0;
	}
}

interface LiveDeliveryProgressProps {
	order: Order;
}

export function LiveDeliveryProgress({
	order,
}: Readonly<LiveDeliveryProgressProps>) {
	const isCancelled = order.status === OrderType.Status.Cancelled;
	const rank = getStatusRank(order.status);

	return !isCancelled ? (
		<div className="space-y-3 bg-white shadow-2xs p-4 sm:p-5 border border-gray-200/80 rounded-2xl">
			<div className="flex justify-between items-center font-bold text-gray-700 text-xs">
				<div className="flex items-center gap-1.5">
					<Truck className="w-4 h-4 text-[#2e7d32]" />
					<span className="font-black text-[11px] text-gray-800 uppercase tracking-wider">
						Live Delivery Progress
					</span>
				</div>
				{order.delivery?.deliverySlot && (
					<span className="font-bold text-[#2e7d32] text-xs">
						Slot: {order.delivery.deliverySlot}
					</span>
				)}
			</div>

			{/* Step Progress Bar */}
			<div className="relative pt-2 pb-1">
				<div className="z-10 relative gap-2 grid grid-cols-4 text-center">
					{TIMELINE_STEPS.map((st, sIdx) => {
						const stepNumber = sIdx + 1;
						const isComplete = rank >= stepNumber;
						const isCurrent = rank === stepNumber;

						return (
							<div
								key={st.status}
								className="flex flex-col items-center"
							>
								<div
									className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
										isComplete
											? "bg-[#2e7d32] text-white shadow-xs"
											: "bg-gray-100 text-gray-400 border border-gray-200"
									} ${isCurrent ? "ring-4 ring-emerald-100" : ""}`}
								>
									{isComplete ? (
										<Check className="w-4 h-4" />
									) : (
										<span>{stepNumber}</span>
									)}
								</div>
								<span
									className={`mt-2 font-bold text-[11px] line-clamp-1 ${
										isComplete
											? "text-gray-900"
											: "text-gray-400"
									}`}
								>
									{st.label}
								</span>
								<span className="hidden sm:block text-[10px] text-gray-400 line-clamp-1">
									{st.desc}
								</span>
							</div>
						);
					})}
				</div>
			</div>
		</div>
	) : (
		/* Cancelled Notice */
		<div className="flex items-start gap-3 bg-rose-50/70 p-4 border border-rose-200/80 rounded-2xl text-rose-800 text-xs">
			<AlertTriangle className="mt-0.5 w-5 h-5 text-rose-600 shrink-0" />
			<div>
				<p className="font-bold text-rose-900">
					This order has been cancelled
				</p>
				<p className="mt-0.5 text-rose-700">
					Payment has been resolved according to our farm refund
					policy. You can easily reorder all items using the button
					below.
				</p>
			</div>
		</div>
	);
}
