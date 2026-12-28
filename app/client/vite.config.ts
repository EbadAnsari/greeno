import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig, Plugin } from "vite";
import wasm from "vite-plugin-wasm";

/**
 * Extracts the original source path from a Vite module ID.
 *
 * Example:
 * Input:
 *   D:/project/client/src/pages/router/index.router.tsx
 *
 * Output:
 *   /src/pages/router/index.router.tsx
 *
 * Returns null if the module is not inside the src directory.
 */
export function getSourceUrlPath(id: string): string | null {
	// Remove Vite query parameters, e.g. ?import, ?v=123
	const cleanId = id.split("?")[0];

	// Normalize Windows path separators.
	// converts Windows backslashes into forward slashes.
	const normalizedId = cleanId.replace(/\\/g, "/");

	// Find the last /src/ segment.
	const srcIndex = normalizedId.lastIndexOf("/src/");

	if (srcIndex === -1) return null;

	return normalizedId.slice(srcIndex);
}

/**
 * Vite plugin that replaces:
 *
 *   import.meta.sourceUrl
 *
 * With the original source file path.
 *
 * This avoids relying on import.meta.url, which points to
 * a generated JavaScript chunk in production builds.
 */
export function sourceUrlPath(): Plugin {
	return {
		name: "source-url-path",

		// Run before other transformation plugins.
		enforce: "pre",

		transform(code, id) {
			const marker = "import.meta.url";

			// Skip modules that don't use the marker.
			if (!code.includes(marker)) return null;

			const sourcePath = getSourceUrlPath(id);

			// Don't transform files outside src.
			if (!sourcePath) return null;

			return {
				code: code.replaceAll(marker, JSON.stringify(sourcePath)),
				// No custom source map is generated.
				map: null,
			};
		},
	};
}

export default defineConfig(() => {
	return {
		plugins: [sourceUrlPath(), react(), tailwindcss(), wasm()],

		optimizeDeps: {
			include: ["kmeans-wasm"],
		},

		build: {
			chunkSizeWarningLimit: 500,

			rollupOptions: {
				output: {
					manualChunks(id) {
						if (!id.includes("node_modules")) return;

						// React ecosystem
						if (
							id.includes("/react/") ||
							id.includes("/react-dom/") ||
							id.includes("/scheduler/") ||
							id.includes("/react-router/")
						)
							return "react";

						// Firebase
						if (
							id.includes("/firebase/") ||
							id.includes("/@firebase/")
						)
							return "firebase";

						// PDF generation
						if (
							id.includes("/jspdf/") ||
							id.includes("/jspdf-autotable/")
						)
							return "pdf";

						// Google AI
						if (id.includes("/@google/genai/")) return "google-ai";

						// Maps
						if (id.includes("/leaflet/")) return "maps";

						// Data tables
						if (id.includes("/@tanstack/")) return "tables";
					},
				},
			},
		},

		resolve: {
			alias: {
				"@": path.resolve(__dirname, "."),
				"@utils": path.resolve(__dirname, "./src/utils"),
				"@pages": path.resolve(__dirname, "./src/pages/index.page.ts"),
				"@routes": path.resolve(
					__dirname,
					"./src/pages/router/index.router.tsx",
				),
				"@components/admin": path.resolve(
					__dirname,
					"./src/components/admin/admin.component.ts",
				),
				"@components": path.resolve(__dirname, "./src/components"),
				"@stores/client": path.resolve(
					__dirname,
					"./src/stores/client/client.store.ts",
				),
				"@stores/admin": path.resolve(
					__dirname,
					"./src/stores/admin/admin.store.ts",
				),
				"@stores/delivery": path.resolve(
					__dirname,
					"./src/stores/delivery/index.delivery.ts",
				),
				"@stores": path.resolve(__dirname, "./src/stores/store.ts"),
				"@modal": path.resolve(
					__dirname,
					"./src/components/modal/index.modal.ts",
				),
				"@services": path.resolve(
					__dirname,
					"./src/services/index.service.ts",
				),
				"@skeleton": path.resolve(
					__dirname,
					"./src/components/skeleton/index.skeleton.ts",
				),
			},
		},

		server: {
			open: true,
		},
	};
});
