// The palettes and the form, the side of the new music that is drawn for a world before it is written (design points 64 to 67):
// what suits each kind of story (a palette: the genres that point to it, a few scales, a few instruments, a range of pace and one
// line on how the tune moves), the form (two, three or four phrases, counted in fours, in threes or with a lilt, and so the beats
// of a phrase) and the draw of a world's music from its genre. The writer is handed what was drawn and writes the melody in it
// (BRIEF.md §7b); js/melody.js reads what was written. Pure: no page, no module state; chance comes in as an argument.
// The table is the one Diego heard in the trials (design points 65 and 66), carried over as it was.
//
//   PALETTES: { name: { moves, genres, scales, instruments, pace: [min, max] } }   the scales and instruments are js/melody.js's
//   paletteOf(genre) → a palette's name, or null for a genre no palette names
//   COUNTS: { fours | threes | lilt: the count in words };  BAR: { count: the beats of a bar };  BEATS: { count: { phrases: beats } }
//   FORMS: the nine forms, [{ phrases, count }]
//   SCALE_WHAT, INSTRUMENT_WHAT: each scale's and instrument's few words, for the printed draw
//   drawMusic({ genre, random, phrases?, count?, scale?, instrument? }) → { palette, phrases, count, bar, beats, scale, instrument,
//     pace: [min, max], moves, drawn: { palette, phrases, count, scale, instrument } }
//     the form one of the nine, each as likely; the scale and the instrument each as likely within the palette; what is named is
//     kept (drawn: false). A genre no palette names gets a palette by chance (drawn.palette true).

// ---- The palettes ----------------------------------------------------------------------------------------------------
export const PALETTES = {
  "light and comic": { moves: "lively: short notes (halves and quarters), skips along the chord (1 3 5), repeated notes, a bouncing rhythm; phrases may end going up; few long notes", genres: ["comedy of manners", "farce", "cosy mystery", "tall tale", "picaresque"],
    scales: ["major", "pentatonic-major"], instruments: ["lute", "steel_guitar", "fiddle", "piano"], pace: [64, 84] },
  "bright and wondrous": { moves: "clear and simple, a song a child could sing: skips and steps mixed, an even rhythm, a rise at the end of a phrase", genres: ["fairy tale", "fable", "folk tale", "quest"],
    scales: ["major", "pentatonic-major", "dorian"], instruments: ["harp", "flute", "bell", "glass"], pace: [46, 70] },
  "cool and dark": { moves: "unhurried and sly: a long note held, then a quick turn; rests that leave room; phrases that fall", genres: ["noir", "detective story", "spy story", "heist", "courtroom drama"],
    scales: ["dorian", "pentatonic-minor"], instruments: ["piano", "soft_string", "steel_guitar"], pace: [40, 62] },
  uncanny: { moves: "sparse and still: long notes, wide gaps, a step where a leap is expected or a leap where a step is; much rest", genres: ["ghost story", "gothic", "science fiction"],
    scales: ["in", "pentatonic-minor", "phrygian-dominant"], instruments: ["glass", "bell", "soft_string", "flute"], pace: [28, 46] },
  tender: { moves: "smooth and singing: long lines by step, a gentle rise and fall", genres: ["romance", "domestic drama"],
    scales: ["major", "dorian", "pentatonic-major"], instruments: ["harp", "piano", "soft_string", "lute"], pace: [40, 60] },
  "open and adventurous": { moves: "striding: a strong rhythm, leaps up (a fourth, a fifth) answered by steps, a clear pulse; it sets out rather than settles", genres: ["pulp adventure", "western", "sea story", "travelogue", "survival story"],
    scales: ["pentatonic-major", "dorian", "phrygian-dominant", "pentatonic-minor"], instruments: ["lute", "steel_guitar", "fiddle", "flute"], pace: [54, 80] },
};
export const paletteOf = (genre) => Object.keys(PALETTES).find((name) => PALETTES[name].genres.includes(genre)) ?? null;

// ---- The form --------------------------------------------------------------------------------------------------------
// How it counts, in words; the beats of a bar; and so how long a phrase is, by the number of phrases (the fewer, the longer).
export const COUNTS = { fours: "in fours: a bar is 4 beats, the weight on beats 1 and 3", threes: "in threes, a waltz: a bar is 3 beats, the weight on beat 1",
  lilt: "with a lilt: a bar is 3 beats, two swings of 1.5, each swing mostly a long note (1) and a short one (0.5)" };
export const BEATS = { fours: { 2: 12, 3: 8, 4: 4 }, threes: { 2: 12, 3: 6, 4: 6 }, lilt: { 2: 12, 3: 6, 4: 6 } };
export const BAR = { fours: 4, threes: 3, lilt: 3 };
export const FORMS = Object.keys(COUNTS).flatMap((count) => [2, 3, 4].map((phrases) => ({ phrases, count })));

// ---- Their few words, for the printed draw ---------------------------------------------------------------------------
export const SCALE_WHAT = { major: "plain, tender", "pentatonic-major": "open, plain", dorian: "wistful but warm", "pentatonic-minor": "open, unresolved",
  "phrygian-dominant": "hot, ornate", in: "hushed, bittersweet" };
export const INSTRUMENT_WHAT = { steel_guitar: "a guitar with steel strings, bright", lute: "a guitar like a lute, dry and short", flute: "a soft flute", harp: "a soft harp",
  bell: "a bell, ringing long", soft_string: "a soft bowed string", fiddle: "a bright fiddle", piano: "a plain struck string, like a piano", glass: "struck glass, high and clear" };

// ---- The draw --------------------------------------------------------------------------------------------------------
// A world's music by chance from its genre. Each part named is kept and draws nothing; the rest is drawn in this order: the
// palette (only for a genre none names), the form, the scale, the instrument.
export function drawMusic({ genre, random = Math.random, phrases, count, scale, instrument } = {}) {
  const pick = (list) => list[Math.floor(random() * list.length)];
  const known = paletteOf(genre), palette = known ?? pick(Object.keys(PALETTES)), p = PALETTES[palette];
  const forms = FORMS.filter((f) => (phrases === undefined || f.phrases === phrases) && (count === undefined || f.count === count));
  const form = phrases !== undefined && count !== undefined ? { phrases, count } : pick(forms);
  const out = { palette, phrases: form.phrases, count: form.count, bar: BAR[form.count], beats: BEATS[form.count][form.phrases] };
  out.scale = scale ?? pick(p.scales);
  out.instrument = instrument ?? pick(p.instruments);
  Object.assign(out, { pace: [...p.pace], moves: p.moves,
    drawn: { palette: known === null, phrases: phrases === undefined, count: count === undefined, scale: scale === undefined, instrument: instrument === undefined } });
  return out;
}
