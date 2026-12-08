// The music of "The State Against Miller", shared by the world's languages (music has no words): the world's part (the default export), which the world
// file adds as one `add music`; and `rooms`, each room's own part, which becomes that room's `music`. Written by tools/world.mjs add from the hand-in.

export default {
  scale: "pentatonic-minor",
  instrument: "piano",
  tempo: 48,
  count: "fours",
  phrases: [
    { words: "trapped in the courthouse basement", notes: "1:2 3:0.5 2:0.5 1:1 -:0.5 -1:0.5 1:1 2:2" },
    { words: "A wide marble hall echoing", notes: "4:2 6:0.5 5:0.5 4:1 -:1 3:1.5 2:1.5" },
    {
      words: "the murmur of lawyers and citizens",
      notes: "2:1 3:0.5 2:0.5 1:1 -:0.5 -1:0.5 -1:1.5 1:2.5"
    }
  ]
};

export const rooms = {};
