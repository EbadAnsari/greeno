import { Button } from "@components/ui/Button";
import { AddressModal, LocationModal, ModalType, useModal } from "@modal";
import { AppRoutes } from "@routes";
import { useProfile } from "@stores";
import { useAddress, useCart } from "@stores/client";
import { Bell, Menu, ShoppingCart } from "lucide-react";
import { useCallback, useState } from "react";
import { Link } from "react-router-dom";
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

export function Header() {
	const { profile } = useProfile();
	const { defaultAddress, setDefaultAddress } = useAddress();
	const cartQuantity = useCart((state) => state.getCartQuantity());
	const { modal } = useModal();
	const [isMenuOpen, setIsMenuOpen] = useState(false);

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
			<header className="top-0 z-30 fixed inset-x-0 bg-[#fcfcfc]/95 shadow-xs backdrop-blur-xl border-gray-100 border-b transition-all">
				{/* Signature Detail: Subtle Emerald Accent Line */}
				<div className="bottom-0 absolute inset-x-0 bg-linear-to-r from-transparent via-primary/50 to-transparent h-0.5 pointer-events-none" />

				<div className="flex justify-between items-center gap-2 sm:gap-4 mx-auto px-3 sm:px-6 md:px-8 lg:px-12 w-full max-w-7xl h-18 sm:h-20">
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
							<Menu className="w-6 h-6" strokeWidth={2} />
						</button>

						<Link
							to={
								profile
									? AppRoutes.app.home
									: AppRoutes.public.landing
							}
							aria-label="greenO Home"
							className="flex items-center shrink-0"
						>
							<img
								src="/images/plp-logo.webp"
								alt="greenO"
								className="w-auto max-w-25 sm:max-w-31.25 h-7 sm:h-9 object-contain hover:scale-[1.02] active:scale-95 transition-transform mix-blend-multiply"
							/>
						</Link>
					</div>

					{/* Center: Delivery Location Pill */}

					{/* Right: Notifications & Cart */}
					<div className="flex items-center gap-1 sm:gap-2 shrink-0">
						<Button
							variant="outline"
							onClick={handleOpenLocation}
							aria-label={`Delivery location: ${deliveryArea}`}
							prefix="map-pin"
							className="font-medium"
							prefixClassName="stroke-primary"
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
								<span className="-top-0.5 -right-0.5 absolute flex justify-center items-center bg-[#dc2626] px-1 border-[#fcfcfc] border-2 rounded-full min-w-4.5 h-4.5 font-black text-[10px] text-white leading-none">
									{cartQuantity > 99 ? "99+" : cartQuantity}
								</span>
							)}
						</Link>
					</div>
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
