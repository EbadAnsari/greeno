import {
	Admin,
	Auth,
	callerURL,
	Client,
	Public,
	tabComponentPathMap,
} from "@pages";
import { AppRoute, Privacy } from "@routes";
import { Navigate, Outlet, Route, Routes } from "react-router-dom";
import { CheckoutPage } from "../client/Checkout.page";
import { LazyLoadingWrapper } from "../LazyLoading";
import { RoutedOrderConfirmationPage } from "../RoutedOrderConfirmationPage";

export interface AppRoutesProps {
	discountPercent: number;

	showToast: (msg: string) => void;
}

export function AppRoutes({
	discountPercent,

	showToast,
}: AppRoutesProps) {
	return (
		<Routes>
			<Route path="/" element={<Outlet />}>
				<Route index element={<Public.LandingPage />} />

				{/* Standalone Information & Legal Pages */}
				<Route path="about" element={<Public.AboutPage />} />
				<Route path="help" element={<Public.HelpFaqPage />} />
				<Route path="faq" element={<Public.HelpFaqPage />} />
				<Route path="terms" element={<Public.TermsPrivacyPage />} />
				<Route path="privacy" element={<Public.TermsPrivacyPage />} />

				<Route path="auth" element={<Privacy.PublicRoute />}>
					<Route path="login" element={<Auth.LoginPage />} />
					<Route path="otp" element={<Auth.OtpVerificationPage />} />
					<Route path="setup" element={<Auth.ProfileSetupPage />} />
				</Route>

				<Route path="app" element={<Privacy.PrivateRoute />}>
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
						element={<RoutedOrderConfirmationPage />}
					/>
					<Route
						path="profile"
						element={<Client.ProfilePage showToast={showToast} />}
					>
						<Route
							index
							element={
								<Navigate
									to={AppRoute.app.profile.tab("overview")}
									replace
								/>
							}
						/>
						{tabComponentPathMap.map(([tab, path]) => (
							<Route
								key={tab}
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

				{/* Admin Portal Protected Routes */}
				<Route path="admin" element={<Privacy.AdminRoute />}>
					<Route
						index
						element={
							<Navigate to={AppRoute.admin.dashboard} replace />
						}
					/>
					<Route path="dashboard" element={<Admin.DashboardPage />} />
					<Route path="products" element={<Admin.ProductsPage />} />
					<Route path="orders" element={<Admin.OrdersPage />} />
					<Route
						path="orders/:oid"
						element={<Admin.OrderDetailPage />}
					/>
					<Route path="users" element={<Admin.UsersPage />} />
					<Route path="profile" element={<Admin.ProfilePage />} />
				</Route>
			</Route>
		</Routes>
	);
}
