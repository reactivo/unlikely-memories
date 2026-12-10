// The parts (MUSIC.md, "Even loudness"): each a thing that makes sound on its own and has a level (ui/sound/loudness.js), with its key
// (made from its numbers), its group (its target: content/music.js, `loudness`) and how to play it alone for the measuring
// (ui/sound/measure.js), with the same code the player plays it with live, through the same low-pass. Plain functions of the spec:
// no globals, no knowledge of the game. The player only needs the keys. Every part is the game's: a world carries no levels.
//
//   instrumentPart(S, name, octave, under)   one of the nine instruments (js/melody.js) at an octave, as the melody plays it, or
//                                            (under) as the accompaniment plays it, a shade duller (UNDER.duller): its notes 1, 3 and
//                                            5 in the spec's key (`sounds.key`), one a slice
//   tonePart(S, name)                        a background, for whole cycles of its slowest sway (toneSeconds), in 4 s slices
//   soundParts(S, root)                      every sound's instrument at the octave the table plays it (`sounds.moments`, each
//                                            material), in a key: `root` (0 to 11, C to B; the spec's by default) in the spec's scale;
//                                            soundId(p) finds a planned note's. Measured in each of the twelve roots (a low sound moves
//                                            on a phone by up to 4 dB a few semitones up): the melody's key, whatever its scale
//   fixedParts(S)                            every part: each instrument as the melody plays it (at its octave and an octave lower: at
//                                            night, unwell and at a death) and as the accompaniment plays it under each melody, the
//                                            backgrounds, the sounds in the twelve roots (a door or eating, in no key, once)
// A part: { key, group: "notes" | "tones" | "sounds", label, seconds, slices, play(ctx, dest), chance (randomness in its sound:
// measured several times over) }.

import { INSTRUMENTS, UNDER, BACKGROUNDS, freqOf } from "../../js/melody.js?v=0.133.0";
import { makeKit, note, filt, NOISES } from "./synth.js?v=0.133.0";
import { makeTone } from "./tones.js?v=0.133.0";
import { planOf, playNote, EFFECT_KINDS } from "./sounds.js?v=0.133.0";
import { keyOf, stable } from "./loudness.js?v=0.133.0";

const lowpass = (ctx, S, f = S.lowpass.frequency) => filt(ctx, "lowpass", f, S.lowpass.q);
const lead = 0.02;                                 // each slice's sound starts this far in
// A part with chance in its sound (noise, a door's or a crunch's random layers) is played this many times, one a slice, `each` apart
// at least, and their loudness averaged.
const CHANCE = 8, EACH = 0.6;
// A door or eating (`foley`: a whole sound whose layers, waits and grains are all picked each play): twice as many.
const WHOLE = ["foley"];

// An instrument's sound, as the melody plays it or (under) as the accompaniment does: a shade duller.
export const soundOf = (name, under = false) => {
  const { kind, ratio, bright, attack, release } = INSTRUMENTS[name];
  return { kind, ratio, bright: under ? Math.max(0, bright - UNDER.duller) : bright, attack, release };
};

export function instrumentPart(S, name, octave, under = false) {
  const inst = soundOf(name, under), held = !S.kinds[inst.kind]?.decay;
  const len = held ? Math.max(1.5, inst.attack + 1) : 0.8, each = held ? len + Math.min(inst.release, 2) + 0.3 : 1;
  const freqs = [1, 3, 5].map(st => freqOf(S.sounds.key.scale, S.sounds.key.root, st, octave));
  const numbers = { inst, freqs, spec: { note: S.note, kind: S.kinds[inst.kind], lowpass: S.lowpass, waves: S.waves } };
  return { key: keyOf("instrument", numbers), group: "notes", label: `${name}${under ? " (under)" : ""} (${inst.kind}, octave ${octave})`,
    seconds: each * freqs.length, slices: freqs.length, chance: held,
    play(ctx, dest) {
      const kit = makeKit(ctx, S), lp = lowpass(ctx, S); lp.connect(dest);
      freqs.forEach((f, k) => note(kit, lp, inst, f, k * each + lead, len, 1));
    } };
}

