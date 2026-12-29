import { ReactNode, Suspense, useEffect } from "react";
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

	useEffect(() => {
		window.scrollTo({ top: 0, left: 0, behavior: "instant" });
	}, []);

	return (
		<Suspense fallback={skeleton}>
			<LazyComponent.Component {...lazyComponentProps} />
		</Suspense>
	);
}
