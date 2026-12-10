// A world's text keeps its language's conventions (BRIEF.md §6, "Markup and typography" and "The voice"; §11 for the words of a region):
// ONE list of rules, called by the world's check (tests/world-suite.js), by the checker's regional and hedge warnings and by the generator's
// full check, so a world is never paid for and then refused at a door the maker never reached. Pure: reads the state and the pack.
// Every rule is generic and every fact of a language is the pack's (`words.conventions`, and `words.grammar.gender`; ARCHITECTURE.md §8):
// a pack that lacks a fact has no such rule, and nothing falls back to another language's. A new language is a new pack.
//
// conventionFindings(state, pack, { bible, regional = true, packs = every pack of the game }) → [{ path, kind, severity, text, fix?, from? }]  (`from`: the very text a regional `fix` replaces: a list field has several under one path)
//   path      where the text is (storyStrings' path, "rooms.hall.name", or the checker's "where (field)" for a regional word or a hedge)
//   kind      a stable id: "exclaim"; "<lang>.gender", "<lang>.roomCaps", "<lang>.quotes", "<lang>.stopInQuotes", "<lang>.usted" (the
//             register's first word) and "<lang>.<other language>" ("es.english": a giveaway word of another pack in this text);
//             "regional" (a word of another region of the language, from the pack's `words.regional`); "hedge" (`conventions.hedges`)
//   severity  "problem" (the world's check refuses it) or "warning" (the checker only warns: "regional" and "hedge")
//   text      what is wrong, in words, with the text itself where it fits
//   fix       the corrected text, only where it is certain: quote marks → the pack's own, a full stop moved outside the closing mark, a
//             room's name in capitals, a regional word for the pack's one-word preference. Never for a gender, a register or another language.
//   packs     the other packs whose giveaway words a text is read for (`conventions.giveaway`)

import { PACKS } from "../../content/packs.js?v=0.137.1";
import { normalise } from "../parser.js?v=0.137.1";
import { unmarked, worldTexts, shownTexts } from "./shared.js?v=0.137.1";
import { storyStrings, exclaimsOutsideSpeech } from "./voice.js?v=0.137.1";

const esc = (x) => String(x).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const MARKS = /["“”]/;   // the quote marks a text can hold, whatever its language: the ones that are not the pack's own are strays (`speech.only`)
const words = (list) => (list?.length ? new RegExp(`(?<![\\p{L}])(${list.map(esc).join("|")})(?![\\p{L}])`, "iu") : null);
// The giveaway words of a pack (lower case: "The Bell" is a name), or null when it lists none.
const giveawayOf = (p) => { const w = p?.words?.conventions?.giveaway; return w?.length ? new RegExp(`(?<![\\p{L}])(${w.map(esc).join("|")})(?![\\p{L}])`, "u") : null; };
// A text without what is between the pack's speech marks (a character's own words).
const narration = (t, sp, gap = "") => (sp?.open && sp?.close ? String(t).replace(new RegExp(`${esc(sp.open)}[^${esc(sp.close)}]*${esc(sp.close)}`, "g"), gap) : String(t));

// Stray marks to the pack's own: only when the marks pair up (straight ones alternate); otherwise no fix is certain.
function ownMarks(t, { open, close }) {
  if (/“[^”]*$/.test(t.replace(/“[^”]*”/g, ""))) return undefined;
  let r = t.replace(/“([^”]*)”/g, `${open}$1${close}`);
  if (/[“”]/.test(r)) return undefined;
  const straight = r.split('"').length - 1;
  if (straight % 2) return undefined;
  let on = false;
  r = r.replace(/"/g, () => ((on = !on) ? open : close));
  return r;
}

export function conventionFindings(state, pack, { bible, regional = true, packs = Object.values(PACKS) } = {}) {
  const out = [], lang = state.lang ?? pack.lang, c = pack.words?.conventions ?? {}, sp = c.speech, marks = !!(sp?.open && sp?.close);
  const add = (path, kind, severity, text, fix) => out.push(fix === undefined || fix === null ? { path, kind, severity, text } : { path, kind, severity, text, fix });
  const others = packs.filter(p => p !== pack && p?.words?.conventions?.language && giveawayOf(p));
  const left = (o) => `${lang}.${o.words.conventions.language.toLowerCase()}`;
  const all = storyStrings(state), register = words(c.register?.avoid);
  if (pack.words?.grammar?.gender)
    for (const [oid, o] of Object.entries(state.world.objects)) if (!["m", "f"].includes(o.words?.g)) add(`objects.${oid}.words.g`, `${lang}.gender`, "problem", `${oid}: no gender`);
  for (const [rid, r] of Object.entries(state.world.rooms)) {
    if (c.roomCaps && r.name !== r.name.toUpperCase()) add(`rooms.${rid}.name`, `${lang}.roomCaps`, "problem", `${rid}: the name is in capitals`, r.name.toUpperCase());
    for (const o of others) if (giveawayOf(o).test(r.alt ?? "")) add(`rooms.${rid}.alt`, left(o), "problem", `${rid}: its description is in ${c.language}: ${r.alt}`);
  }
  for (const [path, t] of all) {
    if (/^[a-z_0-9.$ -]+$/.test(t)) continue;                 // ids, paths, keys
    if (exclaimsOutsideSpeech(t, pack)) add(path, "exclaim", "problem", `an exclamation mark outside speech (BRIEF.md §6, "Markup and typography": people may shout, the narrator doesn't): ${t}`);
    if (marks && sp.only && MARKS.test(t.replaceAll(sp.open, "").replaceAll(sp.close, ""))) add(path, `${lang}.quotes`, "problem", `quotes that are not ${sp.open}${sp.close}: ${t}`, ownMarks(t, sp));
    if (marks && sp.stopOutside) {
      const o = esc(sp.open), x = esc(sp.close);
      // (a full stop, not an ellipsis: «Déjame dormir un poco más...» keeps its dots inside, run 47724247620)
      if (new RegExp(`${o}[^${x}]*(?<!\\.)\\.${x}`).test(t)) add(path, `${lang}.stopInQuotes`, "problem", `the full stop goes outside the ${sp.open}${sp.close}: ${t}`,
        t.replace(new RegExp(`${o}([^${x}]*?)(?<!\\.)\\.${x}`, "g"), `${sp.open}$1${sp.close}.`));
    }
    if (register?.test(narration(t, sp))) add(path, `${lang}.${c.register.avoid[0]}`, "problem", `${c.register.avoid[0]} outside a character's speech (the narration says ${c.register.say}): ${t}`);
    const plain = t.replace(/\{[^}]*\|[^}]*\}/g, "").replace(/\[way\]/g, "");   // (a mark's id and the game's [way] are not the text's words)
    for (const o of others) if (giveawayOf(o).test(plain)) add(path, left(o), "problem", `${o.words.conventions.language} left over: ${t}`);
  }
  if (regional && pack.words?.regional) for (const f of regionalFindings(state, pack, bible)) out.push(f);
  for (const f of hedgeFindings(state, pack, bible)) out.push(f);
  return out;
}