// A background is rendered for whole cycles of its slowest sway or sweep (where its level and colour come back round), at least 8 s,
// in slices of about 4 s.
export function toneSeconds(T) {
  const rates = [];
  (function walk(o) { for (const [k, v] of Object.entries(o || {})) if ((k === "sway" || k === "sweep") && Array.isArray(v)) rates.push(v[0]); else if (v && typeof v === "object" && !Array.isArray(v)) walk(v); })(T);
  const cycle = rates.length ? 1 / Math.min(...rates) : 8;
  return Math.ceil(8 / cycle - 1e-9) * cycle;
}
export function tonePart(S, name) {
  const seconds = toneSeconds(S.tones[name]);
  return { key: keyOf("tone", { name, tone: S.tones[name], lowpass: S.lowpass, noise: S.noiseSeconds }), group: "tones", label: name,
    seconds, slices: Math.max(2, Math.round(seconds / 4)), chance: true,
    play(ctx, dest) {
      const kit = makeKit(ctx, S), lp = lowpass(ctx, S); lp.connect(dest);
      makeTone(kit, name, lp).tick(0, seconds);
    } };
}

// A planned sound note's part: its instrument at its octave.
export const soundId = (p) => stable({ inst: p.inst, octave: p.octave });
const soundCache = new WeakMap(), KEYS = ["C", "C#", "D", "Eb", "E", "F", "F#", "G", "Ab", "A", "Bb", "B"];
export function soundParts(S, root = S.sounds.key.root) {
  const cache = soundCache.get(S) ?? soundCache.set(S, new Map()).get(S);
  if (cache.has(root)) return cache.get(root);
  const O = S.sounds, byId = new Map(), key = { root, scale: O.key.scale };
  const materials = [...Object.keys(O.materials), undefined];
  for (const kind of Object.keys(O.moments)) for (const material of materials) for (const p of planOf([{ kind, material }], key, S)) {
    const id = soundId(p);
    if (byId.has(id)) continue;
    const chance = NOISES.includes(p.inst.kind) || EFFECT_KINDS.includes(p.inst.kind) || !!S.kinds[p.inst.kind]?.breath;
    const n = chance ? CHANCE * (WHOLE.includes(p.inst.kind) ? 2 : 1) : 1, each = chance ? Math.max(EACH, p.dur + 0.35) : Math.max(1, p.dur + 0.5), one = { ...p, share: 1 };
    byId.set(id, { key: keyOf("sound", { id, dur: p.dur, toF: p.toF, f: p.f, spec: { note: S.note, noises: S.noises, kinds: O.kinds, lowpass: O.lowpass, kind: S.kinds[p.inst.kind] } }),
      group: "sounds", label: `${describe(O, p.inst)} (${p.inst.kind}${p.f === undefined ? "" : `, octave ${p.octave}, in ${KEYS[root]}`})`, seconds: each * n, slices: n, note: one, dur: p.dur, id, chance,
      play(ctx, dest) {
        const kit = makeKit(ctx, S), lp = lowpass(ctx, S, O.lowpass); lp.connect(dest);
        for (let k = 0; k < n; k++) playNote(kit, lp, one, k * each + lead);
      } });
  }
  cache.set(root, byId);
  return byId;
}
// Which of the table's instruments it is: a material, a voice, or a voice's shape for a material.
function describe(O, inst) {
  for (const [m, v] of Object.entries(O.materials)) if (v === inst) return m;
  for (const [n, v] of Object.entries(O.voices)) {
    if (v === inst) return n;
    for (const [m, as] of Object.entries(v.as || {})) if (stable(inst) === stable({ ...v, ...as })) return n + ", " + m;
  }
  return "?";
}

// The octaves a melody plays in: its instrument's, and an octave lower (S.reactions: night, worse than unwell, a death).
export const octavesOf = (S, name) => [...new Set([0, S.reactions.night.octave, S.reactions.unwell.worse.octave, S.reactions.ending.death.octave])]
  .map(k => INSTRUMENTS[name].octave + k);
// The accompaniment under a melody on `name`: its instrument and octave (js/melody.js, accompanimentOf).
export const underOf = (name) => ({ name: INSTRUMENTS[name].holds ? UNDER.held : name, octave: Math.max(UNDER.lowest, INSTRUMENTS[name].octave - 1) });

const fixedCache = new WeakMap();
export function fixedParts(S) {
  if (fixedCache.has(S)) return fixedCache.get(S);
  const out = new Map(), add = (p) => { if (!out.has(p.key)) out.set(p.key, p); };
  for (const name of Object.keys(INSTRUMENTS)) {
    for (const octave of octavesOf(S, name)) add(instrumentPart(S, name, octave));
    const u = underOf(name); add(instrumentPart(S, u.name, u.octave, true));
  }
  for (const t of BACKGROUNDS) add(tonePart(S, t));
  for (let root = 0; root < 12; root++) for (const p of soundParts(S, root).values()) add(p);
  const list = [...out.values()];
  fixedCache.set(S, list);
  return list;
}
