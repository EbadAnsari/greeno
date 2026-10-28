import { Address, Order, Product } from "@shared/types";
import { useProfile } from "@stores";
import { useState } from "react";
import { BrowserRouter, useNavigate } from "react-router-dom";
import MediaQuery from "./MediaQuery";
import { AiNutritionistModal } from "./components/AiNutritionistModal";
import { BoxDetailModal } from "./components/BoxDetailModal";
import { GenericModal } from "./components/GenericModal";
import { LocationModal } from "./components/LocationModal";
import { MyAccountModal } from "./components/account/MyAccountModal";
import AuthWrapper from "./components/auth/AuthWrapper";
import { Layout } from "./components/layout/Layout";
import Modal from "./components/modal/Modal.ui";
import { OrderHistoryModal } from "./components/modal/OrderHistory.modal";
import { AppRoutes } from "./routes/AppRoutes";

function AppContent() {
	const navigate = useNavigate();

	const { profile } = useProfile();

	const [currentArea, setCurrentArea] = useState("Main City");

	const [savedAddresses] = useState<Address[]>([]);

	const [activePlacedOrder, setActivePlacedOrder] = useState<Order | null>(
		null,
	);
	const [isOrderHistoryOpen, setIsOrderHistoryOpen] = useState(true);

	// Shared Coupon State
	const [discountPercent] = useState<number>(0);

	// Modals state
	const [isLocationOpen, setIsLocationOpen] = useState(false);
	const [] = useState(false);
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
				discountPercent={discountPercent}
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
				showToast={showToast}
			/>

			<OrderHistoryModal
				isOpen={isOrderHistoryOpen}
				onClose={() => setIsOrderHistoryOpen(false)}
				// TODO
				currentOrder={activePlacedOrder ?? ({} as Order)}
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
				<Modal />
				<AppContent />
			</AuthWrapper>
		</BrowserRouter>
	);
}
