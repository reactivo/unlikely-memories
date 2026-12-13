// Engine: the only code that changes the game. Takes a state and an action (or a tick) and returns a new state
// plus the effects it applied (ARCHITECTURE.md §4–5). Pure: no page, no timers, no clock of its own —
// the game time `at` comes in with the input. The state passed in is never changed.
// The effects are a table of handlers (EFFECTS), keyed and ordered as fields.js FIELDS.effect (the order an effect with two main keys
// is read in); TOUCHES says which id each kind touches.

import { random, between } from "./random.js?v=0.140.0";
import standardVerbs from "./verbs.js?v=0.140.0";
import { DIRECTIONS, BACK } from "./space.js?v=0.140.0";
import { compilePlan, roomBeside } from "./plan.js?v=0.140.0";
import { clean, isLine } from "./shapes.js?v=0.140.0";
import { isExitObject, exitTo, exitConditions, wayAt, connectedExit, waysOf } from "./exits.js?v=0.140.0";
import { readPicture, editPicture } from "./picture.js?v=0.140.0";
import { worldTime, parts, partAt, moveTo, schedule as scheduleOf, occursBetween, WEEKDAYS } from "./time.js?v=0.140.0";
import * as opening from "./opening.js?v=0.140.0";
import { PRACTICE } from "./practice.js?v=0.140.0";
import { translate as translateUse } from "./use.js?v=0.140.0";
import { placeOf, chainOf, shut, person, holderOf, noticed, sourceThing } from "./place.js?v=0.140.0";
import { checkSet, ownerOf, adding, removing, effectKind, RANGES, ENGINE_ECHOES } from "./fields.js?v=0.140.0";
import { hasSprite, hasPortrait, spriteRows, fallbackRows } from "./sprites.js?v=0.140.0";
import { propertyWords, ASK_KEY, foldAnswer, grammarOf } from "./words.js?v=0.140.0";
import { ACTIONS, isAction } from "./actions.js?v=0.140.0";
import { makeSleeping } from "./sleeping.js?v=0.140.0";
import { activeIds, keptFilters, declarationProblems, conditionTone } from "./conditions.js?v=0.140.0";
import { filterProblem, parseFilter, switched, MOMENTS, COUNTS } from "./filters.js?v=0.140.0";
import { answerLine } from "./speech.js?v=0.140.0";
import { runMovers, placeMovers, placeChange, moverIds, inSeconds, onTheClock, shapeProblems } from "./movers.js?v=0.140.0";
import { hintSteps, hintRun, hintPlace, Run } from "./walkthrough.js?v=0.140.0";

// Game ms of quiet after each command of the player: room ambience stays silent until it has passed. The world's own
// rules (events, consequences) and scheduled rules ignore it.
export const QUIET_AFTER_COMMAND = 20000;
// Game ms between an automatic line (timed rule or ambience) and the next ambience line. Like the quiet, it holds
// ambience only: the world's own rules are never delayed (one per tick still orders them).
export const QUIET_AFTER_LINE = 10000;
// When ambience may speak again: after the later of the quiet after a command and the gap after a line.
const quietUntil = (g) => Math.max(g.lastCommand == null ? 0 : g.lastCommand + QUIET_AFTER_COMMAND,
                                   g.lastLine == null ? 0 : g.lastLine + QUIET_AFTER_LINE);
const BEGIN_AGAIN = [{ say: "@againYes", style: "sys" }, { restart: true }];

// Defaults for the core object flags: a missing flag counts as this (BRIEF.md §8, "Objects").
const DEFAULTS = { portable: false, scenery: false, container: false, open: false, locked: false };

// One step of the game. input: an action ({ verb, obj, dir, … }) or { tick: true }, both with `at` (game ms).
// Returns { next, applied, refused }: the new state, the effects applied (for the narrator) and any refused.
export function step(state, input) {
  const g = structuredClone(state);
  const out = { applied: [], refused: [], trusted: true, viewed: inView(g) };   // viewed: what is in view so far (cameIntoView)
  const { at = g.clock, tick, ...action } = input;
  g.clock = at;
  const startedIn = g.player.at;
  const held0 = holding(g);                                     // what you hold as the moment starts (its echoes: holdingEchoes)
  const solved0 = solvedNow(g);                                 // the puzzles solved as it starts (its marks: solvedMarks)
  let question = null;                                         // the question this input may be answering
  let open = null;                                              // a question for words that stays open after this input
  if (!tick) {
    g.turn++;
    g.lastCommand = at;                                         // the quiet after a command counts from here
    question = g.pending.question;
    g.pending.question = null;     // an answer uses up the question; any other command drops it (PARSER.md layer 0)
    // A question for words (`ask`) under a yes/no one (the session's UNDO, SAVE…: `confirm` keeps it as `then`): answering
    // the yes/no one leaves it open; anything else is read as its answer (the parser reads it so).
    if (question?.then) {
      if (answering(question, action)) open = question.then;
      else question = question.then;
    }
    if (question && !choosing(question)) {
      if (answering(question, action)) {                        // the answer: kept, for rules now and later (player.answers)
        g.player.answers = { ...g.player.answers, [question.ask]: answerText(action.text) };
        action.text = g.player.answers[question.ask];
      } else if (action.verb === "help") open = question;      // HELP is told and the question stays
    }
    if (action.verb === "go" && action.dir === "out" && g.player.in) {   // OUT from inside a thing: get out of it, as "get up" does
      action.verb = "exit"; delete action.dir;
    } else if (action.verb === "go") {
      // IN / OUT in a room with no such exit of its own go by the exit marked `in: true` / `out: true` (OUT also by the way back
      // from a place entered by an exit marked `in: true`), as if that direction had been typed (so a rule on "go e" fires, and
      // the compass shows only E).
      if (action.dir === "in" || action.dir === "out") action.dir = wayAt(g.world.rooms, g.player.at, action.dir) ?? action.dir;
      if (g.player.in) {                                         // moving while in or on something: out first
        apply(g, { say: g.world.objects[g.player.in]?.enterable === "on" ? "@offFirst" : "@outFirst", things: ["$in"] }, action, out, "outFirst");
        g.player.in = null;
      }
    }
    if (action.obj) g.lastObj = action.obj;                      // what "it" means next time
    sleeping.conditionHold(g, action, out);                    // a condition's hold on your tongue or your feet
    // Talking to someone: they're who "ask about…" goes to next. A topic asked is heard: the line it says as it stands now, taken before
    // the action's effects run (what a rule of the ask changes is a new line, so the topic is new again; ARCHITECTURE.md §3).
    if (["talk", "ask", "say"].includes(action.verb) && g.world.objects[action.obj]?.topics) g.talkingTo = action.obj;
    if (action.verb === "ask" && action.topic && action.topic !== "?" && action.obj) {
      g.asked = { ...g.asked, [action.obj]: [...new Set([...(g.asked?.[action.obj] || []), action.topic])] };   // asked this visit: it leaves the list
      const topic = g.world.objects[action.obj]?.topics?.[action.topic];
      if (topic && typeof topic === "object") g.heard = { ...g.heard, [action.obj]: { ...g.heard?.[action.obj], [action.topic]: heardKey(topic) } };
    }
    for (const id of [action.obj2, action.obj]) if (id) {        // and the things mentioned lately, newest first,
      g.mentioned = [id, ...(g.mentioned || []).filter(x => x !== id)].slice(0, 6);   // for "lo" / "la" / "them"
    }
    out.waiting = question;                                     // (what was waiting as this input came: SLEEP is refused over it)
    const wentFrom = g.player.at;
    runAction(g, action, out, question);
    if (action.verb === "go" && action.dir && g.player.at === wentFrom && !g.ended) out.refused_way = true;   // a way you could not go, whatever the reason: the picture shakes (felt)
    if (open && !g.pending.question && !g.ended) g.pending.question = open;
  }
  if (g.asked && g.player.at !== startedIn) delete g.asked;    // a new room: conversations start afresh (what you heard is kept); the key is there only once something is asked
  const held1 = holding(g);                                     // what your command gave you and took from you: its echoes
  holdingEchoes(g, held0, held1, out);
  const n0 = out.applied.length, came0 = cameIntoView(g, out);   // what your command brought into view
  runScheduled(g, out);                                         // what's scheduled up to the world's time now
  runTimed(g, at, out, out.applied.slice(n0).some(e => "say" in e));   // timed rules that are now due (a scheduled line holds ambience back)
  runConditions(g, at, out);                                    // the conditions you are in: their ticks, and the ones that end now
  runMovers(g, at, action, !!tick, out, startedIn, host);             // the things that move: each where its fact says now (js/movers.js)
  holdingEchoes(g, held1, holding(g), out);                     // and what the world did on its own gave and took (aside, below)
  const came1 = cameIntoView(g, out);                           // and what the world brought on its own
  // An echo (INTERFACE.md §6c) is the last word on what just happened to you: after the story lines of your command, and
  // after those of what the world did on its own, however the rule ordered its effects.
  // What the world did on its own (scheduled and timed rules) is marked `aside`: shown set apart, like a stage direction
  // (ui/log.css), even when it falls due during your command, and its echoes with it.
  // What came into view in each of the two (`inView`, for the narrator to mark) goes after its story lines, before its echoes.
  // Waking from a sleep (§5 `sleep`), the room is described after the waking's echoes, before what the world did meanwhile.
  const woke = out.woke ? [{ describe: out.woke }] : [];
  out.applied = [...echoesLast(out.applied.slice(0, n0), came0), ...woke, ...echoesLast(out.applied.slice(n0), came1).map(e => ({ ...e, aside: true }))];
  // A question for words asked now: the last line is the system's, in grey, "Type your answer." (every `ask` gets it).
  const asked = out.applied.findLast(e => "ask" in e);
  if (asked && g.pending.question?.ask === asked.ask && !choosing(g.pending.question))
    out.applied.push({ say: "@typeAnswer", style: "sys", at: worldTime(g) });
  seeHere(g);                                                   // what's in the room has now been seen
  solvedMarks(g, solved0, out);                                 // the puzzles this moment solved (never shown as text)
  if (g.player.health <= 0 && !g.ended) {                        // out of health: the story ends, whatever the world
    if (!out.applied.some(e => e.say === "@hurt.dead"))          // (its line was said when the health went)
      apply(g, { say: "@hurt.dead", vary: true }, {}, out, "died");
    if (!out.applied.some(dying)) echo(x => out.applied.push(x), g, "hurt", 0);   // (and the echo of it)
    apply(g, { end: true, outcome: "bad", died: true, ...(g.pictures.died ? { picture: "died" } : {}) }, {}, out, "died");   // (died: the note says so) with the world's `died` picture, if it has one
  }
  felt(g, out.applied, out.refused_way);
  const { viewed, lists, waiting, woke: _, ending: _e, trusted: _t, depth: _d, refused_way: _w, ...told } = out;   // (the moment's own bookkeeping)
  return { next: g, ...told };
}

// The page's reaction to the moment (INTERFACE.md §6c, "Reactions"): a moment with a hurt in it (a red health echo, whatever
// caused it: a rule's hurt, a condition's tick, a death) adds one to state.reactions.hurt; one with a heal and no hurt (a green
// health echo: a rule's heal, something eaten, a heal at full health too) adds one to state.reactions.heal. One a moment,
// however many hurts and heals it had, and a hurt wins. The screen plays each new one once (ui/effects.js, reactionOf); a
// world writes nothing for it. Made with the first one, so a game that was never hurt nor healed has no key (as `shakes`).
// A locked thing refusing (OPEN, UNLOCK, PUSH, PULL, ENTER: the `rattle` effect), or any way you cannot go (a GO, IN or OUT, a compass
// tile, ENTER or GO THROUGH a way thing, that leaves you where you were: locked, shut by a condition or an hour, lacking something, a door's
// `shut`, a person or a rule in the way, or no way at all) adds one to state.reactions.locked,
// the picture's light shake (content/art.js, effects.reactions.locked): no flash, and it never takes the place of a hurt or a heal.
function felt(g, applied, wayRefused) {
  const kind = (k) => applied.some(e => "echo" in e && e.kind === k);
  const r = kind("hurt") ? "hurt" : kind("healed") ? "heal" : null;
  const rattled = wayRefused || applied.some(e => "rattle" in e);   // a locked thing refused (`rattle`): a light shake of the picture, one a moment, counted apart (state.reactions.locked; the page doesn't flash)
  if (!r && !rattled) return;
  g.reactions = { hurt: 0, heal: 0, ...g.reactions };
  if (r) g.reactions[r]++;
  if (rattled) g.reactions.locked = (g.reactions.locked ?? 0) + 1;
}

// The same effects with the echoes moved after the story's lines, in this order: things lost, things gained, the
// conditions' (and any other kind's), then health last; each kind in the order it came. They go before the story's end
// (the death's lines, or the `end` effect with its note and "The story is over…"), which stays the last word. The echo of a
// death (level 0) stays where it is, right after the death's lines and so before the end's own text.
// `came`: the things that came into view in these effects; `{ inView: [...] }` goes after the story's lines, before the echoes.
const dying = (e) => e.echo === "@health.0";
const ECHO_ORDER = { lost: 0, gained: 1, hurt: 3, healed: 3 };   // any other kind: 2
const echoRank = (e) => ECHO_ORDER[e.kind] ?? 2;
function echoesLast(list, came = []) {
  const echoes = list.filter(e => "echo" in e && !dying(e)).sort((a, b) => echoRank(a) - echoRank(b));   // (sort is stable)
  const rest = list.filter(e => !("echo" in e) || dying(e)), end = rest.findIndex(e => "end" in e || e.say === "@hurt.dead");
  const seen = came.length ? [{ inView: came }] : [];
  return end < 0 ? [...rest, ...seen, ...echoes] : [...rest.slice(0, end), ...seen, ...echoes, ...rest.slice(end)];
}

// ---- What comes into view ---------------------------------------------------------------------------------------
// What is in view where you are: what you carry, and the things in your room that aren't shut away in a closed container,
// nor `unnoticed` and not yet come across, nor someone else's (a key on the watchman's chain is his: when it falls to the floor,
// or he puts it down, it comes into view as a thing of its own). (What you carry counts, so a thing you put down has not come
// into view: it was with you.)
function inView(g) {
  const ids = new Set();
  for (const id of Object.keys(g.world.objects)) {
    const place = placeOf(g, id);
    if (place === "player" || (place === g.player.at && !shut(g, id) && noticed(g, id) && !holderOf(g, id))) ids.add(id);
  }
  return ids;
}
// The things that have come into view since the last time this moment looked (decision 14): a rule's `move`, a lock's `opens`,
// a named change, an `add object`, a lid that opens… brought them where you are. Not what was there when you arrived: going
// somewhere (`travel`) counts what is in the new room as seen (the room's description says it). Not what came into your hands
// either: its echo says so ("You get the ticket."). The narrator marks each one in the lines of that moment, or says where it
// lies (js/narrator.js, `tell`).
function cameIntoView(g, out) {
  const fresh = [...inView(g)].filter(id => !out.viewed.has(id));
  for (const id of fresh) out.viewed.add(id);
  return fresh.filter(id => placeOf(g, id) !== "player");
}

