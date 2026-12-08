// The music of "The Hartley Clock", shared by the world's languages (music has no words): the world's part (the default export), which the world
// file adds as one `add music`; and `rooms`, each room's own part, which becomes that room's `music`. Written by tools/world.mjs add from the hand-in.

export default {
  scale: "pentatonic-minor",
  instrument: "piano",
  tempo: 46,
  count: "fours",
  phrases: [
    { words: "small rented room", notes: "5:2 4:0.5 3:1 -:1.5 2:3" },
    { words: "overgrown and still", notes: "4:1 5:1 6:2 -:1 4:1 3:2" },
    { words: "thief with a cause", notes: "4:2 3:0.5 2:0.5 -:2 1:3" }
  ]
};

export const rooms = {};
