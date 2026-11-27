// Plain-DOM error banner: the plugin cannot use the host's components
export function showError(el, message) {
  const banner = document.createElement('div');
  banner.style.cssText = 'display: flex; flex-direction: column; align-items: center; justify-content: center; '
    + 'height: 100%; padding: 16px; text-align: center; color: #b00020; font: 14px/1.4 sans-serif;';

  const messageEl = document.createElement('div');
  messageEl.textContent = message;
  const hintEl = document.createElement('div');
  hintEl.style.cssText = 'margin-top: 12px;';
  hintEl.textContent = 'See the browser console for details.';

  banner.append(messageEl, hintEl);
  el.replaceChildren(banner);
}
