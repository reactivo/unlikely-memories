// The music of "A Ledger of the Salt Reach", shared by the world's languages (music has no words): the world's part (the default export), which the world
// file adds as one `add music`; and `rooms`, each room's own part, which becomes that room's `music`. Written by tools/world.mjs add from the hand-in.

export default {
  scale: "phrygian-dominant",
  instrument: "steel_guitar",
  tempo: 72,
  count: "lilt",
  phrases: [
    {
      words: "The brigantine struck the reef at four bells in the middle watch.",
      notes: "1:0.5 1:1 4:0.5 3:1 2:0.5 1:1 5:0.5 4:1 3:0.5 2:1 1:0.5 2:1.5 -:1.5 5:1.5"
    },
    {
      words: "A long tongue of blinding white coral sand cuts through the lagoon,",
      notes: "1:0.5 5:1 6:0.5 5:1 4:0.5 3:1 2:0.5 3:1 4:0.5 3:1 2:0.5 2:1 1:2"
    }
  ]
};

export const rooms = {};
