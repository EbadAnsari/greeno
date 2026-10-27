import { Outlet, Route, Routes } from "react-router-dom";
import { Overview } from "../components/profile";
import { AboutPage } from "../pages/client/About.page";
import { CheckoutPage } from "../pages/client/Checkout.page";
import { HelpFaqPage } from "../pages/HelpFaq.page";
import {
	Auth,
	callerURL,
	Client,
	tabComponentPathMap,
} from "../pages/index.page";
import { LandingPage } from "../pages/LandingPage";
import { LazyLoadingWrapper } from "../pages/LazyLoading";
import { RoutedOrderConfirmationPage } from "../pages/RoutedOrderConfirmationPage";
import { TermsPrivacyPage } from "../pages/TermsPrivacy.page";
import PrivateRoute from "./PrivateRoute";
import PublicRoute from "./PublicRoute";

export interface AppRoutesProps {
	discountPercent: number;

	onOpenAiExpert: (prompt?: string) => void;
	onOpenAppStoreModal: (platform: "android" | "ios") => void;
	showToast: (msg: string) => void;
	onOpenOrderHistory: () => void;
	onOpenAddressModal?: () => void;
	onDeleteAddress?: (id: string) => void;
}

export function AppRoutes({
	discountPercent,

	onOpenAiExpert,
	onOpenAppStoreModal,
	showToast,
	onOpenOrderHistory,
	onOpenAddressModal,
	onDeleteAddress,
}: AppRoutesProps) {
	return (
		<Routes>
			<Route path="/" element={<Outlet />}>
				<Route
					index
					element={
						<LandingPage
							onOpenAiExpert={onOpenAiExpert}
							onOpenAppStoreModal={onOpenAppStoreModal}
						/>
					}
				/>

				{/* Standalone Information & Legal Pages */}
				<Route path="about" element={<AboutPage />} />
				<Route path="help" element={<HelpFaqPage />} />
				<Route path="faq" element={<HelpFaqPage />} />
				<Route path="terms" element={<TermsPrivacyPage />} />
				<Route path="privacy" element={<TermsPrivacyPage />} />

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
							<CheckoutPage discountPercent={discountPercent} />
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
