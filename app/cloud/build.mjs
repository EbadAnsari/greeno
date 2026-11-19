import esbuild from "esbuild";
import { readFileSync, rmSync } from "node:fs";

const pkg = JSON.parse(
    readFileSync(new URL("./package.json", import.meta.url), "utf8")
);

rmSync("lib", { recursive: true, force: true });

const ctx = await esbuild.context({
    entryPoints: ["src/index.ts"],
    bundle: true,
    platform: "node",
    target: "node24",
    format: "esm",
    outfile: "lib/index.js",
    sourcemap: true,
    external: Object.keys(pkg.dependencies ?? {}),
    logLevel: "info",
});

if (process.argv.includes("--watch")) {
    await ctx.watch();

    console.log("Watching Cloud Functions...");
} else {
    await ctx.rebuild();
    await ctx.dispose();

    console.log("Cloud Functions build completed.");
}
