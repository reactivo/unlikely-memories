// The music of "The Last Broadcast", shared by the world's languages (music has no words): the world's part (the default export), which the world
// file adds as one `add music`; and `rooms`, each room's own part, which becomes that room's `music`. Written by tools/world.mjs add from the hand-in.

export default {
  scale: "phrygian-dominant",
  instrument: "glass",
  tempo: 32,
  count: "lilt",
  phrases: [
    { words: "A sudden thaw has come", notes: "1:1 2:0.5 -:1.5 3:1 2:0.5 -:1.5" },
    { words: "to the dead city", notes: "4:1 5:0.5 -:1.5 6:1 5:0.5 -:1.5" },
    { words: "under a pale sky", notes: "7:1 5:0.5 -:1.5 4:1 3:0.5 -:1.5" },
    { words: "melting snow", notes: "2:1 3:0.5 -:1.5 1:1.5 -:1.5" }
  ]
};

export const rooms = {};
