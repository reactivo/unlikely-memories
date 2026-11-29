// The melody, the new music's whole knowledge without a sound (design points 64 to 67): the vocabulary a world writes in, the
// forgiving reader of a melody and of a room's part, the chords under a melody, the accompaniment made of them and the order a
// world's melody is played in. Pure: no page, no Web Audio, no module state, nothing random but what comes from the world's id.
// The player (ui/sound/) plays what this reads; the checker lists its notes; the debug panel shows it.
//
// Nothing here is ever refused: what can't be read is skipped or given a default, a number out of range is brought into range, and
// each of these is a note ({ text, warn? }), which the checker lists.
//
//   The vocabulary: SCALES (semitones from the root), INSTRUMENTS (kind, ratio, bright, attack, release, octave, holds), COUNTS
//     (the beats of a bar), SHAPES, BACKGROUNDS (a room's), MANNERS (the accompaniment's four) and MANNER_ORDER (the order they
//     change in; null is silence), LIMITS, DEFAULTS, UNDER (how the accompaniment sits under the tune), FIELDS (what a world writes)
//   readMelody(raw) → { melody, notes }   raw: the world's `music`; melody null when nothing sounds or when it is written the old way
//        melody: { scale, instrument, tempo, count, bar, phrases: [{ words, events, beats, offset }], events, beats }
//        an event: { steps: [step], beats } or { rest: true, beats }; offset: the beat of the whole melody a phrase starts on
//   readRoom(raw) → { room: { shape, background }, notes }   raw: a room's `music`, or nothing
//   musicOf(state) → { melody, rooms: { room id: { shape, background } }, notes } | null   the music a game holds (null: no `add music`)
//   readNotes(text) → { events, notes }   "step:beats" apart by spaces; "-:beats" a rest
//   chordsOf(melody) → [{ chord: [a, b, c], beats }]   one for each bar
//   accompanimentOf(melody, manner) → { instrument, octave, db, events } | null   as long as the whole melody; null for no manner
//   mannerOf(turn) → a manner or null   the manner of the turn-th time round
//   orderOf(melody, worldId) → [{ kind: "alone" | "pair" | "whole", which: [phrase numbers], offset, beats }]
//   eventsOf(melody, visit) → the events a visit plays
//   keyOf(worldId) → 0 to 11, the root's semitone above C;  freqOf(scale, key, step, octave) → Hz;  sizeOf(scale) → 5 or 7
//   stepUp(step, k) → a step k steps higher (negative k: lower);  hash(text)