// ---- What you hold ----------------------------------------------------------------------------------------------
// What you hold: every thing whose place is "player" (in your hands, or in something you carry: a mint in the tin) and that is
// not shut away in a closed container at any level on the way (a letter in a shut box you carry is not yours to announce: it is
// told when the box is opened), in the world's order, each with what its echo needs if it is gone by then: its name, gender, number and proper-name mark
// (grammarOf), and sprite, as they are now.
function holding(g) {
  const held = new Map();
  for (const [id, o] of Object.entries(g.world.objects))
    if (placeOf(g, id) === "player" && !shut(g, id)) held.set(id, { name: o.name, who: grammarOf(o.words), sprite: hasSprite(o) ? o.sprite : fallbackRows(o) });   // (held: a thing with no sprite shows its material's plain one)
  return held;
}
// The echoes of what changed in your hands between two moments (INTERFACE.md §6c): one line for each thing you no longer have
// (kind `lost`), then one for each thing you now have (kind `gained`), in the pack's words (echo.lost, echo.gained). The engine's
// own, whatever moved the thing (a standard verb, a world's rule, the opening, a timed rule); a world never writes them. A thing
// moved between your own containers is held all along: nothing to say.
function holdingEchoes(g, before, after, out) {
  const line = (kind, id, t) => out.applied.push(clean({ echo: "@echo." + kind, kind, thing: id, name: t.name, who: t.who, sprite: t.sprite, at: worldTime(g) }));
  for (const [id, t] of before) if (!after.has(id)) line("lost", id, t);
  for (const [id, t] of after) if (!before.has(id)) line("gained", id, t);
}

// ---- Puzzles solved ---------------------------------------------------------------------------------------------
// The puzzles solved now (solved, below), not the endings: an ending is the story's end, and the music's (MUSIC.md §4).
const solvedNow = (g) => new Set(Object.entries(g.puzzles || {}).filter(([, p]) => !p.ending && solved(g, p)).map(([id]) => id));
// One mark for each puzzle solved since the moment started, as what you hold is compared: `{ solved: <the puzzle's id> }`, at the
// end of the moment's list. Never shown as text (the narrator and the log draw nothing from it); the sound's jingle reads it
// (ui/sound.js, docs/sound/PLAN.md). Only in a moment played: a restore, UNDO or a load runs no step, so it never marks one.
function solvedMarks(g, before, out) {
  for (const id of solvedNow(g)) if (!before.has(id)) out.applied.push({ solved: id });
}

// Is this action the answer to that question? (A yes/no question's answer is `{ verb: "answer", question: "confirm", value }`;
// a question for words', `{ verb: "answer", question: <its key>, text, blank }`: PARSER.md layer 0.)
const answering = (q, action) => !!q && action.verb === "answer" && action.question === q.ask;
// An answer as it is kept: the words typed, trimmed, at most ANSWER_LENGTH characters.
export const ANSWER_LENGTH = 40;
const answerText = (t) => (typeof t === "string" ? t.trim().slice(0, ANSWER_LENGTH) : "");

// A question answered from a set of answers, not in words: a yes/no one (`confirm`), or SLEEP's "How long do you sleep?" (its
// `choices`). Anything else typed drops it; a blank Enter does nothing; a session command drops it.
const choosing = (q) => !!(q?.yesNo || q?.choices);
// What is kept of a topic's line when it is asked (`state.heard`): the line itself, as it is now; a topic's own words of a list are kept as written.
// A topic's label, the one owner: how the screen names it ("Ask about <label>") and the first way the parser reads typed words
// (js/parser.js, topicOf): the one written, else its first word, else its key. Text and typing agree because both read this.
export const topicLabel = (key, topic) => topic.label ?? topic.words?.[0] ?? key;
export const heardKey = (topic) => (typeof topic.says === "string" ? topic.says : JSON.stringify(topic.says ?? null));
// The question for words waiting (`ask`), if any: the one asked, or the one a yes/no question was asked over (`then`).
export const askedFor = (state) => { const q = state.pending.question; return (choosing(q) ? q.then : q) ?? null; };
// Does an empty line count now? Only as the answer to a question for words waiting on top (`ask`). With nothing asked, at a
// yes/no question (one asked over a question for words too: the yes/no one waits for yes or no) and after the end, a blank
// Enter does nothing (js/turn.js runCommand).
export const takesBlank = (state) => !state.ended && !!state.pending.question && !choosing(state.pending.question);
// The state with no yes/no question waiting, as a session command leaves it (UNDO, SAVE, MAP…): a question for words stays open.
// (SLEEP's question is dropped the same way.)
export const withoutYesNo = (state) => (choosing(state.pending.question) ? { ...state, pending: { ...state.pending, question: state.pending.question.then ?? null } } : state);

// Ask the player something for the controller (undo, load…): a `confirm` effect applied now, outside any turn.
// Returns { next, applied, refused }, like step().
export function ask(state, effect) {
  const g = structuredClone(state);
  const out = { applied: [], refused: [], trusted: true };
  apply(g, effect, {}, out, "ask");
  return { next: g, ...out };
}

// Apply a change set (ARCHITECTURE.md §6; its keys: BRIEF.md §11): { because?, effects: [...], facts?: [...], opening?: {...} }. All or
// nothing: if any effect is refused, the state comes back unchanged with the reasons. Used for a world, with its
// opening, and, later, for the director's proposals. A world's `opening` is declared beside its effects and built
// once they are all applied (js/opening.js); `protect: false` leaves it open to change (only for tests).
// `properties` declares the set's own properties (ARCHITECTURE.md §3, "Fields and properties"). `fields` says what to do
// about a field the engine doesn't know or a property that isn't declared (js/fields.js): "warn" (a world: it still
// loads, the findings come back as `warnings` and are kept in state.warnings) or "refuse" (the AI's: the set is
// refused with the reasons). Either way an effect or an operator only the engine writes (`restart`, `hint`…, `holds`: ENGINE_ONLY) refuses the
// set, and an unknown field inside music only warns (BRIEF.md §7b). Without it the set isn't checked (the engine's and the tests' own sets).
export function applyChangeSet(state, planned, { protect = true, fields = null } = {}) {
  // A world's plan (js/plan.js): the exits are made from it, or the set is refused with what to move.
  let set = planned, squares = null;
  if (planned.plan !== undefined) {
    const c = compilePlan(planned);
    if (c.problems.length) return { next: state, applied: [], refused: c.problems.map(reason => ({ effect: null, reason })) };
    set = { ...planned, effects: c.effects };
    squares = c.plan;
  }
  const found = fields ? checkSet(state, set) : [];
  const refusing = found.filter(f => f.refuse || (fields === "refuse" && !f.warn));   // the engine's own effects: refused in a world too; music never
  if (refusing.length)
    return { next: state, applied: [], refused: refusing.map(f => ({ effect: f.effect ?? null, reason: `${f.piece}: ${f.text}` })) };
  const g = structuredClone(state);
  if (squares) g.world.plan = squares;                          // where each room is: { room: [x, y, z] } (the plan, js/plan.js)
  if (set.properties && typeof set.properties === "object") g.properties = { ...g.properties, ...structuredClone(set.properties) };
  const out = { applied: [], refused: [], trusted: false };     // a world's changes never touch the opening
  const placed = ruleOrder(g, set.effects || []);               // (a rule's `before` may name a rule written later in the set)
  if (placed.problem) return { next: state, applied: [], refused: [{ effect: null, reason: placed.problem }] };
  each(g, placed.effects, {}, out, "changeset#");
  if (set.opening && !out.refused.length) buildOpening(g, set.opening, out, protect);
  if (out.refused.length) return { next: state, applied: [], refused: out.refused };
  placeMovers(g, holds);                                               // and each thing that moves where its fact says (a time jump too)
  const warnings = found.filter(f => fields === "warn" || f.warn).map(f => `${f.piece}: ${f.text}`);
  if (warnings.length) g.warnings = [...(g.warnings || []), ...warnings];
  const { lists, trusted: _t, depth: _d, ...told } = out;   // (bookkeeping: not part of the result)
  return { next: g, ...told, warnings };
}

// The set's effects with each rule that goes `before` a rule written LATER in the same set moved to just after that rule, so the rule it
// names is there when it is added and it lands right before it (the order it would have had if written below: rules that name the same
// rule keep their written order). A `before` that names a rule the game has already, or no rule of the set, stays as it is (the engine
// tells the second as it adds it). Two rules each before the other (or a ring of them) are a problem naming them.
// → { effects } or { problem }.
function ruleOrder(g, effects) {
  const ruleOf = (e) => (e && e.add === "rule" && e.rule && typeof e.rule.id === "string" ? e.rule : null);
  const byId = new Map();
  effects.forEach((e, i) => { const r = ruleOf(e); if (r && !byId.has(r.id)) byId.set(r.id, i); });
  // The effect (its index) the rule at i must come after: the rule of this set it goes before, unless the game has that one already.
  const needs = (i) => { const e = effects[i], t = ruleOf(e) && typeof e.before === "string" ? byId.get(e.before) : undefined; return t !== undefined && t !== i && !g.rules.some(r => r.id === e.before) ? t : undefined; };
  if (!effects.some((_, i) => needs(i) !== undefined)) return { effects };
  // In written order; a rule whose target is not added yet waits, and is added (so it lands right before it) as soon as its target is.
  const out = [], done = new Set(), waiting = new Map();
  const emit = (i) => { out.push(effects[i]); done.add(i); for (const w of waiting.get(i) ?? []) emit(w); };
  effects.forEach((_, i) => {
    const t = needs(i);
    if (t === undefined || done.has(t)) emit(i);
    else waiting.set(t, [...(waiting.get(t) ?? []), i]);
  });
  if (out.length === effects.length) return { effects: out };
  let at = effects.findIndex((_, i) => !done.has(i));          // some rule never came: they wait on each other; follow the waiting to the ring
  const seen = [];
  while (!seen.includes(at)) { seen.push(at); at = needs(at); }
  const ring = seen.slice(seen.indexOf(at)).map(k => ruleOf(effects[k]).id);
  const names = ring.length === 2 ? ring.join(" and ") : `${ring.slice(0, -1).join(", ")} and ${ring.at(-1)}`;
  return { problem: ring.length === 2 ? `rules ${names} are each "before" the other, so neither can come first: write the "before" on one only`
                                      : `rules ${names} each go "before" one of the others, round and round, so none can come first: write the "before" on one of them only` };
}

// A change set the AI proposes in play: refused whole if it has a field the engine doesn't know or uses a property
// that isn't declared (a set may declare a new one itself, in its `properties`).
export const applyProposal = (state, set) => applyChangeSet(state, set, { fields: "refuse" });

// Build a world's opening from its declaration (js/opening.js): the player starts in the start room, and the hints thing gets its
// rules (tried before the world's). The room is an ordinary room, and the way out is the world's own: the world's rules act in it from
// the first turn. The hints thing and the opening's rules are `fixed`: no later effect from a world may move, change or remove the thing,
// remove one of the rules or put a rule ahead of one (fixedTarget, below), so the hints are always there. The intro is a text, kept in
// the declaration: the controller shows it as a new game starts (js/narrator.js, introOf).
function buildOpening(g, d, out, protect) {
  const refuse = (reason) => out.refused.push({ effect: { opening: d?.room ?? null }, reason });
  if (g.opening) return refuse("the world already has an opening");
  const why = opening.problems(g, d);
  if (why.length) return why.forEach(refuse);
  g.opening = structuredClone(d);
  g.player.at = d.room;
  g.player.in = null;
  g.seen.visited = [d.room];
  for (const [id, o] of Object.entries(g.world.objects))          // what you carry from the start, if anything
    if (o.at === "player" && !g.player.carrying.includes(id)) { g.player.carrying.push(id); g.seen.held.push(id); }
  g.rules.unshift(...opening.rules(g, d).map(r => ({ ...r, fixed: protect })));
  if (protect) g.world.objects[d.hints].fixed = true;
  out.applied.push({ opening: d.room });
}

// When the next timed or scheduled rule is due, in game ms (null if none is waiting). The controller sets one
// timer for it.
export function nextDue(state) {
  if (state.ended) return null;                                              // after the end the world is silent
  let due = null;
  const shift = state.time?.shift || 0;
  const quietEnd = quietUntil(state);
  for (const r of state.rules) {
    if (spent(state, r)) continue;                                           // a `once` rule that has fired never wakes the timer
    let t = r.when === "every" && r.every.seconds ? state.timers[r.id]
          : r.when === "every" && state.timers[r.id] <= state.turn ? 0       // a per-turn rule held back: it runs on a tick
          : r.when === "at" ? (x => (x === null ? undefined : x - shift))(occursBetween(scheduleOf(r.at), state.time?.seen ?? 0, Number.MAX_SAFE_INTEGER))
          : undefined;
    if (t !== undefined && r.ambient) t = Math.max(t, quietEnd);   // ambience waits out the quiet
    if (t !== undefined && (due === null || t < due)) due = Math.max(0, t);
  }
  for (const c of Object.values(state.player.conditions || {}))              // a condition timed in seconds: its tick, its end
    for (const t of [c.at, c.tickAt]) if (t !== undefined && (due === null || t < due)) due = Math.max(0, t);
  for (const id of moverIds(state)) {                                        // a thing that moves: its next step in seconds, and the
    const o = state.world.objects[id], r = state.movers?.[id];               // moment the clock changes where it is (js/movers.js)
    for (const t of [o.rounds && inSeconds(o.rounds) && r?.due > state.clock ? r.due : undefined, o.places && onTheClock(o) ? placeChange(state, o, holds) : undefined])
      if (t != null && (due === null || t < due)) due = Math.max(0, t);
  }
  return due;
}

// ---- Rules ------------------------------------------------------------------------------------------------

