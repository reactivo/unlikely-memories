// The music of "Blizzard of Sixty-Nine", shared by the world's languages (music has no words): the world's part (the default export), which the world
// file adds as one `add music`; and `rooms`, each room's own part, which becomes that room's `music`. Written by tools/world.mjs add from the hand-in.

export default {
  scale: "phrygian-dominant",
  instrument: "lute",
  tempo: 68,
  count: "lilt",
  phrases: [
    {
      words: "A sudden blizzard has buried the campus",
      notes: "1:1 4:0.5 3:1 2:0.5 1:1 5:0.5 4:1 3:0.5"
    },
    { words: "under deep snowdrifts outside", notes: "2:1 3:0.5 5:1 4:0.5 3:1 2:0.5 3:1.5" },
    {
      words: "Frosted window panes rattle against the blizzard",
      notes: "3:1 6:0.5 5:1 4:0.5 3:0.5 4:0.5 5:0.5 4:1 2:0.5"
    },
    { words: "between silent dormitory doors", notes: "3:1 5:0.5 4:1 3:0.5 2:1 2:0.5 1:1.5" }
  ]
};

export const rooms = {
  dorm_room: { background: "wind" },
  dorm_hallway: { background: "wind" },
  common_lounge: { shape: "large_hall", background: "wind" },
  quad_walkway: { shape: "outdoors", background: "wind" },
  science_lobby: { shape: "large_hall", background: "hum" },
  lecture_hall: { shape: "large_hall" },
  boiler_room: { background: "hum" },
  library_foyer: { background: "wind" },
  reading_room: { shape: "large_hall", background: "wind" },
  campus_gate: { shape: "outdoors", background: "wind" },
  service_road: { shape: "outdoors", background: "wind" },
  ranger_station: { shape: "outdoors", background: "wind" },
  bus_shelter: { background: "wind" },
  highway_overpass: { shape: "outdoors", background: "wind" }
};
