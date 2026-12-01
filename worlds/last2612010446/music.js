// The music of "The Last Ferry from Kobe", shared by the world's languages (music has no words): the world's part (the default export), which the world
// file adds as one `add music`; and `rooms`, each room's own part, which becomes that room's `music`. Written by tools/world.mjs add from the hand-in.

export default {
  scale: "pentatonic-minor",
  instrument: "bell",
  tempo: 32,
  count: "fours",
  phrases: [
    {
      words: "A sunken stone floor sits cold beneath your feet",
      notes: "-:2 1:1.5 2:0.5 4:2 3:1 -:1 2:1.5 4:0.5 3:2"
    },
    { words: "where you spent that cold autumn", notes: "-:2 5:2 6:1.5 4:0.5 2:2 1:4" }
  ]
};

export const rooms = {};
