// The music of "La pala y el plomo", shared by the world's languages (music has no words): the world's part (the default export), which the world
// file adds as one `add music`; and `rooms`, each room's own part, which becomes that room's `music`. Written by tools/world.mjs add from the hand-in.

export default {
  scale: "pentatonic-major",
  instrument: "steel_guitar",
  tempo: 68,
  count: "threes",
  phrases: [
    { words: "en el suelo frío de un sótano", notes: "1:1 2:1 3:1 5:1.5 3:0.5 2:1" },
    { words: "con la boca seca", notes: "2:1 5:1.5 6:0.5 5:1 3:2" },
    { words: "polvo barrida por el viento", notes: "5:1 7:1.5 6:0.5 5:1 3:1 2:1" },
    { words: "del desierto", notes: "3:1 2:2 1:3" }
  ]
};

export const rooms = {};
