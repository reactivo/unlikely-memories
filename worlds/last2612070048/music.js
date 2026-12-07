// The music of "The Last Dry Waltz", shared by the world's languages (music has no words): the world's part (the default export), which the world
// file adds as one `add music`; and `rooms`, each room's own part, which becomes that room's `music`. Written by tools/world.mjs add from the hand-in.

export default {
  scale: "pentatonic-major",
  instrument: "steel_guitar",
  tempo: 78,
  count: "lilt",
  phrases: [
    {
      words: "A stifling brick room humming with pipes and trapped summer heat",
      notes: "1:1 1:0.5 3:1 3:0.5 5:1 5:0.5 3:1 5:0.5"
    },
    {
      words: "A tiled corridor lined with dented green lockers",
      notes: "3:1 5:0.5 6:1 5:0.5 3:1 2:0.5 3:1.5"
    },
    {
      words: "where teenagers dance under colored spotlights",
      notes: "5:1 6:0.5 8:1 6:0.5 5:1 3:0.5 5:1.5"
    },
    {
      words: "around a vast dry pool strung with fairy lights",
      notes: "5:1 3:0.5 5:1 3:0.5 2:1 3:0.5 1:1.5"
    }
  ]
};

export const rooms = {};
