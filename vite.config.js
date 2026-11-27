import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';

const path = (relative) => fileURLToPath(new URL(relative, import.meta.url));

// Library build producing dist/index.js (named export: JsonLdTablePlugin) plus on-demand chunks
// for jsonld-ui-utils and its dependencies, only loaded when a table is first rendered. The whole
// dist/ directory must be deployed together.
export default defineConfig({
  build: {
    minify: 'esbuild',
    lib: {
      entry: path('src/index.js'),
      formats: ['es'],
      fileName: () => 'index.js',
    },
  },
});
