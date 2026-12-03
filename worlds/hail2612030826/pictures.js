// Pictures for "Hail at the Crown Hotel" (shared by the world's languages): one per room (18) and one per ending (2), as the world's AI drew them in the short notation
// (BRIEF.md §7); the poster of its page (cover) and its box art. Written by tools/world.mjs add from the hand-in.

export default {
  yard: {
    version: 1,
    shot: "Palette fog: a grey hailed back yard with the shut {back door} in the north wall, heaps of {hail stones} against the walls, and an old {radio} on the ground; moves: nothing.",
    draw: `rect sky 0,0,320,136 7
rect wall 0,0,320,58 8
line brick_a 0,14 320,14 c0
line brick_b 0,30 320,30 c0
line brick_c 0,46 320,46 c0
line brick_joints_a 40,0 40,14 c0
line brick_joints_b 110,14 110,30 c0
line brick_joints_c 200,30 200,46 c0
rect back_door_frame 136,26,38,54 0
rect back_door 140,30,30,50 6 e0
line back_door_plank_a 145,34 145,76 c0
line back_door_plank_b 155,34 155,76 c0
line back_door_plank_c 165,34 165,76 c0
rect back_door_open_gap 140,30,30,50 0
poly back_door_open_leaf 140,30 156,36 156,76 140,80 6 e0
line back_door_open_plank 147,40 147,72 c0
rect ground_far 0,58,320,18 15
line ground_far_mark_a 20,64 36,64 c7
line ground_far_mark_b 210,66 232,66 c7
line ground_far_mark_c 90,70 104,70 c7
rect ground_mid 0,76,320,24 7
line ground_mid_mark_a 30,84 52,84 c8
line ground_mid_mark_b 190,88 214,88 c8
line ground_mid_mark_c 118,82 130,82 c8
rect ground_near 0,100,320,36 15
line ground_near_mark_a 20,112 60,112 c7
line ground_near_mark_b 150,122 200,122 c7
line ground_near_mark_c 240,108 280,108 c7
ellipse heap_left_shadow 36,102,40,6 0
poly heap_left 0,88 36,70 58,84 62,100 0,100 8 e0
poly heap_left_top 8,80 30,72 46,80 28,84 15
line heap_left_crack 20,90 34,96 c0
line heap_left_crack_2 44,84 50,92 c0
poly heap_right 262,86 292,68 320,84 320,100 262,100 8 e0
poly heap_right_top 272,80 292,72 308,80 290,84 15
line heap_right_crack 284,88 298,96 c0
line heap_right_crack_2 300,82 312,90 c0
ellipse heap_mid_shadow 160,104,28,4 0
poly heap_mid 140,100 160,92 182,100 180,106 140,106 8 e0
poly heap_mid_top 148,96 160,92 172,96 160,98 15
line heap_mid_crack 156,100 166,104 c0
ellipse radio_shadow 104,122,14,3 0
ellipse hail_pile_shadow 218,124,16,3 0
ellipse hail_pile 218,116,12,5 15 e8
dots hail_flakes 40,20 60,12 90,30 120,18 170,22 210,14 250,26 290,16 c15
line snow_streak_a 0,42 30,44 c7
line snow_streak_b 270,44 319,40 c7`,
    cycles: [],
    overlays: [{ object: "radio", at: [96, 106] }, { object: "hail_stones", at: [210, 110] }]
  },
  back_hall: {
    version: 1,
    shot: "Palette lamplight; a narrow back hall lit by a hanging lamp, with a kitchen door to the west, a dining room door to the north, back stairs rising to the east, and a rug on the floor: {lamp}, {kitchen}, {dining room}, {stairs}, {rug}, {biscuit}. moves: the lamp flickers and {biscuit} the dog is drawn by an overlay.",
    draw: `rect wall 0,0,320,100 6
rect wall_lit 0,10,320,22 14
rect wall_dark 0,84,320,16 0
line brick_1 20,40 36,40 c0
line brick_2 60,52 80,52 c0
line brick_3 120,44 138,44 c0
line brick_4 250,56 270,56 c0
line brick_5 180,70 200,70 c0
line brick_6 90,76 110,76 c0
line lamp_cord 160,0 160,10 c0
ellipse lamp_shade 160,14,9,4 0
ellipse lamp_glow 160,30,70,34 mix:14,6@0.5
ellipse lamp_bulb 160,16,4,2 14
rect floor 0,100,320,36 6
rect floor_far 0,100,320,6 14
line planks_1 0,112 320,112 c0
line planks_2 0,124 320,124 c0
line plank_seam_1 60,100 60,112 c0
line plank_seam_2 150,112 150,124 c0
line plank_seam_3 240,100 240,112 c0
rect kitchen_door 14,40,38,62 6 e0
rect kitchen_gap 14,40,4,62 14
rect dining_door 200,34,24,66 0 e6
ellipse dining_light 212,38,6,3 14
poly stairs 262,100 306,56 320,56 320,100 6 e0
line stair_step_1 270,100 312,56 c0
line stair_step_2 282,100 320,58 c0
line stair_rail 262,96 306,52 c0
ellipse rug 150,118,44,6 4
ellipse rug_edge 150,118,36,4 12
dots hooks 34,28 46,28 c0
rect skirting 0,98,320,3 14
line skirting_line 0,98 320,98 c0`,
    cycles: [
      { name: "lamp flicker", areas: ["lamp_bulb"], colors: [14, 15], style: "flicker", ms: [700, 2200] }
    ],
    overlays: [{ object: "biscuit", at: [140, 124], tall: 24 }]
  },
  kitchen: {
    version: 1,
    shot: "Palette: cafe. Subject: a hot kitchen with a long wooden table and a ticking stove; the back hall lies east (right), the larder west (left). Things to look at: {biscuit} (the dog, drawn as an overlay), {table}, {stove}, {larder}, {back hall}. moves: the dog {biscuit} moves across the floor by the table.",
    draw: `rect wall 0,0,320,84 14
rect wall_low 0,84,320,10 6
rect floor 0,94,320,42 4
rect floor_edge 0,94,320,3 12
rect floor_tile_a 20,108,14,8 6
rect floor_tile_b 60,120,14,8 6
rect floor_tile_c 200,116,14,8 6
rect floor_tile_d 262,104,14,8 6
rect east_door 296,30,24,62 6
rect east_door_dark 302,36,14,56 0
rect west_door 0,30,24,62 6
rect west_door_dark 4,36,14,56 0
rect shelf 30,44,44,3 6
rect jar_a 34,34,8,10 7
rect jar_b 48,34,8,10 15
rect jar_c 60,36,8,8 7
rect stove 232,44,52,40 8
rect stove_top 232,40,52,6 7
rect stove_side 280,46,4,38 0
rect stove_door 240,68,36,10 0
rect stove_glow 246,70,24,4 12
rect stove_knob_a 240,46,5,3 15
rect stove_knob_b 262,46,5,3 15
rect pot 150,66,12,10 8
rect pot_rim 149,65,14,2 7
rect table_top 70,86,150,6 14
rect table_front 70,92,150,8 6
rect table_grain_a 84,95,30,1 0
rect table_grain_b 150,97,40,1 0
rect leg_a 76,100,6,30 6
rect leg_b 208,100,6,30 6
rect leg_shadow 214,100,4,30 0
dots table_crumbs 96,84 118,84 c7
ellipse bowl 128,104,8,3 7
ellipse bowl_in 128,103,6,1 15
ellipse shadow_dog 152,128,16,3 0`,
    cycles: [],
    overlays: [{ object: "biscuit", at: [150, 110], tall: 28 }]
  },
  larder: {
    version: 1,
    shot: "Palette: institution. Subject: a cold stone larder, its back wall of dark grey bricks, shelves of jars on the left, sacks of flour on the floor, and the doorway east to the kitchen, with light falling in from it. Things to look at: {shelves}, {jars}, {flour}, {doorway}. moves: nothing.",
    draw: `rect wall 0,0,320,92 8
line brick_1 0,22 320,22 c0
line brick_2 0,44 320,44 c0
line brick_3 0,66 320,66 c0
line brick_4 0,84 320,84 c0
line brick_v1 40,0 40,22 c0
line brick_v2 120,22 120,44 c0
line brick_v3 200,44 200,66 c0
line brick_v4 80,66 80,84 c0
line brick_v5 260,0 260,22 c0
rect floor 0,92,320,44 7
line floor_1 0,104 320,104 c8
line floor_2 0,118 320,118 c8
line floor_3 60,98 60,104 c8
line floor_4 180,110 180,118 c8
rect shelf_side_l 18,36,3,58 8
rect shelf_side_r 149,36,3,58 8
rect shelf_board_a 18,40,134,3 7
rect shelf_board_b 18,64,134,3 7
rect shelf_board_c 18,88,134,3 7
rect shelf_shadow_a 21,43,128,2 0
rect shelf_shadow_b 21,67,128,2 0
ellipse jar_1 30,34,4,4 15
ellipse jar_2 44,34,4,5 2
ellipse jar_3 58,34,4,4 10
ellipse jar_4 72,34,4,5 12
ellipse jar_5 86,34,4,4 2
ellipse jar_6 100,34,4,4 15
ellipse jar_7 116,34,4,5 10
ellipse jar_8 132,34,4,4 2
ellipse jar_9 30,58,4,4 2
ellipse jar_10 46,58,4,5 15
ellipse jar_11 62,58,4,4 10
ellipse jar_12 78,58,4,4 12
ellipse jar_13 96,58,4,5 2
ellipse jar_14 112,58,4,4 15
ellipse jar_15 128,58,4,4 10
ellipse jar_16 142,58,3,4 2
rect jar_lid_1 28,28,4,2 8
rect jar_lid_2 56,28,4,2 8
rect jar_lid_3 98,52,4,2 8
rect jar_lid_4 126,52,4,2 8
ellipse sack_shadow_1 56,120,24,3 0
poly sack_1 40,100 70,100 74,118 36,118 15 e8
line sack_tie_1 40,106 70,106 c8
line sack_fold_1 52,100 50,118 c7
ellipse sack_shadow_2 106,120,18,3 0
poly sack_2 90,104 118,104 120,118 88,118 15 e8
line sack_tie_2 90,110 118,110 c8
line sack_fold_2 104,104 103,118 c7
poly sack_3 150,108 172,108 174,118 148,118 15 e8
line sack_tie_3 150,113 174,113 c8
poly light_floor 236,118 282,106 306,135 240,135 15
poly light_band 248,92 290,92 304,104 262,104 15
rect doorway_frame 262,30,40,62 6
rect doorway 268,36,28,92 8
rect doorway_inner 272,40,20,40 0
line doorway_edge 268,36 268,128 c7`,
    cycles: [],
    overlays: []
  },
  vegetable_patch: {
    version: 1,
    shot: "fog palette; subject: the wet vegetable patch under hail, with rows of cabbages and a kitchen door north and greenhouse glass west; {beans} {cabbages} {kitchen} {greenhouse} {hail} {biscuit}; moves: hail falls and the dog Biscuit is overlaid.",
    draw: `rect sky 0,0,320,70 7
rect back_wall 0,30,320,40 8
line brick_row_1 0,44 320,44 c7
line brick_row_2 0,56 320,56 c7
rect kitchen_door 136,34,24,36 0 e7
rect ground_far 0,70,320,16 7
rect ground_mid 0,86,320,20 8
rect ground_near 0,106,320,30 8
line bean_row_1 0,92 320,92 c7
line bean_row_2 0,110 320,110 c7
ellipse puddle 200,120,20,4 7
rect greenhouse_glass 0,50,50,36 15
line glass_frame 0,68 50,68 c8
line glass_bar 25,50 25,86 c8
ellipse cabbage_1 60,96,9,6 15 e8
ellipse cabbage_2 120,100,10,7 15 e8
ellipse cabbage_3 200,96,9,6 15 e8
ellipse cabbage_4 262,104,11,7 15 e8
dots hail_fall 4,4 22,12 40,2 58,18 76,6 94,24 112,4 130,16 148,8 166,28 184,4 202,20 220,10 238,30 256,6 274,22 292,12 310,30 12,36 34,44 66,30 88,40 106,14 142,46 170,38 196,50 228,34 252,46 286,40 308,58 c15`,
    cycles: [{ name: "hail_fall", areas: ["hail_fall"], style: "scroll", dir: "down", ms: 60 }],
    overlays: [{ object: "biscuit", at: [150, 118], tall: 40 }]
  },
  greenhouse: {
    version: 1,
    shot: "Palette: fog. Subject: a glass greenhouse with smashed panes, hail drifted white across the benches, and the broken east wall open onto the vegetable patch. No things to look at in this room. moves: falling hail drifts down past the panes.",
    draw: `rect back_wall 0,0,320,80 7
rect pane_a 16,8,36,50 9 e8
rect pane_b 60,8,36,50 9 e8
rect pane_c 104,8,36,50 9 e8
rect pane_d 148,8,36,50 9 e8
rect gap_a 60,14,20,20 0
rect gap_b 148,30,16,18 0
line frame_v 56,8 56,58 c8
line frame_w 100,8 100,58 c8
line frame_x 144,8 144,58 c8
line frame_h 16,32 184,32 c8
rect wall_left 214,0,26,88 8
rect wall_top 240,0,80,16 8
rect wall_gap 240,16,40,64 15
rect patch 240,80,80,10 2
rect patch_far 240,72,80,8 10
rect bench_top 36,70,132,6 7
rect bench_face 36,76,132,4 8
rect bench_top_hail 36,69,132,2 15
rect bench_leg_a 40,80,4,22 8
rect bench_leg_b 160,80,4,22 8
ellipse plant_pot 88,62,6,4 6
ellipse plant_leaf 88,56,5,4 10
ellipse plant_leaf_b 82,58,3,3 2
rect floor_far 0,88,320,12 7
rect floor_mid 0,100,320,14 8
rect floor_near 0,114,320,22 7
rect floor_shadow 0,114,320,3 8
ellipse hail_pile_a 52,108,14,3 15
ellipse hail_pile_b 130,104,16,3 15
ellipse hail_pile_c 196,116,18,4 15
ellipse hail_pile_d 270,108,12,3 15
rect sill 14,79,40,2 8
dots hail_falls_a 20,6 34,12 48,4 62,18 76,8 90,22 110,10 124,20 138,4 152,16 168,8 182,24 196,6 210,18 230,10 250,22 268,6 286,16 304,8 312,24 26,40 44,36 66,44 84,40 118,46 136,36 160,44 176,38 200,46 222,34 246,42 262,38 292,46 308,36 c15
dots hail_falls_b 14,20 40,26 58,28 80,30 96,14 116,28 132,30 156,26 172,32 190,14 206,30 226,26 244,32 276,30 296,14 314,28 c7`,
    cycles: [
      {
        name: "hail falls",
        areas: ["hail_falls_a", "hail_falls_b"],
        style: "scroll",
        dir: "down",
        ms: 90
      }
    ],
    overlays: []
  },
  shed: {
    version: 1,
    shot: "lamplight palette; a dim wooden shed interior with a hanging lamp, open doorway at the back showing the vegetable patch beyond, {tools} on the wall, {sacks} on the floor, and {door} hanging open; moves: Biscuit the dog moves in the shed (overlay).",
    draw: `rect wall 0,0,320,96 6
rect wall_shade 0,64,320,32 14
line wall_planks 0,20 320,20 c0
line wall_planks2 0,44 320,44 c0
line wall_planks3 0,68 320,68 c0
line wall_planks4 0,84 320,84 c0
ellipse lamp_glow 160,18,40,20 14
rect lamp_cord 159,0,2,12 0
poly lamp_shade 148,12 172,12 166,22 154,22 0
ellipse lamp_bulb 160,22,5,3 15
rect doorway 118,20,84,76 1
rect doorway_light 124,26,72,64 9
rect patch 124,70,72,26 10
line patch_rows 124,78 196,78 c2
line patch_rows2 124,88 196,88 c2
poly door_panel 118,20 98,26 98,96 118,96 6 e0
line door_plank 106,40 106,90 c0
rect rack 16,40,64,4 0
rect rack_shelf 16,62,64,3 0
rect rake_head 26,46,10,3 6
line rake_handle 30,46 30,96 c0
rect spade_blade 50,44,8,12 8
line spade_handle 54,56 54,96 c0
rect can 70,52,10,10 14 e0
rect can_band 70,56,10,2 6
rect jar 22,66,12,10 9
ellipse sack_a 66,112,16,12 14 e0
ellipse sack_b 96,116,14,10 14 e0
line sack_a_tie 60,101 72,101 c0
line sack_b_tie 90,107 102,107 c0
line sack_a_fold 56,114 74,118 c0
rect bench 200,80,56,4 6 e0
rect bench_leg_a 204,84,4,20 0
rect bench_leg_b 248,84,4,20 0
rect bucket 258,96,12,14 8 e0
ellipse shadow_dog 236,122,16,3 0
rect floor_edge 0,108,320,3 0
line floor_boards 0,116 320,116 c0
line floor_boards2 0,126 320,126 c0
line floor_mark 40,100 60,100 c0
line floor_mark2 170,104 190,104 c0`,
    cycles: [],
    overlays: [{ object: "biscuit", at: [226, 96], tall: 22 }]
  },
  dining_room: {
    version: 1,
    shot: "lamplight palette; a long dining room with a laid table, pushed-back chairs, cups and a hanging lamp; {tables}, {chairs}, {cups}, {lamp}, {window}, {biscuit}; moves: the lamp flame flickers, and Biscuit the dog is laid over the floor by the game.",
    draw: `rect wall 0,0,320,96 6
rect wall_band 0,20,320,4 14
rect window 20,24,22,30 1
rect window_bar 30,24,2,30 6
rect window_sill 16,54,30,3 14
rect west_arch 0,40,14,56 0
rect east_arch 306,40,14,56 0
rect floor 0,96,320,40 6
rect floor_lit 0,106,320,5 14
rect floor_near 0,124,320,12 0
line lamp_chain 160,0 160,10 c0
ellipse lamp 160,14,10,4 14 e0
rect flame_tip 159,16,2,3 12
rect chair1 110,50,10,24 4
rect chair2 210,50,10,24 4
rect chair3 290,50,10,24 4
rect table 40,72,240,6 6 e0
rect table_leg1 52,78,4,18 0
rect table_leg2 260,78,4,18 0
rect cup1 70,66,5,6 14 e0
rect cup2 120,66,5,6 14 e0
rect cup3 180,66,5,6 14 e0
rect cup4 240,66,5,6 14 e0
rect cloth 40,72,240,2 14`,
    cycles: [{ name: "lamp flame", areas: ["flame_tip"], colors: [12, 14], style: "flicker", ms: [500, 1600] }],
    overlays: [{ object: "biscuit", at: [150, 122], tall: 30 }]
  },
  bar: {
    version: 1,
    shot: "lamplight palette; a dim bar seen from the room's middle: a dartboard on the back wall, a counter with bottles and glasses, a hanging lamp, the east doorway to the dining room at the right, and a cellar hatch in the floor. {barman} at the counter, {dartboard}, {counter}, {hatch}, {lamp}. moves: the barman, drawn by the game's overlay.",
    draw: `rect ceiling 0,0,320,8 0
rect wall 0,8,320,88 6
rect wall_shade 0,8,320,10 0
rect shelf 18,40,120,4 0
rect bottles_row 20,26,116,14 1
rect bottle_a 26,20,4,6 9
rect bottle_b 48,18,4,8 9
rect bottle_c 70,20,4,6 9
rect bottle_d 96,18,4,8 4
rect bottle_e 118,20,4,6 9
dots glasses 52,38 74,38 100,38 c15
line lamp_cord 200,0 200,14 c0
ellipse lamp 200,18,6,4 14
ellipse lamp_glow 200,22,10,5 14
ellipse dartboard 90,46,14,14 0
ellipse dartboard_ring 90,46,11,11 14
ellipse dartboard_ring2 90,46,7,7 4
ellipse dartboard_bull 90,46,2,2 0
rect east_door 286,36,34,60 0
rect east_light 294,44,18,48 14
rect east_frame 284,34,3,64 8
rect floor 0,96,320,40 6
rect floor_lit 0,96,320,4 14
line floor_seam1 0,108 320,108 c0
line floor_seam2 0,122 320,122 c0
line floor_plank1 60,108 60,122 c0
line floor_plank2 180,122 180,136 c0
rect cellar_hatch 218,108,30,12 0
rect cellar_hatch_edge 218,108,30,2 8
rect counter_top 28,70,166,6 14
rect counter 28,76,166,20 6
rect counter_face 28,94,166,4 0
line counter_grain 40,84 180,84 c0
rect counter_end 24,70,6,30 0
rect stool_a 44,112,8,14 0
rect stool_b 120,112,8,14 0
line stool_leg_a 46,126 46,134 c0
line stool_leg_b 122,126 122,134 c0
rect shadow_under_counter 28,100,166,4 0`,
    cycles: [],
    overlays: [{ object: "barman", at: [168, 122], tall: 100 }]
  },
  ballroom: {
    version: 1,
    shot: "lamplight palette; the ballroom with polished floor, the stage with red {curtains} at the north end, stacked {chairs} at the sides, a chandelier, and {mrs pryce} standing by the stage; {biscuit} the dog is a figure that moves about the floor. moves: biscuit moves across the floor.",
    draw: `rect wall_upper 0,0,320,34 14
rect wall 0,34,320,58 6
line wall_panel 0,50 320,50 c0
line wall_panel2 0,70 320,70 c0
line chain 160,0 160,14 c0
ellipse chandelier 160,20,14,4 14 e0
ellipse bulb_l 146,22,2,2 15
ellipse bulb_r 174,22,2,2 15
rect floor_far 0,92,320,10 6
line floor_seam1 0,96 320,96 c0
rect floor_mid 0,102,320,12 14
line floor_seam2 0,108 320,108 c6
rect floor_near 0,114,320,22 6
line floor_seam3 0,120 320,120 c0
rect stage 90,62,140,30 6
rect stage_top 100,58,120,6 14
rect stage_front 90,88,140,6 0
rect curtain_l 84,40,16,52 4
rect curtain_r 220,40,16,52 4
line curtain_fold1 90,44 90,88 c0
line curtain_fold2 224,44 224,88 c0
rect chair_left 20,70,22,6 8
rect chair_left2 22,62,20,8 8
rect chair_left3 24,54,18,8 7
rect chair_right 270,68,26,6 7
rect chair_right2 272,60,24,8 8
rect chair_right3 274,52,20,8 7
rect window_l 40,14,14,18 9
line window_l_bar 47,14 47,32 c6
rect window_r 260,14,14,18 9
line window_r_bar 267,14 267,32 c6
rect door_w 0,50,14,42 6
rect door_e 306,50,14,42 6
ellipse mrs_pryce_head 120,34,6,6 12
poly mrs_pryce_body 112,41 128,41 130,66 110,66 5
poly mrs_pryce_hem 110,66 130,66 134,118 106,118 5
poly mrs_pryce_arm 110,44 104,64 107,65 113,47 5
poly mrs_pryce_arm2 130,44 136,62 133,63 127,47 5`,
    cycles: [],
    overlays: [{ object: "biscuit", at: [146, 116], tall: 20 }]
  },
  cellar: {
    version: 1,
    shot: "cellar palette; a damp cellar with stacked barrels, stone steps rising up to the bar above; subjects: {barrels} stacked wooden barrels, {steps} steep stone steps going up, {lamp} a hanging lamp; moves: nothing",
    draw: `rect wall 0,0,320,136 8
rect wall_band 0,0,320,20 0
rect ceiling 0,0,320,12 0
rect floor 0,104,320,32 6
rect floor_mid 0,112,320,24 4
rect floor_dark 0,124,320,12 0
line wall_crack_a 40,30 46,44 52,58 c0
line wall_crack_b 230,40 236,56 232,70 c0
rect steps 150,80,60,24 7
rect steps_top 150,80,60,6 15
rect steps_side 150,92,60,12 8
line steps_edge 150,92 210,92 c0
rect step_shadow 150,104,60,4 0
ellipse barrel_a 60,84,16,22 6
rect barrel_a_band 46,74,28,3 8
rect barrel_a_band2 46,92,28,3 8
ellipse barrel_a_hi 54,80,4,12 14
ellipse barrel_b 92,92,16,20 6
rect barrel_b_band 78,84,28,3 8
rect barrel_b_band2 78,100,28,3 8
ellipse barrel_b_hi 86,90,4,10 14
ellipse barrel_c 118,96,14,16 6
rect barrel_c_band 106,90,24,3 8
rect barrel_c_band2 106,104,24,3 8
line lamp_cord 260,0 260,28 c0
rect lamp_shade 252,28,16,8 0
ellipse lamp_glow 260,44,22,20 14
ellipse lamp_core 260,44,8,6 15
line shadow_steps 150,120 210,120 c0
ellipse cast_barrel 70,122,30,4 0`,
    cycles: [],
    overlays: []
  },
  front_hall: {
    version: 1,
    shot: "Lamplight palette; a grand front hall with a tall {clock} by the {stairs}, the front {door} north with daylight beyond, a dark arch west to the ballroom and another east to the cloakroom, a chandelier lamp overhead; moves: nothing.",
    draw: `rect wall_top 0,0,320,18 6
rect wall 0,18,320,62 6
line wall_seam_a 20,30 20,60 c0
line wall_seam_b 300,30 300,60 c0
line wall_seam_c 60,18 60,30 c0
line wall_seam_d 260,18 260,30 c0
line panel_rail 0,62 320,62 c0
rect panel_shadow 0,78,320,3 0
line chain 160,0 160,14 c0
ellipse lamp_halo 160,20,20,11 14
ellipse lamp 160,18,8,4 15
rect pillar_l 60,30,8,48 14 e0
rect pillar_r 252,30,8,48 14 e0
poly arch_w 14,30 44,30 44,84 14,84 0
poly arch_e 276,30 306,30 306,84 276,84 0
rect front_door 146,38,28,48 6 e0
rect door_window 150,42,20,40 9
line door_bar 160,42 160,82 c0
rect clock_case 96,30,14,54 6 e0
ellipse clock_face 103,42,5,5 14
line clock_hand 103,42 103,38 c0
line clock_hand2 103,42 106,42 c0
rect clock_base 94,82,18,4 0
rect clock_pendulum 102,50,2,20 0
poly stairs 210,58 270,58 270,84 210,84 6 e0
line stair_edge_a 210,64 270,64 c0
line stair_edge_b 210,71 270,71 c0
line stair_edge_c 210,78 270,78 c0
line stair_rail 206,56 210,84 c0
rect floor_far 0,80,320,8 6
rect floor_mid 0,88,320,12 14
rect floor_near 0,100,320,36 14
line tile_a 0,88 320,88 c6
line tile_b 0,100 320,100 c6
line tile_c 40,100 20,135 c6
line tile_d 120,100 100,135 c6
line tile_e 200,100 180,135 c6
line tile_f 280,100 260,135 c6
poly rug 100,104 220,104 244,132 76,132 4 e0
line rug_fringe_a 80,132 244,132 c14
line rug_fringe_b 76,130 80,134 c14
ellipse rug_mark 160,118,14,3 12
dots floor_specks 30,112 58,124 210,96 270,126 c6
dots wall_specks 90,40 230,46 110,58 c6`,
    cycles: [],
    overlays: []
  },
  cloakroom: {
    version: 1,
    shot: "lamplight palette; subject: a cloakroom with a row of wet coats hanging on a pegged rail under one hanging lamp; things a player might look at: {coats}, {pegs}, {lamp}, {window}, {puddle}; moves: nothing.",
    draw: `rect ceiling 0,0,320,22 0
rect wall 0,22,320,72 6
rect wall_shade 0,80,320,14 6 e0
line wall_board_a 0,40 320,40 c0
line wall_board_b 0,62 320,62 c0
rect doorway 2,38,16,58 0
rect window 238,28,30,32 1
rect window_frame 236,26,34,36 0
rect window_glass 240,30,26,28 1
line window_bar 253,30 253,58 c0
line window_sill 236,62 270,62 c0
dots hail 244,34 248,44 256,36 262,48 266,40 250,52 c14
ellipse lamp_glow 160,14,34,12 14
line lamp_cord 160,0 160,8 c0
ellipse lamp_shade 160,12,8,4 0
ellipse lamp_bulb 160,14,4,2 14
rect floor 0,94,320,42 4
line floor_tile_a 0,104 320,104 c6
line floor_tile_b 0,116 320,116 c6
line floor_seam_a 60,94 60,104 c6
line floor_seam_b 150,104 150,116 c6
line floor_seam_c 240,104 240,116 c6
ellipse puddle 72,124,14,3 1
ellipse puddle_hi 68,123,5,1 9
line rail 18,44 300,44 c0
rect rail_bar 18,43,282,3 0
dots pegs 26,47 58,47 92,47 124,47 156,47 188,47 220,47 252,47 284,47 c0
line hook_a 46,40 46,44 c0
line hook_b 98,40 98,44 c0
line hook_c 150,40 150,44 c0
line hook_d 202,40 202,44 c0
line hook_e 254,40 254,44 c0
poly coat_one 34,48 58,48 62,92 30,92 0
ellipse coat_one_collar 46,50,6,2 6
poly coat_two 84,48 108,48 112,92 80,92 4
line coat_two_fold 96,52 94,90 c0
poly coat_three 136,48 160,48 164,92 132,92 1
ellipse coat_three_collar 148,50,6,2 0
line coat_three_fold 150,52 148,90 c9
poly coat_four 186,48 210,48 214,92 182,92 0
ellipse coat_four_collar 198,50,6,2 6
poly coat_five 238,48 262,48 266,92 234,92 4
line coat_five_fold 250,52 248,90 c0
poly coat_six 264,48 282,48 284,80 262,80 8
rect bench 6,96,30,6 6 e0
dots drip 46,92 50,96 116,92 118,98 218,93 222,99 c1`,
    cycles: [],
    overlays: []
  },
  street: {
    version: 1,
    shot: "Palette: storm. Subject: a wet High street at dusk, hail falling past a lamp-post, with lit windows across the road. Things a player might look at: {street} (the road itself), {pavement} (the wet kerb), {hail} (the falling stones), {lamp} (the lamp-post), {windows} (the lit windows opposite). moves: the hail falls down the picture.",
    draw: `rect sky 0,0,320,70 8
rect sky_band 0,62,320,8 1
rect bldg_left 0,24,100,40 1
rect bldg_right 220,24,100,40 1
rect win_l1 14,34,10,12 14
rect win_l2 40,34,10,12 14
rect win_r1 236,34,10,12 14
rect win_r2 270,34,10,12 14
line bldg_bricks 0,44 100,44 c8
line bldg_bricks2 220,44 320,44 c8
rect road_far 0,70,320,14 8
rect road_mid 0,84,320,14 1
rect road_near 0,98,320,38 8
rect pavement 0,96,320,10 7
line kerb 0,106 320,106 c8
rect puddle_a 150,114,40,4 9
rect puddle_b 40,124,56,4 9
line road_marks 0,88 320,88 c8
rect lamp_post 252,40,3,60 8
ellipse lamp_glow 254,38,6,4 14
dots hail_a 12,5 40,18 66,9 92,30 118,4 140,22 165,11 190,35 214,7 238,26 262,14 288,40 300,8 27,44 78,52 130,58 180,64 226,48 276,70 58,80 144,88 200,96 250,104 310,118 98,22 4,60 188,50 252,60 c15
dots hail_b 33,28 54,40 104,14 150,46 176,28 206,18 232,44 268,30 292,56 14,94 90,70 124,84 162,100 218,116 262,122 304,88 70,122 186,80 c9`,
    cycles: [{ name: "falling hail", areas: ["hail_a", "hail_b"], style: "scroll", dir: "down", ms: 90 }],
    overlays: []
  },
  stairs: {
    version: 1,
    shot: "Palette: lamplight. Subject: narrow back stairs climbing up to the right, a worn rope rail along them, a lit landing above and a dark back hall below-left. Nothing to examine here. moves: nothing",
    draw: `rect wall 0,0,320,136 6
line panels 0,20 320,20 c0
line panels2 0,52 320,52 c0
line panels3 0,84 320,84 c0
line panels4 0,116 320,116 c0
rect hall_dark 0,96,36,40 0
ellipse lamp_halo 160,22,34,20 14
ellipse lamp_glow 160,22,20,12 14
rect lamp_bulb 156,16,8,6 0
rect landing_glow 236,6,84,38 14
rect landing_wall 236,6,84,8 6
rect landing_edge 236,44,84,4 0
poly stairs_riser 60,120 90,120 90,128 60,128 6 e0
poly stairs_riser2 120,104 150,104 150,112 120,112 6 e0
poly stairs_riser3 180,72 210,72 210,80 180,80 6 e0
line tread_lit 30,136 60,120 90,104 120,88 150,72 180,56 210,40 c14
line tread_dark 60,128 90,112 120,96 150,80 180,64 210,48 c0
line grain 40,130 56,130 c0
line grain2 100,116 118,116 c0
line grain3 160,84 176,84 c0
line grain4 200,48 216,48 c0
line shadow 232,40 232,136 c0
line rope 26,104 60,84 96,64 132,44 168,28 200,16 c0
line rope_post1 26,104 26,132 c0
line rope_post2 200,16 200,38 c0
dots rope_knots 60,84 96,64 132,44 c14
rect rail_top 196,12,8,4 14`,
    cycles: [],
    overlays: []
  },
  landing: {
    version: 1,
    shot: "Palette: lamplight. Subject: the landing, a brown-walled hall with a hail-filled window, the stairs down at left, a ladder to a ceiling hatch above, and the bedroom doorway east. Things a player might look at: {window} {stairs} {ladder} {bedroom}. moves: nothing",
    draw: `rect wall 0,0,320,136 6
rect ceiling 0,0,320,16 8
line ceiling_beam 0,16 320,16 c0
line wall_crack_1 30,40 36,52 c0
line wall_crack_2 210,62 216,74 c0
rect lamp_patch 262,40,56,42 14
ellipse lamp_glow 300,60,22,20 14
rect lamp 297,50,6,8 14 e0
rect floor 0,108,320,28 6
rect floor_near 0,122,320,14 14
line plank_1 0,116 320,116 c0
line plank_2 0,128 320,128 c0
rect window_frame 58,28,48,56 8
rect window 62,32,40,48 9
dots hail 64,36 70,44 76,38 84,52 66,58 74,66 90,40 82,62 96,70 68,74 c15
line sash_v 82,32 82,80 c8
line sash_h 62,56 102,56 c8
rect sill 54,82,56,4 7
rect hatch 176,0,30,16 0
line ladder_l 184,32 184,108 c0
line ladder_r 196,32 196,108 c0
line rung_1 184,44 196,44 c0
line rung_2 184,62 196,62 c0
line rung_3 184,80 196,80 c0
line rung_4 184,98 196,98 c0
poly stairs 0,100 30,100 30,112 50,112 50,124 70,124 70,136 0,136 8
line stair_edge_1 0,100 30,100 c7
line stair_edge_2 30,112 50,112 c7
line stair_edge_3 50,124 70,124 c7
rect door_frame 246,40,40,72 14
rect bedroom_dark 252,46,28,62 0
rect door_sill 246,108,40,4 7
line door_crack 262,60 262,70 c0`,
    cycles: [],
    overlays: []
  },
  bedroom: {
    version: 1,
    shot: "Palette: lamplight. Subject: a spare bedroom with an iron bed on the right, a washstand with a cracked {mirror} above it, and a doorway to the landing on the left. Things to look at: {bed}, {mirror}, {washstand}. moves: nothing.",
    draw: `rect wall 0,0,320,94 6
rect wall_top 0,0,320,14 0
dots wallpaper 20,30 44,30 68,30 92,30 116,30 140,30 164,30 188,30 212,30 236,30 260,30 284,30 306,30 32,48 56,48 80,48 104,48 128,48 152,48 176,48 200,48 224,48 248,48 272,48 296,48 c0
ellipse lamp_glow 232,40,18,12 14
ellipse lamp_glow_core 232,40,10,6 15
rect lamp_shade 222,22,20,8 4 e0
line lamp_cord 232,14 232,22 c0
rect window 74,22,26,34 0
rect window_pane 77,25,20,28 9
line window_bar 87,25 87,53 c0
line window_sill 70,56 104,56 c0
rect window_light 92,80,10,14 14
rect floor 0,94,320,42 14
rect floor_far 0,94,320,6 6
line plank1 0,106 320,106 c6
line plank2 0,116 320,116 c6
line plank3 0,126 320,126 c6
line plank_gap1 60,106 60,116 c6
line plank_gap2 170,116 170,126 c6
rect door 6,40,24,54 4 e0
rect door_frame 2,36,3,62 6
rect door_frame_r 31,36,3,62 6
dots door_knob 25,68 c14
rect door_gap 6,40,2,54 0
poly lit_patch 150,94 200,94 190,104 146,104 12
rect bed_head 196,56,4,46 0
rect bed_foot 282,72,4,30 0
line bed_frame 200,102 280,102 c0
rect bed_mattress 202,74,80,12 15 e0
rect bed_blanket 202,68,80,12 4 e0
rect bed_pillow 204,62,18,8 15 e0
rect bed_shadow 198,108,88,4 0
rect washstand_top 100,80,40,4 6 e0
rect washstand_front 102,84,36,20 6
line washstand_grain 104,90 134,90 c0
rect washstand_leg_l 104,104,3,12 0
rect washstand_leg_r 133,104,3,12 0
ellipse basin 120,78,9,3 15
rect jug 128,68,6,10 15 e0
rect mirror 110,42,18,24 9 e0
line mirror_crack 112,44 120,52 c15
line mirror_crack2 120,52 116,62 c15
rect washstand_shadow 98,116,44,3 0
rect rug 150,116,60,5 12
line rug_edge 150,116 210,116 c4`,
    cycles: [],
    overlays: []
  },
  attic: {
    version: 1,
    shot: "Palette: lamplight (brown, black, yellow, blue window). Subject: a low attic under sloping rafters, with old trunks on the boards, a dormer window, a hanging lamp and a ladder down through the floor hatch. Things to look at: {trunk}, {trunks}, {rafters}, {window}, {lamp}, {ladder}, {hatch}. moves: nothing.",
    draw: `rect back_wall 0,0,320,92 6
line wall_crack_1 40,30 46,40 c0
line wall_crack_2 260,50 266,58 c0
poly roof_left 0,0 96,0 30,58 0,80 0 e0
poly roof_right 320,0 224,0 290,58 320,80 0 e0
line rafter_a 96,0 30,58 c0
line rafter_b 224,0 290,58 c0
line rafter_c 40,0 0,30 c0
line rafter_d 280,0 320,30 c0
line beam 0,30 320,30 c0
line rafter_mid 150,0 150,30 c0
rect window_frame 148,24,26,30 0
rect window 150,26,22,26 9
line window_cross 161,26 161,52 c0
line window_bar 150,39 172,39 c0
line lamp_cord 200,0 200,22 c0
ellipse lamp_glow 200,30,18,12 14
ellipse lamp 200,26,5,4 15
rect floor_far 0,92,320,10 6
rect floor_near 0,102,320,34 6
poly light_patch 60,92 120,92 150,136 30,136 14
line board_1 0,104 320,104 c0
line board_2 0,118 320,118 c0
line board_gap_1 90,104 90,118 c0
line board_gap_2 210,118 210,136 c0
rect trunk_left 60,96,36,22 6 e0
rect trunk_left_lid 58,92,40,5 14 e0
line trunk_left_strap 70,96 70,118 c0
rect trunk 220,84,44,26 6 e0
rect trunk_lid 218,80,48,6 14 e0
line trunk_strap 232,84 232,110 c0
rect trunk_low 240,100,26,18 6 e0
rect trunk_low_lid 238,96,30,5 14 e0
poly hatch 126,110 154,110 154,136 126,136 0
line ladder_left 134,110 134,134 c14
line ladder_right 146,110 146,134 c14
line ladder_rung_1 134,116 146,116 c14
line ladder_rung_2 134,122 146,122 c14
line ladder_rung_3 134,128 146,128 c14`,
    cycles: [],
    overlays: []
  }
};

