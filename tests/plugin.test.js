// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import JsonLdTablePlugin from '../src/jsonld-table-plugin.js';

const URL = 'http://example.test/examples/doc.jsonld';
const DOC = { '@context': { name: 'urn:test:name' }, '@id': 'items/1', name: 'First' };

const candidate = (content, extra = {}) => ({
  type: 'application/ld+json', content, url: URL, label: 'JSON-LD', ...extra,
});
const plugin = (candidates, context) => new JsonLdTablePlugin(candidates, context);

async function render(instance) {
  const el = document.createElement('div');
  document.body.appendChild(el);
  await instance.render(el);
  return el;
}

beforeEach(() => {
  vi.stubGlobal('fetch', vi.fn(async () => new Response('', { status: 404 })));
  vi.spyOn(console, 'error').mockImplementation(() => {});
  vi.spyOn(console, 'warn').mockImplementation(() => {});
});
afterEach(() => {
  vi.unstubAllGlobals();
  document.body.innerHTML = '';
});

describe('matches', () => {
  it('only supports application/ld+json', () => {
    expect(JsonLdTablePlugin.supportedTypes).toEqual(['application/ld+json']);
    expect(plugin([candidate('{}', { type: 'application/json' })]).matches()).toBe(false);
  });

  it('accepts objects and arrays', () => {
    expect(plugin([candidate(JSON.stringify(DOC))]).matches()).toBe(true);
    expect(plugin([candidate(JSON.stringify([DOC]))]).matches()).toBe(true);
  });

  it('rejects invalid JSON and plain values', () => {
    expect(plugin([candidate('{nope')]).matches()).toBe(false);
    expect(plugin([candidate('42')]).matches()).toBe(false);
    expect(plugin([candidate('null')]).matches()).toBe(false);
  });

  it('accepts a snippet that has not been inlined, if it has a URL', () => {
    expect(plugin([candidate(null)]).matches()).toBe(true);
    expect(plugin([candidate(null, { url: null })]).matches()).toBe(false);
  });

  it('picks the JSON-LD candidate among others', () => {
    expect(plugin([candidate('a: b', { type: 'text/turtle' }), candidate('{}')]).matches()).toBe(true);
  });
});

describe('render', () => {
  it('shows the whole document, applying its own context and URL', async () => {
    const el = await render(plugin([candidate(JSON.stringify(DOC))]));
    const properties = Array.from(el.querySelectorAll('.object-property'), e => e.textContent);
    expect(properties).toEqual(['@id', 'name']);
    const uris = Array.from(el.querySelectorAll('[data-uri]'), e => e.getAttribute('data-uri'));
    expect(uris).toContain('urn:test:name');
    expect(uris).toContain('http://example.test/examples/items/1');
  });

  it('does not use the bblock ldContext', async () => {
    const fetch = vi.fn(async () => new Response('', { status: 404 }));
    vi.stubGlobal('fetch', fetch);
    const el = await render(plugin([candidate('{"other": 1}', { url: null })],
      { bblock: { ldContext: 'http://example.test/context.jsonld' } }));
    expect(el.querySelectorAll('[data-uri]')).toHaveLength(0);
    expect(fetch).not.toHaveBeenCalled();
  });

  it('fetches a snippet that has not been inlined', async () => {
    vi.stubGlobal('fetch', vi.fn(async url => url === URL
      ? new Response(JSON.stringify(DOC))
      : new Response('', { status: 404 })));
    const el = await render(plugin([candidate(null)]));
    expect(el.textContent).toContain('First');
  });

  it('shows an error if the snippet cannot be fetched', async () => {
    const el = await render(plugin([candidate(null)]));
    expect(el.textContent).toContain('Failed to render');
  });

  it('passes the fallback services of the viewer on to the lookups', async () => {
    const fetch = vi.fn(async () => new Response('', { status: 404 }));
    vi.stubGlobal('fetch', fetch);
    await render(plugin([candidate('{"@context": {"a": "urn:test:fallback"}, "a": 1}')],
      { viewerConfig: { bblocksFallbackSparqlEndpoints: 'http://sparql.test/query' } }));
    await vi.waitFor(() => expect(fetch.mock.calls.map(c => c[0])).toContain('http://sparql.test/query'));
  });

  it('renders again into another element, and cleans up', async () => {
    const instance = plugin([candidate(JSON.stringify(DOC))]);
    const first = await render(instance);
    instance.destroy(first);
    expect(first.childElementCount).toBe(0);
    const second = await render(instance);
    expect(second.querySelector('.object-table')).not.toBeNull();
  });

  it('does not render into an element destroyed while loading', async () => {
    const instance = plugin([candidate(JSON.stringify(DOC))]);
    const el = document.createElement('div');
    const rendering = instance.render(el);
    instance.destroy(el);
    await rendering;
    expect(el.childElementCount).toBe(0);
  });
});
