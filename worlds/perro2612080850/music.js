// The music of "El perro del mercado", shared by the world's languages (music has no words): the world's part (the default export), which the world
// file adds as one `add music`; and `rooms`, each room's own part, which becomes that room's `music`. Written by tools/world.mjs add from the hand-in.

export default {
  scale: "pentatonic-major",
  instrument: "lute",
  tempo: 72,
  count: "threes",
  phrases: [
    { words: "La plaza del pueblo", notes: "1:1 4:0.5 3:0.5 2:1 3:1 5:2" },
    { words: "la fuente seca", notes: "3:1 5:1 6:1 5:1.5 4:1.5" },
    { words: "persianas bajadas", notes: "8:1.5 6:0.5 5:1 4:1 2:1 3:1" },
    { words: "La calle larga", notes: "4:1 5:1 4:1 2:1 1:2" }
  ]
};

export const rooms = { patio_granja: { shape: "outdoors", background: "wind" } };
