// The music of "The Stretcher at Fellbeck House", shared by the world's languages (music has no words): the world's part (the default export), which the world
// file adds as one `add music`; and `rooms`, each room's own part, which becomes that room's `music`. Written by tools/world.mjs add from the hand-in.

export default {
  scale: "pentatonic-major",
  instrument: "piano",
  tempo: 84,
  count: "threes",
  phrases: [
    { words: "A warm, working kitchen", notes: "1:1 3:0.5 5:0.5 3:1 2:1 4:2" },
    { words: "low lamps, made for resting", notes: "3:0.5 5:0.5 6:0.5 5:0.5 4:1 3:1.5 2:1.5" },
    { words: "The wide hall, wet-floored", notes: "4:0.5 5:0.5 4:0.5 3:0.5 2:1 1:3" }
  ]
};

export const rooms = {};
