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
		<header className="flex justify-between items-start sm:items-center gap-4 md:pb-4 md:border-[#EAEFE4] md:border-b">
			<div className="min-w-0">
				<h1 className="m-0 font-sans font-bold text-[#111D07] text-[17px] sm:text-lg md:text-xl lg:text-[22px] leading-tight tracking-tight">
					{title}
				</h1>
				<p className="m-0 mt-0.5 font-sans text-[#556348] text-[11px] sm:text-xs md:text-[13px] leading-snug">
					{subtitle}
				</p>
			</div>

			<button
				type="button"
				onClick={onNotificationsClick}
				aria-label="Notifications"
				className="inline-flex relative items-center gap-1.5 sm:gap-2 bg-[#FAFDF8] hover:bg-[#EFF7E4] shadow-[0_1px_2px_rgba(20,31,10,0.03)] p-2 md:px-3.5 md:py-2 border border-[#D4E2C4] hover:border-[#B9D19E] rounded-full focus-visible:outline-primary focus-visible:outline-2 focus-visible:outline-offset-2 text-secondary active:scale-95 transition-all cursor-pointer shrink-0"
			>
				<span className="inline-flex relative">
					<Bell
						className="w-4.5 md:w-4 h-4.5 md:h-4 text-[#3F7E1C]"
						strokeWidth={1.8}
					/>
					{hasUnreadNotifications && (
						<span
							aria-hidden="true"
							className="-top-0.5 -right-0.5 absolute bg-[#e00] border border-white rounded-full w-2 h-2"
						/>
					)}
				</span>
				<span className="hidden md:inline font-sans font-semibold text-secondary text-xs md:text-[13px]">
					Notifications
				</span>
			</button>
		</header>
	);
}
