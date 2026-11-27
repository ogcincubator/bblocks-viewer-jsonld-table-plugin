var y = Object.defineProperty;
var g = (e, n, t) => n in e ? y(e, n, { enumerable: !0, configurable: !0, writable: !0, value: t }) : e[n] = t;
var l = (e, n, t) => g(e, typeof n != "symbol" ? n + "" : n, t);
const w = `.object-properties {
  width: 100%;
  overflow: auto;
}

.object-table {
  border-collapse: collapse;
  font-size: 0.8rem;
  width: 100%;
}

.object-table th {
  text-align: left;
  padding: 4px 8px;
  border-bottom: 2px solid #ccc;
  white-space: nowrap;
}

.object-property,
.object-value {
  padding: 3px 8px;
  vertical-align: top;
}

.object-property {
  white-space: nowrap;
  font-weight: 500;
  color: #555;
}

.object-table tr:nth-child(odd) > td {
  background-color: rgba(0, 0, 0, 0.03);
}

.resource-loading {
  opacity: 0.5;
}

.resource-link {
  color: #0066cc;
}

.resource-error {
  color: #cc0000;
}

.array-table {
  border-collapse: collapse;
  width: 100%;
}

.array-value {
  padding: 3px 0;
  vertical-align: top;
}

.array-table > tbody > tr + tr > .array-value {
  border-top: 1px solid #ddd;
}

.literal-language,
.literal-datatype {
  margin-left: 0.5em;
  font-size: 0.85em;
  color: #777;
}

.truncated-cell {
  padding: 3px 8px;
}

.truncated-value {
  font-style: italic;
  color: #777;
}
`;
function x(e, n) {
  const t = document.createElement("div");
  t.style.cssText = "display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; padding: 16px; text-align: center; color: #b00020; font: 14px/1.4 sans-serif;";
  const r = document.createElement("div");
  r.textContent = n;
  const o = document.createElement("div");
  o.style.cssText = "margin-top: 12px;", o.textContent = "See the browser console for details.", t.append(r, o), e.replaceChildren(t);
}
const s = "application/ld+json", f = "jsonld-table-plugin", b = "jsonld-table-plugin-styles", v = `
.${f} {
  height: 100%;
  overflow: auto;
  ${w}
  /* A single scroll container, so that the horizontal scrollbar stays in view */
  .object-properties {
    overflow: visible;
  }
}
`;
function _() {
  if (document.getElementById(b))
    return;
  const e = document.createElement("style");
  e.id = b, e.textContent = v, document.head.appendChild(e);
}
let m = null;
function j() {
  return m ?? (m = import("./index.esm-DSIv28Ey.js")), m;
}
function d(e) {
  try {
    const n = JSON.parse(e);
    return n !== null && typeof n == "object" ? n : null;
  } catch {
    return null;
  }
}
async function E(e) {
  const n = await fetch(e, { headers: { Accept: `${s}, application/json` } });
  if (!n.ok)
    throw new Error(`HTTP error ${n.status}`);
  const t = d(await n.text());
  if (!t)
    throw new Error("not a JSON-LD document");
  return t;
}
class c {
  constructor(n, t = {}) {
    this.candidates = n, this.viewerConfig = t.viewerConfig ?? {}, this._candidate = null, this._document = null, this._el = null;
  }
  matches() {
    return this._candidate = this.candidates.find((n) => n.type === s && (n.content === null ? !!n.url : d(n.content) !== null)) ?? null, this._candidate !== null;
  }
  async render(n) {
    this._el = n;
    try {
      await this._mount(n);
    } catch (t) {
      console.error("JsonLdTablePlugin: rendering failed", t), this._el === n && x(n, `Failed to render this table view (${t.message}).`);
    }
  }
  async _mount(n) {
    if (!this._candidate && !this.matches())
      return;
    const { content: t, url: r } = this._candidate, [o, p] = await Promise.all([
      j(),
      this._document ?? (t === null ? E(r) : d(t))
    ]);
    if (this._el !== n)
      return;
    this._document = p, _();
    const a = document.createElement("div");
    a.className = f, o.createPropertiesTable(p, a, { propertiesField: null }), n.replaceChildren(a);
    const i = { baseUrl: r ?? void 0 }, { bblocksFallbackRainbowInstances: u, bblocksFallbackSparqlEndpoints: h } = this.viewerConfig;
    u && (i.fallbackRainbowInstances = u), h && (i.fallbackSparqlEndpoints = h), await o.augment(a, {}, i);
  }
  destroy(n) {
    n.replaceChildren(), this._el === n && (this._el = null);
  }
}
l(c, "supportedTypes", [s]), l(c, "viewName", "JSON-LD table"), l(c, "icon", "mdi-table");
export {
  c as JsonLdTablePlugin
};
