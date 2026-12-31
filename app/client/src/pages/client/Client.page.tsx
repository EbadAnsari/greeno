import { LazyLoadingWrapper } from "@components/lazy/LazyLoading.component";
import { Skeleton } from "@skeleton";
import { ProfilePage as Profile } from "./profile/ProfilePage";

export const callerURL = import.meta.url;

export namespace Client {
	export const HomePage = () => (
		<LazyLoadingWrapper
			callerUrl={callerURL}
			file="Home.client.page.tsx"
			skeleton={<Skeleton.Client.Home />}
		/>
	);
	export const ProductListingPage = () => (
		<LazyLoadingWrapper
			callerUrl={callerURL}
			file="ProductListing.client.page.tsx"
			skeleton={<Skeleton.Client.ProductListing />}
		/>
	);
	export const ProductDescriptionPageLayout = () => (
		<LazyLoadingWrapper
			callerUrl={callerURL}
			file="ProductDescriptionLayout.client.page.tsx"
			skeleton={<Skeleton.Client.ProductDescriptionLayout />}
		/>
	);
	export const ProductDescriptionPage = () => (
		<LazyLoadingWrapper
			callerUrl={callerURL}
			file="ProductDescription.client.page.tsx"
			skeleton={<Skeleton.Client.ProductDescription />}
		/>
	);
	export const BasketBuilderPage = () => (
		<LazyLoadingWrapper
			callerUrl={callerURL}
			file="BasketBuilderPage.client.page.tsx"
			skeleton={<Skeleton.Client.BasketBuilder />}
		/>
	);
	export const CartPage = () => (
		<LazyLoadingWrapper
			callerUrl={callerURL}
			file="Cart.client.page.tsx"
			skeleton={<Skeleton.Client.Cart />}
		/>
	);
	export const CheckoutPage = () => (
		<LazyLoadingWrapper
			callerUrl={callerURL}
			file="Checkout.client.page.tsx"
			skeleton={<Skeleton.Client.Checkout />}
		/>
	);
	export import ProfilePage = Profile;
}
