// Pictures for "The Tailor's Last Suit" (shared by the world's languages): one per room (17) and one per ending (3), as the world's AI drew them in the short notation
// (BRIEF.md §7); the poster of its page (cover) and its box art. Written by tools/world.mjs add from the hand-in.

export default {
  fitting_room: {
    version: 1,
    shot: "lamplight; a small hot fitting room with a closed shop door in the north wall, a tall {mirror} in the west corner, a {pin cushion} on the east wall, and a worn plank floor; {shop door}, {mirror}, {pin cushion}; moves: nothing",
    draw: `rect wall 0,0,320,96 6
line wall_plank_a 0,24 319,24 c14
line wall_plank_b 0,56 319,56 c14
line wall_plank_c 0,80 319,80 c14
dots wall_grain 20,10 60,40 110,70 200,12 250,60 300,30 c14
rect floor 0,96,320,40 6
line floor_board_a 0,108 319,108 c14
line floor_board_b 0,122 319,122 c14
rect floor_shadow 0,96,320,3 0
rect wall_glow 0,40,320,20 14
rect floor_lit 60,100,200,14 14
rect frame_wall 118,24,84,8 6
rect shop_door 130,30,60,66 4 e0
rect shop_door_panel_top 138,38,44,22 12
rect shop_door_panel_low 138,66,44,22 12
rect shop_door_knob 180,62,3,3 14
rect shop_door_open_gap 130,30,60,66 0
poly shop_door_open_leaf 130,30 142,24 142,102 130,96 4 e0
rect shop_door_open_glow 150,44,30,40 8
rect mirror_glass 22,40,26,48 9
line mirror_glint_a 26,44 36,44 c15
line mirror_glint_b 28,80 40,80 c15
rect mirror_stand 30,92,10,4 6
ellipse pin_cushion_shadow 280,58,9,3 0
ellipse pin_cushion 280,52,8,5 4
dots pin_cushion_pins 275,50 283,49 287,52 c15`,
    cycles: [],
    loops: [],
    overlays: [{ object: "brass_key", at: [200, 104] }, { object: "radio", at: [40, 100] }]
  },
  shop_floor: {
    version: 1,
    shot: "noon; a long shop floor with cloth-bolt shelves on both walls, a wooden counter down the left, and a dark arch to the north; {shelves}, {bolts}, {counter}, {floor}, {arch}; moves: nothing",
    draw: `rect wall 0,0,320,80 14
rect ceiling 0,0,320,12 6
line ceiling_beams 0,6 320,6 c0
rect shelves_left 0,24,84,48 6
rect bolt_l1 4,28,14,10 12
rect bolt_l2 20,28,14,10 9
rect bolt_l3 36,28,14,10 2
rect bolt_l4 52,28,14,10 13
rect bolt_l5 68,28,12,10 3
rect bolt_l6 4,44,14,10 15
rect bolt_l7 20,44,14,10 12
rect bolt_l8 36,44,14,10 14
rect bolt_l9 52,44,14,10 5
rect bolt_l10 68,44,12,10 9
line shelf_l_rail 0,36 84,36 c0
rect shelves_right 236,24,84,48 6
rect bolt_r1 240,28,14,10 2
rect bolt_r2 256,28,14,10 12
rect bolt_r3 272,28,14,10 15
rect bolt_r4 288,28,14,10 9
rect bolt_r5 304,28,12,10 13
rect bolt_r6 240,44,14,10 3
rect bolt_r7 256,44,14,10 14
rect bolt_r8 272,44,14,10 4
rect bolt_r9 288,44,14,10 10
rect bolt_r10 304,44,12,10 5
line shelf_r_rail 236,36 320,36 c0
rect arch 140,30,40,38 8
poly arch_top 136,30 184,30 172,22 148,22 6 e0
rect floor 0,80,320,56 6
line floor_seam_a 0,96 320,96 c14
line floor_seam_b 0,112 320,112 c14
rect counter_front 20,70,120,40 6
rect counter_top 16,66,128,6 14 e6
line counter_grain 30,80 130,80 c0
rect counter_bolt 40,58,18,8 12`
  },
  workroom: {
    version: 1,
    shot: "noon; a hot sewing workroom with a sun-lit floor; {old coat} on its rack by the wall, {table} with a dress form beside it, the doors to the north, east and west; moves: the dust in the sunbeam (the dust in a sunbeam recipe: a pingpong)",
    draw: `rect wall_top 0,0,320,62 14
rect wall_low 0,62,320,40 6
rect floor 0,102,320,34 6
line floor_seam_a 0,112 320,112 c4
line floor_seam_b 0,122 320,122 c4
rect skirting 0,100,320,3 4
rect window 196,14,40,44 9
rect window_frame 194,12,44,48 0
rect window_mullion 214,14,3,44 0
rect window_bar 196,34,40,3 0
rect door_n 146,4,28,20 4
rect door_n_frame 144,2,32,3 6
poly door_e 300,56 320,50 320,104 300,104 4
rect door_e_frame 298,54,3,52 6
poly door_w 0,50 20,56 20,104 0,104 4
rect door_w_frame 19,54,3,52 6
poly sun_patch 190,102 262,102 286,120 200,120 14
poly sun_glow 180,62 240,62 250,102 182,102 14
rect rack_pole 58,30,3,72 6
rect rack_arm 46,30,28,3 6
rect rack_foot 50,102,20,3 6
poly old_coat_body 46,46 74,46 82,94 40,94 8 e0
poly old_coat_collar 52,44 68,44 66,52 54,52 7
line old_coat_lining 52,60 56,90 64,88 70,62 c7
line old_coat_seam 60,50 60,92 c0
rect old_coat_hem 40,94,42,3 0
dots old_coat_sag 48,80 66,84 72,76 c7
rect table_top 150,88,62,6 6
rect table_top_edge 150,94,62,2 14
rect table_leg_a 154,96,4,24 8
rect table_leg_b 200,96,4,24 8
ellipse form_head 250,60,5,5 7
rect form_neck 248,65,4,4 7
poly form_body 238,69 262,69 268,100 232,100 7 e8
rect form_base 230,100,40,4 8
rect cloth_bolt 110,96,22,8 15
rect bolt_edge 110,103,22,2 14
line chalk_line 92,104 120,104 c15
dots dust 196,20 210,40 224,28 236,60 246,90 258,70 270,100 200,70 232,52 214,96 c6
rect shelf 4,68,36,3 6
dots shelf_tins 10,62 18,62 28,62 c8`,
    cycles: [
      {
        name: "the dust in the sunbeam",
        areas: ["dust"],
        colors: [6, 6, 6, 14, 15],
        style: "pingpong",
        scatter: true,
        ms: 380
      }
    ],
    loops: [],
    overlays: [{ object: "needle", at: [168, 80] }]
  },
  shop_front: {
    version: 1,
    shot: "lamplight; the shop front: a brown wall with a dim yellow glow round a white-painted {window}, a sill, and the {floor} below; {window}, {glow}, {floor}; moves: the dust in the glow (the dust recipe: a pingpong)",
    draw: `rect wall 0,0,320,136 6
line plank_a 0,30 320,30 c8
line plank_b 0,64 320,64 c8
line plank_c 0,92 320,92 c8
ellipse glow 160,62,120,72 14
rect window 96,24,128,72 15 e0
line window_bar 160,24 160,96 c7
line window_crack 120,40 126,56 c7
line sill 88,98 232,98 c0
rect floor 0,100,320,36 6
line floor_a 0,108 320,108 c0
line floor_b 0,118 320,118 c0
line floor_mark_a 40,112 70,112 c4
line floor_mark_b 240,122 268,122 c4
dots motes 104,34 118,28 132,44 148,30 170,38 186,26 202,48 218,34 140,52 196,56 c14`,
    cycles: [
      {
        name: "the dust in the glow",
        areas: ["motes"],
        colors: [14, 15],
        style: "pingpong",
        scatter: true,
        ms: 380
      }
    ],
    loops: [],
    overlays: []
  },
  back_hall: {
    version: 1,
    shot: "lamplight; a narrow back hall with a stopped tall clock on the north wall, a staircase rising to the right, a candle on a small table lighting the floor; {clock}, {stairs}, {candle}, {table}, {floor}, {doors}; moves: the candle's flame (the candle recipe: a flicker), the candle's light on the floor (the candle recipe's lit patch: flickers with the flame)",
    draw: `rect wall 0,0,320,96 6
rect wall_top 0,0,320,12 14
line wall_crack_a 20,40 26,52 c0
line wall_crack_b 280,30 286,44 c0
rect floor 0,96,320,40 6
line plank_a 0,108 320,108 c0
line plank_b 0,121 320,121 c0
line plank_c 150,96 140,108 c0
line plank_d 230,108 236,121 c0
rect west_frame 12,38,32,58 14 e0
rect west_gap 16,42,24,54 0
rect north_frame 116,28,30,54 14 e0
rect north_gap 120,32,22,50 0
rect east_frame 276,38,32,58 14 e0
rect east_gap 280,42,24,54 0
ellipse candle_glow 81,88,28,10 14
poly trap 36,118 92,118 98,130 30,130 8 e0
rect clock 150,18,20,78 6 e0
ellipse clock_face 160,34,6,6 14 e0
line clock_hand_a 160,34 160,28 c0
line clock_hand_b 160,34 164,34 c0
line clock_base 150,94 170,94 c0
poly stairs 206,96 250,58 270,58 270,64 254,64 214,96 6 e0
line stair_rise_a 214,96 258,64 c0
line stair_rise_b 226,96 266,64 c0
rect table 60,92,44,4 6 e0
rect table_leg 64,96,3,20 0
rect table_leg2 98,96,3,20 0
rect candle 79,78,4,14 15 e0
ellipse candle_flame 81,74,3,4 12
rect candle_tip_a 79,68,2,4 12
rect candle_tip_b 81,68,2,4 6
rect shadow_under_table 56,116,52,4 0`,
    cycles: [
      {
        name: "the candle's flame",
        areas: ["candle_tip_a", "candle_tip_b"],
        colors: [12, 6],
        style: "flicker",
        ms: [500, 1600]
      }
    ],
    loops: [],
    overlays: []
  },
  kitchen: {
    version: 1,
    shot: "noon; a sweltering kitchen with a cold black range on the left, a window of light on the right, and a table in the middle; {letter} lies on the table; {ada} stands at the table's far side in the heat; moves: nothing (the sunlit window and the patch on the floor hold still)",
    draw: `rect wall 0,0,320,92 14
line wall_t1 0,28 319,28 c6
line wall_t2 0,60 319,60 c6
line wall_t3 0,80 319,80 c6
rect wall_low 0,80,320,12 6
rect floor 0,92,320,44 6
line floor_t1 0,104 319,104 c14
line floor_t2 0,118 319,118 c14
rect window 200,14,44,44 0
rect window_glass 204,18,36,36 9
line window_bar 222,18 222,54 c0
line window_bar2 204,36 240,36 c0
rect sill 196,58,52,4 15
rect shelf 120,40,60,3 6
rect jar1 126,30,8,10 15
rect jar2 140,32,8,8 11
rect range 40,58,60,38 8
rect range_top 40,56,60,4 0
rect range_oven 52,74,36,16 0
line range_knob 46,64 90,64 c15
rect range_leg 42,96,4,4 0
rect range_leg2 94,96,4,4 0
rect sun_patch 190,92,60,6 14
poly sun_floor 196,98 258,98 270,118 184,118 14
rect table_top 120,100,100,5 14
rect table_edge 120,105,100,2 6
rect table_leg 126,107,4,16 6
rect table_leg2 212,107,4,16 6
rect table_shadow 122,123,104,3 0
ellipse ada_shadow 160,120,14,3 0`,
    cycles: [],
    loops: [],
    overlays: [{ object: "letter", at: [178, 84] }, { object: "ada", at: [160, 118], tall: 100 }]
  },
  dining_room: {
    version: 1,
    shot: "lamplight; a dim dining room with the curtains drawn, a long table with a candle, pushed-back chairs, a doorway west; {table} {candle} {chairs} {curtains} {doorway} {floor}; moves: the candle's flame (the candle recipe: a flicker), Ada Pell standing by the table (overlay, no cycle)",
    draw: `rect wall 0,0,320,92 6
dots wall_joints 16,20 16,44 16,68 60,20 60,44 60,68 104,20 104,44 104,68 148,20 148,44 148,68 192,20 192,44 192,68 236,20 236,44 236,68 280,20 280,44 280,68 c0
line wall_crack_a 40,30 44,36 42,44 c0
line wall_crack_b 170,50 174,56 172,64 c0
rect window_glow 228,10,64,68 14
rect window 232,14,56,60 1
line window_bar 260,14 260,74 c9
line window_bar2 232,44 288,44 c9
poly curtain_left 226,8 250,8 258,76 226,76 4 e0
poly curtain_right 266,8 294,8 294,76 262,76 4 e0
line curtain_fold_a 236,14 240,70 c12
line curtain_fold_b 280,14 284,70 c12
rect pelmet 222,4,80,6 0
rect back_door 0,28,26,64 0
rect door_frame 0,24,30,4 6
rect door_side 26,28,4,64 14
rect floor_far 0,92,320,12 14
rect floor_mid 0,104,320,14 6
line floor_plank_a 20,108 60,108 c0
line floor_plank_b 130,110 180,110 c0
line floor_plank_c 250,106 300,106 c0
rect floor_near 0,118,320,18 4
line floor_board_a 40,124 110,124 c6
line floor_board_b 190,128 270,128 c6
poly table_top 56,80 264,80 278,92 42,92 14 e0
rect table_side 42,92,236,12 6 e0
rect leg_a 52,104,6,22 0
rect leg_b 262,104,6,22 0
rect table_light 60,96,200,4 14
rect chair_a 74,58,12,24 6 e0
rect chair_a_seat 70,80,20,4 6 e0
rect chair_b 206,56,12,26 6 e0
rect chair_b_seat 202,80,20,4 6 e0
rect chair_c 262,62,10,20 6 e0
rect candle 150,66,4,14 15
rect candle_drip 151,72,2,4 7
ellipse candle_glow 152,64,12,8 14
ellipse candle_flame 152,62,2,3 12
line candle_core 152,62 152,64 c14
rect candle_tip_l 150,57,2,3 12
rect candle_tip_r 152,57,2,3 6
rect bowl 198,76,14,4 6 e0
ellipse plate 120,86,10,2 15
rect jug 228,70,6,10 9 e0
line wall_shadow_a 0,92 320,92 c0
rect shadow_table 60,108,200,4 0
rect shadow_chair 74,82,12,4 0`,
    cycles: [
      {
        name: "the candle's flame",
        areas: ["candle_tip_l", "candle_tip_r"],
        colors: [12, 6],
        style: "flicker",
        ms: [500, 1600]
      }
    ],
    loops: [],
    overlays: [{ object: "ada", at: [118, 116], tall: 100 }]
  },
  scullery: {
    version: 1,
    shot: "institution; a cool stone scullery lit by a high window: a deep stone {sink} with its {water} under a dripping {tap}, a {shelf} of jars, a {bucket} by the wall, and the north {door} to the back hall; sunlight from the window lies on the {floor}; moves: the sink water's glints (the shimmer recipe: a pingpong)",
    draw: `rect wall 0,0,320,100 8
rect wall_high 0,0,320,30 0
line mortar_a 0,20 319,20 c0
line mortar_b 0,40 319,40 c0
line mortar_c 0,60 319,60 c0
line mortar_d 0,80 319,80 c0
line mortar_e 60,0 60,20 c0
line mortar_f 120,20 120,40 c0
line mortar_g 200,40 200,60 c0
line mortar_h 40,60 40,80 c0
line mortar_i 260,60 260,80 c0
rect door_frame 132,18,56,84 7
rect door 136,22,48,80 6
rect door_dark 140,26,40,76 0
line door_plank_a 152,26 152,102 c0
line door_plank_b 168,26 168,102 c0
rect window_sill 236,44,44,4 7
rect window 240,16,36,28 9
line window_bar_a 258,16 258,44 c8
line window_bar_b 240,30 276,30 c8
rect shelf 200,62,84,3 6
rect jar_a 208,50,8,12 6
rect jar_b 222,54,8,8 7
rect jar_c 240,48,9,14 6
rect jar_d 260,52,7,10 7
rect sink_top 36,70,96,8 7
rect sink_front 36,78,96,24 8
line sink_edge 36,78 132,78 c7
rect sink_basin 50,72,66,6 0
rect sink_water 54,73,58,4 1
line glint_a 60,74 64,74 c15
line glint_b 74,75 78,75 c15
rect tap_pipe 88,50,4,20 7
line tap_spout 88,52 96,52 c7
rect bucket 278,90,16,14 6
line bucket_band 278,94 294,94 c8
line mop 292,88 300,70 c6
rect floor 0,100,320,36 7
rect floor_band_a 0,112,320,12 8
line flag_a 0,106 319,106 c8
line flag_b 0,118 319,118 c8
line flag_c 80,100 80,112 c8
line flag_d 200,112 200,124 c8
line flag_e 120,124 120,135 c8
poly sun_patch 214,100 292,100 300,118 206,118 15
line sun_patch_edge 206,118 300,118 c14`,
    cycles: [
      {
        name: "the sink water's glints",
        areas: ["glint_a", "glint_b"],
        colors: [15, 7, 9],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: [],
    overlays: []
  },
  garden: {
    version: 1,
    shot: "noon; a dry brown garden under a white-hot sky, a low yellow back wall with a dark doorway to the north, a small brick well house to the east; {garden}, {scullery}, {well house}, {dust}; moves: the dust specks in the heat (the dust recipe: a pingpong)",
    draw: `rect sky 0,0,320,62 9
rect horizon 0,56,320,8 11
ellipse sun 56,20,13,13 14
rect back_wall 0,50,320,36 14
line wall_brick_1 0,58 320,58 c6
line wall_brick_2 0,66 320,66 c6
line wall_brick_3 0,74 320,74 c6
line wall_brick_4 0,82 320,82 c6
rect back_door 146,60,24,26 6 e0
rect back_door_lintel 144,56,28,4 6
rect ground 0,84,320,52 14
rect ground_mid 0,106,320,30 6
line crack_1 30,96 46,96 c6
line crack_2 120,100 140,100 c6
line crack_3 196,94 210,94 c6
line crack_4 40,118 62,118 c14
line crack_5 180,124 204,124 c14
poly house_roof 216,66 254,44 292,66 6 e0
rect house_wall 224,66,60,40 14 e0
line house_brick_1 224,74 283,74 c6
line house_brick_2 224,82 283,82 c6
line house_brick_3 224,90 283,90 c6
line house_brick_4 224,98 283,98 c6
rect house_door 246,86,16,20 6 e0
rect house_window 234,74,8,8 6 e0
rect house_shadow 224,106,64,4 0
line house_shadow_edge 288,66 288,106 c0
dots dust 30,112 90,120 170,114 210,122 c14`,
    cycles: [{ name: "the dust", areas: ["dust"], colors: [14, 6], style: "pingpong", ms: 600 }],
    loops: [],
    overlays: []
  },
  well_house: {
    version: 1,
    shot: "cellar; a cool brick well house with a dark well sunk in the stone floor, a doorway to the west letting in light from the garden; {well}, {walls}, {door}, {floor}; moves: the well's water glints (the shimmer recipe: a pingpong)",
    draw: `rect walls 0,0,320,88 6
line brick_a 0,12 319,12 c8
line brick_b 0,24 319,24 c8
line brick_c 0,36 319,36 c8
line brick_d 0,48 319,48 c8
line brick_e 0,60 319,60 c8
line brick_f 0,72 319,72 c8
line joint_a 40,0 40,12 c8
line joint_b 90,12 90,24 c8
line joint_c 20,24 20,36 c8
line joint_d 70,36 70,48 c8
line joint_e 120,48 120,60 c8
line joint_f 30,60 30,72 c8
line joint_g 200,0 200,12 c8
line joint_h 250,24 250,36 c8
line joint_i 290,48 290,60 c8
line joint_j 240,60 240,72 c8
rect door_frame 6,16,34,72 0
rect doorway 10,20,26,68 14
rect doorway_glow 10,20,26,20 12
line door_crack 22,40 22,60 c6
rect floor 0,88,320,48 8
rect floor_band 0,100,320,6 0
line floor_crack_a 60,108 90,110 c0
line floor_crack_b 200,120 230,118 c0
poly door_light 36,88 92,88 110,120 40,124 14 e0
poly sill 0,84 320,84 320,88 0,88 6 e0
ellipse well_rim 160,98,30,11 7 e0
ellipse well_wall 160,99,26,9 6
ellipse well_mouth 160,100,22,7 0
ellipse well_water 160,100,19,5 1
line glint_a 150,99 156,99 c15
line glint_b 164,101 169,101 c14
line glint_c 158,102 161,102 c15
line glint_d 146,101 149,101 c14`,
    cycles: [
      {
        name: "the well's water glints",
        areas: ["glint_a", "glint_b", "glint_c", "glint_d"],
        colors: [15, 14, 6],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: [],
    overlays: []
  },
  stairs_landing: {
    version: 1,
    shot: "lamplight; a dim landing with a ladder rising to a dark attic hatch in the ceiling, a bedroom door east, the stairwell down on the left, a window pole leaning on the wall; {ladder}, {hatch}, {stairs}, {bedroom door}, {wall lamp}; moves: the wall lamp's flame (the candle recipe: a flicker), its light on the wall (lamplight flicker, folded into the flame cycle)",
    draw: `rect wall 0,0,320,96 6
rect ceiling 0,0,320,8 0
rect wall_light 84,24,150,58 14
rect wall_light_low 60,58,100,22 14
line wall_crack_a 30,30 34,40 c0
line wall_crack_b 200,50 206,58 c0
line wall_crack_c 120,76 124,84 c0
line plank_a 40,8 40,96 c0
line plank_b 80,8 80,96 c0
line plank_c 210,8 210,96 c0
rect hatch 138,8,44,22 0
line hatch_edge 138,8 182,8 c0
rect hatch_frame 134,6,52,4 6
line ladder_a 148,96 148,30 c6
line ladder_b 164,96 164,30 c6
line ladder_r1 148,44 164,44 c6
line ladder_r2 148,60 164,60 c6
line ladder_r3 148,76 164,76 c6
line ladder_r4 148,92 164,92 c6
rect floor 0,96,320,40 6
line floor_seam_a 0,108 320,108 c0
line floor_seam_b 0,122 320,122 c0
line floor_seam_c 150,96 150,136 c0
line floor_seam_d 230,96 230,136 c0
poly stairs 0,96 72,96 96,136 0,136 0 e0
line stair_step_a 0,108 40,108 c6
line stair_step_b 0,120 60,120 c6
line stair_rail 72,96 96,136 c6
rect bedroom_frame 232,34,40,62 6
poly bedroom_door 238,38 266,36 266,96 238,96 0 e0
ellipse bedroom_knob 258,70,1,1 14
rect bedroom_gap 236,34,2,2 0
rect wall_lamp_bracket 58,36,6,3 0
ellipse wall_lamp 61,38,3,2 0
ellipse flame 61,26,3,4 12
rect flame_core 61,27,1,2 14
rect tip_l 59,20,2,3 12
rect tip_r 61,20,2,3 6
rect dust_shadow 250,100,50,4 0`,
    cycles: [
      {
        name: "the wall lamp's flame",
        areas: ["tip_l", "tip_r"],
        colors: [12, 6],
        style: "flicker",
        ms: [500, 1600]
      }
    ],
    loops: [],
    overlays: [{ object: "window_pole", at: [96, 60] }]
  },
  attic: {
    version: 1,
    shot: "noon; a hot attic under the roof, its beams and sloped boards, the floor's planks; {skylight} high in the roof, {mourning coat} hanging on a nail on the wall, {attic note} pinned to a beam, the ladder hole down to the landing; moves: nothing",
    draw: `rect roof 0,0,320,96 6
rect roof_light 0,0,320,30 14
rect beam_a 0,36,320,6 6 e0
rect beam_b 0,70,320,5 6 e0
rect beam_post_l 24,40,6,60 6 e0
rect beam_post_r 286,40,6,60 6 e0
rect skylight_frame 138,2,44,22 0
rect skylight 141,4,38,18 15
rect skylight_glint 142,5,10,3 11
rect skylight_open_frame 138,2,44,22 0
rect skylight_open 141,4,38,18 9
rect wall 0,96,320,4 14
rect floor 0,100,320,36 6
rect floor_light 0,100,320,4 14
line plank_1 0,112 320,112 c0
line plank_2 0,124 320,124 c0
line plank_3 60,100 60,112 c0
line plank_4 150,112 150,124 c0
line plank_5 230,100 230,112 c0
rect nail_plate 58,38,6,4 8
dots nail 61,42 61,43 c8
line coat_hanger 58,42 64,42 c0
poly mourning_coat 52,46 70,46 76,88 46,88 8 e0
line coat_fold 62,50 58,84 c0
rect attic_note 212,58,12,10 15 e0
dots note_text 214,61 221,61 214,64 221,64 c8
rect ladder_hole 262,100,30,36 0
rect ladder_top 262,100,30,4 6 e0
line ladder_rail_l 266,104 266,136 c6
line ladder_rail_r 288,104 288,136 c6
line ladder_rung_1 266,116 288,116 c6
line ladder_rung_2 266,126 288,126 c6
rect sun_bar 0,6,320,2 15`,
    cycles: [],
    loops: [],
    overlays: []
  },
  cellar: {
    version: 1,
    shot: "cellar; a low stone cellar with stacked beer crates and a steep stair up to the back hall at the top of the picture; {crates} {stairs} {walls} {floor} {stone}; moves: nothing",
    draw: `rect ceiling 0,0,320,20 0
rect beam 0,18,320,3 0
rect wall_back 0,21,320,63 8
line mortar_a 0,32 319,32 c0
line mortar_b 0,46 319,46 c0
line mortar_c 0,60 319,60 c0
line mortar_d 40,21 40,31 c0
line mortar_e 96,32 96,45 c0
line mortar_f 170,46 170,59 c0
line mortar_g 250,32 250,45 c0
line mortar_h 300,46 300,59 c0
rect wet_patch 276,34,22,12 1
rect wet_patch2 14,50,16,8 1
rect stair_gap 140,24,40,42 0
rect stair_light 146,28,28,6 14
poly step_a 128,84 192,84 188,76 132,76 6 e0
poly step_b 134,76 186,76 182,68 138,68 6 e0
poly step_c 140,68 180,68 178,66 142,66 6 e0
rect floor_far 0,84,320,12 8
rect floor_mid 0,96,320,16 6
rect floor_near 0,112,320,24 6
line crack_a 20,122 60,122 c0
line crack_b 180,118 214,118 c0
line crack_c 250,104 276,104 c0
line floor_seam 0,104 319,104 c0
rect crate_l1 20,70,40,24 6 e0
rect crate_l2 26,46,34,24 6 e0
rect crate_l3 60,80,32,20 6 e0
line slat_l1 20,82 59,82 c0
line slat_l2 26,58 59,58 c0
line slat_l3 60,90 91,90 c0
line slat_l4 40,70 40,93 c0
rect crate_r1 230,74,44,30 6 e0
rect crate_r2 240,50,30,24 6 e0
line slat_r1 230,82 273,82 c0
line slat_r2 240,58 269,58 c0
line slat_r3 230,96 273,96 c0
line slat_r4 252,74 252,103 c0
rect shadow_l 18,110,96,4 0
rect shadow_r 228,104,48,5 0
line stone_l1 0,118 319,118 c0
line stone_l2 90,128 90,135 c0
line stone_l3 210,128 210,135 c0
dots damp_dots 120,100 124,102 150,110 160,98 200,104 c1
dots drip_marks 60,30 66,44 232,36 240,54 c1`,
    cycles: [],
    loops: [],
    overlays: []
  },
  bedroom: {
    version: 1,
    shot: "lowsun; a sunlit bedroom with a made bed, a wardrobe and the north door; {sickroom door}, {bed}, {wardrobe}, {window}; moves: the dust in the sunbeam (the dust recipe: a pingpong)",
    draw: `rect wall 0,0,320,92 14
line wall_mark_a 0,30 320,30 c6
line wall_mark_b 0,60 320,60 c6
line wall_mark_c 40,44 40,58 c6
rect floor 0,92,320,44 6
line plank_a 0,106 320,106 c0
line plank_b 0,120 320,120 c0
line plank_c 90,92 90,136 c0
line plank_d 210,92 210,136 c0
rect window_frame 206,12,48,48 6
rect window_glass 210,16,40,40 9
line window_cross_a 230,16 230,56 c6
line window_cross_b 210,36 250,36 c6
poly sun_patch 180,92 300,92 320,122 196,122 14
poly sun_wall 210,60 250,60 262,92 198,92 14
line sun_edge 196,122 320,122 c6
rect wardrobe 14,28,56,64 6 e0
line wardrobe_split 42,28 42,92 c0
rect wardrobe_shadow 14,92,56,4 0
dots wardrobe_handles 40,58 44,58 c14
rect bed_frame 100,74,120,18 6
rect bed_cover 100,70,120,16 9
line bed_fold 100,82 220,82 c1
rect bed_pillow 104,64,18,8 15
rect bed_shadow 100,92,124,4 0
ellipse bed_hint 160,92,10,2 0
poly sickroom_door 140,20 180,20 180,92 140,92 6 e0
rect sickroom_door_panel_a 148,30,24,22 14
rect sickroom_door_panel_b 148,62,24,22 14
line sickroom_door_ledge 140,92 180,92 c0
poly sickroom_door_open 140,20 166,14 166,92 140,92 0
line sickroom_door_open_edge 140,20 166,14 c6
rect west_doorway 0,30,22,62 0
line west_doorway_frame 22,30 22,92 c6
dots dust 186,30 194,44 204,58 212,70 222,84 236,48 246,64 252,78 260,96 268,110 276,40 284,56 292,72 200,100 230,104 244,112 258,120 270,128 190,64 208,88 226,30 240,20 264,70 180,124 306,88 296,116 300,52 216,118 232,76 254,104 c14`,
    cycles: [
      {
        name: "the dust in the sunbeam",
        areas: ["dust"],
        colors: [14, 15],
        style: "pingpong",
        scatter: true,
        ms: 380
      }
    ],
    loops: [],
    overlays: []
  },
  sickroom: {
    version: 1,
    shot: "lamplight; a dim sickroom with blinds down over the north wall, a bed with Josiah Pell lying still under a sheet, and a candle on a small table; {josiah} {blinds}; moves: the candle's flame (the candle recipe: a flicker)",
    draw: `rect wall 0,0,320,92 6
rect wall_glow 0,24,320,30 14
rect floor 0,92,320,44 6
line floor_plank_a 0,104 320,104 c0
line floor_plank_b 0,120 320,120 c0
rect shadow_floor 0,92,320,3 0
rect blinds 110,14,100,52 14 e0
line blind_a 110,22 210,22 c6
line blind_b 110,30 210,30 c6
line blind_c 110,38 210,38 c6
line blind_d 110,46 210,46 c6
line blind_e 110,54 210,54 c6
line blind_f 110,62 210,62 c6
rect bed_frame 60,76,200,6 0
rect bed 66,70,190,24 6 e0
rect bed_post_l 60,64,6,36 0
rect bed_post_r 254,64,6,36 0
rect blanket 128,76,128,18 9 e0
line blanket_fold 150,80 150,92 c1
rect sheet 118,72,100,16 15 e0
ellipse josiah_head 100,78,7,7 15 e0
rect josiah_body 108,74,84,14 15
rect josiah_hand 186,88,6,3 15
ellipse pillow 92,76,10,5 7 e0
rect table 240,84,48,6 6 e0
rect table_leg 244,90,3,30 0
rect table_leg_r 280,90,3,30 0
rect candle 262,70,5,14 15 e0
ellipse candle_glow 264,78,20,12 14
rect candle_drip 262,80,2,4 15
rect flame_tip_l 262,64,2,3 12
rect flame_tip_r 264,64,2,3 6
ellipse candle_flame 264,67,2,3 12
rect flame_core 264,68,1,2 14
rect bottle 278,72,5,12 1 e0
rect chair 24,80,12,30 6 e0
rect chair_back 22,60,3,22 0
rect stool 300,96,12,4 6 e0
rect stool_leg 304,100,2,20 0
rect rug 30,118,260,8 4 e0
line rug_stripe 40,122 280,122 c14
ellipse fly 200,40,1,1 0`,
    cycles: [
      {
        name: "the candle flame",
        areas: ["flame_tip_l", "flame_tip_r"],
        colors: [12, 6],
        style: "flicker",
        ms: [500, 1600]
      }
    ],
    loops: [],
    overlays: []
  },
  store_room: {
    version: 1,
    shot: "lamplight; a cloth store lit by one lamp on a table, shelves of rolled cloth to left and right; {shelves}, {rolls}, {moth balls}, {lamp}, {table}; moves: the lamp's flame (the candle recipe: a flicker), the lamp's light on the wall and floor (the lamplight recipe: a flicker)",
    draw: `rect wall 0,0,320,100 6
rect ceiling 0,0,320,8 0
rect window 282,12,18,16 1
line window_bar 291,12 291,28 c6
ellipse lamp_glow 160,58,60,34 14
rect floor 0,100,320,36 6
rect floor_light 110,104,100,10 14
line floor_seam_a 0,112 320,112 c0
line floor_seam_b 0,122 320,122 c0
rect shelves_left 6,16,96,84 6 e0
line shelf_a 6,40 102,40 c0
line shelf_b 6,64 102,64 c0
line shelf_c 6,88 102,88 c0
rect roll_1 10,22,14,16 7
rect roll_2 26,22,14,16 15
rect roll_3 42,22,14,16 4
rect roll_4 58,22,14,16 9
rect roll_5 74,22,14,16 13
rect roll_6 90,22,12,16 7
rect roll_7 10,46,14,16 14
rect roll_8 26,46,14,16 12
rect roll_9 42,46,14,16 15
rect roll_10 58,46,14,16 3
rect roll_11 74,46,14,16 5
rect roll_12 90,46,12,16 7
rect roll_13 10,70,14,16 9
rect roll_14 26,70,14,16 15
rect roll_15 42,70,14,16 8
rect roll_16 58,70,14,16 7
rect roll_17 74,70,14,16 12
rect roll_18 90,70,12,16 15
dots moth_balls 14,92 30,91 50,94 66,92 82,95 98,92 c7
rect shelves_right 218,16,96,84 6 e0
line shelf_d 218,40 314,40 c0
line shelf_e 218,64 314,64 c0
line shelf_f 218,88 314,88 c0
rect roll_19 224,22,14,16 4
rect roll_20 240,22,14,16 7
rect roll_21 256,22,14,16 14
rect roll_22 272,22,14,16 9
rect roll_23 288,22,12,16 12
rect roll_24 224,46,14,16 5
rect roll_25 256,46,14,16 15
rect roll_26 288,46,12,16 3
rect table 140,96,44,5 6 e0
rect lamp_base 154,88,16,8 6
poly lamp_shade 152,68 172,68 168,80 156,80 4
poly lamp_flame 158,66 166,66 166,70 158,70 14
ellipse flame 162,64,3,4 12
poly flame_tip_l 160,58 162,58 162,62 160,62 12
poly flame_tip_r 162,58 164,58 164,62 162,62 14`,
    cycles: [
      {
        name: "the lamp's flame",
        areas: ["flame_tip_l", "flame_tip_r"],
        colors: [12, 14],
        style: "flicker",
        ms: [500, 1600]
      },
      {
        name: "the lamp's light",
        areas: ["lamp_glow", "floor_light"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      }
    ],
    loops: [],
    overlays: [{ object: "funeral_cloth", at: [236, 72] }]
  },
  cutting_room: {
    version: 1,
    shot: "noon; a cutting room with a big cutting table under a sunlit window, rows of shears on the yellow wall, bolts of cloth stacked by the doorway east; {shears}, {table}, {bolts}, {window}; moves: the dust in the sunbeam (the dust recipe: a pingpong)",
    draw: `rect wall 0,0,320,90 14
rect wall_shade 0,80,320,10 6
rect floor 0,90,320,46 6
rect floor_far 0,90,320,6 14
rect window_frame 38,12,64,48 6
rect window_glass 42,16,56,40 9
line window_bar 70,16 70,56 c6
line window_sill 36,56 108,56 c6
poly sunpatch 58,90 130,90 160,112 44,112 15
dots dust_a 62,40 70,52 84,36 96,60 104,48 118,70 128,58 90,78 66,84 140,74 112,88 76,66 100,28 122,40 132,50 56,58 88,96 144,90 108,64 80,44 c6
rect shears_board 176,16,90,10 6
line shears_a1 184,30 196,44 c8
line shears_a2 196,30 184,44 c8
line shears_b1 212,30 224,44 c8
line shears_b2 224,30 212,44 c8
line shears_c1 240,30 252,44 c8
line shears_c2 252,30 240,44 c8
rect table_top 108,70,130,8 6 e0
rect table_front 108,78,130,28 6
rect table_shadow 108,106,130,4 0
rect table_leg_l 114,110,6,20 0
rect table_leg_r 220,110,6,20 0
rect doorway 294,36,26,70 8
ellipse bolt_low 270,88,12,7 12
ellipse bolt_mid 270,80,12,7 5
ellipse bolt_top 270,72,12,7 12
rect bolt_stack_shade 258,88,24,4 6`,
    cycles: [
      {
        name: "the dust in the sunbeam",
        areas: ["dust_a"],
        colors: [6, 6, 6, 14, 15],
        style: "pingpong",
        scatter: true,
        ms: 380
      }
    ],
    loops: [],
    overlays: []
  }
};

export const endings = {
  dress_josiah: {
    version: 1,
    shot: "noon; a sickroom with blinds down, a dead man in a suit on the bed, a woman seated beside him; moves: the blind slats' light (the candle recipe: a flicker), the lamp's glow on the bed (the lamplight recipe: a flicker)",
    draw: `rect wall 0,0,320,136 14
rect wallshade 0,0,320,20 6
rect floor 0,104,320,32 6
rect floorshade 0,104,320,4 8
rect blinds 0,0,320,30 7
rect blindslat1 0,6,320,2 8
rect blindlight 110,24,100,6 14
rect bed 96,84,128,18 6
rect bedshade 96,96,128,6 0
rect pillow 104,76,24,10 15
rect suit 130,72,60,22 0
poly suitlapel 150,72 160,72 155,84 6 e8
ellipse head 118,72,7,7 15
rect hair 111,64,12,4 8
line ring_glint 162,94 166,94 c14
ellipse woman 228,78,6,6 13
rect dress 220,84,16,22 5
rect dressdark 220,96,16,10 8
rect chair 210,100,26,4 6
rect chairleg 212,104,3,16 6
line chairlegb 232,104 232,120 c0
rect lampglow 40,40,24,30 14
rect lamp 48,68,8,6 6
line lampcord 52,40 52,68 c0
ellipse flame 300,20,2,3 12
rect flamecore 300,21,1,2 14
rect tip_l 299,16,2,3 12
rect tip_r 301,16,2,3 14`,
    cycles: [
      {
        name: "the blind light",
        areas: ["blindlight"],
        colors: [14, 15],
        style: "flicker",
        ms: [700, 2200]
      },
      {
        name: "the candle tips",
        areas: ["tip_l", "tip_r"],
        colors: [12, 14],
        style: "flicker",
        ms: [500, 1600]
      }
    ],
    loops: []
  },
  wear_mourning: {
    version: 1,
    shot: "noon; a low attic under the roof, a man-shaped figure in a black mourning coat standing under a bright skylight; moves: the skylight's heat haze (the ripple recipe: a pingpong), the skylight's light on the floor (a flicker)",
    draw: `rect wall 0,0,320,136 6
rect roof 0,0,320,30 14
rect beam_a 0,30,320,6 6 e0
rect beam_b 0,60,320,4 6 e0
rect floor 0,96,320,40 6
rect floor_edge 0,96,320,3 14
rect skylight_frame 128,8,64,4 0
rect skylight_glass 132,12,56,22 15
rect skylight_lower 132,26,56,6 11
rect heat_haze 132,36,56,6 11
poly light_patch 120,96 200,96 214,110 106,110 14
ellipse head 160,62,4,4 0
poly coat 148,67 172,67 178,96 142,96 0
poly coat_lapel 156,67 164,67 160,80 6
rect legs 152,96,6,22 0
rect legs_b 162,96,6,22 0
line arm_l 148,70 140,88 c0
line arm_r 176,70 180,88 c0
rect dark_pool 136,112,48,4 6
line crack_a 20,100 60,100 c8
line crack_b 240,120 290,120 c8`,
    cycles: [
      { name: "the skylight's heat", areas: ["heat_haze"], colors: [11, 9], style: "pingpong", ms: 600 },
      {
        name: "the light on the floor",
        areas: ["light_patch"],
        colors: [14, 6],
        style: "flicker",
        ms: [900, 2000]
      }
    ],
    loops: []
  },
  died: {
    version: 1,
    shot: "ember; a low attic going dark, the skylight's last glow over a mourning coat on a dummy; moves: the skylight's glow (the lamplight recipe: a flicker)",
    draw: `rect attic 0,0,320,136 0
poly roof 0,0 320,0 320,30 0,62 1
rect roof_band 0,30,320,4 0
line rafter_a 40,0 90,60 c4
line rafter_b 120,0 150,40 c4
line rafter_c 260,0 230,40 c4
rect skylight_frame 138,6,40,26 6
rect skylight_glow 142,10,32,18 4
rect skylight_core 150,14,16,10 12
ellipse skylight_heart 158,19,5,4 14
rect floor 0,112,320,24 4
rect floor_band 0,112,320,2 12
line plank_a 0,122 320,122 c0
line plank_b 0,130 320,130 c0
rect table 196,86,64,4 12
rect table_leg_a 200,90,3,22 0
rect table_leg_b 254,90,3,22 0
rect stand_pole 120,62,2,50 0
ellipse dummy_head 121,54,4,5 0
poly mourning_coat 104,62 138,62 146,112 96,112 0
poly coat_lapel 116,62 126,62 121,78 0 e4
rect coat_hem 96,108,50,4 0
rect note 210,104,8,5 14
line sweat_a 80,96 84,100 c12
line sweat_b 228,80 232,84 c12`,
    cycles: [
      {
        name: "the skylight's glow",
        areas: ["skylight_glow", "skylight_core", "skylight_heart"],
        colors: [4, 12],
        style: "flicker",
        ms: [600, 1800]
      }
    ],
    loops: []
  }
};

export const cover = {
  shot: "icon: one mourning coat on a bare dress form, centred in a hard sunbeam from a window; noon palette (sky light blue, walls yellow, brown); the subject is the coat; who will wear the dead man's secret?; moves: the dust in the sunbeam (the sparkle recipe: scatter pingpong), the sunbeam (flicker), a fly crossing (a travelling loop)",
  draw: `rect wall 0,120,480,270 14
line brick1 0,160 480,160 c6
line brick2 0,200 480,200 c6
line brick3 0,240 480,240 c6
line brick4 0,280 480,280 c6
line brick5 0,320 480,320 c6
rect shelf 20,220,100,6 6
dots spools 30,214 46,214 62,214 80,214 100,214 c6
rect floor 0,390,480,170 6
line plank1 0,412 480,412 c0
line plank2 0,440 480,440 c0
rect winframe 326,136,98,128 6
rect window 332,142,86,116 9
rect mull1 372,142,4,116 6
rect mull2 332,196,86,4 6
rect sill 322,258,106,8 6
poly beam 330,262 420,262 480,400 290,400 15
poly floorlit 300,392 420,392 470,410 330,410 15
dots dust 350,290 370,320 395,300 420,340 310,360 380,370 400,390 340,380 c15
ellipse leaves 60,340,22,24 2
ellipse leafhi 56,334,8,8 10
rect pot 50,360,20,30 6
poly shadow 250,392 350,392 380,404 260,404 0
rect base 214,386,52,8 8
rect pole 236,300,8,88 8
poly form 216,170 264,170 272,250 260,300 220,300 208,250 7
rect neck 234,134,12,20 7
poly coat 196,150 284,150 296,200 304,300 184,300 192,200 0 e8
rect hem 184,290,120,10 8
line lapel1 240,160 226,240 c7
line lapel2 240,160 254,240 c7
line rim 284,152 300,296 c7
line tape 210,160 262,250 c14
dots pins 230,200 236,222 250,210 258,240 c15
rect cuff1 186,286,14,6 8
rect cuff2 290,286,14,6 8`,
  cycles: [
    {
      name: "the dust in the sunbeam",
      areas: ["dust"],
      colors: [15, 14],
      style: "pingpong",
      scatter: true,
      ms: 380
    },
    { name: "the sunbeam", areas: ["beam"], colors: [15, 14], style: "flicker", ms: [900, 2400] }
  ],
  loops: [
    {
      name: "a fly crossing",
      path: [[-6, 200], [486, 176]],
      frames: [["0...0", ".000.", "..0.."], [".....", ".000.", "0.0.0"]],
      style: "loop",
      ms: 170,
      travel: 16000,
      pause: 6000
    }
  ],
  titleAt: "top"
};

export const boxart = {
  shot: "a tailor's shop wall in lamplight; lamplight palette; a single huge black mourning coat hung on a hook before a blue window, lamp glowing at its side; who will finish this suit before the secret is buried?",
  draw: `rect wall 0,0,480,290 6
line plank1 0,60 480,60 c0
line plank2 0,140 480,140 c0
line plank3 0,220 480,220 c0
rect window 60,36,50,70 1 e0
line mullion 85,36 85,106 c0
line mullion2 60,71 110,71 c0
ellipse glow 90,230,26,26 12
ellipse lampcore 90,230,11,11 14
rect floor 0,290,480,14 6
line floorseam 0,296 480,296 c0
rect shelf 330,120,100,6 0
ellipse s1 350,108,8,10 4
ellipse s2 372,108,8,10 1
ellipse s3 394,108,8,10 14
ellipse clock 400,200,18,22 14 e0
line hand 400,200 400,188 c0
line hook 240,30 240,50 c0
line hanger 240,56 190,80 c0
line hanger2 240,56 290,80 c0
poly coat 200,78 280,78 302,160 322,292 158,292 178,160 0 e0
poly lapel 232,84 248,84 240,128 8
poly sleeve 186,110 198,110 188,262 176,262 8
line rim 282,92 304,160 316,288 c14
ellipse b1 240,150,3,3 14
ellipse b2 240,190,3,3 14
ellipse b3 240,230,3,3 14
poly cast 150,292 336,292 344,300 142,300 0
line crack1 20,300 60,298 c0
line crack2 380,302 430,300 c0`,
  titleAt: "bottom"
};

// The colour the cover and the box art stand on, as the world states it (BRIEF.md §7); a world that states none has none: the game measures it from the rooms.
export const bg = 6;
