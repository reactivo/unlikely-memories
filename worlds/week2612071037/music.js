// The music of "The Week of Rain", shared by the world's languages (music has no words): the world's part (the default export), which the world
// file adds as one `add music`; and `rooms`, each room's own part, which becomes that room's `music`. Written by tools/world.mjs add from the hand-in.

export default {
  scale: "dorian",
  instrument: "bell",
  tempo: 52,
  count: "lilt",
  phrases: [
    { words: "Rain has fallen on the old ground", notes: "1:1 2:0.5 3:1 2:0.5 4:1 3:0.5 2:1 3:0.5" },
    { words: "A small wooden hut by the fence", notes: "3:1 2:0.5 1:1 2:0.5 5:1 4:0.5 3:1 4:0.5" },
    { words: "small stone under a bare tree", notes: "4:1 3:0.5 2:0.5 3:1 2:0.5 3:0.5 1:2" }
  ]
};

export const rooms = {
  ref_hut: { background: "rain" },
  clubhouse: { background: "rain" },
  groundskeeper_shed: { background: "rain" },
  tea_room: { background: "rain" },
  pitch: { shape: "outdoors", background: "rain" },
  memorial_corner: { shape: "outdoors", background: "rain" },
  old_stand: { shape: "outdoors", background: "rain" }
};
