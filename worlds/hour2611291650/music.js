// The music of "The Hour of Suds and Iron", shared by the world's languages (music has no words): the world's part (the default export), which the world
// file adds as one `add music`; and `rooms`, each room's own part, which becomes that room's `music`. Written by tools/world.mjs add from the hand-in.

export default {
  scale: "major",
  instrument: "bell",
  tempo: 54,
  count: "threes",
  phrases: [
    {
      words: "A low vaulted cellar under the municipal wash-house",
      notes: "1:1 2:1 3:1 5:2 3:1 4:1 3:1 2:1 3:1 4:1 5:1"
    },
    { words: "Lines of stiff sheets hang between zinc poles", notes: "6:2 5:1 4:2 3:1 2:2 3:1 1:3" }
  ]
};

export const rooms = {};
