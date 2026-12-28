import { LazyLoadingWrapper } from "@components/lazy/LazyLoading.component";
import { Skeleton } from "@skeleton";

const callerURL = import.meta.url;

export namespace ProfilePage {
	export const Index = (props: any) => (
		<LazyLoadingWrapper
			callerUrl={callerURL}
			file="Profile.client.page.tsx"
			skeleton={<Skeleton.Client.Profile.Index />}
			{...props}
		/>
	);

	export const Edit = () => (
		<LazyLoadingWrapper
			callerUrl={callerURL}
			file="Edit.client.page.tsx"
			skeleton={<Skeleton.Client.Profile.Edit />}
		/>
	);

	export const Orders = () => (
		<LazyLoadingWrapper
			callerUrl={callerURL}
			file="Orders.client.page.tsx"
			skeleton={<Skeleton.Client.Profile.Orders />}
		/>
	);

	export const Address = () => (
		<LazyLoadingWrapper
			callerUrl={callerURL}
			file="Address.client.page.tsx"
			skeleton={<Skeleton.Client.Profile.Addresses />}
		/>
	);

	export const EditAddress = () => (
		<LazyLoadingWrapper
			callerUrl={callerURL}
			file="EditAddress.client.page.tsx"
			skeleton={<Skeleton.Client.Profile.Addresses />}
		/>
	);

	export const Wishlist = () => (
		<LazyLoadingWrapper
			callerUrl={callerURL}
			file="Wishlist.client.page.tsx"
			skeleton={<Skeleton.Client.Profile.Wishlist />}
		/>
	);

	export const Offer = () => (
		<LazyLoadingWrapper
			callerUrl={callerURL}
			file="Coupons.client.page.tsx"
			skeleton={<Skeleton.Client.Profile.Offers />}
		/>
	);

	export const Notifications = () => (
		<LazyLoadingWrapper
			callerUrl={callerURL}
			file="Notifications.client.page.tsx"
			skeleton={<Skeleton.Client.Profile.Notifications />}
		/>
	);
}
