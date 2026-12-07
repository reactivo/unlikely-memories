// The music of "The Heron Crossing", shared by the world's languages (music has no words): the world's part (the default export), which the world
// file adds as one `add music`; and `rooms`, each room's own part, which becomes that room's `music`. Written by tools/world.mjs add from the hand-in.

export default {
  scale: "dorian",
  instrument: "steel_guitar",
  tempo: 44,
  count: "threes",
  phrases: [
    { words: "who came home to a town", notes: "3:2 2:0.5 1:0.5 2:1 3:1 2:1" },
    { words: "stones leaning in the grass", notes: "5:1.5 4:0.5 3:1 -:0.5 2:1 4:1.5" },
    { words: "A straight road running east", notes: "4:1.5 5:0.5 6:1 -:0.5 5:1 3:1.5" },
    { words: "toward the wire and the bridge", notes: "3:1 2:0.5 1:0.5 2:0.5 -:0.5 1:3" }
  ]
};

export const rooms = {
  bridge: { shape: "outdoors", background: "water" },
  inn: { shape: "large_hall", background: "crowd" },
  docks: { shape: "outdoors", background: "water" },
  island_path: { shape: "outdoors", background: "wind" }
};
