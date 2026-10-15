import {
	lazy,
	Suspense,
	type ComponentType,
	type LazyExoticComponent,
	type ReactNode,
} from "react";

interface LazyLoadingWrapperProps {
	path: string;
	fallback?: ReactNode;
	[key: string]: any;
}

// Adjust this directory to where your page files live.
const modules = import.meta.glob("./**/*.tsx");

const cache = new Map<string, LazyExoticComponent<ComponentType<any>>>();

export function LazyLoadingWrapper({
	path,
	fallback = <div>Loading...</div>,
	...restProps
}: LazyLoadingWrapperProps) {
	let LazyComponent = cache.get(path);

	if (!LazyComponent) {
		const loader = modules[path];

		if (!loader) {
			throw new Error(
				`Module not found: ${path}. Available paths: ${Object.keys(modules).join(", ")}`,
			);
		}

		LazyComponent = lazy(async () => {
			const mod = (await loader()) as Record<string, any>;
			if (mod.default) {
				return { default: mod.default };
			}
			// Fallback to first exported React component if not exported as default
			const componentName = Object.keys(mod).find(
				(key) => typeof mod[key] === "function",
			);
			if (componentName) {
				return { default: mod[componentName] };
			}
			return { default: () => <div>Failed to load module</div> };
		});

		cache.set(path, LazyComponent);
	}

	return (
		<Suspense fallback={fallback}>
			<LazyComponent {...restProps} />
		</Suspense>
	);
}
