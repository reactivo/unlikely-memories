// The music of "La helada de San Martín", shared by the world's languages (music has no words): the world's part (the default export), which the world
// file adds as one `add music`; and `rooms`, each room's own part, which becomes that room's `music`. Written by tools/world.mjs add from the hand-in.

export default {
  scale: "phrygian-dominant",
  instrument: "flute",
  tempo: 66,
  count: "lilt",
  phrases: [
    {
      words: "Una iglesia fría, con velas apagadas",
      notes: "1:1 5:0.5 4:1 3:0.5 2:1 3:0.5 4:1 5:0.5 6:1 5:0.5 4:1 3:0.5 5:1 4:0.5 3:1 2:0.5"
    },
    {
      words: "Una casa baja, con hierbas colgadas",
      notes: "5:1 6:0.5 8:1 6:0.5 5:1 4:0.5 3:1 2:0.5 1:1 2:0.5 3:1 4:0.5 5:1 4:0.5 2:1 1:0.5"
    }
  ]
};

export const rooms = {
  plaza: { shape: "outdoors", background: "wind" },
  taberna: { background: "fire" },
  iglesia: { shape: "large_hall" },
  cementerio: { shape: "outdoors" },
  camino_del_monte: { shape: "outdoors", background: "wind" },
  puerto: { shape: "outdoors", background: "wind" },
  lago_helado: { shape: "outdoors", background: "water" },
  cueva_helada: { shape: "cave" },
  galeria: { shape: "cave" },
  cumbre: { shape: "outdoors", background: "wind" }
};
