import { Suspense, type ReactNode } from "react";
import { lazyLoading } from "./lazyLoading.util";

interface LazyLoadingWrapperProps {
	callerUrl: string;
	path: string;
	fallback?: ReactNode;
	[key: string]: any;
}

export function LazyLoadingWrapper({
	callerUrl,
	path,
	fallback = <div>Loading...</div>,
	...restProps
}: LazyLoadingWrapperProps) {
	const LazyComponent = lazyLoading(callerUrl, path);

	return (
		<Suspense fallback={fallback}>
			<LazyComponent.Component {...restProps} />
		</Suspense>
	);
}
