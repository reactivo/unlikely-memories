// The music of "Lote Nueve", shared by the world's languages (music has no words): the world's part (the default export), which the world
// file adds as one `add music`; and `rooms`, each room's own part, which becomes that room's `music`. Written by tools/world.mjs add from the hand-in.

export default {
  scale: "pentatonic-minor",
  instrument: "glass",
  tempo: 36,
  count: "fours",
  phrases: [
    { words: "charcos secos", notes: "4:1 3:0.5 2:0.5 3:2" },
    { words: "diales mudos", notes: "5:1 -:0.5 2:0.5 3:0.5 4:1.5" },
    { words: "el archivo", notes: "-:0.5 6:1 5:0.5 4:1 5:1" },
    { words: "ya no transmite", notes: "3:0.5 2:0.5 1:0.5 2:0.5 1:2" }
  ]
};

export const rooms = {
  sala_subastas: { shape: "large_hall", background: "crowd" },
  antena: { shape: "outdoors", background: "wind" }
};
