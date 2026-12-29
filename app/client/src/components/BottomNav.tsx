import { AppRoutes } from "@routes";
import { Link, useLocation } from "react-router-dom";
import { DynamicIcon, IconName } from "./icons/DynamicIcon";

export function BottomNav() {
	const { pathname } = useLocation();
	const ordersRoute = AppRoutes.app.profile.page("orders");

	const navItems: {
		label: string;
		icon: IconName;
		to: string;
		isActive: boolean;
	}[] = [
		{
			label: "Home",
			to: AppRoutes.app.shop.index,
			icon: "home",
			isActive: pathname === AppRoutes.app.shop.index,
		},
		{
			label: "Categories",
			to: AppRoutes.app.categories.index,
			icon: "layout-grid",
			isActive:
				pathname.startsWith(AppRoutes.app.categories.index) ||
				pathname.startsWith(AppRoutes.app.product.index),
		},
		{
			label: "Orders",
			to: ordersRoute,
			icon: "package",
			isActive: pathname === ordersRoute,
		},
		{
			label: "Account",
			to: AppRoutes.app.profile.index,
			icon: "user",
			isActive:
				pathname.startsWith(AppRoutes.app.profile.index) &&
				pathname !== ordersRoute,
		},
	];

	return (
		<nav
			aria-label="Mobile navigation"
			className="md:hidden bottom-0 z-30 fixed inset-x-0 pb-[max(6px,env(safe-area-inset-bottom))] flex justify-around items-center bg-white/95 backdrop-blur-md px-3 pt-1 border-[#e6ede0] border-t"
		>
			{navItems.map(({ label, to, icon, isActive }) => (
				<Link
					key={label}
					to={to}
					aria-current={isActive ? "page" : undefined}
					className={`flex flex-col items-center justify-center gap-0.5 rounded-full px-4 py-1 text-[11px] leading-none transition-colors ${
						isActive
							? "bg-[#e9f5dc] font-semibold text-[#1e5a10]"
							: "font-medium text-[#3d4739] hover:bg-[#f4f8ef]"
					}`}
				>
					<DynamicIcon
						name={icon}
						className="w-4.5 h-4.5 text-[#408600] shrink-0"
						strokeWidth={isActive ? 2.2 : 1.9}
						aria-hidden="true"
					/>
					<span className="truncate">{label}</span>
				</Link>
			))}
		</nav>
	);
}