// ---- The vocabulary ------------------------------------------------------------------------------------------------
// The six scales, as semitones above the root; the three of five notes bring the home note round again at step 6.
export const SCALES = {
  major: [0, 2, 4, 5, 7, 9, 11], "pentatonic-major": [0, 2, 4, 7, 9], dorian: [0, 2, 3, 5, 7, 9, 10],
  "pentatonic-minor": [0, 3, 5, 7, 10], "phrygian-dominant": [0, 1, 4, 5, 7, 8, 10], in: [0, 1, 5, 7, 8],
};
// The nine instruments, as kept by ear: how each sounds, in which octave it plays (4 is the octave from middle C), and whether it
// holds its notes (a held note under a plucked tune would sound out of place: the accompaniment is then the harp's).
export const INSTRUMENTS = {
  steel_guitar: { kind: "plucked", ratio: 2, bright: 0.6, attack: 0, release: 1.2, octave: 3, holds: false },
  lute: { kind: "plucked", ratio: 3, bright: 0.45, attack: 0, release: 0.7, octave: 3, holds: false },
  flute: { kind: "blown", ratio: 1, bright: 0.1, attack: 0.1, release: 0.5, octave: 4, holds: true },
  harp: { kind: "plucked", ratio: 1, bright: 0.2, attack: 0, release: 1.2, octave: 3, holds: false },
  bell: { kind: "struck", ratio: 3.5, bright: 0.5, attack: 0, release: 3, octave: 3, holds: false },
  soft_string: { kind: "bowed", ratio: 1, bright: 0.3, attack: 0.3, release: 1.5, octave: 3, holds: true },
  fiddle: { kind: "bowed", ratio: 2, bright: 0.8, attack: 0.25, release: 0.6, octave: 3, holds: true },
  piano: { kind: "struck", ratio: 1, bright: 0.4, attack: 0, release: 1.5, octave: 3, holds: false },
  glass: { kind: "struck", ratio: 7, bright: 0.3, attack: 0, release: 1, octave: 4, holds: false },
};
// The three counts: the beats of a bar; a lilt is a bar of three in two swings of 1.5.
export const COUNTS = { fours: { bar: 4 }, threes: { bar: 3 }, lilt: { bar: 3, swing: 1.5 } };
// A room's shape changes how the music is heard (small_room is the default); its background is a sound that is there the whole game.
export const SHAPES = ["small_room", "large_hall", "cave", "outdoors", "through_wall", "underwater"];
export const BACKGROUNDS = ["rain", "wind", "water", "hum", "crowd", "fire"];
// The four manners of accompaniment, and the order they change in as the melody comes round (null: silence).
export const MANNERS = ["held", "broken", "low", "bass"];
export const MANNER_ORDER = ["broken", "held", null, "bass", "low"];
// How the accompaniment sits under the tune: its octave is the tune's one lower (never below `lowest`), `db` quieter, its
// brightness `duller` less; under an instrument that holds its notes it is `held`'s.
export const UNDER = { db: 7, duller: 0.02, lowest: 2, held: "harp" };
// What a melody may be: phrases 2 to 4, a tempo in beats a minute, a note's beats, a step (1 home, -1 the step below, no 0).
export const LIMITS = { phrases: [2, 4], tempo: [20, 100], beats: [0.125, 64], step: [-14, 15] };
export const DEFAULTS = { scale: "major", instrument: "piano", tempo: 60, count: "fours", shape: "small_room", background: "none" };
// The fields a world writes: its music (`add music`), each of its phrases, and a room's `music` (BRIEF.md §7b; §11's list is written from these).
export const FIELDS = { music: ["scale", "instrument", "tempo", "count", "phrases"], phrase: ["words", "notes"], room: ["shape", "background"] };

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const isObject = (x) => x !== null && typeof x === "object" && !Array.isArray(x);
const EPS = 1e-9;
// A name as the vocabulary spells it: "Large Hall", "large-hall" and "large_hall" are one word (sep joins the parts).
const plain = (x, sep) => String(x ?? "").trim().toLowerCase().replace(/[\s_-]+/g, sep);

// ---- The key and the pitch -----------------------------------------------------------------------------------------
// A text's FNV-1a hash, the one source of every choice that is not the world's own: one round per character, on its whole code point.
export function hash(text) {
  let h = 2166136261;
  for (const c of String(text)) h = Math.imul(h ^ c.codePointAt(0), 16777619) >>> 0;
  return h;
}
// The root, 0 to 11 semitones above C, from the world's id: the same every time.
export const keyOf = (worldId) => hash(worldId) % 12;
export const sizeOf = (scale) => (SCALES[scale] ?? SCALES[DEFAULTS.scale]).length;
// A step k steps higher (1 is home, -1 the step below, no 0; k counts notes of the scale, so a scale's size lowers by an octave).
export function stepUp(step, k) {
  const i = (step > 0 ? step - 1 : step) + k;
  return i >= 0 ? i + 1 : i;
}
// The pitch in Hz of a step (8 home an octave up, -1 the step below) of a scale, in a key, in an octave (4: from middle C).
export function freqOf(scale, key, step, octave) {
  const steps = SCALES[scale] ?? SCALES[DEFAULTS.scale], n = steps.length, i = step > 0 ? step - 1 : step;
  const up = Math.floor(i / n), idx = ((i % n) + n) % n;
  return 440 * 2 ** ((12 * (octave + 1) + key + steps[idx] + 12 * up - 69) / 12);
}

