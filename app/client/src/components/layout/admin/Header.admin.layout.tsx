import { Button } from "@components/ui/Button";
import { AppRoutes } from "@routes";
import { usePage } from "@stores";
import { useAdminProfile } from "@stores/admin";
import { ChevronLeft, Menu } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

export function AdminHeader() {
	const { profile, logOut } = useAdminProfile();
	const { title, toggleSideBar } = usePage();
	const navigate = useNavigate();

	return (
		<header className="top-0 z-20 sticky flex justify-between items-center bg-white/80 shadow-[0_1px_2px_0_rgba(0,0,0,0.02)] backdrop-blur-md px-4 sm:px-6 py-3 border-slate-200/60 border-b transition-colors">
			<div className="flex items-center gap-3 lg:gap-2">
				<button
					onClick={() => toggleSideBar()}
					className="lg:hidden hover:bg-slate-100 -ml-2 p-2 rounded-xl text-slate-500 hover:text-slate-900 transition-all"
					aria-label="Toggle Sidebar"
				>
					<Menu className="size-5" />
				</button>
				<ChevronLeft
					onClick={() => navigate(-1)}
					className="hidden lg:block stroke-zinc-300 size-5 cursor-pointer"
				/>
				<h2 className="font-bold text-slate-900 text-lg capitalize tracking-tight">
					{title}
				</h2>
			</div>

			<div className="flex items-center gap-3">
				{/* Profile Preview */}
				<Link
					to={AppRoutes.admin.profile}
					className="flex items-center gap-2.5 bg-slate-50 hover:bg-slate-100/90 p-1.5 pr-3 pl-1.5 rounded-full ring-1 ring-slate-200/60 text-nowrap transition-all"
				>
					{/* TODO */}
					{/* profile?.details.photoURL ? (
						<img
							src={profile.details.photoURL}
							alt={profile.details.fullName || "Admin"}
							className="rounded-full ring-1 ring-slate-200/60 w-7 h-7 object-cover"
						/>
					) */}

					<div className="flex justify-center items-center bg-emerald-100 rounded-full w-7 h-7 font-bold text-emerald-700 text-xs">
						{profile?.details.fullName
							? profile?.details.fullName[0].toUpperCase()
							: "A"}
					</div>

					<span className="hidden md:inline font-semibold text-slate-800 text-xs">
						{profile?.details.fullName || "Admin"}
					</span>
				</Link>
				<Button
					variant="ghost"
					prefix="log-out"
					onClick={logOut}
				></Button>
			</div>
		</header>
	);
}
