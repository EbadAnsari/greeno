import { LazyLoadingWrapper } from "@components/lazy/LazyLoading.component";

export * from "./route";
export * from "./Routing.router";

export const callerURL = import.meta.url;

export namespace Router {
	export const Public = () => (
		<LazyLoadingWrapper callerUrl={callerURL} file="Public.router.tsx" />
	);

	export const Admin = () => (
		<LazyLoadingWrapper callerUrl={callerURL} file="Admin.router.tsx" />
	);

	export const Client = () => (
		<LazyLoadingWrapper callerUrl={callerURL} file="Client.router.tsx" />
	);

	export const Auth = () => (
		<LazyLoadingWrapper callerUrl={callerURL} file="Auth.router.tsx" />
	);

	export const Delivery = () => (
		<LazyLoadingWrapper callerUrl={callerURL} file="Delivery.router.tsx" />
	);
}
