// The music of "The Count at Gullhaven", shared by the world's languages (music has no words): the world's part (the default export), which the world
// file adds as one `add music`; and `rooms`, each room's own part, which becomes that room's `music`. Written by tools/world.mjs add from the hand-in.

export default {
  scale: "pentatonic-minor",
  instrument: "flute",
  tempo: 66,
  count: "fours",
  phrases: [
    { words: "A cold store that smells of tar", notes: "1:1 5:0.5 3:0.5 5:1 3:1 2:1 3:1 2:2" },
    {
      words: "the last ferry leaves at dusk",
      notes: "3:0.5 5:0.5 6:1 5:1 3:1 2:0.5 3:0.5 2:1 -:0.5 3:1.5"
    },
    { words: "the candles not yet lit", notes: "5:0.5 3:0.5 2:1 3:1 5:1 3:1 2:1 1:2" }
  ]
};

export const rooms = {
  quay: { shape: "outdoors", background: "water" },
  lighthouse: { shape: "through_wall", background: "wind" }
};
