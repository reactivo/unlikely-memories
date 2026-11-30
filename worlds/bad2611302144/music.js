// The music of "A Bad Hair Day in 1979", shared by the world's languages (music has no words): the world's part (the default export), which the world
// file adds as one `add music`; and `rooms`, each room's own part, which becomes that room's `music`. Written by tools/world.mjs add from the hand-in.

export default {
  scale: "major",
  instrument: "fiddle",
  tempo: 80,
  count: "threes",
  phrases: [
    {
      words: "A wide hotel lobby with a crystal chandelier",
      notes: "1:0.5 1:0.5 3:0.5 5:0.5 5:0.5 3:0.5 5:1 6:0.5 5:0.5 4:0.5 3:0.5"
    },
    {
      words: "A cool evening breeze sweeps across the paved street",
      notes: "3:0.5 5:0.5 5:0.5 8:1 7:0.5 6:0.5 5:0.5 4:0.5 3:0.5 2:0.5 5:0.5"
    },
    {
      words: "the scent of floral soap fill this basement laundry room",
      notes: "3:0.25 3:0.25 5:0.5 5:0.5 6:0.5 5:0.5 4:0.5 3:0.5 2:0.5 2:0.5 2:0.5 1:1"
    }
  ]
};

export const rooms = {};
