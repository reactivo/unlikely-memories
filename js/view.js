// Screen helpers that read the state: the suggestion line for a clicked object or item, what USE alone offers, a thing's basic
// actions (`basicActions`), and the topics line. A thing's own command is offered only if it would be answered meaningfully, and not
// by a standard rule that only shows its examine (verbs.js `EXAMINED`, std_read) when its EXAMINE is the standard one too; which rule
// answers comes from engine.js `answers`, tried on a copy of the state. Pure.

import { text, tell, listName, nameOf, joined, inSentence, whoOf } from "./narrator.js?v=0.140.0";
import { properOf } from "./words.js?v=0.140.0";
import { parse } from "./parser.js?v=0.140.0";
import { answers, heardKey, topicLabel } from "./engine.js?v=0.140.0";
import { EXAMINED, ANSWERED } from "./verbs.js?v=0.140.0";
import { ACTIONS } from "./actions.js?v=0.140.0";
import { carried, within, person, holderOf, placeOf, inScope, sourceThing } from "./place.js?v=0.140.0";
import { receives } from "./use.js?v=0.140.0";
import { spellings, called } from "./names.js?v=0.140.0";
import { wayOf, waysOf, thingsFor, waysAsThings } from "./exits.js?v=0.140.0";
import { openness } from "./picture.js?v=0.140.0";
import { LISTEN } from "./opening.js?v=0.140.0";
import { actionOf, sameStep, ANSWER } from "./walkthrough.js?v=0.140.0";

// A command that names the room's scenery is answered by it only when it looks at it (its `says`, or "nothing special"):
// any other verb gets the stock "There's not much you can do with the door" (the parser's @sceneryOther), so it isn't
// offered ("Unlock door with key" inside the hut, whose door is only scenery there).
const scenic = (r) => r.error.say !== "@sceneryOther";

// A command read once per call. The offer lines ask the same questions of each candidate several times (is it worth offering, what
// does it do, is it a repeat, is it Examine), and each question is a parse and, for what a rule answers, a whole step of the engine,
// so one call keeps a memo: command → { r: its reading, a: what answers it (made when first asked) }. It lives as long as one
// call to suggestion, useLine, topicsLine or basicActions, on one state (never kept between calls: the state moves on).
const look = (memo, state, t, command) => {
  let x = memo.get(command);
  if (!x) memo.set(command, x = { r: parse(command, state, t), a: undefined });
  return x;
};
const answered = (x, state) => (x.a ??= answers(state, x.r.actions));

// Does a command name only what you hold (rule of what is offered: an offer names only what you hold)? A command about two things, one of which
// can be taken and is not on you ("Give chocolate bar to bouncer" once the bar is his, "Unlock door with key" before the key is found), is
// never offered; typed, it is answered as ever. Taking a thing (from where it lies) and what comes from someone (Order, Buy, asking for it)
// name the thing you would get: they stay. A command about one thing is never held back by this.
const GETS = new Set(["take", "order", "buy", "ask"]);
const inHand = (state, actions) => actions.every(a => !a.obj || !a.obj2 || GETS.has(a.verb)
  || [a.obj, a.obj2].every(id => state.world.objects[id]?.portable !== true || carried(state, id)));

// Is this command worth offering now: would it be read, accepted, and answered by a rule or the thing itself (not a
// verb's stock reply)? A command that names someone who isn't here, or does nothing, isn't shown.
function worthOffering(command, state, t, memo) {
  const x = look(memo, state, t, command), r = x.r;
  if (r.error?.scenery) return scenic(r);
  return !!r.actions && inHand(state, r.actions) && answered(x, state).meaningful;
}

// Which commands to offer for a thing: those worth offering (worthOffering), but never one the game would answer with
// its stock reply that only shows the thing's examine (verbs.js EXAMINED: std_read, for a thing with nothing else to
// answer reading it), when its EXAMINE is the stock one too: READ of a thing whose writing its EXAMINE already shows.
// A command a rule of the game answers (a world's, the opening's) is always offered, even if it says what EXAMINE says; so is
// EXAMINE itself, and a command about another thing (the chair's "Read card"). Pure: the thing's EXAMINE is tried once per line, only when a command needs it.
function offering(state, t, id, memo) {
  let plain;
  return (command) => {
    const x = look(memo, state, t, command), r = x.r;
    if (r.error?.scenery) return scenic(r);
    if (!r.actions || !inHand(state, r.actions)) return false;
    const a = answered(x, state);
    if (!a.meaningful) return false;
    const repeats = r.actions.length === 1 && r.actions[0].obj === id && EXAMINED.has(a.rules[0]);
    if (!repeats) return true;
    plain ??= answers(state, [{ verb: "examine", obj: id }]).rules[0] === "std_examine";
    return !plain;
  };
}

