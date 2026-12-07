// The music of "La cabra del prestamista", shared by the world's languages (music has no words): the world's part (the default export), which the world
// file adds as one `add music`; and `rooms`, each room's own part, which becomes that room's `music`. Written by tools/world.mjs add from the hand-in.

export default {
  scale: "pentatonic-major",
  instrument: "lute",
  tempo: 76,
  count: "fours",
  phrases: [
    {
      words: "Una acera tibia bajo las farolas amarillas",
      notes: "1:0.5 1:0.5 3:0.5 3:0.5 5:1 3:0.5 1:0.5 2:0.5 3:0.5 5:1 6:0.5 5:0.5 3:1 2:1 3:2 -:1"
    },
    {
      words: "donde cruzan sombras y farolas",
      notes: "3:0.5 5:0.5 6:1 5:0.5 3:0.5 5:1 3:0.5 2:0.5 3:1 2:1 1:2 -:2"
    }
  ]
};

export const rooms = {
  sotano_trastero: { shape: "cave" },
  bodega_falsa: { shape: "cave" },
  calle_embajadores: { shape: "outdoors" },
  plaza_cascorro: { shape: "outdoors" },
  callejon_gatos: { shape: "outdoors" },
  patio_vecinas: { shape: "outdoors" }
};
