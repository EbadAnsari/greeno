import { LazyLoadingWrapper } from "./LazyLoading";

export namespace Client {
	export const HomePage = () => <LazyLoadingWrapper path="./Home.page.tsx" />;
	export const ProductListingPage = () => (
		<LazyLoadingWrapper path="./ProductListing.page.tsx" />
	);
	export const ProductDescriptionPageLayout = () => (
		<LazyLoadingWrapper path="./ProductDescriptionLayout.page.tsx" />
	);
	export const ProductDescriptionPage = () => (
		<LazyLoadingWrapper path="./ProductDescription.page.tsx" />
	);
	export const CartPage = (props: any) => (
		<LazyLoadingWrapper path="./Cart.page.tsx" {...props} />
	);
}
