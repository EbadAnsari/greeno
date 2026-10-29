export * from "./route";
export * from "./Routing";

import { LazyLoadingWrapper } from "../LazyLoading";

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
}