// The narrator states and never hedges (BRIEF.md §6, "The voice": the rule is by meaning; these are the wordings the checker can tell by sight,
// the pack's `conventions.hedges`): a text with one, outside speech, is a WARNING naming the text and the words (a word search can't judge the
// meaning, so it never stops a world: Diego, 29 November 2026). What stands between the pack's speech marks is a character's speech, and a
// character may be unsure aloud (BRIEF.md §6), so it is not read. Left out on purpose, because each hits an honest use in the worlds: "has the
// look of", "as though it" (similes), "maybe" and "might be". A pack with no list is not read.
function hedgeFindings(state, pack, bible) {
  const c = pack.words?.conventions, re = words(c?.hedges), sp = c?.speech, seen = new Set(), out = [];
  if (!re) return out;
  for (const { where, field, text, pack: fromPack } of [...worldTexts(state, pack), ...shownTexts(state, bible)]) {
    if (fromPack) continue;
    let said = narration(unmarked(text), sp, " ");
    if (sp?.straight) said = said.replace(/"[^"]*"/g, " ");
    for (const [o, x] of sp?.also ?? []) said = narration(said, { open: o, close: x }, " ");   // (marks of a quotation in another language: speech too)
    const m = re.exec(said);
    if (!m) continue;
    const path = `${where} (${field})`, line = `hedges with "${m[1].toLowerCase()}" in "${text.length > 70 ? text.slice(0, 70) + "…" : text}": the narrator states and never hedges (BRIEF.md §6)`;
    if (!seen.has(path + line)) { seen.add(path + line); out.push({ path, kind: "hedge", severity: "warning", text: line }); }
  }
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
      // (only the words shown: a mark's id, `{label|rollo_boleto}`, and any other id with an underscore are names, never words, and stay)
      const swap = (t) => t.replace(/[\p{L}_]+/gu, (w) => (!w.includes("_") && norm(w) === token ? (w[0] !== w[0].toLowerCase() ? to[0].toUpperCase() + to.slice(1) : to) : w));
      const fix = one ? String(text).split(/(\|[^{}|]*\})/).map((part, i) => (i % 2 ? part : swap(part))).join("") : undefined;
      out.push({ path: `${where} (${field})`, kind: "regional", severity: "warning", text: `uses "${avoid.get(token)}", a word of another region of this language${to ? `; the pack prefers "${to}"` : ""}`, ...(fix ? { fix, from: String(text) } : {}) });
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

// The checker's warning for the hedges (js/checks/lint.js): one line a text, naming where, the words and the text.
export function hedgeWarnings(state, pack, bible, out) {
  for (const f of hedgeFindings(state, pack, bible)) out.add("voice.hedge", `${f.path}: ${f.text}`);
}