// What a command does, as the rule that answers it and the things it is about: two commands with the same are the same command
// worded two ways ("Sit on bench", "Get on bench"; "Read summons", "Examine summons"), and only one is offered. Null for a command
// the game doesn't read as actions (a piece of scenery's line): those are told apart by their words.
function sameAs(state, t, command, memo) {
  const x = look(memo, state, t, command), r = x.r;
  if (!r.actions) return null;
  const a = answered(x, state);
  // (opening a locked thing and unlocking it with its key are one command; so `obj2` of the unlock rule is not told apart)
  return r.actions.map((x, i) => [a.rules[i], x.obj, a.rules[i] === "std_unlock" ? null : x.obj2, x.dir, x.topic, x.text, x.scenery].join("|")).join(";");
}

// The commands of a list without the repeats: the first of each kind stays (sameAs).
function distinct(state, t, commands, memo) {
  const seen = new Set();
  return commands.filter(c => { const k = sameAs(state, t, c, memo) ?? "~" + c; return !seen.has(k) && seen.add(k); });
}

// Everything you've come across: held, seen, visited, or an idea brought up (a topic about it can be offered).
function known(state) {
  const s = state.seen || {};
  return new Set([...(s.held || []), ...(s.things || []), ...(s.visited || []), ...(s.ideas || [])]);
}

// The topics someone offers to talk about: their own (those they have an answer for), about things you've come
// across (held, seen, a place you've been) or ideas that have come up. Topic fields: `about` (the object, room or idea it's
// about; else its key), `open` (offered from the start), `label` (how the command names it; else its first word).
// [{ key, label, heard }], not yet asked in this visit (`state.asked`: it leaves the list, and a new visit lists it again): the new ones
// first, then the heard ones (grey), each group in the order written. A topic is heard while the line
// kept for it when it was asked (`state.heard`, js/engine.js) is the line it says now: a line a rule or a change has since altered
// makes it new again; a game saved before has nothing heard.
export function offeredTopics(state, id) {
  const topics = state.world.objects[id]?.topics;
  if (!topics) return [];
  const seen = known(state), kept = state.heard?.[id] || {}, asked = new Set(state.asked?.[id] || []);
  const all = Object.entries(topics)
    .filter(([k, t]) => k !== "default" && t && typeof t === "object" && !asked.has(k) && (t.open || seen.has(t.about ?? k)))
    .map(([k, t]) => ({ key: k, label: topicLabel(k, t), heard: Object.hasOwn(kept, k) && kept[k] === heardKey(t) }));
  return [...all.filter(x => !x.heard), ...all.filter(x => x.heard)];
}

// The topics line as the screen draws it: { text, heard }. `text` is what is said after someone answers you: what you could ask them
// about, as commands ("Mr Ambrose:\n`Ask about umbrella`,\n`Ask about crate`."), at most five, the new ones first so a heard one never
// pushes a new one out; `heard`: the commands of the list that are heard (the screen draws them grey and still tappable; ui/log.js).
// Nothing left to ask in this visit: "Nothing new to ask Mr Ambrose (for now)." alone, "(for now)" while they still have
// topics you haven't uncovered. Null for someone with no topics at all. What you asked leaves the list for the visit; what you heard is kept for the whole game.
export function topicsOffer(state, t, id) {
  const topics = state.world.objects[id]?.topics;
  if (!topics) return null;
  const memo = new Map();
  const offered = offeredTopics(state, id).filter(x => worthOffering(text("@askAbout", t, x.label), state, t, memo)).slice(0, 5);
  const name = nameOf(id, state, t);
  const seen = known(state);
  const hidden = Object.entries(topics).some(([k, x]) => k !== "default" && x && typeof x === "object" && !x.open && !seen.has(x.about ?? k));
  // (named in a sentence, with its article: "to the fitter", "a la abuela"; the heading above is the name on its own)
  const nothing = () => contracted(t, text("@talkedOut", t, { name: listName(id, state, t), forNow: hidden }, undefined, undefined, whoOf(state.world.objects[id], t)));
  if (!offered.length) return { text: nothing(), heard: [] };
  // One topic a line, under the name (the list reads down: Diego, 15 November 2026, once long commands could wrap and
  // the topics ran together into a block): "The Minister:\n`Ask about a`,\n`Ask about b` or\n`Ask about c`." (the log
  // keeps the line breaks: ui/log.css, .suggest).
  const commands = offered.map(x => text("@askAbout", t, x.label));
  const items = commands.map(c => "`" + c + "`");
  const rows = items.map((x, i) => x + (i < items.length - 2 ? "," : i === items.length - 2 ? t.or.trimEnd() : "."));
  const list = name + ":\n" + rows.join("\n");
  return { text: list, heard: commands.filter((c, i) => offered[i].heard) };
}
export const topicsLine = (state, t, id) => topicsOffer(state, t, id)?.text ?? null;

