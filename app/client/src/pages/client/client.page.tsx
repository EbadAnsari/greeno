import { LazyLoadingWrapper } from "@components/lazy/LazyLoading.component";
import { ProfileTabs } from "@routes";
import { Skeleton } from "@skeleton";

export const callerURL = import.meta.url;

export const tabComponentPathMap: [ProfileTabs, string][] = [
	["overview", "./../../components/profile/Overview.component.tsx"],
	["edit", "./../../components/profile/Edit.component.tsx"],
	["orders", "./../../components/profile/OrdersView.component.tsx"],
	["address", "./../../components/profile/Addresses.component.tsx"],
	["wishlist", "./../../components/profile/WishlistView.component.tsx"],
	["offer", "./../../components/profile/CouponsView.component.tsx"],
	[
		"notifications",
		"./../../components/profile/NotificationsView.component.tsx",
	],
];

export namespace Client {
	export const HomePage = () => (
		<LazyLoadingWrapper
			callerUrl={callerURL}
			path="Home.client.page.tsx"
			fallback={<Skeleton.Client.Home />}
		/>
	);
	export const ProductListingPage = () => (
		<LazyLoadingWrapper
			callerUrl={callerURL}
			path="ProductListing.client.page.tsx"
			fallback={<Skeleton.Client.ProductListing />}
		/>
	);
	export const ProductDescriptionPageLayout = () => (
		<LazyLoadingWrapper
			callerUrl={callerURL}
			path="ProductDescriptionLayout.client.page.tsx"
			fallback={<Skeleton.Client.ProductDescriptionLayout />}
		/>
	);
	export const ProductDescriptionPage = () => (
		<LazyLoadingWrapper
			callerUrl={callerURL}
			path="ProductDescription.client.page.tsx"
			fallback={<Skeleton.Client.ProductDescription />}
		/>
	);
	export const CartPage = () => (
		<LazyLoadingWrapper
			callerUrl={callerURL}
			path="Cart.client.page.tsx"
			fallback={<Skeleton.Client.Cart />}
		/>
	);
	export const CheckoutPage = () => (
		<LazyLoadingWrapper
			callerUrl={callerURL}
			path="Checkout.client.page.tsx"
			fallback={<Skeleton.Client.Checkout />}
		/>
	);
	export const ProfilePage = (props: any) => (
		<LazyLoadingWrapper
			callerUrl={callerURL}
			path="Profile.client.client.page.tsx"
			fallback={<Skeleton.Client.Profile />}
			{...props}
		/>
	);
}
