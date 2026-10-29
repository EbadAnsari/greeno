import { AppRoutes } from "@/src/pages/router/index.router";
import { LogoutModal } from "@components/account/LogoutModal";
import { HeroBanner, ProfileSidebarNav } from "@components/profile";
import { useToast } from "@components/toast/Toast.component";
import { useProfile } from "@stores/client";
import { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";

export function ProfileLayout() {
	const navigate = useNavigate();
	const { logOut } = useProfile();

	const { success, error } = useToast();

	const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

	async function handleConfirmLogout() {
		try {
			await logOut();
			success("✓ Logged out successfully. Welcome back anytime!");
			navigate(AppRoutes.auth.login);
		} catch (err: any) {
			error(err?.message || "Failed to log out");
		}
	}

	return (
		<div className="space-y-6 mx-auto max-w-5xl">
			<HeroBanner />

			<div className="gap-6 grid grid-cols-1 md:grid-cols-12">
				<ProfileSidebarNav />

				<main className="md:col-span-8 lg:col-span-9">
					<div className="bg-white shadow-xs p-5 sm:p-7 border border-gray-100 rounded-3xl min-h-125">
						<Outlet />
					</div>
				</main>
			</div>

			<LogoutModal
				isOpen={isLogoutModalOpen}
				onClose={() => setIsLogoutModalOpen(false)}
				onConfirmLogout={handleConfirmLogout}
			/>
		</div>
	);
}
