import { Suspense, type ReactNode } from "react";
import { GenericLoading } from "./GenericLoading.component";
import { lazyLoading } from "./lazyLoading.utils";

interface LazyLoadingWrapperProps {
	callerUrl: string;
	path: string;
	fallback?: ReactNode;
	[key: string]: any;
}

export function LazyLoadingWrapper({
	callerUrl,
	path,
	fallback = <GenericLoading />,
	...lazyComponentProps
}: LazyLoadingWrapperProps) {
	const LazyComponent = lazyLoading(callerUrl, path);

	return (
		<Suspense fallback={fallback}>
			<LazyComponent.Component {...lazyComponentProps} />
		</Suspense>
	);
}