// Your action: the first game rule that matches and holds, else the first standard verb that does. The answer to
// a yes/no question (`confirm`) does what the question said yes or no does, before anything else. After the end the
// game is locked: "begin again" (the parser reads it only then) begins again, and anything else is told, in grey, that
// the story is over (LOAD and UNDO are the controller's, and their questions are answered above).
function runAction(g, action, out, question) {
  if (question?.yesNo && answering(question, action)) {
    out.answer = { rule: "confirm", generic: false };
    const effects = action.value === "yes" ? question.yes : (question.no || [{ say: "@confirmNo" }]);
    const trusted = out.trusted;
    out.trusted = question.trusted;                              // as trusted as whoever asked
    each(g, effects, action, out, "confirm#");
    out.trusted = trusted;
    return;
  }
  if (g.ended) {
    if (action.verb !== "begin_again") return apply(g, { say: "@gameOver", style: "sys" }, action, out, "over");
    out.answer = { rule: "begin_again", generic: false };
    return BEGIN_AGAIN.forEach((e, i) => apply(g, e, action, out, "again#" + i));
  }
  const rule = [...activeRules(g), ...standardVerbs].find(r => isAction(r) && (fits(g, r, action) || answersAgain(g, r, action)));
  // GO with a thing that is not a way out (the parser makes those a direction) and no rule of the world for going to it: if the world has
  // a rule that names it for climbing, that is what "go <thing>" means ("go pipe" for "climb pipe"). Else the standard "It's right here."
  if (action.verb === "go" && action.obj && (!rule || STANDARD.has(rule))) {
    const climb = { ...action, verb: "climb" };
    if (activeRules(g).some(r => isAction(r) && r.match?.obj != null && matches(r.match, climb))) return runAction(g, climb, out, null);
  }
  if (!rule) return;
  out.answer = { rule: rule.id, generic: !!rule.generic };
  if (spent(g, rule)) apply(g, { say: rule.again }, action, out, rule.id + "#again");   // its one time is used: its `again` line
  else run(g, rule, action, out);
}
// A `once` rule whose one time is used, with an `again` line, answers what it would have answered (its match and its `if`) with
// that line (decision 27): a puzzle needs no second rule for "already done".
const answersAgain = (g, r, action) => r.again != null && spent(g, r) && matches(r.match, action) && holds(g, r.if, action);

// Would these actions, done now, be accepted, and would something answer them: a game rule or the thing itself,
// not a verb's generic reply (verbs.js)? For offering commands ("Did you mean…?", suggestion lines). A refusal in the
// world's own words (a lock's `says`, a shut way's line, what a thing costs) is meaningful: trying
// it tells the player something. The state is untouched. { works, meaningful, rules }: rules, the id of the rule that answered each action (null for none).
export function answers(state, actions) {
  let s = state, meaningful = !state.ended;
  const rules = [];
  for (const a of actions) {
    const r = step(s, a);
    if (r.refused.length) return { works: false, meaningful: false, rules };
    if (!r.answer || r.answer.generic) meaningful = false;
    rules.push(r.answer?.rule ?? null);
    s = r.next;
  }
  return { works: true, meaningful, rules };
}

// The game's rules that can act now: all of them (the opening's own first: js/opening.js).
const activeRules = (g) => g.rules;
const STANDARD = new Set(standardVerbs);
// Is this thing the opening's own, the hints thing (never changed by a world)?
const isFixed = (g, id) => !!g.world.objects[id]?.fixed;
// What the engine hands to the movers' runtime (js/movers.js), which never imports the engine back.
const host = { apply: (...a) => apply(...a), holds: (...a) => holds(...a) };

// Run a rule's effects; "then": "default" also runs the standard verb afterwards. The opening's rules and the
// standard verbs may change the opening's things; a world's rules may not (out.trusted).
function run(g, rule, action, out) {
  if (rule.once) g.fired[rule.id] = true;                // its one time: it counts from the moment it runs
  const was = out.trusted;
  out.trusted = !!(rule.fixed || STANDARD.has(rule));
  each(g, rule.do, action, out, rule.id + "#");
  if (rule.then === "default" && !out.ending) {                  // (an ending is the last word: no standard verb after it)
    const std = standardVerbs.find(r => !r.unlessAnswered && fits(g, r, action));   // (a rule that asked for the default has answered: no guard on it)
    if (std) run(g, std, action, out);
  }
  out.trusted = was;
}

// A rule with `once: true` fires at most once per game: the engine records it in `state.fired` when it runs, and from
// then on it no longer matches, comes due or counts (action, scheduled and timed rules alike).
const spent = (g, r) => !!(r.once && g.fired?.[r.id]);
const fits = (g, r, action) => !spent(g, r) && matches(r.match, action) && holds(g, r.if, action);

// Does the action match? Every key in `match` must equal the action's, or be one of a list ({} matches any action).
// null in a list means "none": { obj: [null, "boat"] } matches "row" and "row boat". An action's value that is itself a list (`absent`:
// the things named that aren't here) matches when that list holds the rule's value, or any of the rule's list. A rule's `prep` is never compared:
// the preposition is the language's word ("in", "en"), so a rule that named one would answer in one language only; obj and obj2 say which thing is which.
function matches(match = {}, action) {
  return Object.entries(match).every(([k, v]) => {
    if (k === "prep") return true;
    const have = action[k];
    if (Array.isArray(have)) return Array.isArray(v) ? v.some(x => have.includes(x)) : have.includes(v);
    return Array.isArray(v) ? v.includes(have ?? null) : have === v;
  });
}

// Do all the conditions hold? Each is { path: value } (equal) or { path: { operator: value } }. The operator
// `holds` is for conditions kept as data (a room's `waitFor.if`): { "$here.waitFor.if": { holds: true } } is true when
// the conditions at that path all hold, or when there are none. `any` is "or": { any: [ { "dog.asleep": true }, { "dog.tied": true } ] }.
// An answer the player typed (`player.answers.<key>`) is compared to words without case, accents, punctuation or extra
// spaces, on both sides ("Mrs. Halloran!" is "mrs halloran"; js/words.js, foldAnswer): `=`, `!=`, `in` and plain equality.
export function holds(g, conditions = [], action = {}) {
  return conditions.every(c => Object.entries(c).every(([path, want]) => {
    // { any: [ cond, cond, … ] }: at least one holds (an item that is a list means all of that list).
    if (path === "any") return Array.isArray(want) && want.some(x => holds(g, Array.isArray(x) ? x : [x], action));
    const words = isAnswer(path) ? folded : (x) => x;
    const have = words(read(g, path, action));
    if (want === null || typeof want !== "object") return have === words(fill(g, want, action));
    return Object.entries(want).every(([op, v]) => op === "holds"
      ? holds(g, Array.isArray(have) ? have : [], action) === v
      : compare(have, op, words(fill(g, v, action))));
  }));
}
const isAnswer = (path) => /^\$?player\.answers\./.test(path);
const folded = (x) => (typeof x === "string" ? foldAnswer(x) : Array.isArray(x) ? x.map(folded) : x);

// Compare with an operator: = != < <= > >=, "in" (one of a list), "has" (a list has it: `$obj2.chain` has `$obj`), or
// "between" [from, to) (wrapping round: the hours between 22 and 6 are the night).
function compare(a, op, b) {
  switch (op) {
    case "=": return a === b;
    case "!=": return a !== b;
    case "<": return a < b;
    case "<=": return a <= b;
    case ">": return a > b;
    case ">=": return a >= b;
    case "in": return b.includes(a);
    case "has": return Array.isArray(a) && a.includes(b);   // a list (a thing's `chain`) has it
    case "between": return b[0] <= b[1] ? a >= b[0] && a < b[1] : a >= b[0] || a < b[1];   // [22, 6]: past midnight
    default: throw new Error("Unknown operator: " + op);
  }
}

// How an exit stands now. `go`: where going that way leads (a room id, true when a rule answers, false when there is no
// way, null when there is no such exit); `seen`: there is a way to see (open or shut: you can see the door); `closed`:
// the line for a way that is shut now (a conditional exit's own), else null. A plain exit is as it is written; one with
// `if` is open while the conditions hold, the same ones a rule has (ARCHITECTURE.md §3, "Rooms").
export function exitNow(g, roomId, dir, action = {}) {
  const raw = g.world.rooms[roomId]?.exits?.[dir];
  const lock = lockedWay(g, roomId, dir);                    // a locked thing that leads this way shuts it (its lock's `says`)
  if (!isExitObject(raw)) return lock && raw ? { go: false, seen: true, closed: lock.closed, by: lock.by } : { go: raw ?? null, seen: !!raw, closed: null };
  const list = exitConditions(raw), to = exitTo(raw);
  const open = list !== null && holds(g, list, action);
  if (open && lock && to) return { go: false, seen: true, closed: lock.closed, by: lock.by };
  // a way you pass only holding a thing (decision 41): shut without it, with its `lacking` line (else the stock one, naming the thing)
  if (open && to && typeof raw.requires === "string" && priceHeld(g, raw.requires) === null)
    return { go: false, seen: true, closed: raw.lacking ?? "@lacking", needs: raw.requires };
  return { go: open ? to : false, seen: !!to, closed: open ? null : (raw.closed ?? lock?.closed ?? null), by: open || raw.closed ? undefined : lock?.by };
}

// The thing that shuts a way by being locked: a locked thing in the room that is a way that direction (its `door`, or its `leads`: BRIEF.md
// §8, "Objects"). What going that way says is its `shut` line if it has one (OPEN and UNLOCK without the key say the lock's `says`
// instead), else its lock's `says` for both, else the standard "locked" (@locked, which agrees with the thing: `by`). Unlocking it opens
// the way; nothing else is written for it. Null when no locked thing is that way.
function lockedWay(g, roomId, dir) {
  for (const [by, o] of Object.entries(g.world.objects))
    if (o.at === roomId && waysOf(o).includes(dir) && o.locked === true) return { by, closed: o.shut || o.lock?.says || "@locked" };
  return null;
}

// A door locked from either side: `pair` names the door on the other side, written on both (BRIEF.md §8, "Exits"). Whatever sets one
// door's `locked` or `open` sets the other's the same, so unlocking, locking, opening or closing one does it to both. Each door keeps its
// own lock (key, says, opens) and its own `shut` line; only the state is shared.
function mirror(g, id, prop) {
  const o = g.world.objects[id], other = g.world.objects[o?.pair];
  if (other && other !== o && (prop === "locked" || prop === "open") && prop in o) other[prop] = o[prop];
}

// Read a value by path (in conditions; in values with a "$" in front): "player.at", "game.ended", "player.health", "door.open", "dining.visited", "$obj.at" (the action's object), "$exit".
// "<id>.place" is where it really is: its room, or "player", even inside something else (a mint in the tin).
// "<id>.chain" is a list: the thing, what it is in, what that is in… ("$obj2.chain" { has: "$obj" }: the action's
// object is, or holds, its second object). "$obj2" is the action's second object ("put X in Y": Y).
// "<id>.person" is true for a person (it has `topics` or `talk`: js/use.js), and "<id>.holder" is the person who has the thing
// (it is in their hands, or in something they hold), else null ("$obj.holder" { "!=": null }: the action's object is somebody's).
// A missing object property counts as its default; anything missing is null.
function read(g, path, action) {
  if (path === "$exit") return exitNow(g, g.player.at, action.dir, action).go;     // "$exit.closed": the line of a shut way
  if (path === "$exit.closed") return exitNow(g, g.player.at, action.dir, action).closed;
  if (path === "$exit.by") return exitNow(g, g.player.at, action.dir, action).by ?? null;   // the locked thing that shuts the way, if one does
  if (path === "$exit.needs") return exitNow(g, g.player.at, action.dir, action).needs ?? null;   // what the way wants you to hold, when you don't
  if (path === "$speech.answer") return answerLine(g);                       // what people answer while a condition holds your tongue (js/speech.js)
  if (path === "$word.reply") return g.vocab?.[action.verb]?.reply ?? null;  // the reply a world gave the action's verb (`add word`)
  if (path === "$gives") return gives(g, action);                            // the free thing a person's topic hands over, as it says its line
  if (path === "$wanted") return wanted(g, action);                          // the thing ORDER, BUY or ASK asks for, from its source here
  if (/^\$\w+$/.test(path) && path !== "$obj" && path !== "$here" && Object.hasOwn(action, path.slice(1))) return action[path.slice(1)] ?? null;   // "$topic"
  path = path.replace(/\.\$(\w+)/g, (_, k) => "." + (action[k] ?? ""));      // "$obj.topics.$topic.says": the action's topic
  if (/^\$here\./.test(path)) path = g.player.at + path.slice(5);           // "$here.visited": your room's
  else if (/^\$in\./.test(path)) path = (g.player.in ?? "") + path.slice(3); // "$in.name": what you're in or on
  else if (/^\$obj2\b/.test(path)) path = (action.obj2 ?? "") + path.slice(5); // "$obj2.open": the action's second object's
  else if (/^\$obj\b/.test(path)) path = (action.obj ?? "") + path.slice(4); // "$obj.examine": the action's object's
  else if (path.startsWith("$")) path = path.slice(1);                      // "$letter.examine": a named thing's
  const [id, ...rest] = path.split(".");
  const prop = rest.join(".");
  if (id === "player" && prop === "conditions") return activeIds(g);   // "player.conditions": the ids of the conditions you're in ({ has: "drunk" })
  if (id === "player" && rest[0] === "answers") return rest.length === 2 ? g.player.answers?.[rest[1]] ?? null : null;   // "player.answers.name": what was typed
  if (id === "player") return g.player[prop] ?? startOf(g, id, prop);
  if (id === "game") return g[prop] ?? startOf(g, id, prop);
  if (id === "time") return prop === "part" ? partAt(worldTime(g)) : parts(worldTime(g), g.time?.weekday)[prop] ?? null;   // "time.hour", "time.day", "time.weekday", "time.part"
  const o = g.world.objects[id] || g.world.rooms[id];   // an object, or a room ("dining.visited")
  if (!o) return null;
  if (prop === "place") return id === PRACTICE ? g.player.at : placeOf(g, id);   // (HELP's practice thing has no room, and is always at hand: js/practice.js)
  if (prop === "chain" && g.world.objects[id]) return chainOf(g, id);   // "<id>.chain": itself, then what it is in, and what that is in…
  if (prop === "person" && g.world.objects[id]) return person(o);       // "<id>.person": someone you can talk to
  if (prop === "holder" && g.world.objects[id]) return holderOf(g, id); // "<id>.holder": the person who has it, if one does
  if (prop === "img" && g.world.objects[id]) return o.img ?? (hasPortrait(o) || spriteRows(g, id) ? id : null);   // its picture beside its line: its own sprite (a character's face, its portrait), unless it names another
  if (rest.length > 1) return rest.reduce((x, k) => (x == null ? x : x[k]), o) ?? null;   // deeper: "beach.describe.0"
  return o[prop] ?? DEFAULTS[prop] ?? startOf(g, id, prop);
}

