import React, { useState } from "react";
import { AdminHeader } from "./AdminHeader";
import { AdminSidebar } from "./AdminSidebar";

interface AdminLayoutProps {
	children: React.ReactNode;
	title?: string;
}

export function AdminLayout({
	children,
	title = "Overview",
}: AdminLayoutProps) {
	const [sidebarOpen, setSidebarOpen] = useState(false);

	return (
		<div className="flex bg-background min-h-screen text-foreground">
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

				<main className="flex-1 space-y-6 mx-auto p-4 sm:p-6 lg:p-8 w-full max-w-7xl">
					{children}
				</main>
			</div>
		</div>
	);
}
