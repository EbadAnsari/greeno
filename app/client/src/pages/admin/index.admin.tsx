import { LazyLoadingWrapper } from "../LazyLoading";

export const adminCallerURL = import.meta.url;

export namespace Admin {
	export const DashboardPage = () => (
		<LazyLoadingWrapper
			callerUrl={adminCallerURL}
			path="Dashboard.page.tsx"
		/>
	);

	export const ProductsPage = () => (
		<LazyLoadingWrapper
			callerUrl={adminCallerURL}
			path="Products.page.tsx"
		/>
	);

	export const OrdersPage = () => (
		<LazyLoadingWrapper
			callerUrl={adminCallerURL}
			path="Orders.page.tsx"
		/>
	);

	export const OrderDetailPage = () => (
		<LazyLoadingWrapper
			callerUrl={adminCallerURL}
			path="OrderDetail.page.tsx"
		/>
	);

	export const UsersPage = () => (
		<LazyLoadingWrapper
			callerUrl={adminCallerURL}
			path="Users.page.tsx"
		/>
	);

	export const ProfilePage = () => (
		<LazyLoadingWrapper
			callerUrl={adminCallerURL}
			path="Profile.page.tsx"
		/>
	);
}
