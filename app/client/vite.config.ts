import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig } from "vite";

export default defineConfig(() => {
	return {
		build: {
			// assetsDir: "",
			chunkSizeWarningLimit: 500,
			rollupOptions: {
				preserveEntrySignatures: "strict" as const,
				output: {
					// preserveModules: true,
					// preserveModulesRoot: ".",
					// manualChunks: {
					// 	react: ["react", "react-dom"],
					// 	firebase: [
					// 		"firebase/app",
					// 		"firebase/auth",
					// 		"firebase/firestore",
					// 		"firebase/storage",
					// 	],
					// },
				},
			},
		},
		plugins: [react(), tailwindcss()],
		resolve: {
			alias: {
				"@": path.resolve(__dirname, "."),
				"@utils": path.resolve(__dirname, "./src/utils"),
				"@components": path.resolve(__dirname, "./src/components"),
				"@pages": path.resolve(__dirname, "./src/pages/index.page.ts"),

				"@routes": path.resolve(
					__dirname,
					"./src/pages/router/index.router.tsx",
				),

				"@stores/client": path.resolve(
					__dirname,
					"./src/stores/client/client.store.ts",
				),
				"@stores/admin": path.resolve(
					__dirname,
					"./src/stores/admin/admin.store.ts",
				),

				"@modal": path.resolve(
					__dirname,
					"./src/stores/Modal.store.ts",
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
