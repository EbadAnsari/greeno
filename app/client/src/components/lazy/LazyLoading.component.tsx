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
	...lazyComponentProps
}: LazyLoadingWrapperProps) {
	const LazyComponent = lazyLoading(callerUrl, path);

	return (
		<Suspense fallback={fallback}>
			<LazyComponent.Component {...lazyComponentProps} />
		</Suspense>
	);
}
