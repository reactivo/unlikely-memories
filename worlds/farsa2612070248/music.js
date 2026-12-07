// The music of "La farsa de Los Álamos", shared by the world's languages (music has no words): the world's part (the default export), which the world
// file adds as one `add music`; and `rooms`, each room's own part, which becomes that room's `music`. Written by tools/world.mjs add from the hand-in.

export default {
  scale: "pentatonic-major",
  instrument: "steel_guitar",
  tempo: 80,
  count: "fours",
  phrases: [
    {
      words: "Sillas quietas en filas perfectas",
      notes: "1:0.5 3:0.5 5:0.5 3:0.5 2:0.5 1:0.5 3:0.5 5:0.5 3:1 2:3"
    },
    { words: "Una despensa estrecha", notes: "3:0.5 5:0.5 6:1 5:0.5 3:0.5 2:0.5 3:1 5:1.5 6:2" },
    { words: "Una cama hecha demasiado bien", notes: "5:0.5 3:0.5 2:0.5 3:0.5 1:2 3:0.5 2:0.5 1:3" }
  ]
};

export const rooms = {};
