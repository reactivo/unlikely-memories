// The music of "The State Against Vance", shared by the world's languages (music has no words): the world's part (the default export), which the world
// file adds as one `add music`; and `rooms`, each room's own part, which becomes that room's `music`. Written by tools/world.mjs add from the hand-in.

export default {
  scale: "pentatonic-minor",
  instrument: "steel_guitar",
  tempo: 48,
  count: "lilt",
  phrases: [
    {
      words: "A long corridor runs east and west",
      notes: "1:1 2:0.5 3:1.5 4:1 3:0.5 2:1.5 1:1 2:0.5 3:1.5 -:3"
    },
    {
      words: "beneath the courthouse clock strikes nine",
      notes: "5:1 4:0.5 3:1.5 2:1 3:0.5 2:1.5 -:1.5 -:1 1:0.5 1:3"
    }
  ]
};

export const rooms = {};
