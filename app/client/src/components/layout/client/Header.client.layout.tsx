import { CATEGORIES_LIST } from "@components/home/CategoryBanner";
import { SearchBar } from "@components/home/SearchBar";
import { DynamicIcon } from "@components/icons/DynamicIcon";
import { Button } from "@components/ui/Button";
import { AddressModal, LocationModal, ModalType, useModal } from "@modal";
import { AppRoutes } from "@routes";
import { ProductsType } from "@shared/types";
import { useProfile } from "@stores";
import { useAddress, useCart } from "@stores/client";
import { Bell, Menu, ShoppingCart } from "lucide-react";
import { useCallback, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { HeaderMenuDrawer } from "./HeaderMenuDrawer";

function LocationModalBackdrop() {
	const { event } = useModal();

	return (
		<div
			className="z-40 fixed inset-0 flex justify-center items-center bg-black/60 backdrop-blur-xs p-4 w-screen h-screen animate-fade-in"
			onClick={(e) => {
				if (e.target === e.currentTarget) event.onClose();
			}}
		>
			<LocationModal />
		</div>
	);
}

export function ClientHeader() {
	const { category: activeCategory } = useParams<{
		category: ProductsType.Category["type"];
	}>();
	const { pathname } = useLocation();

	const isCategoriesRoute = pathname.startsWith(
		AppRoutes.app.categories.index,
	);

	const { profile } = useProfile();
	const { defaultAddress, setDefaultAddress } = useAddress();
	const cartQuantity = useCart((state) => state.getCartQuantity());
	const { modal } = useModal();
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	const [query, setQuery] = useState("");
	const navigate = useNavigate();

	const deliveryArea =
		defaultAddress?.location?.streetArea ||
		defaultAddress?.location?.city ||
		"Nagpur";

	const closeMenu = useCallback(() => {
		setIsMenuOpen(false);
	}, []);

	function handleOpenLocation() {
		if (profile) {
			modal({
				type: ModalType.Modal,
				name: (
					<AddressModal
						onSelectAddress={(address) => {
							if (defaultAddress?.aid !== address.aid) {
								void setDefaultAddress(address);
							}
						}}
					/>
				),
			});
			return;
		}

		modal({
			type: ModalType.Modal,
			name: <LocationModalBackdrop />,
		});
	}

	return (
		<>
			<header className="top-0 z-30 sticky inset-x-0 bg-white px-3 py-2 border-[#E2E9DA] border-b transition-all">
				<div className="space-y-2 mx-auto max-w-7xl">
					<div className="flex justify-between items-center gap-2 sm:gap-4 mx-auto py-px w-full">
						{/* Left: Menu Trigger & Brand Logo */}
						<div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
							<button
								type="button"
								onClick={() => setIsMenuOpen(true)}
								aria-label="Open navigation menu"
								aria-expanded={isMenuOpen}
								aria-controls="header-nav-drawer"
								className="flex justify-center items-center bg-transparent hover:bg-primary/10 rounded-full w-9 sm:w-10 h-9 sm:h-10 text-[#124b19] active:scale-95 transition-all cursor-pointer"
							>
								<Menu className="w-5 h-5" aria-hidden="true" />
							</button>
							<Link
								to={
									profile
										? AppRoutes.app.shop.index
										: AppRoutes.public.landing
								}
								aria-label="greenO Home"
								className="flex items-center shrink-0"
							>
								<img
									src="/greeno-logo.png"
									alt="greenO"
									className="w-auto h-7.75 object-contain select-none"
								/>
							</Link>
						</div>
						{/* Right: Notifications & Cart */}
						<div className="flex items-center gap-1 sm:gap-2 shrink-0">
							<Button
								variant="secondary"
								onClick={handleOpenLocation}
								aria-label={`Delivery location: ${deliveryArea}`}
								prefix="map-pin"
								className="gap-1 p-2 pl-3 w-min font-medium"
								prefixClassName="stroke-primary"
								suffix="chevron-down"
							>
								{deliveryArea}
							</Button>
							<Link
								to={
									profile
										? AppRoutes.app.profile.page(
												"notifications",
											)
										: AppRoutes.auth.login
								}
								aria-label="Notifications"
								className="relative flex justify-center items-center bg-transparent hover:bg-primary/10 rounded-full w-9 sm:w-10 h-9 sm:h-10 text-[#124b19] active:scale-95 transition-all cursor-pointer"
							>
								<Bell
									className="w-5.5 sm:w-6 h-5.5 sm:h-6"
									strokeWidth={1.9}
								/>
								{profile && (
									<span
										aria-hidden="true"
										className="top-1.5 right-1.5 absolute bg-[#e00] border border-white rounded-full w-2 h-2"
									/>
								)}
							</Link>
							<Link
								to={AppRoutes.app.cart.index}
								aria-label="Cart"
								className="relative flex justify-center items-center bg-transparent hover:bg-primary/10 rounded-full w-9 sm:w-10 h-9 sm:h-10 text-[#124b19] active:scale-95 transition-all cursor-pointer"
							>
								<ShoppingCart
									className="w-5.5 sm:w-6 h-5.5 sm:h-6"
									strokeWidth={1.9}
								/>
								{cartQuantity > 0 && (
									<span className="-top-0.5 -right-0.5 absolute flex justify-center items-center bg-[#dc2626] px-1 rounded-full min-w-4.5 h-4.5 font-black text-[10px] text-white leading-none">
										{cartQuantity > 99
											? "99+"
											: cartQuantity}
									</span>
								)}
							</Link>
						</div>
					</div>
					<SearchBar
						query={query}
						placeholder="Search fruits, veggies & more"
						onQueryChange={setQuery}
						className="mx-auto max-w-7xl"
						onSubmit={() => {
							navigate(
								AppRoutes.app.shop.search(
									encodeURIComponent(query.trim()),
								),
							);
						}}
					/>
					{isCategoriesRoute && activeCategory && (
						<nav
							aria-label="Product Categories"
							className="flex items-center gap-1 min-[390px]:gap-1.5 sm:gap-2 md:gap-2.5 lg:gap-3 bg-white pt-0.5 sm:pt-1 pb-2 overflow-x-auto no-scrollbar"
						>
							{CATEGORIES_LIST.map((cat) => {
								const isActive = activeCategory === cat.type;
								return (
									<Link
										key={cat.type}
										to={AppRoutes.app.categories.category(
											cat.type,
										)}
										type="button"
										aria-pressed={isActive}
										className={`h-7.25 sm:h-8.5 md:h-9 lg:h-10 px-2 min-[405px]:px-2.5 sm:px-3.5 md:px-4 lg:px-5 rounded-full text-[10.5px] min-[405px]:text-[11.5px] sm:text-xs md:text-[13px] lg:text-sm inline-flex items-center gap-1 sm:gap-1.5 md:gap-2 shrink-0 whitespace-nowrap transition-all active:scale-95 cursor-pointer ${
											isActive
												? "bg-linear-to-r from-[#589C23] to-[#2F7514] text-white font-semibold shadow-[0_2px_6px_rgba(47,117,20,0.22)]"
												: "bg-[#FAFDF8] hover:bg-[#EFF7E4] border border-[#E2EBD8] text-[#1D2D0E] font-medium"
										}`}
									>
										<DynamicIcon
											name={cat.icon}
											className={`w-3.5 h-3.5 sm:w-4 sm:h-4 lg:w-4.5 lg:h-4.5 shrink-0 ${isActive ? "text-white" : "text-[#3F7E1C]"}`}
										/>
										<span>{cat.label}</span>
									</Link>
								);
							})}
						</nav>
					)}
				</div>
			</header>

			<HeaderMenuDrawer
				isOpen={isMenuOpen}
				onClose={closeMenu}
				profile={profile}
			/>
		</>
	);
}
