// The music of "The Thames Ledger", shared by the world's languages (music has no words): the world's part (the default export), which the world
// file adds as one `add music`; and `rooms`, each room's own part, which becomes that room's `music`. Written by tools/world.mjs add from the hand-in.

export default {
  scale: "major",
  instrument: "piano",
  tempo: 76,
  count: "threes",
  phrases: [
    {
      words: "A stone cell near the water gate",
      notes: "1:0.5 1:0.5 3:1 3:1 5:0.5 5:0.5 5:1 3:0.5 5:0.5 6:1.5 5:1.5 -:3"
    },
    {
      words: "The Thames runs thick and black beneath the city wharf",
      notes: "5:0.5 6:0.5 5:0.5 3:0.5 5:1 8:1 5:0.5 3:0.5 4:0.5 3:0.5 2:1 1:2 -:3"
    }
  ]
};

export const rooms = {
  lockup: { background: "water" },
  wharf_lane: { shape: "outdoors", background: "water" },
  fish_market: { shape: "large_hall", background: "wind" },
  salt_cellar: { background: "water" },
  gutting_shed: { shape: "large_hall", background: "hum" },
  smokehouse: { shape: "cave", background: "hum" },
  drying_loft: { shape: "large_hall", background: "wind" },
  monger_office: { background: "water" },
  river_stairs: { shape: "outdoors", background: "water" },
  mudflats: { shape: "outdoors", background: "water" },
  wrecked_barge: { shape: "cave", background: "water" },
  deep_sluice: { shape: "cave", background: "water" }
};
