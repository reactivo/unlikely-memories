// What a player could do with a thing a puzzle needs that loses it, and the check that plays on from there (Diego, 15 November 2026, for the start
// room: "nothing it needs can be lost or wasted there"; 9 December 2026, for the whole world: what a puzzle still needs is never lost for good).
// One mechanism, two callers: `trials` lists what the engine accepts (the world's own rules that match the thing, then eaten, drunk, thrown, given to
// each person there, put in each other thing there); the start room's check (js/checks/start.js, `wasted`) plays on only to see the way out still
// opens; `lostForGood` (js/check.js, for each good ending) plays on to see the ending can still be reached. Pure: steps the engine on states.

import { step, solved } from "../engine.js?v=0.133.0";
import { placeOf, person } from "../place.js?v=0.133.0";
import { commandFor } from "../view.js?v=0.133.0";
import { Run } from "../walkthrough.js?v=0.133.0";

// The actions a rule's `match` words, naming the thing `t` (each verb; obj and obj2 as `t` where they name it, else each one they name;
// the other keys as their first value): what a player could type that the rule answers.
function matchActions(m, t) {
  const pick = (v) => v === undefined ? [undefined] : Array.isArray(v) ? (v.includes(t) ? [t] : v) : [v];
  const one = (v) => (Array.isArray(v) ? v[0] : v);
  const base = {};
  for (const k of ["dir", "topic", "text", "value"]) if (m[k] !== undefined) base[k] = one(m[k]);
  const found = [];
  for (const verb of [m.verb ?? "use"].flat()) for (const obj of pick(m.obj)) for (const obj2 of pick(m.obj2))
    found.push({ verb, ...(obj !== undefined && { obj }), ...(obj2 !== undefined && { obj2 }), ...base });
  return found;
}

// Taken first when it is not in hand and can be (null: it can't).
const inHand = (state, t, at) => {
  if (placeOf(state, t) === "player") return state;
  const r = step(state, { verb: "take", obj: t, at: at - 500 });
  return !r.refused.length && placeOf(r.next, t) === "player" ? r.next : null;
};

// What the engine accepts with the thing `t`, in the room `roomId`, from `state` (the time the acts are played at: `at`): each { action, next, rule?, holding? }.
//   (`by`: the rule that answered it, its id.)
//   kind "rules": every rule of the world whose `match` names it (portable or not: a lever broken, a rope cut), as its match words it, with the thing
//                 where it lies and, if it can be taken, in hand too (`holding`); `seen` keeps one play of a rule and an action for all the things.
//   kind "acts":  with the thing taken first, eat, drink, throw, give to each person and put in each other thing there, where it leaves the hands.
export function* trials(state, t, roomId, { kind, at = 1000, seen = new Set() }) {
  const objects = state.world.objects;
  if (kind === "rules") {
    const starts = [state], held = objects[t].portable && placeOf(state, t) !== "player" ? inHand(state, t, at) : null;
    if (held) starts.push(held);
    for (const rule of state.rules || []) {
      const m = rule.match;
      if (!m || rule.fixed || ![m.obj, m.obj2].some(v => [v].flat().includes(t))) continue;
      for (const a of matchActions(m, t)) for (const s of starts) {
        const key = rule.id + "|" + JSON.stringify(a) + "|" + (s === state ? 0 : 1);
        if (seen.has(key)) continue;
        seen.add(key);
        const r = step(s, { ...a, at });
        if (!r.refused.length) yield { action: a, next: r.next, rule: rule.id, holding: s !== state, by: r.answer?.rule, applied: r.applied };
      }
    }
    return;
  }
  if (!objects[t].portable) return;
  const s = inHand(state, t, at);
  if (!s) return;
  const others = Object.keys(objects).filter(id => id !== t && placeOf(state, id) === roomId);
  const tries = [{ verb: "eat", obj: t }, { verb: "drink", obj: t }, { verb: "throw", obj: t },
    ...others.filter(o => person(objects[o])).map(o => ({ verb: "give", obj: t, obj2: o })),
    ...others.filter(o => !person(objects[o])).map(o => ({ verb: "put", obj: t, obj2: o }))];
  for (const a of tries) {
    const r = step(s, { ...a, at });
    if (!r.refused.length && placeOf(r.next, t) !== "player") yield { action: a, next: r.next, by: r.answer?.rule, applied: r.applied };
  }
}

