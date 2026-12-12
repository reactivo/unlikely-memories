// Narrator: turns the effects the engine applied into story paragraphs (ARCHITECTURE.md §7).
// It voices `say` lines and describes rooms and what you carry, using the language pack's texts. Effects
// without words of their own (a move, a set) say nothing: the rule that caused them says what happened.
// Pure: never touches the page or the state.

import { worldTime, parts, partAt, hhmm } from "./time.js?v=0.139.0";
import { PROPERTY_WORD, ANSWER_WORD, propertyText, answerText, whoOf as grammarFor, properOf } from "./words.js?v=0.139.0";
import { activeIds, conditionTone } from "./conditions.js?v=0.139.0";
import { placeOf, noticed, shut, holderOf, chainOf } from "./place.js?v=0.139.0";
import { isMover } from "./movers.js?v=0.139.0";
import { clean } from "./shapes.js?v=0.139.0";
import { commandFor } from "./view.js?v=0.139.0";
import { normalise } from "./parser.js?v=0.139.0";
import { thingsOf } from "./picture.js?v=0.139.0";

// Story paragraphs for these applied effects: [{ text, style?, img? }]. state = the state after them.
export function tell(applied, state, pack) {
  const out = [];
  let part = 0, aside;                                       // where the lines of this part of the moment start: your command's, or the world's own
  for (const e of applied) {
    if (!!e.aside !== aside) { part = out.length; aside = !!e.aside; }
    const from = out.length;
    if (e.say) {
      // name: a thing, named in this language; things: several, with their gender and number, in order
      // marked: each is a clickable mark of the thing ("Inside: a {crank}."), the name as the pack would write it
      // (an arg that is a pack key is the pack's text: the cause of a death the engine itself words, "@sleep.never")
      // verb: the line names a command (the hints thing's own verb, worded as the parser reads it back), in place of the name
      const arg = e.verb ? (c => c && c.charAt(0).toUpperCase() + c.slice(1))(commandFor(state, pack, { verb: e.verb, obj: e.name })) : e.things ? e.things.map(id => (e.marked ? `{${listName(id, state, pack)}|${id}}` : listName(id, state, pack))) : e.name ? listName(e.name, state, pack)
                : typeof e.arg === "string" && e.arg.startsWith("@") ? text(e.arg, pack) : e.arg;
      const who = e.things ? e.things.map(id => whoOf(state.world.objects[id], pack)) : e.who;
      // The death lines (the cause's words and one of the pack's lines, one paragraph) have their own style: red (log.css).
      let said = timed(text(e.say, pack, arg, e.pick, e.prev, who), state, pack, e.at, e.vals);
      if (e.confirm) said += " " + text("@yesNo", pack);                  // a question: "… <YES> / <NO>", always
      // a question with its own answers (SLEEP's): each one clickable, the same way: "… <A SHORT NAP> / <UNTIL MORNING>"
      if (Array.isArray(e.choices)) said += " " + e.choices.map(c => "`" + text(c, pack) + "`").join(" / ");
      // A blank line in a text starts a new paragraph (HELP's groups, LOAD's details), spaced like any other.
      String(said).split(/\n\s*\n/).forEach((part, i) =>
        out.push(clean({ text: part, style: e.say === "@hurt.dead" ? "death" : e.style, img: i === 0 ? e.img : undefined })));
    }
    // An echo of what just happened to you (INTERFACE.md §6c): its own short line, styled by its kind, and by its tone if
    // it has one (a condition's start or end: "tone-hurt", "tone-healed" or "tone-neutral", its colour; js/conditions.js).
    // A health echo (e.level) also carries the level its line describes, for the bars before it. An echo of a thing you gained
    // or lost (e.thing) names it, with its article, and carries `slot`: the small inventory slot drawn before it, with the
    // thing's sprite (its rows, kept with the line so a loaded game draws it again, even of a thing that is gone). A thing
    // with no sprite and nothing you can carry gets no slot at all, just the words (what you can carry always has rows: its own sprite or its
    // material's plain one, js/engine.js `holding`).
    if (e.echo) {
      const who = e.thing !== undefined ? heldWho(e, state, pack) : e.who;
      const arg = e.thing !== undefined ? heldName(e, who, state, pack) : undefined;
      out.push(clean({ text: timed(text(echoPhrase(e, pack), pack, arg, undefined, undefined, who), state, pack, e.at),
                       style: echoStyle(e.kind, e.tone), level: e.level,
                       slot: e.thing !== undefined && Array.isArray(e.sprite) && e.sprite.length ? { sprite: e.sprite } : undefined }));
    }
    if (e.hint) out.push({ text: timed(pack.framed(text(e.hint, pack), hintText(e, state, pack)) + (e.place ? " " + text("@hintAt", pack, roomInSentence(e.place, state, pack)) : ""), state, pack) });   // the world's frame, then the hint, then the room it is for when not this one
    if (e.describe === "inventory") out.push({ text: inventory(state, pack) });
    else if (e.describe === "time") out.push({ text: timeNow(state, pack, e.at) });
    else if (e.describe === "status") out.push(statusLine(state, pack), ...conditionsLine(state, pack));
    else if (e.describe) out.push(...describe(state, e.describe, pack, e.without));   // (without: what came in after it, js/movers.js)
    for (let i = from; i < out.length; i++) {                // a bare mark, {word}, written out as the thing it names here (resolveMarks)
      const t = resolveMarks(out[i].text, state, state.player?.at, pack);
      if (t !== out[i].text) out[i] = { ...out[i], text: t };
    }
    if (e.inView) out.push(...cameIntoView(out, part, e.inView, state, pack));   // what came into view: marked, or said where it lies
    if (e.aside) for (let i = from; i < out.length; i++) out[i] = { ...out[i], style: styled(out[i].style) };   // the world's own: set apart
  }
  return out.map(p => (typeof p.text === "string" && !/\b(sys|echo|status)\b/.test(p.style || "") && capitalised(p.text) !== p.text ? { ...p, text: capitalised(p.text) } : p));   // every paragraph of story starts with a capital
}

