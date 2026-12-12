import { ComponentType, lazy, LazyExoticComponent, ReactNode } from "react";
import { ErrorBoundary } from "./ErrorBoundary.component";

const modules = import.meta.glob([
	"/src/**/*.router.tsx",
	"/src/**/*.page.tsx",
	"/src/**/*.component.tsx",

	"!/src/**/index.router.tsx",
	"!/src/**/admin.page.tsx",
	"!/src/**/auth.page.tsx",
	"!/src/**/client.page.tsx",
	"!/src/**/public.page.tsx",
	"!/src/**/LazyLoading.component.tsx",
]);

const cache = new Map<string, LazyExoticComponent<ComponentType<any>>>();

export interface LazyComponent {
	Component: ComponentType<any>;
}

export function lazyLoading(
	callerUrl: string,
	path: string,
	onError: ReactNode = <div>Failed to load module</div>,
): LazyComponent {
	const resolvedPath = new URL(path, new URL(callerUrl, "https://vite.local"))
		.pathname;

	const modulePath = Object.keys(modules).find(
		(key) => new URL(key, window.location.origin).pathname === resolvedPath,
	);

	if (!modulePath) {
		return { Component: () => <>{onError}</> };
	}

	let LazyComponent = cache.get(modulePath);

	if (!LazyComponent) {
		const loader = modules[modulePath];

		if (!loader) {
			return { Component: () => <>{onError}</> };
		}

		LazyComponent = lazy(async () => {
			const mod = (await loader()) as Record<string, any>;

			if (typeof mod.default === "function")
				return { default: mod.default };

			const componentName = Object.keys(mod).find(
				(key) => typeof mod[key] === "function",
			);

			if (componentName) return { default: mod[componentName] };

			throw new Error(`No component exported from: ${modulePath}`);
		});

		cache.set(modulePath, LazyComponent);
	}

	const Component = LazyComponent;

	return {
		Component: (props) => (
			<ErrorBoundary
				fallbackRender={({ resetErrorBoundary }) => (
					<>
						{onError}
						<button onClick={resetErrorBoundary}>Retry</button>
					</>
				)}
			>
				<Component {...props} />
			</ErrorBoundary>
		),
	};
}
