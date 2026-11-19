// Checks a flavor-text translation against the English file (and, for English, against the game's technology catalog).
// Usage (from the repo root): node tools/check-locale.mjs <lang> [--todo]
//   <lang>   a game language code: cs de el en es fr hu id it ja ko nl pl pt-BR ru th tr uk zh-Hans
//   --todo   also print every missing or still-English entry with its English name and text, ready to translate
// Exit code 1 when keys are missing, unknown or empty; warnings alone exit 0.
import fs from 'node:fs';
import path from 'node:path';

const LANGS = ['cs', 'de', 'el', 'en', 'es', 'fr', 'hu', 'id', 'it', 'ja', 'ko', 'nl', 'pl', 'pt-BR', 'ru', 'th', 'tr', 'uk', 'zh-Hans'];
const root = process.cwd();
const lang = process.argv[2];
const todo = process.argv.includes('--todo');
if (!LANGS.includes(lang)) {
  console.error(`Usage: node tools/check-locale.mjs <lang> [--todo]\nLanguage codes: ${LANGS.join(' ')}`);
  process.exit(2);
}

function load(file) {
  const p = path.join(root, file);
  if (!fs.existsSync(p)) { console.error(`Not found: ${file}`); process.exit(2); }
  try { return JSON.parse(fs.readFileSync(p, 'utf8').replace(/^﻿/, '')); }
  catch (e) { console.error(`${file} is not valid JSON: ${e.message}`); process.exit(2); }
}

const cat = load('data/tech-catalog.json');
const en = load('flavor/locales/en.json');
const file = `flavor/locales/${lang}.json`;
const tr = lang === 'en' ? en : load(file);

// Same lookup the mod uses: the exact technology id, else the shared equipment-type key (military.fighter.g5 -> military.fighter).
const typeKey = id => id.replace(/\.g\d+$/, '');
const expected = [...new Set(cat.nodes.map(n => (n.id in en || !/\.g\d+$/.test(n.id)) ? n.id : typeKey(n.id)))];
const names = {};
for (const n of cat.nodes) { names[n.id] = n.name.en; names[typeKey(n.id)] ??= n.name.en.split(' · ')[0]; }

const errors = [], warnings = [];
const missing = expected.filter(k => !(k in tr));
const unknown = Object.keys(tr).filter(k => !expected.includes(k));
const empty = Object.keys(tr).filter(k => typeof tr[k] !== 'string' || !tr[k].trim());
if (missing.length) errors.push(`${missing.length} missing: ${missing.join(', ')}`);
if (unknown.length) errors.push(`${unknown.length} not in the game (typo, or removed by a game update): ${unknown.join(', ')}`);
if (empty.length) errors.push(`${empty.length} empty: ${empty.join(', ')}`);

const same = lang === 'en' ? [] : Object.keys(tr).filter(k => tr[k] === en[k]);
if (same.length) warnings.push(`${same.length} identical to English (not translated yet?): ${same.join(', ')}`);
const long = Object.keys(tr).filter(k => typeof tr[k] === 'string' && (tr[k].match(/[.!?。！？](\s|$)/g) || []).length > 3);
if (long.length) warnings.push(`${long.length} longer than three sentences: ${long.join(', ')}`);

console.log(`${file}: ${Object.keys(tr).length} entries, ${expected.length} expected`);
for (const e of errors) console.log('ERROR   ' + e);
for (const w of warnings) console.log('WARNING ' + w);
if (!errors.length && !warnings.length) console.log('OK');

// Missing entries and entries still in English: a translator who starts from a copy of en.json has only the second kind.
const pending = [...missing, ...same];
if (todo && pending.length) {
  console.log(`\nTo translate (${pending.length}):`);
  for (const k of pending) console.log(`\n"${k}"  (${names[k] || k})\n  ${en[k] ?? '(no English text yet)'}`);
}
process.exit(errors.length ? 1 : 0);