// ---- Notes ---------------------------------------------------------------------------------------------------------
// A phrase's notes, "step:beats" apart by spaces; "-:beats" is a rest. One note at a time: a chord, a slide or an arpeggio is not
// read. → { events, notes }; what can't be read is skipped and a number out of range brought into range, each with a note.
export function readNotes(text) {
  const events = [], notes = [];
  for (const tok of String(text ?? "").trim().split(/\s+/).filter(Boolean)) {
    const pair = tok.split(":");
    const beats = pair.length === 2 ? Number(pair[1]) : NaN;
    if (!Number.isFinite(beats) || beats <= 0) { notes.push({ text: `"${tok}" skipped (not step:beats)`, warn: true }); continue; }
    const bt = clamp(beats, ...LIMITS.beats);
    if (bt !== beats) notes.push({ text: `"${tok}": beats ${beats} brought into range (${bt})` });
    if (pair[0] === "-") { events.push({ rest: true, beats: bt }); continue; }
    const step = Number(pair[0]);
    if (!/^-?\d+$/.test(pair[0]) || step === 0) { notes.push({ text: `"${tok}" skipped (not a step: one note at a time, 1 is home, no 0)`, warn: true }); continue; }
    const s = clamp(step, ...LIMITS.step);
    if (s !== step) notes.push({ text: `"${tok}": step ${step} brought into range (${s})` });
    events.push({ steps: [s], beats: bt });
  }
  return { events, notes };
}
const beatsIn = (events) => events.reduce((sum, e) => sum + e.beats, 0);
const sounds = (events) => events.some(e => !e.rest);

// ---- The reader ----------------------------------------------------------------------------------------------------
// A phrase read: its words and its events, filled with a rest to the next bar. → { phrase, notes } (phrase null when nothing in it sounds).
function readPhrase(raw, bar, number) {
  const where = `phrase ${number}`, notes = [];
  const given = isObject(raw) ? raw : {};
  const read = readNotes(given.notes);
  for (const n of read.notes) notes.push({ ...n, text: `${where}: ${n.text}` });
  if (!sounds(read.events)) { notes.push({ text: `${where}: no note sounds, left out`, warn: true }); return { phrase: null, notes }; }
  if (typeof given.words !== "string" || !given.words.trim()) notes.push({ text: `${where}: no words`, warn: true });
  const events = read.events, over = beatsIn(events) % bar;
  if (over > EPS && bar - over > EPS) {
    events.push({ rest: true, beats: bar - over });
    notes.push({ text: `${where}: filled with a rest of ${+(bar - over).toFixed(3)} beats to the next bar` });
  }
  return { phrase: { words: typeof given.words === "string" ? given.words.trim() : "", events, beats: beatsIn(events) }, notes };
}
// The melody a world writes: { scale, instrument, tempo, count, phrases: [{ words, notes }] }, read forgivingly. Never throws.
// melody is null when no phrase sounds, and when the music is written the old way (no `phrases`: it is not played, with a note).
export function readMelody(raw) {
  const notes = [];
  if (raw === undefined || raw === null || (isObject(raw) && !Object.keys(raw).length)) return { melody: null, notes };
  if (!isObject(raw)) { notes.push({ text: "music is not an object, not played", warn: true }); return { melody: null, notes }; }
  if (!Array.isArray(raw.phrases)) { notes.push({ text: "music written the old way (no phrases) is not played" }); return { melody: null, notes }; }

  const scale = plain(raw.scale, "-");
  if (!SCALES[scale]) notes.push({ text: `scale "${raw.scale ?? ""}" ${raw.scale === undefined ? "missing" : "unknown"}, ${DEFAULTS.scale} used`, warn: true });
  const instrument = plain(raw.instrument, "_");
  if (!INSTRUMENTS[instrument]) notes.push({ text: `instrument "${raw.instrument ?? ""}" ${raw.instrument === undefined ? "missing" : "unknown"}, ${DEFAULTS.instrument} used`, warn: true });
  const count = plain(raw.count, "");
  if (!COUNTS[count]) notes.push({ text: `count "${raw.count ?? ""}" ${raw.count === undefined ? "missing" : "unknown"}, ${DEFAULTS.count} used`, warn: true });
  let tempo = Number(raw.tempo);
  if (!Number.isFinite(tempo)) { if (raw.tempo !== undefined) notes.push({ text: `tempo: "${raw.tempo}" is not a number, ${DEFAULTS.tempo} used`, warn: true }); tempo = DEFAULTS.tempo; }
  else if (clamp(tempo, ...LIMITS.tempo) !== tempo) { notes.push({ text: `tempo: ${tempo} brought into range (${clamp(tempo, ...LIMITS.tempo)})` }); tempo = clamp(tempo, ...LIMITS.tempo); }
  const kept = { scale: SCALES[scale] ? scale : DEFAULTS.scale, instrument: INSTRUMENTS[instrument] ? instrument : DEFAULTS.instrument,
    count: COUNTS[count] ? count : DEFAULTS.count, tempo };
  const bar = COUNTS[kept.count].bar;

  let phrases = [];
  raw.phrases.forEach((p, i) => {
    const r = readPhrase(p, bar, i + 1);
    notes.push(...r.notes);
    if (r.phrase) phrases.push(r.phrase);
  });
  if (!phrases.length) { notes.push({ text: "no phrase sounds: no music", warn: true }); return { melody: null, notes }; }
  const [fewest, most] = LIMITS.phrases;
  if (phrases.length > most) { notes.push({ text: `${phrases.length} phrases, the first ${most} kept`, warn: true }); phrases = phrases.slice(0, most); }
  if (phrases.length < fewest) notes.push({ text: `${phrases.length} phrase, ${fewest} to ${most} wanted`, warn: true });

  let offset = 0;
  phrases = phrases.map(p => { const out = { ...p, offset }; offset += p.beats; return out; });
  return { melody: { ...kept, bar, phrases, events: phrases.flatMap(p => p.events), beats: offset }, notes };
}
// A room's own part, `music: { shape, background }` (both optional), read forgivingly. → { room: { shape, background }, notes }
export function readRoom(raw) {
  const notes = [], given = isObject(raw) ? raw : {};
  if (raw !== undefined && raw !== null && !isObject(raw)) notes.push({ text: "a room's music is not an object, its defaults used", warn: true });
  const shape = plain(given.shape, "_"), background = plain(given.background, "_");
  if (given.shape !== undefined && !SHAPES.includes(shape)) notes.push({ text: `shape "${given.shape}" unknown, ${DEFAULTS.shape} used`, warn: true });
  const quiet = ["", "none", "silence"].includes(background);
  if (given.background !== undefined && !quiet && !BACKGROUNDS.includes(background)) notes.push({ text: `background "${given.background}" unknown, none used`, warn: true });
  return { room: { shape: SHAPES.includes(shape) ? shape : DEFAULTS.shape, background: BACKGROUNDS.includes(background) ? background : DEFAULTS.background }, notes };
}

