import { Skeleton } from "@skeleton";
import { LazyLoadingWrapper } from "../LazyLoading";

const adminCallerURL = import.meta.url;

export namespace Admin {
	export const DashboardPage = () => (
		<LazyLoadingWrapper
			callerUrl={adminCallerURL}
			path="Dashboard.page.tsx"
			fallback={<Skeleton.Admin.Dashboard />}
		/>
	);

	export const ProductsPage = () => (
		<LazyLoadingWrapper
			callerUrl={adminCallerURL}
			path="Products.page.tsx"
			fallback={<Skeleton.Admin.Products />}
		/>
	);

	export const OrdersPage = () => (
		<LazyLoadingWrapper
			callerUrl={adminCallerURL}
			path="Orders.page.tsx"
			fallback={<Skeleton.Admin.Orders />}
		/>
	);

	export const OrderDetailPage = () => (
		<LazyLoadingWrapper
			callerUrl={adminCallerURL}
			path="OrderDetail.page.tsx"
			fallback={<Skeleton.Admin.OrderDetail />}
		/>
	);

	export const UsersPage = () => (
		<LazyLoadingWrapper
			callerUrl={adminCallerURL}
			path="Users.page.tsx"
			fallback={<Skeleton.Admin.Users />}
		/>
	);

	export const ProfilePage = () => (
		<LazyLoadingWrapper
			callerUrl={adminCallerURL}
			path="Profile.page.tsx"
			fallback={<Skeleton.Admin.Profile />}
		/>
	);
}
