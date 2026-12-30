import { Input } from "@components/ui/Input.ui";
import { OrderType } from "@shared/types";
import { useAdminOrder } from "@stores/admin";

const statusOptions: Record<
	OrderType.Status,
	{ label: string; color: string }
> = {
	[OrderType.Status.Placed]: {
		label: "Placed",
		color: "bg-blue-100 [&>div]:bg-transparent [&>div]:border-0 text-blue-700  hover:bg-blue-100/70",
	},
	[OrderType.Status.Preparing]: {
		label: "Preparing",
		color: "bg-amber-100 [&>div]:bg-transparent [&>div]:border-0 text-amber-700  hover:bg-amber-100/70",
	},
	[OrderType.Status.OutForDelivery]: {
		label: "Out for Delivery",
		color: "bg-purple-100 [&>div]:bg-transparent [&>div]:border-0 text-purple-700  hover:bg-purple-100/70",
	},
	[OrderType.Status.Delivered]: {
		label: "Delivered",
		color: "bg-emerald-100 [&>div]:bg-transparent [&>div]:border-0 text-emerald-700  hover:bg-emerald-100/70",
	},
	[OrderType.Status.Shipped]: {
		label: "Shipped",
		color: "bg-lime-100 [&>div]:bg-transparent [&>div]:border-0 text-lime-700  hover:bg-lime-100/70",
	},
	[OrderType.Status.Cancelled]: {
		label: "Cancelled",
		color: "bg-red-100 [&>div]:bg-transparent [&>div]:border-0 text-red-700  hover:bg-red-100/70",
	},
} as const;

interface OrderStatusSelectProps {
	value: OrderType.Status;
	onChange: (newStatus: OrderType.Status) => void;
	disabled?: boolean;
	size?: "sm" | "md";
}

export function OrderStatusSelect({
	value,
	onChange,
	disabled,
}: OrderStatusSelectProps) {
	const { loading } = useAdminOrder();
	return (
		<Input
			type="select"
			options={Object.keys(statusOptions).map((key) => ({
				label: statusOptions[key as OrderType.Status].label,
				value: key,
			}))}
			loading={loading}
			className={`inline-block rounded-xl text-xs w-min font-semibold ${statusOptions[value].color}`}
			disabled={
				disabled ||
				[
					OrderType.Status.Delivered,
					OrderType.Status.Cancelled,
				].includes(value)
			}
			value={value}
			onChange={(e) => onChange(e.target.value as OrderType.Status)}
		/>
	);
}
