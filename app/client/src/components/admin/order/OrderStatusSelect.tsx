import { OrderType } from "@shared/types";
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
			color: "bg-blue-500/10 text-blue-500 border-blue-500/20",
		},
		{
			label: "Preparing",
			value: OrderType.Status.PREPARING,
			color: "bg-amber-500/10 text-amber-500 border-amber-500/20",
		},
		{
			label: "Out for Delivery",
			value: OrderType.Status.OUT_FOR_DELIVERY,
			color: "bg-indigo-500/10 text-indigo-500 border-indigo-500/20",
		},
		{
			label: "Delivered",
			value: OrderType.Status.DELIVERED,
			color: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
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
		"bg-muted text-muted-foreground border-border";

	return (
		<div className="inline-block relative">
			<select
				disabled={disabled}
				value={value}
				onChange={(e) => onChange(e.target.value as OrderType.Status)}
				className={`font-semibold rounded-xl border outline-none cursor-pointer appearance-none transition-all pr-7 ${currentTheme} ${
					size === "sm" ? "px-2.5 py-1 text-xs" : "px-3.5 py-2 text-sm"
				} disabled:opacity-50`}
			>
				{statusOptions.map((opt) => (
					<option
						key={opt.value}
						value={opt.value}
						className="bg-card text-foreground"
					>
						{opt.label}
					</option>
				))}
			</select>
			<div className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-current opacity-70">
				▼
			</div>
		</div>
	);
};
