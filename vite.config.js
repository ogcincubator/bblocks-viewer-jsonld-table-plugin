import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';

const path = (relative) => fileURLToPath(new URL(relative, import.meta.url));

// TEMPORARY, until @opengeospatial/jsonld-ui-utils 0.5.0 is released: with JSONLD_UI_UTILS_LOCAL=1,
// build and test against the sibling checkout (run `yarn build` there first).
const localLibrary = process.env.JSONLD_UI_UTILS_LOCAL ? [
  {
    find: /^@opengeospatial\/jsonld-ui-utils\/jsonld-ui-utils\.css/,
    replacement: path('../jsonld-ui-utils/src/jsonld-ui-utils.css'),
  },
  {
    find: /^@opengeospatial\/jsonld-ui-utils$/,
    replacement: path('../jsonld-ui-utils/dist-local/index.esm.js'),
  },
] : [];

// Library build producing dist/index.js (named export: JsonLdTablePlugin) plus on-demand chunks
// for jsonld-ui-utils and its dependencies, only loaded when a table is first rendered. The whole
// dist/ directory must be deployed together.
export default defineConfig({
  resolve: { alias: localLibrary },
  server: localLibrary.length ? { fs: { allow: [path('.'), path('../jsonld-ui-utils')] } } : {},
  build: {
    minify: 'esbuild',
    lib: {
      entry: path('src/index.js'),
      formats: ['es'],
      fileName: () => 'index.js',
    },
  },
});
