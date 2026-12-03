// The music of "The Orchard Whistle", shared by the world's languages (music has no words): the world's part (the default export), which the world
// file adds as one `add music`; and `rooms`, each room's own part, which becomes that room's `music`. Written by tools/world.mjs add from the hand-in.

export default {
  scale: "dorian",
  instrument: "glass",
  tempo: 66,
  count: "lilt",
  phrases: [
    { words: "You stand on a dirt road", notes: "1:0.5 2:1 3:0.5 2:0.5 3:1 4:1 -:1.5" },
    { words: "A path runs between two rows", notes: "3:1 4:0.5 5:1 4:0.5 3:1 4:0.5 5:1 -:0.5" },
    { words: "A small shed with plank walls", notes: "5:1 6:0.5 5:1 4:0.5 3:1 1:1.5 -:0.5" }
  ]
};

export const rooms = { creek: { background: "water" }, beehives: { background: "hum" } };
