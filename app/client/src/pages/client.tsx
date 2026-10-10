import { LazyLoadingWrapper } from "./LazyLoading";

export namespace Client {
	export const HomePage = () => <LazyLoadingWrapper path="./HomePage.tsx" />;
	export const ProductListingPage = () => (
		<LazyLoadingWrapper path="./ProductListingPage.tsx" />
	);
	export const ProductDescriptionPageLayout = () => (
		<LazyLoadingWrapper path="./ProductDescriptionPageLayout.tsx" />
	);
	export const ProductDescriptionPage = () => (
		<LazyLoadingWrapper path="./ProductDescriptionPage.tsx" />
	);
}
