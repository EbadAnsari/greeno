import esbuild from "esbuild";
import { readFileSync, rmSync } from "node:fs";

const pkg = JSON.parse(
	readFileSync(new URL("./package.json", import.meta.url), "utf8"),
);

rmSync("lib", { recursive: true, force: true });

await esbuild.build({
	entryPoints: ["src/index.ts"],
	bundle: true,
	platform: "node",
	target: "node24",
	format: "esm",
	outfile: "lib/index.js",
	sourcemap: true,
	external: Object.keys(pkg.dependencies ?? {}),
});
