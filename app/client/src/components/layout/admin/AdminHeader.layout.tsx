import { AppRoutes } from "@/src/pages/router/index.router";
import { useProfile } from "@stores/client";
import { Menu } from "lucide-react";
import { Link } from "react-router-dom";

interface AdminHeaderProps {
	title: string;
	onToggleSidebar: () => void;
}

export function AdminHeader({ title, onToggleSidebar }: AdminHeaderProps) {
	const { profile } = useProfile();

	return (
		<header className="top-0 z-30 sticky flex justify-between items-center bg-white/80 shadow-[0_1px_2px_0_rgba(0,0,0,0.02)] backdrop-blur-md px-4 sm:px-6 border-slate-200/60 border-b h-16 transition-colors">
			<div className="flex items-center gap-3">
				<button
					onClick={onToggleSidebar}
					className="lg:hidden hover:bg-slate-100 -ml-2 p-2 rounded-xl text-slate-500 hover:text-slate-900 transition-all"
					aria-label="Toggle Sidebar"
				>
					<Menu className="w-5 h-5" />
				</button>
				<h2 className="font-bold text-slate-900 text-lg capitalize tracking-tight">
					{title}
				</h2>
			</div>

			<div className="flex items-center gap-3">
				{/* Profile Preview */}
				<Link
					to={AppRoutes.admin.profile}
					className="flex items-center gap-2.5 bg-slate-50 hover:bg-slate-100/90 p-1.5 pr-3 pl-1.5 rounded-full ring-1 ring-slate-200/60 transition-all"
				>
					{profile?.photoURL ? (
						<img
							src={profile.photoURL}
							alt={profile.fullName || "Admin"}
							className="rounded-full ring-1 ring-slate-200/60 w-7 h-7 object-cover"
						/>
					) : (
						<div className="flex justify-center items-center bg-emerald-50 rounded-full w-7 h-7 font-bold text-emerald-700 text-xs">
							{profile?.fullName
								? profile.fullName[0].toUpperCase()
								: "A"}
						</div>
					)}
					<span className="hidden md:inline font-semibold text-slate-800 text-xs">
						{profile?.fullName || "Admin"}
					</span>
				</Link>
			</div>
		</header>
	);
}
