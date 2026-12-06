// The music of "El viento del Santa Rita", shared by the world's languages (music has no words): the world's part (the default export), which the world
// file adds as one `add music`; and `rooms`, each room's own part, which becomes that room's `music`. Written by tools/world.mjs add from the hand-in.

export default {
  scale: "phrygian-dominant",
  instrument: "lute",
  tempo: 66,
  count: "lilt",
  phrases: [
    { words: "Llegas a un puerto", notes: "1:1 2:0.5 4:1 5:0.5 4:1 3:1 2:1" },
    { words: "la maleta mojada", notes: "5:1 4:0.5 3:1 2:0.5 1:1 2:0.5 3:1 4:0.5" },
    { words: "las persianas cerradas", notes: "4:1 6:0.5 5:1 4:0.5 5:0.5 4:0.5 3:1 2:0.5 1:0.5" }
  ]
};

export const rooms = {
  hab_pension: { background: "wind" },
  pasillo: { background: "wind" },
  calle: { shape: "outdoors", background: "wind" },
  lonja: { shape: "large_hall", background: "hum" },
  muelle: { shape: "outdoors", background: "water" },
  rompeolas: { shape: "outdoors", background: "wind" },
  almacen: { background: "wind" },
  cementerio: { shape: "outdoors", background: "wind" }
};