// Is it in your hands (in the inventory's slots, not inside something you carry)?
const inHands = (state, id) => state.player.carrying.includes(id);

// What a thing shows about itself, from its own fields: its inventory side (when carried: `heldActions`) and its room side. The
// `actions` are the world's own, the commands special to it; what every thing of its kind offers is basicActions.
function sources(state, t, id) {
  const own = state.world.objects[id];
  const said = (list) => list.map(x => text(x, t));              // (the practice thing's action is the pack's: "@practice.action")
  const item = own && own.name && { name: text(own.name, t), actions: said(own.heldActions || own.actions || []) };
  const obj = own && own.name && { name: text(own.name, t), note: own.note && text(own.note, t), actions: said(own.actions || []) };
  return { item, obj };
}

// Is this command an Examine, by the verb it is typed with ("Examine key", "Examinar llave")? The one test for what a click line leaves out
// (the click examined already) and for "only Examine left" in USE.
const examiningCommand = (t) => (x) => (t.words?.verbs?.examine || []).some(v => (x.toLowerCase() + " ").startsWith(v + " "));

// ---- What the engine offers for a thing: its basic actions -----------------------------------------------------------------

// The verbs of a thing's own answer lines that are not offered (decision 9 of docs/engine-audit/PLAN.md): the ones that mostly refuse
// (take, drop, put, give, throw, attack), `lock` (which is the lock itself, not a line), and `talk`, which the person row offers.
const NOT_OFFERED = new Set(["take", "drop", "put", "give", "throw", "attack", "lock", "unlock", "talk"]);
// The answer lines that say where you go, offered as the pack's phrase for it (basic.<phrase>) rather than the verb's first word
// (a `climb` line is the verb's own word: "Trepar farol"; "Subir X" is for a way up).
const POSITION = { enter: "enterIn", sit: "enterOn" };

// A command as the language writes it: a preposition and the article of a name that starts with its own come together as the pack's
// contractions say (`grammar.contractions`, read backwards: Spanish "Llamar a el último farol" → "Llamar al último farol", "Salir de el
// coche" → "Salir del coche"; English has none). A capital "El" starts a proper name and stays ("de El Escorial"). The parser reads the
// contraction back (js/parser.js).
function contracted(t, command) {
  return Object.entries(t.words?.grammar?.contractions || {}).reduce((c, [short, [prep, article]]) =>
    c.replace(new RegExp(`(^|\\s)${prep} ${article}(?=\\s)`, "g"), `$1${short}`), command);
}

// A reading of a one-thing command as that one action and nothing more: no second thing, and none of what the parser adds with one
// (`prep`, `obj2`), no topic, no words, no scenery. A name the parser splits ("Take parrot in a cage": a taking of the parrot from
// itself) is not read back by it.
const alone = (a) => a.prep == null && a.obj2 == null && a.topic == null && a.text == null && a.scenery == null;

// A command for a thing, worded by the pack: `phrase` (the pack's, a function of the noun) with the thing named as its name writes it
// (js/names.js), the first spelling the parser reads as that one action on the thing (alone), of the kind `reads` expects. Null when none does.
function wording(state, t, id, phrase, reads, memo) {
  const said = (n) => contracted(t, phrase(n));
  const o = state.world.objects[id], name = nameOf(id, state, t);
  const x = called(o, name, (n) => {
    const r = look(memo, state, t, said(n)).r, a = r.actions?.length === 1 && r.actions[0];
    return !!a && alone(a) && reads(a);
  }, t.titled, { lowerNumbers: t.lowerNumbers, little: t.words?.grammar?.nameLittle, proper: properOf(o, name, t) });
  return x === null ? null : said(x);
}

// What a click on a thing types (js/turn.js, examineObject): the pack's examine verb and the name the click showed ("Examine tin"), when that
// reads as examining that one thing (alone); else the name as a command writes it (wording: "Examine parrot", for "parrot in a cage").
// The name is worded as a sentence says it (inSentence): a mark at a sentence's start shows its capital, which the command drops
// (a proper name keeps its own).
export function examineCommand(state, t, id, label) {
  label = inSentence(label, whoOf(state.world.objects[id], t), t);
  const verb = t.words.verbs.examine[0], typed = verb.charAt(0).toUpperCase() + verb.slice(1) + " " + label;
  const a = parse(typed, state, t).actions;
  if (!(a?.length === 1 && a[0].verb === "examine" && a[0].obj === id && !alone(a[0]))) return typed;
  return (t.basic?.examine && wording(state, t, id, t.basic.examine, (x) => x.verb === "examine" && x.obj === id, new Map())) || typed;
}