// A declared property's start (js/fields.js): what it is until something sets it. Null if it has none.
const startOf = (g, id, prop) => g.properties?.[id + "." + prop]?.start ?? null;

// Fill in variables in a value: "$obj" (the action's object), "$here" (your room), "$text" (what you typed as
// an answer), "$exit", "$obj.<property>", "$<id>.<property>" (any object's, room's, the player's or the game's).
// Anything else is returned as it is.
function fill(g, v, action) {
  if (Array.isArray(v)) return v.map(x => fill(g, x, action));
  if (typeof v !== "string" || !v.startsWith("$")) return v;
  if (v === "$obj") return action.obj ?? null;
  if (v === "$here") return g.player.at;
  if (v === "$in") return g.player.in ?? null;              // what you're in or on
  if (v === "$text") return action.text ?? "";
  if (v === "$topic") return action.topic ?? null;
  if (v === "$exits") return Object.keys(g.world.rooms[g.player.at].exits || {}).filter(d => exitNow(g, g.player.at, d).seen);   // shut ones too: you can see the door
  return read(g, v, action);
}

// ---- What you've come across ----------------------------------------------------------------------------------

// Everything in your room that you can see (not inside a closed container) counts as seen: a character's topic about
// it can now be offered (js/view.js, offeredTopics). Not a thing marked `unnoticed` (the umbrella behind the counter,
// which no text mentions): that one counts once something brings it up (`opens`), or you've held it.
function seeHere(g) {
  for (const [id, o] of Object.entries(g.world.objects)) {
    if (o.unnoticed || g.seen.things.includes(id)) continue;
    if (placeOf(g, id) === g.player.at && !shut(g, id)) g.seen.things.push(id);
  }
}

// ---- Hints ------------------------------------------------------------------------------------------------

// Has the player had a thing (what a puzzle gives, or a thing it needs)? It has been in their hands; or, one that can't be carried (`portable` not
// true: a machine now running, steps now dug), it has been seen to hand: it stood in the room they stood in, not shut in a closed container nor
// `unnoticed`, at the end of a moment (seeHere, `seen.things`). The one test of "given": solved and met here, hintRun's takes and the checker's
// `play.gives-missing` (js/walkthrough.js).
export const had = (g, id) => g.seen.held.includes(id) || (g.world.objects[id]?.portable !== true && g.seen.things.includes(id));

// Is a puzzle solved? What it gives has been had (above), the room it reaches has been visited, the property it sets is true, an ending has
// happened. A need is met when the puzzle it names is solved, or the thing it names has been had.
export function solved(g, p) {
  if (p.ending) return !!g.ended;
  if (!(p.gives || []).length && !p.reaches && !p.sets) return false;
  return (p.gives || []).every(id => had(g, id)) && (!p.reaches || g.seen.visited.includes(p.reaches)) && (!p.sets || read(g, p.sets) === true);
}
// Does a puzzle not yet solved still need this thing: named by one of its `solve` steps (as `obj` or `obj2`), or in its `needs`? What a puzzle still
// needs is never lost for good (Diego, 9 December 2026: a needed thing "could be eaten, as long as the player can get another one"): its source gives
// again (`bring`) and the standard EAT and DRINK keep it when nothing would (`consume`). `ownStep`: the act itself is a step of such a puzzle (it is then
// that puzzle's own move, never refused).
const stillNeeded = (g, id) => Object.values(g.puzzles || {}).some(p => !solved(g, p) && ((p.needs || []).includes(id)
  || (p.solve || []).some(s => s && typeof s === "object" && (s.obj === id || s.obj2 === id))));
const ownStep = (g, id, verb) => Object.values(g.puzzles || {}).some(p => !solved(g, p) && (p.solve || []).some(s => s && typeof s === "object" && s.verb === verb && s.obj === id));
// Would the source give this thing again, now? It has one, and `bring` would not hold it back (a thing a puzzle gives is not had by asking before that puzzle).
const givesAgain = (g, id) => typeof g.world.objects[id]?.from === "string" && !!g.world.objects[g.world.objects[id].from] && !ahead(g, id);
// A thing a puzzle not yet solved gives, when none of the puzzles that give it is solved by the asking itself (a step `order`, `buy` or `ask` that
// names it): it comes from its puzzle, not from the one it comes from.
const ahead = (g, id) => {
  const open = Object.values(g.puzzles || {}).filter(p => !solved(g, p) && (p.gives || []).includes(id));
  return open.length > 0 && !open.some(p => (p.solve || []).some(s => s && typeof s === "object" && ["order", "buy", "ask", "take"].includes(s.verb) && [s.obj, s.obj2, s.topic].includes(id)));
};
const met = (g, need) => (g.puzzles[need] ? solved(g, g.puzzles[need]) : had(g, need));
// A thing no puzzle gives: it lies somewhere in the world (or comes into it), for the player to find.
const loose = (g, need) => !g.puzzles[need] && !Object.values(g.puzzles).some(p => (p.gives || []).includes(need));
// Can the hints be at this puzzle? Every need met; or the only ones not met are loose things, and the walkthrough of this puzzle alone, from
// here, takes them where they lie and solves it (js/walkthrough.js, hintRun): then every command the hints list can be carried out. A loose
// thing that can't be got yet (behind a way nothing done has opened, not in the world yet) waits, as a thing a puzzle gives waits for it.
function ready(g, id, p, walks) {
  const waiting = (p.needs || []).filter(n => !met(g, n));
  return !waiting.length || (waiting.every(n => loose(g, n)) && !hintRun(g, id, walks).problem);
}

// The next hint: one puzzle not yet solved, ready (above) and on no bad way, one level more each time it's asked for: its own hint lines (the
// world's `hints`), then the steps that solve it from here: its own, and the ones a player must also do on the way (a lock turned with its key,
// a container opened, a thing taken: js/walkthrough.js, hintSteps), each with the game as it will be when it is done (the narrator words them
// there: js/view.js, commandFor). The hint is about where you stand and what you carry (Diego, 10 December 2026): the first puzzle that is solved
// in this room, then the first that uses a thing you carry, then the list's order: the steps on the good ending's way, the ending once the
// steps it needs are done, then the steps nothing needs. A bad way is never hinted: an ending that ends the game badly (how its own
// walkthrough ends: endingOutcome), and a step only such endings need. While nothing is fit the hint says so ("Not yet"). A hint for a puzzle
// solved in another room says which (`place`, with its written lines; the commands name their rooms).
function nextHint(g) {
  const all = Object.entries(g.puzzles || {}), open = all.filter(([, p]) => !solved(g, p)), memo = {}, walks = new Map();
  const once = (k, id, f) => (memo[k + id] ??= { v: f() }).v;          // (each question asked at most once; the walkthroughs are the costly ones, so each is asked last and only as far as needed)
  const ends = all.filter(([, p]) => p.ending).map(([id]) => id);
  const wanted = (id) => ends.filter(e => e !== id && needsOf(g, e).has(id));   // the endings that need this step
  const bad = (id) => once("o", id, () => ["bad", "died"].includes(endingOutcome(g, id, walks)));
  const good = (id) => once("g", id, () => endingOutcome(g, id, walks) === "good");
  const badWay = (id) => wanted(id).length > 0 && wanted(id).every(bad);   // a step only bad endings need
  const isReady = ([id, p]) => once("r", id, () => ready(g, id, p, walks));
  // An ending waits for the steps it needs when it is good; one with no outcome stated, for every step that is on no bad way (as it always did).
  const fit = (e) => {
    const [id, p] = e;
    if (!p.ending) return !badWay(id) && isReady(e);
    if ([...needsOf(g, id)].some(n => !solved(g, g.puzzles[n]))) return false;
    return !bad(id) && isReady(e) && (good(id) || open.every(([sid, q]) => q.ending || badWay(sid)));
  };
  const uses = ([, p]) => g.player.carrying.some(t => (p.needs || []).includes(t) || (p.solve || []).some(s => s && typeof s === "object" && (s.obj === t || s.obj2 === t)));
  const way = (e) => !e[1].ending && wanted(e[0]).length > 0;
  const pick = open.find(e => e[1].where === g.player.at && fit(e) && hintPlace(g, e[0], walks) === g.player.at)   // (`where`: the room the walk goes to before a puzzle's own steps; the place itself is the hint's own)
    || open.find(e => uses(e) && fit(e))
    || open.find(e => way(e) && fit(e)) || open.find(e => e[1].ending && fit(e)) || open.find(e => !e[1].ending && !wanted(e[0]).length && fit(e));
  if (!pick) return { none: true };
  const [id, p] = pick, hints = p.hints || [];
  const level = Math.min((g.hinted[id] || 0) + 1, hints.length + 1);
  g.hinted[id] = level;
  if (level > hints.length) return { puzzle: id, commands: hintSteps(g, id, walks), from: g.player.at };   // (`from`: where you are, so the hint names the rooms the steps are in)
  const place = hintPlace(g, id, walks);
  return { puzzle: id, text: hints[level - 1], ...(place !== g.player.at ? { place } : {}) };
}
// The puzzles a puzzle needs, all the way back: those it names, and, for a thing it names, those that give it.
function needsOf(g, id, seen = new Set()) {
  for (const n of g.puzzles[id]?.needs || []) {
    const from = g.puzzles[n] ? [n] : Object.keys(g.puzzles).filter(q => (g.puzzles[q].gives || []).includes(n));
    for (const q of from) if (!seen.has(q)) { seen.add(q); needsOf(g, q, seen); }
  }
  return seen;
}
// How an ending ends, settled here and nowhere else, from the game itself: what its own walkthrough from here does (the `end` effect it runs: "good",
// "bad", or "died" for a death); when that walk can't be played from here (what it needs is not done), the whole walk to it. undefined: none stated.
// An ending's outcome belongs to the world, not to the moment, so a world that is kept (it has an id) is asked once, as long as the ending is written as it was.
const outcomes = new Map();
function endingOutcome(g, id, walks) {
  const key = g.worldId ? `${g.worldId}|${g.lang}|${id}|${JSON.stringify(g.puzzles[id])}` : null;
  if (key && outcomes.has(key)) return outcomes.get(key);
  const alone = hintRun(g, id, walks);
  let how = alone.outcome === undefined ? undefined : alone.outcome ?? undefined;
  if (alone.outcome === undefined) { const whole = new Run(g, g.puzzles); whole.solve(id); how = whole.outcome ?? undefined; }
  if (key) outcomes.set(key, how);
  return how;
}

// ---- Scheduled rules -------------------------------------------------------------------------------------

// Rules that happen at a time of the world's clock ({ when: "at", at: "17:15" } every day, or "day 2 08:00" once),
// if their conditions hold then. Everything due since the clock was last looked at runs, in order, once each, even
// if a jump passed it (you sleep through 17:15: the train still leaves). Going back in time lets what's after it
// happen again.
function runScheduled(g, out) {
  const fired = new Set();
  for (let guard = 0; guard < 50; guard++) {
    const now = worldTime(g), from = g.time.seen;
    if (g.ended || now <= from) { g.time.seen = now; return; }       // after the end nothing runs, but nothing piles up either
    let first = null, due = [];
    for (const r of activeRules(g)) {
      if (r.when !== "at" || fired.has(r.id) || spent(g, r)) continue;
      const t = occursBetween(scheduleOf(r.at), from, now);
      if (t === null) continue;
      if (first === null || t < first) { first = t; due = [r]; } else if (t === first) due.push(r);
    }
    if (first === null) { g.time.seen = now; return; }
    g.time.seen = first;
    for (const r of due) { if (g.ended) break; fired.add(r.id); if (holds(g, r.if)) run(g, r, {}, out); }
  }
}

// ---- Timed rules ------------------------------------------------------------------------------------------

// Timed rules run while their conditions hold, each at a random gap (seconds of game time, or turns).
// Their next due time is kept in state.timers; leaving their conditions stops them, returning restarts them.
// Calm: of the rules due now that say something, ONE speaks per tick, and ambience also keeps QUIET_AFTER_COMMAND
// from your last command and QUIET_AFTER_LINE from the last automatic line. The world's own rules go first (the one due longest, per-turn ones last, then list order, so a
// warning written before its consequence stays ahead of it), then the room's ambience. A rule held back keeps its
// due time and runs on a later tick; ambience just takes its next gap. Rules that say nothing are never held.
function runTimed(g, at, out, scheduledSpoke = false) {
  if (g.ended) return;                                                      // after the end the world is silent
  const quietEnd = quietUntil(g);
  const quiet = at < quietEnd;
  const due = [];
  for (const r of activeRules(g)) {
    if (r.when !== "every") continue;
    if (spent(g, r)) { delete g.timers[r.id]; continue; }                    // it has had its one time
    if (!holds(g, r.if) || (r.ambient && ambienceOver(g, r))) { delete g.timers[r.id]; continue; }   // not active: stop
    const t = g.timers[r.id];
    if (t === undefined) { g.timers[r.id] = nextGap(g, r, at); continue; }   // just became active
    if ((r.every.turns ? g.turn : at) >= t) due.push(r);
  }
  const rank = (r) => (r.ambient ? 1 : 0), when = (r) => (r.every.turns ? Infinity : g.timers[r.id]);
  due.sort((a, b) => rank(a) - rank(b) || (when(a) < when(b) ? -1 : when(a) > when(b) ? 1 : 0));
  let spoke = scheduledSpoke, worldSpoke = false;
  for (const r of due) {
    if (g.ended) break;                                       // a rule just ended the story: no other runs
    const talks = speaks(g, r.do);
    if (talks && r.ambient && (quiet || spoke)) { g.timers[r.id] = nextGap(g, r, Math.max(at, quietEnd)); continue; }
    if (talks && !r.ambient && worldSpoke) continue;          // held back: still due (quiet never holds the world's own rules)
    if (r.chance === undefined || roll(g) < r.chance) {
      const n0 = out.applied.length;
      run(g, r.ambient ? ambienceLine(g, r) : r, {}, out);
      if (out.applied.slice(n0).some(e => "say" in e)) { spoke = true; worldSpoke ||= !r.ambient; g.lastLine = at; }
    }
    g.timers[r.id] = nextGap(g, r, at);
    if (r.ambient && ambienceOver(g, r)) delete g.timers[r.id];    // every line said: quiet until you come back
  }
}

