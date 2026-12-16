import { LazyLoadingWrapper } from "@components/lazy/LazyLoading.component";
import { ProfileTabs } from "@routes";
import { Skeleton } from "@skeleton";

export const callerURL = import.meta.url;

export const tabComponentPathMap: [ProfileTabs, string][] = [
	["edit", "./../../components/profile/Edit.component.tsx"],
	["orders", "./../../components/profile/OrdersView.component.tsx"],
	["address", "./../../components/profile/AddressesView.component.tsx"],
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
			skeleton={<Skeleton.Client.Home />}
		/>
	);
	export const ProductListingPage = () => (
		<LazyLoadingWrapper
			callerUrl={callerURL}
			path="ProductListing.client.page.tsx"
			skeleton={<Skeleton.Client.ProductListing />}
		/>
	);
	export const ProductDescriptionPageLayout = () => (
		<LazyLoadingWrapper
			callerUrl={callerURL}
			path="ProductDescriptionLayout.client.page.tsx"
			skeleton={<Skeleton.Client.ProductDescriptionLayout />}
		/>
	);
	export const ProductDescriptionPage = () => (
		<LazyLoadingWrapper
			callerUrl={callerURL}
			path="ProductDescription.client.page.tsx"
			skeleton={<Skeleton.Client.ProductDescription />}
		/>
	);
	export const BasketLayout = () => (
		<LazyLoadingWrapper
			callerUrl={callerURL}
			path="BasketLayout.client.page.tsx"
		/>
	);
	export const BasketBuilderPage = () => (
		<LazyLoadingWrapper
			callerUrl={callerURL}
			path="BasketBuilderPage.client.page.tsx"
		/>
	);
	export const CartPage = () => (
		<LazyLoadingWrapper
			callerUrl={callerURL}
			path="Cart.client.page.tsx"
			skeleton={<Skeleton.Client.Cart />}
		/>
	);
	export const CheckoutPage = () => (
		<LazyLoadingWrapper
			callerUrl={callerURL}
			path="Checkout.client.page.tsx"
			skeleton={<Skeleton.Client.Checkout />}
		/>
	);
	export const ProfilePage = (props: any) => (
		<LazyLoadingWrapper
			callerUrl={callerURL}
			path="Profile.client.page.tsx"
			skeleton={<Skeleton.Client.Profile.Index />}
			{...props}
		/>
	);
}
