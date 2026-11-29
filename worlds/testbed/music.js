// The music of "Testbed", shared by world.en.js and world.es.js, written the way the AI writes it (BRIEF.md §7b): the melody (the
// default export), which the world file adds as one `add music`; and `rooms`, each room's own part, which becomes that room's `music`.
// A world in two languages keeps its melody's `words` in the language the melody was written to: English, here. Like everything in the
// Testbed it is written to hold every mechanism: three phrases (so its visits are a phrase alone, a pair of neighbours and the whole),
// a rest, a step below home, half beats; and among the rooms every shape and every background. Read by js/melody.js with no note.
//
// The phrases are sung to three of the bible's lines: "Nothing here is a story." "Everything here works." "Each room is for one
// mechanism, and shows it once."

// ---- The melody (add music) ---------------------------------------------------------------------------------------------
export default {
  scale: "dorian",
  instrument: "piano",
  tempo: 56,
  count: "fours",
  phrases: [
    { words: "Nothing here is a story.", notes: "5:1 5:0.5 6:0.5 5:1 3:1 2:1 3:0.5 2:0.5 1:2" },
    { words: "Everything here works.", notes: "3:1 4:0.5 5:0.5 6:1.5 5:0.5 4:1 3:1 2:2" },
    { words: "Each room is for one mechanism, and shows it once.", notes: "5:0.5 4:0.5 3:0.5 2:0.5 1:1 -1:1 1:0.5 2:0.5 3:1 1:1.5 -:0.5" }
  ]
};

// ---- Each room's own part (its music): its shape and its background, where it is a different kind of place ----------------
// (Every other room is a small room with no background, the default.)
export const rooms = {
  "tb-lab": { shape: "small_room", background: "hum" },
  "tb-bar": { shape: "large_hall", background: "crowd" },
  "tb-vault": { shape: "large_hall" },
  "tb-bedroom": { shape: "through_wall" },
  "tb-yard": { shape: "outdoors", background: "wind" },
  "tb-roof": { shape: "outdoors", background: "wind" },
  "tb-lane": { shape: "outdoors", background: "rain" },
  "tb-pit": { shape: "cave" },
  "tb-cellar": { shape: "cave", background: "water" },
  "tb-sump": { shape: "underwater" },
  "tb-chute": { background: "fire" }
};