// What a condition's health tick says: its `says`, one variant picked when it is a list.
const saysOf = (g, h, id) => (Array.isArray(h.says) ? pickVariant(g, h.says, "condition:" + id) : h.says);

// Does a list of effects say something (directly, or through a named change)? Those are what calm holds back.
function speaks(g, effects, depth = 0) {
  return effects.some(e => "say" in e || "travel" in e || "hurt" in e || "heal" in e || "echo" in e || "describe" in e || "start" in e || "stop" in e
    || ("change" in e && depth < 5 && speaks(g, g.changes[e.change] || [], depth + 1)));
}

// A room's ambience says each line once per visit (the said ones are kept in g.ambienceSaid[room]; arriving clears
// them). Never the line before, even across visits.
const ambienceOver = (g, r) => (g.ambienceSaid?.[r.ambient]?.length || 0) >= r.do[0].say.length;
// The ambience rule with one line to say: one not said this visit, picked with the seeded numbers.
function ambienceLine(g, r) {
  const lines = r.do[0].say, said = g.ambienceSaid[r.ambient] ??= [], key = r.id + "#0";
  let left = lines.map((_, i) => i).filter(i => !said.includes(i));
  if (left.length > 1) left = left.filter(i => i !== g.recent[key]);
  const i = left[rollBetween(g, 0, left.length - 1)];
  said.push(i); g.recent[key] = i;
  return { ...r, do: [{ say: lines[i] }] };
}

// The next due time for a timed rule: a random gap within its range, from now.
function nextGap(g, r, at) {
  const due = gapFrom(g, r.every, at);
  return due.turn ?? due.at;
}
// A random gap within a range ({ turns: [min, max] } or { seconds: [min, max] }), counted from this turn or from `at` (game ms):
// { turn } or { at }, one roll of the state's generator.
function gapFrom(g, range, at = g.clock) {
  const [min, max] = range.turns || range.seconds, n = rollBetween(g, min, max);
  return range.turns ? { turn: g.turn + n } : { at: at + n * 1000 };
}

// Random numbers from the state's own generator (so replays repeat exactly).
function roll(g) { const [v, next] = random(g.rng); g.rng = next; return v; }
function rollBetween(g, min, max) { const [v, next] = between(g.rng, min, max); g.rng = next; return v; }

// ---- Conditions -------------------------------------------------------------------------------------------

// The conditions you are in (js/conditions.js), after everything else in a step: each one's health tick, when it is due
// (the engine's own hurt or heal, so its echo, the bars, a death and UNDO work as for any other), then its end, when its
// time is up (`lasts`) or its `until` holds. Nothing runs after the end of the story.
function runConditions(g, at, out) {
  if (g.ended || !g.player.conditions) return;
  for (const id of activeIds(g)) {
    const d = g.conditions?.[id], c = g.player.conditions?.[id];
    if (!d || !c) continue;
    if (d.health && due(g, at, c.tickTurn, c.tickAt)) {
      const h = d.health, says = saysOf(g, h, id);
      apply(g, "hurt" in h ? { hurt: h.hurt, says } : { heal: h.heal, says }, {}, out, "condition:" + id);
      delete c.tickTurn; delete c.tickAt;
      Object.assign(c, nextTick(g, h.every));
      if (g.player.health <= 0) return;                         // the tick was the end of you: step() ends the story
    }
    if (due(g, at, c.turn, c.at) || (Array.isArray(d.until) && holds(g, d.until))) endCondition(g, id, {}, out, "condition:" + id);
  }
}
// Has a turn number or a game time been reached (either may be missing)?
const due = (g, at, turn, ms) => (turn !== undefined && g.turn >= turn) || (ms !== undefined && at >= ms);
// When a condition that starts now ends by itself: a random gap within its `lasts`, in turns or seconds; nothing if it has none.
function lasting(g, d) {
  if (!d.lasts) return {};
  return gapFrom(g, d.lasts);
}
// When a condition's health tick is next due, from now.
function nextTick(g, every) {
  const due = gapFrom(g, every);
  return "turn" in due ? { tickTurn: due.turn } : { tickAt: due.at };
}
// A condition ends: it is gone from the player, its `ends` line is said (the echo, with the tone of an end: conditionTone),
// and its filters go off, unless another condition you are still in keeps them.
function endCondition(g, id, action, out, key) {
  const d = g.conditions[id], kept = keptFilters(g, id);
  delete g.player.conditions[id];
  if (!Object.keys(g.player.conditions).length) delete g.player.conditions;   // (none left: no key, as before conditions)
  out.applied.push({ stop: id });
  out.applied.push({ echo: d.ends, kind: "condition", tone: conditionTone(d, true), at: worldTime(g) });
  for (const f of d.filters || []) if (!kept.has(f)) apply(g, { unfilter: f }, action, out, key + ":unfilter");
}

// ---- Effects ----------------------------------------------------------------------------------------------

// Apply a list of effects in order (a rule's `do`, a named change, a confirm's answer, a change set). The lists being applied
// are kept, innermost last, with the place reached in each (`out.lists`): `travel` reads them, to describe the new room only
// when no list it is in describes it later (a world that writes `{ describe: "$here" }` after it has it said once).
function each(g, list, action, out, key) {
  const at = { list, i: 0 };
  (out.lists ??= []).push(at);
  try { for (let i = 0; i < list.length; i++) { at.i = i; apply(g, list[i], action, out, key + i); if (out.ending) break; } } finally { out.lists.pop(); }   // the story ended: nothing more is applied
}
// Does a list being applied describe this room after the effect it has reached ({ describe: "$here" } or the room's id)?
function describedLater(out, room) {
  return (out.lists || []).some(({ list, i }) => list.slice(i + 1).some(e => e && typeof e === "object" && "describe" in e && (e.describe === "$here" || e.describe === room)));
}

// Apply one effect. Each checks itself; a refused one is recorded and changes nothing.
// key identifies the effect in its rule (used to avoid repeating the same phrasing twice in a row).
function apply(g, e, action, out, key) {
  const { refuse, done } = outcome(e, out);
  const touched = out.trusted ? null : fixedTarget(g, e, action);
  if (touched) return refuse(`${touched} is the opening's own (its hints thing, its rules): a world can't change it`);

  // `add` and `remove` first: what they add carries its own fields, which can share names with effects (a room's
  // `describe`, an object's `move`), so those mustn't be read as effects.
  if (adding(e)) return addThing(g, e, refuse, done);
  if (removing(e)) return removeThing(g, e, refuse, done);
  const run = EFFECTS[effectKind(e)];
  return run ? run(g, e, action, out, key) : refuse("unknown effect");
}

// ---- The effects ------------------------------------------------------------------------------------------------------
// One handler for each effect's main key, `(g, e, action, out, key)`: it applies the effect to `g` or refuses it, writing what it did to
// `out.applied` / `out.refused` (`outcome`). The keys are the names of FIELDS.effect (js/fields.js), and their ORDER is the order that
// list has, the one an effect with two main keys is read in (`effectKind`): the one place the order lives. `apply` looks the handler up.
// (A handler may call `apply` again for the effects it is made of: a `start` says its line, a `bring` moves a thing.)
// A container the engine opened (the standard OPEN's `inside`, or a key in `unlock`) that holds nothing says so, in the pack's line agreeing with it
// ("It is empty." / "They are empty.", *Está vacía.*): the player is told they looked. Not when it holds a thing not yet noticed (it is there to be
// found: "empty" would be a lie), nor after a line of the world's own said this turn (a lock's `opens`, a rule's text before the standard one):
// that text tells what the opening found, and the turn says one line about it.
function emptyLine(g, id, action, out, key) {
  if (Object.values(g.world.objects).some(x => x.at === id)) return;
  if (out.applied.some(x => typeof x.say === "string" && !x.say.startsWith("@"))) return;
  apply(g, { say: "@empty", things: [id] }, action, out, key + ":empty");
}
// What an opened container holds, said after it opens: each thing in it that has been noticed, marked ("Inside: a {fuse} and a {vault key|vault_key}.",
// the pack's `inside`), or the empty line (emptyLine) when it holds nothing. The one code for the standard OPEN's `inside` and for a key in `unlock`.
// `byKey`: opened by its key, after the lock's line; not when a line of the world's own said this turn already names one of those things (the lock's
// `opens` telling what it found: no second telling).
function insideLine(g, id, action, out, key, byKey = false) {
  const held = Object.keys(g.world.objects).filter(x => g.world.objects[x].at === id && !g.world.objects[x].unnoticed);
  if (!held.length) return emptyLine(g, id, action, out, key);
  if (byKey && out.applied.some(x => typeof x.say === "string" && !x.say.startsWith("@") && held.some(h => namesThing(x.say, h, g.world.objects[h])))) return;
  apply(g, { say: "@inside", things: held, marked: true }, action, out, key + ":inside");
}
// Does a world's text name this thing: a mark of it ({label|id}, {id}), or its name or one of its nouns as a word, marked or not (the narrator marks
// the first mention: "A green scarf lies folded inside."), case and accents aside?
const fold = (t) => String(t).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const namesThing = (t, id, o) => t.includes("|" + id + "}") || t.includes("{" + id + "}")
  || [o.name, ...(o.words?.nouns || [])].filter(Boolean).some(n => new RegExp("(^|[^\\p{L}])" + fold(n).replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "($|[^\\p{L}])", "u").test(fold(t)));
const outcome = (e, out) => ({ refuse: (reason) => out.refused.push({ effect: e, reason }), done: (x) => out.applied.push(x) });
// What a price is held as: the thing a price `requires`, or the one it has become (a thing may have `remains`, the id of what is left of it
// when it is spent: a pile of three coins, `remains` the pile of two, `remains` the one coin), whichever you hold; null if you hold none.
// So a price that is several things is paid one at a time, and the words of each say how many are left.
function priceHeld(g, id) {
  for (let n = 0, at = id; typeof at === "string" && g.world.objects[at] && n < 20; n++, at = g.world.objects[at].remains)
    if (placeOf(g, at) === "player") return at;
  return null;
}

// What a price takes (a `from` thing's or a way's `spends`): the thing you hold for it goes out of play, and what is left of it (its
// `remains`, not in play) comes into your hands in its place. The last has no `remains`: it is simply gone.
function pay(g, id, action, out, key) {
  const paid = priceHeld(g, id) ?? id, left = g.world.objects[paid]?.remains, next = typeof left === "string" && g.world.objects[left]?.at == null ? left : null;
  apply(g, { move: paid, to: null }, action, out, key);
  if (next) apply(g, { move: next, to: "player" }, action, out, key + ":remains");
}

