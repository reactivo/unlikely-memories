// The music of "La dentadura del sacamuelas", shared by the world's languages (music has no words): the world's part (the default export), which the world
// file adds as one `add music`; and `rooms`, each room's own part, which becomes that room's `music`. Written by tools/world.mjs add from the hand-in.

export default {
  scale: "in",
  instrument: "flute",
  tempo: 34,
  count: "lilt",
  phrases: [
    { words: "Una sala pequeña", notes: "3:1 2:0.5 1:1 -1:0.5 1:1 2:0.5 3:1 2:0.5" },
    { words: "Un pasillo estrecho", notes: "5:1 4:0.5 3:1 2:0.5 3:1 2:0.5 1:1 -:0.5" },
    { words: "tumba sin nombre", notes: "2:1 3:0.5 4:1 3:0.5 2:1 1:0.5 -1:1 1:0.5" }
  ]
};

export const rooms = {
  pasillo: { shape: "through_wall" },
  sotano: { shape: "cave", background: "water" },
  patio: { shape: "outdoors", background: "wind" }
};
