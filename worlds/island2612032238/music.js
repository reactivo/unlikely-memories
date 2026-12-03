// The music of "The Island Lamp", shared by the world's languages (music has no words): the world's part (the default export), which the world
// file adds as one `add music`; and `rooms`, each room's own part, which becomes that room's `music`. Written by tools/world.mjs add from the hand-in.

export default {
  scale: "pentatonic-major",
  instrument: "flute",
  tempo: 58,
  count: "threes",
  phrases: [
    {
      words: "A narrow lane going down toward the sea",
      notes: "1:1 2:1 3:1 2:1 3:1 5:1 3:1 2:1 3:1 4:1 5:2"
    },
    {
      words: "You are Tam, a boy with a lame leg",
      notes: "3:1 2:1 1:1 2:1 3:1 4:1 5:1 6:1 5:1 3:1 1:2"
    }
  ]
};

export const rooms = {
  lane: { shape: "outdoors", background: "wind" },
  bridge: { shape: "outdoors", background: "water" },
  island_shore: { shape: "outdoors", background: "water" },
  garden: { shape: "outdoors", background: "wind" },
  orchard: { shape: "outdoors", background: "wind" }
};