// The phrase for any verb: the pack's own (basic.listen, "Listen to X"), else the verb's first word with what it takes before its
// object ("Push X", "Tirar de X"); a verb the world added has its own words.
function phraseFor(state, t, verb) {
  if (t.basic?.[verb]) return t.basic[verb];
  const word = t.words?.verbs?.[verb]?.[0] ?? state.vocab?.[verb]?.words?.[0], prep = t.words?.grammar?.verbPreps?.[verb];
  if (!word) return null;
  const said = word.charAt(0).toUpperCase() + word.slice(1) + (prep ? " " + prep : "");
  return (x) => said + " " + x;
}

// The two-thing commands, each worded as a player types them ("Unlock hut door with key"): the first thing named as its name writes it,
// the second by its first noun (js/names.js), and the whole name or an adjective and the noun when the short one would mean two things (two keys). The first wording the parser reads as
// exactly this action, and that is answered by a rule or the thing (never a stock reply or what is so already; a refusal in the world's own words is offered). A put the game answers only with its
// plain "put it in" (std_put_in) is offered only into a container you carry (decision 7: it works anywhere, but the world has no reason to
// invite it). Null when there is none.
function pairCommand(state, t, verb, a, b, memo) {
  const objects = state.world.objects;
  const lowerNumbers = t.lowerNumbers, little = t.words?.grammar?.nameLittle;
  const spelt = (id, how) => spellings(objects[id], nameOf(id, state, t), t.titled, { lowerNumbers, little, proper: properOf(objects[id], nameOf(id, state, t), t), ...how }).slice(0, 6);
  const A = spelt(a), B = spelt(b, { second: true });
  if (!A.length || !B.length || !t.useWith?.[verb]) return null;
  const worth = (command) => {
    const l = look(memo, state, t, command), r = l.r, x = r.actions?.length === 1 && r.actions[0];
    if (!x || !(x.verb === verb || (verb === "unlock" && x.verb === "open")) || x.obj !== a || x.obj2 !== b || !inHand(state, r.actions)) return false;
    const got = answered(l, state);
    return got.meaningful && !(verb === "put" && got.rules[0] === "std_put_in" && !carried(state, b));
  };
  for (let n = 0; n < A.length + B.length - 1; n++)
    for (let i = 0; i <= n; i++) if (i < A.length && n - i < B.length) { const c = contracted(t, t.useWith[verb](A[i], B[n - i])); if (worth(c)) return c; }
  return null;
}

// Unlocking, from either thing's line: "Unlock chest with key" on the locked thing when its key is on you, and on the key for each
// locked thing here that it opens.
function unlockActions(state, t, id, memo) {
  const objects = state.world.objects, own = objects[id], out = [];
  if (own.locked && own.lock?.key && objects[own.lock.key] && carried(state, own.lock.key)) out.push(pairCommand(state, t, "unlock", id, own.lock.key, memo));
  if (carried(state, id)) for (const d of Object.keys(objects)) if (d !== id && objects[d].locked && objects[d].lock?.key === id && inScope(state, d)) out.push(pairCommand(state, t, "unlock", d, id, memo));
  return out.filter(Boolean);
}

