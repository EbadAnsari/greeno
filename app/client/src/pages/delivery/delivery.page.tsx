import { LazyLoadingWrapper } from "@components/lazy/LazyLoading.component";

const deliveryCallerURL = import.meta.url;

export namespace Delivery {
	export const DashboardPage = () => (
		<LazyLoadingWrapper
			callerUrl={deliveryCallerURL}
			path="Dashboard.delivery.page.tsx"
		/>
	);

	export const OrdersPage = () => (
		<LazyLoadingWrapper
			callerUrl={deliveryCallerURL}
			path="Orders.delivery.page.tsx"
		/>
	);

	export const ProfilePage = () => (
		<LazyLoadingWrapper
			callerUrl={deliveryCallerURL}
			path="Profile.delivery.page.tsx"
		/>
	);
}
