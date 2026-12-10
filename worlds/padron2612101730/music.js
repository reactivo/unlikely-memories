// The music of "El padrón del agua", shared by the world's languages (music has no words): the world's part (the default export), which the world
// file adds as one `add music`; and `rooms`, each room's own part, which becomes that room's `music`. Written by tools/world.mjs add from the hand-in.

export default {
  scale: "phrygian-dominant",
  instrument: "glass",
  tempo: 36,
  count: "threes",
  phrases: [
    { words: "Un portal frío", notes: "1:1 3:0.5 4:0.5 5:1 2:1 -:2" },
    { words: "sin una gota", notes: "6:1.5 4:0.5 3:1 2:1 -:2" },
    { words: "la fuente seca", notes: "4:1 3:0.5 2:0.5 1:2 -:2" }
  ]
};

export const rooms = { cisterna: { shape: "cave", background: "water" } };
