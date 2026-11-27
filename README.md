# bblocks-viewer-jsonld-table-plugin

An opt-in [bblocks-viewer](https://github.com/opengeospatial/bblocks-viewer) view plugin showing
`application/ld+json` example snippets and transform outputs as semantically enhanced tables, using
[jsonld-ui-utils](https://github.com/ogcincubator/jsonld-ui-utils): property names and URIs are
resolved through the document's `@context`, linked, and labeled with data fetched from them (or from
the viewer's fallback RAINBOW instances and SPARQL endpoints).

Only the document is used: its own `@context` entries apply, not the building block's `ldContext`.
Relative references are resolved against the snippet's URL. Very large documents are cut off at 15
nesting levels and 100 entries per object or array.

## Declaring in a register

```yaml
# bblocks-config.yaml
viewer:
  view-plugins:
    - url: https://cdn.jsdelivr.net/gh/ogcincubator/bblocks-viewer-jsonld-table-plugin@dist/index.js
      export: JsonLdTablePlugin
```

## Development

```bash
npm install
npm test
npm run typecheck
npm run build   # dist/index.js plus on-demand chunks; deploy the whole directory
```

Until jsonld-ui-utils 0.5.0 is released, tests and builds need a sibling checkout of it, built with
`yarn build`, and `JSONLD_UI_UTILS_LOCAL=1` in the environment.
