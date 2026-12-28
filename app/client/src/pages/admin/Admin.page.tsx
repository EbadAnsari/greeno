import { LazyLoadingWrapper } from "@components/lazy/LazyLoading.component";
import { Skeleton } from "@skeleton";

const adminCallerURL = import.meta.url;

export namespace Admin {
	export const DashboardPage = () => (
		<LazyLoadingWrapper
			callerUrl={adminCallerURL}
			file="Dashboard.admin.page.tsx"
			skeleton={<Skeleton.Admin.Dashboard />}
		/>
	);

	export const ProductsPage = () => (
		<LazyLoadingWrapper
			callerUrl={adminCallerURL}
			file="Products.admin.page.tsx"
			skeleton={<Skeleton.Admin.Products />}
		/>
	);

	export const OrdersPage = () => (
		<LazyLoadingWrapper
			callerUrl={adminCallerURL}
			file="Orders.admin.page.tsx"
			skeleton={<Skeleton.Admin.Orders />}
		/>
	);

	export const OrderDetailPage = () => (
		<LazyLoadingWrapper
			callerUrl={adminCallerURL}
			file="OrderDetail.admin.page.tsx"
			skeleton={<Skeleton.Admin.OrderDetail />}
		/>
	);

	export const UsersPage = () => (
		<LazyLoadingWrapper
			callerUrl={adminCallerURL}
			file="Users.admin.page.tsx"
			skeleton={<Skeleton.Admin.Users />}
		/>
	);

	export const ProfilePage = () => (
		<LazyLoadingWrapper
			callerUrl={adminCallerURL}
			file="Profile.admin.page.tsx"
			skeleton={<Skeleton.Admin.Profile />}
		/>
	);

	export const VehiclePage = () => (
		<LazyLoadingWrapper
			callerUrl={adminCallerURL}
			file="Vehicle.admin.page.tsx"
			// fallback={<Skeleton.Admin.Profile />}
		/>
	);

	export const AssignmentLayout = () => (
		<LazyLoadingWrapper
			callerUrl={adminCallerURL}
			file="AssignmentLayout.admin.page.tsx"
		/>
	);

	export const AssignmentPage = () => (
		<LazyLoadingWrapper
			callerUrl={adminCallerURL}
			file="Assignment.admin.page.tsx"
			// fallback={<Skeleton.Admin.Profile />}
		/>
	);

	export const AssignmentDetailPage = () => (
		<LazyLoadingWrapper
			callerUrl={adminCallerURL}
			file="AssignmentDetail.admin.page.tsx"
		/>
	);
}
