// The music of "Los dados cargados", shared by the world's languages (music has no words): the world's part (the default export), which the world
// file adds as one `add music`; and `rooms`, each room's own part, which becomes that room's `music`. Written by tools/world.mjs add from the hand-in.

export default {
  scale: "major",
  instrument: "steel_guitar",
  tempo: 76,
  count: "lilt",
  phrases: [
    {
      words: "Un cuarto pequeño de la pensión",
      notes: "1:1 3:0.5 5:1 3:0.5 1:1 2:0.5 3:1 5:0.5 3:1 4:0.5 5:1 3:0.5 2:1 3:0.5 5:1.5"
    },
    {
      words: "La plaza del pueblo con la fuente",
      notes: "5:1 3:0.5 1:1 3:0.5 4:1 2:0.5 5:1 4:0.5 6:1 5:0.5 8:1 5:0.5 3:1 2:0.5 1:1.5"
    }
  ]
};

export const rooms = {};
