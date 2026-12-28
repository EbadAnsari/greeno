import { DynamicIcon } from "@components/icons/DynamicIcon";
import { CATEGORIES_LIST } from "@components/shop/product/CategoryListing";
import { AppRoutes } from "@routes";
import { Profile } from "@shared/types";
import {
	ChevronRight,
	CircleHelp,
	FileText,
	Heart,
	Home,
	Info,
	LayoutGrid,
	LogIn,
	MapPin,
	Package,
	ShoppingBasket,
	ShoppingCart,
	Tag,
	User2,
	X,
} from "lucide-react";
import { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";

interface HeaderMenuDrawerProps {
	isOpen: boolean;
	onClose: () => void;
	profile: Profile.Profile | null;
}

export function HeaderMenuDrawer({
	isOpen,
	onClose,
	profile,
}: Readonly<HeaderMenuDrawerProps>) {
	const { pathname, search } = useLocation();
	const currentUrl = `${pathname}${search}`;
	const prevUrlRef = useRef(currentUrl);

	useEffect(() => {
		if (prevUrlRef.current !== currentUrl) {
			prevUrlRef.current = currentUrl;
			onClose();
		}
	}, [currentUrl, onClose]);

	useEffect(() => {
		if (!isOpen) return;

		function handleKeyDown(e: KeyboardEvent) {
			if (e.key === "Escape") onClose();
		}

		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		window.addEventListener("keydown", handleKeyDown);

		return () => {
			document.body.style.overflow = previousOverflow;
			window.removeEventListener("keydown", handleKeyDown);
		};
	}, [isOpen, onClose]);

	if (!isOpen) return null;

	const categoryLinks = CATEGORIES_LIST.filter((c) => c.type !== "all");

	const shopLinks = [
		{
			label: "Home",
			to: AppRoutes.app.shop.index,
			icon: Home,
		},
		{
			label: "All Products",
			to: AppRoutes.app.categories.index,
			icon: LayoutGrid,
		},
		{
			label: "Build Your Basket",
			to: AppRoutes.app.basket.index,
			icon: ShoppingBasket,
		},
		{
			label: "Shopping Cart",
			to: AppRoutes.app.cart.index,
			icon: ShoppingCart,
		},
	];

	const accountLinks = [
		{
			label: "My Orders",
			to: AppRoutes.app.profile.page("orders"),
			icon: Package,
		},
		{
			label: "Wishlist",
			to: AppRoutes.app.profile.page("wishlist"),
			icon: Heart,
		},
		{
			label: "Saved Addresses",
			to: AppRoutes.app.profile.address.index,
			icon: MapPin,
		},
		{
			label: "Offers & Coupons",
			to: AppRoutes.app.profile.page("offer"),
			icon: Tag,
		},
	];

	const supportLinks = [
		{
			label: "About Us",
			to: AppRoutes.public.about,
			icon: Info,
		},
		{
			label: "Help & FAQ",
			to: AppRoutes.public.help,
			icon: CircleHelp,
		},
		{
			label: "Terms & Privacy",
			to: AppRoutes.public.terms,
			icon: FileText,
		},
	];

	return (
		<div className="z-50 fixed inset-0 flex animate-fade-in">
			{/* Backdrop */}
			<div
				aria-hidden="true"
				onClick={onClose}
				className="fixed inset-0 bg-black/50 backdrop-blur-xs"
			/>

			{/* Drawer Panel */}
			<aside
				id="header-nav-drawer"
				role="dialog"
				aria-modal="true"
				aria-label="Navigation menu"
				className="z-10 relative flex flex-col bg-white shadow-2xl border-gray-100 border-r w-76 max-w-[85vw] h-full"
			>
				{/* Drawer Header */}
				<div className="flex justify-between items-center px-5 border-gray-100 border-b h-18 shrink-0">
					<Link
						to={
							profile
								? AppRoutes.app.shop.index
								: AppRoutes.public.landing
						}
						onClick={onClose}
						className="flex items-center"
					>
						<img
							src="/images/plp-logo.webp"
							alt="greenO"
							className="w-auto h-8 object-contain mix-blend-multiply"
						/>
					</Link>

					<button
						type="button"
						onClick={onClose}
						aria-label="Close navigation menu"
						className="flex justify-center items-center hover:bg-primary/10 rounded-full w-9 h-9 text-[#124b19] transition-colors cursor-pointer"
					>
						<X className="w-5 h-5" />
					</button>
				</div>

				{/* Scrollable Body */}
				<div className="flex-1 space-y-5 px-4 py-4 overflow-y-auto">
					{/* Account Summary */}
					{profile ? (
						<Link
							to={AppRoutes.app.profile.index}
							onClick={onClose}
							className="flex items-center gap-3 bg-[#f1f6e7] hover:bg-[#e7f0d4] p-3.5 border border-[#dce8c4] rounded-2xl transition-colors"
						>
							<div className="flex justify-center items-center bg-white shadow-2xs rounded-full w-10 h-10 text-[#124b19] shrink-0">
								<User2 className="w-5 h-5" />
							</div>
							<div className="flex-1 min-w-0">
								<p className="font-bold text-[#103d18] text-sm truncate">
									{profile.details.fullName ||
										"Valued Customer"}
								</p>
								<p className="text-[#515669] text-xs truncate">
									{profile.details.mobileNumber ||
										"Manage Account"}
								</p>
							</div>
							<ChevronRight className="w-4 h-4 text-[#124b19] shrink-0" />
						</Link>
					) : (
						<Link
							to={AppRoutes.auth.login}
							onClick={onClose}
							className="flex justify-between items-center bg-linear-to-b from-[#70b800] to-[#205900] hover:brightness-95 px-4 py-3 rounded-2xl font-bold text-white text-sm transition-all"
						>
							<span className="flex items-center gap-2.5">
								<LogIn className="w-4.5 h-4.5" />
								<span>Log In / Sign Up</span>
							</span>
							<ChevronRight className="w-4 h-4" />
						</Link>
					)}

					{/* Shop Section */}
					<div className="space-y-1">
						<p className="px-2 pb-1 font-extrabold text-[#515669] text-[11px] uppercase tracking-wider">
							Shop
						</p>
						{shopLinks.map(({ label, to, icon: Icon }) => {
							const isActive = currentUrl === to;
							return (
								<Link
									key={to}
									to={to}
									onClick={onClose}
									className={`flex items-center gap-3 px-3 py-2.5 rounded-xl font-semibold text-sm transition-colors ${
										isActive
											? "bg-[#e5f6c6] text-[#103d18]"
											: "text-[#101510] hover:bg-primary/5"
									}`}
								>
									<Icon className="w-4.5 h-4.5 text-[#124b19] shrink-0" />
									<span>{label}</span>
								</Link>
							);
						})}
					</div>

					{/* Categories Quick Links */}
					<div className="space-y-2">
						<p className="px-2 font-extrabold text-[#515669] text-[11px] uppercase tracking-wider">
							Categories
						</p>
						<div className="gap-2 grid grid-cols-2 px-1">
							{categoryLinks.map((cat) => {
								const isActive = currentUrl === cat.to;
								return (
									<Link
										key={cat.type}
										to={cat.to}
										onClick={onClose}
										className={`px-3 py-2 rounded-xl flex justify-center items-center gap-1 font-bold text-xs text-center transition-colors shadow-[0_1px_3px_#0001] ${
											isActive
												? "bg-linear-to-b from-[#70b800] to-[#205900] text-white"
												: "bg-white text-[#101510] hover:bg-[#f1f6e7]"
										}`}
									>
										<DynamicIcon
											name={cat.icon}
											size={16}
											className="stroke-primary"
										/>
										{cat.label}
									</Link>
								);
							})}
						</div>
					</div>

					{/* Account Shortcuts */}
					{profile && (
						<div className="space-y-1">
							<p className="px-2 pb-1 font-extrabold text-[#515669] text-[11px] uppercase tracking-wider">
								Your Account
							</p>
							{accountLinks.map(({ label, to, icon: Icon }) => {
								const isActive = pathname === to;
								return (
									<Link
										key={to}
										to={to}
										onClick={onClose}
										className={`flex items-center gap-3 px-3 py-2.5 rounded-xl font-semibold text-sm transition-colors ${
											isActive
												? "bg-[#e5f6c6] text-[#103d18]"
												: "text-[#101510] hover:bg-primary/5"
										}`}
									>
										<Icon className="w-4.5 h-4.5 text-[#124b19] shrink-0" />
										<span>{label}</span>
									</Link>
								);
							})}
						</div>
					)}

					{/* Support & Info */}
					<div className="space-y-1 pt-2 border-gray-100 border-t">
						<p className="px-2 pb-1 font-extrabold text-[#515669] text-[11px] uppercase tracking-wider">
							Info & Support
						</p>
						{supportLinks.map(({ label, to, icon: Icon }) => {
							const isActive = pathname === to;
							return (
								<Link
									key={to}
									to={to}
									onClick={onClose}
									className={`flex items-center gap-3 px-3 py-2.5 rounded-xl font-semibold text-sm transition-colors ${
										isActive
											? "bg-[#e5f6c6] text-[#103d18]"
											: "text-[#101510] hover:bg-primary/5"
									}`}
								>
									<Icon className="w-4.5 h-4.5 text-[#124b19] shrink-0" />
									<span>{label}</span>
								</Link>
							);
						})}
					</div>
				</div>
			</aside>
		</div>
	);
}
