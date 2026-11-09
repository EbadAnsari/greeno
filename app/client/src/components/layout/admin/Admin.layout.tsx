import { UserRoleModal } from "@components/admin";
import { ProductEntryFormModal, useModal } from "@modal";
import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import { AdminHeader } from "./AdminHeader.layout";
import { AdminSidebar } from "./AdminSidebar.layout";

interface AdminLayoutProps {
	title?: string;
}

export function AdminLayout({ title = "Overview" }: AdminLayoutProps) {
	const [sidebarOpen, setSidebarOpen] = useState(false);
	const { initModal } = useModal();

	useEffect(() => {
		initModal({
			product: ProductEntryFormModal,
			"role-change-modal": UserRoleModal,
		});
	}, []);

	return (
		<div className="flex bg-[#f8fafc] selection:bg-emerald-500 min-h-screen font-sans text-slate-800 selection:text-white">
			{/* Sidebar navigation */}
			<AdminSidebar
				isOpen={sidebarOpen}
				onClose={() => setSidebarOpen(false)}
			/>

			{/* Main Content Area */}
			<div className="flex flex-col flex-1 min-w-0">
				<AdminHeader
					title={title}
					onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
				/>

				<main className="flex-1 space-y-6 mx-auto p-4 sm:p-6 lg:p-8 w-full max-w-7xl animate-in duration-200 fade-in">
					<Outlet />
				</main>
			</div>
		</div>
	);
}
