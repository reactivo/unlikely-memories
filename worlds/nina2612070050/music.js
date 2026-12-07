// The music of "La niña de los zapatos nuevos", shared by the world's languages (music has no words): the world's part (the default export), which the world
// file adds as one `add music`; and `rooms`, each room's own part, which becomes that room's `music`. Written by tools/world.mjs add from the hand-in.

export default {
  scale: "dorian",
  instrument: "harp",
  tempo: 58,
  count: "lilt",
  phrases: [
    {
      words: "Una calle empedrada, vacía y fría",
      notes: "1:1 3:0.5 4:1 3:0.5 5:1 4:0.5 3:1 2:0.5 2:1 3:0.5 4:1 5:0.5 3:1 4:0.5 5:1.5"
    },
    {
      words: "con olor a aceite y a hierro",
      notes: "5:1 4:0.5 3:1 2:0.5 1:1 2:0.5 3:1 4:0.5 6:1 5:0.5 4:1 3:0.5 3:1 2:0.5 1:1.5"
    }
  ]
};

export const rooms = {
  iglesia: { shape: "large_hall" },
  cripta: { shape: "cave" },
  cementerio: { shape: "outdoors" },
  gruta: { shape: "cave", background: "water" }
};
