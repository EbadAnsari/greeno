import { Suspense, type ReactNode } from "react";
import { GenericLoading } from "./GenericLoading.component";
import { lazyLoading } from "./lazyLoading.utils";

interface LazyLoadingWrapperProps {
	callerUrl: string;
	path: string;
	skeleton?: ReactNode;
	onError?: ReactNode;
}

export function LazyLoadingWrapper({
	callerUrl,
	path,
	skeleton = <GenericLoading />,
	onError,
	...lazyComponentProps
}: LazyLoadingWrapperProps) {
	const LazyComponent = lazyLoading(callerUrl, path, onError);

	return (
		<Suspense fallback={skeleton}>
			<LazyComponent.Component {...lazyComponentProps} />
		</Suspense>
	);
}
