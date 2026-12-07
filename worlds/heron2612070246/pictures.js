// Pictures for "The Heron Crossing" (shared by the world's languages): one per room (18) and one per ending (2), as the world's AI drew them in the short notation
// (BRIEF.md §7); the poster of its page (cover) and its box art. Written by tools/world.mjs add from the hand-in.

export default {
  grave_shed: {
    version: 1,
    shot: "lamplight; a low wooden grave shed interior looking north to the {shed door}, cold earth-and-oil gloom warmed by one hanging lamp; moves: lamp flame",
    draw: `rect sky_gap 0,0,320,136 0
rect back_wall 34,20,252,74 6
rect left_wall 0,0,44,118 0
rect right_wall 276,0,44,118 0
rect ceiling 0,0,320,18 0
rect floor 0,92,320,44 6
rect floor_far 48,92,224,10 0
rect lit_patch 96,104,128,18 14
rect lit_patch2 118,112,84,8 6
poly left_beam 0,18 44,24 44,36 0,30 0
poly right_beam 320,18 276,24 276,36 320,30 0
rect back_beam 34,18,252,8 0
rect door_frame 126,30,68,74 0
rect shed_door 132,36,56,66 6 e0
line door_plank1 144,40 144,98 c0
line door_plank2 158,40 158,98 c0
line door_plank3 172,40 172,98 c0
rect shed_door_brace 134,64,52,8 0
rect shed_door_latch 174,66,10,6 14
poly shed_door_open 132,36 188,30 188,102 132,102 0 e0
rect open_beyond 142,42,36,54 1
rect open_beyond_low 142,78,36,18 0
line open_edge_lit 132,38 132,100 c14
rect shelf_left 18,58,54,6 6 e0
rect shelf_left_shadow 18,64,54,3 0
rect lantern_base 38,46,16,12 0
rect lantern_glow 34,26,24,22 14
ellipse lamp_glow_outer 46,30,26,18 14
ellipse lamp_glow_inner 46,31,15,11 15
rect lamp_cap 40,14,12,8 0
line lamp_chain 46,18 46,24 c0
poly lamp_tip1 43,32 46,24 49,32 14
poly lamp_tip2 45,33 46,27 47,33 6
rect crate_left 22,96,54,30 6 e0
line crate_board1 22,108 76,108 c0
line crate_board2 40,96 40,126 c0
line crate_board3 58,96 58,126 c0
poly crate_top 22,96 36,86 90,86 76,96 6 e0
poly shovel_handle 250,58 254,58 268,116 264,116 6
poly rake_handle 276,64 280,64 262,118 258,118 0
line rake_head 250,56 286,52 c0
line rake_teeth 252,56 252,64 c0
line rake_teeth2 262,55 262,63 c0
line rake_teeth3 272,54 272,62 c0
line rake_teeth4 282,53 282,61 c0
rect barrel 228,106,34,26 6 e0
ellipse barrel_top 245,106,17,5 0
line barrel_hoop1 229,116 261,116 c0
line barrel_hoop2 229,127 261,127 c0
dots floor_nails 96,124 138,120 206,122 250,118 c0
line wall_crack1 58,34 74,44 70,56 c0
line wall_crack2 238,32 224,46 232,60 c0
dots wall_pegs 104,52 214,50 92,70 224,72 c14
poly cast_shadow 120,116 204,116 232,134 88,134 0
rect door_threshold 126,100,68,6 14
rect door_threshold_dark 126,106,68,3 0`,
    cycles: [
      {
        name: "lamp",
        areas: ["lamp_tip1", "lamp_tip2"],
        colors: [14, 6],
        style: "flicker",
        ms: [500, 1600]
      }
    ],
    loops: [],
    overlays: [{ object: "spade", at: [248, 58] }, { object: "old_notice", at: [198, 54] }]
  },
  cemetery: {
    version: 1,
    shot: "noon; a hillside cemetery above the town at morning; {fresh grave} {headstone} {gravedigger}; moves: nothing",
    draw: `rect sky 0,0,320,38 9
rect skyband 0,38,320,18 11
ellipse sun 264,15,10,10 14
line bird_a 84,18 89,15 94,18 c0
line bird_b 112,26 116,24 120,26 c0
poly hill_far 0,52 52,40 108,51 168,36 236,49 320,44 320,60 0,60 10
rect town_a 128,46,8,8 8
poly town_a_roof 126,46 132,41 138,46 8
rect town_b 148,48,10,7 8
poly town_b_roof 146,48 153,43 160,48 8
rect town_c 172,47,7,8 8
rect town_church 194,42,6,12 8
poly town_church_roof 192,42 197,36 202,42 8
rect grass_far 0,56,320,16 10
rect grass_mid 0,72,320,30 2
rect grass_near 0,102,320,34 2
poly road 150,56 172,56 214,136 108,136 8
line road_edge_a 150,56 108,136 c0
line road_edge_b 172,56 214,136 c0
dots road_pebbles 158,84 164,104 150,122 178,96 168,128 c7
poly sunlit_grass 20,96 140,88 216,116 30,128 14
poly sunlit_edge 20,96 60,93 70,124 30,128 12
line fence_rail 0,66 118,58 c6
rect fence_post_a 18,62,3,12 6
rect fence_post_b 52,59,3,11 6
rect fence_post_c 88,57,3,11 6
poly stone_old_a 30,74 44,74 46,94 28,94 7 e0
poly stone_old_a_shade 40,74 44,74 46,94 40,94 8
poly stone_old_b 66,84 76,84 78,99 64,99 7 e0
line stone_old_b_crack 70,88 73,94 c0
poly stone_lean 246,80 258,76 264,98 251,101 7 e0
poly stone_cross_top 252,62 256,62 256,78 252,78 7
rect stone_cross_bar 246,68,16,4 7
poly stone_small_c 282,88 292,88 294,103 280,103 7 e0
ellipse mound 118,114,27,8 6 e0
ellipse mound_top 116,111,20,5 12
dots fresh_grave_clods 104,112 118,116 132,113 124,110 c0
rect fresh_grave_plank 112,98,12,3 6
poly headstone 206,58 228,58 233,94 201,94 7 e0
poly headstone_shade 224,58 228,58 233,94 222,94 8
line headstone_arc 210,66 217,62 224,66 c8
line headstone_base 203,86 229,86 c8
ellipse gravedigger_head 158,84,5,6 12
poly gravedigger_body 149,90 167,90 170,116 146,116 8
poly gravedigger_body_lit 149,90 156,90 154,116 146,116 6
line gravedigger_arm 166,94 176,106 c0
rect gravedigger_boot_a 150,116,6,4 0
rect gravedigger_boot_b 160,116,6,4 0
line gravedigger_tool 176,100 184,116 c6
dots grass_tufts_a 40,108 74,118 240,112 268,124 200,122 92,104 c10
dots grass_tufts_b 56,96 210,104 296,110 150,78 96,84 c14
line shadow_stone_a 28,96 48,97 c0
line shadow_headstone 201,96 236,95 c0
line shadow_gravedigger 146,122 174,122 c0`,
    cycles: [],
    loops: [],
    overlays: []
  },
  village_lane: {
    version: 1,
    shot: "lowsun; a cobbled village lane at nine in the morning, cottages and market stalls, smoke from chimneys, chickens scratching in the gutter; {cottage} {stall}; moves: chickens",
    draw: `rect sky 0,0,320,46 9
rect sky_low 0,32,320,16 14
ellipse sun 272,36,11,9 14
poly far_hill 0,46 60,38 130,46 200,40 320,46 320,52 0,52 12
rect ground 0,48,320,88 6
poly lane 108,48 212,48 268,136 46,136 12
poly shade_l 0,58 104,48 46,136 0,136 1
poly shade_r 216,48 320,58 320,136 268,136 1
line cob1 128,66 196,66 c6
line cob2 118,80 206,80 c6
line cob3 106,96 218,96 c6
line cob4 92,114 232,114 c6
dots cobdots 150,73 138,88 176,88 160,105 120,124 200,124 c6
rect cottage_body 8,34,76,40 12
poly cottage_roof 2,34 46,12 90,34 6 e0
rect cottage_door 40,52,13,22 6
rect cottage_win1 16,44,11,9 1
rect cottage_win2 62,44,11,9 1
line cottage_brick 12,56 34,56 c6
line cottage_brick2 56,62 80,62 c6
rect cottage_chim 20,16,9,15 6
ellipse cottage_smoke1 24,10,5,3 7
ellipse cottage_smoke2 28,4,7,3 7
rect cottage2_body 238,40,70,34 12
poly cottage2_roof 230,40 273,18 316,40 6 e0
rect cottage2_door 268,54,11,20 6
rect cottage2_win 246,50,9,8 1
rect cottage2_chim 294,24,8,13 6
ellipse cottage2_smoke1 298,17,5,3 7
ellipse cottage2_smoke2 302,10,6,3 7
line stall_a_post1 48,80 48,102 c0
line stall_a_post2 104,80 104,102 c0
poly stall_a_awn 40,80 112,80 104,66 48,66 4
line stall_a_stripe1 60,66 56,80 c15
line stall_a_stripe2 76,66 74,80 c15
line stall_a_stripe3 92,66 94,80 c15
rect stall_a_table 44,96,64,8 6
line stall_b_post1 232,86 232,108 c0
line stall_b_post2 288,86 288,108 c0
poly stall_b_awn 224,86 296,86 288,72 232,72 15
line stall_b_stripe1 244,72 240,86 c4
line stall_b_stripe2 262,72 260,86 c4
line stall_b_stripe3 278,72 280,86 c4
rect stall_b_table 228,102,64,8 6
rect gutter 120,120,90,5 8
line grass1 30,120 34,112 c2
line grass2 34,120 32,113 c10
line grass3 300,122 304,114 c2
line grass4 306,122 305,115 c10
line grass5 210,126 214,118 c2
dots birds 120,14 138,10 156,15 c0`,
    cycles: [],
    loops: [
      {
        name: "chickens",
        at: [146, 104],
        frames: [
          [
            "............",
            "....4.......",
            "...fff......",
            "..fffff.....",
            ".fffffff....",
            "fffffffff...",
            ".fffffff....",
            "..f..f......",
            ".e....e.....",
            "............"
          ],
          [
            "............",
            "............",
            "............",
            "............",
            ".fffffff....",
            "fffffffff...",
            "ffffffffff..",
            "..f..f...4..",
            ".e....e.....",
            "............"
          ],
          [
            "............",
            "....4.......",
            "...fff......",
            "..fffff.....",
            ".fffffff....",
            "fffffffff...",
            ".fffffff....",
            "...f.f......",
            "..e...e.....",
            "............"
          ]
        ],
        style: "loop",
        ms: 480
      }
    ],
    overlays: []
  },
  chapel: {
    version: 1,
    shot: "lamplight; a cool whitewashed chapel, altar with a painted heron, candles, worn benches and {bell}; moves: candle flames flicker",
    draw: `rect wall 0,0,320,92 7
rect wall_shade_l 0,0,26,92 8
rect wall_shade_r 294,0,26,92 8
rect ceiling 0,0,320,12 6
rect beam 0,12,320,6 0
rect floor_far 0,92,320,14 8
rect floor_mid 0,106,320,14 6
rect floor_near 0,120,320,16 0
line floor_line1 0,106 320,106 c0
line floor_line2 0,120 320,120 c0
rect flag1 30,112,26,8 8
rect flag2 120,116,34,9 8
rect flag3 220,111,30,8 8
rect flag4 70,126,40,9 8
rect flag5 180,127,44,9 8
rect doorway 236,34,44,58 0
rect doorway_in 242,40,32,52 1
rect altar 118,72,84,30 15 e0
rect altar_top 112,66,96,8 7 e0
rect altar_front 118,88,84,14 8
rect cloth 148,66,24,36 12
rect cloth_mid 156,66,8,36 4
rect painting 138,20,44,34 6 e0
rect painting_in 142,24,36,26 9
poly heron_body 152,44 162,34 172,40 170,46 156,47 6
poly heron_neck 163,36 170,26 173,28 167,38 6
line heron_beak 171,27 179,25 c6
dots heron_leg 160,46 160,52 c6
rect candle_l 128,54,5,13 15
rect candle_r 188,54,5,13 15
rect candle_c 156,50,6,17 15
poly flame_l 128,51 130,46 133,51 14
poly flame_r 188,51 190,46 193,51 14
poly flame_c 156,47 159,41 162,47 14
poly flame_l_tip 129,48 131,44 132,48 12
poly flame_c_tip 157,44 159,39 161,44 12
rect bench_l 18,96,96,10 6 e0
rect bench_l_seat 22,90,88,6 14
rect bench_l_leg1 26,106,8,12 0
rect bench_l_leg2 96,106,8,12 0
rect bench_r 206,96,96,10 6 e0
rect bench_r_seat 210,90,88,6 14
rect bench_r_leg1 216,106,8,12 0
rect bench_r_leg2 286,106,8,12 0
rect bench_l2 40,124,70,8 6
rect bench_r2 210,124,70,8 6
line bell_rope 160,18 160,30 c0
poly bell 146,46 150,30 170,30 174,46 160,50 14 e0
rect bell_band 148,40,24,4 6
ellipse bell_clapper 160,50,3,3 6
dots dust1 60,60 240,52 200,30 c15
dots dust2 100,40 268,64 c7`,
    cycles: [
      {
        name: "candle_flicker",
        areas: ["flame_l", "flame_r", "flame_l_tip"],
        colors: [14, 12],
        style: "flicker",
        ms: [500, 1600]
      }
    ],
    loops: [],
    overlays: []
  },
  store: {
    version: 1,
    shot: "cafe; a 1946 general store with shelves of jars and tins, a counter, its north door and an east doorway; {sausage}; moves: nothing",
    draw: `rect wall 0,0,320,88 14
rect floor 0,88,320,48 4
rect beam 0,0,320,8 6
rect beam_post1 100,8,8,10 6
rect beam_post2 230,8,8,10 6
line plank1 0,104 320,104 c6
line plank2 0,121 320,121 c6
line seam1 60,88 52,104 c6
line seam2 150,104 146,121 c6
line seam3 240,88 236,104 c6
line seam4 110,121 108,136 c6
line seam5 268,121 266,136 c6
poly light_patch 26,96 74,96 100,134 6,134 12
rect window_frame 12,14,46,34 15
rect window 16,18,38,26 9
line mull_v 35,18 35,44 c15
line mull_h 16,31 54,31 c15
rect shelf_l1 8,58,96,5 6
rect shelf_l2 8,76,96,5 6
rect jar_a 13,45,10,13 11
rect jar_b 27,48,8,10 7
rect tin_c 39,43,11,15 15
rect box_d 54,48,12,10 6
rect jar_e 70,45,9,13 12
rect packet_f 84,49,8,9 13
rect crate1 8,106,36,24 6
line crate_x1 8,106 44,130 c8
line crate_x2 44,106 8,130 c8
rect door_frame 142,22,46,68 8
rect door 146,26,38,64 6
rect panel_top 152,34,26,20 8
rect panel_bot 152,60,26,24 8
dots door_knob 178,60 c14
line crack 132,40 128,52 133,63 c6
rect shelf_r1 210,27,74,5 6
rect shelf_r2 210,46,74,5 6
rect shelf_r3 210,65,74,5 6
rect box_r1a 214,15,10,12 15
rect tin_r1b 228,17,8,10 12
rect box_r1c 240,14,12,13 7
rect jar_r1d 258,16,9,11 11
rect tin_r1e 271,17,8,10 6
rect pkt_r2a 214,36,7,10 14
rect pkt_r2b 224,35,7,11 5
rect pkt_r2c 234,36,7,10 9
rect pkt_r2d 246,35,8,11 12
rect pkt_r2e 258,36,7,10 10
rect pkt_r2f 270,36,7,10 13
rect bottle_r3a 215,54,6,11 10
rect bottle_r3b 226,53,6,12 2
rect bottle_r3c 237,55,6,10 10
rect tin_r3d 249,54,9,11 7
rect tin_r3e 261,53,10,12 15
rect tin_r3f 274,55,6,10 12
rect doorway_frame 290,24,30,66 8
rect doorway 295,29,20,61 0
rect counter_side 246,90,15,40 8
rect counter_top 28,89,222,8 7
rect counter_front 32,97,216,31 6
line counter_seam1 32,105 248,105 c8
line counter_seam2 32,120 248,120 c8
line panel_l1 88,99 88,126 c8
line panel_l2 146,99 146,126 c8
line panel_l3 204,99 204,126 c8
rect ledger 64,83,24,6 15
line ledger_line 68,86 84,86 c7
rect scale_base 118,84,16,5 8
line scale_stem 126,84 126,76 c8
rect scale_pan 119,74,14,3 7
rect cjar 158,79,11,10 11
ellipse cjar_lid 163,79,6,2 7
rect ctin 196,82,10,7 12
line herb_bundle 108,12 108,22 c2
poly herb_leaf 104,22 112,22 108,30 10
line rope 286,8 286,18 c6
ellipse rope_coil 286,21,4,4 6
dots nails 20,40 60,30 120,38 250,36 268,22 c6`,
    cycles: [],
    loops: [],
    overlays: [{ object: "sausage", at: [176, 73] }]
  },
  border_road: {
    version: 1,
    shot: "lowsun; a straight dusty road running east to a downed barrier before a wired bridge, an office with {office door} on the left and a gatehouse on the right; moves: a bird",
    draw: `rect sky 0,0,320,58 9
rect horizon_band 0,44,320,16 14
ellipse sun 252,42,13,13 14
poly far_ridge 0,62 52,52 96,60 148,50 205,60 270,52 320,62 320,76 0,76 6
rect ground_far 0,70,320,12 14
rect ground_mid 0,82,320,18 6
rect ground_near 0,100,320,36 6
poly road 20,136 140,136 230,88 198,84 14 e0
line rut_left 48,128 206,91 c6
line rut_right 104,128 218,91 c6
rect road_light_1 70,112,34,5 14
rect road_light_2 150,100,22,4 14
poly inn_wall 0,74 30,74 30,100 0,100 6
poly inn_roof 0,74 15,58 32,74 14 e0
rect inn_dark 6,84,10,12 0
rect office_wall 36,54,88,62 14
poly office_side 124,60 142,70 142,116 124,116 6
poly office_roof 26,54 82,30 136,54 6 e0
line office_roof_lit 34,52 82,31 128,52 c14
rect office_shadow 40,110,84,5 0
rect window 54,74,18,15 1
rect window_shutter_l 48,74,6,15 6
rect window_shutter_r 72,74,6,15 6
line window_cross_h 54,81 72,81 c6
line window_cross_v 63,74 63,89 c6
rect office_door 96,76,22,40 6 e0
line office_door_plank 103,78 103,114 c0
line office_door_plank_2 110,78 110,114 c0
line office_door_plank_3 117,78 117,114 c0
rect office_door_knob 113,95,3,3 14
rect office_door_open_dark 96,76,22,40 0
poly office_door_open_leaf 118,78 135,88 135,126 118,116 6 e0
line office_door_open_edge 118,78 118,116 c14
rect steps 92,116,32,6 6
line steps_lit 92,116 124,116 c14
rect gate_hut_face 232,66,46,36 14
poly gate_hut_side 278,72 292,78 292,102 278,102 6
poly gate_roof 228,66 255,48 284,66 6 e0
line gate_roof_lit 234,64 255,50 278,64 c14
rect gate_opening 244,80,14,22 0
rect gate_hut_shadow 232,100,46,4 0
line wire_pole_1 164,56 164,80 c0
line wire_pole_2 210,54 210,78 c0
line wire_pole_3 300,55 300,79 c0
line wire_top 164,58 210,56 300,57 c0
line wire_low 164,66 210,64 300,65 c0
line wire_lower 164,74 210,72 300,73 c0
poly bridge_deck 236,50 320,50 320,56 236,56 6
line bridge_rail 240,48 320,48 c0
line bridge_pier 276,56 276,66 c0
rect barrier_arm 214,90,82,7 14 e0
line barrier_stripe_1 226,90 232,97 c6
line barrier_stripe_2 246,90 252,97 c6
line barrier_stripe_3 266,90 272,97 c6
line barrier_stripe_4 286,90 292,97 c6
rect barrier_post 206,82,12,28 6
rect barrier_post_top 204,78,16,6 14 e0
rect barrier_shadow 214,99,78,4 0
line tuft_1 30,124 34,116 38,124 c0
line tuft_2 150,124 154,117 158,124 c1
line tuft_3 260,120 264,112 268,120 c0
line tuft_4 116,130 120,123 124,130 c1
rect sun_patch 168,122,58,6 14
ellipse shade_pool 48,132,46,5 1`,
    cycles: [],
    loops: [
      {
        name: "bird",
        at: [150, 18],
        frames: [
          ["....0....0....", "...000..000...", "..000000000...", "....000000....", "......00......"],
          ["..............", "...00....00...", "..000000000...", ".0000..0000...", ".............."],
          ["..............", "....0....0....", "..000000000...", "...0000000....", "..0..000..0..."],
          ["...00....00...", "..000000000...", ".0000..0000...", "..............", ".............."]
        ],
        style: "loop",
        ms: 260
      }
    ],
    overlays: []
  },
  gatehouse: {
    version: 1,
    shot: "lowsun; a small border gatehouse beside the road with a striped barrier arm across it, border road west and guard post east, a lamp burning over a logbook by the door; {arm} {logbook}; moves: the lamp flame",
    draw: `rect sky 0,0,320,32 9
rect sky_low 0,32,320,14 14
ellipse sun 296,40,12,8 14
poly hills_far 0,42 48,34 96,42 150,36 210,43 268,35 320,42 320,46 0,46 8
rect ground 0,46,320,90 6
rect ground_lit 0,46,320,9 14
poly field_patch 20,64 92,58 130,74 40,80 14
poly field_patch2 250,70 312,62 318,84 260,88 14
dots tufts 30,60 70,52 120,58 262,56 305,60 c10
line rut_w 0,110 148,102 c0
line rut_e 172,102 320,108 c0
rect road 0,102,320,24 8
rect road_mid 0,110,320,8 1
rect gatehouse_wall 150,40,92,52 14
rect gatehouse_side 242,46,20,46 6
poly roof 144,40 196,15 248,40 4
poly roof_shade 196,15 248,40 236,40 196,19 0
line roof_edge 144,40 248,40 c0
rect door 180,58,20,34 6 e0
line door_plank 190,60 190,90 c0
rect win 214,54,16,12 14 e0
line win_cross 222,54 222,66 c0
line win_cross2 214,60 230,60 c0
rect ledge 156,68,16,4 8
rect logbook 159,61,10,7 4 e0
line logbook_pages 164,61 164,68 c15
line lamp_bracket 190,46 190,52 c0
ellipse lamp_glow 190,54,9,6 mix:14,6@0.5
ellipse lamp_body 190,53,4,3 6 e0
rect lamp_tip_a 189,50,2,3 12
rect lamp_tip_b 191,50,2,3 6
rect post 94,80,9,36 6 e0
rect post_cap 92,78,13,4 14
poly arm 100,86 176,74 178,83 102,95 15 e0
poly arm_s1 112,84 126,82 128,91 114,93 4
poly arm_s2 140,80 154,78 156,87 142,89 4
poly arm_end 168,75 178,74 178,83 170,84 4
line arm_edge 100,86 176,74 c0
poly shadow_gate 150,92 262,92 286,104 128,104 0
dots stones 36,122 84,116 250,120 300,114 c7
dots stones2 130,128 210,132 60,130 c0
poly grass_l 8,98 14,84 20,98 10
poly grass_l2 40,100 46,88 52,100 2
poly grass_r 288,96 294,82 300,96 2
poly grass_r2 262,100 268,88 274,100 10
poly grass_m 122,96 127,84 132,96 10
line smoke 205,12 209,8 207,4 c7
rect post_east 300,64,12,30 6 e0
poly roof_east 296,64 306,54 316,64 4
dots birds 90,24 104,18 118,26 c0`,
    cycles: [
      {
        name: "lampflame",
        areas: ["lamp_tip_a", "lamp_tip_b"],
        colors: [12, 6],
        style: "flicker",
        ms: [500, 1600]
      }
    ],
    loops: [],
    overlays: []
  },
  guard_post: {
    version: 1,
    shot: "lamplight; a warm border-post interior with a stove, a kettle, a cot and the guard watching; {guard}; {stove}; {kettle}; {cot}; {window}; moves: nothing",
    draw: `rect wall 0,0,320,98 6
line plank_a 0,22 320,22 c0
line plank_b 0,46 320,46 c0
line plank_c 0,72 320,72 c0
rect beam 0,0,320,6 0
rect floor 0,98,320,38 6
line floor_a 0,112 320,112 c0
line floor_b 0,124 320,124 c0
poly light_patch 40,104 104,100 138,136 26,136 14
rect wdoor_frame 92,32,40,70 0
rect wdoor 96,36,32,62 0
rect edoor_frame 268,30,42,72 0
rect edoor 272,34,34,64 0
rect win_frame 212,16,40,36 0
rect win 216,20,32,28 1
line win_bar_v 232,20 232,48 c0
line win_bar_h 216,34 248,34 c0
dots win_moon 224,26 242,28 c15
rect pipe 40,6,14,46 0
rect stovetop 14,48,68,8 0
rect stove_body 18,56,60,44 0
rect stove_leg_l 22,100,8,8 0
rect stove_leg_r 64,100,8,8 0
rect stove_door 32,72,30,20 4
rect stove_glow 38,78,18,9 14
rect flame_a 43,78,3,5 12
rect flame_b 53,79,3,4 12
line kettle_handle 40,38 56,38 c0
ellipse kettle_body 48,42,10,6 14
poly kettle_spout 56,40 63,36 58,44 14
dots kettle_lid 48,37 c14
poly rug 128,122 208,122 222,132 116,132 4
rect shelf 138,26,32,4 0
rect shelf_mug 146,18,7,8 4
rect shelf_tin 160,17,9,9 14
ellipse guard_head 168,54,5,6 12
poly guard_cap 160,50 176,50 172,44 164,44 0
poly guard_body 158,62 178,62 183,98 153,98 0
poly guard_arm_l 156,64 149,90 156,92 162,68 0
poly guard_arm_r 180,64 187,90 180,92 174,68 0
rect guard_leg_l 158,98,8,22 0
rect guard_leg_r 172,98,8,22 0
dots guard_buckle 168,82 c14
dots guard_eyes 166,53 170,53 c0
rect cot_frame 218,106,94,8 0
rect cot_blanket 220,96,66,12 4
rect cot_pillow 272,92,26,10 14
rect cot_leg_l 222,114,6,8 0
rect cot_leg_r 300,114,6,8 0
line cot_stripe 226,102 280,102 c12
dots wall_nail 120,30 200,24 60,30 c0`,
    cycles: [
      {
        name: "stove_flame",
        areas: ["flame_a", "flame_b"],
        colors: [12, 14],
        style: "flicker",
        ms: [500, 1500]
      }
    ],
    loops: [],
    overlays: []
  },
  bridge: {
    version: 1,
    shot: "lowsun; a narrow stone border bridge over green water at nine in the morning, guard hut west, striped barrier east, wire glinting on the banks; {bridge door}; moves: wire glints",
    draw: `rect sky 0,0,320,36 9
rect skylow 0,36,320,22 14
ellipse sun 268,30,11,11 14
poly hills_far 0,52 54,36 108,50 166,38 224,52 276,42 320,50 320,60 0,60 1
rect farbank 0,56,320,10 6
rect water 0,66,320,66 2
rect water_far 0,66,320,7 10
rect water_mid 0,86,320,12 10
rect water_near 0,110,320,22 2
line ripple_a 30,76 84,76 c11
line ripple_b 130,82 196,82 c3
line ripple_c 236,74 292,74 c11
line ripple_d 18,98 96,98 c3
line ripple_e 150,104 238,104 c11
line ripple_f 60,116 150,116 c3
line ripple_g 220,122 300,122 c11
rect bridge_shadow 22,92,276,6 0
rect deck_top 18,64,284,6 14
rect deck_face 18,70,284,18 6
poly arch_west 52,92 52,82 62,75 116,75 126,82 126,92 1
poly arch_mid 142,92 142,82 152,75 206,75 216,82 216,92 1
poly arch_east 234,92 234,84 242,78 268,78 276,84 276,92 1
line deck_joint1 40,79 300,79 c0
line deck_joint2 70,70 70,88 c0
line deck_joint3 130,70 130,88 c0
line deck_joint4 190,70 190,88 c0
line deck_joint5 244,70 244,88 c0
rect parapet 18,55,284,9 6
rect parapet_top 18,53,284,3 14
line parapet_seam1 60,56 60,63 c0
line parapet_seam2 120,56 120,63 c0
line parapet_seam3 180,56 180,63 c0
line parapet_seam4 240,56 240,63 c0
rect hut_body 2,36,36,20 6
poly hut_roof 0,37 20,25 40,37 4
rect hut_chimney 29,28,5,9 6
rect hut_door 15,45,8,11 1
rect hut_win 6,44,6,6 14
line hut_roofedge 2,36 38,36 c0
rect far_post1 58,49,3,8 6
rect far_post2 138,49,3,8 6
rect far_post3 218,49,3,8 6
line far_wire 30,52 300,50 c0
rect bridge_door_post 258,44,6,22 6
rect bridge_door_posttop 258,42,6,3 14
rect bridge_door_arm1 264,49,12,6 4
rect bridge_door_arm2 276,49,12,6 15
rect bridge_door_arm3 288,49,12,6 4
rect bridge_door_arm4 300,49,12,6 15
rect bridge_door_open_post 258,44,6,22 6
rect bridge_door_open_posttop 258,42,6,3 14
poly bridge_door_open_arm 261,47 268,18 274,20 268,49 4
poly bridge_door_open_armtip 268,18 274,20 276,25 270,23 15
rect nearbank 0,124,320,12 6
line tuft_a 24,128 26,123 c2
line tuft_b 27,128 30,124 c2
line tuft_c 108,131 110,126 c2
line tuft_d 190,128 193,123 c2
line tuft_e 278,131 280,125 c2
rect wire_post1 34,102,4,26 6
rect wire_post2 118,104,4,24 6
rect wire_post3 206,103,4,25 6
rect wire_post4 288,101,4,27 6
line wire_seg1 0,110 36,108 c0
line wire_seg2 36,108 120,113 c0
line wire_seg3 120,113 208,111 c0
line wire_seg4 208,111 290,109 c0
line wire_seg5 290,109 320,111 c0
line glint1 66,109 74,110 c15
line glint2 152,112 161,112 c15
line glint3 244,110 253,110 c15`,
    cycles: [
      {
        name: "wireglints",
        areas: ["glint1", "glint2", "glint3"],
        colors: [15, 14, 9],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: [],
    overlays: []
  },
  far_village: {
    version: 1,
    shot: "lowsun; a border-village street at nine in the morning, lamps waking one by one; {lamp}; moves: lamps light in turn, river ripples",
    draw: `rect sky 0,0,320,30 9
rect sky_low 0,30,320,22 14
ellipse sun 252,24,13,13 14
ellipse sun_core 252,24,8,8 15
poly hills_far 0,52 60,36 130,47 210,33 320,48 320,54 0,54 6
poly hills_lit 96,44 130,47 150,50 110,51 6
rect ground 0,52,320,22 14
rect ground_mid 0,74,320,26 6
rect ground_near 0,100,320,36 1
poly river 0,60 34,62 30,136 0,136 9
line ripple_1 6,78 22,77 c11
line ripple_2 4,96 24,95 c11
line ripple_3 8,116 26,115 c11
poly bridge 0,64 30,66 30,74 0,72 6 e0
rect bridge_post 4,58,5,12 6
rect bridge_post2 20,60,5,12 6
poly shadow_bridge 0,72 30,74 30,78 0,76 0
poly house_a 74,80 120,80 120,114 74,114 14 e0
poly house_a_side 108,80 120,80 120,114 108,114 6
poly roof_a 66,80 97,58 128,80 6 e0
rect chimney_a 84,60,8,14 6
ellipse smoke_a 88,52,4,3 7
ellipse smoke_b 91,44,5,4 7
ellipse smoke_c 95,35,6,4 7
rect door_a 90,96,11,18 6 e0
rect win_a 77,88,8,7 1
rect win_a2 103,88,6,7 1
poly house_b 146,70 202,70 202,112 146,112 14 e0
poly house_b_side 190,70 202,70 202,112 190,112 6
poly roof_b 138,70 174,46 210,70 6 e0
rect chimney_b 186,50,8,16 6
ellipse smoke_d 190,42,4,3 7
ellipse smoke_e 194,33,5,4 7
rect door_b 168,90,13,22 6 e0
rect win_b 152,80,9,8 1
rect win_b2 186,80,8,8 1
poly house_c 232,84 272,84 272,114 232,114 14 e0
poly roof_c 226,84 252,66 278,84 6 e0
rect door_c 246,98,10,16 6
rect win_c 236,91,7,6 1
poly tower 20,84 38,84 38,116 20,116 6 e0
poly tower_roof 16,84 29,70 42,84 6 e0
rect tower_slot 26,92,6,8 0
line crossv 29,74 29,80 c6
poly tree_a 118,96 126,76 134,96 2 e0
rect trunk_a 123,96,5,10 6
poly tree_b 282,98 290,78 298,98 2 e0
rect trunk_b 287,98,5,10 6
poly hill_graves 210,66 268,66 262,72 216,72 8
line grave_1 224,62 224,67 c0
line grave_2 240,60 240,67 c0
line grave_3 254,63 254,67 c0
rect lamp_post_1 58,92,3,26 6
rect lamp_head_1 54,86,11,7 6 e0
rect lamp_light_1 56,88,7,4 14
rect lamp_post_2 130,86,3,32 6
rect lamp_head_2 126,80,11,7 6 e0
rect lamp_light_2 128,82,7,4 14
rect lamp_post_3 212,86,3,32 6
rect lamp_head_3 208,80,11,7 6 e0
rect lamp_light_3 210,82,7,4 14
rect lamp_post_4 276,92,3,26 6
rect lamp_head_4 272,86,11,7 6 e0
rect lamp_light_4 274,88,7,4 14
poly shadow_a 74,114 120,114 128,120 70,120 0
poly shadow_b 146,112 202,112 212,119 142,119 0
poly shadow_c 232,114 272,114 278,119 228,119 0
poly road 120,136 200,136 178,116 140,116 6
poly road_lit 150,136 168,136 162,116 156,116 14
line dog_1 108,124 114,124 118,122 c0
dots dog_2 110,127 115,127 c0
line bird_1 120,26 126,23 132,26 c0
line bird_2 150,18 155,15 160,18 c0`,
    cycles: [
      {
        name: "lamps_wake",
        areas: ["lamp_light_1", "lamp_light_2", "lamp_light_3", "lamp_light_4"],
        colors: [14, 6],
        style: "rotate",
        sweep: true,
        rest: 1,
        ms: 550
      },
      {
        name: "river_runs",
        areas: ["ripple_1", "ripple_2", "ripple_3"],
        colors: [11, 3, 9],
        style: "rotate",
        ms: 600
      }
    ],
    loops: [],
    overlays: []
  },
  inn: {
    version: 1,
    shot: "lamplight; a warm inn interior with the carved heron over the bar; {heron} {fire} {bar} {stairs}; moves: the hearth fire flickers",
    draw: `rect wall 0,0,320,102 6
rect ceiling 0,0,320,14 6
line beam1 0,14 320,14 c0
rect beam_a 40,14,10,10 0
rect beam_b 130,14,10,10 0
rect beam_c 220,14,10,10 0
line plank1 0,34 320,34 c0
line plank2 0,58 320,58 c0
line plank3 0,82 320,82 c0
dots plank_marks 30,46 90,46 150,46 210,46 270,46 60,70 120,70 180,70 240,70 300,70 c0
rect floor 0,102,320,34 6
line floor_a 0,112 320,112 c0
line floor_b 0,124 320,124 c0
poly floor_light 100,102 210,102 240,136 70,136 14
poly floor_light2 110,110 200,110 215,124 95,124 6
rect window 104,26,30,28 1 e0
line win_bar_v 119,26 119,54 c0
line win_bar_h 104,40 134,40 c0
rect win_sill 100,54,38,5 0
rect shelf 158,44,130,5 0
rect bottle_a 166,32,6,12 14
rect bottle_b 178,30,5,14 4
rect bottle_c 190,33,7,11 1
rect bottle_d 204,29,5,15 14
rect bottle_e 216,33,6,11 4
rect bottle_f 230,31,6,13 1
rect bottle_g 244,33,5,11 14
rect bottle_h 256,30,6,14 4
rect bottle_i 270,33,6,11 14
ellipse hearth_glow 46,96,40,10 14
rect hearth 18,58,58,44 0 e0
poly hearth_arch 14,58 74,58 66,44 22,44 6 e0
rect stone_a 18,96,58,6 6
line stone_l1 32,58 32,102 c6
line stone_l2 60,58 60,102 c6
rect log1 30,88,34,6 6 e0
rect log2 36,80,26,6 6 e0
poly flame_mid 42,84 52,84 47,62 12
poly flame_a 44,74 48,74 46,64 12
poly flame_b 49,72 53,72 51,66 0
ellipse lamp 160,20,4,4 14
line lamp_cord 160,14 160,17 c0
poly lamp_shade 148,26 172,26 166,19 154,19 0
ellipse lamp_glow 160,26,12,5 14
rect counter_top 150,86,150,7 14 e0
rect counter_front 150,93,150,32 6 e0
rect panel_a 160,100,30,18 0
rect panel_b 200,100,30,18 0
rect panel_c 240,100,30,18 0
rect panel_a_in 164,104,22,10 6
rect panel_b_in 204,104,22,10 6
rect panel_c_in 244,104,22,10 6
line heron_cord 226,14 226,28 c0
poly heron_body 214,44 224,34 238,36 244,46 236,54 220,54 12 e0
poly heron_neck 236,38 246,26 252,28 244,42 12 e0
poly heron_head 246,22 258,24 250,31 12 e0
poly heron_beak 256,23 268,26 256,27 14
line heron_leg1 226,54 224,64 c0
line heron_leg2 234,54 236,64 c0
poly heron_wing 222,42 236,42 232,50 224,50 4
rect table_top 66,96,44,6 6 e0
rect table_leg 84,102,8,22 0
ellipse bowl 80,92,8,4 14
poly patron_body 52,116 54,92 66,88 74,100 76,116 0
ellipse patron_head 62,80,6,7 0
poly patron2_body 286,116 288,90 300,88 308,100 310,116 0
ellipse patron2_head 297,78,6,7 0
poly patron2_arm 292,96 280,104 278,100 290,90 0
poly stairs 288,102 302,88 302,102 0
poly step1 288,96 296,96 296,102 288,102 6
poly step2 296,88 304,88 304,96 296,96 6
poly step3 250,102 268,102 262,76 254,76 0
rect stair_dark 252,78,12,24 0
line step_l1 254,96 266,96 c6
line step_l2 252,86 268,86 c6`,
    cycles: [
      {
        name: "hearth",
        areas: ["flame_a", "flame_b"],
        colors: [12, 0],
        style: "flicker",
        ms: [500, 1600]
      }
    ],
    loops: [],
    overlays: []
  },
  inn_room: {
    version: 1,
    shot: "lamplight; a small attic inn room with a narrow bed, one chair and a dresser under a sloped ceiling, a lamp lit, a map left rolled on the dresser; {bed} {chair} {dresser} {lamp} {window}; moves: lamp flame flickers",
    draw: `rect wall 0,24,320,74 6
poly ceiling_left 0,24 160,4 160,16 0,36 8
poly ceiling_right 160,4 320,24 320,36 160,16 8
line beam 60,29 160,11 c10
line beam2 260,29 160,11 c10
rect wall_lit 96,30,128,60 mix:6,6@0.5
rect floor 0,98,320,38 8
line floorboard_1 0,110 320,110 c6
line floorboard_2 0,122 320,122 c6
line floorboard_3 0,131 320,131 c6
dots floor_marks 30,116 90,127 200,115 300,128 130,120 250,134 c6
rect window 218,36,52,40 1
rect window_frame 214,32,60,6 6
rect window_frame2 214,76,60,6 6
rect window_frame3 214,32,6,50 6
rect window_frame4 270,32,6,50 6
line window_bar_v 242,36 242,76 c6
line window_bar_h 218,56 270,56 c6
rect moon_glow 224,42,12,10 9
dots rain_roof 40,14 90,9 140,7 210,10 290,16 c7
rect bed_frame 18,78,108,26 6
rect bed_mattress 16,70,112,12 7
rect pillow 22,62,30,12 15
rect blanket 52,64,74,20 4
rect blanket_fold 52,64,74,5 12
dots blanket_stitch 66,74 84,74 104,74 c12
rect bed_leg1 18,100,8,10 8
rect bed_leg2 112,100,8,10 8
rect dresser 226,64,74,44 6
rect dresser_top 222,60,82,6 8
line dresser_drawer 232,78 296,78 c0
line dresser_drawer2 232,92 296,92 c0
dots drawer_knob 262,73 262,87 260,73 264,73 260,87 264,87 c14
rect lamp_base 252,50,20,10 14
rect lamp_stem 259,38,6,12 6
poly lampshade 250,38 272,38 276,24 246,24 14 e6
rect lamp_light 236,18,52,60 mix:14,6@0.5
ellipse floor_pool 262,124,44,7 14
rect chair_back 148,72,8,30 6
rect chair_seat 142,98,26,6 6
rect chair_leg1 144,104,5,16 6
rect chair_leg2 163,104,5,16 6
rect chair_back2 138,68,28,6 6
line chair_rung 146,112 166,112 c0
dots plaster_crack 120,40 124,46 121,52 c8
dots plaster_crack2 58,44 54,50 c8
rect rug 120,116,84,12 4
rect rug_inner 128,119,68,6 12
rect trunk 20,96,34,14 8
line trunk_band 36,96 36,110 c6
ellipse glow_1 259,28,26,10 14
ellipse glow_2 259,28,14,5 15
poly flame 259,20 262,26 259,29 256,26 12 e4
poly flame_tip 259,15 261,21 259,23 257,21 14
line eaves_shadow 0,36 160,16 c0
line eaves_shadow2 320,36 160,16 c0`,
    cycles: [
      {
        name: "lampflicker",
        areas: ["flame", "flame_tip"],
        colors: [12, 14],
        style: "flicker",
        ms: [400, 1500]
      }
    ],
    loops: [],
    overlays: [{ object: "old_map", at: [240, 46] }]
  },
  records_room: {
    version: 1,
    shot: "institution; a dusty 1946 records office above a border road, shelves of files, a paper-buried desk with one open drawer; {manifest}; moves: nothing",
    draw: `rect wall 0,0,320,88 8
rect wall_band 0,0,320,10 0
rect floor 0,88,320,48 6
line floor_boards 0,104 320,104 c0
line floor_boards2 0,120 320,120 c0
rect shelf_left 8,18,96,66 6 e0
rect shelf_left_top 6,14,100,6 0
rect shelf_left_mid 8,44,96,4 0
rect shelf_left_mid2 8,68,96,4 0
rect file_a 14,26,8,16 7 e0
rect file_b 24,24,6,18 8 e0
rect file_c 32,28,10,14 9 e0
rect file_d 44,25,7,17 7 e0
rect file_e 53,27,9,15 8 e0
rect file_f 64,24,6,18 7 e0
rect file_g 72,28,11,14 9 e0
rect file_h 85,25,8,17 8 e0
rect file_i 16,52,9,14 9 e0
rect file_j 27,50,7,16 7 e0
rect file_k 36,53,10,13 8 e0
rect file_l 48,51,6,15 7 e0
rect file_m 56,53,9,13 9 e0
rect file_n 67,50,8,16 8 e0
rect file_o 77,53,10,13 7 e0
rect file_p 89,51,7,15 9 e0
rect file_q 20,76,10,10 8 e0
rect file_r 34,75,8,11 7 e0
rect file_s 46,76,9,10 9 e0
rect file_t 60,75,8,11 8 e0
rect file_u 74,76,10,10 7 e0
rect shelf_right 224,20,84,60 6 e0
rect shelf_right_top 222,16,88,5 0
rect shelf_right_mid 224,48,84,4 0
rect file_v 232,30,8,16 7 e0
rect file_w 242,28,6,18 9 e0
rect file_x 250,32,9,14 8 e0
rect file_y 261,29,7,17 7 e0
rect file_z 270,31,10,15 8 e0
rect file_a2 282,28,6,18 7 e0
rect file_b2 290,32,8,14 9 e0
rect file_c2 236,58,9,12 8 e0
rect file_d2 248,57,7,13 7 e0
rect file_e2 258,58,9,12 9 e0
rect file_f2 270,57,8,13 8 e0
rect file_g2 281,58,9,12 7 e0
rect file_h2 292,57,6,13 9 e0
rect window 128,12,64,44 1 e0
rect window_pane_l 132,16,27,36 9
rect window_pane_r 163,16,25,36 9
line window_bar_v 161,12 161,56 c0
line window_bar_h 128,34 192,34 c0
rect window_sill 124,54,72,5 7 e0
rect desk 96,84,140,14 6 e0
rect desk_front 100,96,132,32 6 e0
rect desk_front_side 204,96,28,32 0
rect drawer_ajar 128,102,44,10 0 e0
rect drawer_ajar_face 124,112,52,7 6 e0
rect drawer_closed 188,100,32,10 6 e0
line drawer_closed_line 190,105 218,105 c0
rect paper_a 104,78,22,7 15 e0
rect paper_b 130,74,18,9 7 e0
rect paper_c 152,77,26,8 15 e0
rect paper_d 182,75,20,10 7 e0
rect paper_e 208,79,18,6 15 e0
rect paper_f1 112,86,30,5 15 e0
rect paper_f2 148,85,34,5 15 e0
rect paper_f3 186,86,26,5 7 e0
rect inkwell 236,74,8,9 0
rect lamp_base 246,80,20,5 0
rect lamp_stem 254,58,4,22 0
rect lamp_shade 242,48,28,12 14 e0
ellipse lamp_glow 256,44,20,10 mix:14,8@0.5
poly chair 60,108 84,108 80,96 64,96 5 e0
rect chair_leg_l 62,108,5,18 5
rect chair_leg_r 76,108,5,18 5
rect stair_gap 258,96,54,40 0
line stair_1 262,128 312,128 c8
line stair_2 262,118 312,118 c8
line stair_3 262,108 312,108 c8
rect dust_a 140,60,2,2 7
rect dust_b 176,44,2,2 7
rect dust_c 108,66,2,2 7
rect pot_plant 36,84,18,10 4 e0
poly plant_leaves 45,84 34,64 42,72 44,58 50,70 56,62 52,84 2 e0
dots cracks 96,20 220,64 140,70 c0`,
    cycles: [],
    loops: [],
    overlays: [{ object: "manifest", at: [132, 104] }]
  },
  docks: {
    version: 1,
    shot: "sea; a small dock with stacked crates under nets and a rowboat, the inn to the east; {crates} {gulls}; moves: {gulls}",
    draw: `rect sky 0,0,320,34 9
rect skyband 0,28,320,18 11
ellipse sun 42,13,10,10 15
rect farshore 0,44,320,3 8
rect sea_far 0,46,320,11 11
rect sea_mid 0,57,320,16 3
rect sea_near 0,73,320,17 1
line rip1 18,52 52,52 c11
line rip2 96,55 128,55 c11
line rip3 208,53 246,53 c11
line rip4 40,63 84,63 c1
line rip5 150,66 196,66 c1
line rip6 238,68 286,68 c1
line rip7 24,79 74,79 c11
line rip8 190,80 244,80 c11
poly boat 138,64 192,64 179,75 151,75 6 e0
line boat_rim 138,64 192,64 c0
line boat_oar 160,63 178,56 c6
poly inn_roof 264,46 296,22 328,46 4 e0
rect inn_wall 268,46,52,46 12
rect inn_door 288,62,14,30 6 e0
rect inn_win 276,54,9,8 14
rect inn_win2 304,54,9,8 14
poly dock 28,136 292,136 262,86 58,86 6 e0
line dock_edge 58,86 262,86 c0
line plank_a 46,100 274,100 c0
line plank_b 40,114 280,114 c0
line plank_c 34,125 286,125 c0
line plank_mid1 120,86 112,136 c0
line plank_mid2 196,86 204,136 c0
rect post_l 66,74,9,30 6 e0
rect post_l_cap 63,69,15,6 0
rect post_r 238,74,9,30 6 e0
rect post_r_cap 235,69,15,6 0
poly crate_shadow 62,118 150,118 158,126 54,126 0
rect crate_a 66,94,38,26 6 e0
line crate_a_h 66,107 104,107 c0
line crate_a_v 85,94 85,120 c0
rect crate_b 74,72,28,22 6 e0
line crate_b_h 74,83 102,83 c0
rect crate_c 116,100,34,20 6 e0
line crate_c_h 116,110 150,110 c0
line crate_c_v 133,100 133,120 c0
line net1 60,70 112,122 c0
line net2 78,68 128,120 c0
line net3 96,70 148,118 c0
line net4 66,96 152,96 c0
line net5 62,110 146,110 c0
rect barrel 176,100,20,22 6 e0
line barrel_top 176,106 196,106 c0
line barrel_bot 176,116 196,116 c0
dots spray 132,60 196,58 164,52 c15
line rope1 75,74 92,96 c0
line rope2 240,80 252,98 c0`,
    cycles: [
      {
        name: "ripples",
        areas: ["rip1", "rip2", "rip3", "rip4", "rip5", "rip6", "rip7", "rip8"],
        colors: [3, 1, 11],
        style: "rotate",
        ms: 600
      }
    ],
    loops: [
      {
        name: "gull",
        at: [148, 10],
        frames: [
          ["1.........1", "11...1...11", ".11.111.11.", "..1111111..", "....111...."],
          ["...........", "1.........1", "111..1..111", ".111111111.", "..1.111.1.."],
          ["...........", "...........", "...........", "1..11111..1", ".11.1.1.11."]
        ],
        style: "pingpong",
        ms: 280
      }
    ],
    overlays: []
  },
  post_office: {
    version: 1,
    shot: "lamplight; a small 1946 post office interior: cubby wall of little doors, a kind clerk behind a wooden counter with a dark brass slot, a hanging lamp, the bright east doorway; no things to take; moves: the lamp glow",
    draw: `rect wall 0,0,320,90 6
rect ceiling_shade 0,0,320,12 0
poly wall_lit 150,14 236,14 250,84 136,84 14
poly wall_lit_dim 158,22 228,22 240,84 146,84 6
rect cubby_frame 16,24,118,46 0
rect cubby_door_a 22,30,24,14 6
rect cubby_door_b 52,30,24,14 6
rect cubby_door_c 82,30,24,14 6
rect cubby_door_d 22,50,24,14 6
rect cubby_door_e 52,50,24,14 6
rect cubby_door_f 82,50,24,14 6
line cubby_seam_a 34,30 34,44 c0
line cubby_seam_b 64,30 64,44 c0
line cubby_seam_c 94,30 94,44 c0
line cubby_seam_d 34,50 34,64 c0
line cubby_seam_e 64,50 64,64 c0
line cubby_seam_f 94,50 94,64 c0
dots cubby_knobs 41,37 71,37 101,37 41,57 71,57 101,57 c14
line cubby_label_a 26,33 40,33 c0
line cubby_label_b 56,33 70,33 c0
line cubby_label_c 86,33 100,33 c0
rect window_frame 150,28,34,26 14
rect window_pane 154,32,26,18 1
line window_cross_v 167,32 167,50 c14
line window_cross_h 154,41 180,41 c14
rect doorway 262,26,46,64 14
rect doorway_light 268,32,34,56 15
poly door_swung 238,34 262,26 262,90 238,86 6 e0
line door_edge 246,40 246,80 c0
rect floor 0,90,320,46 6
rect floor_far 0,90,320,8 mix:6,0@0.5
line floor_plank_1 0,106 320,102 c0
line floor_plank_2 0,120 320,118 c0
line floor_grain_a 24,112 60,111 c0
line floor_grain_b 150,113 205,112 c0
line floor_grain_c 250,127 300,126 c0
ellipse clerk_head 208,46,6,7 0
poly clerk_body 196,54 220,54 224,88 192,88 0
poly clerk_shirt 200,56 216,56 218,84 198,84 15
poly clerk_vest 204,56 212,56 213,74 203,74 6
line clerk_arm_l 198,60 190,74 c0
line clerk_arm_r 218,60 226,74 c0
rect counter_top 0,84,320,9 14
rect counter_front 0,93,320,31 6
rect counter_side 288,93,32,31 0
line counter_plank_1 40,93 40,124 c0
line counter_plank_2 92,93 92,124 c0
line counter_plank_3 236,93 236,124 c0
rect slot_brass 128,103,72,8 14 e0
rect slot_dark 136,106,56,3 0
rect tray_left 46,80,34,6 6 e0
rect tray_papers 50,76,26,4 15
line cord 160,0 160,20 c0
poly lamp_shade 148,20 172,20 178,30 142,30 6 e0
ellipse lamp_glow 160,36,16,8 14
ellipse lamp_glow_core 160,33,8,4 14
poly rug 120,128 220,128 236,136 104,136 4
line rug_stripe 128,131 224,131 c14`,
    cycles: [
      {
        name: "lamp_flicker",
        areas: ["lamp_glow", "lamp_glow_core"],
        colors: [14, 6],
        style: "flicker",
        ms: [600, 1700]
      }
    ],
    loops: [],
    overlays: []
  },
  farmhouse: {
    version: 1,
    shot: "lowsun; a farmhouse yard in morning sun, {chicken} pecking about and a {dog} asleep by the step, laundry on the line and bread in the oven; moves: nothing",
    draw: `rect sky 0,0,320,46 14
rect sky_low 0,46,320,22 9
ellipse sun 266,24,13,13 14
poly hill_far 0,58 64,40 128,57 208,45 320,60 320,70 0,70 10
rect yard_far 0,68,320,20 12
rect yard_mid 0,88,320,26 14
rect yard_near 0,114,320,22 6
poly roof 0,18 78,2 156,18 6 e0
line roof_tile_1 18,14 60,6 c0
line roof_tile_2 46,14 92,5 c0
line roof_tile_3 78,13 124,7 c0
rect chimney 118,2,14,16 8
ellipse smoke_1 126,0,5,3 7
rect wall 6,18,146,62 14
line timber_h 6,46 152,46 c6
line timber_v_1 54,18 54,80 c6
line timber_v_2 152,18 152,80 c6
line wall_crack 22,52 30,58 26,66 c6
rect door 28,34,26,46 6 e0
rect door_panel 34,42,14,12 8
rect step 22,80,38,6 7
rect step_shadow 22,86,38,3 0
rect window 96,30,30,22 14 e6
line win_cross_v 111,30 111,52 c6
line win_cross_h 96,41 126,41 c6
rect window_sill 92,52,38,4 6
ellipse sun_patch 46,98,34,7 14
ellipse dog_body 48,90,13,6 6 e0
ellipse dog_head 61,88,5,5 6 e0
line dog_ear 60,84 63,82 c0
line dog_tail 36,89 31,85 c0
line dog_leg_1 42,95 42,98 c0
line dog_leg_2 55,95 55,98 c0
line laundry_line 216,42 312,48 c0
rect post_west 214,40,6,54 6
rect post_east 308,44,5,50 6
poly shirt 232,44 246,45 248,58 240,60 230,58 11 e0
rect sheet 258,45,18,20 15 e0
poly cloth_red 288,46 302,47 300,62 290,60 12 e0
line sheet_fold 264,48 264,62 c7
line sheet_fold2 272,48 272,63 c7
line shirt_fold 239,47 239,57 c9
dots grass_1 170,84 184,96 296,86 210,74 12 c6
dots grass_2 96,108 150,124 268,120 60,124 8 c0
line rut_1 0,128 320,124 c0
line rut_2 0,133 320,130 c0
ellipse chicken_1_body 172,102,6,5 15 e0
ellipse chicken_1_head 178,97,3,3 15 e0
dots chicken_1_comb 178,94 179,94 c4
line chicken_1_tail 166,100 162,96 c0
line chicken_1_leg 172,107 172,110 c0
ellipse chicken_2_body 208,120,6,5 15 e0
ellipse chicken_2_head 214,115,3,3 15 e0
dots chicken_2_comb 214,112 215,112 c4
line chicken_2_tail 202,118 198,114 c0
line chicken_2_leg 208,125 208,128 c0
ellipse chicken_3_body 128,112,6,5 6 e0
ellipse chicken_3_head 134,107,3,3 6 e0
dots chicken_3_comb 134,104 135,104 c4
line chicken_3_tail 122,110 118,106 c0
line chicken_3_leg 128,117 128,120 c0
ellipse chicken_4_body 246,98,6,5 15 e0
ellipse chicken_4_head 252,93,3,3 15 e0
dots chicken_4_comb 252,90 253,90 c4
line chicken_4_tail 240,96 236,92 c0
line chicken_4_leg 246,103 246,106 c0
poly crumb_1 186,112 189,112 187,114 6
poly crumb_2 222,106 225,106 223,108 6`,
    cycles: [
      {
        name: "laundry_breeze",
        areas: ["shirt", "sheet", "cloth_red"],
        colors: [15, 7],
        style: "pingpong",
        ms: 700
      },
      { name: "oven_glow", areas: ["window"], colors: [14, 12], style: "flicker", ms: [700, 1900] }
    ],
    loops: [],
    overlays: []
  },
  island_path: {
    version: 1,
    shot: "sea; a rocky path climbing past wind-bent grass toward a stone hut ahead, the bright sea on both sides; {landing}; moves: {gull}",
    draw: `rect sky 0,0,320,34 11
rect horizon 0,27,320,9 15
rect sea_far 0,36,320,12 11
rect sea_mid 0,48,320,24 3
rect sea_near 0,72,320,64 1
line rip1 14,52 44,52 c15
line rip2 236,50 268,50 c15
line rip3 66,60 96,60 c11
line rip4 208,62 246,62 c11
line rip5 20,82 66,82 c11
line rip6 250,84 300,84 c11
line rip7 30,108 84,108 c3
line rip8 232,112 292,112 c3
poly slope_l 0,66 128,58 128,136 0,136 12
poly slope_r 320,66 192,58 192,136 320,136 12
line grass_l1 14,84 22,72 c0
line grass_l2 26,86 36,73 c0
line grass_l3 44,80 52,70 c0
line grass_l4 60,96 70,84 c0
line grass_l5 22,116 32,103 c0
line grass_l6 56,124 66,112 c0
line grass_r1 306,84 298,72 c0
line grass_r2 292,87 284,74 c0
line grass_r3 276,81 268,71 c0
line grass_r4 258,97 248,85 c0
line grass_r5 298,118 288,105 c0
line grass_r6 262,126 252,113 c0
poly rock_l1 8,96 26,88 34,100 14,106 7 e0
poly rock_l2 78,116 98,108 106,122 84,128 8 e0
poly rock_r1 282,96 300,89 310,102 290,108 7 e0
poly rock_r2 224,118 244,110 252,124 230,130 8 e0
poly path 116,136 204,136 178,56 142,56 12 e0
poly path_in 126,136 194,136 172,62 148,62 11
dots path_stones 140,122 162,112 176,128 152,96 168,86 146,76 166,68 c0
poly hut_body 136,28 184,28 184,60 136,60 7 e0
poly hut_roof 130,29 190,29 160,10 12 e0
rect hut_door 153,40,14,20 0
line hut_stone1 140,36 150,36 c8
line hut_stone2 166,34 178,34 c8
line hut_stone3 142,48 152,48 c8
line hut_stone4 168,50 180,50 c8
line hut_stone5 158,30 158,38 c8
rect landing 132,126,56,9 0
line landing_edge 132,126 188,126 c12
rect landing_post 140,120,5,8 0
rect landing_post2 172,120,5,8 0
line foam_l 4,134 60,134 c15
line foam_r 258,134 316,134 c15`,
    cycles: [
      {
        name: "sea_glint",
        areas: ["rip1", "rip2", "rip3"],
        colors: [15, 11, 3],
        style: "rotate",
        ms: 600
      }
    ],
    loops: [
      {
        name: "gull",
        at: [206, 14],
        frames: [
          ["........", "........", "..0..0..", ".00.00..", "........", "........"],
          ["........", "........", "........", ".00000..", "..0.0...", "........"],
          ["........", "........", ".0...0..", "..000...", "........", "........"],
          ["........", "........", "........", ".00000..", "..0.0...", "........"]
        ],
        style: "loop",
        ms: 260
      }
    ],
    overlays: []
  },
  island_hut: {
    version: 1,
    shot: "sea; a dry stone island hut interior, a locked sea chest against the back wall, a dark doorway north to the path; {sea chest} {radio}; moves: nothing",
    draw: `rect ceiling 0,0,320,12 1
line beam 0,12 320,12 c0
rect wall 0,12,320,72 9
line mortar_a 0,32 320,32 c1
line mortar_b 0,52 320,52 c1
line mortar_c 0,70 320,70 c1
line tick_a 60,12 60,32 c1
line tick_b 150,12 150,32 c1
line tick_c 250,12 250,32 c1
line tick_d 30,32 30,52 c1
line tick_e 120,32 120,52 c1
line tick_f 210,32 210,52 c1
line tick_g 300,32 300,52 c1
line tick_h 75,52 75,70 c1
line tick_i 165,52 165,70 c1
line tick_j 255,52 255,70 c1
poly shade_left 0,12 30,12 0,64 0,12 1
poly shade_right 320,12 290,12 320,64 320,12 1
rect doorway 136,18,48,66 0
rect door_glow 144,26,32,58 11
line glow_sea 144,52 176,52 c3
line glow_path 152,66 168,66 c9
rect jamb_l 130,16,7,70 0
rect jamb_r 183,16,7,70 0
rect lintel 128,11,64,7 0
rect window 232,26,46,28 11 e0
line window_sea 232,44 278,44 c3
line window_cross 255,26 255,54 c0
line window_mid 232,40 278,40 c0
rect window_sill 228,54,54,5 0
rect floor 0,84,320,52 3
rect floor_near 0,116,320,20 1
poly light_patch 142,84 182,84 212,124 112,124 11
line plank_a 0,96 320,96 c1
line plank_b 0,108 320,108 c1
line seam_a 80,84 70,136 c1
line seam_b 170,84 175,136 c1
line seam_c 260,84 272,136 c1
poly shadow 30,84 118,84 134,97 18,97 0
rect sea_chest 34,54,80,30 1 e0
poly sea_chest_lid 30,54 118,54 111,42 37,42 1 e0
line sea_chest_lit 39,45 109,45 c11
line sea_chest_band1 58,42 58,84 c0
line sea_chest_band2 92,42 92,84 c0
rect sea_chest_lock 70,58,13,12 15 e0
ellipse sea_chest_dial 76,64,3,3 15
rect sea_chest_open 34,56,80,28 1 e0
rect sea_chest_open_in 38,47,72,11 0
poly sea_chest_open_lid 31,18 117,18 111,46 37,46 1 e0
line sea_chest_open_lit 39,21 109,21 c11
rect sea_chest_open_glow 46,49,56,6 mix:15,0@0.5
line sea_chest_open_band1 58,56 58,84 c0
line sea_chest_open_band2 92,56 92,84 c0
dots nails 24,20 296,20 24,66 296,66 c0
line rope 296,22 296,34 c6
ellipse rope_coil 296,38,5,4 6 e0`,
    cycles: [{ name: "dial", areas: ["sea_chest_dial"], colors: [15, 11], style: "pingpong", ms: 600 }],
    loops: [],
    overlays: [{ object: "radio", at: [238, 96] }]
  }
};

export const endings = {
  send_list: {
    version: 1,
    shot: "goldenhour; the post-office clerk slips the manifest into the mail bag as low evening sun strikes the counter; moves: lamp bulb flickers",
    draw: `rect wall 0,0,320,92 6
rect corner_l 0,0,26,136 5
rect corner_r 294,0,26,136 5
line mortar1 30,26 220,26 c0
line mortar2 12,50 210,50 c0
line brick1 70,18 70,26 c0
line brick2 150,18 150,26 c0
line brick3 100,40 100,50 c0
line brick4 180,40 180,50 c0
rect floor 0,92,320,44 4
line floorboard1 0,108 320,108 c0
line floorboard2 0,122 320,122 c0
rect win_frame 230,10,76,62 0
rect win_sky 234,14,68,54 12
ellipse sun 268,44,11,11 14
line pane_v 268,14 268,68 c0
line pane_h 234,41 302,41 c0
rect sill 226,68,84,6 6 e0
poly shaft 240,74 296,74 318,132 206,132 14
line cord 62,0 62,14 c0
poly shade 50,14 74,14 80,25 44,25 5 e0
ellipse bulb 62,29,5,4 14
ellipse clock 40,34,9,9 15 e0
line clock_h 40,34 40,29 c0
line clock_m 40,34 44,36 c0
ellipse head 118,38,7,8 12 e0
poly hair 111,34 125,34 123,29 113,29 0
poly body 101,52 135,52 140,90 96,90 5 e0
poly collar 112,51 124,51 118,58 15
poly arm_reach 130,56 168,72 164,79 126,62 5 e0
ellipse hand 167,75,3,3 12
poly arm_rest 104,56 93,82 100,85 112,60 5 e0
ellipse hand2 96,84,3,3 12
rect counter_top 24,80,200,8 12 e0
rect counter_front 24,88,200,40 6
rect panel1 36,98,52,22 5
rect panel2 98,98,52,22 5
rect panel3 160,98,52,22 5
rect slot 118,82,26,4 14
poly bag 178,56 212,56 216,88 174,88 4 e0
poly bag_flap 178,56 212,56 205,66 185,66 5 e0
line bag_seam 195,66 195,86 c0
poly paper 183,48 199,46 201,57 185,59 15 e0
dots dust 250,96 262,110 282,90 300,122 c14`,
    cycles: [{ name: "lamp", areas: ["bulb"], colors: [14, 12], style: "flicker", ms: [600, 1800] }]
  },
  broadcast_list: {
    version: 1,
    shot: "lamplight; a figure at the sea-chest radio reading names into the night, lamp warm, window on the dark river; moves: lamp flame flickers, radio dial glow breathes",
    draw: `rect wall 0,0,320,100 6
line mortar1 0,30 320,30 c0
line mortar2 0,56 320,56 c0
line mortar3 0,82 320,82 c0
line crack1 60,8 56,28 c0
line crack2 150,32 154,54 c0
line crack3 268,58 264,80 c0
line crack4 96,58 100,80 c0
rect floor 0,100,320,36 8
line plank1 0,112 320,112 c0
line plank2 0,124 320,124 c0
line seam1 70,100 66,112 c0
line seam2 180,112 184,124 c0
line seam3 250,100 246,112 c0
ellipse wall_glow 212,52,78,44 mix:14,6@0.5
ellipse floor_light 208,110,64,10 mix:14,6@0.5
rect win_frame 14,20,62,50 0
rect win_glass 18,24,54,42 1
ellipse moon 36,36,6,6 15
dots stars 26,30 52,28 64,34 46,46 c15
line river1 18,52 72,52 c9
line river2 24,60 66,60 c11
line far_shore 18,46 72,46 c0
poly chest_lid 236,66 242,36 306,42 306,66 6 e0
rect chest_body 236,64,70,34 6 e0
rect chest_mouth 244,58,54,10 mix:14,6@0.5
line chest_band1 252,64 252,98 c0
line chest_band2 290,64 290,98 c0
line lid_seam 244,42 304,48 c0
rect table_top 168,74,96,6 0
rect table_leg1 174,80,6,22 6
rect table_leg2 252,80,6,22 6
rect radio_body 196,50,40,24 8 e0
ellipse speaker1 205,62,5,5 0
ellipse speaker2 205,62,2,2 7
rect dial_win 220,55,12,6 0
dots dial 222,58 226,58 230,58 c14
rect lamp_base 176,68,12,6 0
line lamp_stem 182,50 182,68 c0
poly lamp_shade 172,50 192,50 196,38 168,38 14 e0
poly flame_a 180,36 184,36 182,31 12
poly flame_b 181,36 183,36 182,32 6
ellipse shadow 130,114,34,5 0
ellipse stool_seat 128,86,12,4 0
rect stool_leg 124,88,8,18 6
ellipse head 136,34,7,7 12
poly hair 129,32 143,32 141,26 131,26 0
poly torso 122,42 152,42 156,80 118,80 4 e0
poly arm_reach 148,46 182,54 180,61 146,53 4
poly leg_thigh 120,78 140,78 140,88 118,88 4
poly leg_shin 122,86 134,86 132,104 120,104 6
rect boot 118,102,16,5 0
line coat_fold 134,48 132,74 c0
dots name_papers 248,64 258,66 268,64 c15`,
    cycles: [
      {
        name: "lamp_flame",
        areas: ["flame_a", "flame_b"],
        colors: [12, 6],
        style: "flicker",
        ms: [500, 1600]
      },
      { name: "radio_dial", areas: ["dial"], colors: [14, 6], style: "flicker", ms: [700, 1800] }
    ]
  }
};

export const cover = {
  shot: "the dwarf; dusk palette; a small traveller with a lantern pauses on the grave-side bank beneath a great heron wading the border water at sundown, flat-roofed town and locked office tower on the far shore; can these names be set free?; moves: the lantern flickers, the water glints, a gull beats its wings",
  draw: `rect sky_top 0,120,480,68 1
rect sky_mid 0,188,480,62 5
rect sky_low 0,250,480,54 12
rect glow 0,272,480,10 14
ellipse sun 240,276,54,26 14
rect water 0,302,480,166 0
poly town 0,302 0,290 26,290 26,274 40,274 40,290 74,290 74,280 96,280 96,290 128,290 128,258 134,258 134,238 142,238 142,258 148,258 148,290 196,290 196,276 214,276 214,290 262,290 262,282 300,282 300,290 344,290 344,268 362,268 362,290 408,290 408,280 430,280 430,290 480,290 480,302 0
rect refl1 196,336,88,7 12
rect refl2 214,362,56,6 5
rect refl3 226,392,34,5 12
line ripple1 90,352 130,352 c5
line ripple2 330,388 366,388 c5
line ripple3 120,398 148,398 c5
poly rock 204,332 276,332 262,354 218,354 0 e12
ellipse heron_body 240,268,36,24 0 e12
poly heron_neck 224,254 202,214 212,168 240,140 256,146 232,176 226,214 246,252 0 e12
poly heron_head 240,140 268,128 276,141 250,154 0 e12
poly heron_beak 264,134 338,150 266,144 0
line heron_crest 246,136 226,124 c0
poly boat 388,318 440,318 430,326 398,326 0 e12
dots birds 150,180 180,162 322,152 c0
poly mound 0,468 0,408 34,392 74,384 128,408 168,446 176,468 1 e12
poly headstone1 40,428 40,408 48,401 56,408 56,428 0
poly headstone2 96,442 96,424 103,418 110,424 110,442 0
poly headstone3 128,450 128,434 134,429 140,434 140,450 0
line tuft1 30,412 30,402 c0
line tuft2 70,398 70,388 c0
line tuft3 122,420 122,410 c0
ellipse fig_head 150,396,5,6 0
poly fig_body 143,404 157,404 160,428 140,428 0
line fig_leg1 146,428 144,444 c0
line fig_leg2 154,428 156,444 c0
line fig_arm 157,408 168,418 c0
line lantern_hook 168,418 168,424 c0
rect lantern_glass 163,424,9,10 14
line fig_other_arm 143,408 134,420 c0`,
  cycles: [
    { name: "lantern", areas: ["lantern_glass"], colors: [14, 12], style: "flicker", ms: [400, 750] },
    { name: "glints", areas: ["refl1", "refl2", "refl3"], colors: [12, 5], style: "pingpong", ms: 800 }
  ],
  loops: [
    {
      name: "gull",
      at: [300, 168],
      frames: [
        ["0.......0", ".0.....0.", "..00000.."],
        [".........", "00.....00", "..00000.."],
        [".........", "0.......0", ".0.....0."]
      ],
      style: "pingpong",
      ms: 480
    }
  ],
  titleAt: "top"
};

export const boxart = {
  shot: "dwarf; goldenhour palette; a lone traveller with a small red case before a huge border gate crowned by a heron, barrier down; will the town open the way home?",
  draw: `rect sky 0,0,480,200 12
rect horizonband 0,158,480,42 14
poly corner_l 0,0 110,0 0,70 5
poly corner_r 480,0 370,0 480,70 5
rect cloud1 44,44,116,6 14
rect cloud2 308,28,128,5 14
ellipse sun 240,182,40,26 14
poly hills 0,186 90,166 180,184 300,168 390,186 480,172 480,204 0,204 5
rect water 0,200,480,105 12
rect water_b1 0,214,480,14 14
rect water_b2 0,240,480,14 12
rect water_b3 0,268,480,37 6
rect sun_ref1 214,208,52,6 14
rect sun_ref2 222,226,36,6 14
rect sun_ref3 230,246,20,5 14
line rip1 40,252 112,252 c6
line rip2 356,232 432,232 c6
line gull1 118,60 128,55 138,60 c0
line gull2 330,42 340,37 350,42 c0
rect tower_l 84,84,66,120 0
rect tower_r 330,84,66,120 0
rect beam 84,64,312,24 0
rect cap_l 78,74,78,8 0
rect cap_r 324,74,78,8 0
rect door 212,148,56,56 0
rect win_r 356,148,13,13 14
line win_bar 362,148 362,161 c0
ellipse lampglow_l 117,116,9,9 14
ellipse lamp_l 117,116,4,4 15
ellipse lampglow_r 363,116,9,9 14
ellipse lamp_r 363,116,4,4 15
rect heron_leg1 212,54,5,32 0
rect heron_leg2 238,54,5,32 0
ellipse heron_body 225,44,52,16 0
poly heron_neck 262,46 268,22 282,12 300,10 296,17 278,19 276,46 0
ellipse heron_head 302,10,9,6 0
poly heron_beak 309,8 342,13 310,14 0
line heron_rim 178,36 248,32 c12
line heron_neckrim 270,20 283,12 c12
poly bridge 150,304 330,304 300,210 180,210 6 e0
line plank1 170,288 312,288 c0
line plank2 177,270 304,270 c0
line plank3 184,251 296,251 c0
line plank4 190,232 290,232 c0
line rail_l 152,286 182,212 c0
line rail_r 328,286 298,212 c0
rect post_l 158,262,5,26 0
rect post_r 317,262,5,26 0
rect barrier 176,214,128,7 15
rect bar_s1 198,214,11,7 4
rect bar_s2 236,214,11,7 4
rect bar_s3 274,214,11,7 4
poly fcoat 231,238 254,238 258,270 227,270 0
rect fleg1 234,268,5,24 0
rect fleg2 246,268,5,24 0
ellipse fhead 242,230,6,7 0
rect fcap 233,222,17,4 0
rect fbag 259,253,11,13 4
line frim 230,240 228,266 c12
line fheadrim 238,226 241,224 c12`,
  titleAt: "bottom"
};

// The colour the cover and the box art stand on, as the world states it (BRIEF.md §7); a world that states none has none: the game measures it from the rooms.
export const bg = 6;
