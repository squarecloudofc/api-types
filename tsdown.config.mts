import { defineConfig } from "tsdown";

// Each source file builds next to itself as .js (CJS), .mjs (ESM) and .d.ts,
// the paths the package.json exports map and files list point at.
const output =
	"{{common,payloads,rest}/**/*,utils,v*}.{js,mjs,js.map,mjs.map,d.ts,d.mts}";

export default defineConfig({
	entry: ["{common,payloads,rest}/**/*.ts", "utils.ts", "v2.ts", "!**/*.d.ts"],
	outDir: ".",
	format: ["cjs", "esm"],
	unbundle: true,
	fixedExtension: false,
	sourcemap: true,
	// Mark CJS output with __esModule, as the previous build did, for interop
	outputOptions: { esModule: true },
	// The output sits next to the sources, so clean only what a build emits
	clean: [output],
});
