// The music of "The Long Wind", shared by the world's languages (music has no words): the world's part (the default export), which the world
// file adds as one `add music`; and `rooms`, each room's own part, which becomes that room's `music`. Written by tools/world.mjs add from the hand-in.

export default {
  scale: "pentatonic-major",
  instrument: "bell",
  tempo: 54,
  count: "fours",
  phrases: [
    { words: "A small private desk", notes: "1:1 2:0.5 3:0.5 5:1 3:1" },
    { words: "lined with acoustic cork", notes: "2:0.5 3:0.5 2:1 3:0.5 5:0.5 6:1" },
    { words: "stand out of the wind", notes: "5:1 3:0.5 2:0.5 1:1 2:1" },
    { words: "over the stone roofs", notes: "3:0.5 2:0.5 3:1 2:1 1:1" }
  ]
};

export const rooms = {
  cubicle: { background: "wind" },
  hallway: { background: "wind" },
  library: { shape: "large_hall" },
  stairwell: { shape: "cave", background: "wind" },
  testing_hall: { shape: "large_hall", background: "wind" },
  wind_tower: { shape: "outdoors", background: "wind" }
};
