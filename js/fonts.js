// The fonts the game can be shown in (ARCHITECTURE.md §7 "Styles", css/fonts/). Glossapix is the game's own font and the default:
// it is css/typography.css's, needs no file and no attribute. Every other font is one CSS file in css/fonts/ with its @font-face
// rules and a :root[data-font="<id>"] block that overrides the font tokens (--font-game, --letter-spacing, the --text-* sizes,
// the --line-* heights, the nudges, and the story's own --log-text and --log-line if it wants). Choosing one sets data-font on
// <html>, so every piece of the page follows. A font's file is loaded only when it is first chosen (a <link> added once), so the
// game never downloads a font it doesn't show.
//
// `em`: the font's grid, font pixels to the em (sharp at multiples of em px; the debug panel's − and + step through them).
// To add a font: its files in fonts/, its CSS file in css/fonts/ (copy pixel-code.css), and one line below. `family`: the font's family
// when it differs from the name shown. Each file serves the story (data-font-log) and the interface (data-font), chosen apart (useFont's `part`),
// so the story may be in one font and the rest in Glossapix.
// `rev`: bump it whenever the font's CSS file changes, so browsers fetch the new file instead of the one they keep (the
// file's address gets ?v=<rev>; Diego's browser kept showing an earlier font file, 4 Nov 2026).
// Used by the debug panel (ui/debug.js, Typography) today; the Options menu could offer the same list later.

export const DEFAULT = "glossapix";   // the game's font (Diego, 29 Nov 2026; m5x7 before): built in, no CSS file

export const FONTS = [
  { id: "glossapix",           name: "Glossapix",           css: null, em: 12 },
  { id: "pixeloid",            name: "Pixeloid Sans",       css: "css/fonts/pixeloid.css", rev: 1, em: 9 },
  { id: "pixel-poliglota",     name: "Pixel Poliglota",     css: "css/fonts/pixel-poliglota.css", rev: 1, em: 15 },
  { id: "m5x7",                name: "m5x7",                css: "css/fonts/m5x7.css", rev: 1, em: 16 },
  { id: "kroshka",             name: "Kroshka",             css: "css/fonts/kroshka.css", rev: 1, em: 12 },
  { id: "fusion-10",           name: "Fusion Pixel 10px",   css: "css/fonts/fusion-10.css", rev: 1, em: 10 },
  { id: "fusion-12",           name: "Fusion Pixel 12px",   css: "css/fonts/fusion-12.css", rev: 1, em: 12 },
  { id: "pixel-code",          name: "Pixel Code",          css: "css/fonts/pixel-code.css", rev: 1, em: 9 },
  { id: "silver",              name: "Silver",              css: "css/fonts/silver.css", rev: 2, em: 19 },
  { id: "dosage",              name: "Dosage Humanist",     css: "css/fonts/dosage.css", rev: 2, em: 12 }
];

export const fontById = (id) => FONTS.find(f => f.id === id) ?? null;

const loaded = new Map();   // a CSS file's address → the promise of its <link> having loaded (one <link> per file, ever)

// Load a CSS file once: resolves when it has loaded (or failed: the page then simply keeps the tokens it has).
function sheet(href, rev, root) {
  const url = new URL("../" + href + (rev ? "?v=" + rev : ""), import.meta.url).href;
  if (!loaded.has(url)) loaded.set(url, new Promise((resolve) => {
    const link = root.createElement("link");
    link.rel = "stylesheet";
    link.href = url;
    link.dataset.font = "";
    link.addEventListener("load", () => resolve(true));
    link.addEventListener("error", () => resolve(false));
    root.head.append(link);
  }));
  return loaded.get(url);
}

// Show the page in a font: its CSS loaded (once), then data-font on <html> (none for the default). An unknown id is the default.
// Resolves when the font's tokens apply (its letters may still be loading: document.fonts.ready says when they have).
// The last call wins: a font chosen while another's file was still loading is not overwritten when that file arrives.
// `part`: "font" (the interface: data-font) or "fontLog" (the story alone: data-font-log). One CSS file serves both: its
// :root[data-font] block and its :root:root[data-font-log] block (css/fonts/).
// A font's CSS loaded, then its font files too (a browser only fetches a font when some text first uses it: until then the page
// would show a fallback, then swap, seconds later on a slow connection). Resolves once the font can be drawn.
async function ready(font, root) {
  if (!font.css) return;
  await sheet(font.css, font.rev, root);
  const href = new URL("../" + font.css, import.meta.url).href;
  const link = [...root.querySelectorAll("link[data-font]")].find(l => l.href.split("?")[0] === href);
  const families = [...(link?.sheet?.cssRules ?? [])].filter(r => r instanceof CSSFontFaceRule)
    .map(r => r.style.getPropertyValue("font-family").replace(/["']/g, "").trim());
  await Promise.all(families.map(f => root.fonts.load('1em "' + f + '"').catch(() => [])));
}

// Every font of the list, fetched at once (the debug panel's Typography section, when it opens): a switch is then instant.
export function preloadFonts(root = document) {
  return Promise.all(FONTS.map(f => ready(f, root)));
}

const latestOf = {};
export async function useFont(id, root = document, part = "font") {
  const font = fontById(id) ?? fontById(DEFAULT), html = root.documentElement, mine = latestOf[part] = (latestOf[part] ?? 0) + 1;
  await ready(font, root);
  if (mine !== latestOf[part]) return font.id;
  if (font.id === DEFAULT) delete html.dataset[part];
  else html.dataset[part] = font.id;
  return font.id;
}