export const endings = {
  return_dog: {
    version: 1,
    shot: "lamplight palette; Mrs Pryce hugging Biscuit in the ballroom as the band strikes up and couples turn to dance; moves: the chandelier lamp flickers warmly.",
    draw: `rect wall 0,0,320,80 6
rect wall_dark 0,0,320,14 0
rect wall_panel_a 0,30,320,2 0
rect wall_panel_b 0,52,320,2 0
rect stage 196,28,108,34 6
rect stage_top 196,28,108,5 14
rect stage_edge 196,62,108,4 0
rect curtain_l 186,20,12,44 4
rect curtain_r 302,20,12,44 4
line rope 160,0 160,12 c0
ellipse glow_outer 160,18,22,12 14
ellipse glow_inner 160,18,12,7 15
ellipse chandelier_bulb 160,18,4,3 14
rect floor 0,80,320,56 6
rect floor_band_a 0,80,320,6 14
rect floor_band_b 0,94,320,4 14
line floor_seam_a 0,104 320,104 c0
line floor_seam_b 0,116 320,116 c0
ellipse shadow_pryce 120,119,14,2 0
ellipse shadow_dog 148,111,9,2 0
ellipse pryce_head 120,70,4,4 6
ellipse pryce_hair 120,67,4,2 7
poly pryce_dress 112,76 128,76 136,118 104,118 5
poly pryce_arm_l 110,80 104,96 110,98 116,84 5
poly pryce_arm_r 130,80 138,94 134,98 126,84 5
ellipse biscuit_body 146,106,8,5 7
ellipse biscuit_head 156,99,4,4 7
ellipse biscuit_ear 153,94,2,3 0
poly biscuit_leg_a 140,110 142,118 144,118 143,110 7
poly biscuit_leg_b 150,110 152,118 154,118 153,110 7
dots biscuit_eye 157,98 c0
line biscuit_tail 138,102 133,96 c7
ellipse band_head_1 214,44,3,3 0
rect band_body_1 210,48,9,14 0
ellipse band_head_2 232,42,3,3 0
rect band_body_2 228,46,9,16 0
ellipse band_head_3 250,44,3,3 0
rect band_body_3 246,48,9,14 0
rect band_drum 262,54,10,8 4
ellipse couple_head_a 52,96,4,4 0
poly couple_body_a 46,100 58,100 62,128 42,128 1
ellipse couple_head_b 66,100,4,4 0
poly couple_body_b 60,104 72,104 76,128 56,128 4
ellipse couple_head_c 268,92,4,4 0
poly couple_body_c 262,96 274,96 278,124 258,124 1
ellipse couple_head_d 290,102,4,4 0
poly couple_body_d 284,106 296,106 300,128 280,128 4
ellipse couple_head_e 186,102,4,4 0
poly couple_body_e 180,106 192,106 196,128 176,128 14
ellipse couple_head_f 216,108,4,4 0
poly couple_body_f 210,112 222,112 226,130 206,130 5
rect chair_stack_l 0,92,14,20 6
rect chair_stack_r 306,92,14,20 6`,
    cycles: [
      {
        name: "chandelier flicker",
        areas: ["chandelier_bulb", "glow_inner"],
        colors: [14, 15],
        style: "flicker",
        ms: [700, 2200]
      }
    ]
  },
  cellar_jump: {
    version: 1,
    shot: "Palette: cellar. Subject: Ted, falling in red jacket, landing among barrels at the foot of the cellar steps, the band's light glowing from the doorway above. moves: the bare bulb by the steps flickers.",
    draw: `rect wall 0,0,320,136 8
line bricks_a 0,20 320,20 c0
line bricks_b 0,44 320,44 c0
line bricks_c 0,68 320,68 c0
dots bricks_d 40,32 120,32 200,56 280,56 c0
rect doorway_glow 14,6,36,30 mix:14,6@0.5
rect doorway 20,10,26,22 14
poly stairs 20,30 52,30 98,96 62,96 6 e0
line stair_lines 30,44 70,44 c0
line stair_lines2 46,64 86,64 c0
line stair_lines3 60,84 92,84 c0
rect floor_far 0,96,320,10 8
line floor_marks 0,100 320,100 c0
rect floor_near 0,106,320,30 1
line floor_cracks 0,116 320,116 c0
rect b1 214,58,32,46 6
ellipse b1_top 230,58,16,5 14
line b1_hoop_a 214,68 246,68 c0
line b1_hoop_b 214,88 246,88 c0
rect b2 262,66,30,38 6
ellipse b2_top 277,66,15,4 14
line b2_hoop 262,80 292,80 c0
rect b3 190,86,24,32 6
ellipse b3_top 202,86,12,4 14
line b3_hoop 190,100 214,100 c0
line barrel_hoop_c 262,96 292,96 c0
poly shadow 200,118 300,118 296,124 204,124 0
ellipse lamp_core 150,14,3,3 14
line lamp_wire 150,0 150,11 c0
ellipse head 120,52,4,4 14 e0
rect jacket 115,57,10,16 4 e0
poly arm_l 115,60 104,48 107,44 117,58 4 e0
poly arm_r 125,60 136,50 138,54 127,64 4 e0
rect leg_l 115,73,4,14 1 e0
rect leg_r 121,73,4,14 1 e0
rect shoe_l 113,87,6,3 0
rect shoe_r 121,87,6,3 0`,
    cycles: [{ name: "lamp flicker", areas: ["lamp_core"], colors: [14, 6], style: "flicker", ms: [700, 2200] }]
  }
};

