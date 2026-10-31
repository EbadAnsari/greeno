import { LazyLoadingWrapper } from "@components/lazy/LazyLoading.component";
import { ProfileTabs } from "@routes";
import { Skeleton } from "@skeleton";

export const callerURL = import.meta.url;

export const tabComponentPathMap: [ProfileTabs, string][] = [
	["overview", "./../../components/profile/Overview.tsx"],
	["edit", "./../../components/profile/Edit.tsx"],
	["orders", "./../../components/profile/OrdersView.tsx"],
	["address", "./../../components/profile/Addresses.component.tsx"],
	["wishlist", "./../../components/profile/WishlistView.tsx"],
	["offer", "./../../components/profile/CouponsView.tsx"],
	["notifications", "./../../components/profile/NotificationsView.tsx"],
];

export namespace Client {
	export const HomePage = () => (
		<LazyLoadingWrapper
			callerUrl={callerURL}
			path="Home.page.tsx"
			fallback={<Skeleton.Client.Home />}
		/>
	);
	export const ProductListingPage = () => (
		<LazyLoadingWrapper
			callerUrl={callerURL}
			path="ProductListing.page.tsx"
			fallback={<Skeleton.Client.ProductListing />}
		/>
	);
	export const ProductDescriptionPageLayout = () => (
		<LazyLoadingWrapper
			callerUrl={callerURL}
			path="ProductDescriptionLayout.page.tsx"
			fallback={<Skeleton.Client.ProductDescriptionLayout />}
		/>
	);
	export const ProductDescriptionPage = () => (
		<LazyLoadingWrapper
			callerUrl={callerURL}
			path="ProductDescription.page.tsx"
			fallback={<Skeleton.Client.ProductDescription />}
		/>
	);
	export const CartPage = () => (
		<LazyLoadingWrapper
			callerUrl={callerURL}
			path="Cart.page.tsx"
			fallback={<Skeleton.Client.Cart />}
		/>
	);
	export const CheckoutPage = () => (
		<LazyLoadingWrapper
			callerUrl={callerURL}
			path="Checkout.page.tsx"
			fallback={<Skeleton.Client.Checkout />}
		/>
	);
	export const ProfilePage = (props: any) => (
		<LazyLoadingWrapper
			callerUrl={callerURL}
			path="Profile.client.page.tsx"
			fallback={<Skeleton.Client.Profile />}
			{...props}
		/>
	);
}
