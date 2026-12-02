// The music of "A Spy in the Kennels", shared by the world's languages (music has no words): the world's part (the default export), which the world
// file adds as one `add music`; and `rooms`, each room's own part, which becomes that room's `music`. Written by tools/world.mjs add from the hand-in.

export default {
  scale: "pentatonic-minor",
  instrument: "piano",
  tempo: 44,
  count: "lilt",
  phrases: [
    { words: "A long runner rug muffles your footsteps", notes: "1:1 2:0.5 3:1 2:0.5 4:1 3:0.5 2:1.5" },
    {
      words: "sent deep into Bavaria in the autumn",
      notes: "5:1 6:0.5 5:1 3:0.5 4:0.5 3:0.5 2:0.5 3:1.5"
    },
    { words: "Checkerboard marble tiles gleam beneath", notes: "4:1 3:0.5 2:1 -:0.5 2:1 -:0.5 1:1.5" }
  ]
};

export const rooms = {};