// What a thing offers by what it is (ARCHITECTURE.md §3, "What the engine offers"; docs/engine-audit/PLAN.md, stage 3), from its properties
// and where you are, worded by the pack (`basic`) and the thing's name. Never Examine (a click examines already) and never Drop. Every
// command passes `offering`: read, and answered by a rule or the thing, never a stock reply or what is so already; a refusal in the
// world's own words is offered (a lock's `says`, a shut way's line, what a thing costs: js/verbs.js, GENERIC).
// So the list below says what is tried, and `offering` decides (a command naming a second thing that can be carried, only while it is
// on you: `inHand`), but for a locked thing's Open, which needs only to be accepted. [] for a thing out of reach.
//   portable, in reach, no one holds it, not what you are on ......... Take
//   a person (`topics` or `talk`) ..................................... Talk to
//   `enterable`, in the room, not a way, you not in it ................ Enter / Sit on        (in it: Get out of / Get off)
//   a closed container ................................................ Open               (carried, open: Close)
//   locked, its key on you; a key for a lock here ..................... Unlock X with key
//   locked, its key not on you ........................................ Open, always (the lock's line or the stock one; the picture shakes)
//   `door`, in the room ............................................... Go through            (OPEN, ENTER and the direction go too)
//   `leads`, in the room .............................................. Enter / Climb / Climb down  (OPEN goes that way too)
//   a line for a verb (listen, push, smell, read…) .................... that verb, but not take, drop, put, give, throw, attack
//   `use: "pull"` ..................................................... that verb
//   a source (a thing's `from` names it) .............................. Order X / Buy X (what costs something), while it can come
//   the opening: the hints thing .. Listen to (its way out is a `door` or `leads`, above)
// `held`: the inventory's side (the thing is in your hands), which has no Take and no sitting on it.
export function basicActions(state, t, id, held = inHands(state, id), memo = new Map()) {
  const o = state.world.objects[id], b = t.basic;
  if (!o || !b || !inScope(state, id)) return [];
  const is = (...verbs) => (a) => a.obj === id && verbs.includes(a.verb);
  const room = state.player.at, here = placeOf(state, id) === room, op = state.opening;
  const way = wayOf(o), goes = (dir) => (a) => a.verb === "go" && a.dir === dir;
  const out = [], add = (phrase, reads) => { const c = phrase && wording(state, t, id, phrase, reads, memo); if (c) out.push(c); };

  if (o.portable && o.at !== "player" && !held && !holderOf(state, id) && state.player.in !== id && o.take == null) add(b.take, is("take"));
  if (person(o)) add(b.talk, is("talk"));
  if (state.player.in === id) add(o.enterable === "on" ? b.exitOn : b.exitIn, is("exit"));
  else if (o.enterable && here && !held && !way) add(o.enterable === "on" ? b.enterOn : b.enterIn, is("enter", "sit", "climb", "lie"));
  if (o.container && !o.open && !o.locked) add(b.open, is("open"));
  if (o.container && o.open === true && carried(state, id)) add(b.close, is("close"));
  const unlocks = unlockActions(state, t, id, memo);
  out.push(...unlocks);
  // A locked thing whose key is not in hand always offers Open, a line of its own or not (Diego, 30 November 2026: "The clue needs to stay
  // for locked doors and other locked things"): trying it shakes the picture and says the lock's line, else the stock one. Kept apart from
  // `offering`, which would drop the stock answer; it needs only to be read as opening it and accepted.
  let tryLock = null;
  if (o.locked && !unlocks.length && b.open && (tryLock = wording(state, t, id, b.open, is("open"), memo))) out.push(tryLock);
  // (a door is gone through, whichever way it faces; stairs and the like are climbed or entered by the way they go: each of
  // their ways, for stairs both up and down. Open, or shut with a line of its own: locked, out of hours, wanting something)
  if (way && here) for (const [phrase, dir] of wayPhrases(o, b)) add(phrase, goes(dir));
  for (const verb of ANSWERED) {
    const line = o[verb], spec = ACTIONS[verb];
    if (NOT_OFFERED.has(verb) || !(typeof line === "string" || (Array.isArray(line) && line.length))) continue;
    if (spec.object === "none" || spec.absent || spec.speech) continue;
    if (verb in POSITION) { if (!o.enterable && !way) add(b[POSITION[verb]], is(verb)); continue; }
    add(phraseFor(state, t, verb), is(verb));
  }
  if (typeof o.use === "string" && o.use) add(phraseFor(state, t, o.use), is(o.use));
  // what comes from it (`from`), by what it is (decision 51): Buy X when it costs (`requires`); else from a thing (a cask) it is taken ("Take X"); from a person, Order X when it is eaten or drunk (it is served), and any other free thing is handed over by the conversation's own topic for it
  // (nothing apart), or, with no topic for it, by asking for it ("Ask Dot for X"), the pack's `steps.askFor`.
  for (const [x, thing] of Object.entries(state.world.objects)) if (thing.from === id) {
    const topics = Object.entries(o.topics || {}).some(([k, tp]) => k !== "default" && tp && typeof tp === "object" && (k === x || tp.about === x));
    const verb = thing.requires ? "buy" : sourceThing(state, x) ? "take" : thing.consumable === true ? "order" : null;   // (what costs is bought, from a kiosk too)
    const c = verb ? b[verb] && wording(state, t, x, b[verb], (a) => a.verb === verb && a.obj === x, memo)
      : person(o) && !topics ? askingFor(state, t, id, x, memo) : null;
    if (c) out.push(c);
  }
  if (op && id === op.hints) add(b.listen, is(...LISTEN));
  const ok = offering(state, t, id, memo);
  return out.filter(c => c === tryLock ? answered(look(memo, state, t, c), state).works : ok(c));
}