// ---- The whole playthrough --------------------------------------------------------------------------------------------------------------------
// For one ending, played as the checker plays it (a Run with this probe): at each puzzle on its way, each thing it needs or names that can be carried
// is fetched as the walk fetches it (Run.get), then every trial above is made where the puzzle is played; one the engine accepts that leaves the thing out of the
// hands (and that no puzzle's own step is, and from which the thing is not at once taken back) is played on from there, as a player would: the ending's
// puzzle solved again by the same walk. (A trial that is the puzzle's own move is no loss: a step of a puzzle, an act a rule answers that answers one,
// one that leaves the puzzle solved or ends the story.) If that ending can't be reached now, the thing was lost for good: `play.lost-for-good`.
// Cheap by design: not every room, not every moment, only what a puzzle on the way needs, where it is played.
export function lostProbe(state, puzzles, pack, ending, out, { prefer = {}, played }) {
  const stepKeys = new Set(), own = new Set();                         // what a puzzle's own step is (give coin to the clerk): never a loss
  for (const q of Object.values(puzzles)) for (const s of q.solve || [])
    if (s && typeof s === "object") stepKeys.add([s.verb, s.obj, s.obj2].join("|"));
  // What the steps played did (the rule that answered, and what it changed, but the words and the time): a puzzle's own moves, however else they are typed
  // (a rule for "buy shilling" that does what "give shilling to the fog" does is that step).
  const sig = (applied) => JSON.stringify(applied.filter(e => !e.aside && !("say" in e) && !("echo" in e) && !("draw" in e) && Object.keys(e).length), (k, v) => (k === "at" ? undefined : v));
  for (const x of played.steps) if (x.kind === "solve") { const r = step(x.state, { ...x.action, at: x.state.clock + 1e6 }); own.add(r.answer?.rule); own.add(sig(r.applied)); }
  const said = new Set(), objects = state.world.objects;
  return (run, id, p) => {
    const things = new Set((p.needs || []).filter(n => objects[n]));
    for (const s of p.solve || []) for (const x of [s?.obj, s?.obj2]) if (objects[x]) things.add(x);
    for (const t of things) {
      if (!objects[t].portable || state.opening?.hints === t) continue;
      const sub = run.fork();
      sub.get(t, id);
      if (!sub.problem && p.where && sub.state.player.at !== p.where) sub.go(p.where);
      if (sub.problem || !sub.state.player.carrying.includes(t)) continue;
      const room = sub.state.player.at, at = sub.clock + 1000, seen = new Set(), tried = new Set();
      for (const kind of ["rules", "acts"]) for (const x of trials(sub.state, t, room, { kind, at, seen })) {
        const a = x.action;
        const key = [a.verb, a.obj, a.obj2].join("|");
        if (stepKeys.has(key) || tried.has(key) || (x.by && own.has(x.by)) || own.has(sig(x.applied)) || solved(x.next, p) || x.next.ended || placeOf(x.next, t) === "player") continue;
        tried.add(key);
        const back = step(x.next, { verb: "take", obj: t, at: at + 500 });        // lying where it can be taken again: not lost
        if (!back.refused.length && placeOf(back.next, t) === "player") continue;
        const cont = new Run(x.next, puzzles, { prefer, clock: at + 1000 });
        cont.solved = new Set(sub.finished); cont.finished = new Set(sub.finished);
        cont.solve(ending);
        if (!cont.problem && cont.state.ended && cont.state.ending === played.state.ending) continue;
        const command = commandFor(sub.state, pack, a) ?? JSON.stringify(a), once = [command, t, id].join("|");
        if (said.has(once)) continue;
        said.add(once);
        const why = cont.problem ? `: ${cont.problem}` : cont.state.ended ? ` (the story ends on "${cont.state.ending}")` : " (the story doesn't end)";
        out.add("play.lost-for-good", `ending "${ending}": "${command}" at puzzle "${id}", which needs "${t}", loses it for good: afterwards the ending can no longer be reached${why}. What a puzzle needs is never lost for good: give "${t}" a source that gives it again (\`from\`), or do not let it be eaten, drunk, thrown or given away before "${id}" is solved`);
      }
    }
  };
}
