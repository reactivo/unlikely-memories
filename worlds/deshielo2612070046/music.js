// The music of "El deshielo de 1923", shared by the world's languages (music has no words): the world's part (the default export), which the world
// file adds as one `add music`; and `rooms`, each room's own part, which becomes that room's `music`. Written by tools/world.mjs add from the hand-in.

export default {
  scale: "pentatonic-minor",
  instrument: "piano",
  tempo: 46,
  count: "threes",
  phrases: [
    { words: "Nieve sucia y barro", notes: "3:1.5 2:0.5 3:0.5 2:0.5 1:0.5 2:1.5 -:1" },
    { words: "sobre las aguas bravas", notes: "4:1 5:0.5 6:1 4:0.5 3:0.5 2:0.5 3:1.5 -:0.5" },
    { words: "con suelo de pino", notes: "3:1.5 2:0.5 3:0.5 2:0.5 2:1 1:2" }
  ]
};

export const rooms = {};
