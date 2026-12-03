// Pictures for "The Island Lamp" (shared by the world's languages): one per room (12) and one per ending (2), as the world's AI drew them in the short notation
// (BRIEF.md §7); the poster of its page (cover) and its box art. Written by tools/world.mjs add from the hand-in.

export default {
  cottage: {
    version: 1,
    shot: "goldenhour; inside the dim stone cottage: {cottage door} in the north wall, {hearth} cold at the west, {chair} by it, {table} and {window}; moves: nothing",
    draw: `rect wall 0,0,320,88 6
rect wall_shade 0,0,320,10 5
rect floor 0,88,320,48 6
rect floor_band1 0,88,320,8 5
rect floor_band2 0,104,320,8 5
line floor_board1 20,108 300,108 c0
line floor_board2 10,122 310,122 c0
line floor_board3 40,96 280,96 c0
poly doorframe 128,18 192,18 192,88 128,88 0
rect cottage_door 136,26,48,62 6
line door_plank1 148,28 148,86 c0
line door_plank2 160,28 160,86 c0
line door_plank3 172,28 172,86 c0
rect cottage_door_brace 138,46,44,8 5
rect cottage_door_brace2 138,66,44,8 5
poly cottage_door_open 136,26 184,20 184,88 136,88 0
rect cottage_door_open_gap 142,30,36,54 0
rect cottage_door_open_plank 176,24,8,62 6
rect hearth 14,30,84,58 8
rect hearth_inner 24,42,64,42 0
rect hearth_lintel 10,26,92,8 6
rect hearth_base 10,84,92,6 6
rect hearth_back 30,50,48,32 8
line hearth_stone1 14,58 98,58 c0
line hearth_stone2 42,30 42,88 c0
line hearth_stone3 74,30 74,88 c0
poly chair 116,64 136,64 138,88 114,88 5
rect chair_back 114,38,8,32 5
rect chair_back2 128,38,8,32 5
rect chair_seat 112,60,28,8 6
line chair_leg1 116,88 116,96 c0
line chair_leg2 136,88 136,96 c0
rect window 232,26,56,40 1
rect window_pane1 236,30,22,14 mix:1,9@0.5
rect window_pane2 262,30,22,14 mix:1,9@0.5
rect window_pane3 236,48,22,14 1
rect window_pane4 262,48,22,14 5
line window_cross1 260,28 260,68 c15
line window_cross2 232,47 288,47 c15
rect window_sill 228,66,64,6 6
rect table 236,88,60,8 6
line table_leg1 242,96 240,112 c0
line table_leg2 292,96 294,112 c0
rect shelf 20,14,90,6 6
rect pot1 30,4,10,10 8
rect pot2 54,6,12,8 6
rect pot3 82,2,9,12 8
dots wall_cracks 112,30 210,44 120,72 c0
dots dust 150,120 200,128 90,126 260,112 c8
rect rug 120,112,80,14 5
line rug_stripe 126,119 194,119 c12
rect beam1 0,10,320,6 0
rect beam2 96,0,8,88 0
rect beam3 216,0,8,88 0
poly sunpatch 232,92 288,92 300,118 224,118 12
poly sunpatch2 244,96 276,96 284,112 238,112 14`,
    cycles: [],
    overlays: [{ object: "nell_cat", at: [70, 76] }]
  },
  lane: {
    version: 1,
    shot: "dusk; a narrow lane dropping toward the sea with leaning cottages, dark windows, wheeling gulls and the dark island lamp on the horizon; {lane} {cottages} {windows} {gulls} {islandlamp} {sea}; moves: glints on the water",
    draw: `rect sky_top 0,0,320,30 1
rect sky_mid 0,28,320,20 5
rect sky_low 0,46,320,13 12
ellipse cloud_a 66,20,22,4 5
ellipse cloud_b 236,14,26,4 5
ellipse cloud_c 160,36,30,3 12
ellipse sun 160,55,15,11 14
rect sea 0,57,320,15 5
rect sea_hi 0,57,320,3 12
line glint_a 108,64 118,64 c14
line glint_b 132,68 146,68 c12
line glint_c 176,66 190,66 c14
line glint_d 208,71 218,71 c12
poly island 128,58 146,55 152,46 156,46 162,55 176,58 176,60 128,60 0
rect island_lamp 151,40,5,7 0
poly island_cap 149,40 153,36 158,40 0
poly cottage_l 2,128 6,72 112,64 116,128 0
poly roof_l 0,74 8,64 114,56 120,66 6
line roof_l_rim 8,64 114,56 c12
rect chimney_l 26,44,12,22 0
dots smoke_l 30,40 34,34 31,28 c5
poly cottage_r 206,128 210,66 314,74 318,128 0
poly roof_r 202,68 208,58 314,66 320,76 6
line roof_r_rim 208,58 314,66 c12
rect chimney_r 276,46,12,22 0
dots smoke_r 280,42 286,36 282,30 c5
rect win_l_1 24,88,12,12 1
rect win_l_2 56,84,12,12 1
rect win_l_3 88,82,10,12 1
line win_l_1_bar 30,88 30,100 c0
line win_l_2_bar 62,84 62,96 c0
rect win_r_1 228,84,12,12 1
rect win_r_2 262,86,12,12 1
rect win_r_3 292,90,10,12 1
line win_r_1_bar 234,84 234,96 c0
line win_r_2_bar 268,86 268,98 c0
poly lane 92,136 148,72 172,72 228,136 5
poly lane_shadow_l 92,136 148,72 156,72 116,136 0
poly lane_shadow_r 228,136 172,72 164,72 204,136 0
line lane_edge_l 92,136 148,72 c0
line lane_edge_r 228,136 172,72 c0
line cobble_1 150,96 168,96 c0
line cobble_2 138,110 178,110 c0
line cobble_3 124,124 192,124 c0
line cobble_4 152,84 164,84 c0
rect door_l 44,104,18,26 0
rect door_l_step 40,128,26,3 12
rect door_r 246,104,18,26 0
rect door_r_step 242,128,26,3 12
line door_l_frame 44,104 44,130 c12
line door_r_frame 264,104 264,130 c12
line gull_1 84,30 90,26 96,30 c0
line gull_2 118,16 124,12 130,16 c0
line gull_3 214,26 220,22 226,26 c0
line gull_4 258,40 263,37 268,40 c0
line gull_5 150,12 155,9 160,12 c0
line wire_l 6,78 114,64 c0
dots wire_bird_l 52,70 53,70 c0
dots wire_bird_r 250,67 c0
line wire_r 208,66 316,76 c0
line shore_l 0,66 128,60 c0
line shore_r 176,60 320,66 c0
rect lane_far 148,62,24,6 12
rect cottage_l_base 2,124,116,4 6
rect cottage_r_base 204,124,116,4 6`,
    cycles: [
      {
        name: "sea-glint",
        areas: ["glint_b", "glint_c", "glint_d"],
        colors: [14, 12, 15],
        style: "pingpong",
        ms: 420,
        scatter: true
      }
    ],
    overlays: []
  },
  square: {
    version: 1,
    shot: "dusk palette; a lonely village square at 17:00, sun low over the rooftops, dry {fountain} in the middle, {notice board} by the well, warm windows and one street lamp against the dark; moves: the lamp flame flickers, a few stars twinkle.",
    draw: `rect sky_top 0,0,320,26 1
rect sky_mid 0,26,320,20 5
rect sky_low 0,46,320,18 12
rect horizon_glow 0,56,320,8 14
ellipse sun 62,54,13,11 14
dots stars_still 30,8 90,14 150,6 210,10 285,15 c15
dots stars_tw 60,16 130,5 250,8 c15
rect ground_far 0,64,320,10 5
rect ground_mid 0,74,320,28 mix:5,0@0.5
rect ground_near 0,102,320,34 0
poly path 128,136 152,102 178,102 208,136 5
line path_edge_l 128,136 152,102 c0
line path_edge_r 208,136 178,102 c0
rect house_l 6,38,88,28 0
poly roof_l 2,38 50,12 98,38 0
rect chimney_l 66,20,10,14 0
dots smoke_l 70,14 74,9 71,4 c5
rect win_l_lit 22,48,11,10 14
line win_l_lit_bar 27,48 27,58 c0
line win_l_lit_bar2 22,53 33,53 c0
rect win_l_dark 56,48,11,10 5
rect door_l 38,44,13,22 5
line door_l_edge 38,44 51,44 c0
rect bakery_r 216,42,98,24 0
poly bakery_roof 210,42 264,18 318,42 0
rect bakery_chimney 288,22,9,12 0
dots smoke_r 292,16 296,11 293,6 c5
rect win_r_lit 234,50,12,10 14
line win_r_bar 240,50 240,60 c0
rect win_r_dark 268,50,10,9 5
rect bakery_door 292,46,14,20 5
rect sea_gap 100,56,116,6 12
line sea_glint1 118,59 126,59 c15
line sea_glint2 150,57 160,57 c15
rect well_body 104,86,26,14 5
ellipse well_rim 117,86,14,5 12
ellipse well_hole 117,86,9,3 0
poly well_roof_l 103,74 117,64 117,74 0
poly well_roof_r 131,74 117,64 117,74 0
rect well_post_l 105,74,3,12 0
rect well_post_r 126,74,3,12 0
rect notice_board_post_l 84,80,4,30 0
rect notice_board_post_r 118,80,4,30 0
rect notice_board_board 76,52,54,30 12 e0
line notice_board_paper1 84,60 100,60 c0
line notice_board_paper2 84,66 108,66 c0
line notice_board_paper3 84,72 96,72 c0
line notice_board_paper4 112,60 122,60 c0
line notice_board_paper5 112,66 122,66 c0
ellipse fountain_shadow 162,116,34,6 0
rect fountain_basin 132,98,60,12 12
poly fountain_basin_side 132,110 192,110 184,120 140,120 5
ellipse fountain_basin_top 162,98,30,7 12 e0
ellipse fountain_dry 162,98,22,5 0
ellipse fountain_dry_mid 162,98,14,3 5
rect fountain_pedestal 152,78,20,20 12
rect fountain_pedestal_shade 166,78,6,20 5
ellipse fountain_bowl 162,78,17,5 12 e0
ellipse fountain_bowl_in 162,77,12,3 5
rect fountain_finial 159,68,6,10 12
ellipse fountain_finial_top 162,67,4,3 12
rect lamp_post 205,58,4,50 0
poly lamp_head 198,48 216,48 212,58 202,58 0
ellipse lamp_glow 207,52,10,9 14
ellipse lamp_flame 207,51,4,4 14
poly lamp_cap 196,48 218,48 207,42 0
rect lamp_base 200,106,14,4 0
ellipse lamp_pool 207,118,22,5 14
line ground_stone1 30,120 44,120 c5
line ground_stone2 236,124 258,124 c5
line ground_stone3 70,108 82,108 c5
line ground_stone4 268,110 280,110 c5
line bird1 140,30 146,27 152,30 c0
line bird2 168,22 173,19 178,22 c0`,
    cycles: [
      {
        name: "lamp_flicker",
        areas: ["lamp_flame", "lamp_glow", "lamp_pool"],
        colors: [14, 12],
        style: "flicker",
        ms: [500, 1600]
      },
      { name: "star_twinkle", areas: ["stars_tw"], colors: [15, 9], style: "pingpong", ms: 2400 }
    ],
    overlays: []
  },
  bakery: {
    version: 1,
    shot: "lamplight; warm bakery interior, big bright oven glowing east, counter dusted with flour and loaves, the {baker} wiping his hands behind it, dark west doorway, shelf of jars north, hanging lamp; moves: oven flame tips flicker, lamplight flickers",
    draw: `rect wall 0,0,320,88 6
rect wall_top 0,0,320,8 0
line beam1 0,14 320,14 c0
line beam2 0,30 320,30 c0
rect doorway 0,38,20,50 0 e0
rect doorway_edge 18,38,3,50 8
rect win 34,8,40,24 1 e0
line win_cross_v 54,8 54,32 c0
line win_cross_h 34,20 74,20 c0
rect win_sill 30,32,48,4 8
rect shelf 214,12,84,4 0
rect jar1 222,2,10,10 9 e0
rect jar2 240,4,9,8 14 e0
rect jar3 256,3,12,9 11 e0
rect jar4 276,5,8,7 4 e0
line cord 160,0 160,16 c0
poly shade 148,16 172,16 178,26 142,26 14 e0
poly shade_side 166,16 172,16 178,26 164,26 6
ellipse glow_outer 160,32,17,10 mix:14,6@0.5
ellipse glow_core 160,31,8,5 14
rect wall_lit 128,40,64,10 14
poly oven_arch 214,36 308,36 308,88 214,88 8 e0
poly oven_mouth 230,50 294,50 294,88 230,88 0
poly oven_fire 242,78 284,78 276,54 250,54 14
poly oven_fire_core 252,78 276,78 270,62 258,62 12
rect flame_tip_a 254,48,3,6 12
rect flame_tip_b 267,47,3,7 14
poly floor_glow 222,94 300,94 314,112 210,112 14 e0
rect floor 0,88,320,48 6
line floor_l1 30,136 76,88 c0
line floor_l2 110,136 132,88 c0
line floor_l3 200,136 196,88 c0
line floor_l4 286,136 258,88 c0
line floor_edge 0,88 320,88 c0
rect counter_top 26,88,196,9 7 e0
rect counter_front 30,97,188,30 8 e0
line counter_grain1 44,110 96,110 c0
line counter_grain2 120,122 200,122 c0
rect counter_side 210,97,8,30 0
dots flour 56,91 82,90 118,92 152,91 188,92 c15
ellipse loaf1 68,86,7,3 12 e0
line loaf1_cut 63,85 73,85 c0
ellipse loaf2 102,85,6,3 12 e0
line loaf2_cut 97,84 107,84 c0
ellipse loaf3 146,86,8,3 14 e0
line loaf3_cut 140,85 152,85 c0
poly sack1 8,102 38,102 43,130 3,130 7 e0
line sack1_tie 14,108 32,108 c0
poly sack2 34,112 56,112 60,132 30,132 8 e0
ellipse baker_head 96,40,7,8 12 e0
poly baker_body 84,53 108,53 113,98 79,98 15 e0
poly baker_apron_shade 100,53 108,53 113,98 98,98 7
poly baker_arm_l 84,56 72,76 79,80 89,60 15 e0
poly baker_arm_r 108,56 120,74 113,79 101,60 15 e0
rect baker_leg_l 87,98,9,28 6 e0
rect baker_leg_r 101,98,9,28 6 e0
rect baker_shoe_l 84,126,12,4 0
rect baker_shoe_r 100,126,12,4 0
dots flour_on_baker 90,62 99,74 105,86 c7`,
    cycles: [
      {
        name: "flame",
        areas: ["flame_tip_a", "flame_tip_b"],
        colors: [12, 14],
        style: "flicker",
        ms: [500, 1600]
      },
      { name: "lamplight", areas: ["wall_lit"], colors: [14, 6], style: "flicker", ms: [700, 2200] }
    ],
    overlays: []
  },
  chapel: {
    version: 1,
    shot: "goldenhour; a dusty little chapel in the last light: {window} throwing a shaft across the floor, a still {altar}, a back {pew} missing its side among splinters, {stairs} up to the attic; moves: dust motes drifting in the light.",
    draw: `rect wall 0,0,320,86 6
rect wall_top 0,0,320,8 0
poly corner_l 0,8 42,8 22,84 0,84 5
poly corner_r 320,8 278,8 300,84 320,84 5
rect wall_sun 178,16,66,46 12
rect stair_dark 6,24,58,60 0
line stair_step1 6,74 24,74 c12
line stair_step2 14,62 34,62 c12
line stair_step3 22,50 44,50 c12
line stair_step4 30,38 56,38 c12
line stair_rail 6,58 56,18 c6
rect window_frame 130,14,40,38 0
rect window 134,18,32,30 14
line window_bar_v 150,18 150,48 c0
line window_bar_h 134,33 166,33 c0
rect sill 126,52,48,4 6
poly shaft 136,56 164,56 214,86 104,86 12
rect floor 0,86,320,50 6
line plank_1 0,100 320,100 c5
line plank_2 0,114 320,114 c5
line plank_3 0,127 320,127 c5
line joint_1 60,100 60,114 c5
line joint_2 208,114 208,127 c5
line joint_3 152,86 152,100 c5
poly floor_sun 116,88 204,88 238,126 84,126 14
rect altar 142,64,36,8 6 e0
rect altar_leg_l 146,72,5,12 6
rect altar_leg_r 169,72,5,12 6
rect candle_l 149,53,3,11 7
rect candle_r 168,53,3,11 7
rect pew_far 88,80,62,5 6 e0
rect pew_back_back 176,72,116,6 6 e0
rect pew_back_seat 172,80,116,6 6 e0
rect pew_back_leg 178,86,5,8 6
rect pew_stub 282,72,7,14 6 e0
line splinter_1 288,72 296,67 c12
line splinter_2 289,78 297,77 c12
line splinter_3 288,84 295,89 c15
rect pew_front_back 24,102,272,7 6 e0
line pew_front_top 24,102 296,102 c12
rect pew_front_seat 20,112,280,8 6 e0
rect pew_leg_l 28,120,6,12 0
rect pew_leg_r 286,120,6,12 0
dots dust 146,60 154,66 162,61 158,73 148,70 166,57 c15`,
    cycles: [{ name: "dust", areas: ["dust"], colors: [15, 12], style: "pingpong", ms: 750, scatter: true }],
    overlays: [{ object: "pew_plank", at: [228, 66] }]
  },
  attic: {
    version: 1,
    shot: "lamplight palette; the dusty attic above the chapel at dusk, slanted roof beams, one round blue window, a chest below the stairs' gloom with a bundle of letters on it, old boxes and broken kneelers, {stairs} down to the chapel, {chest}, {boxes}, {kneelers}, {window}; moves: dust motes glimmer",
    draw: `rect wall 0,0,320,100 6
poly roof_left 0,0 120,0 40,34 0,34 0
poly roof_right 320,0 200,0 280,34 320,34 0
line beam_l 0,34 120,2 c0
line beam_r 320,34 200,2 c0
line beam_mid 40,34 280,34 c0
rect wall_shade_l 0,34,26,66 0
rect wall_shade_r 294,34,26,66 0 e0
rect wall_panel_a 30,44,60,44 6
rect wall_panel_b 230,44,60,44 6
line panel_a_top 30,44 90,44 c0
line panel_b_top 230,44 290,44 c0
line panel_a_mid 30,66 90,66 c0
line panel_b_mid 230,66 290,66 c0
line panel_a_bot 30,88 90,88 c0
line panel_b_bot 230,88 290,88 c0
ellipse window 160,30,17,17 6 e0
ellipse window_blue 160,30,12,12 9
ellipse window_deep 160,30,12,12 1
rect moon_hint 154,24,5,5 15
dots window_stars 152,28 168,26 160,36 150,33 168,35 c15
rect glow_floor 132,92,56,8 mix:14,6@0.5
rect floor_a 0,96,320,14 6
rect floor_b 0,110,320,12 0
rect floor_b2 0,110,320,12 mix:6,0@0.5
rect floor_c 0,122,320,14 6
line plank_1 0,101 320,101 c0
line plank_2 0,117 320,117 c0
line plank_3 0,128 320,128 c0
line plank_seam_1 60,96 58,110 c0
line plank_seam_2 150,96 152,110 c0
line plank_seam_3 240,96 238,110 c0
line plank_seam_4 100,122 102,136 c0
line plank_seam_5 210,122 208,136 c0
poly stair_hole 8,96 96,96 78,136 8,136 0
line stair_lip 8,96 96,96 c6
rect step_1 18,101,70,5 6
rect step_2 22,110,62,5 6
rect step_3 26,119,54,5 6
rect step_4 30,128,46,5 6
line step_edge_1 18,106 88,106 c0
line step_edge_2 22,115 84,115 c0
line step_edge_3 26,124 80,124 c0
line step_edge_4 30,133 76,133 c0
rect chest_body 124,86,72,26 6 e0
poly chest_lid 120,86 200,86 192,74 128,74 6 e0
rect chest_lid_top 128,74,64,6 14
rect chest_front 124,98,72,14 6
line chest_plank 124,105 196,105 c0
rect chest_band_l 136,86,6,26 0
rect chest_band_r 178,86,6,26 0
rect chest_lock 156,98,8,7 14 e0
poly box_a 236,70 296,70 300,96 232,96 6 e0
poly box_a_top 236,70 296,70 288,58 246,58 6 e0
rect box_a_lit 246,58,42,5 14
line box_a_tape 264,58 266,96 c0
rect box_b 244,40,44,20 6 e0
poly box_b_top 244,40 288,40 280,30 252,30 0 e0
line box_b_seam 266,30 268,60 c0
rect box_c 6,66,34,30 6 e0
poly box_c_top 6,66 40,66 34,55 12,55 0 e0
line box_c_seam 22,55 24,96 c0
poly kneeler_a 226,104 268,100 272,116 230,120 4 e0
poly kneeler_a_pad 232,102 262,99 264,106 234,109 12
poly kneeler_b 268,116 306,112 310,128 272,132 4 e0
poly kneeler_b_pad 274,114 300,111 302,118 276,121 12
line kneeler_leg_1 236,120 234,128 c0
line kneeler_leg_2 262,116 264,124 c0
rect cobweb_a 0,0,26,20 0
line web_1 0,0 26,20 c7
line web_2 0,14 18,0 c7
line web_3 20,20 26,2 c7
line web_4 0,8 22,12 c7
rect cobweb_b 294,0,26,18 0
line web_b_1 320,0 294,18 c7
line web_b_2 320,12 300,0 c7
line web_b_3 296,16 320,4 c7
dots dust_still 70,50 120,62 205,48 180,66 90,74 240,84 150,52 262,60 c7
dots dust_motes 108,44 172,56 216,72 138,60 250,50 c15
line crack_wall 100,40 112,52 106,64 c0
line crack_roof 250,12 244,22 252,30 c0
rect rug 120,124,80,6 5 e0
line rug_stripe 128,127 192,127 c13`,
    cycles: [
      {
        name: "dust motes",
        areas: ["dust_motes"],
        colors: [15, 7],
        style: "pingpong",
        ms: 900,
        scatter: true
      }
    ],
    overlays: [{ object: "old_letters", at: [146, 62] }]
  },
  bridge: {
    version: 1,
    shot: "dusk palette; the old bridge spanning black water with its middle gone, the dark island lamp on the western horizon, sun low; {bridge gap} yawns in the span, {pew plank} lies on the planks; moves: glints on the water",
    draw: `rect sky_top 0,0,320,30 1
rect sky_mid 0,30,320,20 5
rect sky_low 0,50,320,18 12
ellipse sun 214,63,12,9 14
rect sea_far 0,66,320,7 5
rect sea_near 0,73,320,8 1
poly island 0,66 22,64 33,57 38,43 44,57 58,63 80,66 0,66 0
rect isle_tower 35,30,7,16 0
rect isle_lamp 33,25,11,6 0
line isle_lamp_dot 36,28 39,28 c8
line rail_west 0,68 138,68 c0
line rail_east 194,68 320,68 c0
rect post_a 18,63,4,17 0
rect post_b 74,63,4,17 0
rect post_c 118,63,4,17 0
rect post_d 236,63,4,17 0
rect post_e 288,63,4,17 0
rect deck_far 0,78,320,14 6
rect deck_lit 0,78,320,2 12
rect deck_near 0,92,320,44 6
rect bridge_gap 138,80,56,56 0
line gap_ripple 148,116 182,116 c5
line gap_ripple2 156,124 174,124 c5
poly dangle_l 138,84 149,87 140,98 138,93 0
poly dangle_r 194,82 183,87 192,99 194,90 0
poly end_l 124,80 138,80 138,100 130,96 126,88 0
poly end_r 194,80 208,80 204,92 198,88 194,96 0
line plank1a 0,104 138,104 c0
line plank1b 194,104 320,104 c0
line plank2a 0,116 138,116 c0
line plank2b 194,116 320,116 c0
line plank3a 0,128 138,128 c0
line plank3b 194,128 320,128 c0
line seam1 40,92 36,104 c0
line seam2 96,104 92,116 c0
line seam3 228,92 232,104 c0
line seam4 272,104 276,116 c0
line seam5 60,116 56,128 c0
line seam6 250,116 254,128 c0
dots nails 30,100 84,100 160,100 222,100 300,100 44,112 122,112 208,112 268,112 18,124 100,124 178,124 240,124 306,124 c0
line glint_a 208,69 217,69 c14
line glint_b 232,72 241,72 c12
line glint_c 164,69 170,69 c12
line glint_d 118,73 125,73 c5
line glint_e 262,69 268,69 c12
rect deck_front 0,132,320,4 0`,
    cycles: [
      {
        name: "glints",
        areas: ["glint_a", "glint_b", "glint_c", "glint_d", "glint_e"],
        colors: [14, 12, 5],
        style: "pingpong",
        ms: 420,
        scatter: true
      }
    ],
    overlays: [{ object: "pew_plank", at: [52, 110] }]
  },
  island_shore: {
    version: 1,
    shot: "dusk; the gray lighthouse standing dark on the rocks above the shore, sun low over the sea to the west, bridge {bridge} to the east; moves: glints on the water",
    draw: `rect sky_top 0,0,320,28 1
rect sky_mid 0,28,320,14 5
rect sky_low 0,42,320,12 12
ellipse sun 66,54,13,10 14
rect sea_far 0,54,320,12 1
rect sea_mid 0,66,320,12 5
rect sea_near 0,78,320,16 1
rect refl_1 58,58,18,2 14
rect refl_2 62,63,10,2 12
rect refl_3 52,68,22,2 12
rect refl_4 66,74,12,2 14
rect refl_5 56,80,16,2 5
line glint_1 40,60 46,60 c14
line glint_2 84,62 90,62 c12
line glint_3 30,70 37,70 c12
line glint_4 96,72 103,72 c14
line glint_5 48,76 53,76 c14
poly headland 236,54 268,44 320,50 320,56 236,56 5
poly rock_l 118,80 138,66 156,80 156,88 118,88 0
poly rock_c 146,84 172,62 200,84 200,92 146,92 0
poly rock_r 188,82 210,70 230,84 230,92 188,92 0
poly rock_hi_l 132,72 140,66 148,74 140,76 7
poly rock_hi_c 168,70 178,62 188,74 176,74 8
poly rock_hi_r 204,76 211,70 220,78 210,79 7
poly tower 146,32 174,32 180,84 140,84 7 e0
poly tower_shade 162,32 174,32 180,84 162,84 8
rect tower_band 144,58,32,5 8
rect tower_band2 142,72,36,4 7
rect lamp_room 148,20,24,12 8 e0
rect lamp_glass 152,23,16,6 0
poly dome 146,20 160,10 174,20 0 e0
rect dome_fin 158,6,4,5 0
rect door 155,64,11,20 0
rect win_1 156,42,7,7 0
line gallery 144,32 176,32 c0
dots rail_posts 146,29 154,29 162,29 170,29 174,29 c0
rect bridge_deck 268,80,52,5 0
rect bridge_post_1 276,84,4,14 0
rect bridge_post_2 296,76,4,20 0
rect bridge_post_3 314,70,4,26 0
line bridge_rail 268,78 320,66 c0
rect shore_far 0,90,320,14 8
rect shore_mid 0,104,320,16 6
rect shore_near 0,120,320,16 8
line shore_edge 0,104 320,104 c0
ellipse stone_1 30,112,8,4 7
ellipse stone_2 74,124,10,5 8
ellipse stone_3 120,114,7,4 7
ellipse stone_4 214,118,9,4 8
ellipse stone_5 268,126,11,5 7
ellipse stone_6 160,128,8,4 7
ellipse stone_7 306,110,7,3 8
ellipse stone_8 16,128,9,4 6
line weed_1 52,100 50,92 c0
line weed_2 56,100 58,93 c0
line weed_3 240,102 238,94 c0
line weed_4 246,102 249,95 c0
line weed_5 100,101 98,94 c0
line weed_6 288,102 286,95 c0
dots gull_1 96,22 104,18 112,24 c0`,
    cycles: [
      {
        name: "glints",
        areas: ["glint_1", "glint_2", "glint_3", "glint_4", "glint_5"],
        colors: [14, 12, 5],
        style: "pingpong",
        ms: 420,
        scatter: true
      }
    ],
    overlays: []
  },
  lighthouse: {
    version: 1,
    shot: "dusk palette; a dark lighthouse lamp room at evening, the great cold lamp lens as the one big subject, the keeper waiting by it, the log's place and crank on a small table, a dusk window over the sea; marked: {lens}, {keeper}, {lamp crank}; moves: nothing",
    draw: `rect backwall 0,0,320,136 0
rect duskband_top 0,0,320,26 1
rect duskband_mid 0,26,320,14 5
rect duskband_low 0,40,320,10 12
rect sea_far 0,50,320,10 1
rect floor_far 0,78,320,12 6
rect floor_near 0,90,320,46 6
rect floor_band1 0,90,320,6 8
rect floor_band2 0,106,320,8 0
rect wall_left 0,0,60,136 6
rect wall_right 260,0,60,136 6
rect wall_left_shade 44,0,16,136 0
rect wall_right_shade 260,0,16,136 0
line mortar_l1 6,26 38,24 c0
line mortar_l2 4,58 40,60 c0
line mortar_l3 8,96 36,94 c0
line mortar_r1 276,30 314,32 c0
line mortar_r2 274,66 316,64 c0
line mortar_r3 272,104 312,102 c0
rect window_frame 108,14,104,66 0
rect window_sky 112,18,96,58 5
rect window_hor 112,48,96,10 12
rect window_sea 112,58,96,18 1
line window_mull_v 160,18 160,76 c0
line window_mull_h 112,46 208,46 c0
rect window_sill 104,76,112,6 6
dots glint_sea 128,64 150,68 176,63 196,69 c11
rect tower_stair_left 0,78,44,58 0
poly stair_step1 0,136 18,118 30,118 12,136 6
poly stair_step2 0,112 34,96 44,102 10,136 8
poly stair_step3 0,88 44,72 52,78 20,116 6
rect table 232,84,64,8 6 e0
rect table_leg1 236,92,6,26 0
rect table_leg2 286,92,6,26 0
rect table_top_lit 232,84,64,3 12
rect lamp_crank 246,64,6,20 8 e0
rect crank_arm 240,60,18,5 7 e0
rect crank_grip 252,54,5,8 6 e0
ellipse lens_base 160,108,46,7 0
rect lens_pedestal 138,88,44,20 6
rect lens_pedestal_lit 138,88,44,5 12
rect lens_body 128,34,64,54 1
rect lens_body_dark 128,34,14,54 0
rect lens_mid 142,34,36,54 9
rect lens_lit 152,34,14,54 11
rect lens_core 158,34,6,54 15
line lens_rib1 128,46 192,46 c0
line lens_rib2 128,60 192,60 c0
line lens_rib3 128,74 192,74 c0
rect lens_cap 124,28,72,6 6 e0
poly keeper 232,58 240,56 246,62 250,84 254,118 246,118 244,96 238,96 236,118 228,118 230,84 226,64 232,58 5
ellipse keeper_head 235,48,7,8 12
rect keeper_cap 228,42,15,4 6
poly keeper_coat 226,64 246,62 250,96 222,96 5
rect keeper_arm 246,68,6,24 5
rect keeper_leg1 229,116,7,6 0
rect keeper_leg2 242,116,7,6 0
ellipse lamp_glow_none 160,60,4,4 1
rect door_dark 0,108,10,28 0
line floor_crack 96,120 132,124 158,118 c0
line floor_crack2 208,128 236,124 c0
dots wall_nail_l 20,44 30,72 24,116 c8
dots wall_nail_r 292,48 300,88 288,120 c8`,
    cycles: [],
    overlays: [{ object: "keeper_log", at: [262, 76] }]
  },
  garden: {
    version: 1,
    shot: "dusk palette; the keeper's walled garden at low sun, the sea ahead, {sea} glinting far off, a {bench} facing the water, wild {kale} and {sage} between {stones}, the {lighthouse} dark on the east horizon; moves: sea glints",
    draw: `rect sky_top 0,0,320,18 1
rect sky_mid 0,18,320,14 5
rect sky_low 0,32,320,12 12
ellipse sun 158,44,15,11 14
rect sea_far 0,44,320,6 12
rect sea_mid 0,50,320,8 5
rect sea_near 0,58,320,10 1
line glint_a 96,48 100,48 c15
line glint_b 128,53 134,53 c15
line glint_c 168,47 173,47 c15
line glint_d 205,54 210,54 c15
line glint_e 236,49 240,49 c15
line glint_f 140,57 146,57 c15
poly lighthouse_tower 266,16 278,16 281,44 263,44 0
rect lighthouse_lamp 265,11,16,5 0
rect lighthouse_cap 268,7,10,4 0
rect wall 0,68,320,13 6
rect wall_top 0,66,320,3 5
line wall_mortar 0,74 320,74 c0
rect stone_a 18,69,12,4 5
rect stone_b 46,70,15,3 8
rect stone_c 78,69,11,4 5
rect stone_d 108,70,14,3 8
rect stone_e 136,69,12,4 5
rect stone_f 168,70,15,3 8
rect stone_g 200,69,11,4 5
rect stone_h 232,70,14,3 8
rect wall_gap 268,66,52,15 5
rect floor 0,81,320,55 6
rect floor_shade 0,110,320,26 0
poly path 250,136 268,81 292,81 312,136 5
line path_edge_a 252,136 270,81 c0
line path_edge_b 310,136 290,81 c0
rect path_stone_a 266,120,12,4 6
rect path_stone_b 274,102,10,3 6
rect path_stone_c 284,90,9,3 6
rect bench_leg_l 138,94,6,14 0
rect bench_leg_r 176,94,6,14 0
rect bench_seat 128,88,64,7 0
rect bench_back 128,70,7,22 0
rect bench_back_r 185,70,7,22 0
rect bench_back_top 128,68,64,5 0
line bench_slat 135,76 185,76 c6
line bench_slat_b 135,82 185,82 c6
ellipse kale_a 42,108,12,7 2
ellipse kale_b 58,116,10,6 10
ellipse kale_c 26,120,11,6 2
ellipse kale_d 96,124,9,5 10
line kale_stalk_a 42,108 40,116 c0
line kale_stalk_b 58,116 60,124 c0
ellipse sage_a 224,112,10,5 8
ellipse sage_b 238,122,9,5 7
ellipse sage_c 214,126,8,4 8
line sage_stem_a 224,112 226,120 c0
line sage_stem_b 238,122 236,130 c0
line tuft_a 120,108 118,100 c0
line tuft_b 123,108 123,99 c0
line tuft_c 126,108 129,101 c0
line tuft_d 70,128 68,121 c0
line tuft_e 73,128 74,120 c0
line tuft_f 176,120 174,113 c0
line tuft_g 179,120 180,112 c0
line tuft_h 300,110 302,102 c0
line tuft_i 296,110 294,103 c0
dots pebbles 34,132 88,98 152,116 268,100 208,132 116,88 c0
ellipse sun_glow 158,44,26,14 5
poly sun_low 143,44 173,44 158,52 0`,
    cycles: [
      {
        name: "glints",
        areas: ["glint_a", "glint_b", "glint_d", "glint_e", "glint_f"],
        colors: [15, 12, 5],
        style: "pingpong",
        ms: 420,
        scatter: true
      }
    ],
    overlays: []
  },
  boathouse: {
    version: 1,
    shot: "dusk palette; a boathouse interior, one subject the {rowboat} up on blocks; {sail cloth} folded on a {bench}, {oars} hanging on the wall, open doorway to the island shore; moves: a last glint of sun on the sea",
    draw: `rect backwall 0,0,320,112 6
poly gable_l 0,0 96,0 60,34 0,54 0
poly gable_r 320,0 224,0 260,34 320,54 0
rect roof_beam 0,50,320,6 0
rect post_l 92,54,8,58 0
rect post_r 220,54,8,58 0
poly wall_shade_l 0,56 56,56 44,112 0,112 0 mix:6,0@0.5
poly wall_shade_r 320,56 264,56 276,112 320,112 0 mix:6,0@0.5
line plank_1 14,20 46,20 c0
line plank_2 14,34 52,34 c0
line plank_3 258,22 300,22 c0
line plank_4 252,38 306,38 c0
line stud_1 30,10 22,52 c0
line stud_2 292,12 300,52 c0
rect sky_hi 132,18,56,26 1
rect sky_mid 132,44,56,14 5
rect sky_low 132,58,56,12 12
ellipse sun 160,64,11,7 14
rect sea_1 132,70,56,9 5
rect sea_2 132,79,56,9 1
rect sea_3 132,88,56,16 0
line glint_a 150,73 158,73 c14
line glint_b 166,81 176,81 c14
line glint_c 144,84 151,84 c14
line sun_path 158,71 163,71 c14
rect frame_l 124,12,9,100 6 e0
rect frame_r 187,12,9,100 6 e0
rect frame_top 124,10,72,8 6 e0
line frame_l_edge 133,14 133,110 c0
line frame_r_edge 187,14 187,110 c0
rect floor 0,112,320,24 6
poly floor_shade 0,112 320,112 320,136 0,136 0 mix:6,0@0.5
line floor_plank_1 0,120 320,120 c0
line floor_plank_2 0,129 320,129 c0
line floor_gap_1 70,112 60,136 c0
line floor_gap_2 160,112 168,136 c0
line floor_gap_3 250,112 258,136 c0
poly oar_a 26,26 32,22 74,72 68,76 6 e0
ellipse oar_a_blade 71,75,6,9 6 e0
poly oar_b 46,20 52,18 88,64 82,68 6 e0
ellipse oar_b_blade 85,67,5,8 6 e0
dots pegs 30,30 50,26 c0
rect bench_top 232,94,68,8 6 e0
rect bench_leg_l 238,102,7,26 6 e0
rect bench_leg_r 288,102,7,26 6 e0
line bench_grain 236,98 296,98 c0
poly block_l 112,116 132,116 129,128 115,128 0
poly block_r 186,116 206,116 203,128 189,128 0
poly hull 76,114 244,114 220,88 100,88 6 e0
poly hull_inner 100,92 220,92 208,106 112,106 0
poly hull_rim_hi 100,88 220,88 217,93 103,93 12
line hull_plank_1 92,101 228,101 c0
line hull_plank_2 84,109 236,109 c0
line hull_seam_1 128,89 124,113 c0
line hull_seam_2 168,89 168,113 c0
line hull_seam_3 206,89 212,113 c0
dots hull_nails 120,105 160,105 200,105 c7
line rope 96,90 218,90 c5
ellipse rope_coil 60,124,12,5 5 e0
ellipse rope_hole 60,123,6,2 0
rect bucket 268,116,16,13 6 e0
line bucket_band 268,122 284,122 c0
dots drips 150,132 152,132 c11`,
    cycles: [
      {
        name: "sea_glint",
        areas: ["glint_a", "glint_b", "glint_c"],
        colors: [14, 12],
        style: "pingpong",
        ms: 520,
        scatter: true
      }
    ],
    overlays: [{ object: "sail_cloth", at: [248, 78] }]
  },
  orchard: {
    version: 1,
    shot: "dusk; the orchard behind the bakery at last light: the {bakery} on the horizon with one {window} lit, leaning old {trees}, a pale {path} running north, windfall {apples}, long {grass}; moves: the bakery window flickers, faint stars twinkle",
    draw: `rect sky 0,0,320,34 1
rect sky_mid 0,34,320,14 5
rect sky_low 0,48,320,12 12
ellipse sun 92,57,15,10 14
poly hills_l 0,60 40,52 84,60 5
poly hills_r 190,60 246,50 320,60 5
rect ground_far 0,60,320,16 5
rect ground_mid 0,76,320,26 mix:5,0@0.5
rect ground_near 0,102,320,34 0
poly path 148,136 176,136 166,78 158,78 6
line path_edge_l 148,136 158,78 c0
line path_edge_r 176,136 166,78 c0
line row_left 96,136 146,80 c0
line row_right 224,136 172,80 c0
rect bakery_body 124,30,72,30 6 e0
poly bakery_roof 118,30 160,14 202,30 0
rect bakery_chimney 182,16,8,12 6 e0
line bakery_brick 126,38 194,38 c0
rect bakery_door 156,44,10,16 0
rect bakery_win 140,42,8,8 14
rect bakery_win_dark 176,42,8,8 1
poly trunk_l 50,128 65,128 70,88 79,66 66,61 56,90 6 e0
ellipse canopy_l1 82,52,27,15 2 e0
ellipse canopy_l2 56,57,18,12 2 e0
ellipse canopy_l3 74,42,16,10 2 e0
dots apples_l 66,54 78,48 92,56 70,62 100,50 c4
poly trunk_r 252,124 266,124 261,84 248,64 239,68 252,88 6 e0
ellipse canopy_r1 240,53,24,13 2 e0
ellipse canopy_r2 264,58,16,11 2 e0
dots apples_r 232,52 248,58 262,50 244,62 c4
poly trunk_s 224,74 229,74 228,58 223,52 6 e0
ellipse canopy_s 226,50,12,8 2 e0
line fence_rail 0,104 56,96 c0
rect fence_post1 6,101,3,9 0
rect fence_post2 26,98,3,9 0
rect fence_post3 46,95,3,9 0
line tuft1 28,124 31,113 c2
line tuft1b 36,125 34,114 c2
line tuft2 120,118 122,109 c2
line tuft3 205,122 208,112 c2
line tuft4 285,120 282,111 c2
line tuft5 90,128 93,119 c2
line tuft6 60,96 62,88 c10
line tuft7 150,92 152,85 c10
line tuft8 245,94 247,86 c10
dots apples_ground 70,132 140,124 220,130 270,120 c4
dots stars 20,10 70,6 120,14 210,8 300,12 150,6 c15
dots stars_tw 40,16 105,8 185,12 265,7 c15`,
    cycles: [
      { name: "bakery window", areas: ["bakery_win"], colors: [14, 6], style: "flicker", ms: [700, 2200] },
      { name: "stars", areas: ["stars_tw"], colors: [15, 9], style: "pingpong", ms: 2400, scatter: true }
    ],
    overlays: []
  }
};

