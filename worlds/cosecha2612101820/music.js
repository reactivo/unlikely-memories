// The music of "La cosecha del manzanar", shared by the world's languages (music has no words): the world's part (the default export), which the world
// file adds as one `add music`; and `rooms`, each room's own part, which becomes that room's `music`. Written by tools/world.mjs add from the hand-in.

export default {
  scale: "pentatonic-minor",
  instrument: "soft_string",
  tempo: 48,
  count: "lilt",
  phrases: [
    { words: "Un pasillo largo", notes: "3:1.5 2:0.5 1:1 -:0.5 2:1 4:1.5" },
    { words: "La venta del pueblo", notes: "4:1.5 3:0.5 2:1 -:0.5 2:1 3:1.5" },
    { words: "papeles viejos", notes: "5:1.5 4:0.5 3:1 -:0.5 2:1.5 -:1" },
    { words: "Eres inspector", notes: "2:1.5 3:0.5 2:1 1:1.5 1:1.5" }
  ]
};

export const rooms = {
  plaza: { shape: "outdoors", background: "crowd" },
  bodega_del_meson: { shape: "cave" },
  calle_mayor: { shape: "outdoors" },
  cementerio: { shape: "outdoors" },
  pozo: { background: "water" }
};
