// The music of "The Last Waltz of 1946", shared by the world's languages (music has no words): the world's part (the default export), which the world
// file adds as one `add music`; and `rooms`, each room's own part, which becomes that room's `music`. Written by tools/world.mjs add from the hand-in.

export default {
  scale: "major",
  instrument: "bell",
  tempo: 56,
  count: "fours",
  phrases: [
    {
      words: "A wide ballroom under a dimmed chandelier",
      notes: "1:1 3:1 5:1 5:1 4:0.5 3:0.5 2:1 3:1 4:1 5:1 6:3"
    },
    {
      words: "Shelves of white linen rise to the ceiling",
      notes: "6:1 5:1 8:1 7:1 5:1 4:1 3:1 2:1 2:1 1:3"
    }
  ]
};

export const rooms = {};
