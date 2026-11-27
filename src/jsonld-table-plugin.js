import tableCss from '@opengeospatial/jsonld-ui-utils/jsonld-ui-utils.css?raw';
import { showError } from './show-error.js';

const TYPE = 'application/ld+json';
const ROOT_CLASS = 'jsonld-table-plugin';
const STYLE_ID = 'jsonld-table-plugin-styles';

// The library uses generic class names, so its stylesheet is nested under this plugin's own root
const CSS = `
.${ROOT_CLASS} {
  height: 100%;
  overflow: auto;
  ${tableCss}
  /* A single scroll container, so that the horizontal scrollbar stays in view */
  .object-properties {
    overflow: visible;
  }
}
`;

function injectCss() {
  if (document.getElementById(STYLE_ID)) {
    return;
  }
  const style = document.createElement('style');
  style.id = STYLE_ID;
  style.textContent = CSS;
  document.head.appendChild(style);
}

let libraryPromise = null;

// Loaded on first render, so that registering the plugin costs next to nothing
function loadLibrary() {
  libraryPromise ??= import('@opengeospatial/jsonld-ui-utils');
  return libraryPromise;
}

// The document, if the text is a JSON object or array; null otherwise
function parseDocument(text) {
  try {
    const parsed = JSON.parse(text);
    return parsed !== null && typeof parsed === 'object' ? parsed : null;
  } catch {
    return null;
  }
}

async function fetchDocument(url) {
  const response = await fetch(url, { headers: { Accept: `${TYPE}, application/json` } });
  if (!response.ok) {
    throw new Error(`HTTP error ${response.status}`);
  }
  const document = parseDocument(await response.text());
  if (!document) {
    throw new Error('not a JSON-LD document');
  }
  return document;
}

/** @implements {import('@ogc/bblocks-viewer-plugin-types').ViewPluginInstance} */
export default class JsonLdTablePlugin {
  static supportedTypes = [TYPE];
  static viewName = 'JSON-LD table';
  static icon = 'mdi-table';

  constructor(candidates, context = {}) {
    this.candidates = candidates;
    this.viewerConfig = context.viewerConfig ?? {};
    this._candidate = null;
    this._document = null;
    this._el = null;
  }

  matches() {
    this._candidate = this.candidates.find(c => c.type === TYPE
      && (c.content === null ? !!c.url : parseDocument(c.content) !== null)) ?? null;
    return this._candidate !== null;
  }

  async render(el) {
    this._el = el;
    try {
      await this._mount(el);
    } catch (e) {
      console.error('JsonLdTablePlugin: rendering failed', e);
      if (this._el === el) {
        showError(el, `Failed to render this table view (${e.message}).`);
      }
    }
  }

  async _mount(el) {
    if (!this._candidate && !this.matches()) {
      return;
    }
    const { content, url } = this._candidate;
    const [library, doc] = await Promise.all([
      loadLibrary(),
      this._document ?? (content === null ? fetchDocument(url) : parseDocument(content)),
    ]);
    if (this._el !== el) {
      return; // torn down while loading
    }
    this._document = doc;

    injectCss();
    const root = document.createElement('div');
    root.className = ROOT_CLASS;
    library.createPropertiesTable(doc, root, { propertiesField: null });
    el.replaceChildren(root);

    const options = { baseUrl: url ?? undefined };
    const { bblocksFallbackRainbowInstances, bblocksFallbackSparqlEndpoints } = this.viewerConfig;
    if (bblocksFallbackRainbowInstances) {
      options.fallbackRainbowInstances = bblocksFallbackRainbowInstances;
    }
    if (bblocksFallbackSparqlEndpoints) {
      options.fallbackSparqlEndpoints = bblocksFallbackSparqlEndpoints;
    }
    // No context passed: the document's own @context entries are all that apply
    await library.augment(root, {}, options);
  }

  destroy(el) {
    el.replaceChildren();
    if (this._el === el) {
      this._el = null;
    }
  }
}
