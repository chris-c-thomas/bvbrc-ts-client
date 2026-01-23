import { defineConfig } from "tsup";

export default defineConfig({
	entry: ["src/index.ts", "src/types/index.ts"],
	format: ["esm"],
	dts: true,
	clean: true,
	sourcemap: true,
	target: "es2020",
	outDir: "dist",
	splitting: false,
	treeshake: true,
});
