// The music of "The Tailor's Last Suit", shared by the world's languages (music has no words): the world's part (the default export), which the world
// file adds as one `add music`; and `rooms`, each room's own part, which becomes that room's `music`. Written by tools/world.mjs add from the hand-in.

export default {
  scale: "pentatonic-minor",
  instrument: "soft_string",
  tempo: 34,
  count: "fours",
  phrases: [
    { words: "The heat has sat", notes: "3:0.5 5:1 4:0.5 2:2" },
    { words: "for a week", notes: "4:1 -:0.5 3:0.5 -1:2" },
    { words: "a small fitting room", notes: "2:0.5 6:1 -:0.5 3:0.5 2:1.5" },
    { words: "hot and close", notes: "5:1 4:1 -:0.5 1:1.5" }
  ]
};

export const rooms = {};
