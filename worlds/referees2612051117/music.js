// The music of "The Referee's Swallow", shared by the world's languages (music has no words): the world's part (the default export), which the world
// file adds as one `add music`; and `rooms`, each room's own part, which becomes that room's `music`. Written by tools/world.mjs add from the hand-in.

export default {
  scale: "dorian",
  instrument: "steel_guitar",
  tempo: 48,
  count: "lilt",
  phrases: [
    { words: "A low bar that smells of beer", notes: "5:0.5 4:0.5 3:0.5 2:0.5 4:1 3:1.5 2:1.5" },
    { words: "A quiet room of files", notes: "4:1 5:1 6:1.5 5:1 4:0.5 3:1" },
    { words: "A cold room with steel tables", notes: "4:0.5 3:0.5 2:1 3:1 2:1 1:2" }
  ]
};

export const rooms = { chapel: { background: "wind" } };
