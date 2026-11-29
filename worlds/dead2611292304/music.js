// The music of "The Dead Captain's Straw", shared by the world's languages (music has no words): the world's part (the default export), which the world
// file adds as one `add music`; and `rooms`, each room's own part, which becomes that room's `music`. Written by tools/world.mjs add from the hand-in.

export default {
  scale: "major",
  instrument: "bell",
  tempo: 54,
  count: "threes",
  phrases: [
    { words: "A muddy stone slip slopes down", notes: "1:1 2:1 3:1 2:1 1:1 3:1" },
    { words: "into dark green harbor water", notes: "4:0.5 5:0.5 6:1 5:1 4:1 3:1 5:1" },
    { words: "of the scuttled hulk", notes: "4:1 3:1 2:1 1:3" }
  ]
};

export const rooms = {};
