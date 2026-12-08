// Checks the page script without the game: builds it from the real texts (and from a small test table), runs it in a vm
// with a minimal stand-in for the page (only what the script touches), and checks what it puts on the "screen".
// Usage (from the repo root): node tools/test-descriptions.mjs
import fs from 'node:fs';
import path from 'node:path';
import { Script, createContext } from 'node:vm';
import { render, readLocales } from './build-mod.mjs';

const root = process.cwd();
const template = fs.readFileSync(path.join(root, 'src/descriptions.js'), 'utf8');
const real = readLocales(root);
const GUARD = 'geoplanetical-tech-flavor:descriptions';
let failed = 0;
const check = (name, ok, detail = '') => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : `  ${detail}`}`);
  if (!ok) failed++;
};

// ---- a minimal page: elements with attributes, children, siblings and textContent; a manual MutationObserver.
// `domWrites` counts every change to the page (insert, remove, text), so a test can show that a pass changes nothing.
let domWrites = 0;
class El {
  constructor(tag) { this.tagName = tag.toUpperCase(); this.attrs = new Map(); this.children = []; this.parent = null; this.className = ''; this._text = ''; this.style = {}; }
  setAttribute(k, v) { this.attrs.set(k, String(v)); }
  getAttribute(k) { return this.attrs.has(k) ? this.attrs.get(k) : null; }
  hasAttribute(k) { return this.attrs.has(k); }
  get classList() { return { contains: c => this.className.split(' ').includes(c) }; }
  get textContent() { return this._text; }
  set textContent(v) { this._text = String(v); this.textWrites = (this.textWrites || 0) + 1; domWrites++; }
  get nextElementSibling() { const s = this.parent?.children; return s ? s[s.indexOf(this) + 1] ?? null : null; }
  append(...els) { for (const e of els) { e.parent = this; this.children.push(e); domWrites++; } }
  after(e) { const s = this.parent.children; e.parent = this.parent; s.splice(s.indexOf(this) + 1, 0, e); domWrites++; }
  remove() { const s = this.parent?.children; if (s) s.splice(s.indexOf(this), 1); this.parent = null; domWrites++; }
  *walk() { for (const c of this.children) { yield c; yield* c.walk(); } }
}
function page({ locale = 'en', path: p = '/game/resources/app.asar/renderer/index.html' } = {}) {
  const html = new El('html');
  const observers = [];
  const document = {
    documentElement: html,
    createElement: t => new El(t),
    querySelectorAll: sel => {
      if (sel !== '.techlab-dossier-head[data-tech-detail-node]') throw new Error(`unexpected selector ${sel}`);
      return [...html.walk()].filter(e => e.className.split(' ').includes('techlab-dossier-head') && e.hasAttribute('data-tech-detail-node'));
    },
    addEventListener: () => { throw new Error('documentElement exists: no DOMContentLoaded wait expected'); },
  };
  const g = { document, location: { pathname: p }, MutationObserver: class { constructor(cb) { this.cb = cb; } observe(target, opts) { observers.push({ cb: this.cb, target, opts }); } },
    __geo: { i18n: { getLocale: () => locale } } };
  g.window = g; g.top = g; g.globalThis = g;
  const ctx = createContext(g);
  return { g, ctx, html, observers, mutate: () => observers.forEach(o => o.cb([])) };
}
const head = id => { const d = new El('div'); d.className = 'techlab-dossier-head'; d.setAttribute('data-tech-detail-node', id); return d; };
const panel = (html, id) => { const col = new El('div'); const h = head(id); const s = new El('section'); col.append(h, s); html.append(col); return { col, h, s }; };
const run = (source, pg) => new Script(source, { filename: 'descriptions.js' }).runInContext(pg.ctx);
const captionAfter = h => { const n = h.nextElementSibling; return n && n.hasAttribute('data-geoplanetical-tech-flavor') ? n : null; };

// ---- what the script may not do (its code only: the texts are JSON data inside it). Compiling it as a classic
// script (vm.Script below) already rejects module syntax such as import/export.
{
  // (comments stripped: a word in a comment is not a call)
  const code = template.replace('__GEOFLAV_TEXT__', '{}').replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|\s)\/\/.*$/gm, '$1');
  const banned = [
    [/\bimport\b|\brequire\b/, 'loading other code'],
    [/\bfetch\b|XMLHttpRequest|WebSocket|EventSource|sendBeacon|importScripts|\bImage\b|serviceWorker/, 'the network'],
    [/\beval\b|\bFunction\b|\.constructor\b/, 'code built at run time'],
    [/localStorage|sessionStorage|indexedDB|cookie|caches\b/, 'storage'],
    [/\bWorker\b|postMessage|SharedArrayBuffer/, 'workers or the simulation'],
    [/setTimeout|setInterval|requestAnimationFrame/, 'timers'],
    // (any bracket followed by a quote; the observer's one array literal is the only exception)
    [/\[\s*['"`]/, 'property access by a quoted name (hides a name from this check)', code.replace("attributeFilter: ['lang']", '')],
  ].filter(([re, , text = code]) => re.test(text)).map(([, what]) => what);
  check('the script uses no imports, network, eval, storage, workers or timers', banned.length === 0, banned.join(', '));
  const created = [...code.matchAll(/createElement\s*\(\s*([^)]*)\)/g)].map(m => m[1].trim());
  check("the only element it creates is a paragraph ('p')", created.length > 0 && created.every(a => a === "'p'"), created.join(' '));
  check('the guard and the caption marker are named with the mod id', code.includes(`'${GUARD}'`) && code.includes("'data-geoplanetical-tech-flavor'"));
}

