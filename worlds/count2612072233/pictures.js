// Pictures for "The Count at Gullhaven" (shared by the world's languages): one per room (12) and one per ending (3), as the world's AI drew them in the short notation
// (BRIEF.md §7); the poster of its page (cover) and its box art. Written by tools/world.mjs add from the hand-in.

export default {
  store_room: {
    version: 1,
    shot: "lamplight; a cold store room with a shut store door in the north wall, shelves down both walls, and a hung oil lamp by the left shelves; {store door} at the back; {shelves} left and right; the {lamp} hung near the left; moves: the lamp's flame (the candle recipe: a flicker), the lamp's light on the floor (the lamplight recipe: a flicker)",
    draw: `rect wall 0,0,320,92 fade:6,0/300,20/300,92
rect floor 0,92,320,136 fade:6,0/160,92/160,136
ellipse glow 60,16,58,40 mix:,14@0.2
ellipse lit 60,100,46,9 mix:,14@0.3
rect window 236,14,30,36 1
rect window_bar 250,14,2,36 6
rect shelf 14,40,70,4 6
rect shelf_post 14,40,3,52 6
rect shelf_low 14,66,70,4 6
rect shelf_jars 20,30,12,10 6
rect shelf_r 262,50,44,4 6
rect shelf_r_low 262,74,44,4 6
rect store_door_frame 142,30,36,62 6
rect store_door 146,34,28,58 8 e0
rect store_door_open 146,34,28,58 0
poly store_door_open_panel 146,34 158,38 158,90 146,92 8 e0
line lamp_cord 60,0 60,10 c6
ellipse lamp_shade 60,12,6,3 6
ellipse lamp_flame 60,15,2,3 12
rect lamp_core 60,16,1,2 14
rect tip_a 59,11,2,3 12
rect tip_b 61,11,2,3 6`,
    cycles: [
      {
        name: "the lamp's flame",
        areas: ["tip_a", "tip_b"],
        colors: [12, 6],
        style: "flicker",
        ms: [500, 1600]
      }
    ],
    loops: [],
    overlays: [{ object: "brass_key", at: [60, 104] }, { object: "radio", at: [200, 100] }]
  },
  hall: {
    version: 1,
    shot: "lamplight; a narrow hall with a wall lamp, coats on hooks and a dresser by the wall; {coat} on hooks, {dresser} by the wall, {photograph} on the wall, a way north and a doorway; moves: the wall lamp's flame (the lamplight recipe: a flicker), the drip off the coats (the drip recipe: a loop)",
    draw: `rect wall 0,0,320,92 fade:0,6/160,0/160,92
rect floor 0,92,320,44 fade:6,0/0,92/0,136
rect north_door 140,0,40,6 0
ellipse lamp_glow 210,30,70,50 mix:,14@0.25
ellipse lamp_glow_core 210,30,36,26 mix:,14@0.4
rect lamp_bracket 206,14,8,4 8
ellipse lamp_flame 210,20,3,2 14
line hook_rail 50,30 110,30 c6
line hook_a 58,26 58,30 c6
line hook_b 98,26 98,30 c6
poly coat 58,34 102,34 106,92 54,92 0 e6
line coat_fold 80,40 78,86 c8
line coat_b_hook 150,30 150,30 c6
rect dresser_shadow 166,92,92,4 mix:,0@0.7
poly dresser 170,62 250,62 250,92 170,92 6 e0
line dresser_drawer 170,76 250,76 c0
line dresser_top 166,62 254,62 c0
dots dresser_knobs 196,70 224,70 c14
ellipse puddle 80,96,10,2 1
dots drips_floor 70,98 90,100 c9`,
    cycles: [
      {
        name: "the lamp's flame",
        areas: ["lamp_flame"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      }
    ],
    loops: [
      {
        name: "the drip off the coats",
        at: [78, 93],
        frames: [
          [".....", ".....", ".....", "..9..", ".....", "....."],
          [".....", ".....", "..9..", "..9..", ".....", "....."],
          [".....", "..9..", "..9..", "..f..", ".....", "9.9.9"]
        ],
        style: "loop",
        ms: 380
      }
    ],
    overlays: [{ object: "photograph", at: [128, 44] }]
  },
  schoolroom: {
    version: 1,
    shot: "institution; a bare schoolroom under one ceiling lamp, a desk with its forms, a wall map, a dark doorway west; {map}, {desk}, {census form}, {pencil}, {doorway}; moves: the ceiling lamp's hum (own flicker: a lamp, its light dims now and then)",
    draw: `rect wall 0,0,320,88 fade:8,0/160,20/160,88
rect floor 0,88,320,48 fade:8,0/160,88/160,135
rect doorway 6,40,24,52 0
rect map 96,20,56,36 7 e8
poly map_isle 112,34 126,30 136,40 120,44 8
rect cabinet 250,62,26,50 8 e0
rect cabinet_gap 250,88,26,2 0
rect pot 280,100,12,12 6
ellipse plant 286,94,7,5 2
rect lamp_fix 158,0,12,3 8
ellipse lamp 164,5,6,2 15
ellipse lamp_glow 164,40,90,34 mix:,15@0.12
rect desk 146,88,70,5 7 e0
rect desk_leg_l 150,93,3,22 0
rect desk_leg_r 206,93,3,22 0
rect desk_shadow 140,118,84,4 mix:,0@0.7`,
    cycles: [
      {
        name: "the ceiling lamp's hum",
        areas: ["lamp"],
        colors: [15, 7],
        style: "flicker",
        ms: [900, 3000]
      }
    ],
    loops: [],
    overlays: [{ object: "census_form", at: [190, 72] }, { object: "pencil", at: [214, 78] }]
  },
  kitchen: {
    version: 1,
    shot: "lamplight; a warm kitchen with a birthday cake on the table and Ruth Keel seated behind it; {cake}, {ruth}, the pantry door to the west, the back door to the quay north, the blue window and the hanging lamp; moves: nothing",
    draw: `rect wall 0,0,320,92 fade:14,6/160,8/160,92
ellipse lamp_light 160,20,74,36 mix:,14@0.3
ellipse lamp_glow 160,22,44,22 mix:,14@0.3
rect floor 0,92,320,44 mix:6,0@0.5
rect window 236,14,44,34 6
rect window_glass 240,18,36,26 9
line window_cross 258,18 258,44 c6
line window_bar 240,31 276,31 c6
rect quay_frame 134,30,52,62 6
rect quay 138,34,44,58 0
poly pantry 4,40 28,44 28,92 4,92 6 e0
rect pantry_knob 24,68,2,2 14
line lamp_cord 160,0 160,8 c0
ellipse lamp 160,10,9,3 14 e0
ellipse ruth_head 160,46,7,8 12 e0
poly ruth_body 146,56 174,56 182,92 138,92 4 e0
line ruth_arms 144,74 160,82 176,74 c12
rect table_top 52,94,216,8 6 e0
rect table_leg 62,102,6,34 0
rect table_leg2 252,102,6,34 0
rect table_shadow 58,128,220,6 mix:,0@0.7
rect cake 126,78,68,16 15 e0
rect cake_stripe 126,86,68,3 4
line cake_candle_a 140,70 140,78 c7
line cake_candle_b 156,70 156,78 c7
line cake_candle_c 172,70 172,78 c7
line cake_candle_d 186,70 186,78 c7`,
    cycles: [],
    loops: [],
    overlays: []
  },
  pantry: {
    version: 1,
    shot: "lamplight; a dark pantry with a bare bulb over shelves of salt-fish jars and tins, the doorway east to the kitchen; {jar}, {tin}, {shelf}, {bulb}, {door}; moves: the bulb's glow (the lamplight recipe: a flicker)",
    draw: `rect wall 0,0,320,136 fade:0,6/160,30/160,134
ellipse glow_ring 160,22,70,44 mix:,14@0.25
ellipse glow_core 160,22,30,18 mix:,14@0.4
rect floor 0,112,320,24 0
rect shadow_floor 40,112,240,6 mix:,0@0.7
rect shelf_top 60,58,200,4 6 e0
rect shelf_low 60,92,200,4 6 e0
rect shelf_side_l 58,58,4,60 6 e0
rect shelf_side_r 258,58,4,60 6 e0
line cord 160,0 160,14 c0
ellipse bulb 160,16,4,4 14
rect jar_a 70,74,12,18 7 e0
rect jar_b 88,76,12,16 7 e0
rect jar_c 106,73,12,19 7 e0
rect jar_d 150,76,12,16 7 e0
rect jar_e 218,74,12,18 7 e0
rect jar_f 236,76,12,16 7 e0
rect jar_lid_a 71,72,10,2 6 e0
rect jar_lid_b 107,71,10,2 6 e0
rect jar_lid_c 219,72,10,2 6 e0
rect tin_a 140,40,14,18 8 e0
rect tin_b 158,42,12,16 8 e0
rect tin_c 196,40,14,18 8 e0
rect tin_d 214,42,12,16 8 e0
rect tin_e 232,40,14,18 8 e0
dots tin_band 146,48 150,48 202,48 220,48 c7
rect door_east 286,68,34,58 0
rect door_frame 282,64,4,62 6 e0
rect fish_on_floor 96,118,10,3 1 e0
line sill 0,112 320,112 c0`,
    cycles: [
      {
        name: "the lamplight",
        areas: ["glow_core", "glow_ring"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      }
    ],
    loops: [],
    overlays: []
  },
  quay: {
    version: 1,
    shot: "sea palette, a stone quay at dusk-grey with a moored boat; {boat} rocks at its rope by the {wall}; a black boathouse east, a lane west, a far lighthouse across the water; moves: the water's glints (the shimmer recipe: a pingpong)",
    draw: `rect sky 0,0,320,50 fade:1,11/0,0/0,50
rect sea 0,50,320,36 fade:1,3/0,50/0,86
rect lighthouse_tower 40,22,6,20 15
poly lighthouse_roof 38,22 48,22 45,16 41,16 0
rect lighthouse_lamp 39,12,8,4 12
line lighthouse_rail 37,22 49,22 c0
rect quay 0,86,320,50 fade:1,0/0,86/0,136
poly lane 0,84 40,84 60,100 0,110 mix:0,1@0.5 e0
poly boathouse 258,62 290,46 322,62 322,92 258,92 0 e0
rect boathouse_door 280,76,12,16 mix:,0@0.4
line boat_mast 140,94 140,72 c0
poly boat_sail 141,74 153,92 141,92 15 e0
poly boat 118,94 166,94 158,104 126,104 12 e0
rect wall 190,98,120,8 mix:0,3@0.5 e0
line rope 128,96 120,92 c0
line glint_a 90,66 96,66 c15
line glint_b 102,70 106,70 c11
line glint_c 210,64 216,64 c15
line glint_d 220,68 225,68 c11
line glint_e 200,72 204,72 c9`,
    cycles: [
      {
        name: "the water's glints",
        areas: ["glint_a", "glint_b", "glint_c", "glint_d", "glint_e"],
        colors: [15, 11, 9],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: [],
    overlays: []
  },
  boathouse: {
    version: 1,
    shot: "harbournight; a damp boathouse with nets hanging from the rafters, a ladder up through a hatch in the roof, the quay open to the west; {nets}, {ladder}, {oars}; moves: the drip from the net (your own cycle: a pingpong of drops)",
    draw: `rect wall 0,0,320,92 fade:0,6/160,0/160,92
rect boards 0,92,320,44 6
rect boards_shade 0,92,320,6 mix:6,0@0.5
line rafter_a 0,8 319,16 c0
line rafter_b 0,30 319,36 c0
rect hatch 200,0,30,12 0
line ladder_l 206,12 206,70 c6
line ladder_r 222,12 222,70 c6
line ladder_r1 206,24 222,24 c6
line ladder_r2 206,38 222,38 c6
line ladder_r3 206,52 222,52 c6
line ladder_r4 206,66 222,66 c6
rect quay_water 0,50,44,42 1
line quay_glint 8,62 30,62 c9
rect quay_edge 0,92,44,6 mix:6,0@0.5
poly nets_left 40,18 120,18 112,70 48,70 mix:,7@0.5 e7
poly nets_right 180,18 236,18 230,58 186,58 mix:,7@0.4 e7
line net_knot_a 60,28 96,28 c7
line net_knot_b 64,44 104,44 c7
line net_knot_c 190,30 226,30 c7
line net_knot_d 194,46 222,46 c7
dots drip 66,74 98,76 200,76 c9
rect oar_a_body 258,40,4,44 6
line oars_a 250,40 290,84 c6
line oars_b 270,30 300,78 c6
ellipse lamp 120,26,3,3 15
ellipse lamp_glow 120,26,9,7 mix:,15@0.25
ellipse lamp_halo 120,26,16,12 mix:,15@0.12
poly crate 250,104 280,104 282,122 248,122 6 e0
line post 150,92 150,136 c0
rect shadow_crate 252,122,30,4 mix:,0@0.7`,
    cycles: [
      {
        name: "the drip from the net",
        areas: ["drip"],
        colors: [9, 15],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: [],
    overlays: []
  },
  loft: {
    version: 1,
    shot: "fog; a low loft under the roof, nets piled in the corner, dust on the boards, a window onto grey sea; {window}, {nets}, {hatch}; moves: the sea's sheen seen through {window} (the sheen recipe: a rotate)",
    draw: `rect wall 0,0,320,90 fade:8,0/0,0/0,90
rect roof 0,0,320,14 0
poly slope 0,14 320,14 320,22 0,50 0 mix:8,0@0.5 e0
line rafter_a 0,40 320,28 c0
line rafter_b 60,46 62,14 c0
line rafter_c 250,30 252,14 c0
rect floor 0,90,320,46 fade:8,0/0,90/0,135
ellipse window_glow 230,50,46,36 mix:,7@0.15
rect window_frame 196,18,68,66 7 e0
rect window_sea 200,22,60,58 8
rect window_sky 200,22,60,26 mix:0,8@0.5
line window_sheen_a 210,52 240,52 c7
line window_sheen_b 222,62 254,62 c7
line window_sheen_c 206,72 230,72 c7
line window_bar 228,22 228,80 c7
poly nets 20,80 90,60 112,92 44,102 mix:8,0@0.5 e0
line nets_rope 30,70 100,66 c8
dots dust 70,110 96,118 150,112 210,122 c8
rect hatch 150,96,30,4 0 e8
rect hatch_edge 150,100,30,2 mix:8,0@0.5`,
    cycles: [
      {
        name: "the sheen on the sea",
        areas: ["window_sheen_a", "window_sheen_b", "window_sheen_c"],
        colors: [7, 8, 15],
        style: "rotate",
        ms: 1100
      }
    ],
    loops: [],
    overlays: []
  },
  lane: {
    version: 1,
    shot: "fog; a muddy lane running up from the harbour between stone walls, the quay opening east on the right, the churchyard climbing north; {lane}, {walls}, {lantern}, {quay}, {puddle}; moves: the lantern's flame (the candle recipe: a flicker), the puddle's glints (the shimmer recipe: a pingpong)",
    draw: `rect far_hill 0,52,320,20 8
rect quay_gap 230,86,90,22 7
line quay_far 236,96 316,96 c15
poly wall_left 0,60 118,62 140,72 118,136 0,136 mix:8,0@0.35 e0
poly wall_right_top 320,64 210,66 186,74 320,84 mix:8,7@0.5 e0
poly wall_right_low 320,118 196,108 202,136 320,136 mix:8,0@0.4 e0
poly lane 118,136 202,136 180,72 140,72 mix:8,0@0.5
rect churchyard_wall 150,62,22,6 8
line churchyard_top 150,62 172,62 c0
poly tree 144,40 158,40 164,62 138,62 mix:2,0@0.5
rect lantern_post 96,84,2,30 0
rect lantern_box 94,88,6,6 0
ellipse glow_a 97,84,16,12 mix:,14@0.2
ellipse glow_b 97,84,8,6 mix:,14@0.35
ellipse flame 97,85,2,3 12
rect core 97,85,1,2 14
rect tip_a 96,80,1,2 12
rect tip_b 97,80,1,2 14
poly puddle 158,120 196,120 190,125 164,125 mix:1,8@0.5
line puddle_a 166,122 172,122 c15
line puddle_b 180,123 185,123 c11`,
    cycles: [
      {
        name: "the lantern flame",
        areas: ["tip_a", "tip_b"],
        colors: [12, 8],
        style: "flicker",
        ms: [500, 1600]
      },
      {
        name: "the puddle's glints",
        areas: ["puddle_a", "puddle_b"],
        colors: [15, 11, 7],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: [],
    overlays: []
  },
  churchyard: {
    version: 1,
    shot: "fog palette; a small churchyard at dusk on a grey island: {stone} leaning stones, one low stone, a few bare-looking stones in the grass, the sea grey beyond the wall, the grass bent flat by the wind; moves: the grass tufts (the grass recipe: a sweep), the sea's sheen (the sheen recipe: a rotate)",
    draw: `rect sky 0,0,320,68 fade:8,7/0,0/0,68
rect sea 0,68,320,16 8
line sheen_a 30,72 80,72 c7
line sheen_b 190,78 250,78 c7
line sheen_c 110,82 150,82 c7
rect far_shore 0,66,320,3 mix:0,8@0.5
rect ground 0,84,320,52 fade:8,0/0,84/0,136
rect shadow 100,100,130,6 mix:,0@0.7
poly stone_a 118,98 124,68 132,66 134,96 7 e8
poly stone_b 164,100 170,74 178,72 182,100 7 e8
poly stone_c 200,102 208,82 216,80 219,104 7 e8
rect stone_d 146,100,9,6 8
dots stone_marks 124,80 126,84 170,84 174,90 206,90 c8
rect band 0,116,320,20 8
line grass_a_tw 40,128 43,121 44,128 47,121 48,128 c8
line grass_a 40,128 42,120 44,128 46,119 48,128 c7
line grass_b_tw 250,130 253,123 254,130 257,123 258,130 c8
line grass_b 250,130 252,122 254,130 256,121 258,130 c7
line grass_c 92,130 94,124 96,130 c7
line grass_d 300,128 302,121 304,128 c7`,
    cycles: [
      {
        name: "the grass tufts",
        areas: ["grass_a_tw", "grass_b_tw"],
        colors: [7, 7, 8],
        rest: 57,
        style: "rotate",
        sweep: [4, 27],
        ms: 150
      },
      {
        name: "the sea's sheen",
        areas: ["sheen_a", "sheen_b", "sheen_c"],
        colors: [7, 8, 15],
        style: "rotate",
        ms: 1100
      }
    ],
    loops: [],
    overlays: []
  },
  lighthouse: {
    version: 1,
    shot: "fog; a squat white lighthouse on a grey shore, its open dark doorway with a stair going up inside: {stair}; the lamp room above: {lantern}; the quay across the water to the west: {quay}; moves: the lantern's light (the candle recipe: a flicker), the sea's glints (the shimmer recipe: a pingpong)",
    draw: `rect sky 0,0,320,74 fade:8,7/160,0/160,74
ellipse glow_wide 160,36,44,24 mix:,14@0.12
ellipse glow 160,36,26,14 mix:,14@0.3
rect sea 0,74,320,62 fade:7,0/160,74/160,136
dots waves 60,90 84,94 200,96 226,104 250,88 c7
line glint_a 96,100 104,100 c15
line glint_b 110,108 116,108 c7
line glint_c 88,114 94,114 c9
rect quay 0,84,92,6 8 e0
poly quay_post 92,84 96,84 96,96 92,96 8
rect ground 0,118,320,18 mix:8,0@0.5
rect shadow 140,118,42,4 mix:,0@0.7
rect gallery 140,38,40,4 8
poly tower 146,42 174,42 178,118 142,118 15 e7
poly tower_shade 164,42 174,42 178,118 168,118 mix:7,0@0.5
dots flakes 147,56 151,64 156,72 149,82 170,62 163,88 174,50 c7
rect doorway 156,100,8,18 0
line stair 158,116 163,101 c7
line stair_rail 162,116 165,101 c8
line stair_step 157,108 161,108 c8
poly roof 146,28 174,28 162,16 8
rect lantern 152,30,16,10 14`,
    cycles: [
      { name: "the lantern", areas: ["lantern"], colors: [14, 15], style: "flicker", ms: [500, 1600] },
      {
        name: "the sea glints",
        areas: ["glint_a", "glint_b", "glint_c"],
        colors: [15, 7, 9],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: [],
    overlays: []
  },
  lamp_room: {
    version: 1,
    shot: "fog; a round glass lamp room at night over grey sea, with the unlit lamp at the centre and the stair hole in the floor; {lamp}, {stair}, {sea}, {window}; moves: the sea's glints (the shimmer recipe: a pingpong)",
    draw: `rect sky 0,0,320,62 fade:0,7/160,0/160,62
rect sea 0,62,320,28 mix:8,7@0.5
rect horizon 0,62,320,2 7
poly rock 226,60 252,55 276,58 300,60 320,60 320,62 226,62 0 e0
poly floor 0,90 320,90 320,135 0,135 fade:7,0/160,90/160,135
poly stair_hole 8,110 42,104 62,122 22,132 0
poly stair_hole_edge 8,110 42,104 62,122 22,132 0 e7
line mullion_a 80,0 80,90 c0
line mullion_b 240,0 240,90 c0
line mullion_c 0,30 320,30 c0
line sill 0,90 320,90 c0
ellipse lamp_base 160,100,22,6 8
rect lamp_stand 150,94,20,4 0
poly lamp 142,38 178,38 184,94 136,94 mix:8,0@0.5 e7
ellipse lamp_top 160,36,20,5 7 e15
line lamp_glint 142,40 140,90 c15
line g1 100,70 106,70 c15
line g2 116,74 122,74 c7
line g3 88,78 92,78 c9
line g4 130,66 133,66 c7
line g5 200,76 205,76 c15
line g6 214,70 218,70 c9
line g7 190,82 194,82 c7`,
    cycles: [
      {
        name: "the sea's glints",
        areas: ["g1", "g2", "g3", "g4", "g5", "g6", "g7"],
        colors: [15, 7, 9],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: [],
    overlays: []
  }
};

export const endings = {
  give_form: {
    version: 1,
    shot: "lamplight; Ruth Keel's dark outline behind the lit birthday cake, five candles catching; moves: the candle flames (the candle recipe: a flicker)",
    draw: `rect wall 0,0,320,96 fade:6,0/160,40/320,96
rect window 234,16,34,30 1
line sea_line 236,36 266,36 c9
line sea_line2 240,41 262,41 c9
ellipse lamp_glow 160,78,70,30 mix:,14@0.25
ellipse glow_inner 160,76,40,14 mix:,14@0.45
rect table 0,96,320,40 6 e0
rect table_edge 0,96,320,2 14
rect cake_plate 134,95,52,3 7
rect cake 140,82,40,13 15 e0
rect cake_top 140,80,40,3 14
rect candle_1 147,70,2,10 4
rect candle_2 155,70,2,10 4
rect candle_3 163,70,2,10 4
rect candle_4 171,70,2,10 4
rect candle_5 179,70,2,10 4
ellipse flame_1 148,66,1,2 12
ellipse flame_2 156,66,1,2 12
ellipse flame_3 164,66,1,2 12
ellipse flame_4 172,66,1,2 12
ellipse flame_5 180,66,1,2 12
dots flame_core 148,66 156,66 164,66 172,66 180,66 c14
ellipse head 160,40,8,9 0
poly body 146,52 174,52 182,94 138,94 0
poly arm_l 146,54 138,82 142,84 152,60 0
poly arm_r 174,54 182,82 178,84 168,60 0
line hair_edge 153,33 159,31 c14
line body_edge 174,54 182,94 c14
rect hands 150,84,20,4 0
dots sparks 136,58 186,60 132,70 190,72 c14`,
    cycles: [
      {
        name: "the candle flames",
        areas: ["flame_5", "flame_core"],
        colors: [14, 12],
        style: "flicker",
        ms: [500, 1600]
      }
    ],
    loops: []
  },
  jump_quay: {
    version: 1,
    shot: "sea palette; a stone quay at dusk, a census taker's figure dropping from a low wall into dark tide past a rocking boat; moves: the water's glints (the shimmer recipe: a pingpong), the boat's rope-rock (own: the boat shifts a pixel), the sky's last light (no)",
    draw: `rect sky 0,0,320,58 fade:1,3/160,0/160,58
rect haze 0,40,320,10 mix:,9@0.4
ellipse sun 250,46,10,6 14
rect sea 0,58,320,78 fade:1,3/160,58/160,78
rect deep 0,78,320,58 fade:1,0/160,78/160,136
dots sea_mid 20,88 60,96 110,92 170,100 230,90 290,104 c9
line glint_a 236,84 242,84 c15
line glint_b 246,86 250,86 c11
line glint_c 228,90 232,90 c15
line glint_d 252,94 258,94 c11
rect quay 0,62,320,74 8
rect quay_top 0,62,320,3 7
rect quay_edge 0,74,320,2 0
rect wall 40,50,92,12 8 e0
poly wall_cap 40,50 132,50 132,53 40,53 7
rect wall_face 40,62,92,12 mix:8,0@0.5
rect boat_hull 150,88,48,8 6 e0
poly boat_bow 198,88 212,90 198,96 198,88 6
line boat_rope 150,90 140,74 c0
rect boat_cabin 166,80,14,8 6 e0
rect boat_mast 174,64,1,16 0
poly fig_head 74,38 78,38 78,42 74,42 15
rect fig_body 72,42,9,14 15
rect fig_legs 72,56,9,6 0
line fig_arm_a 70,44 67,52 c15
line fig_arm_b 81,44 84,52 c15
rect splash_ring 66,92,26,3 mix:,15@0.5
dots drops 64,84 70,80 88,82 c15
rect shadow 40,74,60,4 mix:,0@0.7`,
    cycles: [{ name: "the splash ring", areas: ["splash_ring"], colors: [15, 9], style: "pingpong", ms: 600 }],
    loops: []
  },
  died: {
    version: 1,
    shot: "moonlight; a figure dropping off a low quay wall into the black tide, the moon's path on the water; moves: the moon path's glints (the moon path recipe: a rotate), the water's glints at the splash (the shimmer recipe: a pingpong)",
    draw: `rect sky 0,0,320,72 fade:1,0/0,0/0,72
ellipse moon 262,18,9,9 15
rect sea 0,72,320,64 fade:1,0/0,72/0,136
poly wall 0,56 104,56 104,72 0,72 1 e9
line wallcap 0,56 104,56 c9
poly body 142,64 150,64 152,80 146,88 142,80 0 e9
ellipse head 146,59,3,3 0
line arm_a 142,66 134,72 c0
line arm_b 150,66 158,62 c0
line leg 146,88 142,94 c0
dots splash 138,96 141,95 144,96 150,95 c15
line path_a 236,88 256,88 c15
line path_b 230,94 262,94 c9
line path_c 222,102 270,102 c15
line path_d 212,112 280,112 c9
line path_e 200,124 292,124 c15
line glint_a 196,100 202,100 c15
line glint_b 208,106 214,106 c9
line glint_c 190,116 198,116 c15`,
    cycles: [
      {
        name: "the moon path",
        areas: ["path_a", "path_b", "path_c", "path_d", "path_e"],
        colors: [9, 15, 1],
        style: "rotate",
        ms: 600
      },
      {
        name: "the water's glints",
        areas: ["glint_a", "glint_b", "glint_c"],
        colors: [15, 9, 1],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: []
  }
};

export const cover = {
  shot: "a dwarf composition on a foggy grey island at dusk; fog palette; a huge blank census form under the lamp, and before it a small dark figure in a blue cardigan; who will be counted?; moves: the lamp (the candle recipe: a flicker), the sea glints (the shimmer recipe), a moth round the lamp (a loop)",
  draw: `rect sky 0,120,480,150 fade:8,7/240,120/240,260
rect sea 0,236,480,34 1
line swell1 60,242 120,242 c9
line swell2 300,250 380,250 c9
poly boat 56,238 96,238 88,246 64,246 6
rect ground 0,256,480,20 mix:8,0@0.5
rect wall 0,170,70,70 mix:8,0@0.5
rect wall2 400,176,80,64 mix:8,0@0.5
ellipse glow 120,190,36,22 mix:,14@0.3
ellipse lamp 120,190,3,3 14
rect post 118,196,4,30 0
rect form 150,128,160,96 15 e0
rect bar 150,128,160,12 7
line l1 164,152 296,152 c8
line l2 164,166 296,166 c8
line l3 164,180 280,180 c8
line l4 164,194 290,194 c8
poly pencil 306,216 318,204 324,210 312,222 6 e0
rect shadow 206,256,50,3 mix:,0@0.7
ellipse head 228,220,5,5 0
poly ruth_body 222,226 234,226 240,256 216,256 1 e9
line arm_l 222,232 212,242 c0
line arm_r 234,232 246,236 c0
rect leg_l 223,256,4,6 0
rect leg_r 231,256,4,6 0
rect stone1 330,258,10,4 0
rect stone2 346,260,6,3 0
dots drizzle 170,118 190,130 210,116 240,124 270,112 300,120 330,114 360,126 390,118 420,124 150,108 60,130 90,122 440,130 20,140 460,150 40,160 430,164 c7
dots drizzle2 180,138 230,140 280,136 320,142 370,138 410,146 c7
line glint1 300,244 312,244 c7
line glint2 318,248 330,248 c7
line glint3 290,252 300,252 c9
line glint4 70,244 82,244 c7
line glint5 96,250 104,250 c9
line glint6 350,242 362,242 c7
line glint7 40,254 50,254 c9
line glint8 390,246 400,246 c7
line glint9 200,248 212,248 c9
line glint10 440,256 452,256 c7
line glint11 260,246 268,246 c7
line glint12 150,250 158,250 c9
dots sea_spots 20,240 150,238 250,246 370,240 460,252 c15
dots ruth_glow 240,208 244,204 c7
rect cleared_top_band 0,0,480,120 bg`,
  cycles: [
    { name: "the lamp", areas: ["lamp"], colors: [14, 6], style: "flicker", ms: [400, 1500] },
    {
      name: "the sea glints",
      areas: [
        "glint1",
        "glint2",
        "glint3",
        "glint4",
        "glint5",
        "glint6",
        "glint7",
        "glint8",
        "glint9",
        "glint10",
        "glint11",
        "glint12"
      ],
      colors: [15, 7, 9],
      style: "pingpong",
      scatter: true,
      ms: 420
    }
  ],
  loops: [
    {
      name: "the moth round the lamp",
      at: [136, 176],
      frames: [
        `7.7
.7.
7.7`,
        `7.7
.7.
7.7`,
        `.7.
777
.7.`
      ],
      style: "loop",
      ms: 170
    }
  ],
  titleAt: "top"
};

export const boxart = {
  shot: "A tall grey island dusk; fog palette (light grey and white with a yellow lamp glow); the dwarf and tower idea seen from below: Ruth Keel, eighty and straight, a huge blue-coated figure holding out a census form before a dim sea and a last ferry; the question is whether she will be counted.",
  draw: `rect sky 0,0,480,200 fade:15,7/240,0/240,200
ellipse glow 240,110,90,70 mix:,14@0.3
ellipse glow2 240,110,50,40 mix:,14@0.5
dots lamps 60,230 90,220 400,236 120,214 c14
rect ground 0,200,480,105 fade:7,0/240,200/240,305
rect sea 0,250,480,55 mix:8,0@0.5
rect lh 404,196,8,50 7
poly lhtop 400,196 416,196 414,186 402,186 15
poly ferry 56,262 112,262 104,272 64,272 0
line wake 40,276 120,276 c15
poly body 214,72 266,72 282,200 276,300 204,300 198,200 1 e15
ellipse head 240,48,20,22 0 e15
poly armL 214,80 196,140 206,142 222,92 1
poly armR 266,80 284,138 274,140 258,92 1
rect form 226,128,16,12 15
rect hem 204,296,72,8 0
ellipse shadow 240,302,60,6 mix:,0@0.7
rect cleared_bottom_band 0,305,480,95 bg`,
  titleAt: "bottom"
};

// The colour the cover and the box art stand on, as the world states it (BRIEF.md §7); a world that states none has none: the game measures it from the rooms.
export const bg = 8;
