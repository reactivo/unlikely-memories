// The music of "The Dry Basin", shared by the world's languages (music has no words): the world's part (the default export), which the world
// file adds as one `add music`; and `rooms`, each room's own part, which becomes that room's `music`. Written by tools/world.mjs add from the hand-in.

export default {
  scale: "pentatonic-minor",
  instrument: "soft_string",
  tempo: 32,
  count: "lilt",
  phrases: [
    { words: "not a single drop of water", notes: "1:1 2:0.5 -:1.5 3:1 2:0.5 4:1.5" },
    { words: "flows from the taps", notes: "5:1 4:0.5 -:1.5 6:1.5 -:1.5" },
    { words: "under the old boarding house", notes: "5:1 4:0.5 3:1.5 2:1 3:0.5 -:1.5" },
    { words: "before a wide stone fountain", notes: "-:1.5 2:1 3:0.5 -:1.5 1:1.5" }
  ]
};

export const rooms = {};
