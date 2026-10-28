import { AppRoute } from "@routes";
import {
	BarChart3,
	Box,
	ChevronRight,
	Package,
	ShieldCheck,
	ShoppingBag,
	User,
	Users,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";

interface AdminSidebarProps {
	isOpen: boolean;
	onClose?: () => void;
}

export function AdminSidebar({ isOpen, onClose }: AdminSidebarProps) {
	const location = useLocation();

	const navItems = [
		{
			label: "Overview",
			href: AppRoute.admin.dashboard,
			icon: <BarChart3 className="w-5 h-5" />,
		},
		{
			label: "Products",
			href: AppRoute.admin.products,
			icon: <Package className="w-5 h-5" />,
		},
		{
			label: "Orders",
			href: AppRoute.admin.orders.index,
			icon: <ShoppingBag className="w-5 h-5" />,
		},
		{
			label: "Customers",
			href: AppRoute.admin.users,
			icon: <Users className="w-5 h-5" />,
		},
		{
			label: "Profile",
			href: AppRoute.admin.profile,
			icon: <User className="w-5 h-5" />,
		},
	];

	return (
		<>
			{/* Backdrop for mobile */}
			{isOpen && (
				<div
					onClick={onClose}
					className="lg:hidden z-40 fixed inset-0 bg-black/50 backdrop-blur-sm"
				/>
			)}

			<aside
				className={`fixed lg:sticky top-0 left-0 h-screen w-64 bg-card/80 border-r border-border/60 backdrop-blur-xl z-50 flex flex-col justify-between transition-transform duration-300 ${
					isOpen
						? "translate-x-0"
						: "-translate-x-full lg:translate-x-0"
				}`}
			>
				{/* Header / Logo */}
				<div>
					<div className="flex items-center gap-3 px-6 border-border/50 border-b h-16">
						<div className="flex justify-center items-center bg-gradient-to-tr from-emerald-600 to-green-400 shadow-emerald-500/20 shadow-md rounded-xl w-9 h-9 text-white">
							<ShieldCheck className="w-5 h-5" />
						</div>
						<div>
							<h1 className="font-bold text-foreground text-base tracking-tight">
								Upgrade Mandi
							</h1>
							<p className="font-semibold text-[10px] text-emerald-500 uppercase tracking-wider">
								Control Center
							</p>
						</div>
					</div>

					{/* Navigation Links */}
					<nav className="space-y-1.5 p-4">
						{navItems.map((item) => {
							const isActive =
								location.pathname === item.href ||
								(item.href !== AppRoute.admin.dashboard &&
									location.pathname.startsWith(item.href));

							return (
								<Link
									key={item.href}
									to={item.href}
									onClick={onClose}
									className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 ${
										isActive
											? "bg-emerald-500 text-white shadow-md shadow-emerald-500/25"
											: "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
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
				<div className="p-4 border-border/50 border-t">
					<Link
						to={AppRoute.app.home}
						className="flex items-center gap-3 hover:bg-muted/60 px-3.5 py-2.5 rounded-xl font-medium text-muted-foreground hover:text-foreground text-sm transition-all"
					>
						<Box className="w-5 h-5" />
						<span>Storefront</span>
					</Link>
				</div>
			</aside>
		</>
	);
}
