// The music of "The Captain's Coat", shared by the world's languages (music has no words): the world's part (the default export), which the world
// file adds as one `add music`; and `rooms`, each room's own part, which becomes that room's `music`. Written by tools/world.mjs add from the hand-in.

export default {
  scale: "pentatonic-major",
  instrument: "fiddle",
  tempo: 80,
  count: "threes",
  phrases: [
    {
      words: "A hot, steamy kitchen behind the inn",
      notes: "1:0.5 3:0.5 5:0.5 3:0.5 2:0.5 3:0.5 5:0.5 4:0.5 3:1 4:1"
    },
    { words: "The town square, loud with the strike", notes: "3:0.5 5:0.5 5:0.5 4:0.5 3:0.5 2:0.5 3:3" },
    {
      words: "A shabby theatre, all velvet gone bald",
      notes: "5:0.5 6:0.5 5:0.5 3:0.5 4:0.5 3:0.5 2:0.5 3:0.5 2:0.5 1:1.5"
    }
  ]
};

export const rooms = {};