const EFFECTS = {
  say(g, e, action, out, key) {  // a line for the narrator: "@key" (pack) or text
    const { refuse, done } = outcome(e, out);
    let text = e.say, pick, prev;
    // A property can hold several phrasings too ("$obj.talk": the waiter's lines): pick one, as for a list here.
    if (typeof text === "string" && text.startsWith("$")) {
      const v = fill(g, text, action);
      if (Array.isArray(v)) text = pickVariant(g, v, key + ":" + text.replace("$obj", action.obj ?? "")).toString();
      else if (typeof v === "string") text = v;
    }
    if (Array.isArray(text)) text = pickVariant(g, text, key);
    if (e.vary) {                                    // "@key" names a list of phrasings in the pack: the narrator picks
      text = fill(g, text, action);                  // one with this roll, not the one picked last time
      prev = g.recent[text]; pick = roll(g); g.recent[text] = pick;
    }
    const said = fill(g, text, action);
    if (said === null || said === undefined || said === "") return refuse("nothing to say: " + e.say);
    // who: what the language pack needs to make a standard line agree with the thing the action is about (Spanish
    // "Ya la tienes…" / "Están cerrados con llave."): that thing's gender and number, from its `words` ({ g: "m" | "f", pl }), and `proper` (grammarOf).
    const w = typeof said === "string" && said.startsWith("@") && action.obj ? g.world.objects[action.obj]?.words : null;
    // things: a standard line about several things ("You put the letter in the bottle."): the narrator names each in
    // this language and hands the pack their names and their gender and number, in order ({ say: "@putIn", things: ["$obj", "$obj2"] }).
    const things = Array.isArray(e.things) ? e.things.map(t => fill(g, t, action)).filter(t => g.world.objects[t]) : null;
    const vals = propertyWords(g, said);              // the properties it names, as they are now ([player.name] in it)
    done(clean({ say: said, img: fill(g, e.img, action), style: e.style, arg: fill(g, e.arg, action),
                 pick, prev, who: !things ? grammarOf(w) : undefined, things, marked: things && e.marked ? true : undefined,
                 vals: Object.keys(vals).length ? vals : undefined,
                 at: worldTime(g) }));     // at: the world's time when it was said ([time] in it)
  },
  describe(g, e, action, out, key) {  // the narrator describes a room, or what you carry
    const { refuse, done } = outcome(e, out);
    const what = fill(g, e.describe, action);
    if (!["inventory", "time", "status"].includes(what) && !g.world.rooms[what]) return refuse("no such room: " + what);
    done(what === "time" ? { describe: what, at: worldTime(g) } : { describe: what });
  },
  move(g, e, action, out, key) {  // move a thing: to a room, "player", into another object, or
    const { refuse, done } = outcome(e, out);
                                                     // out of play (to: null)
    const id = fill(g, e.move, action), to = fill(g, e.to, action), o = g.world.objects[id];
    if (!o) return refuse("no such object: " + id);
    if (to !== null && to !== "player" && !g.world.rooms[to] && !g.world.objects[to]) return refuse("no such place: " + to);
    if (o.at === "player") g.player.carrying = g.player.carrying.filter(x => x !== id);
    if (to === "player") { g.player.carrying.push(id); if (!g.seen.held.includes(id)) g.seen.held.push(id); }
    o.at = to;
    done({ move: id, to });
  },
  set(g, e, action, out, key) {  // set a property: { set: "door.open", to: true } or add: -15
    let { refuse, done } = outcome(e, out);   // (e is replaced below: refuse says the one that was applied)
    // Of the player, the game, an object or a room; deeper paths reach inside it: "beach.describe.0" is the first
    // paragraph of the beach's text (an existing one, or the next one).
    // A path may start with the action's object ("$obj.open", "$obj2.open": the standard OPEN and CLOSE); it is recorded as the thing's own.
    if (/^\$obj2?\./.test(e.set)) e = { ...e, set: (e.set.startsWith("$obj2") ? action.obj2 : action.obj) + e.set.slice(e.set.indexOf(".")) };
    refuse = outcome(e, out).refuse;
    const [id, ...path] = e.set.split(".");
    let target = ownerOf(g, id);
    if (!target) return refuse("no such object: " + id);
    if (!path.length) return refuse("set what? " + e.set);
    for (const key of path.slice(0, -1)) {
      target = target[key];
      if (target === null || typeof target !== "object") return refuse("no such property: " + e.set);
    }
    const prop = path.at(-1);
    if (Array.isArray(target) && !(/^\d+$/.test(prop) && +prop <= target.length)) return refuse("no such place in the list: " + e.set);
    const decl = path.length === 1 ? g.properties?.[e.set] : undefined;   // a declared property: its start and its range
    let value = "add" in e ? (target[prop] ?? DEFAULTS[prop] ?? decl?.start ?? 0) + e.add : fill(g, e.to, action);
    if (typeof value === "number") {
      const own = RANGES[e.set];                     // the engine's own numbers keep to their own range (health)
      if (own) value = Math.min(own[1], Math.max(own[0], value));
      if (decl?.type === "number") {                 // a declared range always holds
        if (Number.isFinite(decl.min)) value = Math.max(decl.min, value);
        if (Number.isFinite(decl.max)) value = Math.min(decl.max, value);
      }
    }
    const was = target[prop];
    target[prop] = value;
    if (path.length === 1 && prop === "here" && target === g.world.objects[id]) target.hereRetold = true;   // (its line now tells a change: the narrator says it even where the room's text marks the thing)
    if (path.length === 1 && target === g.world.objects[id]) mirror(g, id, prop);   // (a door's pair follows)
    done({ set: e.set, to: value });
    if (e.set === "player.health" && typeof was === "number" && value < was) hurtLine(g, null, done);
    else if (e.set === "player.health" && typeof was === "number" && value > was) echo(done, g, "healed", value);
  },
  hurt(g, e, action, out, key) {  // hurt the player: { hurt: 1, says: "Something caught you." } (1 ordinary … 5 an instant death)
    const { refuse, done } = outcome(e, out);
    const n = fill(g, e.hurt, action);
    if (typeof n !== "number" || !(n > 0)) return refuse("hurt by how much? " + e.hurt);
    const [lo] = RANGES["player.health"], was = g.player.health;
    g.player.health = Math.max(lo, was - n);
    // A hit takes what it takes, with no warning first (BRIEF.md §5): at 0 the story ends.
    done({ set: "player.health", to: g.player.health });
    hurtLine(g, fill(g, e.says, action), done);
  },
  heal(g, e, action, out, key) {  // heal the player: { heal: 1, says: "The tea is hot and sweet." }
    const { refuse, done } = outcome(e, out);
    const n = fill(g, e.heal, action);
    if (typeof n !== "number" || !(n > 0)) return refuse("heal by how much? " + e.heal);
    const was = g.player.health, [, hi] = RANGES["player.health"];
    g.player.health = Math.min(hi, was + n);         // never above full
    if (g.player.health !== was) done({ set: "player.health", to: g.player.health });
    if (e.says !== undefined) apply(g, { say: e.says }, action, out, key + ":says");   // the world's own line, always
    // then the echo, always: where you land if you are better; at full health nothing changes and it says so (the state phrase)
    if (g.player.health !== was) echo(done, g, "healed", g.player.health);
    else done({ echo: "@health." + g.player.health, kind: "healed", level: g.player.health, at: worldTime(g) });
  },
  echo(g, e, action, out, key) {  // an echo of something that happened to you: { echo: "…", kind: "noted" }
    const { refuse, done } = outcome(e, out);
    const said = fill(g, e.echo, action);
    if (typeof said !== "string" || !said.trim()) return refuse("echo says what? " + e.echo);
    if (typeof e.kind !== "string" || !/^[a-z]+$/.test(e.kind)) return refuse("echo of what kind? " + e.kind);
    if (ENGINE_ECHOES.includes(e.kind)) return refuse(`an echo of kind "${e.kind}" is the engine's own: what you hold is told by the game itself`);
    done({ echo: said, kind: e.kind, at: worldTime(g) });
  },
  start(g, e, action, out, key) {  // start a condition: { start: "drunk" } (js/conditions.js); again: it starts afresh
    const { refuse, done } = outcome(e, out);
    const id = fill(g, e.start, action), d = g.conditions?.[id];
    if (!d) return refuse("no such condition: " + id);
    // doses (decision 46): a condition with `doses: n` starts on the nth start; the ones before are counted (player.doses), silently
    if (Number.isInteger(d.doses) && d.doses > 1 && !g.player.conditions?.[id]) {
      const n = (g.player.doses?.[id] ?? 0) + 1;
      if (n < d.doses) { (g.player.doses ??= {})[id] = n; return done({ start: id, dose: n }); }
      delete g.player.doses?.[id];
      if (g.player.doses && !Object.keys(g.player.doses).length) delete g.player.doses;
    }
    const active = (g.player.conditions ??= {}), again = !!active[id];
    active[id] = { ...(again ? active[id] : {}), ...lasting(g, d) };   // its time runs from now; its ticks keep their pace
    if (!again && d.health) Object.assign(active[id], nextTick(g, d.health.every));
    done(again ? { start: id, again: true } : { start: id });
    if (again) return;                                // already in it: nothing new to say (the rule's own line tells it)
    done({ echo: d.starts, kind: "condition", tone: conditionTone(d), at: worldTime(g) });   // in the colour of what it does
    for (const f of d.filters || []) apply(g, { filter: f }, action, out, key + ":filter");
  },
  stop(g, e, action, out, key) {  // end a condition: { stop: "drunk" }; nothing happens if you're not in it
    const { refuse } = outcome(e, out);
    const id = fill(g, e.stop, action);
    if (!g.conditions?.[id]) return refuse("no such condition: " + id);
    if (g.player.conditions?.[id]) endCondition(g, id, action, out, key);
  },
  filter(g, e, action, out, key) {  // a picture filter on, or off: { filter: "sway" }, { filter: "tint:cold" } (js/filters.js)
    const { refuse, done } = outcome(e, out);
    const on = "filter" in e, name = fill(g, on ? e.filter : e.unfilter, action);
    const why = filterProblem(name, { off: !on });
    if (why) return refuse(why);
    if (MOMENTS.includes(parseFilter(name).name)) {  // a moment (shake, wave): counted, never kept on; the scene plays each new one once
      const count = COUNTS[parseFilter(name).name];
      g[count] = (g[count] ?? 0) + 1;
      return done({ filter: name });
    }
    const now = g.filters || [], next = switched(now, name, on);
    if (next.length === now.length && next.every((f, i) => f === now[i])) return;   // already as asked: nothing changes
    g.filters = next;
    if (!g.filters.length) delete g.filters;         // (none on: no key, as in a game saved before filters)
    done(on ? { filter: name } : { unfilter: name });
  },
  travel(g, e, action, out, key) {  // move the player to a room
    const { refuse, done } = outcome(e, out);
    const room = fill(g, e.travel, action);
    if (!g.world.rooms[room]) return refuse("no such room: " + room);
    // the standard GO through a way that `spends` what it requires: it is taken from you as you go (you paid)
    const way = e.travel === "$exit" ? g.world.rooms[g.player.at]?.exits?.[action.dir] : null;
    const paid = isExitObject(way) && way.spends === true && typeof way.requires === "string" ? way.requires : null;
    if (g.player.at !== room) delete g.ambienceSaid?.[room];   // a new visit: its ambience lines can be said again
    g.player.at = room;
    g.player.in = null;                              // whatever you were in or on stays behind
    if (!g.seen.visited.includes(room)) g.seen.visited.push(room);
    if (out.viewed) for (const id of inView(g)) out.viewed.add(id);   // what is there as you arrive has not come into view: it was there
    done({ travel: room });
    if (paid) pay(g, paid, action, out, key + ":paid");
    if (!describedLater(out, room)) done({ describe: room });   // the new room is described, unless the same list does it itself
  },
  connect(g, e, action, out, key) {  // open or close an exit: { connect: room, dir, to?, in?, out?, if?, closed? } (a planned world writes no `to`: the way leads to the room on the next square)
    const { refuse, done } = outcome(e, out);
    const id = e.connect || e.disconnect, room = g.world.rooms[id];
    if (!room) return refuse("no such room: " + id);
    if (!DIRECTIONS.includes(e.dir)) return refuse("no such direction: " + e.dir);
    let to = e.to;
    if (e.connect && g.world.plan) {                  // a planned world: the way leads to the room on the next square (js/plan.js)
      if (to !== undefined) return refuse(`connect ${id} ${e.dir}: take "to" out; the way leads to the room on the next square`);
      to = roomBeside(g.world.plan, id, e.dir);
      if (!to) return refuse(`connect ${id} ${e.dir}: there is no room on the next square that way`);
    } else if (e.connect && !g.world.rooms[to]) return refuse("no such room: " + to);
    room.exits[e.dir] = e.connect ? connectedExit({ ...e, to }) : false;   // a plain room id, or { to, in, out, if, closed } when it carries any
    // A way opens from both sides, unless it is marked oneWay: the room beside gets its way back if it has none of its own yet.
    if (e.connect && g.world.plan && e.oneWay !== true && BACK[e.dir] && g.world.rooms[to].exits[BACK[e.dir]] === undefined) g.world.rooms[to].exits[BACK[e.dir]] = id;
    done({ ...e });
  },
  inside(g, e, action, out, key) {  // say what a container holds, each thing marked ("Inside: a {crank}."): the
    const { refuse } = outcome(e, out);
    const id = fill(g, e.inside, action);            // standard OPEN's second line (insideLine). Holding nothing at all: "It is empty."
    if (!g.world.objects[id]) return refuse("no such object: " + id);
    insideLine(g, id, action, out, key);
  },
  contents(g, e, action, out, key) {  // SEARCH / LOOK IN a container (std_search_container): its state now, after its own `examine`. Shut
    const { refuse } = outcome(e, out);               // (locked too): "It is closed.", never what it holds. Open: what the player may see in
    const id = fill(g, e.contents, action), o = g.world.objects[id];   // it, marked ("Inside: …", insideLine's line), or "It is empty."
    if (!o) return refuse("no such object: " + id);    // when it holds nothing at all; only things not yet noticed: no state line
    const things = Object.keys(g.world.objects).filter(x => g.world.objects[x].at === id);
    const held = things.filter(x => !g.world.objects[x].unnoticed);
    if (o.open === false) apply(g, { say: "@isClosed", things: [id] }, action, out, key + ":closed");
    else if (held.length) apply(g, { say: "@inside", things: held, marked: true }, action, out, key + ":inside");
    else if (!things.length) apply(g, { say: "@empty", things: [id] }, action, out, key + ":empty");
    else if (o.examine == null) apply(g, { say: "@replies.search", vary: true }, action, out, key + ":nothing");   // no line of its own either: the stock reply
  },
  unlock(g, e, action, out, key) {  // try to open a locked thing: with its key, it opens (its `opens`
    const { refuse, done } = outcome(e, out);
    const id = fill(g, e.unlock, action), o = g.world.objects[id];   // line, then its named change); without, its `says`
    if (!o) return refuse("no such object: " + id);
    const lock = o.lock || {};
    // a thing named to open it with that is not its key ("unlock door with coin") is a wrong key: the lock says no, even with the key on you
    const wrong = action.obj === id && action.obj2 && action.obj2 !== lock.key && g.world.objects[action.obj2];
    if (!wrong && lock.key && g.world.objects[lock.key] && placeOf(g, lock.key) === "player" && !shut(g, lock.key)) {   // the key, anywhere on you (not shut away in a closed bag)
      o.locked = false; o.open = true;
      mirror(g, id, "locked"); mirror(g, id, "open");                   // (the door on the other side, if it has one, unlocks with it)
      done({ unlock: id });
      apply(g, { say: lock.opens || "@unlocked" }, action, out, key + ":opens");
      if (lock.then) apply(g, { change: lock.then }, action, out, key + ":then");
      if (o.container) insideLine(g, id, action, out, key, true);   // a container the key opened: what it holds, as by hand (insideLine)
    } else {                                         // (a refusal in the lock's own words is offered; the stock "locked" is generic)
      apply(g, { rattle: id }, action, out, key + ":rattle");
      apply(g, { say: lock.says || "@locked" }, action, out, key + ":says");
      if (!lock.says) out.answer = { ...out.answer, generic: true };
    }
  },
  rattle(g, e, action, out) {  // a locked thing refused: the picture shakes lightly (the engine's own: the standard rules and `unlock`)
    const { refuse, done } = outcome(e, out);
    const id = fill(g, e.rattle, action);           // (null: no locked thing shut that way, as "$exit.by" says: nothing)
    if (id === null || id === undefined) return;
    if (!g.world.objects[id]) return refuse("no such object: " + id);
    done({ rattle: id });
  },
  change(g, e, action, out, key) {  // run a named change: effects written once, used by any rule
    const { refuse, done } = outcome(e, out);
    const effects = g.changes[e.change];
    if (!effects) return e.optional ? undefined : refuse("no such change: " + e.change);   // optional: if the world has one
    if ((out.depth = (out.depth || 0) + 1) > 5) { out.depth--; return refuse("changes nested too deep: " + e.change); }
    const was = out.trusted;
    out.trusted = false;                             // named changes are a world's: they never touch the opening
    each(g, effects, action, out, key + ">" + e.change + "#");
    out.trusted = was;
    out.depth--;
    done({ change: e.change });
  },
  draw(g, e, action, out, key) {  // edit a room's picture: a new version (ART-DIRECTION.md §5)
    const { refuse, done } = outcome(e, out);
    const room = g.world.rooms[fill(g, e.draw, action)];
    if (!room || !room.picture) return refuse("no such picture: " + e.draw);
    const next = editPicture(room.picture, e);
    if (typeof next === "string") return refuse(next);
    room.picture = next;
    done({ draw: e.draw, version: next.version });
  },
  time(g, e, action, out, key) {  // move the world's clock: "+8h", "-1d", "next 06:00", "day 1 17:00"
    const { refuse, done } = outcome(e, out);
    const now = worldTime(g), r = moveTo(fill(g, e.time, action), now);
    if (r.error) return refuse(r.error);
    if (e.weekday != null && !WEEKDAYS.includes(e.weekday)) return refuse("a weekday is one of " + WEEKDAYS.join(", "));
    g.time.shift = r.to - g.clock;
    if (e.weekday) g.time.weekday = e.weekday;      // what day of the week day 1 is
    // A set time ("day 1 17:00": a world's start, "day 8 09:00") starts the clock afresh: what's scheduled before
    // it doesn't run. Going back lets what's after it happen again. Going forward runs what it passes.
    if (/^\s*day/i.test(String(fill(g, e.time, action))) || r.to < now) g.time.seen = r.to;
    done(clean({ time: r.to, from: now, weekday: e.weekday }));
  },
  sleep(g, e, action, out, key) {  // sleep (§5 "Sleep"): the standard SLEEP's ($sleep: what the player chose, or
    // nothing yet: the question), or a world's own rule sending you to sleep to a time of its own ("next 07:30", a `time` form)
    const v = e.sleep === "$sleep" ? action.sleep ?? null : fill(g, e.sleep, action);
    sleeping.sleep(g, v, action, out, key);
  },
  confirm(g, e, action, out, key) {  // a yes/no question, the same everywhere: it's said, followed by
    const { refuse, done } = outcome(e, out);
    // <YES> / <NO> (the narrator adds them); the next input is read as the answer, which does `yes` or `no` (a
    // short "All right." when there's no `no`). Anything else typed instead drops the question.
    // { confirm: "@askRestart", yes: [effects], no?: [effects], style?, arg? }
    if (!Array.isArray(e.yes) || (e.no && !Array.isArray(e.no))) return refuse("a confirm needs yes: [effects] (and no: [effects], if any)");
    const said = fill(g, e.confirm, action);
    if (said === null || said === undefined || said === "") return refuse("nothing to ask: " + e.confirm);
    // A question for words waiting (the session asks over it: UNDO, SAVE…) is kept under it, `then`, and stays open.
    const under = g.pending.question && !choosing(g.pending.question) ? g.pending.question : g.pending.question?.then;
    g.pending.question = { ask: "confirm", yesNo: true, yes: e.yes, ...(e.no ? { no: e.no } : {}), trusted: !!out.trusted, ...(under ? { then: under } : {}) };
    const vals = propertyWords(g, said);
    done(clean({ say: said, confirm: true, style: e.style, arg: fill(g, e.arg, action), vals: Object.keys(vals).length ? vals : undefined, at: worldTime(g) }));
  },
  ask(g, e, action, out, key) {  // ask the player for words (a name, a password): the next input is the answer
    const { refuse, done } = outcome(e, out);
    // { ask: "<key>" }: one answer, whatever is typed (an empty line too: blank), kept as player.answers.<key>
    // and caught by a rule matching { verb: "answer", question: "<key>" }. step() adds the grey "Type your answer." at the end.
    if (typeof e.ask !== "string" || !ASK_KEY.test(e.ask) || e.ask === "confirm") return refuse("ask for what? a key like \"name\" or \"password\", not " + JSON.stringify(e.ask));
    g.pending.question = { ask: e.ask };
    done({ ask: e.ask });
  },
  end(g, e, action, out, key) {  // the story has ended: asks nothing; a note, once, and the way to begin again
    const { refuse, done } = outcome(e, out);
    // { end: true, picture: "drowned" }: the ending's own picture, one of `pictures` (add picture); the scene shows it.
    if (e.picture !== undefined && !g.pictures[e.picture]) return refuse(`the ending names a picture that doesn't exist: ${e.picture}`);
    // { end: true, picture: "drowned", outcome: "bad" }: the ending is "good" or "bad" (none: the note says nothing of it); the end note says which.
    if (e.outcome !== undefined && e.outcome !== "good" && e.outcome !== "bad") return refuse(`the ending's outcome is "good" or "bad", not ${JSON.stringify(e.outcome)}`);
    // { end: true, outcome: "bad", died: true, picture: "…" }: the ending is a death: the end note gives the death's verdict ("You died: …") and the engine says nothing else of a death.
    if (e.died !== undefined && (e.died !== true || e.outcome !== "bad")) return refuse(`a death that is an ending is { end: true, outcome: "bad", died: true }, not ${JSON.stringify({ outcome: e.outcome, died: e.died })}`);
    const first = !g.ended;
    g.ended = true;
    out.ending = true;                               // nothing more of this turn is applied or told (`each`, `run`), but the end's own lines
    if (first) g.ending = e.picture ?? null;        // the first ending is the one (a second `end` changes nothing)
    done(clean({ end: true, picture: e.picture }));
    if (first) {                                     // after the ending's own text: play time and rooms seen (grey), then the line
      apply(g, { say: "@endNote", style: "sys", arg: { ms: g.clock, rooms: (g.seen?.visited || []).length, ...(e.died ? { outcome: "died" } : e.outcome ? { outcome: e.outcome } : {}) } }, action, out, "endNote");
      apply(g, { say: "@gameOver", style: "sys" }, action, out, "over");
    }
  },
  know(g, e, action, out, key) {  // an idea has come up ("monday"): topics about it can be offered
    const { done } = outcome(e, out);
    const v = fill(g, e.know, action);
    for (const idea of [].concat(v ?? [])) if (typeof idea === "string" && !g.seen.ideas.includes(idea)) g.seen.ideas.push(idea);
    if (v != null) done({ know: v });
  },
  hint(g, e, action, out, key) {  // a hint, from the puzzles: { hint: <the opening's hintFrame line> } frames it
    const { done } = outcome(e, out);
    done({ hint: fill(g, e.hint, action), ...nextHint(g) });
  },
  restart(g, e, action, out, key) {  // begin again: the controller starts a new game
    const { done } = outcome(e, out);
    done({ restart: true });
  },
  session(g, e, action, out, key) {  // something for the controller to do outside the story, once
    const { refuse, done } = outcome(e, out);
    // a question about it was answered yes (undo, load, save over the saved game, a new game): never from a world
    if (!out.trusted) return refuse("only the game itself can do " + e.session);
    done({ session: e.session });
  },
  bring(g, e, action, out, key) {  // a thing comes from its source (the standard ORDER, BUY, ASK FOR, TAKE from a thing): js/verbs.js, std_bring
    const { refuse } = outcome(e, out);
    const id = fill(g, e.bring, action), o = g.world.objects[id];
    if (!o) return refuse("no such object: " + id);
    // A refusal: generic (never offered) when it is so already or no more are to be had; not when it says what it costs (`lacking`, the
    // thing's own line or the pack's, which names what you need: a clue, so "Buy ticket" is offered without the coin)
    const no = bringRefusal(g, id, action);
    if (no) {
      apply(g, { say: no.say, ...(no.things ? { things: no.things } : {}) }, action, out, key + ":no");
      if (no.generic) out.answer = { ...out.answer, generic: true };
      return;
    }
    const served = g.served?.[id]?.n ?? 0, rec = g.served?.[id], day = parts(worldTime(g), g.time?.weekday).day, count = o.daily === true ? (rec?.day === day ? rec.today ?? 0 : 0) : served;
    const needs = typeof o.requires === "string" && g.world.objects[o.requires] ? o.requires : null;
    const lines = o.brought, line = Array.isArray(lines) ? lines[Math.min(served, lines.length - 1)] : lines;   // a list: one each time, in order
    (g.served ??= {})[id] = { n: served + 1, ...(o.daily === true ? { day, today: count + 1 } : {}) };
    // what comes from a thing (a cask, a barrel) is taken from it, not put in front of you (the pack's `tookFrom`); the thing's own line first
    // (handed over by a person's own line, their topic for it: that line is the giving, so the pack's stock line is not said after it; the thing's own `brought`
    // line, which its world wrote, still is: `said: true`, std_ask_gives)
    if (e.said !== true || line != null) apply(g, line != null ? { say: line } : sourceThing(g, id) && !needs ? { say: "@tookFrom", things: [id, o.from] } : { say: "@brought", things: [id] }, action, out, key + ":brought");
    if (needs && o.spends === true) pay(g, needs, action, out, key + ":spent");   // you paid
    apply(g, { move: id, to: o.portable ? "player" : placeOf(g, o.from) }, action, out, key + ":move");   // in front of you; a thing you can carry, into your hands
  },
  consume(g, e, action, out, key) {  // eat or drink a consumable thing (the standard EAT and DRINK): its line, what it does, gone
    const { refuse } = outcome(e, out);
    const id = fill(g, e.consume, action), o = g.world.objects[id];
    if (!o) return refuse("no such object: " + id);
    // A thing a puzzle not yet solved still needs, that nothing would give again, is kept: refused (generic: never offered), unless the act is that
    // puzzle's own step. A world's own rule for it came first; this is the standard act.
    if (stillNeeded(g, id) && !ownStep(g, id, action.verb) && !givesAgain(g, id)) {
      apply(g, { say: "@keepIt", things: [id] }, action, out, key + ":keep");
      return void (out.answer = { ...out.answer, generic: true });
    }
    // A list of lines (decision 49): one each time, in order, the last repeating, as `brought` is; the nth that came from its source
    // says the nth line (a thing that comes once, or from nowhere, the first). Never one at random.
    const nth = Math.max((g.served?.[id]?.n ?? 1) - 1, 0), own0 = o[action.verb];
    const own = Array.isArray(own0) ? own0[Math.min(nth, own0.length - 1)] : own0, line = own != null ? own : action.verb === "drink" ? "@drank" : "@ate";
    // The line is the heal's when it heals (its echo follows); a stock line names the thing, as the standard lines do.
    if (Number.isInteger(o.heals) && o.heals > 0) {
      const says = own ?? null;
      if (says === null) apply(g, { say: line, things: ["$obj"] }, action, out, key + ":line");
      apply(g, { heal: o.heals, ...(says !== null ? { says } : {}) }, action, out, key + ":heal");
    } else apply(g, own != null ? { say: line } : { say: line, things: ["$obj"] }, action, out, key + ":line");
    if (o.starts) apply(g, { start: o.starts }, action, out, key + ":starts");
    if (o.stops) apply(g, { stop: o.stops }, action, out, key + ":stops");
    apply(g, { move: id, to: null }, action, out, key + ":gone");
  },
  useAs(g, e, action, out, key) {  // USE becomes the action you meant, run as if typed (js/use.js):
    // "field": what USE alone means for a thing (its `use`, a verb); "pair": "use X with Y" (a world's own `use` rules came
    // first). It means nothing known: the stock reply, which is never "try a more specific verb".
    // "own": USE alone on a thing a rule of the world answers by one verb of its own runs that (ownUse), else it lists what you could
    // do (useHow). "pair": a rule of the world for the two the other way round ("use calendar with Monday": the rule for "use Monday with
    // calendar"), else what the pair means (js/use.js).
    const o = g.world.objects[action.obj];
    if (e.useAs === "own") {
      const next = ownUse(g, action);
      return next ? runAction(g, next, out, null) : apply(g, { useHow: "$obj" }, action, out, key + ":how");
    }
    const back = e.useAs === "pair" ? reversed(g, action) : null;
    if (back) return runAction(g, back, out, null);
    const next = e.useAs === "field" ? (o && typeof o.use === "string" ? { verb: o.use, obj: action.obj } : null) : translateUse(g, action);
    if (next && next.verb !== "use") runAction(g, next, out, null);
    else {
      apply(g, { say: "@replies.use", vary: true }, action, out, key + ":none");
      out.answer = { rule: "std_use_none", generic: true };
    }
  },
  useHow(g, e, action, out, key) {  // USE alone, with nothing it means by itself: the controller lists what
    const { done } = outcome(e, out);
    const id = fill(g, e.useHow, action);            // you could do with the thing (js/view.js, useLine), or the stock reply
    if (g.world.objects[id]) done({ useHow: id, pick: roll(g) });
  },
  listenFor(g, e, action, out, key) {  // HINT: points to the opening's listening thing, never a hint itself
    const { done } = outcome(e, out);
    const id = g.opening?.hints, o = id && g.world.objects[id];
    const where = !o ? "@hintNone" : o.at === "player" ? "@hintCarried" : o.at === g.player.at ? "@hintHere" : "@hintAway";
    done(clean({ say: where, name: o ? id : undefined, verb: o && where !== "@hintAway" ? opening.verbOf(o) : undefined, style: "sys", at: worldTime(g) }));   // name: the narrator names it; grey: the system speaking
  },
};
EFFECTS.unfilter = EFFECTS.filter;
EFFECTS.disconnect = EFFECTS.connect;

