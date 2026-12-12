import { LazyLoadingWrapper } from "@components/lazy/LazyLoading.component";
import { Skeleton } from "@skeleton";

const adminCallerURL = import.meta.url;

export namespace Admin {
	export const DashboardPage = () => (
		<LazyLoadingWrapper
			callerUrl={adminCallerURL}
			path="Dashboard.admin.page.tsx"
			skeleton={<Skeleton.Admin.Dashboard />}
		/>
	);

	export const ProductsPage = () => (
		<LazyLoadingWrapper
			callerUrl={adminCallerURL}
			path="Products.admin.page.tsx"
			skeleton={<Skeleton.Admin.Products />}
		/>
	);

	export const OrdersPage = () => (
		<LazyLoadingWrapper
			callerUrl={adminCallerURL}
			path="Orders.admin.page.tsx"
			skeleton={<Skeleton.Admin.Orders />}
		/>
	);

	export const OrderDetailPage = () => (
		<LazyLoadingWrapper
			callerUrl={adminCallerURL}
			path="OrderDetail.admin.page.tsx"
			skeleton={<Skeleton.Admin.OrderDetail />}
		/>
	);

	export const UsersPage = () => (
		<LazyLoadingWrapper
			callerUrl={adminCallerURL}
			path="Users.admin.page.tsx"
			skeleton={<Skeleton.Admin.Users />}
		/>
	);

	export const ProfilePage = () => (
		<LazyLoadingWrapper
			callerUrl={adminCallerURL}
			path="Profile.admin.page.tsx"
			skeleton={<Skeleton.Admin.Profile />}
		/>
	);

	export const VehiclePage = () => (
		<LazyLoadingWrapper
			callerUrl={adminCallerURL}
			path="Vehicle.admin.page.tsx"
			// fallback={<Skeleton.Admin.Profile />}
		/>
	);

	export const AssignmentLayout = () => (
		<LazyLoadingWrapper
			callerUrl={adminCallerURL}
			path="AssignmentLayout.admin.page.tsx"
		/>
	);

	export const AssignmentPage = () => (
		<LazyLoadingWrapper
			callerUrl={adminCallerURL}
			path="Assignment.admin.page.tsx"
			// fallback={<Skeleton.Admin.Profile />}
		/>
	);

	export const AssignmentDetailPage = () => (
		<LazyLoadingWrapper
			callerUrl={adminCallerURL}
			path="AssignmentDetail.admin.page.tsx"
		/>
	);
}
