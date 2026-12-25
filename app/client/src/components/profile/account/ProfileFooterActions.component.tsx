import { ModalType, useModal } from "@modal";
import { useClientProfile } from "@stores/client";
import { LogOut } from "lucide-react";

interface ProfileFooterActionsProps {
	version?: string;
}

export function ProfileFooterActions({
	version = "App version 1.0",
}: ProfileFooterActionsProps) {
	const { logOut } = useClientProfile();
	const { modal } = useModal();

	function handleLogout() {
		modal(
			{
				type: ModalType.Prompt,
				title: "Log out",
				description: "Are you sure you want to log out?",
				icon: "log-out",
				variant: "danger",
				successButtonLabel: "Log out",
			},
			{
				async onConfirm() {
					await logOut();
				},
			},
		);
	}
	return (
		<div className="flex justify-between items-center mx-1 pt-0.5 md:pt-4 md:border-[#EAEFE4] md:border-t font-sans">
			<button
				type="button"
				onClick={handleLogout}
				className="inline-flex items-center gap-2 hover:bg-rose-50 px-2.5 py-1.5 rounded-full focus-visible:outline-primary focus-visible:outline-2 focus-visible:outline-offset-2 font-sans font-semibold text-[#c10e19] text-xs sm:text-[13px] transition-colors cursor-pointer"
			>
				<LogOut
					className="w-4 h-4 text-[#c10e19] shrink-0"
					strokeWidth={1.8}
					aria-hidden="true"
				/>
				<span>Log out</span>
			</button>

			<p className="m-0 font-sans text-[#66725B] text-[11px] sm:text-xs">
				{version}
			</p>
		</div>
	);
}
