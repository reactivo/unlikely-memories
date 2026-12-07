// The music of "El último baño", shared by the world's languages (music has no words): the world's part (the default export), which the world
// file adds as one `add music`; and `rooms`, each room's own part, which becomes that room's `music`. Written by tools/world.mjs add from the hand-in.

export default {
  scale: "dorian",
  instrument: "steel_guitar",
  tempo: 52,
  count: "threes",
  phrases: [
    { words: "Azulejos blancos", notes: "3:1.5 4:0.5 5:1 4:0.5 3:0.5 2:2" },
    { words: "taquillas al fondo", notes: "2:0.5 3:1 4:0.5 6:1 5:0.5 -:1 4:1.5" },
    { words: "La piscina grande", notes: "5:1.5 4:0.5 3:1 -:0.5 4:0.5 3:2" },
    { words: "El despacho", notes: "4:0.5 5:0.5 4:1 3:0.5 2:0.5 1:3" }
  ]
};

export const rooms = {};
