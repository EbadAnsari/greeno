import { Bell } from "lucide-react";

interface ProfileTopBarProps {
	title?: string;
	subtitle?: string;
	hasUnreadNotifications?: boolean;
	onNotificationsClick: () => void;
}

export function ProfileTopBar({
	title = "My Account",
	subtitle = "Manage your profile, orders and preferences.",
	hasUnreadNotifications = true,
	onNotificationsClick,
}: ProfileTopBarProps) {
	return (
		<header className="flex justify-between items-start sm:items-center gap-4 md:pb-5 md:border-[#e7eee0] md:border-b">
			<div className="min-w-0">
				<h1 className="m-0 font-bold text-[#174c0d] text-[29px] md:text-[30px] leading-tight">
					{title}
				</h1>
				<p className="m-0 mt-0.5 text-[#414541] text-sm">{subtitle}</p>
			</div>

			<button
				type="button"
				onClick={onNotificationsClick}
				aria-label="Notifications"
				className="md:inline-flex relative items-center gap-2 bg-[#f4faed] hover:bg-[#eaf6dc] shadow-[0_3px_8px_#0001] p-2.5 md:px-4 md:py-2.5 rounded-full focus-visible:outline-[#287b0b] focus-visible:outline-2 focus-visible:outline-offset-2 text-[#287b0b] active:scale-95 transition-all cursor-pointer shrink-0"
			>
				<span className="inline-flex relative">
					<Bell
						className="w-6.5 md:w-5 h-6.5 md:h-5"
						strokeWidth={1.8}
					/>
					{hasUnreadNotifications && (
						<span
							aria-hidden="true"
							className="-top-1 md:-top-0.5 -right-1 md:-right-0.5 absolute bg-[#e00] rounded-full w-2.25 h-2.25"
						/>
					)}
				</span>
				<span className="hidden md:inline font-bold text-[#174c0d] text-sm">
					Notifications
				</span>
			</button>
		</header>
	);
}