// "Ask Dot for X", the step worded as commandFor words it, only when the parser reads it back as that step (the world's own wording of a thing,
// its `actions`, may come first in commandFor and read as something else). Null otherwise.
function askingFor(state, t, who, x, memo) {
  const step = { verb: "ask", obj: who, obj2: x }, c = commandFor(state, t, step), r = c && look(memo, state, t, c).r;
  return r?.actions?.length === 1 && sameStep(r.actions[0], step) ? c : null;
}

// ---- A step of a puzzle, worded --------------------------------------------------------------------------------------------------
// A step of a puzzle's solve (js/walkthrough.js: a direction, or an action by id), as a player types it in the game's language, in the state where it
// is played: the first wording the parser reads back as that same step (sameStep). The hints' last level says them (js/narrator.js), and the checker's
// endings are them (js/check.js). A direction whose way is a thing in the room is worded as the game offers it on that thing ("Go through the gate", "Climb up the stairs") when that reads back as the same move, else it is the pack's word for it ("North"); an answer, the pack's yes or no, or the words; a thing is named as its
// name writes it (js/names.js), and the second thing of a pair as the USE line names it. A command one of its things offers (the world's own wording)
// comes first; then the pack's phrases: `basic` for one thing, `useWith` and `steps` for a second thing, a question and a wait, else the verb's first word. When no wording reads back (never, for a world the checker
// accepts: tests/world-suite.js), the first one; null only for what is no step at all.
export function commandFor(state, t, s) {
  const a = actionOf(state, s).action ?? (s && typeof s === "object" ? s : typeof s === "string" ? { verb: "go", dir: s } : null);
  if (!a || typeof a.verb !== "string") return null;
  const o = state.world.objects, memo = new Map(), tries = [], st = t.steps || {};
  const cap = (x) => x.charAt(0).toUpperCase() + x.slice(1);
  const names = (id, second = false) => (o[id] ? spellings(o[id], nameOf(id, state, t), t.titled, { lowerNumbers: t.lowerNumbers, little: t.words?.grammar?.nameLittle, proper: properOf(o[id], nameOf(id, state, t), t), second }).slice(0, 6) : [id]);
  const one = (phrase, id) => { if (phrase) for (const n of names(id)) tries.push(contracted(t, phrase(n))); };
  const two = (phrase, x, y) => {
    if (!phrase) return;
    const A = names(x), B = names(y, true);
    for (let n = 0; n < A.length + B.length - 1; n++) for (let i = 0; i <= n; i++) if (i < A.length && n - i < B.length) tries.push(contracted(t, phrase(A[i], B[n - i])));
  };
  const word = (verb) => t.words?.verbs?.[verb]?.[0] ?? state.vocab?.[verb]?.words?.[0];
  const { verb } = a;
  // The world's own wording first: a command its things offer (`actions`, `heldActions`) that is this same step ("Put Monday on calendar").
  for (const id of [a.obj, a.obj2]) for (const x of [...(o[id]?.actions || []), ...(o[id]?.heldActions || [])]) if (typeof x === "string") tries.push(text(x, t));
  if (verb === "go" && a.dir) {
    // A way that is a thing (a door, stairs, a hole) is worded as the game offers it on that thing ("Go through the gate", "Climb up the stairs", "Enter the hut"),
    // when the parser reads it back as this same move; the compass word otherwise (the loop below keeps the first that reads back).
    const here = state.player.at, ways = new Map();
    for (const { id } of [...thingsFor(state.world, here, a.dir), ...(a.dir === "in" || a.dir === "out" ? waysAsThings(state.world, here, a.dir) : [])]) ways.set(id, o[id]);
    if (t.basic) for (const [id, thing] of ways) for (const [phrase] of wayPhrases(thing, t.basic)) one(phrase, id);
    tries.push(...[t.dirs?.[a.dir], ...(t.words?.dirs?.[a.dir] || [])].filter(Boolean).map(cap));
  }
  else if (verb === ANSWER) tries.push(a.value !== undefined ? cap(String(t.words?.[a.value]?.[0] ?? a.value)) : String(a.text ?? ""));
  else if (verb === "ask" && a.obj && a.topic && a.topic !== "?") {
    const topic = o[a.obj]?.topics?.[a.topic], labels = [topic?.label, ...(topic?.words || []), a.topic].filter(x => typeof x === "string");
    for (const l of labels) one(st.askAbout && ((who) => st.askAbout(who, l)), a.obj);
  }
  else if (verb === "ask" && a.obj && a.obj2) two(st.askFor, a.obj, a.obj2);
  else if (verb === "wait" && a.obj) one(st.waitFor, a.obj);
  else if (a.obj && a.obj2) {
    const phrase = phraseFor(state, t, verb);
    two(t.useWith?.[verb] ?? st[verb] ?? (phrase && st.other && ((x, y) => st.other(phrase(x), y))), a.obj, a.obj2);
  }
  else if (a.obj) {
    const enterable = o[a.obj]?.enterable === "on" ? "enterOn" : "enterIn";
    one(verb === "enter" ? t.basic?.[enterable] : verb === "sit" ? t.basic?.enterOn : phraseFor(state, t, verb), a.obj);
  }
  else if (a.text !== undefined && word(verb)) tries.push(cap(word(verb)) + " " + a.text);
  else if (word(verb)) tries.push(cap(word(verb)));
  for (const c of tries) { const r = look(memo, state, t, c).r; if (r.actions?.length === 1 && sameStep(r.actions[0], a)) return c; }
  return tries[0] ?? null;
}

