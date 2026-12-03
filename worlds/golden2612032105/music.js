// The music of "The Golden Anniversary", shared by the world's languages (music has no words): the world's part (the default export), which the world
// file adds as one `add music`; and `rooms`, each room's own part, which becomes that room's `music`. Written by tools/world.mjs add from the hand-in.

export default {
  scale: "pentatonic-major",
  instrument: "soft_string",
  tempo: 48,
  count: "lilt",
  phrases: [
    { words: "standing in the quiet attic", notes: "1:1 2:0.5 3:1 2:0.5 3:1 4:0.5 3:1 2:0.5" },
    { words: "framing views of the front garden", notes: "3:1 4:0.5 5:1 6:0.5 5:1 4:0.5 3:1 2:0.5" },
    { words: "deep armchairs and a stone fireplace", notes: "3:1 2:0.5 3:1 2:0.5 2:0.5 3:1 2:0.5 1:1" }
  ]
};

export const rooms = {};
