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
				"@fb": path.resolve(__dirname, "./src/services/firebase"),
				"@utils": path.resolve(__dirname, "./src/utils"),
				"@stores": path.resolve(__dirname, "./src/stores/index.ts"),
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
