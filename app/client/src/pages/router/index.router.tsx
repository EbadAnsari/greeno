import { LazyLoadingWrapper } from "@components/lazy/LazyLoading.component";

export * from "./route";
export * from "./Routing.router";

export const callerURL = import.meta.url;

export namespace Router {
	export const Public = () => (
		<LazyLoadingWrapper callerUrl={callerURL} path="Public.router.tsx" />
	);

	export const Admin = () => (
		<LazyLoadingWrapper callerUrl={callerURL} path="Admin.router.tsx" />
	);

	export const Client = () => (
		<LazyLoadingWrapper callerUrl={callerURL} path="Client.router.tsx" />
	);

	export const Auth = () => (
		<LazyLoadingWrapper callerUrl={callerURL} path="Auth.router.tsx" />
	);

	export const Delivery = () => (
		<LazyLoadingWrapper callerUrl={callerURL} path="Delivery.router.tsx" />
	);
}
