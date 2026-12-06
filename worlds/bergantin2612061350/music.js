// The music of "El bergantín del destino", shared by the world's languages (music has no words): the world's part (the default export), which the world
// file adds as one `add music`; and `rooms`, each room's own part, which becomes that room's `music`. Written by tools/world.mjs add from the hand-in.

export default {
  scale: "pentatonic-minor",
  instrument: "steel_guitar",
  tempo: 72,
  count: "lilt",
  phrases: [
    { words: "Despiertas en la penumbra", notes: "1:1 2:0.5 4:1 3:0.5 2:1 1:0.5 3:1.5" },
    { words: "de la bodega oscura del navío", notes: "2:1 3:0.5 5:1 4:0.5 3:1 2:0.5 4:1.5" },
    { words: "bajo el viento del puerto", notes: "4:1 6:0.5 5:1 4:0.5 3:1 2:0.5 3:1.5" },
    { words: "junto al costado del barco", notes: "4:1 3:0.5 2:1 3:0.5 2:1 -1:0.5 1:1.5" }
  ]
};

export const rooms = {};
