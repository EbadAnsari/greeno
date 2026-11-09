import { AppRoutes } from "@routes";
import { useDeliveryAssignment } from "@stores/delivery";
import { Home, Package, User } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export function Footer() {
	const location = useLocation();
	const activeAssignment = useDeliveryAssignment((s) => s.activeAssignment);

	const navItems = [
		{ path: AppRoutes.delivery.dashboard, label: "Home", icon: Home },
		{
			path: AppRoutes.delivery.orders,
			label: "Orders",
			icon: Package,
			badge: activeAssignment ? "1" : undefined,
		},
		{ path: AppRoutes.delivery.profile, label: "Profile", icon: User },
	];

	return (
		<nav className="right-0 bottom-0 left-0 z-40 fixed flex justify-around items-center bg-white/95 backdrop-blur-md mx-auto px-6 py-2 border-slate-200 border-t max-w-md">
			{navItems.map((item) => {
				const Icon = item.icon;
				const isActive = location.pathname === item.path;
				return (
					<Link
						key={item.path}
						to={item.path}
						className={`relative flex flex-col items-center gap-1 py-1 px-3 transition-colors ${
							isActive
								? "text-emerald-600 font-bold"
								: "text-slate-400 hover:text-slate-600"
						}`}
					>
						<div className="relative">
							<Icon className="w-5 h-5" />
							{item.badge && (
								<span className="-top-1.5 -right-2 absolute flex justify-center items-center bg-rose-500 rounded-full ring-2 ring-white w-4 h-4 font-bold text-[10px] text-white">
									{item.badge}
								</span>
							)}
						</div>
						<span className="text-[11px]">{item.label}</span>
					</Link>
				);
			})}
		</nav>
	);
}
