import { CustomerNotification } from "@/src/types";
import { useState } from "react";

const DEFAULT_NOTIFICATIONS: CustomerNotification[] = [
	{
		id: "notif-1",
		title: "HARVEST SELECTION LOCK",
		message:
			"Today's 6:00 PM order cutoff has locked your fresh produce selection into tonight's farm harvest.",
		time: "2 hours ago",
		isRead: false,
		type: "harvest",
	},
	{
		id: "notif-2",
		title: "ORDER #UM10245 CONFIRMED",
		message:
			"Your order for Nagpur fresh delivery tomorrow (9:00 AM – 12:00 PM) is confirmed.",
		time: "5 hours ago",
		isRead: false,
		type: "order",
	},
	{
		id: "notif-3",
		title: "NIGHT SORTING IN PROGRESS",
		message:
			"Our AI-guided packing team is chilling and hygienically sorting produce for morning dispatch.",
		time: "Yesterday",
		isRead: true,
		type: "delivery",
	},
	{
		id: "notif-4",
		title: "SEASONAL ALPHONSO MANGOES ARRIVED",
		message:
			"Fresh carbide-free Alphonso Mangoes are now available in Dharampeth & Civil Lines.",
		time: "3 days ago",
		isRead: true,
		type: "promo",
	},
];

export function NotificationsView() {
	const [notifications, setNotifications] = useState<CustomerNotification[]>(
		DEFAULT_NOTIFICATIONS,
	);

	const unreadCount = notifications.filter((n) => !n.isRead).length;

	function handleToggleRead(id: string) {
		setNotifications((prev) =>
			prev.map((n) => (n.id === id ? { ...n, isRead: !n.isRead } : n)),
		);
	}

	function handleMarkAllRead() {
		setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
	}

	return (
		<div className="space-y-3">
			{notifications.map((notif) => (
				<div
					key={notif.id}
					onClick={() => handleToggleRead(notif.id)}
					className={`p-4 rounded-2xl border transition-all cursor-pointer relative flex items-start gap-3.5 ${
						notif.isRead
							? "bg-white border-gray-200 text-gray-600"
							: "bg-emerald-50/50 border-emerald-200 text-gray-900 shadow-xs"
					}`}
				>
					<div
						className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
							notif.type === "harvest"
								? "bg-emerald-100 text-[#2e7d32]"
								: notif.type === "order"
									? "bg-blue-100 text-blue-800"
									: notif.type === "delivery"
										? "bg-amber-100 text-amber-800"
										: "bg-purple-100 text-purple-800"
						}`}
					>
						<span className="text-xl material-symbols-outlined">
							{notif.type === "harvest"
								? "eco"
								: notif.type === "order"
									? "shopping_bag"
									: notif.type === "delivery"
										? "local_shipping"
										: "campaign"}
						</span>
					</div>

					<div className="flex-1 space-y-1">
						<div className="flex justify-between items-center gap-2">
							<h4 className="font-extrabold text-xs tracking-tight">
								{notif.title}
							</h4>
							<span className="font-semibold text-[10px] text-gray-400 shrink-0">
								{notif.time}
							</span>
						</div>
						<p className="opacity-90 font-medium text-xs leading-relaxed">
							{notif.message}
						</p>
					</div>

					{!notif.isRead && (
						<span className="bg-[#2e7d32] mt-1 rounded-full w-2.5 h-2.5 shrink-0" />
					)}
				</div>
			))}
		</div>
	);
}
