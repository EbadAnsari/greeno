import { useToast } from "@components/toast/Toast.toast";
import { Button } from "@components/ui/Button";
import { Order, OrderType } from "@shared/types";
import { formatDateTime, timeAgo } from "@utils/time.utils";
import { Check, Copy, Package } from "lucide-react";
import { DynamicIcon, IconName } from "lucide-react/dynamic";
import { useState } from "react";

const STATUS_METADATA: Record<
	OrderType.Status,
	{
		label: string;
		badgeClass: string;
		dotClass: string;
		icon: IconName;
	}
> = {
	[OrderType.Status.Placed]: {
		label: "Order Placed",
		badgeClass: "bg-blue-50 text-blue-700 border-blue-200/80",
		dotClass: "bg-blue-500",
		icon: "clock",
	},
	[OrderType.Status.Preparing]: {
		label: "Harvesting & Packing",
		badgeClass: "bg-amber-50 text-amber-800 border-amber-200/80",
		dotClass: "bg-amber-500",
		icon: "leaf",
	},
	[OrderType.Status.Shipped]: {
		label: "In Transit",
		badgeClass: "bg-indigo-50 text-indigo-700 border-indigo-200/80",
		dotClass: "bg-indigo-500",
		icon: "truck",
	},
	[OrderType.Status.OutForDelivery]: {
		label: "Out for Delivery",
		badgeClass: "bg-emerald-50 text-emerald-800 border-emerald-300",
		dotClass: "bg-emerald-500 animate-ping",
		icon: "truck",
	},
	[OrderType.Status.Delivered]: {
		label: "Delivered",
		badgeClass: "bg-green-50 text-green-800 border-green-200/80",
		dotClass: "bg-green-600",
		icon: "check-circle-2",
	},
	[OrderType.Status.Cancelled]: {
		label: "Cancelled",
		badgeClass: "bg-rose-50 text-rose-700 border-rose-200/80",
		dotClass: "bg-rose-500",
		icon: "x-circle",
	},
};

interface CardTopBannerProps {
	order: Order;
	isExpanded: boolean;
	toggleExpand: (oid: string) => void;
}

export function CardTopBanner({
	order,
	isExpanded,
	toggleExpand,
}: Readonly<CardTopBannerProps>) {
	const { success } = useToast();
	const statusInfo =
		STATUS_METADATA[order.status] ||
		STATUS_METADATA[OrderType.Status.Placed];

	const [copiedOid, setCopiedOid] = useState<string | null>(null);

	async function handleCopyOid(oid: string) {
		try {
			await navigator.clipboard.writeText(oid);
			setCopiedOid(oid);
			success("Order ID copied to clipboard!");
			setTimeout(() => {
				setCopiedOid(null);
			}, 2500);
		} catch {
			// Fallback
		}
	}
	return (
		<div className="p-4 sm:p-5">
			<div className="flex flex-wrap justify-between items-center gap-3">
				<div className="flex items-center gap-3 min-w-0">
					<div className="flex justify-center items-center bg-gray-50 border border-gray-200/70 rounded-xl w-10 h-10 text-gray-700 shrink-0">
						<Package className="w-5 h-5 text-[#2e7d32]" />
					</div>

					<div className="min-w-0">
						<div className="flex items-center gap-2">
							<span className="font-mono font-black text-gray-900 text-sm truncate">
								#{order.oid}
							</span>
							<button
								type="button"
								onClick={(e) => {
									e.stopPropagation();
									handleCopyOid(order.oid);
								}}
								title="Copy Order ID"
								className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
							>
								{copiedOid === order.oid ? (
									<Check className="w-3.5 h-3.5 text-emerald-600" />
								) : (
									<Copy className="w-3.5 h-3.5" />
								)}
							</button>
						</div>

						<div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-0.5 text-[11px] text-gray-500">
							<span>
								Placed{" "}
								{formatDateTime(order.createdAt) ||
									timeAgo(order.createdAt)}
							</span>
							{order.delivery?.deliverySlot && (
								<>
									<span>•</span>
									<span className="font-medium text-[#2e7d32]">
										{order.delivery.deliverySlot}
									</span>
								</>
							)}
						</div>
					</div>
					{/* Status Badge */}
					<div
						className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border font-extrabold text-xs tracking-wide uppercase ${statusInfo.badgeClass}`}
					>
						<DynamicIcon
							name={statusInfo.icon}
							className="w-3.5 h-3.5"
						/>
						<span>{statusInfo.label}</span>
					</div>
				</div>

				<div className="flex items-center gap-3 ml-auto sm:ml-0">
					{/* Price */}
					<div className="text-right">
						<span className="block font-black text-gray-900 text-base sm:text-lg leading-tight">
							₹{order.price?.totalAmount ?? 0}
						</span>
						<span className="block font-semibold text-[11px] text-gray-400">
							{order.items.length}{" "}
							{order.items.length === 1 ? "item" : "items"}
						</span>
					</div>

					{/* Expand/Collapse Toggle Button */}
					<Button
						variant="outline"
						onClick={() => toggleExpand(order.oid)}
						aria-expanded={isExpanded}
						prefix={isExpanded ? "chevron-up" : "chevron-down"}
						className="p-0 w-10 aspect-square"
						title={
							isExpanded
								? "Collapse Order Details"
								: "View Order Details"
						}
					></Button>
				</div>
			</div>

			{/* Collapsed Quick Produce Peek */}
			{!isExpanded && (
				<div className="flex justify-between items-center gap-3 mt-3 pt-3 border-gray-100 border-t">
					<div className="flex items-center gap-2 py-0.5 overflow-x-auto scrollbar-none">
						{order.items.slice(0, 4).map((it, idx2) => (
							<div
								key={idx2}
								className="flex items-center gap-1.5 bg-gray-50/80 px-2 py-1 border border-gray-200/60 rounded-xl text-xs shrink-0"
							>
								{it.product?.media?.image ? (
									<img
										src={it.product.media.image}
										alt={it.product?.name || "Produce"}
										className="rounded-md w-5 h-5 object-cover"
									/>
								) : (
									<Package className="w-4 h-4 text-gray-400" />
								)}
								<span className="max-w-28 font-bold text-[11px] text-gray-800 truncate">
									{it.product?.name || "Item"}
								</span>
								<span className="font-bold text-[10px] text-gray-400">
									×{it.quantity}
								</span>
							</div>
						))}
						{order.items.length > 4 && (
							<span className="bg-gray-100 px-2 py-1 rounded-xl font-bold text-[10px] text-gray-500 shrink-0">
								+{order.items.length - 4} more
							</span>
						)}
					</div>

					<button
						type="button"
						onClick={() => toggleExpand(order.oid)}
						className="font-extrabold text-[#2e7d32] text-xs hover:underline cursor-pointer shrink-0"
					>
						View Full Details
					</button>
				</div>
			)}
		</div>
	);
}
