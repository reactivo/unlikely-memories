// The music of "El deshielo de San Lorenzo", shared by the world's languages (music has no words): the world's part (the default export), which the world
// file adds as one `add music`; and `rooms`, each room's own part, which becomes that room's `music`. Written by tools/world.mjs add from the hand-in.

export default {
  scale: "pentatonic-major",
  instrument: "piano",
  tempo: 76,
  count: "threes",
  phrases: [
    {
      words: "Eres Benito, el mozo de los recados de San Lorenzo",
      notes: "1:0.5 1:0.5 3:1 3:1 5:0.5 5:0.5 6:1 5:1 3:0.5 5:0.5 3:0.5 2:0.5 1:1 2:1 3:2 -:1"
    },
    {
      words: "El agua clara baja cantando hacia el pilón",
      notes: "3:0.5 5:0.5 6:1 8:1 6:0.5 5:0.5 3:1 2:1 3:0.5 2:0.5 1:1 2:1 1:2 -:1"
    }
  ]
};

export const rooms = {};
