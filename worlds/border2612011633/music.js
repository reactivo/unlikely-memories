// The music of "The Border at Night", shared by the world's languages (music has no words): the world's part (the default export), which the world
// file adds as one `add music`; and `rooms`, each room's own part, which becomes that room's `music`. Written by tools/world.mjs add from the hand-in.

export default {
  scale: "pentatonic-major",
  instrument: "harp",
  tempo: 54,
  count: "lilt",
  phrases: [
    {
      words: "Fog drifts across the wide asphalt square",
      notes: "1:1 2:0.5 3:1 2:0.5 1:1 2:0.5 3:1 5:0.5 6:1 5:0.5 3:1 2:0.5 3:1.5 -:1.5"
    },
    {
      words: "A small office strewn with ledgers and entry stamps",
      notes: "5:1 6:0.5 7:1 6:0.5 5:1 3:0.5 5:1 3:0.5 2:1 3:0.5 2:1 1:0.5 1:3"
    }
  ]
};

export const rooms = {
  waiting_room: { background: "wind" },
  customs_hall: { shape: "large_hall", background: "hum" },
  gate_plaza: { shape: "outdoors", background: "wind" },
  neutral_strip: { shape: "outdoors", background: "wind" },
  wooded_verge: { shape: "outdoors", background: "wind" },
  witch_clearing: { shape: "cave", background: "water" },
  far_checkpoint: { shape: "outdoors", background: "wind" }
};
