// Geoplanetical - Tech Descriptions. A script for the game's main page (renderer/index.html), never for its workers:
// when the research panel shows a technology, it keeps that technology's description right under its name, in the
// game's caption style set in italic and the game's light steel blue (style E), and in the game's
// language. Self-contained: no imports, no network, no code built at run time, no
// storage, nothing in the simulation or saves. Safe to run at any time from document start, and to run twice (the
// second run does nothing). Built into mod/geoplanetical-tech-flavor/descriptions.js by tools/build-mod.mjs, which
// fills in the texts (flavor/locales/*.json) and the version.
(() => {
  const GUARD = 'geoplanetical-tech-flavor:descriptions';   // global flag, named with the mod id
  const MARK = 'data-geoplanetical-tech-flavor';            // attribute on the captions this script owns
  const COLOR = 'var(--steel-2, #abc1d8)';                  // caption colour, style E (fallback: the game's value)
  if (window.top !== window || !/\/renderer\/index\.html$/i.test(location.pathname) || GUARD in globalThis) return;
  const TEXT = __GEOFLAV_TEXT__;          // { language code: { technology id: text } }; English is complete
  const VERSION = __GEOFLAV_VERSION__;

  // The game's language: from the game's own interface handle (window.__geo, set when the menu mounts) where the script
  // shares the game's JavaScript, else from <html lang>, which the game sets to the same value at start and on every
  // language change (the Mod Loader runs page scripts in an isolated world that sees the page but not window.__geo).
  const locale = () => {
    try { return String(globalThis.__geo?.i18n?.getLocale?.() || document.documentElement?.lang || 'en'); } catch { return 'en'; }
  };

  // Keys as in tools/check-locale.mjs: the exact id, else the shared equipment-type key (military.fighter.g5 ->
  // military.fighter). For each key in that order, the game's language, else its base language (pt-BR -> pt), else
  // English, entry by entry.
  const lookup = (id, code) => {
    for (const key of [id, id.replace(/\.g\d+$/, '')]) {
      for (const lang of [code, code.split('-')[0], 'en']) {
        const text = TEXT[lang]?.[key];
        if (typeof text === 'string' && text) return text;
      }
    }
    return null;
  };

  // One caption after each technology head the panel shows. Writes only when something differs, so the observer's
  // reaction to its own change finds nothing to do and stops. The caption is looked for among the head's following
  // siblings up to the next head, not only right after it: another mod may put its own element there, and re-inserting
  // ours each time would make both grow without end. Another mod (GeoResearch) shows its own text for a technology in a
  // `.grs-about` paragraph after the head: where that paragraph holds text, this caption steps aside.
  const sync = () => {
    const code = locale();
    for (const head of document.querySelectorAll('.techlab-dossier-head[data-tech-detail-node]')) {
      const mine = [];
      let other = false;
      for (let el = head.nextElementSibling; el; el = el.nextElementSibling) {
        if (el.classList && el.classList.contains('techlab-dossier-head') && el.hasAttribute('data-tech-detail-node')) break;
        if (el.hasAttribute(MARK)) mine.push(el);
        else if (el.classList && el.classList.contains('grs-about') && (el.textContent || '').trim()) other = true;
      }
      for (const extra of mine.slice(1)) extra.remove();
      let caption = mine[0] || null;
      const text = other ? null : lookup(head.getAttribute('data-tech-detail-node') || '', code);
      if (!text) {
        if (caption) caption.remove();
        continue;
      }
      if (!caption) {
        caption = document.createElement('p');
        caption.className = 'techlab-caption';
        caption.setAttribute(MARK, '');
        head.after(caption);
      }
      // Style E: the game's own --steel-2 token (its colour-blind palettes redefine it), italic. Checked on every pass,
      // so a caption this script finds already in place gets it too; style changes do not wake the observer.
      if (caption.style.color !== COLOR) caption.style.color = COLOR;
      if (caption.style.fontStyle !== 'italic') caption.style.fontStyle = 'italic';
      if (caption.textContent !== text) caption.textContent = text;
    }
  };

  const start = () => {
    // lang too: a language change that redraws nothing still changes the captions.
    new MutationObserver(sync).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['lang'] });
    sync();
  };
  Object.defineProperty(globalThis, GUARD, { value: Object.freeze({ version: VERSION, lookup }), enumerable: false });
  if (document.documentElement) start();
  else document.addEventListener('DOMContentLoaded', start, { once: true });
})();
