// The music of "La cuarentena de Valdeluz", shared by the world's languages (music has no words): the world's part (the default export), which the world
// file adds as one `add music`; and `rooms`, each room's own part, which becomes that room's `music`. Written by tools/world.mjs add from the hand-in.

export default {
  scale: "dorian",
  instrument: "bell",
  tempo: 52,
  count: "lilt",
  phrases: [
    {
      words: "Eres un visitante que llega a Valdeluz",
      notes: "1:1 2:0.5 3:1 4:0.5 5:1.5 6:1 5:0.5 4:1.5 3:1 2:0.5 4:1 5:0.5 5:1.5"
    },
    { words: "Una calle en silencio", notes: "3:1.5 5:1.5 6:1 8:0.5 6:1.5 5:1.5 3:1 2:0.5 2:1.5 1:1.5" }
  ]
};

export const rooms = { fuente: { background: "water" }, pinar: { shape: "outdoors", background: "wind" } };
