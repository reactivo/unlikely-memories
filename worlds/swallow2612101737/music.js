// The music of "The Swallow Exam", shared by the world's languages (music has no words): the world's part (the default export), which the world
// file adds as one `add music`; and `rooms`, each room's own part, which becomes that room's `music`. Written by tools/world.mjs add from the hand-in.

export default {
  scale: "pentatonic-minor",
  instrument: "flute",
  tempo: 72,
  count: "lilt",
  phrases: [
    {
      words: "Small fishing boats bob on green water",
      notes: "1:1 2:0.5 4:1 3:0.5 5:1 4:0.5 5:1.5 5:1 4:0.5 3:1 2:0.5 4:1 3:0.5 2:1.5"
    },
    {
      words: "The one main street of Portinho",
      notes: "2:1 4:0.5 5:1 4:0.5 6:1.5 5:1 4:0.5 4:1 2:0.5 3:1 2:0.5 2:1 1:0.5 1:1.5"
    }
  ]
};

export const rooms = {
  street: { shape: "outdoors" },
  harbor: { shape: "outdoors", background: "water" },
  garden: { shape: "outdoors", background: "wind" },
  seafront_walk: { shape: "outdoors", background: "water" },
  pier: { shape: "outdoors", background: "water" }
};