// The music a game holds: the world's (state.music, its `add music` as written) and each room's own part (its `music`), read.
// null for a world with no `add music`; melody null for one written the old way (it plays no music, with one plain note). A room's
// notes are named for it.
export function musicOf(state) {
  if (state?.music === undefined || state?.music === null) return null;
  const { melody, notes } = readMelody(state.music), rooms = {};
  for (const [id, r] of Object.entries(state.world?.rooms ?? {})) {
    const read = readRoom(r?.music);
    rooms[id] = read.room;
    notes.push(...read.notes.map(n => ({ ...n, text: `${id}: ${n.text}` })));
  }
  return { melody, rooms, notes };
}

// ---- The chords ----------------------------------------------------------------------------------------------------
// The chord of a step's note: every other note of the scale from its root. The roots a bar may take (steps of the scale), in the
// order they win a tie: home first.
const rootsOf = (size) => (size === 5 ? [1, 2, 3, 4, 5] : [1, 4, 5, 2, 6]);
// What a melody sings in the beats from `from` to `to`: how long each degree of the scale (0 is home) sounds.
function sungIn(events, from, to, size) {
  const sung = new Array(size).fill(0);
  let at = 0;
  for (const e of events) {
    const lo = Math.max(at, from), hi = Math.min(at + e.beats, to);
    if (!e.rest && hi > lo) { const s = e.steps[0]; sung[((((s > 0 ? s - 1 : s) % size) + size) % size)] += hi - lo; }
    at += e.beats;
  }
  return sung;
}
// The chords of a melody: one for each bar, the chord that holds most of what the melody sings there; a little against the chord
// just played, so the harmony moves, and a little for home, so it comes back (and the last bar is home when the melody ends there).
export function chordsOf(melody) {
  const size = sizeOf(melody.scale), roots = rootsOf(size), all = melody.beats, out = [];
  let last = null;
  for (let from = 0; from < all - EPS; from += melody.bar) {
    const to = Math.min(all, from + melody.bar), closing = to >= all - EPS, sung = sungIn(melody.events, from, to, size);
    let best = roots[0], most = -Infinity;
    for (const r of roots) {
      const score = [0, 2, 4].reduce((sum, k) => sum + sung[(r - 1 + k) % size], 0) + (r === 1 ? (closing ? 1.5 : 0.3) : 0) - (r === last && !closing ? 1 : 0);
      if (score > most) { most = score; best = r; }
    }
    last = best;
    out.push({ chord: [best, best + 2, best + 4], beats: to - from });
  }
  return out;
}

