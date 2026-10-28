import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig } from "vite";

export default defineConfig(() => {
	return {
		plugins: [react(), tailwindcss()],
		resolve: {
			alias: {
				"@": path.resolve(__dirname, "."),
				"@utils": path.resolve(__dirname, "./src/utils"),
				"@pages": path.resolve(__dirname, "./src/pages/index.page.ts"),
				"@routes": path.resolve(
					__dirname,
					"./src/pages/routes/index.route.tsx",
				),

				"@stores/client": path.resolve(
					__dirname,
					"./src/stores/client/index.store.ts",
				),
				"@stores/admin": path.resolve(
					__dirname,
					"./src/stores/admin/index.store.ts",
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
