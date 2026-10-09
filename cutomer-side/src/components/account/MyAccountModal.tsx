import { useWishlist } from "@/src/stores";
import { Profile } from "@shared/types";
import React, { useState } from "react";
import { useProfile } from "../../stores/useProfile.store";
import { DeliveryAddress, Order } from "../../types";
import { AboutView } from "./AboutView";
import { COUPON_LIST, CouponsView } from "./CouponsView";
import { EditProfileView } from "./EditProfileView";
import { HelpSupportView } from "./HelpSupportView";
import { LogoutModal } from "./LogoutModal";
import { NotificationsView } from "./NotificationsView";
import { SavedAddressesView } from "./SavedAddressesView";
import { TermsPrivacyView } from "./TermsPrivacyView";
import { WishlistView } from "./WishlistView";

export type AccountSubView =
	| "menu"
	| "edit-profile"
	| "my-orders"
	| "wishlist"
	| "addresses"
	| "coupons"
	| "notifications"
	| "help"
	| "about"
	| "terms-privacy";

export interface MyAccountModalProps {
	isOpen: boolean;
	onClose: () => void;

	profile?: Profile;
	onOpenOrders?: () => void;
	orders?: Order[];

	savedAddresses?: DeliveryAddress[];
	onOpenAddressModal?: () => void;
	onDeleteAddress?: (id: string) => void;
	onNavigateToShop?: () => void;
	showToast?: (msg: string) => void;
	onLogout?: () => void;
	onOpenAuthModal?: () => void;
}

