import { OrderType } from "@shared/types";
import { ChevronDown } from "lucide-react";
import React from "react";

interface OrderStatusSelectProps {
	value: OrderType.Status;
	onChange: (newStatus: OrderType.Status) => void;
	disabled?: boolean;
	size?: "sm" | "md";
}

const statusOptions: { label: string; value: OrderType.Status; color: string }[] =
	[
		{
			label: "Placed",
			value: OrderType.Status.PLACED,
			color: "bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-600/20 hover:bg-blue-100/70",
		},
		{
			label: "Preparing",
			value: OrderType.Status.PREPARING,
			color: "bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-600/20 hover:bg-amber-100/70",
		},
		{
			label: "Out for Delivery",
			value: OrderType.Status.OUT_FOR_DELIVERY,
			color: "bg-purple-50 text-purple-700 ring-1 ring-inset ring-purple-600/20 hover:bg-purple-100/70",
		},
		{
			label: "Delivered",
			value: OrderType.Status.DELIVERED,
			color: "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20 hover:bg-emerald-100/70",
		},
	];

export const OrderStatusSelect: React.FC<OrderStatusSelectProps> = ({
	value,
	onChange,
	disabled = false,
	size = "sm",
}) => {
	const currentTheme =
		statusOptions.find((opt) => opt.value === value)?.color ||
		"bg-slate-100 text-slate-700 ring-1 ring-inset ring-slate-200";

	return (
		<div className="inline-block relative">
			<select
				disabled={disabled}
				value={value}
				onChange={(e) => onChange(e.target.value as OrderType.Status)}
				className={`font-semibold rounded-xl outline-none cursor-pointer appearance-none transition-all pr-7 ${currentTheme} ${
					size === "sm" ? "px-2.5 py-1 text-xs" : "px-3.5 py-1.5 text-sm"
				} disabled:opacity-50`}
			>
				{statusOptions.map((opt) => (
					<option
						key={opt.value}
						value={opt.value}
						className="bg-white text-slate-800 py-1"
					>
						{opt.label}
					</option>
				))}
			</select>
			<div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-current opacity-60">
				<ChevronDown className={size === "sm" ? "w-3 h-3" : "w-3.5 h-3.5"} />
			</div>
		</div>
	);
};
