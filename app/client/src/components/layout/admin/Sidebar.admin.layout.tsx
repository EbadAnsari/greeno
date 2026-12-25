import { AppRoutes } from "@routes";
import { usePage } from "@stores";
import {
	BarChart3,
	Box,
	ChevronRight,
	Package,
	ShieldCheck,
	ShoppingBag,
	TruckElectric,
	User,
	Users,
	Workflow,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export function AdminSidebar() {
	const location = useLocation();
	const { sideBar, toggleSideBar } = usePage();

	const navItems = [
		{
			label: "Overview",
			href: AppRoutes.admin.dashboard,
			icon: <BarChart3 className="w-5 h-5" />,
		},
		{
			label: "Products",
			href: AppRoutes.admin.products,
			icon: <Package className="w-5 h-5" />,
		},
		{
			label: "Orders",
			href: AppRoutes.admin.orders.index,
			icon: <ShoppingBag className="w-5 h-5" />,
		},
		{
			label: "Users & Staff",
			href: AppRoutes.admin.users,
			icon: <Users className="w-5 h-5" />,
		},
		{
			label: "Profile",
			href: AppRoutes.admin.profile,
			icon: <User className="w-5 h-5" />,
		},
		{
			label: "Delivery Assignment",
			href: AppRoutes.admin.assignment.index,
			icon: <Workflow className="w-5 h-5" />,
		},
		{
			label: "Vehicle",
			href: AppRoutes.admin.vehicle,
			icon: <TruckElectric className="w-5 h-5" />,
		},
	];

	return (
		<>
			{/* Backdrop for mobile */}
			{sideBar && (
				<div
					onClick={() => toggleSideBar(false)}
					className="lg:hidden z-30 fixed inset-0 bg-black/50 backdrop-blur-sm"
				/>
			)}

			<aside
				className={`fixed lg:sticky top-0 left-0 h-screen w-64 bg-white border-r border-slate-200/60 shadow-[1px_0_3px_0_rgba(0,0,0,0.01)] z-30 flex flex-col justify-between transition-transform duration-300 ${
					sideBar
						? "translate-x-0"
						: "-translate-x-full lg:translate-x-0"
				}`}
			>
				{/* Header / Logo */}
				<div>
					<div className="flex items-center gap-3 px-6 border-slate-200/60 border-b h-16">
						<div className="flex justify-center items-center bg-linear-to-tr from-emerald-600 to-emerald-500 shadow-emerald-600/25 shadow-sm rounded-xl w-9 h-9 text-white">
							<ShieldCheck className="w-5 h-5" />
						</div>
						<div>
							<h1 className="font-bold text-slate-900 text-base tracking-tight">
								Greeno
							</h1>
							<p className="font-semibold text-[10px] text-emerald-600 uppercase tracking-wider">
								Control Center
							</p>
						</div>
					</div>

					{/* Navigation Links */}
					<nav className="space-y-1.5 p-4">
						{navItems.map((item) => {
							const isActive =
								location.pathname === item.href ||
								(item.href !== AppRoutes.admin.dashboard &&
									location.pathname.startsWith(item.href));

							return (
								<Link
									key={item.href}
									to={item.href}
									onClick={() => toggleSideBar(false)}
									className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl font-medium text-sm transition-all duration-150 ${
										isActive
											? "bg-emerald-600 text-white shadow-sm shadow-emerald-600/20"
											: "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
									}`}
								>
									<div className="flex items-center gap-3">
										{item.icon}
										<span>{item.label}</span>
									</div>
									{isActive && (
										<ChevronRight className="opacity-75 w-4 h-4" />
									)}
								</Link>
							);
						})}
					</nav>
				</div>

				{/* Footer Quick Links */}
				<div className="p-4 border-slate-200/60 border-t">
					<Link
						to={AppRoutes.app.shop.index}
						className="flex items-center gap-3 hover:bg-slate-50 px-3.5 py-2.5 rounded-xl font-medium text-slate-600 hover:text-slate-900 text-sm transition-all"
					>
						<Box className="w-5 h-5" />
						<span>Storefront</span>
					</Link>
				</div>
			</aside>
		</>
	);
}