// ---- Things that come from someone -----------------------------------------------------------------------------
// What ORDER, BUY, ASK or TAKE asks for (decision 40): a thing with `from` whose source is here (in your room, or with you). ORDER and BUY name it
// (and may name the source: "order tea from Dot", "pídele un té a Dot"), or name nothing where only one thing comes from a source here;
// ASK names the source (or the parser takes the one you're talking to) and the thing, as a topic about it (its key is the thing's id, or
// it is `about` it) or after "for" ("ask Dot for the tea"). ASK ABOUT a thing the source has a topic for is that topic, not this
// (decision 51), but for a free thing of a person (`gives`, below); ASK FOR it (the parser's `askFor`) is. TAKE (also "take X from Y") is for
// what comes from a thing, a cask: never a person's (decision 51). Null when nothing asked for comes from here.
function wanted(g, action) {
  const objects = g.world.objects, here = (id) => !!objects[id] && [g.player.at, "player"].includes(placeOf(g, id));
  const comes = (id) => typeof objects[id]?.from === "string" && here(objects[id].from);
  if (action.verb === "take") {                                    // from a thing; the thing itself, once it is out of play (else the standard TAKE)
    const id = action.obj;
    return id && sourceThing(g, id) && objects[id].at == null && comes(id) && (!action.obj2 || action.obj2 === objects[id].from) ? id : null;
  }
  if (action.verb === "ask") {
    const src = action.obj, topic = action.topic && objects[src]?.topics?.[action.topic];
    const asked = [action.obj2, action.topic, topic && typeof topic === "object" ? topic.about : null].find(x => objects[x]?.from === src);
    // ASK ABOUT it says the source's topic for it, when there is one; ASK FOR it brings it (decision 51: the parser marks `askFor`)
    if (topic && action.topic !== "default" && !action.askFor) return null;
    return asked && comes(asked) ? asked : null;
  }
  if (action.obj && objects[action.obj]?.from) return comes(action.obj) && (!action.obj2 || action.obj2 === objects[action.obj].from) ? action.obj : null;
  if (!action.obj && action.text) return null;                     // something the game has never heard of ("order sword"): nothing comes
  const all = Object.keys(objects).filter(id => comes(id) && (!action.obj || objects[id].from === action.obj));   // nothing named, or only the source
  return all.length === 1 ? all[0] : null;
}

