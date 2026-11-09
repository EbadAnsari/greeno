import { LazyLoadingWrapper } from "@components/lazy/LazyLoading.component";
import { Skeleton } from "@skeleton";

const adminCallerURL = import.meta.url;

export namespace Admin {
	export const DashboardPage = () => (
		<LazyLoadingWrapper
			callerUrl={adminCallerURL}
			path="Dashboard.admin.page.tsx"
			fallback={<Skeleton.Admin.Dashboard />}
		/>
	);

	export const ProductsPage = () => (
		<LazyLoadingWrapper
			callerUrl={adminCallerURL}
			path="Products.admin.page.tsx"
			fallback={<Skeleton.Admin.Products />}
		/>
	);

	export const OrdersPage = () => (
		<LazyLoadingWrapper
			callerUrl={adminCallerURL}
			path="Orders.admin.page.tsx"
			fallback={<Skeleton.Admin.Orders />}
		/>
	);

	export const OrderDetailPage = () => (
		<LazyLoadingWrapper
			callerUrl={adminCallerURL}
			path="OrderDetail.admin.page.tsx"
			fallback={<Skeleton.Admin.OrderDetail />}
		/>
	);

	export const UsersPage = () => (
		<LazyLoadingWrapper
			callerUrl={adminCallerURL}
			path="Customer.admin.page.tsx"
			fallback={<Skeleton.Admin.Users />}
		/>
	);

	export const StaffUsersPage = () => (
		<LazyLoadingWrapper
			callerUrl={adminCallerURL}
			path="StaffUsers.admin.page.tsx"
			fallback={<Skeleton.Admin.Users />}
		/>
	);

	export const ProfilePage = () => (
		<LazyLoadingWrapper
			callerUrl={adminCallerURL}
			path="Profile.admin.page.tsx"
			fallback={<Skeleton.Admin.Profile />}
		/>
	);
}
