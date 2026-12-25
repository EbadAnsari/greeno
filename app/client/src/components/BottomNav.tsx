import { AppRoutes } from "@routes";
import { Home, LayoutGrid, Package, User } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export function BottomNav() {
	const { pathname } = useLocation();
	const ordersRoute = AppRoutes.app.profile.page("orders");

	const navItems = [
		{
			label: "Home",
			to: AppRoutes.app.shop.index,
			icon: Home,
			isActive: pathname === AppRoutes.app.shop.index,
		},
		{
			label: "Categories",
			to: AppRoutes.app.categories.index,
			icon: LayoutGrid,
			isActive:
				pathname.startsWith(AppRoutes.app.categories.index) ||
				pathname.startsWith(AppRoutes.app.product.index),
		},
		{
			label: "Orders",
			to: ordersRoute,
			icon: Package,
			isActive: pathname === ordersRoute,
		},
		{
			label: "Account",
			to: AppRoutes.app.profile.index,
			icon: User,
			isActive:
				pathname.startsWith(AppRoutes.app.profile.index) &&
				pathname !== ordersRoute,
		},
	];

	return (
		<nav
			aria-label="Mobile navigation"
			className="md:hidden bottom-[max(10px,env(safe-area-inset-bottom))] z-30 fixed inset-x-3 flex bg-white/95 shadow-[0_2px_10px_rgba(0,0,0,0.12)] backdrop-blur-md mx-auto p-1.5 border border-black/5 rounded-[22px] max-w-lg"
		>
			{navItems.map(({ label, to, icon: Icon, isActive }) => (
				<Link
					key={label}
					to={to}
					aria-current={isActive ? "page" : undefined}
					className={`flex flex-1 flex-col items-center justify-center gap-0.5 rounded-[18px] px-0.5 py-1.75 text-[12px] leading-tight transition-colors ${
						isActive
							? "bg-[#e5f6c6] font-bold text-[#103d18]"
							: "font-medium text-[#101510] hover:bg-[#f4faed]"
					}`}
				>
					<Icon
						className="w-5.5 h-5.5 text-[#408600] shrink-0"
						strokeWidth={isActive ? 2.2 : 1.9}
						aria-hidden="true"
					/>
					<span className="truncate">{label}</span>
				</Link>
			))}
		</nav>
	);
}
