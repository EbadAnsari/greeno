import { Suspense, type ReactNode } from "react";
import { GenericLoading } from "./GenericLoading.component";
import { lazyLoading } from "./lazyLoading.utils";

interface LazyLoadingWrapperProps {
	callerUrl: string;
	file: string;
	path?: string;
	skeleton?: ReactNode;
	onError?: ReactNode;
}

export function LazyLoadingWrapper({
	callerUrl,
	file,
	skeleton = <GenericLoading />,
	onError,
	...lazyComponentProps
}: LazyLoadingWrapperProps) {
	const LazyComponent = lazyLoading(callerUrl, file, onError);

	return (
		<Suspense fallback={skeleton}>
			<LazyComponent.Component {...lazyComponentProps} />
		</Suspense>
	);
}
