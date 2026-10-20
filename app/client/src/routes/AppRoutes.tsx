import { Address, Order } from "@shared/types";
import { Dispatch, SetStateAction } from "react";
import { Outlet, Route, Routes, useNavigate } from "react-router-dom";
import { Overview } from "../components/profile";
import {
	Auth,
	callerURL,
	Client,
	tabComponentPathMap,
} from "../pages/index.page";
import { LandingPage } from "../pages/LandingPage";
import { LazyLoadingWrapper } from "../pages/LazyLoading";
import { RoutedCheckoutPage } from "../pages/RoutedCheckoutPage";
import { RoutedOrderConfirmationPage } from "../pages/RoutedOrderConfirmationPage";
import PrivateRoute from "./PrivateRoute";
import PublicRoute from "./PublicRoute";

export interface AppRoutesProps {
	currentArea: string;
	appliedCoupon: string | null;
	savedAddresses: Address[];
	discountPercent: number;
	selectedAddress: Address | null;

	onOpenAiExpert: (prompt?: string) => void;
	onOpenLocationModal: () => void;
	onOpenAppStoreModal: (platform: "android" | "ios") => void;
	showToast: (msg: string) => void;
	setCurrentArea: (area: string) => void;
	setSelectedAddress: (addr: Address) => void;
	setSavedAddresses: Dispatch<SetStateAction<Address[]>>;
	onPlaceOrderSuccess: (order: Order) => Promise<void>;
	onApplyCoupon: (code: string, pct: number) => void;
	onRemoveCoupon: () => void;
	onOpenOrderHistory: () => void;
	onOpenAddressModal?: () => void;
	onDeleteAddress?: (id: string) => void;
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
	onOpenAddressModal,
	onDeleteAddress,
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

					<Route path="cart" element={<Client.CartPage />} />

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
												(a) => a.aid !== newAddr.aid,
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

					<Route
						path="profile"
						element={
							<Client.ProfilePage
								onOpenAddressModal={onOpenAddressModal}
								onDeleteAddress={onDeleteAddress}
								onOpenOrderHistory={onOpenOrderHistory}
								showToast={showToast}
							/>
						}
					>
						<Route index element={<Overview />} />
						{tabComponentPathMap.map(([tab, path]) => (
							<Route
								path={tab}
								element={
									<LazyLoadingWrapper
										{...{ path }}
										callerUrl={callerURL}
									/>
								}
							/>
						))}
					</Route>
				</Route>
			</Route>
		</Routes>
	);
}
