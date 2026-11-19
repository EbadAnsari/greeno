import { ComponentType, JSX, lazy, LazyExoticComponent } from "react";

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
	Component: LazyExoticComponent<ComponentType<any>>;
}

export function lazyLoading(
	callerUrl: string,
	path: string,
	onError: () => JSX.Element = () => <div>Failed to load module</div>,
): LazyComponent {
	const resolvedPath = new URL(path, new URL(callerUrl, "https://vite.local"))
		.pathname;

	const modulePath = Object.keys(modules).find(
		(key) => new URL(key, window.location.origin).pathname === resolvedPath,
	);

	const moduleNotFoundString = `Module not found: ${resolvedPath}\nAvailable paths: ${Object.keys(modules).join(", ")}`;

	if (!modulePath) throw new Error(moduleNotFoundString);

	const cached = cache.get(modulePath);

	if (cached) return { Component: cached };

	const loader = modules[modulePath];

	if (!loader) throw new Error(`Module loader not found: ${modulePath}`);

	const LazyComponent = lazy(async () => {
		try {
			const mod = (await loader()) as Record<string, any>;

			if (typeof mod.default === "function")
				return { default: mod.default };

			const componentName = Object.keys(mod).find(
				(key) => typeof mod[key] === "function",
			);

			if (componentName) return { default: mod[componentName] };

			console.error(moduleNotFoundString);
			return { default: onError };
		} catch (e: any) {
			console.error(e);
			return { default: onError };
		}
	});

	cache.set(modulePath, LazyComponent);

	return { Component: LazyComponent };
}