// The pack's phrase for going through a thing that is a way, for each of its ways: a door is gone through, stairs and the like climbed or entered
// by the way they go. [[phrase, dir], …]
const wayPhrases = (o, b) => waysOf(o).map(dir => [o.door ? b.goThrough : dir === "u" ? b.climbUp : dir === "d" ? b.climbDown : b.enterIn, dir]);

// The line offered when a way has just opened (a door, a gate, a hatch, bars, stairs: a thing with `door` or `leads`): the same dim suggestion line a
// click on it gives, with only the commands that go through it ("Fire door: `Go through the fire door`."), never the compass direction. They are the
// click's own (basicActions' way commands, a world's own wording of the same command in their place). Null when the way is not here, or nothing is offered for it.
export function wayOffer(state, t, id) {
  const o = state.world.objects[id], b = t.basic;
  if (!o || !b || !waysOf(o).length || !inScope(state, id) || placeOf(state, id) !== state.player.at) return null;
  const memo = new Map(), ok = offering(state, t, id, memo);
  const engine = distinct(state, t, wayPhrases(o, b).map(([phrase, dir]) =>
    wording(state, t, id, phrase, (a) => a.verb === "go" && a.dir === dir, memo)).filter(c => c && ok(c)), memo);
  if (!engine.length) return null;
  const key = (c) => sameAs(state, t, c, memo) ?? "~" + c, mine = new Set(engine.map(key)), { obj } = sources(state, t, id);
  const actions = merged(state, t, engine, obj.actions.filter(ok), memo).filter(c => mine.has(key(c)));
  return obj.name + ": " + joined(actions.map(x => "`" + x + "`"), t.or) + ".";
}

// The offer lines a moment earns: for each way (a thing with `door` or `leads`) the moment opened (unlocked with its key, set unlocked or open by a
// rule), after what it said, the line that offers going through it (wayOffer). `was`: the game before the moment, so a way that was open already offers nothing again.
export function offers(applied, state, t, was = null) {
  if (state.ended) return [];
  const ids = [];
  for (const e of applied) {
    const opened = typeof e.set === "string" && ((e.set.endsWith(".open") && e.to === true) || (e.set.endsWith(".locked") && e.to === false));
    const id = typeof e.unlock === "string" ? e.unlock : opened ? e.set.split(".")[0] : null;
    if (id && !ids.includes(id)) ids.push(id);
  }
  return ids.filter(id => { const o = state.world.objects[id]; return o && waysOf(o).length && openness(o) === true && !(was && openness(was.world.objects[id]) === true); })
    .map(id => wayOffer(state, t, id)).filter(Boolean);
}

// The engine's commands for a thing and the world's own, as one list without repeats: the engine's first, and where the world words the
// same command (the same rule answering it about the same things) its string is the one shown, in the engine's place.
function merged(state, t, engine, world, memo) {
  const key = (c) => sameAs(state, t, c, memo) ?? "~" + c;
  const list = distinct(state, t, engine, memo), keys = list.map(key);
  for (const c of distinct(state, t, world, memo)) {
    const at = keys.indexOf(key(c));
    if (at < 0) { list.push(c); keys.push(key(c)); } else list[at] = c;
  }
  return list;
}

// A list of commands with Examine last: the engine's own "Examine X" (the pack's basic.examine, worded as the thing's name writes it),
// whatever the world wrote for the same command moved out of the way. Examine is every thing's, so the world never writes it
// (decision 25 of docs/engine-audit/PLAN.md). Like every command it must pass `offering`; a thing that can't be named in a command
// (no noun that reads) simply has none.
function withExamine(state, t, id, list, memo) {
  const c = t.basic?.examine && inScope(state, id) && wording(state, t, id, t.basic.examine, (a) => a.obj === id && a.verb === "examine", memo);
  if (!c || !offering(state, t, id, memo)(c)) return list;
  // (a world's own Examine of this thing, worded as it likes, makes way for the engine's; a command that merely shares its answer, a READ
  // that the same rule answers, stays)
  const examines = (x) => { const a = look(memo, state, t, x).r.actions; return a?.length === 1 && a[0].verb === "examine" && a[0].obj === id; };
  return [...list.filter(x => !examines(x)), c];
}

