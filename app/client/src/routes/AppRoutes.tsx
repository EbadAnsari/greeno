import { Order } from "@shared/types";
import { Dispatch, SetStateAction } from "react";
import { Outlet, Route, Routes, useNavigate } from "react-router-dom";
import { Auth, Client } from "../pages";
import { LandingPage } from "../pages/LandingPage";
import { RoutedCheckoutPage } from "../pages/RoutedCheckoutPage";
import { RoutedOrderConfirmationPage } from "../pages/RoutedOrderConfirmationPage";
import { DeliveryAddress } from "../types";
import PrivateRoute from "./PrivateRoute";
import PublicRoute from "./PublicRoute";

export interface AppRoutesProps {
	currentArea: string;
	appliedCoupon: string | null;
	savedAddresses: DeliveryAddress[];
	discountPercent: number;
	selectedAddress: DeliveryAddress | null;

	onOpenAiExpert: (prompt?: string) => void;
	onOpenLocationModal: () => void;
	onOpenAppStoreModal: (platform: "android" | "ios") => void;
	showToast: (msg: string) => void;
	setCurrentArea: (area: string) => void;
	setSelectedAddress: (addr: DeliveryAddress) => void;
	setSavedAddresses: Dispatch<SetStateAction<DeliveryAddress[]>>;
	onPlaceOrderSuccess: (order: Order) => Promise<void>;
	onApplyCoupon: (code: string, pct: number) => void;
	onRemoveCoupon: () => void;
	onOpenOrderHistory: () => void;
}

export function AppRoutes({
	currentArea,
	appliedCoupon,
	savedAddresses,
	selectedAddress,
	discountPercent,

	onOpenAiExpert,
	onOpenLocationModal,
	onOpenAppStoreModal,
	showToast,
	setCurrentArea,
	setSelectedAddress,
	setSavedAddresses,
	onPlaceOrderSuccess,
	onApplyCoupon,
	onRemoveCoupon,
	onOpenOrderHistory,
}: AppRoutesProps) {
	const navigate = useNavigate();

	return (
		<Routes>
			<Route path="/" element={<Outlet />}>
				<Route
					index
					element={
						<LandingPage
							onOpenAiExpert={onOpenAiExpert}
							onOpenLocationModal={onOpenLocationModal}
							onOpenAppStoreModal={onOpenAppStoreModal}
							showToast={showToast}
							setCurrentArea={setCurrentArea}
						/>
					}
				/>
				<Route path="auth" element={<PublicRoute />}>
					<Route path="login" element={<Auth.LoginPage />} />
					<Route path="otp" element={<Auth.OtpVerificationPage />} />
					<Route path="setup" element={<Auth.ProfileSetupPage />} />
				</Route>

				<Route path="app" element={<PrivateRoute />}>
					<Route path="home" element={<Client.HomePage />} />

					<Route
						path="shop"
						element={<Client.ProductListingPage />}
					/>

					<Route
						path="boxes"
						element={<Client.ProductListingPage />}
					/>

					<Route
						path="product"
						element={<Client.ProductDescriptionPageLayout />}
					>
						<Route
							path=":pid"
							element={<Client.ProductDescriptionPage />}
						/>
					</Route>

					<Route
						path="cart"
						element={<Client.CartPage />}
					/>

					<Route
						path="checkout"
						element={
							<RoutedCheckoutPage
								savedAddresses={savedAddresses}
								selectedAddress={selectedAddress}
								onSelectAddress={(addr) =>
									setSelectedAddress(addr)
								}
								onSaveAddress={(newAddr) => {
									setSavedAddresses((prev) => {
										const nextAddrs = [
											newAddr,
											...prev.filter(
												(a) => a.id !== newAddr.id,
											),
										];
										return nextAddrs;
									});
									setSelectedAddress(newAddr);
								}}
								onRequestArea={(areaName) => {
									showToast(
										`Request noted for ${areaName}! Expanding soon.`,
									);
								}}
								onPlaceOrderSuccess={onPlaceOrderSuccess}
								currentArea={currentArea}
								appliedCoupon={appliedCoupon}
								discountPercent={discountPercent}
								onApplyCoupon={onApplyCoupon}
								onRemoveCoupon={onRemoveCoupon}
							/>
						}
					/>

					<Route
						path="order-confirmed/:orderId"
						element={
							<RoutedOrderConfirmationPage
								onOpenOrderHistory={onOpenOrderHistory}
							/>
						}
					/>
				</Route>
			</Route>
		</Routes>
	);
}
