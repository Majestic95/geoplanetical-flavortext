# Geoplanetical technology flavor text

A mod for [Geoplanetical](https://store.steampowered.com/app/940230/) that gives every technology in the research tree
a short description. The game shows each technology's name, status and effects, but no text saying what the technology
is. This mod adds two plain sentences per technology: what it is, and how it improves the country.

> Flavor text, Industrial robotics: *Programmable robot arms weld, paint and assemble products on factory lines. Car,
> electronics and machinery factories produce the same output with fewer workers.*

**Status:** the English text is complete (239 texts covering all 274 technologies of game build 27215608, game version 1.2.3). The mod is
built (`mod/geoplanetical-tech-flavor/`, shown in mod loaders as "Geoplanetical - Tech Descriptions") and runs in the
[Geoplanetical Mod Loader](https://github.com/Majestic95/geoplanetical-modloader) 0.12.0 or later (the loader release for game 1.2.3), single player. It
changes only what the screen shows, never the simulation.

## Installing

1. Get the [Geoplanetical Mod Loader](https://github.com/Majestic95/geoplanetical-modloader/releases/latest)
   (0.12.0 or later): download `GeoplaneticalModLoader-<version>.zip` and unzip it anywhere.
2. Run `GeoplaneticalModLoader.exe`. The first time, it offers to get game 1.2.3, the version this mod is made for:
   click **Yes, get it with Steam** and follow the steps on screen (one paste into Steam's console).
3. From this repository's [Releases](https://github.com/Majestic95/geoplanetical-flavortext/releases/latest), download
   `geoplanetical-tech-descriptions-<version>.zip` and drop it onto the loader's window (no need to unzip it).
4. Leave **Geoplanetical - Tech Descriptions** switched on and click **Play**. Open the research panel: each
   technology shows its description under its name.

Single player. It changes only what the screen shows, never the simulation or your saves. To update, drop the new
zip the same way, after updating the loader to 0.12.0 or later (an older loader plays an older game version, and this
version of the mod stays off there). Version 0.4.2 is for game 1.2.3 only; 0.4.0 is the version for game 1.2.0 and
0.3.1 for game 1.1.5. Games saved in 1.2.0 may not load or play correctly in 1.2.3 (the game warns about them), and
games saved in 1.1.5 or earlier are not supported, so finish your game before you update.

With GeoResearch: that mod shows its own short text under a technology's name. Where it does, this mod shows
nothing, so a technology never has two descriptions; it shows its own on every technology GeoResearch leaves without one.

## Translating the mod

Translations are welcome. You need a text editor and, for the check step, [Node.js](https://nodejs.org/) 18 or later.

1. **Get the files.** Download or clone this repository.
2. **Copy the English file.** Copy `flavor/locales/en.json` to `flavor/locales/<code>.json`, using the game's own
   language code:

   | Code | Language | Code | Language | Code | Language |
   |---|---|---|---|---|---|
   | `cs` | Czech | `id` | Indonesian | `pt-BR` | Portuguese (Brazil) |
   | `de` | German | `it` | Italian | `ru` | Russian |
   | `el` | Greek | `ja` | Japanese | `th` | Thai |
   | `es` | Spanish | `ko` | Korean | `tr` | Turkish |
   | `fr` | French | `nl` | Dutch | `uk` | Ukrainian |
   | `hu` | Hungarian | `pl` | Polish | `zh-Hans` | Chinese (Simplified) |

3. **Translate the text on the right of each line; leave the key on the left unchanged.**

   ```json
   "industry.industrial_robotics": "Programmable robot arms weld, paint and assemble products on factory lines. ..."
   ```

   The key is the game's technology id. Keys of the form `military.<type>` (for example `military.fighter`) are shared
   by every generation of that equipment type, so they never mention a generation number.
4. **Check your file.** From the repository folder, run:

   ```
   node tools/check-locale.mjs <code>
   ```

   It lists missing, misspelled or empty entries, and warns about entries still identical to English. Add `--todo` to
   print every entry not yet translated, with its English name and text:

   ```
   node tools/check-locale.mjs fr --todo
   ```

   A partial translation is fine: the mod shows English for any technology your file does not cover yet.
5. **Send it back.** Open a pull request with your file, or send it to the mod's author.

### Style guide

Keep the meaning and the shape of the English text; adapt the wording to what reads naturally in your language.

- **Two sentences.** The first says what the technology is. The second says how it improves the country.
- **Plain words.** Write for a player who is not a specialist.
- **No history.** No dates, inventors, companies, products, or "the first ever".
- **Only what the game does.** The second sentence matches the technology's effects in the game (more production,
  the same output with fewer workers, cheaper future power plants, access to a capability, a new equipment model).
  Do not add benefits the game does not have.
- **True for any country.** A player can be any country, large or small, coastal or landlocked.
- **Use the game's own terms.** Where the game already names a sector or a technology in your language, use its word.
  `data/tech-catalog.md` lists every technology with its English and French names and its effects.

## For maintainers

| Tool | What it does |
|---|---|
| `node tools/check-locale.mjs <code> [--todo]` | Checks a translation, or for `en`, checks the English file against the game's technology list |
| `node tools/build-mod.mjs` | Builds `mod/geoplanetical-tech-flavor/` (the page script with every language, and `mod.json`) |
| `node tools/test-descriptions.mjs` | Tests the page script without the game, against a stand-in research panel |

`data/tech-catalog.json` is the game's technology list for the build in `tools/GAME_BUILD`. After a game update it is
refreshed, and `node tools/check-locale.mjs en` reports technologies that were added (no text yet) or removed (stale keys).

## For mod loader authors

The mod is one script for the game's main page, not a patch to the game's code: when the research panel shows a
technology, it adds that technology's description under its name, in the game's caption style, set in italic and the game's light steel blue, and in the game's language.

**What it is.** A Geoplanetical Mod Loader mod in mod format 2 (the loader's `docs/mod-format.md`): `mod.json` with
`id`, `name` (show this one: "Geoplanetical - Tech Descriptions"), `version`, `description`, `"format": 2`, `builds` and
`scripts: ["descriptions.js"]`, and no patches. `descriptions.js` is one self-contained classic script (no module
syntax): no imports, no network requests, no `eval` or `new Function`, no timers, no storage of any kind, no workers.
It parses as the body of a function, as the loader runs it.

**Where and when to inject it.**
- Only into the game's main page, `renderer/index.html`, in the top frame. Never into the simulation or any other
  worker. It checks this itself and does nothing anywhere else (another page, a sub-frame).
- At any time from document start, in the game's own JavaScript world or in an isolated world of its own (the Mod
  Loader runs it in `gpml:geoplanetical-tech-flavor` at the start of every page load and once in the page already
  open). If it runs before `<html>` exists it waits for `DOMContentLoaded`; it does not need the research panel to
  exist and never needs a page reload.
- Running it twice in the same page is safe: the second run sees the global `geoplanetical-tech-flavor:descriptions`
  (non-enumerable, frozen: `{ version, lookup }`) and does nothing.

**Which builds.** It is claimed to work only on the game builds in `builds` (now 27215608, game version 1.2.3): for it,
the research panel's code and the technology list were checked against the script. On another build it usually shows
nothing if the panel changed, and touches nothing outside its own caption. The Geoplanetical Mod Loader runs it only
on a listed build.

**Languages.** All languages are inside the script (English only today, complete). The language comes from the game
itself, read again on every update: `window.__geo.i18n.getLocale()` (the game's own interface handle) where the script
shares the game's JavaScript, else `<html lang>`, which the game sets to the same code at start and on every language
change (the Mod Loader's isolated world sees only that). For each technology it uses the game's language, else its
base language (`pt-BR` → `pt`), else English. The loader does not need to pass a language.

**What it reads and changes in the page.**
- Reads: `window.top`, `location.pathname`, `window.__geo.i18n.getLocale()` or `<html lang>`, and the research panel's
  technology heads (`.techlab-dossier-head[data-tech-detail-node]`, the attribute's value is the technology id).
- Watches: one `MutationObserver` on the document (`childList`, `subtree`, and the `lang` attribute), so it reacts when
  the game redraws the panel or changes language.
- Changes: only a `<p class="techlab-caption" data-geoplanetical-tech-flavor>` right after each technology head, with its
  text set as plain text and an inline style (`color: var(--steel-2, #abc1d8); font-style: italic`); it removes its own caption when a head has no description. It defines the one global above.
- It never touches the simulation, the game's workers, saves, settings or `localStorage`. Single player for now: the
  multiplayer launcher does not take page-script mods yet.

## License

The flavor text, translations, tools and documentation in this repository are dedicated to the public domain under
[CC0 1.0 Universal](LICENSE). You may copy, change, translate, include in other mods and distribute them, for any
purpose, without asking permission or giving credit. Translations sent to this project are accepted under the same terms.

This does not cover Geoplanetical itself or anything taken from it: the game's technology names, effect lines and other
game text in `data/`, and its interface styles, belong to the game's developer. This project
is not affiliated with or endorsed by the developer.