// The line shown when an object or item is clicked: "Name: note. <ACTION>, <ACTION> or <ACTION>."
// What it offers: its basic actions (basicActions), then the world's own `actions` (`heldActions` when carried), those worth offering now
// and not a stock repeat of its EXAMINE (offering); where both word the same command, the world's string. Null for an unknown object.
// examined: it has just been examined (a clicked object in the story), so no note and no "Examine…" action, which
// would only repeat what was just said; null if nothing else is left to suggest.
export function suggestion(state, t, id, fromInventory, examined = false) {
  const { item, obj } = sources(state, t, id);
  let src, note;
  if (fromInventory) src = item;
  else {
    if (!obj) return null;
    src = (inHands(state, id) && item) || obj;
    note = obj.note;
  }
  if (!src) return null;
  const memo = new Map();
  const own = (examined ? src.actions.filter(x => !examiningCommand(t)(x)) : src.actions).filter(offering(state, t, id, memo));
  const listed = merged(state, t, basicActions(state, t, id, fromInventory || inHands(state, id), memo), own, memo);
  const actions = examined ? listed : withExamine(state, t, id, listed, memo);       // (a click just examined it: no Examine to offer)
  if (examined && !actions.length) return null;
  if (examined) note = null;
  const a = actions.map(x => "`" + x + "`");                                    // each action as a <COMMAND>
  if (!a.length) return src.name + (note ? ": " + note.replace(/\.$/, "") : "") + ".";   // nothing to suggest
  return src.name + ": " + (note ? note + " " : "") + joined(a, t.or) + ".";   // "A, B or C"
}

// ---- USE on its own ----------------------------------------------------------------------------------------------------

// What you could do with a thing when you type USE and its words alone (nothing means it by itself): "Use the key how?
// `Unlock door with key` or `Examine key`." The two-thing actions that would work here and now first: put what you carry in
// an open container that is here, give what you carry to someone here who would take it, unlock what is locked and here with the key you
// carry; then the thing's basic actions (basicActions), then the world's own `actions` (the same source as the line shown when it is
// clicked). Only commands that would be read and answered by a rule or the thing (never a stock reply or what is so already), at most five.
// Null when nothing is left to offer, or only Examine (the stock reply then: nothing to use it for).
export function useLine(state, t, id) {
  const objects = state.world.objects, own = objects[id];
  if (!own || !t.useWith) return null;
  const here = Object.keys(objects).filter(x => x !== id && inScope(state, x));
  const pairs = [], memo = new Map();
  if (carried(state, id))
    for (const c of here) {
      if (objects[c].container && objects[c].open && objects[id].at !== c && !within(state, c, id)) pairs.push(pairCommand(state, t, "put", id, c, memo));
      if (receives(state, c)) pairs.push(pairCommand(state, t, "give", id, c, memo));
    }
  pairs.push(...unlockActions(state, t, id, memo));
  const { item, obj } = sources(state, t, id), src = (inHands(state, id) && item) || obj;
  const worlds = (src?.actions || []).filter(offering(state, t, id, memo));
  const commands = withExamine(state, t, id, merged(state, t, [...pairs.filter(Boolean), ...basicActions(state, t, id, undefined, memo)], worlds, memo), memo);
  if (commands.every(examiningCommand(t))) return null;         // (only Examine, or nothing: the stock reply)
  const list = [...new Set(commands)].slice(0, 5).map(x => "`" + x + "`");
  return text("@useHow", t, { name: listName(id, state, t), list: joined(list, t.or) }, undefined, undefined, whoOf(own, t));
}

// What a turn said, as story paragraphs: the narrator's, and for USE alone (the engine's `useHow`) what you could do with the
// thing, or the stock reply when nothing is worth offering.
export function story(applied, state, t) {
  const out = [];
  let run = [];
  for (const e of applied) {
    if (!e.useHow) { run.push(e); continue; }
    out.push(...tell(run, state, t));
    run = [];
    out.push({ text: useLine(state, t, e.useHow) ?? text("@replies.use", t, undefined, e.pick, undefined, state.world.objects[e.useHow]?.words) });
  }
  out.push(...tell(run, state, t));
  return out;
}
