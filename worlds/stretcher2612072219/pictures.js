// Pictures for "The Stretcher at Fellbeck House" (shared by the world's languages): one per room (8) and one per ending (2), as the world's AI drew them in the short notation
// (BRIEF.md §7); the poster of its page (cover) and its box art. Written by tools/world.mjs add from the hand-in.

export default {
  boot_room: {
    version: 1,
    shot: "storm; a damp boot room after hail; {boot door}, {window}, {coats}, {boots}, {drying rack}, {puddle}; moves: the rain beyond the window (the rain recipe: two scrolls), the puddle's glints (the shimmer recipe: a pingpong)",
    draw: `rect ceiling 0,0,320,14 8
rect wall 0,14,320,80 8
line wall_crack_a 40,20 52,34 46,46 c0
line wall_crack_b 250,18 238,30 246,42 c0
dots wall_damp 30,60 90,24 130,52 286,60 210,34 c0
rect wainscot 0,70,320,24 1
line wainscot_top 0,70 320,70 c0
rect floor_far 0,94,320,14 1
rect floor_near 0,108,320,28 8
line floor_step 0,108 320,108 c0
poly light_patch 26,94 66,94 92,134 8,134 9
rect window_frame 18,26,64,52 0
rect window_sky 21,29,58,46 1
line rain_far 26,34 24,42 c9
line rain_far2 36,32 34,40 c9
line rain_far3 46,38 44,46 c9
line rain_far4 56,33 54,41 c9
line rain_far5 66,37 64,45 c9
line rain_near 31,30 28,44 c15
line rain_near2 50,31 47,45 c15
line rain_near3 70,30 67,44 c15
rect window_bar_v 47,29,4,46 0
rect window_bar_h 21,50,58,4 0
dots window_beads 28,40 42,33 60,44 74,36 c15
rect sill 14,78,72,5 8 e0
line rack_post_a 236,58 236,96 c0
line rack_post_b 306,58 306,96 c0
line rack_rail 232,62 310,62 c0
line rack_rail2 232,78 310,78 c0
poly boot_a 240,84 252,84 254,94 240,94 0
poly boot_b 258,84 268,84 270,94 258,94 8 e0
poly boot_c 276,84 288,84 290,94 276,94 0
poly boot_d 294,84 302,84 304,94 294,94 8 e0
poly coat_a 96,24 118,24 122,64 92,64 1 e0
poly coat_b 122,24 142,24 146,58 118,58 8 e0
line coat_hook_a 107,22 107,26 c0
line coat_hook_b 132,22 132,26 c0
line coat_hem_a 94,56 120,56 c0
line coat_fold 107,28 105,58 c0
rect door_frame 156,18,78,88 0
rect boot_door 160,22,70,84 1 e0
line boot_door_plank_a 178,22 178,106 c0
line boot_door_plank_b 196,22 196,106 c0
line boot_door_plank_c 214,22 214,106 c0
dots boot_door_bolts 166,34 224,34 166,96 224,96 c9
rect boot_door_brace 160,58,70,8 8
rect boot_door_open_dark 160,22,70,84 0
poly boot_door_open_leaf 158,22 122,32 122,100 158,106 8 e0
line boot_door_open_edge 122,32 122,100 c9
line boot_door_open_plank 140,27 140,103 c0
rect doorstep 152,106,86,6 8 e0
ellipse puddle 250,122,34,6 1
line puddle_glint_a 232,120 240,120 c15
line puddle_glint_b 246,124 256,124 c9
line puddle_glint_c 264,120 270,120 c15
rect mat 150,112,88,4 1
line mat_edge 150,114 238,114 c9`,
    cycles: [
      {
        name: "the far rain",
        areas: ["rain_far", "rain_far2", "rain_far3", "rain_far4", "rain_far5"],
        style: "scroll",
        dir: "down",
        ms: 220
      },
      { name: "the near rain", areas: ["rain_near", "rain_near3"], style: "scroll", dir: "down", ms: 110 },
      {
        name: "the puddle's glints",
        areas: ["puddle_glint_a", "puddle_glint_b", "puddle_glint_c"],
        colors: [15, 9, 1],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: [],
    overlays: [{ object: "iron_bar", at: [206, 78] }, { object: "ridge_chart", at: [268, 46] }]
  },
  hall: {
    version: 1,
    shot: "storm; the wet hall after the hailstorm, stairs going up, doors off, {stretcher} by the wall, {red scarf} on the pegs, {priya} keeping the house calm; moves: the wet floor's glints (the shimmer recipe: a pingpong), lightning through the transom (the lightning recipe: a flicker)",
    draw: `rect ceiling 0,0,320,12 0
rect wall 0,12,320,80 8
rect wainscot 0,64,320,28 1
line wainscot_top 0,64 320,64 c0
line wg1 34,66 34,90 c0
line wg2 96,66 96,90 c0
line wg3 200,66 200,90 c0
line wg4 262,66 262,90 c0
poly stair 0,92 0,30 10,30 10,40 20,40 20,50 30,50 30,60 40,60 40,70 50,70 50,80 60,80 60,92 1 e0
line stair_e1 10,40 10,32 c9
line stair_e2 20,50 20,42 c9
line stair_e3 30,60 30,52 c9
line stair_e4 40,70 40,62 c9
line stair_e5 50,80 50,72 c9
rect door_west 74,34,36,58 8 e0
rect west_p1 80,42,24,18 1
rect west_p2 80,64,24,20 1
rect door_north 132,22,56,70 1 e0
rect transom 140,28,40,14 9 e0
line transom_bar 160,28 160,42 c0
rect north_p1 138,54,18,32 8
rect north_p2 164,54,18,32 8
rect door_east 210,34,36,58 8 e0
rect east_p1 216,42,24,18 1
rect east_p2 216,64,24,20 1
dots knobs 106,64 180,60 236,64 c14
rect floor_far 0,92,320,14 1
rect floor_mid 0,106,320,14 8
rect floor_near 0,120,320,16 8
line floor_line1 0,106 320,106 c0
line floor_line2 0,120 320,120 c0
line tile1 60,120 56,136 c0
line tile2 130,120 128,136 c0
line tile3 205,120 207,136 c0
line tile4 278,120 282,136 c0
line gl1 40,112 52,112 c9
line gl2 150,126 166,126 c9
line gl3 240,114 252,114 c15
line gl4 90,124 100,124 c9
line gl5 200,102 208,102 c9
line peg_rail 190,54 208,54 c0
dots pegs 194,54 200,54 205,54 c0
poly scarf 196,56 204,56 206,84 200,79 194,86 4 e0
ellipse priya_head 158,56,5,6 1 e0
ellipse priya_bun 158,49,2,2 0
poly priya_body 148,64 168,64 173,104 143,104 1 e0
line priya_arm_l 148,70 138,92 c1
line priya_arm_r 168,70 178,92 c1
rect priya_leg1 149,104,7,12 0
rect priya_leg2 161,104,7,12 0
line pole_l 266,38 266,102 c7
line pole_r 306,38 306,102 c7
rect bed 260,56,52,12 7 e0
line bed_s1 264,61 308,61 c8
line bed_s2 264,65 308,65 c8
line leg_a 270,102 288,84 c7
line leg_b 302,102 284,84 c7
line pole_cap_l 264,38 268,38 c15
line pole_cap_r 304,38 308,38 c15`,
    cycles: [
      {
        name: "the wet floor's glints",
        areas: ["gl1", "gl2", "gl3", "gl4", "gl5"],
        colors: [15, 9, 1],
        style: "pingpong",
        scatter: true,
        ms: 420
      },
      {
        name: "lightning through the transom",
        areas: ["transom"],
        colors: [1, 7, 15],
        style: "flicker",
        ms: [10000, 20000]
      }
    ],
    loops: [],
    overlays: []
  },
  kitchen: {
    version: 1,
    shot: "lamplight; a warm working kitchen at Fellbeck House: a lit stove, hanging copper pans, a counter with a kettle, a notice board by the east door, and {meg} puttering; the board holds {notice}; moves: the stove's fire (the lamplight recipe: a flicker), the fire's heart (the lamplight recipe: a flicker)",
    draw: `rect wall 0,0,320,96 6
rect ceiling_shade 0,0,320,10 8
rect beam 0,24,320,6 8
line beam_edge 0,30 320,30 c0
line crack1 34,36 45,47 c8
line plaster1 84,15 103,15 c8
line plaster2 150,14 171,14 c8
line plaster3 252,14 268,14 c8
rect floor 0,96,320,40 4
rect floor_band 0,96,320,9 6
line skirting 0,96 320,96 c0
poly floor_patch 22,104 86,104 106,126 6,126 14
ellipse glow_wall 52,62,30,22 6
rect stove_body 16,54,76,44 8 e0
rect stove_top 12,48,84,7 0
rect stove_pipe 46,10,14,40 8 e0
rect stove_door 33,68,37,26 0
ellipse stove_glow 51,84,12,7 14
ellipse fire_core 51,86,7,4 12
line rail_top 108,40 196,40 c0
line rail_low 112,66 200,66 c0
line p1_handle 122,40 122,46 c0
ellipse pan1 122,53,8,8 12 e0
line p1_shine 118,51 122,48 c15
line p2_handle 146,40 146,45 c0
ellipse pan2 146,53,6,6 4 e0
line p3_handle 170,40 170,45 c0
ellipse pan3 170,52,7,7 12 e0
line p3_shine 167,50 171,48 c15
line p4_handle 192,40 192,44 c0
ellipse pan4 192,52,5,6 4 e0
line p5_handle 130,66 130,70 c0
ellipse pan5 130,73,5,5 12 e0
line p6_handle 158,66 158,70 c0
ellipse pan6 158,72,6,5 4 e0
line p7_handle 188,66 188,69 c0
ellipse pan7 188,72,4,5 12 e0
rect counter_top 100,76,140,6 6
rect counter_front 104,82,132,26 8 e0
line counter_panel1 118,84 118,106 c0
line counter_panel2 150,84 150,106 c0
line counter_panel3 182,84 182,106 c0
line counter_panel4 212,84 212,106 c0
ellipse kettle_body 126,71,9,6 12 e0
line kettle_spout 119,69 113,64 c0
line kettle_handle 122,65 130,65 c0
dots kettle_hi 123,68 126,67 c15
poly door 258,32 304,32 304,96 258,96 6 e0
poly door_panel 266,40 296,40 296,58 266,58 8
poly door_panel2 266,66 296,66 296,88 266,88 8
dots door_knob 298,62 298,63 c14
rect board 204,32,46,32 8 e0
rect meg_note 209,38,12,15 15 e0
line meg_note_l1 212,44 218,44 c8
line meg_note_l2 212,48 218,48 c8
rect note2 226,40,10,11 14 e0
rect note3 240,43,7,9 12
dots note_pin1 215,39 231,41 243,44 c0
rect meg_arml 164,64,6,18 7 e0
rect meg_legl 174,86,7,22 8 e0
rect meg_legr 187,86,7,22 8 e0
rect meg_armr 193,64,6,18 7 e0
rect meg_body 171,62,22,26 8 e0
rect meg_panel 177,68,12,9 7
dots meg_panel_dot 183,72 183,74 c14
rect meg_head 176,50,13,11 7 e0
line meg_ant 182,50 182,44 c0
dots meg_tip 182,43 c14
rect meg_eyes 179,55,8,3 14
rect meg_feetl 172,108,11,4 0
rect meg_feetr 186,108,11,4 0`,
    cycles: [
      {
        name: "the stove's fire",
        areas: ["stove_glow", "floor_patch", "glow_wall"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      },
      {
        name: "the fire's heart",
        areas: ["fire_core"],
        colors: [12, 14],
        style: "flicker",
        ms: [500, 1600]
      }
    ],
    loops: [],
    overlays: []
  },
  dining_room: {
    version: 1,
    shot: "storm; a long dining room laid for tea at Fellbeck House after a hailstorm, {joss} standing by the long white-clothed table, a ridge clock on the wall, an open doorway west to the hall; moves: the clock's pendulum (a swinging loop), rain past the window (the scroll recipe)",
    draw: `rect ceiling 0,0,320,14 8
rect beam_a 40,0,10,14 0
rect beam_b 150,0,10,14 0
rect beam_c 262,0,10,14 0
rect wall 0,14,320,70 8
line dado 0,58 320,58 c0
line panel_a 60,18 60,58 c0
line panel_b 116,18 116,58 c0
line panel_c 210,18 210,58 c0
line panel_d 268,18 268,58 c0
line panel_la 62,20 62,56 c1
line panel_lb 212,20 212,56 c1
rect wainscot 0,58,320,26 1
line wains_l 0,66 320,66 c0
line wains_b 0,74 320,74 c0
rect frame 124,20,72,44 0
rect sky_in 128,24,64,36 7
poly fell_far 128,50 150,38 176,48 192,42 192,60 128,60 8
line rain_f1 136,28 136,33 c8
line rain_f2 152,30 152,35 c8
line rain_f3 168,27 168,32 c8
line rain_f4 184,31 184,36 c8
line rain_n1 144,26 144,32 c15
line rain_n2 162,29 162,35 c15
line rain_n3 178,27 178,33 c15
line mullion_v 160,24 160,60 c0
line mullion_h 128,42 192,42 c0
rect sill 122,60,76,5 8 e0
rect doorway 4,22,40,62 0
poly door_ajar 44,26 60,34 60,78 44,82 1 e0
line door_edge 44,26 44,82 c0
rect doorstep 2,80,48,5 8
rect floor_far 0,84,320,14 9
rect floor_mid 0,98,320,18 8
rect floor_near 0,116,320,20 1
poly light_patch 142,100 196,100 216,126 124,126 9
poly table_top 118,66 202,66 238,96 82,96 15 e0
poly table_front 82,96 238,96 238,130 82,130 7
line cloth_f1 110,100 110,124 c8
line cloth_f2 138,100 136,126 c8
line cloth_f3 168,100 170,126 c8
line cloth_f4 200,100 204,124 c8
poly table_shade 82,124 238,124 238,130 82,130 8
poly shadow 70,128 250,128 262,134 58,134 0
ellipse teapot 156,82,7,5 8 e0
rect teapot_lid 153,76,6,2 8
line spout 163,81 169,77 c8
line handle 149,81 145,78 c8
ellipse cup_a 132,86,4,2 15 e0
ellipse cup_b 182,86,4,2 15 e0
rect plate_stack 150,88,14,2 8
ellipse chair_far_l 138,58,6,7 8 e0
rect chair_far_l_leg 135,58,6,8 8
ellipse chair_far_r 176,58,6,7 8 e0
rect chair_far_r_leg 173,58,6,8 8
poly chair_near_l 26,84 66,84 70,132 22,132 0
poly chair_near_l_in 32,90 60,90 62,126 30,126 8
poly chair_near_r 268,88 306,88 310,132 264,132 0
poly chair_near_r_in 275,94 300,94 302,126 272,126 8
rect clock_case 232,16,34,66 8 e0
rect clock_inner 236,22,26,54 0
rect clock_face_bg 238,24,22,16 15
ellipse clock_face 249,32,8,7 15
line hand_h 249,32 249,27 c0
line hand_m 249,32 254,33 c0
rect pendulum_well 240,44,18,28 0
rect sideboard 236,66,58,18 8 e0
rect board_top 232,64,66,4 0
ellipse sb_plate1 252,60,5,3 15
ellipse sb_plate2 268,60,5,3 15
ellipse sb_jug 288,58,4,5 1 e0
poly joss_coat 272,72 296,72 299,106 269,106 0
poly joss_coat_shade 288,72 296,72 299,106 290,106 8
ellipse joss_head 284,62,6,7 15 e0
poly joss_hair 278,60 290,60 288,55 280,55 0
line joss_arm_l 273,76 266,94 c0
line joss_arm_r 295,76 302,93 c0
rect joss_leg_l 276,104,8,24 0
rect joss_leg_r 288,104,8,24 0
rect joss_shoe_l 273,126,12,4 0
rect joss_shoe_r 287,126,12,4 0
dots crumbs 120,110 150,116 196,112 c8`,
    cycles: [
      {
        name: "the far rain",
        areas: ["rain_f1", "rain_f2", "rain_f3", "rain_f4"],
        style: "scroll",
        dir: "down",
        ms: 220
      },
      {
        name: "the near rain",
        areas: ["rain_n1", "rain_n2", "rain_n3"],
        style: "scroll",
        dir: "down",
        ms: 110
      }
    ],
    loops: [
      {
        name: "the clock's pendulum",
        at: [243, 46],
        frames: [
          [
            "....e.....",
            "....e.....",
            "....e.....",
            "...e......",
            "...e......",
            "...e......",
            "..e.......",
            "..e.......",
            "..e.......",
            "..e.......",
            ".e........",
            ".e........",
            ".e........",
            ".e........",
            "eee.......",
            "eeeee.....",
            "eeeee.....",
            ".eee......",
            "..........",
            ".........."
          ],
          [
            "....e.....",
            "....e.....",
            "....e.....",
            "....e.....",
            "....e.....",
            "....e.....",
            "....e.....",
            "....e.....",
            "....e.....",
            "....e.....",
            "....e.....",
            "....e.....",
            "....e.....",
            "....e.....",
            "..eee.....",
            ".eeeee....",
            ".eeeee....",
            "..eee.....",
            "..........",
            ".........."
          ],
          [
            "....e.....",
            "....e.....",
            "....e.....",
            ".....e....",
            ".....e....",
            ".....e....",
            "......e...",
            "......e...",
            "......e...",
            "......e...",
            ".......e..",
            ".......e..",
            ".......e..",
            ".......e..",
            ".......eee",
            ".....eeeee",
            ".....eeeee",
            "......eee.",
            "..........",
            ".........."
          ]
        ],
        style: "pingpong",
        ms: 450
      }
    ],
    overlays: []
  },
  drawing_room: {
    version: 1,
    shot: "lamplight; a hushed drawing room with {harlan} on the sofa, half-drawn curtains at the {window}, a low {lamp}; moves: the rain on the window (a scroll down), the lamp's glow (the candlelight recipe: a flicker)",
    draw: `rect wall 0,0,320,90 6
rect wall_shade_l 0,0,22,90 0
rect wall_shade_r 298,0,22,90 0
rect floor 0,90,320,46 6
line plank_1 0,104 320,104 c0
line plank_2 0,118 320,118 c0
line plank_3 0,130 320,130 c0
line dado 0,66 320,66 c0
rect rug 96,106,150,24 4
rect rug_inner 104,110,134,16 6
rect window_frame 30,14,88,56 0
rect window_view 34,18,80,48 8
poly fell_far 34,44 60,30 88,42 114,34 114,66 34,66 1
poly fell_near 34,54 70,44 114,56 114,66 34,66 1
dots rain_far 42,24 58,30 74,22 92,28 106,36 48,38 66,44 84,36 100,48 52,54 78,52 96,58 40,44 112,26 c9
dots rain_near 46,28 64,34 82,26 100,32 54,42 72,50 90,44 110,50 44,56 62,60 86,56 104,62 c15
line mullion_v 73,18 73,66 c0
line mullion_h 34,42 114,42 c0
poly curtain_l 26,10 48,10 44,66 26,66 4
line curtain_l_f 36,16 33,60 c0
poly curtain_r 104,10 126,10 126,66 108,66 4
line curtain_r_f 114,16 117,60 c0
line rod 22,10 130,10 c14
rect sofa_back 108,64,158,22 4
rect sofa_seat 108,86,158,16 4
rect sofa_arm_l 98,74,16,30 4
rect sofa_arm_r 260,74,16,30 4
line cushion_1 160,68 160,86 c0
line cushion_2 212,68 212,86 c0
line sofa_base 108,102 266,102 c0
poly blanket 128,84 236,84 246,100 118,100 7
line blanket_fold 150,88 148,98 c8
line blanket_fold2 196,88 198,98 c8
line blanket_fold3 226,88 230,97 c8
ellipse head 128,80,8,6 0
ellipse head_lit 126,78,5,4 6
poly pillow 112,78 140,74 142,86 114,88 15
rect table 278,98,36,8 0
rect table_leg 288,106,6,18 0
rect table_leg2 304,106,6,18 0
line lamp_stem 296,72 296,98 c0
poly lamp_base 286,92 306,92 302,98 290,98 14
poly lamp_shade 282,52 310,52 316,74 276,74 14
poly lamp_shade_dark 282,52 296,52 296,74 276,74 6
ellipse lamp_glow 296,64,26,16 mix:14,6@0.5
poly wall_glow 240,20 320,20 320,92 236,92 5
rect lamp_table_glow 270,92,52,8 14
rect lamp_patch_floor 258,110,62,10 14
dots ember_floor 268,114 284,118 300,112 314,118 c6`,
    cycles: [
      {
        name: "the rain on the window",
        areas: ["rain_far", "rain_near"],
        style: "scroll",
        dir: "down",
        ms: 150
      },
      {
        name: "the lamp's glow",
        areas: ["wall_glow", "lamp_table_glow", "lamp_patch_floor"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      }
    ],
    loops: [],
    overlays: []
  },
  landing: {
    version: 1,
    shot: "fog; a bare landing at the top of the stairs under a rain-streaked skylight, a plain door north and a small sconce; {skylight} {door} {stairs} {sconce}; moves: the rain on the skylight (the rain recipe: two scrolls), the sconce's light (the candlelight recipe: a flicker)",
    draw: `rect ceil 0,0,320,24 8
line ceil_edge 0,24 320,24 c0
rect wall 0,24,320,66 7
line wall_crack 44,34 50,44 47,52 c8
line wall_crack2 282,40 278,52 c8
line wall_mark 96,78 128,78 c8
rect wain 0,90,320,12 8
line wain_top 0,90 320,90 c0
line wain_seam 60,90 60,102 c0
line wain_seam2 180,90 180,102 c0
line wain_seam3 268,90 268,102 c0
rect floor_far 0,102,320,10 7
rect floor_mid 0,112,320,10 8
rect floor_near 0,122,320,14 8
line floor_seam 0,112 320,112 c0
line floor_seam2 0,122 320,122 c0
line board_a 40,116 120,116 c0
line board_b 190,116 300,116 c0
line board_c 20,128 90,128 c0
line board_d 210,128 290,128 c0
poly skylight_frame 116,2 214,2 208,21 122,21 0
poly skylight 124,5 206,5 202,18 128,18 8
line mullion_v 165,5 165,18 c0
line mullion_h 127,11 203,11 c0
line rain_f_1 133,6 133,9 c7
line rain_f_2 146,8 146,12 c7
line rain_f_3 158,6 158,9 c7
line rain_f_4 174,9 174,13 c7
line rain_f_5 189,6 189,9 c7
line rain_f_6 199,12 199,15 c7
line rain_n_1 140,6 140,11 c15
line rain_n_2 153,10 153,15 c15
line rain_n_3 169,7 169,12 c15
line rain_n_4 183,11 183,16 c15
line rain_n_5 196,7 196,12 c15
poly stair_side 0,50 100,58 100,102 0,102 8 e0
rect step_1 6,62,26,6 7
line step_1s 6,68 32,68 c0
rect step_2 6,73,40,6 7
line step_2s 6,79 46,79 c0
rect step_3 6,84,54,6 7
line step_3s 6,90 60,90 c0
rect step_4 6,95,68,6 7
line step_4s 6,101 74,101 c0
ellipse glow 150,48,13,9 14
rect sconce_base 146,52,8,12 0
line sconce_arm 150,64 150,70 c0
ellipse flame 150,46,3,5 14
poly door_trim 220,34 274,34 274,102 220,102 0
rect door 224,38,46,64 8
rect door_p1 230,46,14,20 8 e0
rect door_p2 250,46,14,20 8 e0
rect door_p3 230,74,14,20 8 e0
rect door_p4 250,74,14,20 8 e0
dots door_knob 266,72 c14
poly rug 118,112 214,112 232,132 100,132 8 e0
line rug_in 124,117 210,117 c7
line rug_in2 112,126 224,126 c7`,
    cycles: [
      {
        name: "the far rain",
        areas: ["rain_f_1", "rain_f_2", "rain_f_3", "rain_f_4", "rain_f_5", "rain_f_6"],
        style: "scroll",
        dir: "down",
        ms: 220
      },
      {
        name: "the near rain",
        areas: ["rain_n_1", "rain_n_2", "rain_n_3", "rain_n_4", "rain_n_5"],
        style: "scroll",
        dir: "down",
        ms: 110
      },
      {
        name: "the sconce light",
        areas: ["glow", "flame"],
        colors: [14, 8],
        style: "flicker",
        ms: [700, 2200]
      }
    ],
    loops: [],
    overlays: []
  },
  attic: {
    version: 1,
    shot: "fog; a dusty attic of old climbing gear with an open lost-property crate; {crate}; moves: rain beyond the gable window (the snow-or-rain-beyond-a-window recipe: a scroll)",
    draw: `rect wall 0,12,320,78 7
rect wall_shade_l 0,12,26,78 8
rect wall_shade_r 294,12,26,78 8
poly slope_l 0,0 160,0 160,12 0,42 8
poly slope_r 160,0 320,0 320,42 160,12 8
line ridge 160,2 160,14 c0
line slope_edge_l 0,42 160,12 c0
line slope_edge_r 160,12 320,42 c0
rect post_l 34,38,7,52 8 e0
rect post_r 279,38,7,52 8 e0
line brace_l 41,40 60,64 c0
line brace_r 282,40 263,64 c0
rect win_frame 136,24,48,38 0
rect sky 140,28,40,30 8
line rain_f1 146,32 144,38 c7
line rain_f2 154,40 152,46 c7
line rain_f3 169,31 167,37 c7
line rain_f4 176,42 174,48 c7
line rain_n1 150,34 148,42 c15
line rain_n2 163,30 161,38 c15
line rain_n3 173,36 171,44 c15
line win_v 160,28 160,58 c0
line win_h 140,43 180,43 c0
rect sill 132,62,56,5 7 e0
rect floor 0,88,320,24 7
rect floor_near 0,112,320,24 8
line floor_board1 0,100 320,100 c8
line floor_board2 0,124 320,124 c0
line floor_seam1 60,90 56,110 c8
line floor_seam2 250,90 254,110 c8
line floor_seam3 120,114 116,134 c0
line floor_seam4 205,114 209,134 c0
poly patch 146,93 178,93 228,134 116,134 15
poly patch_soft 152,93 172,93 208,134 132,134 15
poly crate_top 116,82 204,82 198,93 122,93 7 e0
poly crate_in 125,84 195,84 192,91 128,91 0
ellipse glove1 166,86,6,3 7
ellipse glove2 177,87,5,3 7
line glove_seam 163,86 171,86 c8
rect crate_front 122,93,76,27 8 e0
line crate_plank1 122,102 198,102 c0
line crate_plank2 122,111 198,111 c0
line crate_seam 160,93 160,120 c0
dots crate_nails 128,97 192,97 128,116 192,116 c7
ellipse rope1 32,124,19,6 8 e0
ellipse rope2 32,119,13,5 7 e0
ellipse rope3 32,114,8,4 8 e0
line rope_end 46,121 58,128 c8
line hang_rope 62,14 59,52 c8
line hang_rope2 68,14 66,44 c8
line axe_shaft 236,62 256,112 c0
line axe_head 228,68 248,58 c0
line axe_pick 226,72 232,62 c0
ellipse lant_glow 270,116,12,11 14
rect lant_body 262,106,16,17 8 e0
rect lant_glass 267,111,6,8 14
line lant_top 264,102 276,102 c0
line lant_base 264,123 276,123 c0
dots dust1 90,108 140,127 230,104 c8
dots dust2 76,128 260,97 200,131 c8`,
    cycles: [
      {
        name: "the far rain",
        areas: ["rain_f1", "rain_f2", "rain_f3", "rain_f4"],
        style: "scroll",
        dir: "down",
        ms: 220
      },
      {
        name: "the near rain",
        areas: ["rain_n1", "rain_n2", "rain_n3"],
        style: "scroll",
        dir: "down",
        ms: 110
      }
    ],
    loops: [],
    overlays: [{ object: "altimeter", at: [158, 72] }]
  },
  plant_room: {
    version: 1,
    shot: "storm; a small plant room beside a fell house, a heat pump and a rocking rain gauge full of hail; {pump} {hail stones}; moves: lightning in the sky (the flicker recipe), hail glinting in the gauge (the sparkle-like pingpong recipe)",
    draw: `rect sky 0,0,320,70 8
poly fell_far 0,52 60,34 130,54 190,40 250,56 320,44 320,80 0,80 1
poly fell_near 0,68 90,54 170,70 260,58 320,72 320,92 0,92 0
rect ground 0,84,320,52 8
dots ground_stones 30,120 90,128 150,116 210,126 280,118 12,100 305,104 c7
rect room_wall 96,52,148,58 7 e0
poly room_roof 88,52 170,26 252,52 6 e0
line roof_ridge 88,52 170,26 252,52 c0
rect door 196,74,24,36 6 e0
line door_plank 208,74 208,110 c0
rect door_dark 200,78,16,12 0
rect pipe_a 108,60,8,50 8 e0
rect pipe_b 124,60,6,40 7 e0
rect pump_body 136,84,46,26 8 e0
rect pump_face 140,88,20,18 1
rect pump_vent 164,90,14,3 0
rect pump_vent2 164,97,14,3 0
rect pump_vent3 164,104,14,3 0
ellipse pump_fan 150,97,6,6 0
line pump_fan_a 146,97 154,97 c7
line pump_fan_b 150,93 150,101 c7
rect bracket 40,66,6,26 6 e0
rect gauge_post 36,60,14,6 6 e0
poly gauge_glass 34,32 52,32 50,60 36,60 11 e0
rect gauge_hail 36,46,14,13 15
dots hail_a 39,50 44,48 48,51 41,55 46,55 37,57 c9
line gauge_rim 34,32 52,32 c0
line gauge_side_a 34,32 36,60 c0
line gauge_side_b 52,32 50,60 c0
poly hail_spill 30,110 60,110 54,116 36,116 15 e0
dots hail_spill_d 38,112 46,111 52,113 c9
rect house_edge 292,30,28,80 6 e0
rect house_wall 296,36,20,74 12
line house_beam 296,58 316,58 c6
rect lit_win 300,44,12,10 mix:14,6@0.5
line wall_crack 306,70 302,84 307,96 c6
line rain_a 20,20 14,34 c9
line rain_b 70,10 64,24 c9
line rain_c 120,18 114,32 c9
line rain_d 262,12 256,26 c9
line rain_e 306,22 300,36 c9
line rain_f 170,8 164,22 c9
dots hail_glint_a 41,50 46,55 c15
dots hail_glint_b 48,51 38,56 c15
dots hail_glint_c 44,48 37,57 c15`,
    cycles: [
      { name: "the storm flash", areas: ["sky"], colors: [8, 7, 15], style: "flicker", ms: [9000, 18000] },
      {
        name: "the hail glints",
        areas: ["hail_glint_a", "hail_glint_b", "hail_glint_c"],
        colors: [15, 9],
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
  give_altimeter: {
    version: 1,
    shot: "lamplight; old Harlan Vale on a deep sofa holding up his brass altimeter at last, fire lit, curtains half-drawn on the storm; moves: the fire's tips (the candle recipe: a flicker), the embers (a pingpong), the sparkle on the altimeter (the sparkle recipe: a rotate)",
    draw: `rect ceiling 0,0,320,6 0
rect wall 0,6,320,60 6
rect wainscot 0,66,320,30 8
rect floor 0,96,320,40 6
line floorboards 0,110 320,110 c0
line floorboards2 0,124 320,124 c0
poly wallglow_right 262,20 320,20 320,86 268,86 14
rect win_frame 136,12,52,54 0
rect win_glass 139,15,46,48 8
line rain_a 148,22 146,32 c9
line rain_b 162,18 160,30 c9
line rain_c 176,24 174,36 c9
line win_bar_v 162,15 162,63 c0
line win_bar_h 139,38 185,38 c0
poly curtain_l 126,10 148,10 152,70 128,70 4 e0
poly curtain_r 176,10 198,10 196,70 172,70 4 e0
line curtain_fold_l 134,14 136,66 c0
line curtain_fold_r 188,14 186,66 c0
rect frame_pic 34,16,22,18 0
rect frame_pic_in 37,19,16,12 9
rect mantel 8,46,88,7 6
line mantel_lit 8,46 96,46 c14
rect firebox 14,53,76,43 0
rect hearth 8,96,88,6 7
rect log_l 30,88,40,6 6 e0
poly flame 38,88 58,88 54,70 46,64 42,74 12
ellipse flame_core 49,82,5,6 14
rect tip_l 44,62,4,5 12
rect tip_r 52,62,4,5 0
dots embers 30,92 42,93 54,92 66,93 c12
poly rug 150,126 280,126 268,134 162,134 5
ellipse rug_in 215,130,44,3 6
rect sofa_back 150,54,136,38 4 e0
rect sofa_seat 150,88,136,18 4 e0
rect arm_l 144,66,16,42 4 e0
rect arm_r 272,66,16,42 4 e0
rect sofa_shade 268,56,18,48 6
line cushion_a 196,58 196,88 c0
line cushion_b 240,58 240,88 c0
rect leg_l 198,106,9,16 1
rect leg_r 222,106,9,16 1
rect shoe_l 196,122,13,5 0
rect shoe_r 220,122,13,5 0
poly cardigan 196,66 226,66 232,106 190,106 9 e0
poly arm_hold_l 196,70 210,84 206,90 190,76 9 e0
poly arm_hold_r 226,70 214,84 218,90 232,76 9 e0
ellipse head 211,50,8,9 12
dots hair 204,44 209,42 215,42 220,45 c15
poly beard 205,55 217,55 211,64 7
ellipse altimeter 211,86,6,6 14 e0
line alt_needle 211,86 214,82 c0
dots alt_pin 211,86 c0
dots core 240,68 239,68 241,68 240,67 240,69 c4
dots middle 239,67 241,67 239,69 241,69 238,68 242,68 240,66 240,70 c4
dots tips 236,68 244,68 240,64 240,72 c4
rect table 108,110,52,5 6
rect table_leg_l 114,115,5,16 6
rect table_leg_r 149,115,5,16 6
rect tray 116,104,36,5 14 e0
rect cup_a 122,98,6,6 15 e0
rect cup_b 140,98,6,6 15 e0
rect side_table 288,98,30,6 6
rect side_leg 300,104,6,28 6
poly lampshade 284,60 312,60 307,44 289,44 14 e0
ellipse lamp_glow 298,52,13,13 14
poly lampshade2 284,60 312,60 307,44 289,44 14 e0
line shade_rib 298,44 298,60 c0
rect lamp_stem 295,60,6,38 6
dots steam_a 125,94 125,90 c7
dots steam_b 143,94 143,90 c7`,
    cycles: [
      {
        name: "the fire's tips",
        areas: ["tip_l", "tip_r"],
        colors: [12, 0],
        style: "flicker",
        ms: [500, 1600]
      },
      {
        name: "the embers",
        areas: ["embers"],
        colors: [12, 4, 14],
        style: "pingpong",
        scatter: true,
        ms: 300
      },
      {
        name: "the sparkle on the altimeter",
        areas: ["core", "middle", "tips"],
        colors: [15, 15, 11, 4],
        rest: 46,
        style: "rotate",
        sweep: true,
        ms: 110
      }
    ],
    loops: []
  },
  accuse_priya: {
    version: 1,
    shot: "lamplight; a hushed guesthouse hall after the storm, the stretcher and Priya in red, everyone looking away; moves: the hall lamp (the candle recipe: a flicker)",
    draw: `rect wall_hi 0,0,320,52 6
rect wall_lo 0,52,320,40 6 e0
line wall_dado 0,52 320,52 c0
poly stairs 128,52 192,52 200,88 120,88 8 e0
line step1 132,60 188,60 c0
line step2 128,68 192,68 c0
line step3 124,76 196,76 c0
line step4 121,84 199,84 c0
rect door_l 14,30,34,58 0 e6
rect door_l_in 18,34,26,50 6
line door_l_knob 40,58 42,58 c14
rect door_r 272,30,34,58 0 e6
rect door_r_in 276,34,26,50 6
line door_r_knob 280,58 282,58 c14
rect door_far_l 62,40,20,48 0
rect door_far_r 238,40,20,48 0
rect floor 0,88,320,48 8
poly wet_patch_a 60,100 150,100 170,128 40,128 6
poly wet_patch_b 185,98 260,98 285,124 165,124 6
line wet_sheen_a 80,110 140,110 c7
line wet_sheen_b 200,112 250,112 c7
line wet_sheen_c 110,122 180,122 c7
line lamp_chain 160,0 160,14 c0
ellipse lamp_shade 160,18,14,6 14 e0
ellipse lamp_glow_in 160,22,22,7 14
ellipse lamp_glow_out 160,24,44,10 6
rect table_l 8,96,26,6 6 e0
rect table_l_leg 12,102,5,22 6
rect table_l_leg2 26,102,5,22 6
rect table_r 286,96,26,6 6 e0
rect table_r_leg 290,102,5,22 6
rect table_r_leg2 306,102,5,22 6
rect stretcher_bed 108,102,104,7 7 e0
line stretcher_pole_l 96,105 118,105 c6
line stretcher_leg1 116,109 112,126 c0
line stretcher_leg2 204,109 208,126 c0
line stretcher_leg3 140,109 137,126 c0
line stretcher_leg4 172,109 175,126 c0
ellipse walker_head 128,97,7,6 15
poly walker_body 136,94 196,94 200,101 136,101 1 e0
poly walker_legs 190,95 206,96 208,101 190,101 1
line walker_arm 150,96 170,100 c15
ellipse priya_head 246,58,6,6 12
poly priya_body 238,66 254,66 258,104 234,104 5 e0
line priya_scarf 242,64 252,64 c4
poly priya_scarf_tail 248,64 253,64 255,82 249,82 4
line priya_leg_l 240,104 238,124 c0
line priya_leg_r 252,104 254,124 c0
ellipse guest1_head 84,64,6,6 7
poly guest1_body 76,72 92,72 95,108 73,108 0
line guest1_leg_l 79,108 77,124 c0
line guest1_leg_r 89,108 91,124 c0
ellipse guest2_head 210,66,6,6 7
poly guest2_body 202,74 218,74 221,110 199,110 8 e0
line guest2_leg_l 205,110 203,126 c0
line guest2_leg_r 215,110 217,126 c0
line shadow_str 100,128 220,128 c0
line shadow_p 232,128 262,128 c0
dots dust 120,40 150,34 190,44 c6`,
    cycles: [
      {
        name: "the hall lamp",
        areas: ["lamp_glow_out", "lamp_shade"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      }
    ],
    loops: []
  }
};

export const cover = {
  shot: "the dwarf: a tiny stretcher carried from a huge fell guesthouse under a black hailstorm sky, storm palette; after the storm, is the altimeter already inside the walls?; moves: the lightning (the lightning recipe: a flicker), the parlour lamp (the candlelight recipe: a flicker), the chimney smoke (the smoke recipe)",
  draw: `rect sky 0,120,480,95 8
poly cloud_a 0,134 80,130 170,146 260,132 350,150 480,138 480,176 0,176 0
poly cloud_b 0,172 130,160 250,180 370,164 480,175 480,206 0,206 1
rect horizon 0,200,480,18 9
poly bolt 368,130 346,190 368,190 340,254 398,186 376,186 398,130 15
poly fell_far 0,212 120,196 240,214 360,198 480,214 480,236 0,236 8
rect ground 0,230,480,240 1
poly path 218,300 262,300 300,460 170,460 8
rect wing 320,222,75,100 8 e0
poly gable 132,195 235,142 338,195 8 e0
rect house 140,195,190,125 7 e0
rect chimney 268,158,24,44 8 e0
rect glow 160,224,34,28 6
rect win_lit 168,228,18,16 14 e0
rect win1 205,228,18,16 1 e0
rect win2 262,228,18,16 1 e0
rect win3 168,272,18,16 1 e0
rect win4 262,272,18,16 1 e0
rect win5 345,248,16,14 1 e0
rect win6 345,290,16,14 1 e0
rect door 214,272,30,54 0 e0
dots doorknob 239,300 c14
line st1 152,214 196,214 c8
line st2 240,214 322,214 c8
line st3 152,252 196,252 c8
line st4 240,252 320,252 c8
line st5 150,296 196,296 c8
line st6 250,250 320,250 c8
ellipse head_a 188,230,7,7 0
poly torso_a 179,237 199,237 197,266 181,266 0
line legs_a 183,266 178,287 c0
line legs_a2 193,266 198,287 c0
ellipse head_b 296,230,7,7 0
poly torso_b 287,237 307,237 309,266 293,266 0
line legs_b 295,266 290,287 c0
line legs_b2 305,266 310,287 c0
rect stretcher 198,246,88,7 0
line pole 190,249 306,249 c8
ellipse bundle 242,239,24,9 7 e0
rect scarf 258,231,8,6 4
dots hail 60,320 120,300 92,352 400,316 430,372 352,300 160,286 c9
dots hail2 250,330 300,352 210,372 330,338 c15
line tuft1 30,455 36,438 42,455 c0
line tuft2 440,458 446,440 452,458 c0
line tuft3 70,432 75,418 80,432 c0
line tuft4 405,430 410,416 415,430 c0`,
  cycles: [
    { name: "the lightning", areas: ["sky"], colors: [8, 7, 15], style: "flicker", ms: [9000, 18000] },
    {
      name: "the parlour lamp",
      areas: ["glow", "win_lit"],
      colors: [14, 6],
      style: "flicker",
      ms: [700, 2200]
    }
  ],
  loops: [
    {
      name: "chimney smoke",
      at: [272, 124],
      frames: [
        [
          ".......8........",
          "................",
          "................",
          ".......8........",
          "................",
          "................",
          "........8.......",
          "................",
          "................",
          "........7.......",
          "................",
          ".......7........",
          "................",
          ".......7.7......",
          "................",
          "......7...7.....",
          "................",
          "......77........",
          "................",
          ".....7...7......",
          "......7.7.......",
          ".....77.........",
          ".....7..7.......",
          ".....777........",
          "....77.7.7......",
          "....7777........",
          "...777.77.......",
          "...77777........",
          "..777.777.......",
          "..777777........"
        ],
        [
          "................",
          "................",
          ".......8........",
          "................",
          "................",
          "........8.......",
          "................",
          "................",
          "........7.......",
          "................",
          ".......7........",
          "................",
          "......7.7.......",
          "................",
          "......7...7.....",
          "................",
          ".....77.........",
          "................",
          "....7...7.......",
          ".....7.7........",
          "....77..........",
          "....7..7........",
          "....777.........",
          "...77.7.7.......",
          "...7777.........",
          "..777.77........",
          "..77777.........",
          ".777.777........",
          ".777777.........",
          ".7777777........"
        ],
        [
          "................",
          "................",
          "................",
          ".......8........",
          "................",
          "................",
          "........8.......",
          "................",
          "................",
          ".......7........",
          "................",
          "......7.7.......",
          "................",
          "......7...7.....",
          "................",
          ".....77.........",
          "................",
          "....7...7.......",
          ".....7.7........",
          "....77..........",
          "....7..7........",
          "....777.........",
          "...77.7.7.......",
          "...7777.........",
          "..777.77........",
          "..77777.........",
          ".777.777........",
          ".777777.........",
          "7777777.........",
          "77777777........"
        ],
        [
          "................",
          "................",
          "................",
          "................",
          ".......8........",
          "................",
          "................",
          "........8.......",
          "................",
          "................",
          ".......7........",
          "................",
          "......7...7.....",
          "................",
          "......77.7......",
          "................",
          ".....7...7......",
          "................",
          "....7..7........",
          ".....77.........",
          "....77..........",
          "...7...7........",
          "...777..........",
          "..77.7.7........",
          "..7777..........",
          ".777.77.........",
          ".77777..........",
          "777.777.........",
          "777777..........",
          "7777777........."
        ],
        [
          "................",
          "................",
          "................",
          "................",
          "................",
          "......8.........",
          "................",
          "................",
          "........7.......",
          "................",
          "................",
          "......7.7.......",
          "................",
          "......7...7.....",
          "................",
          ".....77.........",
          "................",
          "....7...7.......",
          ".....7.7........",
          "...77...........",
          "...7..7.........",
          "...777..........",
          "..77.7.7........",
          "..7777..........",
          ".777.77.........",
          ".77777..........",
          "777.777.........",
          "777777..........",
          "7777777.........",
          "77777777........"
        ],
        [
          "................",
          "................",
          "................",
          "................",
          "................",
          "................",
          ".......8........",
          "................",
          "................",
          "........7.......",
          "................",
          "................",
          "......7.7.......",
          "................",
          "......7...7.....",
          "................",
          ".....77.........",
          "................",
          "....7...7.......",
          ".....7.7........",
          "....77..........",
          "....7..7........",
          "....777.........",
          "...77.7.7.......",
          "...7777.........",
          "..777.77........",
          "..77777.........",
          ".777.777........",
          ".777777.........",
          "7777777........."
        ]
      ],
      style: "loop",
      ms: 280
    }
  ],
  titleAt: "top"
};

export const boxart = {
  shot: "storm palette; the dwarf composition; a stretcher carried toward the huge dark guesthouse under a breaking hailstorm; whose hand reached into that coat pocket?",
  draw: `rect sky 0,0,480,150 8
rect skyband 0,118,480,34 1
rect farridge 0,148,480,26 0
rect midridge 0,168,480,22 1
poly bolt 306,18 282,84 300,84 268,150 330,72 308,72 336,18 15
poly bolt2 120,30 104,76 118,76 96,124 142,66 124,66 140,30 14
rect ground1 0,190,480,36 1
rect ground2 0,226,480,34 8
rect ground3 0,260,480,45 0
rect house_main 118,96,244,128 6
rect house_main_shade 300,96,62,128 0
poly roof 104,96 240,26 376,96 6
poly roof_shade 240,26 376,96 300,96 0
rect roof_lit 120,88,240,10 8
rect chimney 296,42,26,40 6
rect chimney_cap 292,38,34,8 8
rect door 226,158,34,66 0
rect door_panel 234,166,8,50 6
rect door_panel2 248,166,8,50 6
rect win_a 140,130,28,26 14
rect win_b 186,130,28,26 9
rect win_c 262,130,28,26 14
rect win_d 330,130,28,26 9
line win_a_mull 154,130 154,156 c0
line win_b_mull 200,130 200,156 c0
line win_c_mull 276,130 276,156 c0
line win_d_mull 344,130 344,156 c0
line win_a_bar 140,143 168,143 c0
line win_b_bar 186,143 214,143 c0
line win_c_bar 262,143 290,143 c0
line win_d_bar 330,143 358,143 c0
rect win_e 168,80,22,18 9
rect win_f 292,80,22,18 14
rect steps 214,224,58,10 8
rect steps2 206,234,74,9 8
rect lamp_post 396,176,6,58 0
rect lamp_head 388,164,22,14 0
rect lamp_glow 392,168,14,8 14
rect path 226,243,30,62 8
rect stone1 232,252,8,6 7
rect stone2 258,268,8,6 7
rect stone3 240,286,8,6 7
dots hail_a 90,60 150,34 210,84 260,44 340,66 420,44 450,96 c15
dots hail_b 120,104 180,64 238,120 320,108 388,84 440,140 c7
dots hail_c 84,140 160,146 290,140 360,150 430,120 c15
line streak_a 96,88 88,108 c15
line streak_b 206,96 198,118 c15
line streak_c 332,92 324,114 c15
line streak_d 414,104 406,126 c15
rect bearer1_body 146,238,16,34 0
rect bearer1_head 148,222,12,13 0
rect bearer1_leg1 146,270,7,22 0
rect bearer1_leg2 155,270,7,22 0
rect bearer2_body 316,238,16,34 0
rect bearer2_head 318,222,12,13 0
rect bearer2_leg1 316,270,7,22 0
rect bearer2_leg2 325,270,7,22 0
rect stretcher_bed 172,250,134,9 6
line stretcher_pole 164,254 314,254 c6
rect patient_body 200,228,76,20 4
rect patient_legs 262,232,22,13 4
rect patient_head 184,222,18,17 12
poly blanket 220,224 268,224 268,250 220,250 5 e0
rect bearer1_arm 158,240,22,6 0
rect bearer2_arm 296,240,24,6 0
dots hail_ground 180,300 226,296 268,302 310,297 342,301 c15
rect title_band 0,305,480,95 bg`,
  titleAt: "bottom"
};

// The colour the cover and the box art stand on, as the world states it (BRIEF.md §7); a world that states none has none: the game measures it from the rooms.
export const bg = 8;
