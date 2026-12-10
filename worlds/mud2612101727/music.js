// The music of "The Mud of Blackwood", shared by the world's languages (music has no words): the world's part (the default export), which the world
// file adds as one `add music`; and `rooms`, each room's own part, which becomes that room's `music`. Written by tools/world.mjs add from the hand-in.

export default {
  scale: "dorian",
  instrument: "soft_string",
  tempo: 48,
  count: "threes",
  phrases: [
    {
      words: "A week of rain has turned the shire roads",
      notes: "1:2 3:1 2:0.5 3:0.5 2:1 1:1 -:1 2:2 3:1 2:2"
    },
    {
      words: "Water drips down the mortar of the basement cell",
      notes: "4:2 5:1 4:0.5 3:0.5 2:1 -:1 3:1.5 2:0.5 2:1 1:3"
    }
  ]
};

export const rooms = { rainy_courtyard: { shape: "outdoors", background: "rain" } };
