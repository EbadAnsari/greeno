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
		<div className="flex justify-between items-center mx-1 pt-0.5 md:pt-4 md:border-[#e7eee0] md:border-t">
			<button
				type="button"
				onClick={handleLogout}
				className="inline-flex items-center gap-2.5 hover:bg-rose-50 md:px-3 md:py-1.5 md:rounded-xl focus-visible:outline-[#287b0b] focus-visible:outline-2 focus-visible:outline-offset-2 font-bold text-[#c10e19] text-sm transition-colors cursor-pointer"
			>
				<LogOut
					className="w-6.5 md:w-5 h-6.5 md:h-5 text-[#c10e19] shrink-0"
					strokeWidth={1.8}
					aria-hidden="true"
				/>
				<span>Log out</span>
			</button>

			<p className="m-0 text-[#414541] text-sm">{version}</p>
		</div>
	);
}