export const MyAccountModal: React.FC<MyAccountModalProps> = ({
	isOpen,
	onClose,

	onOpenOrders,
	orders = [],
	savedAddresses = [],
	onOpenAddressModal,
	onDeleteAddress,
	onNavigateToShop,

	showToast,
	onLogout,
	onOpenAuthModal,
}) => {
	const { profile } = useProfile();
	const { getWishlistCount } = useWishlist();

	const [activeSubView, setActiveSubView] = useState<AccountSubView>("menu");
	const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

	if (!isOpen) return null;

	const initials =
		profile?.fullName && profile.fullName.trim()
			? profile.fullName.trim().split(" ").length > 1
				? profile.fullName
						.trim()
						.split(" ")
						.map((n) => n[0])
						.join("")
						.toUpperCase()
						.slice(0, 2)
				: profile.fullName.trim().slice(0, 2).toUpperCase()
			: profile?.email
				? profile.email.slice(0, 2).toUpperCase()
				: "UM";

	const activeOrdersCount = orders.filter(
		(o) =>
			o.status === "PLACED" ||
			o.status === "PREPARING" ||
			o.status === "OUT_FOR_DELIVERY",
	).length;

	const handleConfirmLogout = () => {
		if (onLogout) onLogout();
		if (showToast)
			showToast("✓ Logged out successfully. Welcome back anytime!");
		onClose();
	};

	return (
		<div className="z-50 fixed inset-0 flex justify-center items-center bg-black/60 backdrop-blur-xs p-2 sm:p-4 py-3 sm:py-6 animate-fade-in">
			<div className="relative flex flex-col bg-white shadow-2xl border border-gray-100 rounded-2xl sm:rounded-[2.5rem] w-full max-w-lg max-h-[94vh] sm:max-h-[92vh] overflow-hidden animate-scale-up">
				{/* Top Sticky Header */}
				<div className="z-10 flex justify-between items-center bg-white p-4 sm:p-5 pb-3.5 sm:pb-4 border-gray-100 border-b">
					<div className="flex items-center gap-2">
						<span className="bg-[#2e7d32] rounded-full w-2.5 h-2.5" />
						<h1 className="font-heading font-extrabold text-gray-900 text-xs sm:text-sm uppercase tracking-wider">
							MY ACCOUNT
						</h1>
					</div>

					<button
						onClick={() => {
							setActiveSubView("menu");
							onClose();
						}}
						className="flex justify-center items-center bg-gray-100 hover:bg-gray-200 rounded-full w-8 sm:w-9 h-8 sm:h-9 text-gray-500 transition-colors"
					>
						<span className="text-[18px] sm:text-[20px] material-symbols-outlined">
							close
						</span>
					</button>
				</div>

				{/* Scrollable Container Body */}
				<div className="flex-1 space-y-4 sm:space-y-5 p-4 sm:p-6 min-h-0 overflow-y-auto">
					{activeSubView === "menu" ? (
						/* MAIN MENU DASHBOARD */
						<div className="space-y-5 animate-fade-in">
							{/* Profile Header Card */}
							<div className="relative space-y-4 bg-linear-to-br from-[#1b3d1d] via-[#2e7d32] to-[#1e5221] shadow-md p-5 rounded-3xl overflow-hidden text-white">
								<div className="flex justify-between items-center">
									<div className="flex items-center gap-3.5">
										{/* Avatar Initials */}
										<div className="flex justify-center items-center bg-white/20 shadow-inner backdrop-blur-md border border-white/30 rounded-2xl w-13 h-13 font-black text-white text-xl">
											{initials}
										</div>

										<div>
											<h2 className="flex items-center gap-1.5 font-heading font-extrabold text-lg sm:text-xl leading-tight">
												<span>
													Hello,{" "}
													{profile?.fullName ||
														(profile?.email
															? profile.email.split(
																	"@",
																)[0]
															: "Customer")}{" "}
													👋
												</span>
											</h2>
											<p className="font-medium text-emerald-200/90 text-xs">
												{profile?.mobileNumber
													? `+91 ${profile.mobileNumber}`
													: profile?.email
														? profile.email
														: "Nagpur Resident"}
											</p>
										</div>
									</div>
								</div>

								<div className="flex justify-between items-center pt-2 border-white/20 border-t text-xs">
									<div className="flex items-center gap-1.5 bg-white/10 px-3 py-1 border border-white/20 rounded-full">
										<span className="text-amber-300 text-sm material-symbols-outlined">
											star
										</span>
										<span className="font-extrabold text-[11px] text-white">
											Upgrade Mandi Member
										</span>
									</div>

									{onOpenAuthModal ? (
										<button
											onClick={() => {
												onClose();
												onOpenAuthModal();
											}}
											className="flex items-center gap-1 bg-amber-400 hover:bg-amber-300 shadow-md px-3.5 py-1.5 rounded-full font-black text-slate-950 text-xs transition-colors cursor-pointer"
										>
											<span className="text-sm material-symbols-outlined">
												lock
											</span>
											<span>Sign In / Register</span>
										</button>
									) : (
										<button
											onClick={() =>
												setActiveSubView("edit-profile")
											}
											className="flex items-center gap-1 bg-white hover:bg-emerald-50 shadow-xs px-3.5 py-1.5 rounded-full font-extrabold text-[#2e7d32] text-xs transition-colors"
										>
											<span className="text-sm material-symbols-outlined">
												edit
											</span>
											<span>Edit Profile</span>
										</button>
									)}
								</div>
							</div>

							{/* Health Goal Notice */}
							<div className="flex justify-between items-center bg-emerald-50/70 p-3.5 border border-emerald-100 rounded-2xl text-xs">
								<div className="flex items-center gap-2">
									<span className="text-[#2e7d32] text-lg material-symbols-outlined">
										vital_signs
									</span>
									<div>
										<span className="block font-extrabold text-[10px] text-gray-400 uppercase tracking-widest">
											HEALTH GOAL
										</span>
										<span className="font-extrabold text-gray-900 text-xs">
											{profile?.primaryHealthGoal ||
												"Not set yet (Tap Change to set)"}
										</span>
									</div>
								</div>

								<button
									onClick={() =>
										setActiveSubView("edit-profile")
									}
									className="font-extrabold text-[#2e7d32] text-[11px] hover:underline"
								>
									Change
								</button>
							</div>

							{/* Account Navigation List */}
							<div className="space-y-2">
								<h3 className="px-1 font-extrabold text-[11px] text-gray-400 uppercase tracking-widest">
									ACCOUNT MANAGEMENT
								</h3>

								<div className="bg-white shadow-xs border border-gray-100 rounded-2xl divide-y divide-gray-100 overflow-hidden">
									{/* MY ORDERS */}
									<button
										onClick={() => {
											if (onOpenOrders) {
												onClose();
												onOpenOrders();
											} else {
												setActiveSubView("my-orders");
											}
										}}
										className="group flex justify-between items-center hover:bg-gray-50 p-4 w-full text-left transition-colors"
									>
										<div className="flex items-center gap-3">
											<div className="flex justify-center items-center bg-emerald-50 rounded-xl w-9 h-9 font-bold text-[#2e7d32]">
												<span className="text-lg material-symbols-outlined">
													package_2
												</span>
											</div>
											<div>
												<div className="font-black text-gray-900 group-hover:text-[#2e7d32] text-xs transition-colors">
													My Harvest Orders
												</div>
												<div className="font-medium text-[10px] text-gray-400">
													Track active deliveries and
													view past receipts
												</div>
											</div>
										</div>

										<div className="flex items-center gap-2">
											{activeOrdersCount > 0 && (
												<span className="bg-emerald-600 px-2 py-0.5 rounded-full font-extrabold text-[10px] text-white">
													{activeOrdersCount} Active
												</span>
											)}
											<span className="text-gray-400 text-sm transition-transform group-hover:translate-x-0.5 material-symbols-outlined">
												chevron_right
											</span>
										</div>
									</button>

									{/* WISHLIST */}
									<button
										onClick={() =>
											setActiveSubView("wishlist")
										}
										className="group flex justify-between items-center hover:bg-gray-50 p-4 w-full text-left transition-colors"
									>
										<div className="flex items-center gap-3">
											<div className="flex justify-center items-center bg-red-50 rounded-xl w-9 h-9 font-bold text-red-500">
												<span className="text-lg material-symbols-outlined">
													favorite
												</span>
											</div>
											<div>
												<div className="font-black text-gray-900 group-hover:text-[#2e7d32] text-xs transition-colors">
													Saved Fresh Favorites
												</div>
												<div className="font-medium text-[10px] text-gray-400">
													{getWishlistCount()} produce
													item(s) in wishlist
												</div>
											</div>
										</div>

										<span className="text-gray-400 text-sm transition-transform group-hover:translate-x-0.5 material-symbols-outlined">
											chevron_right
										</span>
									</button>

									{/* SAVED ADDRESSES */}
									<button
										onClick={() =>
											setActiveSubView("addresses")
										}
										className="group flex justify-between items-center hover:bg-gray-50 p-4 w-full text-left transition-colors"
									>
										<div className="flex items-center gap-3">
											<div className="flex justify-center items-center bg-amber-50 rounded-xl w-9 h-9 font-bold text-amber-700">
												<span className="text-lg material-symbols-outlined">
													location_on
												</span>
											</div>
											<div>
												<div className="font-black text-gray-900 group-hover:text-[#2e7d32] text-xs transition-colors">
													Saved Delivery Addresses
												</div>
												<div className="font-medium text-[10px] text-gray-400">
													{savedAddresses.length}{" "}
													saved address location(s)
												</div>
											</div>
										</div>

										<span className="text-gray-400 text-sm transition-transform group-hover:translate-x-0.5 material-symbols-outlined">
											chevron_right
										</span>
									</button>

									{/* OFFERS & VOUCHERS */}
									<button
										onClick={() =>
											setActiveSubView("coupons")
										}
										className="group flex justify-between items-center hover:bg-gray-50 p-4 w-full text-left transition-colors"
									>
										<div className="flex items-center gap-3">
											<div className="flex justify-center items-center bg-blue-50 rounded-xl w-9 h-9 font-bold text-blue-600">
												<span className="text-lg material-symbols-outlined">
													confirmation_number
												</span>
											</div>
											<div>
												<div className="font-black text-gray-900 group-hover:text-[#2e7d32] text-xs transition-colors">
													Fresh Offers & Vouchers
												</div>
												<div className="font-medium text-[10px] text-gray-400">
													{COUPON_LIST.length} active
													coupons available
												</div>
											</div>
										</div>

										<span className="text-gray-400 text-sm transition-transform group-hover:translate-x-0.5 material-symbols-outlined">
											chevron_right
										</span>
									</button>
								</div>
							</div>

							{/* Preferences & Support */}
							<div className="space-y-2">
								<h3 className="px-1 font-extrabold text-[11px] text-gray-400 uppercase tracking-widest">
									PREFERENCES & SUPPORT
								</h3>

								<div className="bg-white shadow-xs border border-gray-100 rounded-2xl divide-y divide-gray-100 overflow-hidden">
									<button
										onClick={() =>
											setActiveSubView("notifications")
										}
										className="flex justify-between items-center hover:bg-gray-50 p-3.5 w-full font-extrabold text-gray-800 text-xs text-left transition-colors"
									>
										<div className="flex items-center gap-2.5">
											<span className="text-gray-500 text-lg material-symbols-outlined">
												notifications
											</span>
											<span>Notifications & Alerts</span>
										</div>
										<span className="text-gray-400 text-sm material-symbols-outlined">
											chevron_right
										</span>
									</button>

									<button
										onClick={() => setActiveSubView("help")}
										className="flex justify-between items-center hover:bg-gray-50 p-3.5 w-full font-extrabold text-gray-800 text-xs text-left transition-colors"
									>
										<div className="flex items-center gap-2.5">
											<span className="text-gray-500 text-lg material-symbols-outlined">
												help_center
											</span>
											<span>Help & Support</span>
										</div>
										<span className="text-gray-400 text-sm material-symbols-outlined">
											chevron_right
										</span>
									</button>

									<button
										onClick={() =>
											setActiveSubView("about")
										}
										className="flex justify-between items-center hover:bg-gray-50 p-3.5 w-full font-extrabold text-gray-800 text-xs text-left transition-colors"
									>
										<div className="flex items-center gap-2.5">
											<span className="text-gray-500 text-lg material-symbols-outlined">
												info
											</span>
											<span>About Upgrade Mandi</span>
										</div>
										<span className="text-gray-400 text-sm material-symbols-outlined">
											chevron_right
										</span>
									</button>

									<button
										onClick={() =>
											setActiveSubView("terms-privacy")
										}
										className="flex justify-between items-center hover:bg-gray-50 p-3.5 w-full font-extrabold text-gray-800 text-xs text-left transition-colors"
									>
										<div className="flex items-center gap-2.5">
											<span className="text-gray-500 text-lg material-symbols-outlined">
												shield
											</span>
											<span>Terms & Privacy Policy</span>
										</div>
										<span className="text-gray-400 text-sm material-symbols-outlined">
											chevron_right
										</span>
									</button>
								</div>
							</div>

							{/* Logout Button */}
							<div className="pt-2">
								<button
									onClick={() => setIsLogoutModalOpen(true)}
									className="flex justify-center items-center gap-2 bg-rose-50 hover:bg-rose-100 py-3.5 border border-rose-100 rounded-2xl w-full font-extrabold text-rose-700 text-xs transition-colors"
								>
									<span className="text-lg material-symbols-outlined">
										logout
									</span>
									<span>Log Out of Account</span>
								</button>
							</div>
						</div>
					) : activeSubView === "edit-profile" ? (
						<EditProfileView
							onBack={() => setActiveSubView("menu")}
						/>
					) : activeSubView === "wishlist" ? (
						<WishlistView
							onBack={() => setActiveSubView("menu")}
							onNavigateToShop={() => {
								onNavigateToShop?.();
							}}
						/>
					) : activeSubView === "addresses" ? (
						<SavedAddressesView
							savedAddresses={savedAddresses}
							onOpenAddressModal={() => {
								onOpenAddressModal?.();
							}}
							onDeleteAddress={onDeleteAddress}
							onBack={() => setActiveSubView("menu")}
						/>
					) : activeSubView === "coupons" ? (
						<CouponsView onBack={() => setActiveSubView("menu")} />
					) : activeSubView === "notifications" ? (
						<NotificationsView
							onBack={() => setActiveSubView("menu")}
						/>
					) : activeSubView === "help" ? (
						<HelpSupportView
							onBack={() => setActiveSubView("menu")}
						/>
					) : activeSubView === "about" ? (
						<AboutView onBack={() => setActiveSubView("menu")} />
					) : (
						<TermsPrivacyView
							onBack={() => setActiveSubView("menu")}
						/>
					)}
				</div>
			</div>

			{/* Logout Confirmation Modal */}
			<LogoutModal
				isOpen={isLogoutModalOpen}
				onClose={() => setIsLogoutModalOpen(false)}
				onConfirmLogout={handleConfirmLogout}
			/>
		</div>
	);
};
