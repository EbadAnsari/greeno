import { AppRoute } from "@routes";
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
		<header className="top-0 z-30 sticky flex justify-between items-center bg-card/70 backdrop-blur-xl px-4 sm:px-6 border-border/60 border-b h-16">
			<div className="flex items-center gap-3">
				<button
					onClick={onToggleSidebar}
					className="lg:hidden hover:bg-muted/60 -ml-2 p-2 rounded-xl text-muted-foreground hover:text-foreground transition-all"
					aria-label="Toggle Sidebar"
				>
					<Menu className="w-5 h-5" />
				</button>
				<h2 className="font-bold text-foreground text-lg capitalize tracking-tight">
					{title}
				</h2>
			</div>

			<div className="flex items-center gap-3">
				{/* Profile Preview */}
				<Link
					to={AppRoute.admin.profile}
					className="flex items-center gap-2.5 hover:bg-muted/60 p-1.5 pr-3 pl-2 border border-border/40 rounded-full transition-all"
				>
					{profile?.photoURL ? (
						<img
							src={profile.photoURL}
							alt={profile.fullName || "Admin"}
							className="border border-border rounded-full w-7 h-7 object-cover"
						/>
					) : (
						<div className="flex justify-center items-center bg-primary/10 rounded-full w-7 h-7 font-bold text-primary text-xs">
							{profile?.fullName
								? profile.fullName[0].toUpperCase()
								: "A"}
						</div>
					)}
					<span className="hidden md:inline font-semibold text-foreground text-xs">
						{profile?.fullName || "Admin"}
					</span>
				</Link>
			</div>
		</header>
	);
}
