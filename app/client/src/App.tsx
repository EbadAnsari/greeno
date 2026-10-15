import { Order, Product } from "@shared/types";
import { useState } from "react";
import { BrowserRouter, useNavigate } from "react-router-dom";
import MediaQuery from "./MediaQuery";
import { AiNutritionistModal } from "./components/AiNutritionistModal";
import { BoxDetailModal } from "./components/BoxDetailModal";
import { GenericModal } from "./components/GenericModal";
import { Layout } from "./components/Layout";
import { LocationModal } from "./components/LocationModal";
import { MyAccountModal } from "./components/account/MyAccountModal";
import AuthWrapper from "./components/auth/AuthWrapper";
import { AddressModal } from "./components/checkout/AddressModal";
import { OrderHistoryModal } from "./components/checkout/OrderHistoryModal";
import { AppRoutes } from "./routes/AppRoutes";
import { addressService, cartService, orderService } from "./services/firebase";
import { useProfile } from "./stores/useProfile.store";
import { DeliveryAddress } from "./types";

function AppContent() {
	const navigate = useNavigate();

	const { user, profile } = useProfile();

	const [currentArea, setCurrentArea] = useState("Main City");

	const [savedAddresses, setSavedAddresses] = useState<DeliveryAddress[]>([]);

	const [selectedAddress, setSelectedAddress] =
		useState<DeliveryAddress | null>(null);
	const [activePlacedOrder, setActivePlacedOrder] = useState<Order | null>(
		null,
	);
	const [isOrderHistoryOpen, setIsOrderHistoryOpen] = useState(false);

	// Shared Coupon State
	const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
	const [discountPercent, setDiscountPercent] = useState<number>(0);

	// Modals state
	const [isLocationOpen, setIsLocationOpen] = useState(false);
	const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
	const [isAiModalOpen, setIsAiModalOpen] = useState(false);
	const [aiInitialPrompt, setAiInitialPrompt] = useState("");
	const [isProfileOpen, setIsProfileOpen] = useState(false);
	const [selectedBoxForDetail, setSelectedBoxForDetail] =
		useState<Product | null>(null);

	const [genericModal, setGenericModal] = useState<{
		isOpen: boolean;
		title: string;
		content: string;
	}>({
		isOpen: false,
		title: "",
		content: "",
	});

	const [toastMessage, setToastMessage] = useState<string | null>(null);

	const showToast = (msg: string) => {
		setToastMessage(msg);
		// setTimeout(() => {
		// 	setToastMessage(null);
		// }, 3000);
	};

	return (
		<Layout
			onOpenPageModal={(title, content) =>
				setGenericModal({ isOpen: true, title, content })
			}
			onShare={() => {
				if (navigator.share) {
					navigator
						.share({
							title: "Upgrade Mandi Nagpur",
							text: "Fresh today, healthy tomorrow. AI-curated groceries delivered to your doorstep in Nagpur!",
							url: window.location.href,
						})
						.catch(() => {});
				} else {
					showToast("Link copied to clipboard!");
				}
			}}
			onOpenOrdersModal={() => setIsOrderHistoryOpen(true)}
			onOpenAppStoreModal={(platform) =>
				setGenericModal({
					isOpen: true,
					title:
						platform === "android"
							? "Google Play Store"
							: "Apple App Store",
					content: `Upgrade Mandi Mobile App is coming to Nagpur! Scan or tap below to join our early access list for exclusive ₹200 off vouchers on 1-tap fresh grocery checkout.\n\nPincode priority: Khamla, Dharampeth, Gokulpeth, Civil Lines.`,
				})
			}
			onOpenAiExpert={() => {
				setAiInitialPrompt("");
				setIsAiModalOpen(true);
			}}
		>
			{/* Toast Notification */}
			{toastMessage && (
				<div className="top-24 left-1/2 z-50 fixed flex items-center gap-2 bg-gray-900 shadow-2xl px-5 py-3 border border-white/20 rounded-full font-bold text-white text-xs sm:text-sm -translate-x-1/2 animate-bounce">
					<span className="text-green-400 text-lg material-symbols-outlined">
						check_circle
					</span>
					<span>{toastMessage}</span>
				</div>
			)}

			<AppRoutes
				onOpenAiExpert={(prompt) => {
					setAiInitialPrompt(prompt || "");
					setIsAiModalOpen(true);
				}}
				onOpenLocationModal={() => setIsLocationOpen(true)}
				onOpenAppStoreModal={(platform) => {
					setGenericModal({
						isOpen: true,
						title:
							platform === "android"
								? "Google Play Store"
								: "Apple App Store",
						content: `Upgrade Mandi Mobile App is coming to Nagpur! Scan or tap below to join our early access list for exclusive ₹200 off vouchers on 1-tap fresh grocery checkout.\n\nPincode priority: Khamla, Dharampeth, Gokulpeth, Civil Lines.`,
					});
				}}
				showToast={showToast}
				currentArea={currentArea}
				setCurrentArea={setCurrentArea}
				savedAddresses={savedAddresses}
				selectedAddress={selectedAddress}
				setSelectedAddress={setSelectedAddress}
				setSavedAddresses={setSavedAddresses}
				onPlaceOrderSuccess={async (order) => {
					try {
						if (user?.uid && !user.isAnonymous) {
							await orderService.createOrder(order, user.uid);
							await cartService.clearUserCart(user.uid);
						}
						// setOrders((prev) => [order, ...prev]);
						setActivePlacedOrder(order);
						showToast("✓ Order Placed Successfully!");
						window.scrollTo({ top: 0, behavior: "smooth" });
					} catch (err) {
						console.error(
							"❌ [Checkout Audit Error] Failed to place order:",
							err,
						);
						showToast(
							"Failed to complete order. Please try again.",
						);
					}
				}}
				appliedCoupon={appliedCoupon}
				discountPercent={discountPercent}
				onApplyCoupon={(code, pct) => {
					setAppliedCoupon(code);
					setDiscountPercent(pct);
				}}
				onRemoveCoupon={() => {
					setAppliedCoupon(null);
					setDiscountPercent(0);
				}}
				onOpenOrderHistory={() => setIsOrderHistoryOpen(true)}
			/>

			<AiNutritionistModal
				isOpen={isAiModalOpen}
				onClose={() => setIsAiModalOpen(false)}
				initialPrompt={aiInitialPrompt}
				userProfile={
					profile
						? {
								name: profile.fullName,
								healthGoal: profile.primaryHealthGoal,
								area: currentArea,
							}
						: undefined
				}
			/>

			<LocationModal
				isOpen={isLocationOpen}
				onClose={() => setIsLocationOpen(false)}
				currentArea={currentArea}
				onSelectArea={(area) => {
					setCurrentArea(area);
					showToast(`Delivering to ${area}, Nagpur`);
				}}
			/>

			<BoxDetailModal
				box={selectedBoxForDetail}
				onClose={() => setSelectedBoxForDetail(null)}
			/>

			<GenericModal
				isOpen={genericModal.isOpen}
				onClose={() =>
					setGenericModal({ isOpen: false, title: "", content: "" })
				}
				title={genericModal.title}
				content={genericModal.content}
			/>

			<MyAccountModal
				isOpen={isProfileOpen}
				onClose={() => setIsProfileOpen(false)}
				onOpenAuthModal={() => {
					setIsProfileOpen(false);
					navigate("/login");
				}}
				onOpenOrders={() => setIsOrderHistoryOpen(true)}
				savedAddresses={savedAddresses}
				onOpenAddressModal={() => {
					setIsAddressModalOpen(true);
				}}
				onDeleteAddress={(id) => {
					setSavedAddresses((prev) =>
						prev.filter((a) => a.id !== id),
					);
					if (selectedAddress?.id === id) {
						setSelectedAddress((prevAddrs) => {
							const remaining = savedAddresses.filter(
								(a) => a.id !== id,
							);
							return remaining.length > 0 ? remaining[0] : null;
						});
					}
					if (user?.uid && !user.isAnonymous) {
						addressService.deleteAddress(user.uid, id);
					}
					showToast("Address deleted");
				}}
				onNavigateToShop={() => {
					setIsProfileOpen(false);
					navigate("/shop");
				}}
				showToast={showToast}
			/>

			<AddressModal
				isOpen={isAddressModalOpen}
				onClose={() => setIsAddressModalOpen(false)}
				savedAddresses={savedAddresses}
				selectedAddressId={selectedAddress?.id || ""}
				onSelectAddress={(addr) => setSelectedAddress(addr)}
				onSaveAddress={(newAddr) => {
					setSavedAddresses((prev) => {
						const nextAddrs = [
							newAddr,
							...prev.filter((a) => a.id !== newAddr.id),
						];
						if (user?.uid && !user.isAnonymous) {
							addressService.saveAddress(user.uid, newAddr);
						}
						return nextAddrs;
					});
					setSelectedAddress(newAddr);
				}}
				onRequestArea={(areaName) => {
					showToast(`Request noted for ${areaName}! Expanding soon.`);
				}}
			/>

			<OrderHistoryModal
				isOpen={isOrderHistoryOpen}
				onClose={() => setIsOrderHistoryOpen(false)}
				activeOrder={activePlacedOrder}
				onOrderUpdate={(updatedOrder) => {
					// setOrders((prev) =>
					// 	prev.map((o) =>
					// 		o.id === updatedOrder.id ? updatedOrder : o,
					// 	),
					// );
					if (
						activePlacedOrder &&
						activePlacedOrder.oid === updatedOrder.oid
					) {
						setActivePlacedOrder(updatedOrder);
					}
				}}
				onContinueShopping={() => {
					setIsOrderHistoryOpen(false);
					setActivePlacedOrder(null);
					navigate("/shop");
				}}
			/>
		</Layout>
	);
}

export default function App() {
	return (
		<BrowserRouter>
			<MediaQuery />
			<AuthWrapper>
				<AppContent />
			</AuthWrapper>
		</BrowserRouter>
	);
}