// ---- the real build
const built = render(template, real, '0.0.0-test');
check('builds from the real texts and compiles', typeof built === 'string' && built.length > 1000);

{
  const pg = page();
  const { h, s } = panel(pg.html, 'industry.industrial_robotics');
  run(built, pg);
  const c = captionAfter(h);
  check('caption added right after the technology head', !!c && h.nextElementSibling === c && c.nextElementSibling === s);
  check('caption uses the game caption style', c?.className === 'techlab-caption' && c?.tagName === 'P');
  check('caption is style E: italic, in the game --steel-2 colour', c?.style.fontStyle === 'italic' && c?.style.color === 'var(--steel-2, #abc1d8)', JSON.stringify(c?.style));
  check('caption shows the English text', c?.textContent === real.en['industry.industrial_robotics'], c?.textContent);
  check('observes the whole page for changes, and the language attribute', pg.observers.length === 1 && pg.observers[0].target === pg.html &&
    pg.observers[0].opts.subtree === true && pg.observers[0].opts.childList === true && pg.observers[0].opts.attributeFilter?.includes('lang'));
  const writes = c.textWrites;
  pg.mutate(); pg.mutate();
  check('a second pass adds nothing and rewrites nothing', pg.html.children[0].children.length === 3 && c.textWrites === writes);

  // the game re-renders the panel for another technology (new head, old caption gone with the old column)
  pg.html.children.length = 0;
  const p2 = panel(pg.html, 'military.fighter.g5');
  pg.mutate();
  check('equipment generation shows the shared type text', captionAfter(p2.h)?.textContent === real.en['military.fighter'], captionAfter(p2.h)?.textContent);

  // the head now names a technology with no text: a stale caption is removed
  p2.h.setAttribute('data-tech-detail-node', 'no.such.technology');
  pg.mutate();
  check('unknown technology: no caption, stale one removed', captionAfter(p2.h) === null && p2.col.children.length === 2);

  // a caption already marked as ours but without style E (left by an older version): restyled, not duplicated
  const p3 = panel(pg.html, 'industry.industrial_robotics');
  const old = new El('p'); old.className = 'techlab-caption'; old.setAttribute('data-geoplanetical-tech-flavor', ''); old.textContent = 'Old.';
  p3.h.after(old);
  pg.mutate();
  check('a caption already in place is reused and gets style E', captionAfter(p3.h) === old && old.style.fontStyle === 'italic' &&
    old.style.color === 'var(--steel-2, #abc1d8)' && old.textContent === real.en['industry.industrial_robotics'] && p3.col.children.length === 3,
    JSON.stringify(old.style));
  check('exposes version and lookup, not enumerable', pg.g[GUARD]?.version === '0.0.0-test' && !Object.keys(pg.g).includes(GUARD));
  run(built, pg);
  check('a second injection does nothing', pg.observers.length === 1);
}

