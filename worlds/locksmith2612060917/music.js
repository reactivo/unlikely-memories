// The music of "The Locksmith of Morrow House", shared by the world's languages (music has no words): the world's part (the default export), which the world
// file adds as one `add music`; and `rooms`, each room's own part, which becomes that room's `music`. Written by tools/world.mjs add from the hand-in.

export default {
  scale: "phrygian-dominant",
  instrument: "soft_string",
  tempo: 30,
  count: "threes",
  phrases: [
    { words: "A long, dim hallway", notes: "-:1.5 1:2 3:1 -:1 2:1.5 5:2 2:3" },
    { words: "Dust lies on the boards", notes: "5:2 -:1.5 8:2 -:1.5 4:1 3:1 1:3" }
  ]
};

export const rooms = {};