export const cover = {
  shot: "dwarf composition; storm palette (dark grey, blue, light blue, black, white and yellow for lightning); a small Ted and dog before a huge shattered greenhouse under hail; moves: lightning flickers and hail glints, with a small loop of hail sparkle; question: will Ted find the dog before the dance?",
  draw: `rect sky 0,120,480,150 8
rect sky_low 0,250,480,40 1
ellipse cloud_a 240,140,220,24 0
ellipse cloud_b 90,150,80,16 0
ellipse cloud_c 400,150,90,18 0
rect ground 0,380,480,90 6
rect ground_near 0,430,480,40 8
rect ground_edge 0,430,480,4 0
ellipse glass_glow 240,300,110,120 9
poly greenhouse 130,400 130,170 240,126 350,170 350,400 11 e0
poly roof_left 130,170 240,126 240,150 140,186 1 e0
poly roof_right 240,126 350,170 340,186 240,150 1 e0
rect frame_v 236,126,8,274 0
rect frame_h 130,262,220,6 0
rect pane_a 146,190,30,40 9
rect pane_b 146,280,30,40 9
rect pane_c 290,190,30,40 9
rect pane_d 290,280,30,40 9
poly crack_a 300,205 318,218 308,236 322,252 0
line crack_b 170,300 186,316 180,334 c0
rect door 210,330,24,70 0
rect door_lit 214,334,16,50 14
line stripe_a 140,400 140,170 c8
line stripe_b 340,400 340,170 c8
ellipse ted_head 200,322,5,6 0
rect ted_body 196,329,9,26 0
poly ted_arm_l 196,331 188,350 191,352 198,336 0
poly ted_arm_r 205,331 214,344 211,347 203,336 0
rect ted_leg_a 196,355,4,30 0
rect ted_leg_b 202,355,4,30 0
ellipse dog_body 274,380,11,6 0
ellipse dog_head 285,374,4,4 0
poly dog_ear 283,370 281,366 286,370 0
rect dog_leg_a 268,384,2,6 0
rect dog_leg_b 278,384,2,6 0
line dog_tail 264,377 258,372 c0
poly shadow 180,430 270,430 262,436 186,436 0
poly bolt 372,128 352,176 364,176 346,222 376,168 362,168 0
line streak_a 80,200 96,220 c9
line streak_b 120,230 138,250 c9
line streak_c 400,220 418,240 c9
line streak_d 430,250 446,268 c9
dots hail_a 60,150 90,172 130,140 170,190 210,160 250,150 300,182 340,160 400,190 440,200 c15
dots hail_b 74,220 112,200 160,236 230,210 280,236 320,226 370,250 420,214 455,236 c15
dots hail_c 40,260 100,276 190,268 260,286 330,270 395,290 450,280 c15
ellipse puddle 170,444,40,6 1
ellipse puddle_hi 170,444,24,2 9
line ground_marks_a 40,410 70,410 c8
line ground_marks_b 380,420 420,420 c8
dots snow_flecks 110,470 200,462 300,474 c15
rect cleared_top_band 0,0,480,120 bg
rect cleared_bottom_band 0,470,480,90 bg`,
  cycles: [
    { name: "lightning", areas: ["bolt"], colors: [14], style: "flicker", ms: [400, 2400] },
    { name: "hail_glint", areas: ["hail_a", "hail_b"], colors: [15], style: "pingpong", ms: 500 }
  ],
  loops: [
    {
      name: "hail_sparkle",
      at: [150, 160],
      frames: [["f.f", ".f.", "f.f"], [".f.", "f.f", ".f."]],
      style: "pingpong",
      ms: 500
    }
  ],
  titleAt: "top"
};

