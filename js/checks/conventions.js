// A world's text keeps its language's conventions (BRIEF.md §6, "Markup and typography" and "The voice"; §11 for the words of a region):
// ONE list of rules, called by the world's check (tests/world-suite.js), by the checker's regional warning and by the generator's
// full check, so a world is never paid for and then refused at a door the maker never reached. Pure: reads the state and the pack.
//
// conventionFindings(state, pack, { bible, regional = true }) → [{ path, kind, text, fix? }]
//   path  where the text is (storyStrings' path, "rooms.hall.name", or the checker's "where (field)" for a regional word)
//   kind  a stable id: "exclaim" (both languages), "es.gender", "es.roomCaps", "es.english", "es.quotes", "es.stopInQuotes", "es.usted",
//         "regional" (a word of another region of the language, from the pack's `words.regional`)
//   text  what is wrong, in words, with the text itself where it fits
//   fix   the corrected text, only where it is certain: quote marks → «», a full stop moved outside «», a room's name in capitals,
//         a regional word for the pack's one-word preference. Never for a gender, a usted or English left over.

import { normalise } from "../parser.js?v=0.103.1";
import { unmarked, worldTexts, shownTexts } from "./shared.js?v=0.103.1";
import { storyStrings, exclaimsOutsideSpeech } from "./voice.js?v=0.103.1";

const ENGLISH = /(?<![\p{L}])(the|and|you|your|with|from|into|that|this|there|was|are|for|not|but|of)(?![\p{L}])/u;   // (lower case: "The Bell" is a name)

// "…" and “…” to «…»: only when the marks pair up (straight ones alternate); otherwise no fix is certain.
function guillemets(t) {
  if (/“[^”]*$/.test(t.replace(/“[^”]*”/g, ""))) return undefined;
  let r = t.replace(/“([^”]*)”/g, "«$1»");
  if (/[“”]/.test(r)) return undefined;
  const straight = r.split('"').length - 1;
  if (straight % 2) return undefined;
  let open = false;
  r = r.replace(/"/g, () => ((open = !open) ? "«" : "»"));
  return r;
}

export function conventionFindings(state, pack, { bible, regional = true } = {}) {
  const out = [], lang = state.lang ?? pack.lang, add = (path, kind, text, fix) => out.push(fix === undefined || fix === null ? { path, kind, text } : { path, kind, text, fix });
  const all = storyStrings(state);
  if (lang !== "es") {
    for (const [path, t] of all) if (exclaimsOutsideSpeech(t, lang)) add(path, "exclaim", `an exclamation mark outside speech (BRIEF.md §6, "Markup and typography": people may shout, the narrator doesn't): ${t}`);
    // (a hedge, "seems to|apparently|perhaps", is a warning of the checker's: hedgeProblems)
  } else {
    for (const [oid, o] of Object.entries(state.world.objects)) if (!["m", "f"].includes(o.words?.g)) add(`objects.${oid}.words.g`, "es.gender", `${oid}: no gender`);
    for (const [rid, r] of Object.entries(state.world.rooms)) {
      if (r.name !== r.name.toUpperCase()) add(`rooms.${rid}.name`, "es.roomCaps", `${rid}: the name is in capitals`, r.name.toUpperCase());
      if (ENGLISH.test(r.alt ?? "")) add(`rooms.${rid}.alt`, "es.english", `${rid}: its description is in Spanish: ${r.alt}`);
    }
    for (const [path, t] of all) {
      if (/^[a-z_0-9.$ -]+$/.test(t)) continue;                 // ids, paths, keys
      if (exclaimsOutsideSpeech(t, lang)) add(path, "exclaim", `an exclamation outside the «» of speech (people may shout, the narrator doesn't): ${t}`);
      if (/["“”]/.test(t)) add(path, "es.quotes", `quotes that are not «»: ${t}`, guillemets(t));
      if (/«[^»]*\.»/.test(t)) add(path, "es.stopInQuotes", `the full stop goes outside the «»: ${t}`, t.replace(/«([^»]*)\.»/g, "«$1».").replace(/\.\.»\./g, "...»"));
      if (/(?<!\p{L})(usted|ustedes)(?!\p{L})/iu.test(t.replace(/«[^»]*»/g, ""))) add(path, "es.usted", `usted outside a character's speech (the narration says tú): ${t}`);
      if (ENGLISH.test(t.replace(/\{[^}]*\|[^}]*\}/g, "").replace(/\[way\]/g, ""))) add(path, "es.english", `English left over: ${t}`);
    }
  }
  if (regional && pack.words?.regional) for (const f of regionalFindings(state, pack, bible)) out.push(f);
  return out;
}

// Every text the game writes (what it says, the names and labels shown, the descriptions for screen readers, the card's title and blurb) is
// read word by word, folded like the pack's own words. Only the game's own text: what the player types is understood either way.
function regionalFindings(state, pack, bible) {
  const r = pack.words.regional, g = pack.words.grammar || {}, norm = (x) => normalise(String(x), g), out = [];
  const avoid = new Map((r.avoid || []).map(w => [norm(w), w])), prefer = Object.fromEntries(Object.entries(r.prefer || {}).map(([k, v]) => [norm(k), v]));
  for (const { where, field, text, pack: fromPack } of [...worldTexts(state, pack), ...shownTexts(state, bible)]) {
    if (fromPack) continue;
    const plain = unmarked(text).replace(/\[[^\]]*\]/g, " ");
    for (const token of norm(plain).split(" ")) {
      if (!avoid.has(token)) continue;
      const to = prefer[token], one = to && !/\s/.test(to);
      const fix = one ? String(text).replace(/\p{L}+/gu, (w) => (norm(w) === token ? (w[0] !== w[0].toLowerCase() ? to[0].toUpperCase() + to.slice(1) : to) : w)) : undefined;
      out.push({ path: `${where} (${field})`, kind: "regional", text: `uses "${avoid.get(token)}", a word of another region of this language${to ? `; the pack prefers "${to}"` : ""}`, ...(fix ? { fix } : {}) });
    }
  }
  return out;
}

// The checker's warning for the same words (js/checks/lint.js): one line a text and word, naming it, where, and the word to say instead.
export function regionalWarnings(state, pack, bible, out) {
  const seen = new Set();
  for (const f of regionalFindings(state, pack, bible)) {
    const line = `${f.path}: ${f.text}`;
    if (!seen.has(line)) { seen.add(line); out.add("voice.regional", line); }
  }
}
