import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig } from "vite";

export default defineConfig({
	plugins: [react(), tailwindcss()],
	resolve: {
		alias: {
			"@": path.resolve(__dirname, "./src"),
			"@components": path.resolve(__dirname, "./src/components"),
			"@pages": path.resolve(__dirname, "./src/pages"),
			"@stores": path.resolve(__dirname, "./src/stores"),
			"@services": path.resolve(__dirname, "./src/services"),
			"@shared/types": path.resolve(__dirname, "../../package/shared/src"),
		},
	},
	server: {
		port: 5174,
		open: false,
	},
});