export const endings = {
  light_lamp: {
    version: 1,
    shot: "lamplight; the lighthouse lamp room at night, the great lens blazing as Tam and the silent keeper stand beneath it, a beam leaning out over the dark sea; moves: the lamp breathes and the sea-glints shimmer",
    draw: `rect bg 0,0,320,136 0
rect wall 156,0,164,136 6
line brick1 162,26 214,24 c0
line brick2 234,38 312,36 c0
line brick3 168,100 226,98 c0
rect sky 0,0,156,66 0
dots stars 14,12 42,22 78,8 108,18 132,30 66,40 122,44 c9
ellipse moon 46,22,10,10 9
rect sea_far 0,66,156,12 1
rect sea_near 0,78,156,58 0
poly beam 172,46 0,70 0,100 172,60 14
line g1 18,86 26,86 c14
line g2 44,94 54,94 c14
line g3 70,82 76,82 c14
line g4 96,98 106,98 c14
line g5 34,104 44,104 c14
line g6 120,88 128,88 c9
rect floor 0,112,320,24 6
poly floorlit 152,114 238,114 254,136 138,136 14
line floorbrd 0,112 320,112 c0
ellipse shadow 268,122,44,5 0
rect ped 192,80,30,34 6 e0
poly logbook 170,84 186,82 186,93 170,95 4
line logline 173,88 183,86 c0
ellipse glow 207,48,44,46 6
ellipse lens 207,48,32,36 14
ellipse lenscore 207,48,19,25 mix:14,6@0.5
line lensbar1 196,16 196,80 c6
line lensbar2 207,12 207,84 c6
line lensbar3 218,16 218,80 c6
line crankarm 236,50 254,44 c0
ellipse crankknob 256,43,4,4 4 e0
poly boy_body 248,78 262,78 263,104 247,104 0
ellipse boy_head 255,68,5,5 0
poly leg1 249,104 254,104 252,122 247,122 0
poly leg2 256,104 261,104 264,119 259,120 0
line boyrim 248,80 247,102 c14
poly keep_body 276,62 300,62 303,112 273,112 0
ellipse keep_head 288,52,6,6 0
poly keep_arm 277,68 256,75 258,83 277,77 0
line keeprim 276,64 273,110 c14
line keephem 284,96 285,110 c6`,
    cycles: [
      {
        name: "lamp_breath",
        areas: ["beam", "floorlit", "lens"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      },
      {
        name: "sea_glints",
        areas: ["g1", "g2", "g3", "g4", "g5", "g6"],
        colors: [14, 9],
        style: "pingpong",
        ms: 420,
        scatter: true
      }
    ]
  },
  row_home: {
    version: 1,
    shot: "goldenhour; Tam pushes off from the dark-lamp island at evening, keeper's hand raised at the boathouse door; moves: sun-path glints on the water",
    draw: `rect sky 0,0,320,30 5
rect skyband 0,28,320,16 12
rect skylow 0,42,320,16 14
ellipse sun 116,53,18,8 14
rect sea_far 0,56,320,12 12
rect sea_mid 0,68,320,14 14
rect sea_near 0,82,320,16 6
rect sea_front 0,98,320,38 6
line swell1 20,74 60,74 c12
line swell2 210,78 258,78 c12
line swell3 30,92 92,92 c0
line swell4 230,108 300,108 c0
poly island 192,56 208,48 246,47 264,52 270,56 0
poly shed 248,44 264,44 264,55 248,55 0
poly shed_roof 245,44 256,36 267,44 0
rect tower 222,16,13,33 0
rect lamptop 218,9,21,9 0
poly dome 218,9 228,3 239,9 0
rect door 227,42,9,14 6
ellipse keeper_head 231,37,2,3 0
poly keeper_body 228,41 234,41 235,52 227,52 0
line keeper_arm 234,43 240,35 c0
dots rocks 200,55 212,53 268,55 c0
poly hull 64,108 206,108 186,126 84,126 6 e0
poly inner 74,108 196,108 190,113 80,113 0
line rim 64,108 206,108 c14
line plank1 80,117 190,117 c0
line plank2 88,122 182,122 c0
poly hull_low 84,126 186,126 178,132 92,132 0
ellipse head 128,62,7,7 12 e0
poly hair 121,59 135,59 131,53 125,53 0
poly torso 118,74 138,74 142,103 114,103 1 e0
poly leg_lame 136,99 178,101 178,107 136,105 1 e0
dots foot 178,104 c1
poly leg_bent 115,99 125,99 123,111 112,111 1 e0
line arm_oar 134,80 151,93 c1
line arm_back 121,80 108,95 c1
line oar 150,92 176,125 c6
poly blade 172,120 183,128 177,132 166,124 6 e0
line oar2 109,94 83,123 c6
poly blade2 84,120 92,128 84,131 76,125 6 e0
line birds1 56,28 60,25 64,28 c0
line birds2 76,20 80,17 84,20 c0
line glint1 108,62 118,62 c15
line glint2 126,66 140,66 c14
line glint3 100,72 114,72 c14
line glint4 132,76 150,76 c15
line glint5 112,86 130,86 c12
line glint6 140,94 162,94 c14
line glint7 96,102 116,102 c12
line glint8 150,66 158,66 c14`,
    cycles: [
      {
        name: "glints",
        areas: ["glint1", "glint2", "glint3", "glint4", "glint5", "glint6", "glint7", "glint8"],
        colors: [15, 14, 12],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ]
  }
};

export const cover = {
  shot: "Dwarf composition, dusk palette, a small boy with a crutch before the huge dark unlit lighthouse of the Island Lamp; the question is whether anyone dares climb to it; moves: sun-glare on the sea, the tower's thin rim, a gull and spray",
  draw: `rect sky_top 0,120,480,78 1
rect sky_mid 0,198,480,58 5
rect sky_low 0,256,480,38 12
ellipse sun 364,281,31,15 14
line horizon 0,293 480,293 c0
rect sea_high 0,293,480,46 5
rect sea_mid 0,339,480,52 1
rect sea_low 0,391,480,79 0
poly far_left 0,286 76,270 149,293 0,293 0
poly far_right 407,279 480,287 480,300 392,296 0
rect refl_1 338,302,54,4 14
rect refl_2 326,316,74,4 12
rect refl_3 348,333,46,4 14
line ripple_1 42,326 118,326 c5
line ripple_2 176,338 248,338 c5
line ripple_3 58,366 151,366 c1
line ripple_4 242,379 360,379 c1
line ripple_5 118,421 250,421 c5
dots stars 26,133 86,151 196,129 274,141 c12
poly tower 302,172 377,158 393,438 274,447 0
poly tower_rim 302,172 326,169 309,443 274,447 12
rect tower_band_1 291,250,101,12 5
rect tower_band_2 284,330,118,12 5
line tower_chit_1 344,205 360,203 c5
line tower_chit_2 318,292 337,290 c5
line tower_chit_3 352,372 372,370 c5
rect cap_slab 318,122,44,8 0
rect lamp_room 312,130,56,31 0 e12
rect lamp_dark_core 326,137,28,17 1
rect gallery 296,161,88,10 0
line gallery_rail 300,156 380,156 c12
rect door_arch 322,393,38,53 5 e0
rect door_slit 337,405,8,41 0
rect win_high 335,226,16,18 0 e12
rect win_low 333,307,18,18 0 e12
rect step_1 306,446,70,8 5
rect step_2 292,454,98,8 0
poly shore 0,438 480,430 480,469 0,469 0
line shore_mark_1 20,452 92,450 c5
line shore_mark_2 214,456 356,454 c5
poly village_roof_1 24,392 55,365 88,392 88,424 12,424 0
poly village_roof_2 78,404 116,379 153,404 153,426 20,426 0
poly chapel 118,368 133,330 149,368 149,424 106,424 0
rect chapel_arch 126,392,15,32 5
rect cottage_low 34,412,30,12 5
poly island_left 214,425 255,383 299,425 273,446 226,446 0
poly island_right 363,423 423,384 468,438 403,449 0
poly boy_head 144,374 157,373 160,386 147,388 139,381 0
poly boy_body 141,388 162,387 165,423 137,423 0
poly boy_leg_good 143,421 153,421 151,447 141,447 0
poly boy_leg_lame 154,421 161,421 172,438 166,445 0
line boy_arm 158,394 176,405 c0
line crutch 174,398 187,449 c0
line crutch_tip 181,449 194,449 c0
rect scarf 143,389,20,5 4
ellipse cat_body 126,438,9,6 0 e5
ellipse cat_head 135,433,5,5 0 e5
poly boat_hull 398,451 452,447 438,465 409,466 0
line mast 425,447 425,411 c0
poly sail 431,414 452,444 431,444 5
dots foam 404,457 430,459 447,455 c12
line smoke_from_rock 389,407 414,397 c12`,
  cycles: [
    {
      name: "sea_glare",
      areas: ["refl_1", "refl_2", "refl_3"],
      colors: [14, 12, 5],
      style: "pingpong",
      ms: 520
    },
    { name: "rim_breath", areas: ["tower_rim"], colors: [12, 5], style: "flicker", ms: [700, 1400] }
  ],
  loops: [
    {
      name: "gull",
      at: [118, 204],
      frames: [
        ["..........", "0........0", ".0..00..0.", "..000000..", "....00...."],
        ["..........", "..000000..", ".0.0..0.0.", "0...00...0", ".........."],
        ["..........", "..........", ".0.0..0.0.", "0...00...0", ".........."]
      ],
      style: "random",
      ms: 260
    },
    {
      name: "spray",
      at: [392, 424],
      frames: [
        ["...........", ".....c.....", "...c...c...", "..c..c..c..", ".cc..c..cc.", "..........."],
        ["...........", "..c.....c..", ".c..c.c..c.", "....c.c....", "..c..c..c..", "..........."],
        ["...........", "...........", ".c..c..c.c.", "..cc...cc..", "...c...c...", "..........."]
      ],
      style: "loop",
      ms: 300
    }
  ],
  titleAt: "top"
};

export const boxart = {
  shot: "The dwarf: a small boy with a crutch and his cat on a dark shore before a huge unlit lighthouse against a 1912 dusk sky — the lamp is dark, and the whole poster asks whether it will burn. Palette: dusk.",
  titleAt: "bottom",
  draw: `rect sky_top 0,0,480,64 1
rect sky_mid 0,64,480,52 5
rect sky_low 0,116,480,52 12
poly cloud_a 30,38 96,34 128,40 118,46 44,46 5
poly cloud_b 236,84 330,80 372,88 350,94 252,93 12
poly cloud_c 60,100 128,97 156,102 132,107 68,106 12
dots stars 40,14 120,22 210,10 300,18 400,12 460,28 c9
ellipse sun 205,166,30,17 14
rect sea_far 0,166,480,26 5
rect sea_mid 0,192,480,28 1
rect sea_near 0,220,480,85 0
rect refl_1 178,172,52,5 14
rect refl_2 186,181,38,4 12
rect refl_3 192,190,30,3 14
rect refl_4 198,200,22,3 12
rect refl_5 202,211,16,3 5
line wave_1 24,236 74,236 c1
line wave_2 120,252 158,252 c1
line wave_3 268,240 320,240 c1
line wave_4 370,266 430,266 c1
line wave_5 60,276 110,276 c1
poly shore 0,266 96,254 176,258 236,276 262,304 0,304 1
line shore_rim 0,266 96,254 176,258 236,276 c0
line shore_tex 30,284 64,280 c0
line shore_tex2 120,270 150,270 c0
poly tower 350,92 420,92 436,262 332,262 0
poly tower_rim 350,92 358,92 344,262 332,262 12
rect gallery 346,86,78,7 0
rect lamp_room 358,56,54,30 0
poly dome 352,56 385,32 418,56 0
poly dome_rim 352,56 360,56 385,34 379,32 12
rect finial 381,22,8,12 0
ellipse finial_ball 385,19,5,5 0
line lamp_mullion 385,58 385,84 c12
line lamp_mullion_l 371,58 371,84 c5
line lamp_mullion_r 399,58 399,84 c5
rect win_low 380,140,9,11 5
rect win_mid 382,206,9,11 5
poly rocks 300,262 452,262 480,304 268,304 0
line rock_tex 320,278 356,272 c1
line rock_tex2 396,274 438,280 c1
line rock_tex3 344,292 392,290 c5
ellipse head 116,221,6,6 0
poly cap 109,217 125,217 121,210 113,210 0
poly coat 106,229 128,229 133,262 101,262 0
poly leg_straight 107,262 116,262 114,286 105,286 0
poly leg_lame 121,262 129,262 137,273 128,278 0
line crutch 141,240 133,290 c0
line crutch_arm 128,238 143,246 c0
line arm_near 108,235 98,254 c0
line coat_rim 111,229 105,260 c12
line head_rim 111,217 110,226 c12
ellipse cat_body 158,279,7,5 0
ellipse cat_head 165,275,4,4 0
poly cat_ear1 162,272 164,268 165,272 0
poly cat_ear2 167,272 169,268 170,273 0
line cat_tail 152,279 146,271 c0
line cat_rim 162,274 160,279 c12
line bird_1 150,108 156,104 162,108 c0
line bird_2 176,120 181,117 186,120 c0`
};

// The colour the cover and the box art stand on, as the world states it (BRIEF.md §7); a world that states none has none: the game measures it from the rooms.
export const bg = 6;
