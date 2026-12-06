// The music of "El faro del mar de niebla", shared by the world's languages (music has no words): the world's part (the default export), which the world
// file adds as one `add music`; and `rooms`, each room's own part, which becomes that room's `music`. Written by tools/world.mjs add from the hand-in.

export default {
  scale: "phrygian-dominant",
  instrument: "steel_guitar",
  tempo: 64,
  count: "lilt",
  phrases: [
    {
      words: "Despiertas en un camarote oscuro con el balanceo del mar",
      notes: "1:1 1:0.5 4:1 3:0.5 2:1 3:0.5 5:1 4:0.5 3:1 2:0.5 3:1.5 -:1.5 2:1.5"
    },
    {
      words: "La cubierta de madera se extiende bajo una niebla espesa y blanca",
      notes: "1:1 2:0.5 5:1 4:0.5 6:1 5:0.5 4:1 3:0.5 2:1 3:0.5 2:1 1:0.5 1:2.5 -:0.5"
    }
  ]
};

export const rooms = {};