// ---- The accompaniment ---------------------------------------------------------------------------------------------
// One bar of the chords in a manner, as the count has it: held (struck once, left to ring), broken (the chord's notes one after
// another), low (the chord's root alone), bass (a low note, then the chord: in threes "oom-pah-pah"; with a lilt, two swings).
// A bar cut short (the melody does not end on a bar) is the root alone.
function barIn(manner, { chord: [a, b, c], beats }, melody) {
  if (beats < melody.bar - EPS || manner === "low") return [{ steps: [a], beats }];
  const chord = (n) => ({ steps: [a, b, c], beats: n }), low = (n) => ({ steps: [stepUp(a, -sizeOf(melody.scale))], beats: n });
  const swing = COUNTS[melody.count].swing;
  if (manner === "held") return [chord(beats)];
  if (manner === "broken") {
    if (melody.count === "fours") return [{ steps: [a, b, c, b], arp: true, beats }];
    return Array.from({ length: swing ? 2 : 1 }, () => ({ steps: [a, b, c], arp: true, beats: swing ?? beats }));
  }
  if (melody.count === "fours") return [low(1), chord(1), low(1), chord(1)];
  return melody.count === "threes" ? [low(1), chord(1), chord(1)] : [low(swing), chord(swing)];
}
// The accompaniment of a melody in a manner: the chords as events, on the melody's own instrument (the harp under one that holds
// its notes) an octave lower and `db` quieter; exactly as long as the whole melody. null for no manner (silence).
export function accompanimentOf(melody, manner) {
  if (!MANNERS.includes(manner)) return null;
  const own = INSTRUMENTS[melody.instrument];
  return { instrument: own.holds ? UNDER.held : melody.instrument, octave: Math.max(UNDER.lowest, own.octave - 1), db: UNDER.db,
    events: chordsOf(melody).flatMap(bar => barIn(manner, bar, melody)) };
}
// The manner of the turn-th time the melody is played (0 the first): it changes each time round, and sometimes there is none.
export const mannerOf = (turn) => MANNER_ORDER[((turn % MANNER_ORDER.length) + MANNER_ORDER.length) % MANNER_ORDER.length];

// ---- The order of play ---------------------------------------------------------------------------------------------
// Every visit of a melody: each phrase alone, each pair of neighbours (when there are more than two phrases), and the whole; each
// with the beat of the whole melody it starts on (the accompaniment is as long as the whole, so a visit comes in over its own chords)
// and its length. Shuffled from the world's id: the same every time for one id, another order for another.
export function orderOf(melody, worldId) {
  const n = melody.phrases.length, visits = [];
  const visit = (kind, which) => ({ kind, which, offset: melody.phrases[which[0]].offset, beats: which.reduce((sum, i) => sum + melody.phrases[i].beats, 0) });
  for (let i = 0; i < n; i++) visits.push(visit("alone", [i]));
  if (n > 2) for (let i = 0; i + 1 < n; i++) visits.push(visit("pair", [i, i + 1]));
  if (n > 1) visits.push(visit("whole", Array.from({ length: n }, (_, i) => i)));
  let seed = hash(worldId);
  const random = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
  for (let i = visits.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [visits[i], visits[j]] = [visits[j], visits[i]]; }
  return visits;
}
// The events a visit plays: its phrases one after the other.
export const eventsOf = (melody, visit) => visit.which.flatMap(i => melody.phrases[i].events);