// A paragraph of story text starting with a capital and no leading space, also when it opens with a mark (`{benches|x} line…` reads "Benches
// line…": the label's first letter, the mark the same thing; a bare `{benches}` becomes `{Benches|benches}`), a quote or an opening mark
// («, ¿, ¡, a dash). Only the first letter: never the inside of a paragraph. A paragraph that opens with a command (`…`) or anything that is
// not a letter stays as it is. (The system's own lines and lists of commands are not passed here.)
export function capitalised(t) {
  if (typeof t !== "string") return t;
  const s = t.replace(/^\s+/, "");
  const lead = /^[\s"'“”‘’«»¿¡(\[—–-]*/u.exec(s)[0].length, rest = s.slice(lead);
  const up = (c) => c.toUpperCase();
  if (rest[0] === "{") {
    const m = /^\{([^{}]*)\}/.exec(rest);
    if (!m || !/^\p{L}/u.test(m[1].split("|")[0])) return s;
    const [label, id] = m[1].includes("|") ? [m[1].slice(0, m[1].indexOf("|")), m[1].slice(m[1].indexOf("|") + 1)] : [m[1], m[1]];
    if (label[0] === up(label[0])) return s;
    return s.slice(0, lead) + "{" + up(label[0]) + label.slice(1) + "|" + id + "}" + rest.slice(m[0].length);
  }
  return /^\p{Ll}/u.test(rest) ? s.slice(0, lead) + up(rest[0]) + rest.slice(1) : s;
}

// ---- What comes into view (decisions 14, 35, 36) ----------------------------------------------------------------
// The things that came where you are in this part of the moment (the engine's `inView`: a rule's move, a lock's `opens`, a named change,
// an added object…), so the player can click what just appeared without looking round first. Each is marked in the lines of the
// moment (lines[from…]) at the first mention of its name or one of its nouns that isn't marked yet, nor inside quotes (what someone
// says is a word in a sentence, not the thing) or a command; nothing is done for one a line marks already ("Inside: a {crank}.").
// One no line names: a thing that can be taken gets the stock line, marked, at the end of the moment ("There is a {coin} here.",
// one line for all of them), or its own `lies` line if it has one and has been taken (decision 38); a person or a fixture gets its `here`
// line, if it has one, marked the same way; else nothing.
// Changes lines[] in place; returns the lines to add.
function cameIntoView(lines, from, ids, state, pack) {
  const told = (i) => !/\b(sys|echo|status|death)\b/.test(lines[i].style || "");
  const loose = [], added = [];
  for (const id of ids) {
    const o = state.world.objects[id];
    if (!o) continue;
    if (lines.slice(from).some(l => marks(l.text, id))) continue;
    let done = false;
    for (let i = from; i < lines.length && !done; i++) {
      if (!told(i)) continue;
      const t = markFirst(lines[i].text, id, state, pack);
      if (t !== null) { lines[i] = { ...lines[i], text: t }; done = true; }
    }
    if (done) continue;
    if (liesNow(state, id)) added.push({ text: markedLine(o.lies, id, state, pack) });
    else if (o.portable === true) loose.push(id);
    else if (hereNow(state, id) && placeOf(state, id) === o.at) added.push({ text: markedLine(o.here, id, state, pack) });
  }
  return loose.length ? [{ text: lyingLine(loose, state, pack) }, ...added] : added;
}

// A thing's own line (its `here`, its `lies`), said now in room `roomId` and marked at the first mention of the thing if the world did not mark it.
function markedLine(raw, id, state, pack, roomId = state.player?.at) {
  const t = resolveMarks(timed(text(raw, pack), state, pack), state, roomId, pack);
  return marks(t, id) ? t : markFirst(t, id, state, pack) ?? t;
}

// Does a text mark this thing ({label|id}, or {id})? (A bare mark of one of its nouns is written out as {word|id} first: resolveMarks.)
const marks = (t, id) => typeof t === "string" && (t.includes("|" + id + "}") || t.includes("{" + id + "}"));

// Does a text mark this thing otherwise than as an owner? A mark the language writes a possessive after ("the {keeper}'s things": the
// pack's `grammar.possessive`: English 's, ’s; Spanish has none after a name) names whose they are, not that the thing is there; one such
// is no telling of the thing, so its `here` line is told. Only a text with a mark of the thing that is not followed so counts.
function marksPlain(t, id, pack) {
  if (!marks(t, id)) return false;
  const owner = pack.words?.grammar?.possessive || [];
  const marked = [...String(t).matchAll(/\{([^{}]*)\}/g)].filter(m => m[1] === id || m[1].endsWith("|" + id));
  return marked.some(m => { const after = t.slice(m.index + m[0].length); return !owner.some(p => after.startsWith(p)); });
}

// ---- A bare mark (BRIEF.md §6, "Markup") ------------------------------------------------------------------------------
// The thing a bare mark `{word}` names where a text is read, in room `roomId`: the thing whose id is the word; else the one thing of that
// room (thingsOf, js/picture.js: in it, or that can come there) with the word among its nouns, folded as the parser folds a noun (case,
// accents: normalise); else, none of the room's answering, the one thing the player carries that does. { id }, { several: [ids] } (two
// or more answer), or {} (none: the mark stays as written, a word and no thing). The one reading of a bare mark: the narrator writes
// its id into the text (resolveMarks), so the link a player clicks and the first-mention marking take it, and the checker reads it so
// (js/checks/mentions.js). (In a first language the word is often the id; in a second, `{lata}` for the thing `tin`, it never is.)
export function markOf(state, word, roomId, pack) {
  const objects = state.world.objects;
  if (Object.hasOwn(objects, word)) return { id: word };
  const g = pack.words?.grammar, w = normalise(String(word), g);
  const answer = (ids) => [...ids].filter(id => Object.hasOwn(objects, id) && (objects[id].words?.nouns || []).some(n => normalise(String(n), g) === w));
  for (const ids of [thingsOf(state, roomId), Object.keys(objects).filter(id => placeOf(state, id) === "player")]) {
    const found = answer(ids);
    if (found.length) return found.length === 1 ? { id: found[0] } : { several: found };
  }
  return {};
}

// A text with each bare mark that names one thing (markOf) and is not its id written out as `{word|id}`; anything else as written.
export function resolveMarks(t, state, roomId, pack) {
  if (typeof t !== "string" || !t.includes("{")) return t;
  return t.replace(/\{([^|{}]+)\}/g, (m, word) => {
    const r = markOf(state, word, roomId, pack);
    if (!r.id) return m;
    const label = properSpelling(state, r.id, word, pack);        // a proper name's word is shown as the name spells it
    return label ? (label === word && r.id === word ? m : `{${label}|${r.id}}`) : r.id !== word ? `{${word}|${r.id}}` : m;
  });
}
// The word as the name of a thing with a proper name spells it ("casildo" in "Casildo, el hortelano": "Casildo"), or null: the thing is not
// proper (properOf: the oak door stays "the oak door"), or the word is no word of its name. Case and accents aside, whole words only.
function properSpelling(state, id, word, pack) {
  const o = state.world.objects[id], name = o?.name ? text(o.name, pack) : null;
  if (!name || !properOf(o, name, pack)) return null;
  const w = fold(String(word).trim());
  if (!w) return null;
  const re = new RegExp(`(?<![\\p{L}\\p{N}])${w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\p{L}\\p{N}])`, "u"), at = re.exec(fold(name));
  return at ? name.slice(at.index, at.index + w.length) : null;
}

// A text with its first mention of a thing marked, `{label|id}`, or null if it names it nowhere a mark may go. The mention is its
// name as a sentence says it ("old coin", "Mrs Hale") or one of its nouns, whichever comes first (the longer at the same place), and
// it takes in the thing's own adjectives next to it ("the brass key", *la moneda antigua*), so a click names it plainly. Accents and
// case don't count (the word lists are often written without accents: "pertiga" finds *pértiga*). Never inside another mark, a
// `command`, or quotes ("…", «…», “…”).
function markFirst(t, id, state, pack) {
  if (typeof t !== "string") return null;
  const o = state.world.objects[id], words = o.words || {};
  const shut = [...t.matchAll(/\{[^}]*\}|`[^`]*`|"[^"]*"|«[^»]*»|“[^”]*”/g)].map(m => [m.index, m.index + m[0].length]);
  const open = (i, j) => !shut.some(([a, b]) => i < b && j > a);
  const plain = fold(t);
  const names = [...new Set([listName(id, state, pack), ...(words.nouns || [])].map(n => fold(String(n).trim())).filter(Boolean))];
  let best = null;
  for (const n of names) {
    const re = new RegExp(`(?<![\\p{L}\\p{N}])${n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\p{L}\\p{N}])`, "gu");
    for (const m of plain.matchAll(re)) {
      if (!open(m.index, m.index + n.length)) continue;
      if (!best || m.index < best[0] || (m.index === best[0] && n.length > best[1] - best[0])) best = [m.index, m.index + n.length];
      break;
    }
  }
  if (!best) return null;
  // Take in the thing's adjectives on either side (plain words of three letters or more: not "de", "of"), one space apart.
  const adj = new Set((words.adj || []).map(a => fold(String(a))).filter(a => a.length >= 3 && !/\s/.test(a)));
  let [i, j] = best;
  for (let m; (m = /(\p{L}+) $/u.exec(plain.slice(0, i))) && adj.has(m[1]) && open(i - m[0].length, i);) i -= m[0].length;
  for (let m; (m = /^ (\p{L}+)/u.exec(plain.slice(j))) && adj.has(m[1]) && open(j, j + m[0].length);) j += m[0].length;
  return t.slice(0, i) + "{" + t.slice(i, j) + "|" + id + "}" + t.slice(j);
}

// A text folded for finding words in it, one character for one, so places in it are places in the text: lower case, accents off.
const fold = (t) => String(t).split("").map(c => { const f = c.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(); return f.length === 1 ? f : c.toLowerCase(); }).join("");

// An echo's style: "echo text-echo echo-<kind>", and "tone-<tone>" when it has one (its colour: ui/log.css).
const echoStyle = (kind, tone) => "echo text-echo echo-" + kind + (tone ? " tone-" + tone : "");

// A paragraph's style with "aside" added: what the world said on its own (js/engine.js marks those effects).
const styled = (style) => [style, "aside"].filter(Boolean).join(" ");

// A thing's gender, number and proper-name mark as the pack wants them (Spanish agreement; no article before a proper
// name): { g, pl, proper } from its `words` and its name (js/words.js, whoOf: a person named with a title is proper), or nothing.
export const whoOf = (o, pack) => grammarFor(o, o?.name ? text(o.name, pack) : undefined, pack);

// What a hint says (the hints thing's frame goes round it, pack.framed): the world's line, or the commands that solve it, each step worded where
// it is played ("`Unlock gate with key`, then `North`": js/view.js, commandFor; the steps are the walkthrough's, js/walkthrough.js hintSteps), or
// that there's nothing left to find.
function hintText(e, state, pack) {
  if (e.none) return text("@hintNone", pack);
  if (e.commands) return text("@hintDo", pack, hintGroups(e, state, pack));
  return text(e.text, pack);
}
// The hint's commands in runs by room: [{ at, cmds }], `at` the room's name as shown for a run done in a room other than the one before
// it (the first run is compared with the room you are in), null for a run in that same room: each step says where it is done only when that
// changes, so a hint for what is right here reads plain.
function hintGroups(e, state, pack) {
  const groups = []; let at = e.from;
  for (const x of e.commands) {
    const c = commandFor(x.state, pack, x.step);
    if (!c) continue;
    const room = x.at ?? at;
    if (!groups.length || room !== at) groups.push({ at: room === at ? null : roomInSentence(room, state, pack), cmds: [] });
    at = room;
    groups.at(-1).cmds.push("`" + c.charAt(0).toUpperCase() + c.slice(1) + "`");
  }
  return groups;
}
// A room's name inside a hint: as the screen shows it above the picture (BRIEF.md §6: in capitals, in either language), with no article
// (Diego, 7 December 2026: «en DESPENSA», "in PANTRY"; no gender to guess, no proper name lowered).
function roomInSentence(id, state, pack) {
  const room = state.world.rooms[id];
  return room?.name ? text(room.name, pack) : pack.place;
}

// A room's description: its paragraphs (a skeleton room, BRIEF.md §1, has its `placeholder` line instead), then a line for each object lying there whose `here` is in force (hereNow) or that has its own
// `lies` line and has been taken (liesNow), then one line for what can be taken and lies there with neither ("There is a {coin} and a
// {key} here.": lyingLine), then where you are in it. A thing that moves (js/movers.js) has its `here` line marked, if the world didn't
// mark it, since it is somewhere else each time; one that came in after the description, in the same moment, is left out (`without`:
// its own line says it comes in). A thing the room's own text marks is named once: its `here` line is left out while it is the line it
// started with (`hereRetold`, set on the thing when a rule sets its `here`: then the line tells a change and is said again).
export function describe(state, roomId, pack, without = []) {
  const room = state.world.rooms[roomId];
  const said = (k) => resolveMarks(timed(text(k, pack), state, pack), state, roomId, pack);   // (a bare mark read in this room)
  const lines = [].concat(room.describe ?? room.placeholder ?? []).map(k => ({ text: said(k) }));
  const roomText = lines.map(l => l.text);                       // (what the room's own text marks: its things' `here` lines do not say it again)
  for (const [id, o] of Object.entries(state.world.objects)) if (o.at === roomId && (hereNow(state, id) || liesNow(state, id)) && !without.includes(id)
      && !(hereNow(state, id) && !o.hereRetold && roomText.some(t => marksPlain(t, id, pack))))
    lines.push({ text: isMover(o) && hereNow(state, id) ? markedLine(o.here, id, state, pack, roomId) : said(hereNow(state, id) ? o.here : o.lies) });
  const loose = lyingIn(state, roomId);
  if (loose.length) lines.push({ text: lyingLine(loose, state, pack) });
  lines.push(...inReachLines(state, roomId, pack, lines, without));
  const inside = state.player.in && state.world.objects[state.player.in];        // you're in or on something here
  if (inside && roomId === state.player.at)
    lines.push({ text: text(inside.enterable === "on" ? "@youAreOn" : "@youAreIn", pack, listName(state.player.in, state, pack), undefined, undefined, whoOf(inside, pack)) });
  return lines.map(l => ({ ...l, text: capitalised(l.text) }));
}

// The world's intro (its opening's `intro`, BRIEF.md §3): the short text shown once as a new game starts, in a paragraph of its own above
// the start room's (js/session.js, begin), read as a room's text is ([time], [way]). Never again: a game continued or loaded shows its kept
// story. [] for a world with none (a placeholder game).
export function introOf(state, pack) {
  const t = state.opening?.intro;
  return typeof t === "string" && t.trim() ? [{ text: capitalised(resolveMarks(timed(text(t, pack), state, pack), state, state.player.at, pack)) }] : [];
}

// Is a thing's `here` line said where it lies? A thing that can be taken: until it is first taken (decision 33, Inform's initial
// appearance: the line is for where it starts, "lies on the desk"; once it has been in your hands, wherever it is put down again, the
// stock line says it lies there). A rule of the world that moves it before then (the oars that slide out of the hut) keeps it. A thing
// that can't be taken, a person or a fixture: always (one that moves is moved by the game, js/movers.js, and the world writes its line).
function hereNow(state, id) {
  const o = state.world.objects[id];
  return !!o?.here && (o.portable !== true || !state.seen?.held?.includes(id));
}

// Is a thing's `lies` line said where it lies (decision 38)? A thing that can be taken, once it has been taken: the same moment its
// `here` stops, so exactly one of the two is in force for a thing that has both. It takes the place of the stock line.
function liesNow(state, id) {
  const o = state.world.objects[id];
  return !!o?.lies && o.portable === true && !!state.seen?.held?.includes(id);
}

// What the stock line of a room names (decision 15): the things that can be taken lying there (in the room itself, not inside
// something: what a container holds is said when it is opened), in the world's order, with no `here` or `lies` in force, but not the thing
// you are in or on, nor one marked `unnoticed` that nothing has brought up yet (it is there to be found).
function lyingIn(state, roomId) {
  return Object.entries(state.world.objects).filter(([id, o]) => o.at === roomId && o.portable === true && !hereNow(state, id) && !liesNow(state, id) && id !== state.player.in
    && noticed(state, id)).map(([id]) => id);
}

// The stock line for things lying in a room, each marked so it can be clicked: "There is a {coin} here.", "Aquí hay una {moneda} y
// unos {remos}." (the pack's `lying`, with each thing's gender, number and proper-name mark, as the `inside` line has them).
function lyingLine(ids, state, pack) {
  return text("@lying", pack, ids.map(id => `{${listName(id, state, pack)}|${id}}`), undefined, undefined, ids.map(id => whoOf(state.world.objects[id], pack)));
}

// What is in reach in a room but not in it directly (on or in another thing: a coin on a cart, a key in an open box), told after the room's
// own lines and its stock line: each thing that is in this room through other things, not shut away in a closed container, noticed (it and
// all that holds it), not the thing you are in or on, not held by a person (holderOf), and not marked by a line already told (lines). One with
// its own line in force (`here`, or `lies` once taken: hereNow, liesNow) is told by it, marked if the world didn't mark it; any other that can
// be taken is named in one stock line for each thing it lies on or in, in the world's order ("On the towel cart: a {shiny quarter}.";
// "In the box: a {pantry key}." for a container, a thing you get in or one you can carry: mints in a tin), the pack's `onIt` and `inIt`. What can't be taken and has no line
// of its own is the world's text's to tell, as in the room itself. [{ text }]
function inReachLines(state, roomId, pack, lines, without = []) {
  const objects = state.world.objects, out = [], groups = new Map();
  const told = (id) => [...lines, ...out].some(l => marks(l.text, id));
  for (const [id, o] of Object.entries(objects)) {
    if (o.at === roomId || !objects[o.at] || without.includes(id) || id === state.player.in || placeOf(state, id) !== roomId) continue;
    if (shut(state, id) || holderOf(state, id) || !chainOf(state, id).every(x => noticed(state, x)) || told(id)) continue;
    if (hereNow(state, id) || liesNow(state, id)) out.push({ text: markedLine(hereNow(state, id) ? o.here : o.lies, id, state, pack, roomId) });
    else if (o.portable === true) groups.set(o.at, [...(groups.get(o.at) || []), id]);
  }
  for (const [at, ids] of groups) {
    const still = ids.filter(id => !told(id)), h = objects[at];
    if (!still.length) continue;
    const key = h.container || h.enterable === "in" || h.portable === true ? "@inIt" : "@onIt";   // (a thing you can carry holds things in it: mints in a tin)
    out.push({ text: text(key, pack, [listName(at, state, pack), ...still.map(id => `{${listName(id, state, pack)}|${id}}`)], undefined, undefined,
      [whoOf(h, pack), ...still.map(id => whoOf(objects[id], pack))]) });
  }
  return out;
}

// A list in a sentence: "A, B or C" (`last` is the pack's " or " or " and ").
export const joined = (list, last) => (list.length > 1 ? list.slice(0, -1).join(", ") + last + list.at(-1) : list[0]);

// What you carry, from the state: "You are carrying: tin of mints." (names from the objects).
export function inventory(state, pack) {
  const names = state.player.carrying.map(id => listName(id, state, pack));
  if (!names.length) return text("@invEmpty", pack);
  return text("@invList", pack, joined(names, pack.and ?? pack.or));
}

// TIME: the part of the day, the world's weekday (if it has one), time and day of your adventure, worded by the pack.
function timeNow(state, pack, at = worldTime(state)) {
  const p = parts(at, state.time?.weekday);
  return text("@timeNow", pack, { part: partAt(at), weekday: p.weekday ? pack.weekdays[p.weekday] : null, time: hhmm(p), hour: p.hour, day: p.day });
}

// The phrase of a health echo: a hurt says the pack's own phrase for that step (echo.hurt), if it has one, else the state
// phrase the engine named (one rule, here); anything else says what the engine named.
function echoPhrase(e, pack) {
  return e.kind === "hurt" && e.level && pack.echo?.hurt?.[e.level] ? "@echo.hurt." + e.level : e.echo;
}

// The name of a thing you gained or lost, inside its echo: as the engine kept it at that moment (the thing may be gone by
// now), in this language, with the case a name has in a sentence (inSentence, with the mark the engine kept in `who`); the
// pack adds its article (`the`), or none for a proper name.
function heldName(e, who, state, pack) {
  return inSentence(e.name ? text(e.name, pack) : nameOf(e.thing, state, pack), who, pack);
}
// What the engine kept of the thing's grammar, and its name read as proper if it is a person named with a title (the thing, if it is
// gone from the world by now, is read as the engine kept it).
function heldWho(e, state, pack) {
  const o = state.world.objects[e.thing];
  return o && !e.who?.proper && properOf(o, e.name ? text(e.name, pack) : nameOf(e.thing, state, pack), pack) ? { ...e.who, proper: true } : e.who;
}

// STATUS: your health, one sentence per step (5 to 1; the pack has the words).
export function statusNow(state, pack) {
  return text("@statusNow", pack, { health: statusHealth(state) });
}
const statusHealth = (state) => Math.min(5, Math.max(1, Math.round(state.player.health)));

// STATUS as a paragraph: the sentence, the health it describes (for the bars) and its colour: 5 and 4 the healed
// colour, 3 to 1 the hurt colour (log.css).
export function statusLine(state, pack) {
  const level = statusHealth(state);
  return { text: statusNow(state, pack), style: "status " + (level >= 4 ? "status-healed" : "status-hurt"), level };
}

// STATUS, under the health line: the conditions you are in, one line each, in the order they started: its world's own
// `status` phrase, framed by the pack (statusCondition: a full stop), styled like the condition's start echo (its tone: harmful
// red, good green, neutral amber; js/conditions.js), close under the line before it. No bars. Nothing when you are in none.
function conditionsLine(state, pack) {
  return activeIds(state).map(id => state.conditions?.[id]).filter(d => typeof d?.status === "string")
    .map(d => ({ text: timed(text("@statusCondition", pack, text(d.status, pack)), state, pack), style: echoStyle("condition", conditionTone(d)) }));
}

// A thing's name inside a sentence ("You are carrying: tin of mints."): lower case first letter only if the language does
// that (grammar.lowerNames; not German, whose nouns keep their capital), so "Photo of Madrid" keeps "Madrid"; and never for
// a proper name (`words.proper`: "You are carrying: Monday."). The one rule for a name in a sentence: every line that names
// a thing comes through here (listName, and the echoes' heldName), and the pack adds its article with its own `the`,
// which leaves a proper name bare. (A name shown on its own, an inventory slot or a hover, keeps the world's capital.)
export function inSentence(name, who, pack) {
  const n = String(name ?? "");
  return pack.words?.grammar?.lowerNames && !who?.proper ? n.charAt(0).toLowerCase() + n.slice(1) : n;
}
export function listName(id, state, pack) {
  return inSentence(nameOf(id, state, pack), whoOf(state.world.objects[id], pack), pack);
}

// The world's time in a text: [time] ("a quarter past five", worded by the pack), [day] (3), [weekday] ("Sunday");
// and [way], the start room's way out ("the revolving door": the pack's `the`, then the thing's name).
// And any declared property, [thing.property] ([player.name], [bell.rung]): its number or string, nothing for a boolean
// or one that holds nothing yet; a name that isn't declared stays as written (js/fields.js, "Words from the state").
// And what the player typed to a question, [player.answers.<key>] ("Voss"), as typed; nothing before it is answered.
// Square brackets, because {…} marks objects.
// `at`: the world time it was said at (a line said before a jump in the same turn keeps its own time); `vals`: the
// properties it names as they were when it was said (the engine keeps them with the line, as it keeps the time).
export function timed(t, state, pack, at = worldTime(state), vals = undefined) {
  if (typeof t !== "string" || !t.includes("[")) return t;
  const p = parts(at, state.time?.weekday);
  return t.replace(/\[time\]/g, () => pack.timeWords(p))
          .replace(/\[day\]/g, String(p.day))
          .replace(/\[weekday\]/g, () => (p.weekday ? pack.weekdays[p.weekday] : ""))
          .replace(/\[way\]/g, () => wayName(state, pack))
          .replace(PROPERTY_WORD, (m, id, prop) => vals && (id + "." + prop) in vals ? vals[id + "." + prop] : propertyText(state, id, prop) ?? m)
          .replace(ANSWER_WORD, (m, key) => vals && ("player.answers." + key) in vals ? vals["player.answers." + key] : answerText(state, key));
}

// The start room's way out, named in a sentence ("the revolving door"; a proper name bare); nothing if there isn't one.
function wayName(state, pack) {
  const id = state.opening?.way, o = id && state.world.objects[id];
  return o ? pack.the(listName(id, state, pack), o) : "";
}

// A thing's name, as the world writes it (literal text, or an "@key"); its id if it has none.
export function nameOf(id, state, pack) {
  const o = state.world.objects[id];
  return o?.name ? text(o.name, pack) : id;
}

// A room's name for the title bar: its own, else the pack's.
export function placeName(state, pack) {
  const room = state.world.rooms[state.player.at];
  return room?.name ? text(room.name, pack) : pack.place;
}

// A text: "@key" (or "@key.0" for an item in a list) is looked up in the pack, anything else is used as it is.
// A pack entry can be a function of one value (e.g. your name) and, for a line that agrees with the thing it's about
// (Spanish), of that thing's gender and number: `who` ({ g, pl }, from the engine). A list of phrasings is picked from
// with `pick` (a random number from the engine), never the same one as `prev` picked.
export function text(t, pack, arg, pick, prev, who) {
  if (typeof t !== "string" || !t.startsWith("@")) return t;
  let v = t.slice(1).split(".").reduce((x, k) => (x == null ? x : x[k]), pack);
  if (Array.isArray(v)) {
    const n = v.length;
    let i = Math.floor((pick ?? 0) * n);
    if (prev !== undefined && n > 1 && Math.floor(prev * n) === i) i = (i + 1) % n;
    v = v[i];
  }
  if (typeof v === "function") return v.call(pack, arg, who);   // `this` is the pack (for its direction names…)
  return v ?? t;                                    // a missing key shows itself, so it's easy to spot
}