// ---- languages, with a small table
const TABLE = { en: { 'a.one': 'One.', 'a.two': 'Two.', 'military.mbt': 'Tanks.' }, fr: { 'a.one': 'Un.' }, pt: { 'a.one': 'Um.' } };
const small = render(template, TABLE, '1');

// ---- other mods next to the head. GeoResearch (F16: its run()): for each head, keeps a `p.grs-about[data-id]` with its
// text right after the head, else inserts one there. Replayed here as written, run after each of our passes; settled
// means a further round of both changes nothing on the page.
{
  const about = { 'a.one': 'GR one.' };
  const grs = pg => {
    for (const h of pg.g.document.querySelectorAll('.techlab-dossier-head[data-tech-detail-node]')) {
      const id = h.getAttribute('data-tech-detail-node'), t = about[id] || null, n = h.nextElementSibling;
      if (n && n.classList.contains('grs-about')) { if (n.getAttribute('data-id') === id && t) continue; n.remove(); }
      if (!t) continue;
      const p = new El('p'); p.className = 'grs-about'; p.setAttribute('data-id', id); p.textContent = t; h.after(p);
    }
  };
  const ours = col => col.children.filter(e => e.hasAttribute('data-geoplanetical-tech-flavor'));
  const grsOf = col => col.children.filter(e => e.className === 'grs-about');
  const rounds = (pg, n = 20) => { for (let i = 0; i < n; i++) { grs(pg); pg.mutate(); } };
  const settled = pg => { const w = domWrites; grs(pg); pg.mutate(); return domWrites === w; };

  // (a) ours first, GeoResearch after: ours steps aside, one GeoResearch text, nothing grows
  let pg = page();
  let p = panel(pg.html, 'a.one');
  run(small, pg);
  const first = !!captionAfter(p.h);
  rounds(pg);
  check('GeoResearch arriving after our caption: ours steps aside, one text, the page settles',
    first && ours(p.col).length === 0 && grsOf(p.col).length === 1 && p.col.children.length === 3 && settled(pg), p.col.children.map(e => e.className).join(','));

  // (b) GeoResearch first: ours inserts nothing
  pg = page();
  p = panel(pg.html, 'a.one');
  grs(pg);
  run(small, pg);
  rounds(pg);
  check('GeoResearch already showing: no caption of ours', ours(p.col).length === 0 && grsOf(p.col).length === 1 && p.col.children.length === 3 && settled(pg));

  // (c) a technology GeoResearch has no text for: ours shows, GeoResearch inserts nothing, stable
  pg = page();
  p = panel(pg.html, 'a.two');
  run(small, pg);
  rounds(pg);
  check('a technology without GeoResearch text keeps our caption', ours(p.col).length === 1 && ours(p.col)[0].textContent === 'Two.' &&
    grsOf(p.col).length === 0 && p.col.children.length === 3 && settled(pg));

  // (d) GeoResearch removed (its paragraph gone): ours comes back
  pg = page();
  p = panel(pg.html, 'a.one');
  grs(pg);
  run(small, pg);
  const absent = ours(p.col).length === 0;
  grsOf(p.col)[0].remove();
  pg.mutate();
  check('GeoResearch text gone: our caption comes back', absent && captionAfter(p.h)?.textContent === 'One.' && p.col.children.length === 3);

  // (d2) an empty GeoResearch paragraph does not hide our caption
  pg = page();
  p = panel(pg.html, 'a.one');
  const empty = new El('p'); empty.className = 'grs-about'; empty.setAttribute('data-id', 'a.one'); p.h.after(empty);
  run(small, pg);
  check('an empty GeoResearch paragraph does not hide our caption', ours(p.col).length === 1 && ours(p.col)[0].textContent === 'One.');

  // (d3) an element that is not a head but carries a technology id does not end the scan
  pg = page();
  p = panel(pg.html, 'a.one');
  run(small, pg);
  const tagged = new El('button'); tagged.className = 'techlab-path'; tagged.setAttribute('data-tech-detail-node', 'a.two'); p.h.after(tagged);
  pg.mutate(); pg.mutate();
  check('a non-head element with a technology id does not end the scan', ours(p.col).length === 1 && p.col.children.length === 4);

  // (e) some other mod's element between the head and our caption: ours kept where it is, not duplicated
  pg = page();
  p = panel(pg.html, 'a.one');
  run(small, pg);
  const c = captionAfter(p.h);
  const foreign = new El('div'); foreign.className = 'someone-else'; p.h.after(foreign);
  for (let i = 0; i < 5; i++) { pg.mutate(); if (p.h.nextElementSibling !== foreign) { p.col.children.splice(p.col.children.indexOf(foreign), 1); p.h.after(foreign); } }
  check('another element between the head and our caption: ours kept, not duplicated', ours(p.col).length === 1 && ours(p.col)[0] === c &&
    p.col.children.length === 4);

  // (f) a pile of our captions left by 0.4.1 next to GeoResearch: cleaned up; a sibling panel's caption untouched
  pg = page();
  const col = new El('div'); pg.html.append(col);
  const h1 = head('a.two'), h2 = head('a.one'), s1 = new El('section');
  const mk = t => { const e = new El('p'); e.className = 'techlab-caption'; e.setAttribute('data-geoplanetical-tech-flavor', ''); e.textContent = t; return e; };
  const h3 = head('a.two'), g3 = new El('p'); g3.className = 'grs-about'; g3.setAttribute('data-id', 'a.two'); g3.textContent = 'GR two.';
  col.append(h1, mk('Two.'), mk('Two.'), mk('Two.'), s1, h2, h3, g3);
  run(small, pg);
  const at = e => col.children.indexOf(e);
  check('extra captions of ours are removed; a following head and its GeoResearch text are not crossed',
    ours(col).length === 2 && at(ours(col)[0]) === at(h1) + 1 && ours(col)[0].textContent === 'Two.' &&
    col.children[at(h2) + 1]?.textContent === 'One.' && col.children[at(h3) + 1] === g3, col.children.map(e => e.className).join(','));
}
for (const [locale, id, want, name] of [
  ['fr', 'a.one', 'Un.', 'game language used when it has the text'],
  ['fr', 'a.two', 'Two.', 'English for an entry the language lacks'],
  ['pt-BR', 'a.one', 'Um.', 'base language when the regional one has no file'],
  ['ja', 'military.mbt.g4', 'Tanks.', 'English shared type text for a language with no file'],
]) {
  const pg = page({ locale });
  const { h } = panel(pg.html, id);
  run(small, pg);
  check(`${name} (${locale}, ${id})`, captionAfter(h)?.textContent === want, captionAfter(h)?.textContent);
}
{
  const pg = page();
  pg.g.__geo = undefined;
  const { h } = panel(pg.html, 'a.one');
  run(small, pg);
  check('English before the game exposes its language', captionAfter(h)?.textContent === 'One.');
}
{
  // the Mod Loader's isolated world: no window.__geo, the language from <html lang> (static "en" until the game sets it)
  const pg = page();
  pg.g.__geo = undefined;
  pg.html.lang = 'en';
  const { h } = panel(pg.html, 'a.one');
  run(small, pg);
  const before = captionAfter(h)?.textContent;
  pg.html.lang = 'fr';
  pg.mutate();
  check('without the game handle: language from <html lang>, and follows a change', before === 'One.' && captionAfter(h)?.textContent === 'Un.',
    `${before} / ${captionAfter(h)?.textContent}`);
}
{
  const pg = page({ path: '/game/elsewhere/other.html' });
  panel(pg.html, 'a.one');
  run(small, pg);
  check('does nothing outside the game page', pg.observers.length === 0 && !(GUARD in pg.g));
}
{
  const evil = render(template, { en: { 'a.one': '<img src=x onerror=alert(1)>' } }, '1');
  const pg = page();
  const { h } = panel(pg.html, 'a.one');
  run(evil, pg);
  check('text is set as text, never as HTML', captionAfter(h)?.textContent === '<img src=x onerror=alert(1)>' && captionAfter(h).children.length === 0);
}
{
  const out = render(template, { en: { x: '__GEOFLAV_TEXT__ and __GEOFLAV_VERSION__' } }, '9.9.9');
  check('a text containing a placeholder is not filled in', out.includes('"__GEOFLAV_TEXT__ and __GEOFLAV_VERSION__"'));
  let threw = '';
  try { render('no placeholders', {}, '1'); } catch (e) { threw = e.message; }
  check('a template without its placeholders is refused', /exactly once/.test(threw));
}
{
  // injected before the page has an <html> element (new-document injection): starts on DOMContentLoaded
  const pg = page();
  const root = pg.html;
  let waiting = null;
  pg.g.document.documentElement = null;
  pg.g.document.addEventListener = (ev, fn, opts) => { if (ev === 'DOMContentLoaded' && opts?.once) waiting = fn; };
  run(small, pg);
  const early = pg.observers.length === 0 && typeof waiting === 'function';
  pg.g.document.documentElement = root;
  const { h } = panel(root, 'a.one');
  waiting?.();
  check('before the page exists: waits, then starts on DOMContentLoaded', early && pg.observers.length === 1 && captionAfter(h)?.textContent === 'One.');
}
{
  const pg = page();
  pg.g.top = {};
  panel(pg.html, 'a.one');
  run(small, pg);
  check('does nothing inside a sub-frame', pg.observers.length === 0 && !(GUARD in pg.g));
}
{
  const pg = page({ locale: 'fr' });
  const both = render(template, { en: { 'military.mbt.g4': 'Exact.', 'military.mbt': 'Shared.' }, fr: { 'military.mbt': 'Commun.' } }, '1');
  const { h } = panel(pg.html, 'military.mbt.g4');
  run(both, pg);
  check('an exact entry in English beats a shared one in the game language', captionAfter(h)?.textContent === 'Exact.', captionAfter(h)?.textContent);
}
{
  const shipped = path.join(root, 'mod/geoplanetical-tech-flavor/descriptions.js');
  const { version } = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
  const same = fs.existsSync(shipped) && fs.readFileSync(shipped, 'utf8') === render(template, real, version);
  check('the built mod matches the current texts (else run node tools/build-mod.mjs)', same);
}
{
  // mod.json is what the Geoplanetical Mod Loader reads (mod format 2, its docs/mod-format.md): exactly these fields (an
  // unknown one lists the mod as broken), builds equal to tools/TESTED_BUILDS including the current game build, and the
  // one page script within the loader's limits (UTF-8, at most 2 MB, parses as the body of a function).
  const dir = path.join(root, 'mod/geoplanetical-tech-flavor');
  const listed = fs.readFileSync(path.join(root, 'tools/TESTED_BUILDS'), 'utf8').split(/\r?\n/).map(s => s.trim()).filter(Boolean);
  const pinned = fs.readFileSync(path.join(root, 'tools/GAME_BUILD'), 'utf8').trim();
  const manifest = JSON.parse(fs.readFileSync(path.join(dir, 'mod.json'), 'utf8'));
  const { version } = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
  check('mod.json has the format-2 page-script fields only',
    JSON.stringify(Object.keys(manifest)) === JSON.stringify(['id', 'name', 'version', 'description', 'format', 'builds', 'scripts']) &&
    manifest.id === 'geoplanetical-tech-flavor' && manifest.name === 'Geoplanetical - Tech Descriptions' && manifest.version === version &&
    manifest.format === 2 && JSON.stringify(manifest.scripts) === '["descriptions.js"]', JSON.stringify(manifest));
  check('mod.json builds equals tools/TESTED_BUILDS, which is tools/GAME_BUILD only (else run node tools/build-mod.mjs)',
    JSON.stringify(manifest.builds) === JSON.stringify(listed) && JSON.stringify(listed) === JSON.stringify([pinned]), JSON.stringify(manifest.builds));
  const bytes = fs.readFileSync(path.join(dir, 'descriptions.js'));
  let body = '';
  try { new Script(`(function(){${new TextDecoder('utf-8', { fatal: true }).decode(bytes)}\n})`); body = 'ok'; } catch (e) { body = e.message; }
  check('the page script is UTF-8, at most 2 MB, and parses as the body of a function', bytes.length <= 2 * 1024 * 1024 && body === 'ok', `${bytes.length} bytes, ${body}`);
  check('the mod folder holds only mod.json and the page script', JSON.stringify(fs.readdirSync(dir).sort()) === '["descriptions.js","mod.json"]',
    fs.readdirSync(dir).join(' '));
}

console.log(failed ? `\n${failed} FAILED` : '\nall passed');
process.exit(failed ? 1 : 0);
