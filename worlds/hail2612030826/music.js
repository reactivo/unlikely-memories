// The music of "Hail at the Crown Hotel", shared by the world's languages (music has no words): the world's part (the default export), which the world
// file adds as one `add music`; and `rooms`, each room's own part, which becomes that room's `music`. Written by tools/world.mjs add from the hand-in.

export default {
  scale: "major",
  instrument: "piano",
  tempo: 74,
  count: "fours",
  phrases: [
    { words: "Muddy yard, white with hail", notes: "1:0.5 3:0.5 5:1 3:1 5:1 5:1 5:1 3:2" },
    {
      words: "A narrow hall that smells of soup",
      notes: "3:0.5 3:0.5 5:1 5:0.5 5:0.5 3:1 4:1 2:1 1:1 2:1"
    },
    { words: "the stove ticking as it cools", notes: "3:0.5 3:0.5 4:0.5 5:0.5 6:1 5:1 3:1 1:3" }
  ]
};

export const rooms = {};
