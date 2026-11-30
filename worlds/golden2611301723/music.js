// The music of "The Golden Gramophone", shared by the world's languages (music has no words): the world's part (the default export), which the world
// file adds as one `add music`; and `rooms`, each room's own part, which becomes that room's `music`. Written by tools/world.mjs add from the hand-in.

export default {
  scale: "phrygian-dominant",
  instrument: "flute",
  tempo: 74,
  count: "lilt",
  phrases: [
    {
      words: "A long corridor runs between closed office suites",
      notes: "1:1 1:0.5 5:1 4:0.5 3:1 2:0.5 3:1 -:0.5"
    },
    {
      words: "where the afternoon sun slips between yellowed blinds",
      notes: "3:0.5 4:0.5 5:0.5 8:1 7:0.5 6:1 5:0.5 4:1 -:0.5"
    },
    { words: "and dusty wooden crates", notes: "5:1 4:0.5 3:1 2:0.5 2:1 1:2" }
  ]
};

export const rooms = {};
