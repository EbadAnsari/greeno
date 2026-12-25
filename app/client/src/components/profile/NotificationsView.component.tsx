import { CustomerNotification } from "@/src/types";
import { DynamicIcon } from "@components/icons/DynamicIcon";
import { useState } from "react";
import { twMerge } from "tailwind-merge";

const DEFAULT_NOTIFICATIONS: CustomerNotification[] = [
	{
		id: "notif-1",
		title: "HARVEST SELECTION LOCK",
		message:
			"Today's 6:00 PM order cutoff has locked your fresh produce selection into tonight's farm harvest.",
		time: "2 hours ago",
		isRead: false,
		icon: "sprout",
		className: "bg-emerald-100 text-primary",
	},
	{
		id: "notif-2",
		title: "ORDER #UM10245 CONFIRMED",
		message:
			"Your order for Nagpur fresh delivery tomorrow (9:00 AM – 12:00 PM) is confirmed.",
		time: "5 hours ago",
		isRead: false,
		icon: "shopping-bag",
		className: "bg-blue-100 text-blue-800",
	},
	{
		id: "notif-3",
		title: "NIGHT SORTING IN PROGRESS",
		message:
			"Our AI-guided packing team is chilling and hygienically sorting produce for morning dispatch.",
		time: "Yesterday",
		isRead: true,
		icon: "truck",
		className: "bg-amber-100 text-amber-800",
	},
	{
		id: "notif-4",
		title: "SEASONAL ALPHONSO MANGOES ARRIVED",
		message:
			"Fresh carbide-free Alphonso Mangoes are now available in Dharampeth & Civil Lines.",
		time: "3 days ago",
		isRead: true,
		icon: "megaphone",
		className: "bg-purple-100 text-purple-800",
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
						className={twMerge(
							"flex justify-center items-center rounded-xl w-10 h-10 shrink-0",
							notif.className,
						)}
					>
						<span className="text-xl material-symbols-outlined">
							<DynamicIcon name={notif.icon} />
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
						<span className="bg-primary mt-1 rounded-full w-2.5 h-2.5 shrink-0" />
					)}
				</div>
			))}
		</div>
	);
}
