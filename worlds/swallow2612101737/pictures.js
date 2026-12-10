// Pictures for "The Swallow Exam" (shared by the world's languages): one per room (12) and one per ending (2), as the world's AI drew them in the short notation
// (BRIEF.md §7); the poster of its page (cover) and its box art. Written by tools/world.mjs add from the hand-in.

export default {
  attic_room: {
    version: 1,
    shot: "noon; a small hot attic room under the {roof}, a sagging bed and the {attic door}; moves: the dust in the sunbeam (the dust recipe: a pingpong)",
    draw: `rect wall 0,0,320,136 fade:14,6/160,18/160,132
poly sky_gable 138,6 182,6 172,44 148,44 11
ellipse gable_win 160,24,15,15 9 e0
line gable_bar_h 145,24 175,24 c0
line gable_bar_v 160,9 160,39 c0
poly ceiling_l 0,0 138,0 148,44 60,58 0,74 mix:6,0@0.45
poly ceiling_r 320,0 182,0 172,44 260,58 320,74 mix:6,0@0.45
poly roof_beam_a 20,26 128,8 132,15 24,33 6
poly roof_beam_b 300,26 192,8 188,15 296,33 6
poly roof_beam_c 78,52 150,40 153,47 80,59 mix:6,0@0.3
poly roof_beam_d 242,52 170,40 167,47 240,59 mix:6,0@0.3
line beam_peg_a 96,46 96,52 c0
line beam_peg_b 224,46 224,52 c0
rect floor 0,102,320,34 fade:6,0/160,102/160,136
line floor_board_a 0,116 320,116 mix:6,0@0.5 c6
line floor_board_b 0,128 320,128 mix:6,0@0.5 c6
poly sunbeam 152,36 176,36 236,128 132,128 mix:,15@0.18
rect attic_door 34,44,48,64 6 e0
rect attic_door_panel 41,52,34,52 mix:6,0@0.35 e0
rect attic_door_knob 72,78,3,3 14
rect attic_door_open 34,44,48,64 0 e0
poly attic_door_open_leaf 34,44 14,52 14,108 34,108 6
rect attic_door_open_panel 18,58,12,40 mix:6,0@0.4
rect bed_frame 214,88,92,10 mix:6,0@0.3 e0
poly mattress 216,78 306,78 300,92 222,92 mix:12,15@0.35 e0
poly mattress_sag 246,78 276,78 268,86 252,86 mix:6,12@0.4
rect pillow 292,66,22,12 15 e0
rect blanket 226,76,46,16 12 e0
rect bed_leg_a 218,96,6,22 6
rect bed_leg_b 296,96,6,22 6
rect trunk 96,84,44,26 6 e0
rect trunk_lid 92,78,52,8 mix:6,0@0.35 e0
line trunk_band 118,78 118,110 c14
rect water_jug 154,88,14,16 mix:9,11@0.5 e0
line jug_handle 168,92 173,98 168,103 c0
dots dust_specks 158,60 166,66 173,74 181,82 190,90 200,98 176,88 160,78 210,106 188,64 152,96 c6
dots dust_glints 168,70 184,86 198,100 162,84 c15
ellipse rug 140,124,52,6 mix:4,6@0.5
line rug_edge 96,124 184,124 c4
rect crate 262,52,26,22 mix:6,0@0.2 e0
line crate_cross_a 262,52 288,74 c0
line crate_cross_b 288,52 262,74 c0
dots wall_crack 58,36 60,40 57,44 61,48 c0
dots mortar_a 108,66 132,88 236,62 92,96 c8
dots mortar_b 268,84 306,98 124,58 c8`,
    cycles: [
      {
        name: "the dust in the sunbeam",
        areas: ["dust_glints"],
        colors: [6, 6, 6, 14, 15],
        style: "pingpong",
        scatter: true,
        ms: 380
      }
    ],
    loops: [],
    overlays: [{ object: "old_postcard", at: [128, 96] }, { object: "pencil", at: [150, 110] }]
  },
  stairs_landing: {
    version: 1,
    shot: "lowsun; a narrow stair landing under a roof slope, one small bright window and stairs rising north to the attic, bakery smell from below; {window}, {stairs}; moves: the dust in the sunbeam (the dust-in-a-sunbeam recipe: a pingpong)",
    draw: `rect wall 0,0,320,136 fade:14,6/46,18/300,132
rect shade_right 236,0,84,136 mix:1,0@0.55
poly roof_l 0,0 132,0 66,42 0,34 mix:6,0@0.5
poly roof_r 320,0 188,0 254,42 320,34 mix:6,0@0.55
line beam 66,42 254,42 c0
rect floor 0,112,320,24 6
line plank_a 0,124 320,124 c0
line plank_b 0,133 320,133 c0
line board_a 60,112 52,136 c0
line board_b 140,112 136,136 c0
line board_c 224,112 228,136 c0
rect win_frame 26,12,66,48 6 e0
rect win_sky 31,17,56,38 fade:14,9/31,17/87,55
line win_bar_v 59,17 59,55 c6
line win_bar_h 31,36 87,36 c6
rect win_sill 22,58,74,6 6 e0
line win_glint 31,17 87,17 c15
poly shaft 34,62 84,62 236,136 118,136 mix:,14@0.18
rect doorway 212,10,74,58 0
rect door_frame 206,6,86,6 6
rect door_frame_l 206,6,6,66 6
rect door_frame_r 292,6,6,66 6
poly stairs 176,136 176,120 202,120 202,105 228,105 228,90 254,90 254,75 276,75 276,136 mix:6,0@0.35 e0
line stair_nosing_a 176,120 202,120 c0
line stair_nosing_b 202,105 228,105 c0
line stair_nosing_c 228,90 254,90 c0
line stair_nosing_d 254,75 276,75 c0
line rail 172,112 272,62 c0
line rail_post_a 190,106 190,122 c0
line rail_post_b 228,88 228,105 c0
line rail_post_c 258,72 258,90 c0
line rail_lit 172,110 272,60 c14
dots dust 96,74 128,88 158,102 118,116 186,96 148,124 214,112 88,104 c6
dots board_nails 52,120 200,118 288,121 c0
poly stool 96,124 132,124 128,130 100,130 6 e0
rect stool_leg_l 100,130,5,6 6
rect stool_leg_r 123,130,5,6 6`,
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
    overlays: []
  },
  bakery: {
    version: 1,
    shot: "cafe; a warm bakery interior, the baker behind the counter, an oven ticking on the right, stairs north and a doorway west; {bun} on the counter, {baker}, {oven}; moves: the oven's glow (the candlelight recipe: a flicker)",
    draw: `rect wall 0,0,320,96 fade:14,6/160,8/160,96
rect floor 0,96,320,40 4
rect floor_shade 0,96,320,8 mix:,0@0.5
poly west_arch 8,34 64,34 64,96 8,96 0 e0
poly west_arch_in 16,42 56,42 56,96 16,96 mix:6,0@0.6
rect stair_door 138,20,52,76 6 e0
rect stair_dark 146,28,36,68 0
rect stair_step1 146,78,36,6 8
rect stair_step2 146,62,36,6 8
rect stair_step3 146,46,36,6 8
line stair_rail 150,90 182,30 c7
rect beam 0,0,320,8 fade:6,0/160,0/160,8
line shelf1 30,52 118,52 c6
line shelf2 30,70 118,70 c6
rect tray_a 40,44,22,6 7 e0
rect tray_b 76,44,22,6 7 e0
rect tray_c 48,62,22,6 7 e0
rect tray_d 84,62,20,6 7 e0
dots tray_hi 44,45 80,45 52,63 88,63 c15
rect oven_body 236,30,76,66 8 e0
rect oven_top 236,30,76,10 6
rect oven_mouth 248,58,52,28 0
rect oven_glow 252,64,44,16 14
rect oven_grate 252,74,44,3 4
line oven_pipe 268,30 268,12 c8
line oven_pipe2 288,30 288,12 c8
dots oven_spark 262,60 280,61 292,63 c12
rect counter 60,92,200,20 6 e0
rect counter_top 54,86,212,8 7 e0
rect counter_front 60,100,200,12 mix:6,0@0.35
rect light_pool 96,112,130,16 mix:,14@0.3
rect flour_sack 18,104,30,26 7 e0
line sack_tie 22,110 44,110 c8
ellipse sack_top 33,104,15,5 15
rect bin_flour 268,110,40,20 8
ellipse baker_head 168,34,7,8 12
poly baker_body 152,44 184,44 190,88 146,88 5 e0
poly baker_apron 158,54 178,54 182,88 154,88 15
line baker_arm_l 154,50 138,70 c5
line baker_arm_r 182,50 198,70 c5
dots baker_hand_l 136,72 c12
dots baker_hand_r 200,72 c12
line baker_hat 158,30 178,30 c15
rect baker_hat_top 160,22,16,8 15
line counter_edge 54,94 266,94 c0
dots flour_dust 120,104 150,118 210,108 240,120 c15`,
    cycles: [
      {
        name: "the oven's glow",
        areas: ["oven_glow"],
        colors: [14, 6],
        style: "flicker",
        ms: [900, 2400]
      }
    ],
    loops: [],
    overlays: [{ object: "bun", at: [104, 72] }]
  },
  street: {
    version: 1,
    shot: "sea; the sunlit main street of Portinho with white walls, blue doors, laundry and geraniums, harbor to the west and studio to the east; {laundry} {geraniums} {bakery} {studio} {harbor}; moves: the harbor water's glints (the shimmer recipe: a pingpong)",
    draw: `rect sky 0,0,320,52 fade:1,11/0,0/0,52
ellipse sun 268,14,11,11 15
dots sun_rays 268,0 246,8 290,8 244,20 292,20 c11
rect sea_far 0,40,96,18 fade:1,3/0,40/0,58
line sea_glint_a 8,46 16,46 c15
line sea_glint_b 30,50 40,50 c11
line sea_glint_c 54,44 60,44 c15
line sea_glint_d 70,52 80,52 c11
rect street 0,88,320,48 fade:12,9/160,88/160,136
rect wall_left 0,30,92,64 15
poly wall_left_shade 60,30 92,30 92,94 60,94 mix:6,15@0.35
poly roof_left 0,30 46,10 92,30 mix:4,5@0.3
rect door_west 12,56,18,34 1 e0
rect win_left 44,44,16,14 9 e0
line win_left_cross 44,51 60,51 c0
line win_left_cross2 52,44 52,58 c0
rect wall_right 214,26,106,70 15
poly wall_right_shade 214,26 240,26 240,96 214,96 mix:6,15@0.4
poly roof_right 214,26 268,6 320,26 mix:4,5@0.3
rect door_studio 288,52,20,42 1 e0
rect win_right 232,40,16,14 9 e0
line win_right_cross 232,47 248,47 c0
line win_right_cross2 240,40 240,54 c0
rect bakery 108,34,104,48 12
poly bakery_roof 108,34 160,18 212,34 mix:6,5@0.35
rect bakery_door 150,54,20,28 6 e0
rect bakery_win_l 120,48,12,10 14 e0
rect bakery_win_r 188,48,12,10 14 e0
rect studio_sign 262,38,44,8 14 e0
rect shop_awn 0,84,92,8 mix:1,3@0.5
rect studio_awn 214,84,106,8 mix:4,12@0.5
rect pot_a 30,74,10,7 6
rect pot_b 70,74,10,7 6
rect pot_c 236,74,10,7 6
rect pot_d 300,74,10,7 6
ellipse geran_a 35,71,7,5 10
ellipse geran_b 75,71,7,5 4
ellipse geran_c 241,71,7,5 10
ellipse geran_d 305,71,7,5 4
dots geran_dot_a 33,70 38,72 c4
dots geran_dot_b 239,70 244,72 c14
line laundry_line 96,40 216,44 c0
line laundry_line2 96,52 216,56 c0
poly sheet_a 118,41 140,41 140,62 118,62 15 e7
poly sheet_b 158,42 176,42 176,58 158,58 11 e0
poly sheet_c 188,43 204,43 204,60 188,60 12 e0
line pole_l 96,34 96,88 c6
line pole_r 216,38 216,88 c6
rect cart_body 128,96,44,14 6 e0
dots wheel_hub 136,112 164,112 c7
rect stone_l 20,120,26,4 mix:7,8@0.4
rect stone_m 110,126,30,4 mix:7,8@0.4
rect stone_r 240,118,28,4 mix:7,8@0.4
rect stone_s 60,100,18,3 mix:7,8@0.5
dots gull_a 120,16 126,14 132,16 c0
dots gull_b 180,10 186,8 192,10 c0`,
    cycles: [],
    loops: [],
    overlays: []
  },
  harbor: {
    version: 1,
    shot: "sea; a small harbor with fishing boats on green water and a crate of silver fish on the quay; {boats} {crate} {quay}; moves: the water's glints (the shimmer recipe: a pingpong), the gulls (the birds-far-off recipe: a loop)",
    draw: `rect sky 0,0,320,54 fade:9,11/0,0/0,54
ellipse sun_glow 264,14,19,19 mix:,15@0.25
ellipse sun 264,14,9,9 15
poly cape_l 0,52 46,39 98,52 mix:3,11@0.6
poly cape_r 320,52 284,43 236,52 mix:3,11@0.6
rect sea 0,52,320,54 fade:11,1/160,52/160,106
poly boat_far 150,66 173,66 169,71 155,71 mix:1,0@0.6
line mast_far 162,66 162,58 c0
poly hull_2 196,80 245,80 235,89 205,89 0
line mast_2 220,80 220,55 c0
line rig_2a 220,55 201,80 c0
line rig_2b 220,55 240,80 c0
poly hull_1 62,86 136,86 123,98 78,98 0
line stripe_1 68,90 129,90 c12
line mast_1 99,86 99,47 c0
line yard_1 82,61 116,58 c0
line rig_1a 99,47 68,86 c0
line rig_1b 99,47 130,86 c0
line mast_top 99,47 99,44 c0
line refl_1 74,101 128,101 c1
line refl_2 203,92 238,92 c1
line glint_a 238,60 252,60 c15
line glint_b 247,68 264,68 c11
line glint_c 234,76 258,76 c15
line glint_d 225,88 256,88 c15
line glint_e 233,98 268,98 c11
line glint_f 84,101 104,101 c11
line glint_g 204,94 220,94 c15
line glint_h 140,74 152,74 c11
rect quay 0,106,320,30 mix:3,0@0.7
line quay_top 0,106 320,106 c11
line seam_1 36,119 96,119 c0
line seam_2 148,125 232,125 c0
line seam_3 254,115 320,115 c0
line joint_1 70,106 70,118 c0
line joint_2 190,119 190,130 c0
line joint_3 268,106 268,115 c0
rect crate 24,112,48,19 0 e11
line slat_1 24,119 72,119 c11
line slat_2 24,126 72,126 c11
ellipse fish_1 34,112,5,2 11
ellipse fish_2 46,111,5,2 15
ellipse fish_3 59,112,5,2 11
dots fish_glints 36,111 47,110 60,111 c15
ellipse rope 124,122,11,4 mix:1,0@0.5
ellipse rope_in 124,122,5,2 mix:3,0@0.5
poly bollard 272,110 288,110 285,126 275,126 0
ellipse bollard_top 280,110,8,3 0 e11
line gull_1 84,24 89,21 94,24 c0
line gull_2 128,14 132,12 136,14 c0`,
    cycles: [
      {
        name: "the water's glints",
        areas: ["glint_a", "glint_b", "glint_c", "glint_d", "glint_e", "glint_f", "glint_g", "glint_h"],
        colors: [15, 11, 9],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: [
      {
        name: "the gulls",
        path: [[336, 12], [-32, 26]],
        travel: 16000,
        pause: 6000,
        frames: [
          [
            "........................",
            "..0..0..................",
            "...000.........00000....",
            "........................",
            "........................"
          ],
          [
            "........................",
            "........................",
            "..00000.........000.....",
            "...............0...0....",
            "........................"
          ],
          [
            "........................",
            "...............0...0....",
            "...000..........000.....",
            "..0..0..................",
            "........................"
          ],
          [
            "........................",
            "........................",
            "..00000........00000....",
            "........................",
            "........................"
          ],
          [
            "........................",
            "..0..0..................",
            "...000..........000.....",
            "...............0...0....",
            "........................"
          ],
          [
            "........................",
            "........................",
            "...000.........00000....",
            "..0..0..................",
            "........................"
          ]
        ],
        style: "loop",
        ms: 340
      }
    ],
    overlays: []
  },
  studio: {
    version: 1,
    shot: "sea; a bright tattoo studio with a chair by the window, jars of brushes and flash on the wall, and Dona Rosa waiting {rosa}; moves: dust in the window beam (the dust in a sunbeam recipe: a pingpong)",
    draw: `rect sky 0,0,320,52 9
rect sea_far 0,30,320,10 3
rect wall 0,0,320,136 fade:15,9/160,0/160,136
rect floor 0,96,320,40 fade:9,3/160,96/160,136
rect floorband 0,96,320,3 mix:9,0@0.4
rect window 24,14,88,64 mix:15,11@0.3 e1
line winbar_v 68,14 68,78 c1
line winbar_h 24,46 112,46 c1
rect beam 24,46,150,50 mix:,15@0.15
ellipse patch 150,110,60,10 mix:,15@0.3
rect shelf 150,34,140,6 6 e0
rect jar1 158,18,10,16 mix:11,15@0.4 e1
rect jar2 176,14,10,20 mix:11,15@0.5 e1
rect jar3 194,20,10,14 mix:11,15@0.3 e1
line brush1 161,18 159,8 c6
line brush2 166,18 167,6 c0
line brush3 179,14 178,4 c6
line brush4 185,14 187,6 c0
line brush5 197,20 196,10 c6
rect flash1 132,52,16,20 15 e0
rect flash2 154,52,16,20 15 e0
rect flash3 176,52,16,20 15 e0
rect flash4 198,52,16,20 15 e0
dots flashart1 137,58 143,64 140,68 c4
dots flashart2 159,58 166,64 162,68 c1
dots flashart3 181,58 187,64 184,68 c4
dots flashart4 203,58 209,64 206,68 c1
rect chairseat 40,84,34,6 6 e0
rect chairback 40,48,6,40 6 e0
line chairleg1 44,90 42,116 c0
line chairleg2 70,90 72,116 c0
line chairleg3 52,90 52,114 c6
rect cushion 42,78,30,7 12 e0
ellipse rosa_head 240,32,7,7 12
poly rosa_hair 233,30 240,22 247,30 247,35 233,35 6
poly rosa_body 228,44 252,44 255,84 225,84 4 e0
line rosa_arm_l 230,50 226,72 c12
line rosa_arm_r 250,50 236,68 c12
line rosa_leg_l 234,84 233,110 c0
line rosa_leg_r 246,84 247,110 c0
poly rosa_skirt 226,68 254,68 256,86 224,86 5 e0
line rosa_lit 229,46 228,80 c14
dots dust1 60,60 80,74 100,88 120,100 90,66 110,80 c15
dots dust2 70,70 95,84 115,94 130,106 105,72 75,80 c15
rect doorway 292,30,24,66 mix:1,0@0.7
line doorframe 292,30 292,96 c0
rect rug 120,112,90,14 mix:12,4@0.5
ellipse shadow_rosa 240,112,22,4 mix:,0@0.6
ellipse shadow_chair 57,114,26,4 mix:,0@0.6`,
    cycles: [
      {
        name: "dust in the beam",
        areas: ["dust1", "dust2"],
        colors: [15, 15, 15, 15, 15, 11, 11, 1],
        rest: 0,
        style: "pingpong",
        scatter: true,
        ms: 380
      }
    ],
    loops: [],
    overlays: []
  },
  supply_shop: {
    version: 1,
    shot: "cafe; a crowded little supply shop in morning light, shelves of paper and jars, the shopkeeper at the counter, the door north; {door} {window} {shelf} {counter} {jar} {shopkeeper} {pencils}; moves: the dust in the sunbeam (the dust in a sunbeam recipe: a pingpong)",
    draw: `rect wall 0,0,320,92 fade:14,6/150,10/150,92
rect floor 0,92,320,44 4
rect floor_shade 0,92,320,10 mix:4,0@0.4
rect door 146,24,30,68 6 e0
rect door_panel 151,30,20,24 mix:6,0@0.35
rect door_panel2 151,58,20,24 mix:6,0@0.35
dots door_nails 155,46 167,46 155,74 167,74 c0
rect window 18,16,52,38 11 e0
rect window_pane 22,20,44,30 15
line window_bar 44,20 44,50 c6
line window_bar2 22,35 66,35 c6
poly beam 26,50 62,50 108,108 40,108 mix:,14@0.22
ellipse glow1 44,35,26,16 mix:,14@0.3
rect shelf1 210,30,96,5 6 e0
rect shelf2 206,58,100,5 6 e0
rect jar_a 216,16,10,14 9 e0
rect jar_b_lid 216,14,10,3 6 e0
rect jar_c 232,18,8,12 11 e0
rect jar_c_lid 232,16,8,2 6 e0
rect jar_d 246,12,12,18 7 e0
rect jar_d_lid 246,10,12,3 6 e0
rect jar_e 264,17,9,13 9 e0
rect jar_e_lid 264,15,9,2 6 e0
rect jar_f 280,15,11,15 11 e0
rect jar_f_lid 280,13,11,2 6 e0
poly bundle1 216,58 232,44 246,58 6 e0
poly bundle2 258,58 272,46 286,58 5 e0
line string1 222,52 240,52 c0
line string2 264,52 280,52 c0
rect paperstack 214,42,22,6 15 e0
rect paperstack2 214,48,22,4 7
rect paperstack3 262,42,20,6 15 e0
rect pencilcup 292,46,12,12 4 e0
line pencil1 294,46 292,36 c14
line pencil2 298,46 299,34 c2
line pencil3 302,46 305,37 c14
rect counter 92,86,168,22 6 e0
rect counter_top 88,82,176,7 14 e0
rect counter_shade 92,100,168,8 mix:6,0@0.4
rect jar_g 108,72,9,10 9 e0
rect jar_g_lid 108,70,9,2 6 e0
rect jar_h 122,74,8,8 11 e0
rect jar_h_lid 122,72,8,2 6 e0
rect jar_i 190,73,10,9 7 e0
rect jar_i_lid 190,71,10,2 6 e0
poly shopkeeper 128,52 168,52 172,86 124,86 8 e0
rect shopkeeper_shirt 132,54,32,30 6 e0
poly apron 136,60 160,60 162,86 134,86 7 e0
rect head 139,32,18,17 12 e0
rect hair 139,32,18,6 0
dots face_shadow 144,44 152,44 c8
line arm_l 132,58 122,74 c6
line arm_r 164,58 174,74 c6
dots dust1 40,58 52,66 64,74 78,84 88,94 c6
dots dust2 48,62 58,70 72,80 84,90 c6
dots dust3 60,60 70,78 96,100 c6
rect crate 8,108,46,22 6 e0
line crate_slat 8,118 54,118 c0
rect crate_paper 12,102,38,7 15 e0
rect stool 250,110,22,8 6 e0
line stool_leg1 252,118 250,132 c6
line stool_leg2 270,118 272,132 c6`,
    cycles: [
      {
        name: "the dust in the sunbeam",
        areas: ["dust1", "dust2", "dust3"],
        colors: [6, 6, 6, 14, 15],
        rest: 45,
        style: "pingpong",
        scatter: true,
        ms: 380
      }
    ],
    loops: [],
    overlays: []
  },
  grandma_house: {
    version: 1,
    shot: "lamplight; grandmother's low dim front room, {grandmother} rocking by the {window}, the {sea chest} against the wall, a way west to the {garden}, a way north to the {kitchen}, a way east to the {bakery}; moves: the dust in the sunbeam (the dust in a sunbeam recipe: a pingpong)",
    draw: `rect wall 0,0,320,97 fade:6,0/70,40/315,95
rect floor 0,97,320,39 fade:6,0/160,97/160,136
rect garden_door 2,34,36,66 0 e6
line garden_door_plank 14,40 14,96 c8
line garden_door_plank2 26,40 26,96 c8
ellipse glow_outer 90,46,66,44 mix:,14@0.08
ellipse glow_mid 88,44,44,32 mix:,14@0.14
rect win_frame 55,19,68,52 6 e0
rect win_sky 60,24,58,42 fade:11,15/60,24/118,66
line win_bar_v 89,24 89,66 c6
line win_bar_h 60,45 118,45 c6
rect win_sill 51,68,76,5 6 e0
poly beam 62,71 116,71 158,132 56,132 mix:,14@0.16
ellipse floor_light 108,121,52,8 mix:,14@0.3
rect kitchen_door 150,27,47,73 mix:6,0@0.55 e0
line kitchen_door_inset 158,38 189,38 c0
line kitchen_door_inset2 158,56 189,56 c0
rect kitchen_knob 188,66,3,3 14
rect bakery_door 272,29,38,75 0 e6
poly bakery_ajar 272,29 280,34 280,99 272,104 mix:,14@0.4
line bakery_frame 272,29 272,104 c6
rect sea_chest_body 205,77,54,23 mix:6,0@0.3 e0
poly sea_chest_lid 203,77 261,77 253,62 211,62 mix:6,0@0.1 e0
line sea_chest_band1 221,64 221,100 c0
line sea_chest_band2 243,64 243,100 c0
dots sea_chest_lock 232,86 c14
rect sea_chest_open_body 205,77,54,23 mix:6,0@0.3 e0
poly sea_chest_open_lid 203,77 261,77 264,46 210,46 mix:6,0@0.15 e0
rect sea_chest_open_dark 207,77,50,9 0
line sea_chest_open_band1 221,79 221,100 c0
line sea_chest_open_band2 243,79 243,100 c0
ellipse rug 128,123,74,11 mix:5,0@0.5
rect shelf 210,44,46,4 6 e0
rect jar_a 214,33,9,11 mix:7,0@0.35 e0
rect jar_b 231,30,10,14 mix:7,0@0.5 e0
rect jar_c 248,35,8,9 mix:7,0@0.3 e0
rect frame_a 30,14,16,12 6 e0
rect frame_a_in 33,17,10,6 8
rect frame_b 125,12,13,16 6 e0
rect frame_b_in 128,15,7,10 1
line chair_post_l 108,58 108,110 c0
line chair_post_r 131,58 131,110 c0
poly chair_top 104,60 135,60 132,52 107,52 mix:6,0@0.4 e0
line chair_slat1 115,62 115,88 c6
line chair_slat2 124,62 124,88 c6
poly grandmother_skirt 101,96 138,96 145,121 94,121 mix:8,0@0.35 e0
poly grandmother_shawl 103,80 136,80 141,101 98,101 mix:5,0@0.4 e0
ellipse grandmother_head 119,71,6,7 mix:7,0@0.25 e0
dots grandmother_bun 119,63 119,64 c7
line rocker_front 96,129 145,129 c0
line rocker_tip1 96,129 100,124 c0
line rocker_tip2 145,129 141,124 c0
ellipse shell 70,66,3,2 12
dots dust 74,84 88,96 101,106 94,88 112,112 126,122 84,112 108,124 132,128 118,100 c6
dots spark_hi 232,86 c15`,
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
    overlays: [{ object: "swallow_flash", at: [150, 108] }]
  },
  kitchen: {
    version: 1,
    shot: "lamplight; a small warm kitchen with a wood stove, a {kettle} on the hob, a shelf of jars and a basket of onions; moves: the stove's fire (the fire recipe: a random blaze), the firelight (the candlelight recipe: a flicker)",
    draw: `rect wall 0,0,320,96 fade:6,0/20,10/300,110
rect floor 0,96,320,40 mix:4,0@0.3
line base 0,96 320,96 c0
rect pipe 88,4,14,44 mix:8,0@0.4 e0
rect stove_body 40,44,96,52 8 e0
rect stove_top 34,40,108,8 6 e0
ellipse hob_left 62,40,10,2 0
ellipse hob_right 112,40,10,2 0
rect firedoor 56,60,48,28 mix:6,0@0.5 e0
rect firebox 62,64,36,20 0
dots firecoals 70,80 78,81 88,80 66,81 c4
rect glow_wall 146,44,26,44 mix:,14@0.25
rect glow_floor 34,104,160,14 mix:,14@0.18
line kettle_handle 103,28 112,19 121,28 c0
ellipse kettle_body 112,33,12,8 4 e0
poly kettle_spout 122,30 131,26 124,36 4 e0
rect kettle_lid 109,24,7,3 4 e0
dots kettle_glint 106,30 108,29 c14
rect shelf 204,34,106,6 6 e0
line bracket_l 210,40 216,47 c0
line bracket_r 296,40 290,47 c0
rect jar_a 212,19,13,15 mix:9,6@0.35 e0
rect jar_a_lid 212,16,13,4 6 e0
dots jar_a_fill 216,26 219,28 221,25 c14
rect jar_b 233,21,11,13 mix:9,6@0.35 e0
rect jar_b_lid 233,18,11,4 6 e0
dots jar_b_fill 236,28 239,26 241,29 c12
rect jar_c 252,19,13,15 mix:9,6@0.35 e0
rect jar_c_lid 252,16,13,4 6 e0
dots jar_c_fill 256,27 259,25 262,28 c10
rect jar_d 273,22,12,12 mix:9,6@0.35 e0
rect jar_d_lid 273,19,12,4 6 e0
dots jar_d_fill 277,29 280,27 282,30 c14
ellipse basket_shadow 250,124,44,4 mix:,0@0.5
poly basket 218,102 284,102 274,124 228,124 6 e0
line basket_weave 224,110 278,110 c0
line basket_weave2 228,117 274,117 c0
ellipse onion_a 232,98,8,6 12 e0
ellipse onion_b 249,97,8,6 12 e0
ellipse onion_c 266,98,8,6 12 e0
line onion_tip_a 232,92 231,89 c5
line onion_tip_b 249,91 250,88 c5
line onion_tip_c 266,92 265,89 c5
line stool_leg1 14,118 18,134 c0
line stool_leg2 38,118 34,134 c0
ellipse stool_seat 26,114,17,5 0
rect stove_shadow 36,94,104,4 mix:,0@0.5
dots wall_specks 176,26 180,30 60,22 c0`,
    cycles: [
      {
        name: "the firelight",
        areas: ["glow_wall", "glow_floor"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      }
    ],
    loops: [
      {
        name: "the stove's fire",
        at: [72, 68],
        frames: [
          [
            "....cc......",
            "...c44c.....",
            "..c4444c....",
            ".c44e44c....",
            ".c4ee4c.....",
            "c4eeee4c....",
            "ceeeefc.....",
            "ceefffec....",
            "cccccccc...."
          ],
          [
            "....c.......",
            "...ccc......",
            "..c44cc.....",
            ".c4444c.....",
            ".c4e44c.....",
            "c44ee4c.....",
            "c4eeef4c....",
            "ceefffec....",
            "cccccccc...."
          ],
          [
            ".....c......",
            "...cccc.....",
            "..cc44c.....",
            ".c44444c....",
            ".c4eee4c....",
            "c44eef4c....",
            "c4eefec.....",
            "ceefffec....",
            "cccccccc...."
          ],
          [
            "....cc......",
            "..cccc......",
            "..c444c.....",
            ".c44e4c.....",
            "c44ee4cc....",
            "c4eef4c.....",
            "ceefffc.....",
            "ceefffec....",
            "cccccccc...."
          ]
        ],
        style: "random",
        ms: 240
      }
    ],
    overlays: [{ object: "cooking_oil", at: [296, 104] }]
  },
  garden: {
    version: 1,
    shot: "sea; a sunny summer back garden with lemon trees and a broken bench, the sea beyond; {lemon}, {bench}; moves: the sea's sheen (the sheen recipe: a rotate), bees over the fallen fruit (a small own loop)",
    draw: `rect sky 0,0,320,44 fade:9,15/160,0/160,44
ellipse sun 268,18,9,9 15
rect sea_far 0,42,320,20 3
line sheen_a 30,49 78,49 c11
line sheen_b 130,54 178,54 c11
line sheen_c 240,47 290,47 c11
rect headland 0,38,66,10 1
rect wall_back 0,58,320,18 fade:15,7/160,58/160,76
rect ground 0,76,320,60 fade:12,5/160,76/160,136
rect path 128,84,96,52 mix:12,15@0.35
rect doorway 272,34,44,44 0
poly wall_east 268,30 320,26 320,80 268,80 mix:15,7@0.3 e0
poly door_leaf 274,36 296,34 296,76 274,78 mix:6,0@0.4 e0
rect door_dark 296,34,18,44 0
poly tree_left_trunk 36,66 52,66 56,108 32,108 6 e0
ellipse tree_left_a 40,48,34,22 2
ellipse tree_left_b 22,62,18,12 10
ellipse tree_left_c 62,60,16,11 2
poly tree_right_trunk 216,70 230,70 234,110 212,110 6 e0
ellipse tree_right_a 224,52,30,20 2
ellipse tree_right_b 208,64,15,10 10
ellipse tree_right_c 244,62,14,10 2
dots fallen 150,116 176,124 122,126 196,118 c14
poly bench_seat 96,102 176,100 178,110 98,112 6 e0
line bench_leg_a 106,112 104,130 c0
line bench_leg_b 166,110 168,128 c0
poly bench_back 98,82 176,80 176,92 98,94 mix:6,0@0.45 e0
line bench_slat 102,88 172,86 c0
poly bench_broken 128,82 152,81 148,92 130,93 mix:6,0@0.7 e0
rect bench_crack 138,82,4,11 0
dots lemon_drop 150,104 154,106 147,107 c14
dots bees_dots 118,108 190,112 140,120 c14
ellipse glow_sun 268,18,16,16 mix:,15@0.25
line lit_edge_trunk 33,68 35,106 c12
line lit_edge_bench 99,83 175,81 c12
dots sparkle_fruit 58,54 232,48 c15`,
    cycles: [
      {
        name: "the sea's sheen",
        areas: ["sheen_a", "sheen_b", "sheen_c"],
        colors: [3, 1, 11],
        style: "rotate",
        ms: 1100
      }
    ],
    loops: [
      {
        name: "bees",
        path: [[-16, 100], [336, 94]],
        travel: 18000,
        pause: 3000,
        frames: [
          ["............", ".0.......0..", "............", "............"],
          ["............", "...0...0....", "............", "............"],
          ["............", ".....0.0....", "............", "............"],
          ["............", "...0...0....", "............", "............"]
        ],
        style: "loop",
        ms: 200
      }
    ],
    overlays: []
  },
  seafront_walk: {
    version: 1,
    shot: "sea; a seafront walk with benches, the pier west and the harbor east, swallows over the waves; {benches}, {pier}, {harbor}; moves: the water's glints (the shimmer recipe: a pingpong), the swallows (the birds recipe: a travelling loop)",
    draw: `rect sky 0,0,320,60 fade:11,3/160,0/160,60
ellipse sun 168,16,9,9 15
dots sun_glow 150,14 186,14 160,4 176,4 168,30 152,26 184,26 c15
rect sea 0,58,320,40 fade:11,1/160,58/160,98
line far_coast 200,57 236,55 268,57 300,54 319,56 c8
poly pier_deck 0,84 96,84 96,92 0,92 6 e0
line pier_edge 0,84 96,84 c0
rect pier_post_a 12,92,5,26 0
rect pier_post_b 40,92,5,24 0
rect pier_post_c 68,92,5,22 0
rect harbor_h1 232,34,26,26 6 e0
rect harbor_h2 262,42,24,20 8 e0
rect harbor_h3 290,28,28,32 6 e0
rect harbor_roof 228,31,34,5 0
rect harbor_roof2 286,25,34,5 0
dots harbor_win 240,44 250,44 272,52 298,38 308,38 240,54 c15
rect path 0,96,320,40 fade:7,8/160,96/160,136
line pave_a 0,108 320,108 c8
line pave_b 0,122 320,122 c8
line pave_c 60,96 44,136 c8
line pave_d 130,96 128,136 c8
line pave_e 205,96 218,136 c8
line pave_f 272,96 292,136 c8
poly bench_a_seat 56,112 96,112 96,117 56,117 6 e0
poly bench_a_back 56,98 60,98 60,112 56,112 6
rect bench_a_leg1 60,117,4,10 0
rect bench_a_leg2 86,117,4,10 0
line bench_a_slat 56,103 60,103 c0
poly bench_b_seat 196,110 236,110 236,115 196,115 6 e0
poly bench_b_back 232,96 236,96 236,110 232,110 6
rect bench_b_leg1 200,115,4,10 0
rect bench_b_leg2 226,115,4,10 0
line bench_b_slat 232,101 236,101 c0
line glint_a 120,66 128,66 c15
line glint_b 150,70 160,70 c11
line glint_c 182,64 188,64 c15
line glint_d 96,74 106,74 c11
line glint_e 210,72 220,72 c15
line glint_f 140,80 152,80 c11
line glint_g 240,68 248,68 c11
line glint_h 66,70 73,70 c15
dots spray_a 20,88 34,90 52,87 c11
dots spray_b 14,74 88,72 c9
line rail_top 100,96 160,96 c6
rect rail_post_a 108,92,3,6 6
rect rail_post_b 132,92,3,6 6
rect rail_post_c 156,92,3,6 6`,
    cycles: [
      {
        name: "the glints",
        areas: ["glint_a", "glint_b", "glint_c", "glint_d", "glint_e", "glint_f", "glint_g", "glint_h"],
        colors: [15, 11, 9],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: [
      {
        name: "the swallows",
        path: [[340, 18], [-40, 34]],
        travel: 16000,
        pause: 5000,
        frames: [
          ["0...0.........", ".000.0........", ".....0........"],
          ["..............", "0...0...0.....", ".000...0......"],
          ["..............", ".....0........", "0...0.0...0..."],
          ["..............", ".000.0...0....", "0...0..000...."],
          ["0...0.........", ".000..........", ".....0........"],
          ["..............", "0...0.........", ".000.........."]
        ],
        style: "loop",
        ms: 340
      }
    ],
    overlays: []
  },
  pier: {
    version: 1,
    shot: "sea; a long wooden pier running out over green water, the ferry waiting at its end, gulls wheeling; {ferry}, {pier}, {water}; moves: the water's glints (the shimmer recipe: a pingpong), the gulls (the birds recipe: a travelling loop)",
    draw: `rect sky 0,0,320,50 fade:9,15/0,0/0,50
ellipse sun 262,14,10,10 15
dots sun_glint 262,14 258,10 268,18 256,16 268,10 c15
rect sea 0,50,320,86 fade:11,1/0,50/0,136
line wave_a 20,66 60,66 c11
line wave_b 240,74 300,74 c11
line wave_c 30,96 84,96 c3
line wave_d 236,104 300,104 c3
line wave_e 130,120 190,120 c11
poly headland 268,46 320,40 320,50 268,50 8
rect house_a 280,38,12,9 7
poly roof_a 278,38 286,32 296,38 6
rect house_b 300,42,9,7 8
poly pier_deck 96,136 224,136 178,64 146,64 6
line pier_edge_l 96,136 146,64 c0
line pier_edge_r 224,136 178,64 c0
line plank_1 108,124 212,124 c0
line plank_2 118,112 204,112 c0
line plank_3 127,101 197,101 c0
line plank_4 134,91 191,91 c0
line plank_5 140,82 186,82 c0
line plank_6 145,74 182,74 c0
line pier_mid 160,136 162,64 c8
rect post_l1 104,120,6,16 6 e0
rect post_r1 210,120,6,16 6 e0
rect post_l2 132,88,5,14 6 e0
rect post_r2 185,88,5,14 6 e0
rect post_end_l 146,56,5,12 6 e0
rect post_end_r 172,56,5,12 6 e0
ellipse post_cap_l 148,55,3,2 8
ellipse post_cap_r 174,55,3,2 8
poly hull 128,52 204,52 196,64 136,64 0
rect cabin 148,38,40,14 15 e0
rect cabin_band 148,46,40,4 1
rect stack 176,30,7,9 4 e0
line mast 158,38 158,22 c0
line boom 158,26 172,32 c0
poly flag 158,22 166,24 158,27 12
rect rail 140,50,52,2 8
ellipse deckhand_head 186,34,3,3 0
poly deckhand_body 182,37 190,37 192,50 180,50 0
line deckhand_arm 183,40 176,47 c0
ellipse rope_coil 173,49,4,2 12 e0
line glint_a 150,58 158,58 c15
line glint_b 164,62 172,62 c11
line glint_c 138,66 146,66 c15
line glint_d 176,70 184,70 c11
line glint_e 120,76 130,76 c15
line glint_f 196,78 206,78 c11
line glint_g 84,88 96,88 c11
line glint_h 226,92 238,92 c15
line glint_i 150,84 160,84 c11
line glint_j 60,110 74,110 c15
line glint_k 250,116 266,116 c11
dots gull_still 96,26 210,18 236,30 c0`,
    cycles: [
      {
        name: "the water's glints",
        areas: [
          "glint_a",
          "glint_b",
          "glint_c",
          "glint_d",
          "glint_e",
          "glint_f",
          "glint_g",
          "glint_h",
          "glint_i",
          "glint_j",
          "glint_k"
        ],
        colors: [15, 11, 9],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: [
      {
        name: "the gulls",
        path: [[-30, 14], [350, 26]],
        travel: 16000,
        pause: 6000,
        frames: [
          ["....0...0.....", "...000.000....", ".....0.0......"],
          ["..............", "...0000000....", "..0..0.0..0..."],
          ["..............", "....000.000...", "..0..0.0..0..."],
          ["..............", "...0000000....", ".....0.0......"]
        ],
        style: "loop",
        ms: 340
      }
    ],
    overlays: []
  }
};

export const endings = {
  pass_exam: {
    version: 1,
    shot: "sea; Dona Rosa holds the signed certificate up to the light while swallows cross the harbour outside the studio window; moves: the harbour water's glints (the shimmer recipe: a pingpong), the swallows crossing (a travelling loop)",
    draw: `rect wall 0,0,320,100 fade:15,11/160,14/160,100
rect floor 0,100,320,36 fade:12,0/160,100/160,136
rect win_sky 10,12,300,36 fade:15,11/160,12/160,48
rect win_sea 10,48,300,28 fade:3,1/160,48/160,76
poly headland 10,46 64,39 96,46 0
poly headland_r 236,46 282,41 310,46 0
line mast_a 128,38 128,47 c0
line mast_b 140,42 140,47 c0
line masthead 124,40 132,40 c0
rect frame_top 8,10,304,3 0
rect frame_bot 8,74,304,4 0
rect frame_l 8,10,3,68 0
rect frame_r 309,10,3,68 0
rect mull_l 108,10,3,68 0
rect mull_r 208,10,3,68 0
rect mull_mid 8,46,304,2 0
rect sill 6,76,308,6 mix:12,0@0.4
line glint_a 36,58 43,58 c15
line glint_b 58,64 65,64 c11
line glint_c 120,55 127,55 c15
line glint_d 168,63 175,63 c11
line glint_e 246,58 253,58 c15
rect contact_shadow 30,124,260,5 mix:,0@0.5
poly tabletop 30,100 290,100 300,108 20,108 mix:12,0@0.45 e0
rect leg_l 44,108,8,22 mix:12,0@0.6
rect leg_r 268,108,8,22 mix:12,0@0.6
rect certsheet 150,96,30,5 15 e0
rect jar_l 44,86,12,14 11 e0
line brush_l1 47,78 48,86 c0
line brush_l2 52,77 52,86 c0
line brush_l3 55,80 54,86 c0
rect jar_r 266,86,12,14 11 e0
line brush_r1 270,79 271,86 c0
line brush_r2 275,77 275,86 c0
ellipse rosa_head 84,56,6,7 0
poly rosa_body 71,65 99,65 104,101 66,101 0
rect rosa_leg_l 74,101,7,27 0
rect rosa_leg_r 90,101,7,27 0
poly rosa_arm_up 96,67 110,52 114,56 100,71 0
poly rosa_arm_low 70,67 61,88 66,92 76,71 0
poly cert 108,40 124,38 126,50 110,52 15 e0
line chairback 251,64 256,103 c0
rect chairseat 214,100,46,5 0
line chairleg 250,105 252,128 c0
ellipse app_head 224,68,6,7 1 e0
poly app_torso 208,76 240,76 243,102 205,102 1 e0
poly app_legs 212,102 244,102 244,111 212,111 1 e0
rect app_calf 232,111,6,17 1 e0
dots brush_tips 47,76 52,75 55,78 270,77 275,75 c14`,
    cycles: [
      {
        name: "the harbour glints",
        areas: ["glint_a", "glint_b", "glint_c", "glint_d", "glint_e"],
        colors: [15, 11, 3],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: [
      {
        name: "the swallows crossing the harbour",
        path: [[-28, 16], [348, 32]],
        travel: 16000,
        pause: 6000,
        frames: [
          [
            "..0...0.................",
            "..000...................",
            "........................",
            "..............000.......",
            ".............0...0......",
            "........................",
            "........................"
          ],
          [
            "........................",
            "..00000.................",
            "........................",
            "........................",
            ".............00000......",
            "........................",
            "........................"
          ],
          [
            "........................",
            "..000...................",
            "..0...0.................",
            ".............0...0......",
            "..............000.......",
            "........................",
            "........................"
          ],
          [
            "........................",
            "..00000.................",
            "........................",
            "........................",
            ".............00000......",
            "........................",
            "........................"
          ],
          [
            "..0...0.................",
            "..000...................",
            "........................",
            "..............000.......",
            ".............0...0......",
            "........................",
            "........................"
          ],
          [
            "........................",
            "..00000.................",
            "........................",
            "........................",
            ".............00000......",
            "........................",
            "........................"
          ]
        ],
        style: "loop",
        ms: 340
      }
    ]
  },
  board_ferry: {
    version: 1,
    shot: "sea; the ferry pulling away from Portinho pier as gulls wheel over green water; moves: the gulls far off (the birds far off recipe: a travelling loop), the water's glints (the shimmer recipe: a pingpong)",
    draw: `rect sky 0,0,320,74 fade:1,11/0,0/0,74
rect sea 0,74,320,62 fade:3,1/0,74/0,136
poly hill 0,66 60,54 118,62 150,70 150,74 0,74 mix:8,1@0.4
dots town 28,60 44,57 63,58 82,60 100,62 c0
rect townhall 52,52,8,9 mix:6,0@0.6
poly roof 50,52 56,47 62,52 6
line chairleg 118,62 118,57 c0
line chairback 116,53 116,58 121,58 121,53 c0
rect pier_deck 0,96,150,12 mix:6,0@0.25
poly pier_edge 0,96 150,84 150,96 0,108 6 e0
line planks 8,104 142,90 c0
line planks2 8,110 142,96 c0
rect post1 18,104,6,30 6 e0
rect post2 62,96,6,32 6 e0
rect post3 108,88,6,30 6 e0
poly hull 176,84 268,84 252,100 192,100 4 e0
rect hullstripe 180,88,84,3 12
rect cabin 202,66,44,18 15 e0
rect funnel 222,56,10,12 4 e0
dots windows 208,74 218,74 228,74 238,74 c1
line mast 244,66 244,52 c0
poly flag 244,52 254,54 244,57 12
line wake1 176,100 150,106 c11
line wake2 262,100 288,107 c11
line glint_a 120,112 128,112 c15
line glint_b 150,120 158,120 c11
line glint_c 210,116 220,116 c15
line glint_d 246,124 254,124 c11
line glint_e 60,124 68,124 c15
line glint_f 95,116 101,116 c11
dots gullstill 40,26 88,18 140,30 c15`,
    cycles: [
      {
        name: "the water's glints",
        areas: ["glint_a", "glint_b", "glint_c", "glint_d", "glint_e", "glint_f"],
        colors: [15, 11, 3],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: [
      {
        name: "the gulls",
        path: [[-20, 18], [340, 34]],
        frames: [
          ["0...0....0...0..", ".000......000...", "................"],
          ["................", "00000...00000...", "................"],
          ["................", ".000......000...", "0...0....0...0.."],
          ["................", "00000...00000...", "................"],
          ["................", "00000...00000...", "................"],
          ["................", "00000...00000...", "................"]
        ],
        style: "loop",
        ms: 340,
        travel: 16000,
        pause: 6000
      }
    ]
  }
};

export const cover = {
  shot: "the dwarf; sea palette; a tiny apprentice with her kit bag on the end of the pier, gazing up beneath one enormous swallow crossing the bright harbour sky above Portinho; will her single day be enough to prove her art?; moves: the sun-path glints on the water (the shimmer recipe: pingpong, scatter), the glint running along the swallow's wing (the glint-along-an-edge recipe: a rotate sweep), birds far off (the birds-far-off recipe: a travelling loop)",
  draw: `rect sky 0,120,480,215 fade:11,3/240,120/240,330
ellipse sun_glow 372,172,46,46 mix:,15@0.35
ellipse sun 372,172,24,24 15
poly wing_l 205,205 55,138 95,205 200,238 0
poly wing_r 235,205 425,132 385,200 240,238 0
poly tail_l 210,258 182,320 200,262 0
poly tail_r 230,258 258,320 240,262 0
ellipse body 220,232,17,27 0
ellipse head 220,205,10,10 0
line wg1 62,142 105,160 c11
line wg2 105,160 150,180 c11
line wg3 150,180 200,202 c11
line wg4 420,136 375,152 c11
line wg5 375,152 330,170 c11
line wg6 330,170 242,203 c11
rect bld1 20,286,46,44 mix:6,3@0.5
rect bld2 78,270,34,60 mix:6,3@0.45
poly roof2 74,270 95,248 116,270 mix:6,3@0.45
rect bld3 128,292,52,38 mix:5,3@0.5
rect tower 322,252,28,78 mix:6,3@0.35
poly tower_roof 316,252 336,224 356,252 mix:6,3@0.35
rect bld4 372,290,60,40 mix:6,3@0.5
rect bld5 440,300,40,30 mix:6,3@0.5
rect sea 0,325,480,120 fade:3,1/240,325/240,445
poly far_sail 108,306 108,278 122,306 15
rect far_hull 104,306,22,5 mix:1,3@0.4
poly ferry_hull 300,344 396,344 378,362 318,362 0
rect ferry_cabin 330,330,42,14 0
rect ferry_funnel 352,320,8,10 0
dots ferry_lights 338,336 352,336 366,336 c15
line g1 336,352 342,352 c15
line g2 352,356 358,356 c11
line g3 368,360 375,360 c15
line g4 330,368 338,368 c11
line g5 356,374 364,374 c15
line g6 384,370 391,370 c11
line g7 344,386 353,386 c15
line g8 372,394 382,394 c11
line g9 330,410 341,410 c11
rect post1 150,398,12,60 0
rect post2 232,398,12,50 0
poly deck 130,400 250,400 302,470 58,470 6
line plank1 118,428 264,428 c0
line plank2 96,452 286,452 c0
line pier_rim 130,400 250,400 c9
line girl_arm_l 177,352 161,378 c0
line girl_arm_r 194,352 207,377 c0
poly girl_top 174,341 196,341 203,386 167,386 0
rect girl_leg1 175,386,9,24 0
rect girl_leg2 188,386,9,24 0
ellipse girl_head 185,330,7,8 0
line girl_rim 196,345 201,384 c12
rect kit_bag 152,376,12,14 6 e0`,
  cycles: [
    {
      name: "the harbour shimmer",
      areas: ["g1", "g2", "g3", "g4", "g5", "g6", "g7", "g8", "g9"],
      colors: [15, 11, 9],
      style: "pingpong",
      scatter: true,
      ms: 420
    },
    {
      name: "the swallow wing glint",
      areas: ["wg1", "wg2", "wg3", "wg4", "wg5", "wg6"],
      colors: [15, 15, 11],
      rest: 33,
      style: "rotate",
      sweep: true,
      ms: 110
    }
  ],
  loops: [
    {
      name: "birds far off",
      path: [[-20, 158], [500, 206]],
      travel: 16000,
      pause: 6000,
      frames: [
        ["0...0........", ".000.........", ".......000.", "........0..0", "............."],
        [".............", "00000..00000", ".............", ".............", "............."],
        [".............", ".000...000.", "0...0..0..0", ".............", "............."],
        [".......0..0", "00000..000.", ".............", ".............", "............."],
        [".............", "00000..00000", ".............", ".............", "............."],
        [".............", "00000..00000", ".............", ".............", "............."]
      ],
      style: "loop",
      ms: 340
    }
  ],
  titleAt: "top"
};

export const boxart = {
  shot: "a harbour morning; sea palette; a tiny girl on the pier looking up at a huge swallow soaring overhead like a tattoo flash; can she earn her own studio today?",
  draw: `rect sky 0,0,480,178 fade:1,15/240,0/240,178
ellipse sun 384,48,15,15 15
dots sun_glow 352,30 418,66 398,24 428,44 c15
poly headland_l 0,158 84,136 148,160 148,178 0,178 mix:1,15@0.55
rect town_a 300,152,26,24 mix:8,15@0.5
poly roof_a 296,152 313,138 330,152 mix:12,15@0.4
rect town_b 340,158,20,18 mix:8,15@0.5
poly roof_b 336,158 350,147 364,158 mix:12,15@0.4
rect town_c 380,150,22,26 mix:8,15@0.5
poly roof_c 376,150 391,137 406,150 mix:12,15@0.4
rect light_house 428,146,11,30 mix:15,9@0.3
rect light_top 424,138,19,9 12
dots light_glint 429,142 438,142 c15
rect sea 0,178,480,126 fade:11,3/240,178/240,304
poly ferry_hull 196,196 268,196 254,206 210,206 mix:1,11@0.45
rect ferry_cab 224,184,30,12 mix:1,11@0.45
dots ferry_win 230,189 240,189 250,189 c15
line ferry_wake 176,210 288,210 c11
poly rock_r 366,272 480,252 480,304 392,304 0
poly rock_shade 400,282 480,264 480,304 420,304 mix:8,0@0.6
poly sail_boat 58,214 116,214 104,226 70,226 0
line boat_mast 88,176 88,212 c0
poly boat_sail 92,178 92,208 116,208 15
poly boat_sail2 84,184 84,208 64,208 7
rect pier 0,264,236,12 6
rect pier_side 0,276,236,6 fade:6,0/118,276/118,282
rect post_a 22,272,9,32 6
rect post_b 96,272,9,32 6
rect post_c 176,272,9,32 6
line rim_a 22,272 31,272 c14
line rim_b 96,272 105,272 c14
line rim_c 176,272 185,272 c14
poly wing_left 30,24 204,98 230,126 150,112 0
poly wing_right 450,24 276,98 250,126 330,112 0
line wing_left_rim 36,30 200,100 c15
poly body 240,90 263,107 267,142 240,163 213,142 217,107 0
poly tail 238,156 198,226 234,179 246,179 282,226 246,156 0
ellipse throat 240,112,6,5 12
line body_rim 219,106 240,92 261,106 c9
dots far_birds 150,120 292,64 332,150 c1
poly girl_head 128,226 137,219 146,226 146,240 128,240 0
poly girl_tail 128,228 116,244 126,238 0
poly girl_body 126,242 148,242 153,272 121,272 0
ellipse girl_bun 137,217,4,3 0
rect girl_leg_l 128,272,7,28 0
rect girl_leg_r 141,272,7,28 0
line girl_arm 127,248 116,262 c0
line girl_rim 146,244 151,270 c12
ellipse case_at_feet 158,296,10,4 mix:0,0@0.7
dots sparkle_sea 250,232 290,246 330,224 380,240 420,262 c15`,
  titleAt: "bottom"
};

// The colour the cover and the box art stand on, as the world states it (BRIEF.md §7); a world that states none has none: the game measures it from the rooms.
export const bg = 6;
