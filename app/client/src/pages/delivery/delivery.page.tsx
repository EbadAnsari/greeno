import { LazyLoadingWrapper } from "@components/lazy/LazyLoading.component";

const deliveryCallerURL = import.meta.url;

export namespace Delivery {
	export const DashboardPage = () => (
		<LazyLoadingWrapper
			callerUrl={deliveryCallerURL}
			file="Dashboard.delivery.page.tsx"
		/>
	);

	export const OrdersPage = () => (
		<LazyLoadingWrapper
			callerUrl={deliveryCallerURL}
			file="Orders.delivery.page.tsx"
		/>
	);

	export const ProfilePage = () => (
		<LazyLoadingWrapper
			callerUrl={deliveryCallerURL}
			file="Profile.delivery.page.tsx"
		/>
	);
}
