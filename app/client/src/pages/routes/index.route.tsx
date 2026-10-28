export * from "./AppRoutes";
export * from "./route";

import { LazyLoadingWrapper } from "../LazyLoading";

export const callerURL = import.meta.url;

export namespace Privacy {
	export const AdminRoute = () => (
		<LazyLoadingWrapper callerUrl={callerURL} path="Admin.route.tsx" />
	);

	export const PrivateRoute = () => (
		<LazyLoadingWrapper callerUrl={callerURL} path="Private.route.tsx" />
	);

	export const PublicRoute = () => (
		<LazyLoadingWrapper callerUrl={callerURL} path="Public.route.tsx" />
	);
}
