import { ProfileTabs } from "../routes/route";
import { LazyLoadingWrapper } from "./LazyLoading";

export const callerURL = import.meta.url;

export const tabComponentPathMap: [ProfileTabs, string][] = [
	["edit", "./../components/profile/Edit.tsx"],
	["orders", "./../components/profile/OrdersView.tsx"],
	["address", "./../components/profile/Addresses.component.tsx"],
	["wishlist", "./../components/profile/WishlistView.tsx"],
	["offer", "./../components/profile/CouponsView.tsx"],
	["notifications", "./../components/profile/NotificationsView.tsx"],
	["help", "./../components/profile/HelpSupportView.tsx"],
	["about", "./../components/profile/AboutView.tsx"],
	["terms", "./../components/profile/TermsPrivacyView.tsx"],
];

export namespace Client {
	export const HomePage = () => (
		<LazyLoadingWrapper
			callerUrl={import.meta.url}
			path="./Home.page.tsx"
		/>
	);
	export const ProductListingPage = () => (
		<LazyLoadingWrapper
			callerUrl={import.meta.url}
			path="./ProductListing.page.tsx"
		/>
	);
	export const ProductDescriptionPageLayout = () => (
		<LazyLoadingWrapper
			callerUrl={import.meta.url}
			path="./ProductDescriptionLayout.page.tsx"
		/>
	);
	export const ProductDescriptionPage = () => (
		<LazyLoadingWrapper
			callerUrl={import.meta.url}
			path="ProductDescription.page.tsx"
		/>
	);
	export const CartPage = () => (
		<LazyLoadingWrapper callerUrl={import.meta.url} path="Cart.page.tsx" />
	);
	export const ProfilePage = (props: any) => (
		<LazyLoadingWrapper
			callerUrl={import.meta.url}
			path="Profile.page.tsx"
			{...props}
		/>
	);
}
