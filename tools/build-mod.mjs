// Builds the mod folder from the texts: mod/geoplanetical-tech-flavor/descriptions.js (src/descriptions.js with every
// flavor/locales/*.json filled in) and mod.json, the Geoplanetical Mod Loader's manifest (mod format 2: one page script,
// no patches; the loader's docs/mod-format.md). Refuses to build when the catalog is not for tools/GAME_BUILD, when
// tools/TESTED_BUILDS is not exactly that build (rule 24: the pinned build only), when the English file does not cover every technology of that build, or
// when any locale file has keys check-locale.mjs would reject.
// Usage (from the repo root): node tools/build-mod.mjs
import fs from 'node:fs';
import path from 'node:path';
import { Script } from 'node:vm';
import { fileURLToPath } from 'node:url';

export const MOD_ID = 'geoplanetical-tech-flavor';
const PLACEHOLDER = /__GEOFLAV_(TEXT|VERSION)__/g;

// JSON with U+2028/U+2029 escaped, so the value reads the same in any JavaScript parser.
const SEPARATORS = new RegExp(`[${String.fromCharCode(0x2028, 0x2029)}]`, 'g');
const json = v => JSON.stringify(v).replace(SEPARATORS, c => `\\u${c.charCodeAt(0).toString(16)}`);

// The page script for `text` ({ lang: { id: text } }) and `version`. One pass, so a text that happens to contain a
// placeholder is never filled in; the result must compile.
export function render(template, text, version) {
  for (const name of ['TEXT', 'VERSION']) {
    if (template.split(`__GEOFLAV_${name}__`).length !== 2) throw new Error(`src/descriptions.js must contain __GEOFLAV_${name}__ exactly once`);
  }
  const parts = { TEXT: json(text), VERSION: json(version) };
  const source = template.replace(PLACEHOLDER, (_, name) => parts[name]);
  new Script(source, { filename: 'descriptions.js' });
  return source;
}

// Every locale file as { lang: { id: text } }, English first.
export function readLocales(root) {
  const dir = path.join(root, 'flavor/locales');
  const out = {};
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.json')).sort((a, b) => (a === 'en.json' ? -1 : b === 'en.json' ? 1 : a < b ? -1 : 1))) {
    out[f.slice(0, -5)] = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8').replace(/^﻿/, ''));
  }
  return out;
}

function main() {
  const root = process.cwd();
  const read = f => JSON.parse(fs.readFileSync(path.join(root, f), 'utf8'));
  const cat = read('data/tech-catalog.json');
  const { version } = read('package.json');
  const text = readLocales(root);
  if (!text.en) throw new Error('flavor/locales/en.json is missing');
  const pinned = fs.readFileSync(path.join(root, 'tools/GAME_BUILD'), 'utf8').trim();
  if (String(cat.build) !== pinned) throw new Error(`data/tech-catalog.json is for build ${cat.build}, tools/GAME_BUILD says ${pinned}: refresh the catalog for that build`);
  // The builds the mod is claimed to work on: each one's panel code and catalog were checked (tools/TESTED_BUILDS).
  const tested = fs.readFileSync(path.join(root, 'tools/TESTED_BUILDS'), 'utf8').split(/\r?\n/).map(s => s.trim()).filter(Boolean);
  const odd = tested.filter((b, i) => !/^\d+$/.test(b) || tested.indexOf(b) !== i);
  if (odd.length) throw new Error(`tools/TESTED_BUILDS: one Steam build number per line, no repeats (found ${odd.join(', ')})`);
  // Rule 24 (amended 2026-11-19): the mod claims the pinned build only; a pin move replaces the old build.
  if (tested.length !== 1 || tested[0] !== pinned) throw new Error(`tools/TESTED_BUILDS must hold the pinned build ${pinned} only (found ${tested.join(", ") || "none"}): check the research panel code of that build, then list it alone`);
  const typeKey = id => id.replace(/\.g\d+$/, '');
  const missing = [...new Set(cat.nodes.map(n => n.id))].filter(id => !text.en[id] && !text.en[typeKey(id)]);
  if (missing.length) throw new Error(`English text missing for ${missing.length} technologies of build ${cat.build}: ${missing.join(', ')}`);
  // The keys tools/check-locale.mjs accepts: a generation's own id only where English has it, else its type key.
  const known = new Set(cat.nodes.map(n => (n.id in text.en || !/\.g\d+$/.test(n.id)) ? n.id : typeKey(n.id)));
  for (const [lang, table] of Object.entries(text)) {
    const stale = Object.keys(table).filter(k => !known.has(k));
    if (stale.length) throw new Error(`flavor/locales/${lang}.json has text for ${stale.length} ids not in build ${cat.build}: ${stale.join(', ')} (node tools/check-locale.mjs ${lang})`);
  }

  const out = path.join(root, 'mod', MOD_ID);
  fs.mkdirSync(out, { recursive: true });
  const source = render(fs.readFileSync(path.join(root, 'src/descriptions.js'), 'utf8'), text, version);
  fs.writeFileSync(path.join(out, 'descriptions.js'), source);
  // builds: the loader runs the script only on a game whose installed build is listed.
  const manifest = {
    id: MOD_ID,
    name: 'Geoplanetical - Tech Descriptions',
    version,
    description: 'Adds a short description to every technology in the research panel: what it is and how it helps your country. Changes only what the screen shows, never the simulation.',
    format: 2,
    builds: tested,
    scripts: ['descriptions.js'],
  };
  fs.writeFileSync(path.join(out, 'mod.json'), JSON.stringify(manifest, null, 2) + '\n');
  console.log(`${out}: ${version}, ${Object.keys(text.en).length} English texts, languages ${Object.keys(text).join(' ')}, ` +
    `${Buffer.byteLength(source)} bytes, tested on build ${cat.build}`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