// The free thing of a person that asking them ABOUT it hands over, with the topic's line (decision 51, as changed on 12 December 2026): the
// thing whose topic this is (its key, or its `about`), when its source is the person asked and is here, it costs nothing (`requires`) and it
// can come now (bringRefusal: the same guards as ORDER). Null otherwise: then the topic's line stands alone, as for a thing that costs.
function gives(g, action) {
  const objects = g.world.objects, src = action.obj, topic = action.topic && objects[src]?.topics?.[action.topic];
  if (action.verb !== "ask" || action.askFor || !topic || typeof topic !== "object" || action.topic === "default" || !person(objects[src])) return null;
  const id = [action.topic, topic.about].find(x => objects[x]?.from === src);
  if (!id || objects[id].requires != null || !wanted(g, { verb: "order", obj: id, obj2: src }) || bringRefusal(g, id, action)) return null;
  return id;
}

// Why a thing that comes from its source cannot come now: { say, things?, generic } (the line that says so), or null when it can. The one
// reading of "can it come": `bring` tells it, and so does a person's topic that hands a free thing over (`gives`).
function bringRefusal(g, id, action) {
  const o = g.world.objects[id];
  const no = (say, things, generic = true) => ({ say, ...(things ? { things } : {}), generic });
  // how many have come: `n` in all (its lines go by it); a `daily` thing's `times` count afresh each day (decision 50), by `today`
  const rec = g.served?.[id], served = rec?.n ?? 0, day = parts(worldTime(g), g.time?.weekday).day;
  const count = o.daily === true ? (rec?.day === day ? rec.today ?? 0 : 0) : served, times = o.times ?? 1;
  // the last one isn't gone yet: said first, whatever else holds (decision 48: a second coffee with one on the table says so), in the
  // thing's own `already` line when it has one (decision 55), else the stock one
  if (o.at != null) return o.already != null ? no(o.already) : no(placeOf(g, id) === "player" ? "@haveOne" : "@stillHere", [id]);
  // a puzzle's gift is not had from its holder before that puzzle (the stock line; generic, so "Order X" is not offered either)
  if (ahead(g, id)) return no("@notYet");
  // `times` does not stop it while a puzzle not yet solved still needs the thing, and it is out of play (it is, here: `at` null)
  if ((count >= times && !stillNeeded(g, id)) || (Array.isArray(o.if) && !holds(g, o.if, action))) return no(o.again ?? "@noMore", o.again ? null : [id]);
  // what it costs (decision 41): only while you hold that thing (anywhere on you); `spends` takes it; without it, its `lacking` line
  const needs = typeof o.requires === "string" && g.world.objects[o.requires] ? o.requires : null;
  if (needs && priceHeld(g, needs) === null) return no(o.lacking ?? "@lacking", o.lacking ? null : [needs], false);
  return null;
}

// ---- USE ----------------------------------------------------------------------------------------------------------
// The verbs USE alone never stands for: taking, dropping, putting and giving (refusals, mostly, and a pair's), locks, words said,
// moving, looking and the game's own (decision 9 of docs/engine-audit/PLAN.md, and the like).
const NOT_USE = new Set(["use", "take", "drop", "put", "give", "show", "throw", "attack", "lock", "unlock", "talk", "ask", "say", "shout",
  "sing", "think", "go", "examine", "look", "read", "search", "wait", "help", "hint", "inventory", "time", "status", "answer", "exit"]);
// What USE alone on a thing means when the world answers it by a verb of its own (G11): the verbs of the world's rules that name the
// thing as their object (not NOT_USE), tried on it alone; when they all come to one answer now (one rule, or rules that do the same),
// that action, with the first of those verbs. Null when none does, or two different ones do (then the game lists them: useHow).
function ownUse(g, action) {
  const id = action.obj, rules = activeRules(g).filter(isAction), verbs = [];
  if (!g.world.objects[id]) return null;
  for (const r of rules)
    if ([].concat(r.match?.obj ?? []).includes(id)) for (const v of [].concat(r.match?.verb ?? [])) if (!NOT_USE.has(v) && !verbs.includes(v)) verbs.push(v);
  const found = new Map();
  for (const verb of verbs) {
    const a = { verb, obj: id }, r = rules.find(x => fits(g, x, a) || answersAgain(g, x, a));
    if (r) { const k = JSON.stringify([r.do, r.then, spent(g, r) ? r.again : null]); if (!found.has(k)) found.set(k, a); }
  }
  return found.size === 1 ? [...found.values()][0] : null;
}
// "use A with B" that no rule answers: a rule of the world written for "use B with A" (its match names the second thing), as that (G12).
function reversed(g, action) {
  if (!action.obj || !action.obj2) return null;
  const back = { ...action, obj: action.obj2, obj2: action.obj };
  return activeRules(g).some(r => isAction(r) && r.match && "obj2" in r.match && (fits(g, r, back) || answersAgain(g, r, back))) ? back : null;
}

// Losing health always says so: the cause's own words, if any, as story text, then the echo of how hurt you are now
// (red: INTERFACE.md §6c); at 0, the end of your strength, then the echo at level 0 (and step() ends the story).
function hurtLine(g, says, done) {
  const h = g.player.health, cause = typeof says === "string" ? says : null;
  if (h <= 0) {                                                       // the end: one of several, at random, then the echo at level 0
    done(clean({ say: "@hurt.dead", arg: cause, at: worldTime(g), pick: roll(g) }));
    return echo(done, g, "hurt", 0);
  }
  if (cause) done({ say: cause, at: worldTime(g) });
  echo(done, g, "hurt", h);
}

// The echo of a change to your health (INTERFACE.md §6c): one short line from the language pack for where you
// landed, in the colour of its kind, with the level it describes (the narrator draws the bars from it). kind: "hurt" |
// "healed"; level: the new step. A hurt says the state phrase; the narrator swaps in the pack's own hurt phrase for
// that step, if it has one (echo.hurt).
function echo(done, g, kind, level) {
  done({ echo: kind === "hurt" ? "@health." + level : `@echo.${kind}.${level}`, kind, level, at: worldTime(g) });
}

// What part of the opening an effect would change, if any (for effects from a world: they may not): its hints thing, its
// rules (the start room itself is an ordinary room, the world's to change). Which id each kind of effect touches:
// the first of these a (not added or removed) effect has, in this order.
const TOUCHES = {
  move: (g, e, action) => [fill(g, e.move, action), fill(g, e.to, action)],
  set: (g, e, action) => { const id = e.set.split(".")[0]; return [id === "$obj" ? action.obj : id === "$obj2" ? action.obj2 : id]; },
  unlock: (g, e, action) => [fill(g, e.unlock, action)]
};
function fixedTarget(g, e, action) {
  const ids = [];
  if (adding(e)) {
    if (e.add === "rule" && e.before) ids.push(g.rules.find(r => r.id === e.before)?.fixed ? "rule " + e.before : null);
    if (e.add === "object") ids.push(e.at);
  } else if (removing(e)) {
    if (e.remove === "rule") ids.push(g.rules.find(r => r.id === e.id)?.fixed ? "rule " + e.id : null);
    else ids.push(e.id);
  } else {
    const kind = Object.keys(TOUCHES).find(k => k in e);
    if (kind) ids.push(...TOUCHES[kind](g, e, action));
  }
  return ids.find(id => typeof id === "string" && (id.startsWith("rule ") || isFixed(g, id))) || null;
}

// What an id already names, if anything: "room", "object" or "puzzle". Ids are unique across all three (a rule reads
// `last_lamp.visited` or `$here.waitFor` by id, so one id for two things would make it read the wrong one).
const idKind = (g, id) => (g.world.rooms[id] ? "room" : g.world.objects[id] ? "object" : g.puzzles?.[id] ? "puzzle" : null);
// The reason an id can't be used for a new room, object or puzzle, or null when it is free.
const idTaken = (g, kind, id) => {
  const has = idKind(g, id), name = has === "room" ? g.world.rooms[id].name : has === "object" ? g.world.objects[id].name : null;
  return has ? `can't add ${kind} "${id}": that id is already ${has === "object" ? "an" : "a"} ${has}${typeof name === "string" ? ` ("${name}")` : ""}, and ids are unique across rooms, objects and puzzles; rename one of them` : null;
};

// Add a room (its square is the plan's), an object, a rule, a named change, a picture, the world's music, a puzzle, a condition or a word.
function addThing(g, e, refuse, done) {
  if (e.add === "room") {
    const { add, id, ...props } = e;
    const clash = idTaken(g, "room", id);
    if (clash) return refuse(clash);
    if (props.picture && typeof props.picture.draw === "string") {   // the short notation (js/picture.js)
      const read = readPicture(props.picture);
      if (typeof read === "string") return refuse(`picture of ${id}: ${read}`);
      props.picture = read;
    }
    g.world.rooms[id] = { exits: {}, ...props };
    if (props.ambience) {                            // a room's small life: lines now and then while you're there
      const a = props.ambience;
      if (!Array.isArray(a.lines) || !a.lines.length) return refuse(`ambience of ${id} needs lines`);
      g.rules.push({ id: "ambience_" + id, ambient: id, when: "every", every: { seconds: a.every || [35, 80] }, chance: a.chance ?? 0.7,
                     if: [{ "player.at": id }, ...(a.if || [])], do: [{ say: a.lines }] });
    }
  } else if (e.add === "object") {
    const clash = idTaken(g, "object", e.id);
    if (clash) return refuse(clash);
    const { add, id, ...props } = e;
    const moves = shapeProblems(props);                            // a thing that moves: its facts the right shape (js/movers.js)
    if (moves.length) return refuse(`object ${id}: ${moves.join("; ")}`);
    g.world.objects[id] = props;
  } else if (e.add === "rule") {                   // at the end, or before another rule: { …, before: "knock" }
    if (g.rules.some(r => r.id === e.rule.id)) return refuse("rule already exists: " + e.rule.id);
    if (e.rule.when === "at" && scheduleOf(e.rule.at).error) return refuse(`${e.rule.id}: ${scheduleOf(e.rule.at).error}`);
    const at = e.before ? g.rules.findIndex(r => r.id === e.before) : g.rules.length;
    if (at < 0) return refuse("no such rule: " + e.before);
    g.rules.splice(at, 0, structuredClone(e.rule));
  } else if (e.add === "change") {                 // a named change: { add: "change", id: "driftwood", effects: [...] }
    if (!e.id || !Array.isArray(e.effects)) return refuse("a change needs an id and effects");
    if (g.changes[e.id]) return refuse("change already exists: " + e.id);
    g.changes[e.id] = structuredClone(e.effects);
  } else if (e.add === "picture") {                // a picture that isn't a room's (an ending's): { id, picture: { version, draw, … }, alt }
    const { id, picture, alt } = e;
    if (typeof id !== "string" || !id) return refuse("a picture needs an id");
    if (g.pictures[id]) return refuse("picture already exists: " + id);
    if (!picture || typeof picture !== "object" || !(typeof picture.draw === "string" || Array.isArray(picture.draw)))
      return refuse(`picture ${id} needs a picture: { version, draw }`);
    const read = typeof picture.draw === "string" ? readPicture(picture) : structuredClone({ version: 1, ...picture });
    if (typeof read === "string") return refuse(`picture ${id}: ${read}`);
    g.pictures[id] = { ...(alt !== undefined ? { alt } : {}), picture: read };
  } else if (e.add === "music") {                  // the world's music (BRIEF.md §7b): kept as written, never refused (js/melody.js reads it
    const { add, ...music } = e;                   // forgivingly when it plays); a second one replaces the first
    g.music = structuredClone(music);              // (made with the first: a game saved before music loads unchanged, with none)
  } else if (e.add === "puzzle") {                 // a puzzle described as data (BRIEF.md §4; checked by js/check.js)
    const { add, id, ...props } = e;
    if (!id || !Array.isArray(props.solve) || !props.solve.length) return refuse("a puzzle needs an id and the steps that solve it");
    const clash = idTaken(g, "puzzle", id);
    if (clash) return refuse(clash);
    g.puzzles[id] = structuredClone(props);
  } else if (e.add === "condition") {              // a condition the player can be in (js/conditions.js): { id, starts, ends, status, … }
    const { add, id, ...props } = e;
    if (typeof id !== "string" || !id) return refuse("a condition needs an id");
    if (g.conditions?.[id]) return refuse("condition already exists: " + id);
    const why = declarationProblems(props);
    if (why.length) return refuse(`condition ${id}: ${why.join("; ")}`);
    (g.conditions ??= {})[id] = structuredClone(props);   // (made with the first: a game saved before conditions loads unchanged)
  } else if (e.add === "word") {                   // a verb only this world needs: { verb: "row", words: [...] }; or a reply, and more words, for one
    // of the pack's (`order`: words optional). `reply`: what the verb says when no rule answers it (std_reply_word), a line or a list.
    const own = Object.hasOwn(ACTIONS, e.verb);
    if (!e.verb || (e.words !== undefined || !own) && (!Array.isArray(e.words) || !e.words.length)) return refuse("a word needs a verb and words (a verb of the game's own may have only a reply)");
    if (e.reply !== undefined && !isLine(e.reply)) return refuse("a word's reply is a line, or a list of lines");
    g.vocab[e.verb] = { words: e.words ?? [], object: e.object || "optional", ...(e.absent ? { absent: true } : {}), ...(e.speech ? { speech: true } : {}),
                        ...(e.reply !== undefined ? { reply: structuredClone(e.reply) } : {}) };
  } else return refuse("can't add: " + e.add);
  done({ ...e });
}

// Remove an object or a rule.
function removeThing(g, e, refuse, done) {
  if (e.remove === "object") {
    if (!g.world.objects[e.id]) return refuse("no such object: " + e.id);
    delete g.world.objects[e.id];
    g.player.carrying = g.player.carrying.filter(x => x !== e.id);
  } else if (e.remove === "rule") {
    if (!g.rules.some(r => r.id === e.id)) return refuse("no such rule: " + e.id);
    g.rules = g.rules.filter(r => r.id !== e.id);
    delete g.timers[e.id];
    delete g.fired?.[e.id];                                      // a rule added later under the same id starts afresh
  } else return refuse("can't remove: " + e.remove);
  done({ ...e });
}

// One of several phrasings, never the same one twice in a row.
function pickVariant(g, list, key) {
  if (list.length === 1) return list[0];
  const last = g.recent[key];
  let i;
  if (last === undefined) i = rollBetween(g, 0, list.length - 1);
  else { i = rollBetween(g, 0, list.length - 2); if (i >= last) i++; }   // any but the last one
  g.recent[key] = i;
  return list[i];
}

// The sleep at run time and a condition's hold on you (js/sleeping.js), handed the engine's own functions it needs.
const sleeping = makeSleeping({ apply, roll, rollBetween, activeRules, fits, exitNow, solved, met, endCondition, saysOf });
