// The music of "The Curfew at Pell House", shared by the world's languages (music has no words): the world's part (the default export), which the world
// file adds as one `add music`; and `rooms`, each room's own part, which becomes that room's `music`. Written by tools/world.mjs add from the hand-in.

export default {
  scale: "pentatonic-major",
  instrument: "piano",
  tempo: 72,
  count: "fours",
  phrases: [
    { words: "It is eight o'clock on a cold night", notes: "1:1 3:0.5 5:0.5 3:1 2:1 1:1 2:1 3:1 5:1" },
    {
      words: "An empty street under a black sky",
      notes: "5:0.5 5:0.5 5:0.5 5:0.5 3:1 2:0.5 3:0.5 5:1 3:1 2:1 3:1"
    },
    { words: "the curfew lamps out", notes: "6:1 5:0.5 3:0.5 2:1 3:1 5:1 3:0.5 2:0.5 1:2" }
  ]
};

export const rooms = {};