export const boxart = {
  shot: "Dwarf composition: a small figure of Ted and a silhouetted dog stand before the huge lit Crown Hotel under falling hail, in the lamplight palette (brown lead, black, yellow, blue window, red), asking whether the lost dog will be found before the dance.",
  titleAt: "top",
  draw: `rect sky 0,96,480,244 0
rect ground 0,340,480,60 6
rect ground_band 0,340,480,8 4
rect hotel 130,140,220,200 6 e0
poly roof 120,140 240,108 360,140 0
rect hotel_front 150,170,180,170 6 e0
rect win_a 166,186,16,20 14
rect win_b 200,186,16,20 14
rect win_c 264,186,16,20 14
rect win_d 298,186,16,20 14
rect win_e 166,228,16,20 1
rect win_f 200,228,16,20 14
rect win_g 264,228,16,20 14
rect win_h 298,228,16,20 1
rect win_i 166,270,16,20 14
rect win_j 298,270,16,20 14
rect door 226,300,28,40 14 e0
rect door_frame 222,296,36,4 0
poly door_spill 214,380 278,380 260,340 232,340 14
rect step 218,336,44,6 6 e0
rect pillar_l 140,300,8,40 14
rect pillar_r 332,300,8,40 14
line crack_a 170,250 176,262 c0
line crack_b 310,250 304,262 c0
dots hail_a 110,120 150,110 190,130 240,100 280,124 320,108 360,126 400,116 440,130 70,150 420,160 130,300 380,260 c15
dots hail_b 90,220 300,150 60,180 460,200 140,350 350,340 c7
ellipse ted_head 92,344,5,5 0
poly ted_body 86,350 98,350 100,366 84,366 0
line ted_legs 88,366 86,378 c0
line ted_legs2 96,366 98,378 c0
line ted_arm 84,352 80,364 c0
line ted_arm2 100,352 104,364 c0
ellipse dog_body 124,366,10,5 0
ellipse dog_head 134,360,4,4 0
poly dog_ear 131,354 130,349 136,355 0
line dog_tail 114,362 110,356 c0
line dog_leg 118,370 118,378 c0
line dog_leg2 128,370 128,378 c0
rect tag 130,380,2,2 14`
};

// The colour the cover and the box art stand on, as the world states it (BRIEF.md §7); a world that states none has none: the game measures it from the rooms.
export const bg = 6;
