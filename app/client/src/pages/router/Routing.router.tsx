import { Admin, Auth, Client, Delivery, Public } from "@pages";
import { AppRoutes, Router } from "@routes";
import { Navigate, Outlet, Route, Routes } from "react-router-dom";
import { RoutedOrderConfirmationPage } from "../RoutedOrderConfirmationPage";

export function Routing() {
	return (
		<Routes>
			<Route path="/" element={<Outlet />}>
				<Route element={<Router.Public />}>
					<Route index element={<Public.LandingPage />} />
					{/* Standalone Information & Legal Pages */}
					<Route path="about" element={<Public.AboutPage />} />
					<Route path="help" element={<Public.HelpFaqPage />} />
					<Route path="faq" element={<Public.HelpFaqPage />} />
					<Route path="terms" element={<Public.TermsPrivacyPage />} />
					<Route
						path="privacy"
						element={<Public.TermsPrivacyPage />}
					/>
				</Route>

				<Route path="auth" element={<Router.Auth />}>
					<Route path="login" element={<Auth.LoginPage />} />
					<Route path="otp" element={<Auth.OtpVerificationPage />} />
					<Route path="setup" element={<Auth.ProfileSetupPage />} />
				</Route>

				<Route path="app" element={<Router.Client />}>
					<Route path="shop" element={<Client.HomePage />} />
					<Route path="categories" element={<Outlet />}>
						<Route
							index
							element={
								<Navigate
									to={AppRoutes.app.categories.category(
										"all",
									)}
									replace
								/>
							}
						/>
						<Route
							path=":category"
							element={<Client.ProductListingPage />}
						/>
					</Route>
					<Route
						path="product"
						element={<Client.ProductDescriptionPageLayout />}
					>
						<Route
							path=":pid"
							element={<Client.ProductDescriptionPage />}
						/>
					</Route>
					<Route path="basket" element={<Outlet />}>
						<Route index element={<Client.BasketBuilderPage />} />
					</Route>
					<Route path="cart" element={<Client.CartPage />} />
					<Route path="checkout" element={<Client.CheckoutPage />} />
					<Route
						path="order-confirmed/:orderId"
						element={<RoutedOrderConfirmationPage />}
					/>
					<Route
						path="profile"
						element={<Client.ProfilePage.Index />}
					>
						<Route
							path="edit"
							element={<Client.ProfilePage.Edit />}
						/>
						<Route
							path="orders"
							element={<Client.ProfilePage.Orders />}
						/>
						<Route path="address" element={<Outlet />}>
							<Route
								index
								element={<Client.ProfilePage.Address />}
							/>
							<Route
								path="edit"
								element={<Client.ProfilePage.EditAddress />}
							/>
							<Route
								path="edit/:aid"
								element={<Client.ProfilePage.EditAddress />}
							/>
						</Route>
						<Route
							path="wishlist"
							element={<Client.ProfilePage.Wishlist />}
						/>
						<Route
							path="offer"
							element={<Client.ProfilePage.Offer />}
						/>
						<Route
							path="notifications"
							element={<Client.ProfilePage.Notifications />}
						/>
					</Route>
				</Route>

				{/* Admin Portal Protected Routes */}
				<Route path="admin" element={<Router.Admin />}>
					<Route
						index
						element={
							<Navigate to={AppRoutes.admin.dashboard} replace />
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
					<Route
						path="delivery-assignment"
						element={<Admin.AssignmentLayout />}
					>
						<Route index element={<Admin.AssignmentPage />} />
						<Route
							path=":aid"
							element={<Admin.AssignmentDetailPage />}
						/>
					</Route>
					<Route path="vehicle" element={<Admin.VehiclePage />} />
				</Route>

				{/* Delivery Partner Portal Routes */}
				<Route path="delivery" element={<Router.Delivery />}>
					<Route
						index
						element={
							<Navigate
								to={AppRoutes.delivery.dashboard}
								replace
							/>
						}
					/>
					<Route
						path="dashboard"
						element={<Delivery.DashboardPage />}
					/>
					<Route path="orders" element={<Delivery.OrdersPage />} />
					<Route path="profile" element={<Delivery.ProfilePage />} />
				</Route>
			</Route>
		</Routes>
	);
}
