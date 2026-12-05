// Pictures for "The Referee's Swallow" (shared by the world's languages): one per room (9) and one per ending (2), as the world's AI drew them in the short notation
// (BRIEF.md §7); the poster of its page (cover) and its box art. Written by tools/world.mjs add from the hand-in.

export default {
  precinct_office: {
    version: 1,
    shot: "institution; a sad precinct office with a desk, a shut hall door and a pale patch on the wall; {hall door} {desk} {case board}; moves: the hanging bulb flickers",
    draw: `rect wall 0,0,320,92 8
line mortar_a 0,34 320,34 c0
line mortar_b 0,64 320,64 c0
line mortar_c1 60,0 60,34 c0
line mortar_c2 150,0 150,34 c0
line mortar_c3 250,0 250,34 c0
line mortar_c4 110,34 110,64 c0
line mortar_c5 210,34 210,64 c0
line mortar_c6 30,64 30,92 c0
line mortar_c7 160,64 160,92 c0
line mortar_c8 280,64 280,92 c0
rect board_mark 122,18,62,34 7
dots board_nails 128,23 178,23 c0
rect window 26,16,58,36 7 e0
rect pane_a 32,22,20,11 15
rect pane_b 58,22,20,11 15
rect pane_c 32,38,20,9 15
rect pane_d 58,38,20,9 15
line win_bar_v 55,16 55,52 c0
line win_bar_h 26,35 84,35 c0
rect ceiling 0,0,320,10 0
line cord 162,10 162,26 c0
poly shade 150,26 174,26 180,36 144,36 8 e0
ellipse glow 162,40,12,7 7
ellipse bulb 162,39,5,4 15
rect cabinet 288,58,30,36 8 e0
line cab_d1 288,70 318,70 c7
line cab_d2 288,82 318,82 c7
dots cab_h1 300,64 306,64 c7
dots cab_h2 300,76 306,76 c7
rect folder 296,52,16,5 2
rect floor_far 0,92,320,12 7
rect floor_mid 0,104,320,14 8
rect floor_near 0,118,320,18 8
poly light_patch 36,92 96,92 140,130 66,130 7
line board_seam 0,110 320,110 c0
line board_seam2 0,124 320,124 c0
line grain_a 24,100 44,100 c0
line grain_b 180,102 216,102 c0
line grain_c 250,114 296,114 c0
line grain_d 60,122 96,122 c0
rect hall_door 216,14,64,78 7 e0
rect hall_door_panel_a 224,22,20,26 8
rect hall_door_panel_b 252,22,20,26 8
rect hall_door_panel_c 224,54,20,28 8
rect hall_door_panel_d 252,54,20,28 8
dots hall_door_knob 266,52 266,52 c15
rect hall_door_open 216,14,64,78 0 e0
poly hall_door_open_slab 222,16 240,24 240,88 222,92 8 e0
rect hall_door_open_beyond 244,18,32,72 0
line chair_back 128,58 128,88 c0
line chair_top 128,58 158,58 c0
line chair_back2 158,58 158,88 c0
rect desk_top 20,78,158,10 7 e0
rect desk_front 24,88,150,40 8 e0
line desk_drawer 36,100 120,100 c0
dots desk_knob 74,106 82,106 c7
line desk_modesty 160,88 160,128 c0
rect paper_a 46,72,16,6 15
rect paper_b 100,73,12,5 15
line paper_a_l 49,74 59,74 c8
line paper_a_l2 49,76 57,76 c8
rect book 64,70,14,5 2
line lamp_stem 138,78 138,58 c0
poly lamp_shade 128,58 148,58 152,48 124,48 8 e0
ellipse lamp_glow 138,46,14,6 7
ellipse lamp_bulb 138,50,4,3 15
poly cast_shadow 24,128 174,128 196,135 8,135 0`,
    cycles: [{ name: "bulb", areas: ["bulb", "lamp_bulb"], colors: [15, 7], style: "flicker", ms: [700, 2200] }],
    overlays: [{ object: "desk_key", at: [100, 60] }, { object: "case_board", at: [262, 96] }]
  },
  front_hall: {
    version: 1,
    shot: "institution; a bare precinct front hall with three doors and one hanging lamp; {door north} {door west} {door east} {lamp}; moves: the lamp flutters",
    draw: `rect ceiling 0,0,320,24 8
rect wall 0,24,320,68 7
rect wall_shade_l 0,24,60,68 8
rect wall_shade_r 260,24,60,68 8
line ceiling_line 0,24 320,24 c0
rect dado 0,68,320,6 8
line dado_top 0,68 320,68 c0
rect floor 0,92,320,44 8
rect floor_far 0,92,320,7 7
line floor_edge 0,99 320,99 c0
line plank_1 0,108 320,108 c0
line plank_2 0,120 320,120 c0
line plank_3 0,131 320,131 c0
line plank_v1 70,99 60,136 c0
line plank_v2 160,99 160,136 c0
line plank_v3 250,99 260,136 c0
rect light_pool 118,96,84,34 7
poly door_north 138,36 182,36 182,92 138,92 6 e0
rect door_north_panel1 146,48,12,16 6
rect door_north_panel2 162,48,12,16 6
rect door_north_panel3 146,70,12,14 6
rect door_north_panel4 162,70,12,14 6
line door_north_frame_l 138,36 138,92 c0
line door_north_frame_r 182,36 182,92 c0
poly door_west 24,46 62,46 62,92 24,92 6 e0
rect door_west_panel 33,56,20,14 6
rect door_west_panel2 33,74,20,10 6
poly door_east 258,46 296,46 296,92 258,92 6 e0
rect door_east_panel 267,56,20,14 6
rect door_east_panel2 267,74,20,10 6
line crack_1 96,40 104,54 98,66 c8
line crack_2 224,34 218,48 226,58 c8
dots wall_nails 118,34 200,34 84,60 236,60 c0
line lamp_cord 160,0 160,22 c0
poly lamp_shade 144,22 176,22 184,36 136,36 8 e0
rect lamp_shade_lit 150,30,20,6 15
ellipse bulb 160,40,5,5 15
ellipse glow 160,42,14,9 mix:15,7@0.5
rect stand_base 268,104,22,6 0
rect stand_pole 277,84,4,22 0
poly stand_top 272,84 290,84 281,72 0
ellipse stand_pot 281,102,9,4 0
rect umbrella_green 279,80,4,16 2
line bench_leg_l 30,120 30,130 c0
line bench_leg_r 96,120 96,130 c0
rect bench_seat 22,114,84,6 6 e0
rect bench_back 22,98,84,5 6
line bench_back_post_l 26,103 26,114 c0
line bench_back_post_r 102,103 102,114 c0
rect bench_shadow 22,128,84,4 0
poly doormat 128,116 192,116 200,128 120,128 6
line mat_line 132,121 196,121 c0
line mat_line2 128,125 200,125 c0`,
    cycles: [
      {
        name: "lamp_flutter",
        areas: ["lamp_shade_lit"],
        colors: [15, 14],
        style: "flicker",
        ms: [700, 2100]
      }
    ],
    overlays: []
  },
  records_room: {
    version: 1,
    shot: "lamplight; a dim records room with a steel filing cabinet, a low hanging lamp, a north door and an east way; {filing cabinet} {case file} {north door} {east way}; moves: the lamp flickers",
    draw: `rect wall 0,0,320,100 6
rect ceiling 0,0,320,14 0
rect wall_shade 0,14,320,10 0
rect floor_far 0,100,320,12 6
rect floor_mid 0,112,320,12 6
rect floor_near 0,124,320,12 0
line floorboard1 0,106 320,106 c0
line floorboard2 0,118 320,118 c0
line floorboard3 0,130 320,130 c0
poly light_patch 150,100 250,100 285,136 115,136 14
poly light_patch_mid 170,100 232,100 258,136 145,136 6
rect door_n 148,26,46,74 0 e6
rect door_n_frame_l 142,22,8,80 6
rect door_n_frame_r 192,22,8,80 6
rect door_n_lintel 142,18,58,8 6
rect door_n_inner 152,30,38,70 0
rect morgue_gloom 152,30,38,26 1
poly east_way 258,40 320,34 320,104 258,100 0
poly east_way_edge 258,40 268,42 268,98 258,100 6
line east_way_lintel 258,40 320,34 c6
rect lamp_cord 206,14,3,22 0
poly lamp_shade 192,42 226,42 220,34 198,34 6 e0
line lamp_shade_rim 190,42 228,42 c14
ellipse lamp_bulb 209,47,6,5 14
ellipse lamp_glow 209,52,16,9 mix:14,6@0.5
poly filing_cabinet 46,52 116,52 116,112 46,112 7 e0
rect filing_cabinet_top 46,52,70,6 15
rect filing_cabinet_side 104,58,12,54 8
rect filing_cabinet_drawer1 52,64,52,12 8 e0
rect filing_cabinet_drawer2 52,80,52,12 8 e0
rect filing_cabinet_drawer3 52,96,52,12 8 e0
rect filing_cabinet_pull1 70,69,14,3 15
rect filing_cabinet_pull2 70,85,14,3 15
rect filing_cabinet_pull3 70,101,14,3 15
poly filing_cabinet_open 46,52 116,52 116,112 46,112 7 e0
rect filing_cabinet_open_top 46,52,70,6 15
rect filing_cabinet_open_side 104,58,12,54 8
rect filing_cabinet_open_drawer1 52,64,52,12 8 e0
rect filing_cabinet_open_void 52,80,52,26 0 e8
rect filing_cabinet_open_drawer_pulled 50,88,56,14 8 e0
rect filing_cabinet_open_pull 70,93,14,3 15
rect shelf_a 120,60,18,4 6
rect shelf_b 120,78,18,4 6
rect box1 122,50,6,10 6
rect box2 130,52,7,8 6
rect box3 124,68,8,10 6
line wall_crack 20,30 26,44 22,58 c0
line wall_crack2 236,26 232,40 238,52 c0
dots dust1 160,70 176,84 205,66 c7
dots dust2 220,80 190,58 236,62 c7
ellipse cabinet_shadow 80,114,46,5 0
rect lamp_glow_floor 186,104,46,6 14
rect lamp_glow_floor2 196,112,28,4 6`,
    cycles: [
      {
        name: "lamp_flicker",
        areas: ["lamp_bulb", "lamp_glow_floor"],
        colors: [14, 12],
        style: "flicker",
        ms: [700, 2100]
      }
    ],
    overlays: [{ object: "case_file", at: [126, 96] }]
  },
  evidence_room: {
    version: 1,
    shot: "institution; a dusty evidence room with shelves of tagged boxes, hanging coats and tied bundles, and Eddie's small things on a low table under a hanging bulb; {shelf}; moves: the bulb flickers",
    draw: `rect ceiling 0,0,320,14 8
rect wall 0,14,320,88 7
rect wall_band 0,84,320,18 8
rect floor_a 0,102,320,14 8
rect floor_b 0,116,320,20 0
line floor_seam 0,112 320,112 c0
rect lamp_cord 159,10,2,22 0
poly lamp_shade 146,44 174,44 168,32 152,32 8 e0
ellipse lamp_bulb 160,47,5,5 15
poly floor_light 96,118 224,118 200,106 120,106 7
rect shelf_lu 12,28,6,74 8
rect shelf_lu2 106,28,6,74 8
rect shelf_lp1 12,46,100,5 8
rect shelf_lp2 12,68,100,5 8
rect shelf_lp3 12,90,100,5 8
rect shelf_eddie_box1 20,32,20,14 7 e0
rect shelf_eddie_box2 46,35,15,11 8
rect shelf_eddie_tag1 27,38,4,3 15
rect shelf_eddie_tag2 51,39,4,3 15
poly shelf_coat1 22,50 40,50 44,66 18,66 0
poly shelf_coat2 56,50 72,50 74,66 54,66 8
line shelf_coat1_fold 31,52 30,64 c7
ellipse shelf_bundle1 88,60,10,6 7 e0
line shelf_bundle1_tie 82,58 96,60 c0
rect shelf_crate1 20,74,26,16 8
line shelf_crate1_brace 20,74 46,90 c7
rect shelf_crate2 56,76,34,14 7 e0
rect shelf_crate2_tag 70,81,5,3 0
rect shelf_crate3 28,92,52,8 7
rect shelf_ru 208,28,6,74 8
rect shelf_ru2 302,28,6,74 8
rect shelf_rp1 208,46,100,5 8
rect shelf_rp2 208,68,100,5 8
rect shelf_rp3 208,90,100,5 8
rect shelf_box3 216,33,17,13 8
rect shelf_box4 240,31,24,15 7 e0
rect shelf_box4_tag 250,37,5,3 0
poly shelf_coat3 236,50 254,50 258,66 232,66 8
poly shelf_coat4 272,50 290,50 292,66 270,66 0
line shelf_coat4_fold 281,52 280,64 c7
ellipse shelf_bundle2 220,62,9,5 8 e0
rect shelf_crate4 216,74,30,16 7 e0
rect shelf_crate5 256,77,36,13 8
rect shelf_crate5_tag 272,81,5,3 15
rect shelf_crate6 224,92,56,8 8
ellipse dust1 138,40,1,1 15
ellipse dust2 172,52,1,1 15
ellipse dust3 156,66,1,1 15
ellipse dust4 120,56,1,1 15
ellipse dust5 205,46,1,1 15
rect table_top 136,88,48,6 8 e0
rect table_leg1 141,94,5,20 8
rect table_leg2 174,94,5,20 8
poly glove 148,76 163,76 166,85 146,85 15 e0
ellipse cap 178,82,8,3 8
line table_shadow 132,114 196,114 c0`,
    cycles: [{ name: "bulb", areas: ["lamp_bulb"], colors: [15, 7], style: "flicker", ms: [900, 2400] }],
    overlays: []
  },
  bar: {
    version: 1,
    shot: "lamplight; a low, smoky 1946 bar, a barman wiping glasses behind the counter; {barman} {coin}; moves: the lamps flicker",
    draw: `rect ceiling 0,0,320,16 0
rect wall 0,16,320,74 6
rect wall_top 0,16,320,10 8
line wall_seam 0,26 320,26 c0
poly west_door 0,34 26,34 26,88 0,88 0 e0
poly north_door 138,28 182,28 182,88 138,88 0 e0
rect north_door_in 144,34,32,50 1
line door_frame_l 138,28 138,88 c6
line door_frame_r 182,28 182,88 c6
rect lamp_patch_l 66,30,88,44 mix:14,6@0.5
rect lamp_patch_r 210,30,88,44 mix:14,6@0.5
rect shelf_l 30,44,84,4 6 e0
rect shelf_r 206,44,84,4 6 e0
rect bottle_a 38,34,6,10 4
rect bottle_b 50,32,5,12 2
rect bottle_c 61,35,7,9 14
rect bottle_d 74,33,5,11 3
rect bottle_e 86,36,6,8 4
rect bottle_f 99,34,5,10 10
rect bottle_g 214,34,6,10 2
rect bottle_h 226,32,5,12 4
rect bottle_i 238,35,7,9 14
rect bottle_j 251,33,5,11 3
rect bottle_k 263,36,6,8 6
rect bottle_l 275,34,5,10 4
line cord_l 110,16 110,26 c0
line cord_r 254,16 254,26 c0
poly shade_l 100,26 120,26 124,32 96,32 6 e0
poly shade_r 244,26 264,26 268,32 240,32 6 e0
rect lamp_l 104,32,12,3 14
rect lamp_r 248,32,12,3 14
poly lamp_glow_l 100,35 120,35 112,44 108,44 14
poly lamp_glow_r 244,35 264,35 256,44 252,44 14
rect back_counter 30,74,260,10 8
line back_counter_top 30,74 290,74 c14
rect counter 20,88,280,14 6 e0
rect counter_top 16,84,288,6 14
rect counter_face 20,96,280,40 6
rect panel_a 34,102,52,28 8
rect panel_b 104,102,52,28 8
rect panel_c 174,102,52,28 8
rect panel_d 244,102,40,28 8
line counter_edge 20,96 300,96 c0
rect floor 0,132,320,4 0
dots floor_marks 60,134 140,134 230,134 300,134 c6
rect barman_body 148,58,26,34 1 e0
poly barman_arm_l 148,62 140,78 146,80 154,64 1
poly barman_arm_r 174,62 184,74 180,79 170,65 1
rect barman_glass 178,72,6,5 11
rect barman_head 152,44,18,14 12 e0
rect barman_hair 152,44,18,5 0
rect barman_apron 154,72,14,18 15
line barman_collar 152,58 174,58 c0
rect towel 138,76,8,4 15
dots smoke 210,40 214,36 218,31 224,27 c7`,
    cycles: [
      {
        name: "lampflicker",
        areas: ["lamp_l", "lamp_r", "lamp_glow_l", "lamp_glow_r"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2000]
      }
    ],
    overlays: [{ object: "coin", at: [118, 78] }]
  },
  boxing_gym: {
    version: 1,
    shot: "lamplight; a dim 1946 boxing gym with a ring, fight posters and the {gym boss} watching from the corner; moves: nothing",
    draw: `rect wall 0,0,320,84 6
rect wall_shade 0,0,320,10 0
rect floor 0,84,320,52 6
rect floor_dark 0,116,320,20 0
line floor_board1 0,96 320,96 c0
line floor_board2 0,108 320,108 c0
line floor_board3 0,124 320,124 c0
line floor_gap1 60,84 40,136 c0
line floor_gap2 160,84 160,136 c0
line floor_gap3 260,84 240,136 c0
rect back_door 140,22,44,62 0
rect door_panel 146,28,32,56 6
rect door_panel2 152,34,20,20 8
rect door_panel3 152,58,20,20 8
rect door_knob 170,57,3,3 14
rect east_door 272,34,40,52 0
rect east_door_in 278,40,28,46 8
rect poster1 24,18,26,34 14
rect poster1_in 28,24,18,10 4
rect poster1_body 28,38,18,10 6
rect poster2 66,26,22,28 12
rect poster2_in 70,32,14,8 5
rect poster2_body 70,44,14,7 0
rect poster3 226,16,24,32 7
rect poster3_in 230,22,16,9 4
rect poster3_body 230,35,16,9 6
rect poster4 108,30,18,22 5
rect poster4_in 112,35,10,6 14
poly window 236,52 268,52 268,74 236,74 1
line window_bar 252,52 252,74 c0
line window_bar2 236,63 268,63 c0
rect lamp_cord 156,0,3,18 0
poly lamp_shade 146,18 172,18 178,30 140,30 14 e0
poly lamp_glow 128,30 190,30 210,84 108,84 14
ellipse light_pool 160,112,62,10 14
rect ring_apron 84,96,152,18 4 e0
rect ring_apron_top 84,96,152,4 12
rect ring_canvas 92,78,136,18 15
rect ring_canvas_shade 92,88,136,8 7
rect post_l 88,58,6,44 6 e0
rect post_r 226,58,6,44 6 e0
rect post_l_cap 86,54,10,5 14
rect post_r_cap 224,54,10,5 14
line rope1 94,66 226,66 c12
line rope2 94,76 226,76 c7
line rope3 94,86 226,86 c15
line rope4 88,62 226,62 c4
ellipse stool 130,102,8,4 6 e0
rect stool_leg 127,104,2,8 0
rect stool_leg2 133,104,2,8 0
poly gym_boss 268,52 288,52 292,96 264,96 0 e0
rect boss_head 269,34,18,18 6 e0
poly boss_cap 267,34 289,34 285,27 271,27 4 e0
rect boss_arm_l 264,56,8,26 0
rect boss_arm_r 284,56,8,26 0
rect boss_hand_l 264,80,8,6 6
rect boss_hand_r 284,80,8,6 6
rect boss_leg_l 271,96,8,18 0
rect boss_leg_r 281,96,8,18 0
line sweat_drop 20,60 20,66 c9
line sweat_drop2 300,44 300,50 c9
dots dust 100,70 150,64 200,72 c7
line crack1 40,120 58,126 c0
line crack2 240,122 258,128 c0
`,
    cycles: [],
    overlays: []
  },
  morgue: {
    version: 1,
    shot: "institution; a cold morgue with a steel table, a draped body and the coroner under one low lamp; {eddie body} {coroner}; moves: the lamp flickers low",
    draw: `rect wall 0,0,320,84 8
rect wall_top 0,0,320,10 0
line wall_seam 0,30 320,30 c0
line wall_seam2 0,58 320,58 c0
rect floor 0,84,320,52 0
poly floor_band 0,84 320,84 320,96 0,96 8
rect tile_a 20,104,40,10 8
rect tile_b 90,116,44,10 8
rect tile_c 170,104,40,10 8
rect tile_d 250,114,42,10 8
rect tile_e 120,126,50,8 8
rect tile_f 20,126,44,8 7
rect tile_g 260,96,40,8 7
rect cabinets 8,34,66,50 0 e8
rect cab_face 12,38,58,42 8
line cab_slot1 16,50 66,50 c0
line cab_slot2 16,62 66,62 c0
line cab_slot3 16,74 66,74 c0
dots cab_handles 40,45 40,56 40,68 c7
rect drawers2 246,30,66,54 0 e8
rect drawers2_face 250,34,58,46 8
line drawers2_slot1 254,46 304,46 c0
line drawers2_slot2 254,58 304,58 c0
line drawers2_slot3 254,70 304,70 c0
dots drawers2_handles 278,40 278,52 278,64 c7
line cord 160,0 160,26 c0
poly lampshade 138,26 182,26 172,40 148,40 7 e0
rect lamp_bulb 154,40,12,6 15
poly light_cone 148,46 172,46 226,120 94,120 14
rect light_pool 96,118,128,8 7
rect table_leg1 118,102,8,26 0
rect table_leg2 212,102,8,26 0
rect table_top 100,92,132,10 7 e0
rect table_side 100,100,132,4 8
poly eddie_body 118,88 130,74 158,70 196,74 210,88 206,92 122,92 7 e0
line eddie_sheet_fold 140,78 150,88 c8
line eddie_sheet_fold2 176,76 186,88 c8
ellipse eddie_head 126,82,7,6 7 e0
rect coroner_legs 168,88,10,34 0
rect coroner_legs2 192,88,10,34 0
poly coroner_coat 162,52 208,52 212,92 158,92 8 e0
rect coroner_arm 154,56,10,30 8 e0
rect coroner_arm2 208,56,10,28 8 e0
ellipse coroner_head 185,42,9,10 7 e0
rect coroner_hair 176,34,18,5 0
line coroner_collar 176,53 194,53 c7
rect tray 236,86,34,6 7 e0
rect tray_leg 250,92,6,16 0
dots tray_glint 240,84 252,84 c15
rect door_way 292,20,28,64 0
rect door_way_inner 296,24,20,56 1
line door_way_edge 292,20 292,84 c7`,
    cycles: [
      {
        name: "lamp_low",
        areas: ["lamp_bulb", "light_cone", "light_pool"],
        colors: [15, 7],
        style: "flicker",
        ms: [900, 2400]
      }
    ],
    overlays: []
  },
  tattoo_parlor: {
    version: 1,
    shot: "lamplight; a 1946 tattoo parlor with one chair and the {tattooist} behind it; moves: the hanging lamp flickers",
    draw: `rect wall_top 0,0,320,54 6
rect wall_low 0,54,320,38 8
rect floor_far 0,92,320,12 8
rect floor_mid 0,104,320,16 6
rect floor_near 0,120,320,16 8
poly floor_light 104,116 216,116 244,136 76,136 14
poly wall_light 118,34 204,34 232,92 90,92 14
rect west_dark 0,30,38,62 0
rect west_frame_top 0,26,42,5 6 e0
rect west_frame_side 36,26,6,66 6 e0
poly west_beyond 4,36 34,36 34,88 4,88 1
rect sheet_1 50,14,28,24 15 e0
poly flash_swallow_1 54,22 62,18 70,23 62,26 57,27 0
line flash_swallow_wing 58,22 66,20 c0
rect sheet_2 88,10,24,30 7 e0
poly flash_heart 95,20 104,20 100,30 95,20 4
line flash_heart_cut 100,18 100,24 c0
rect sheet_3 122,16,26,22 15 e0
line flash_dagger 130,20 142,32 c0
line flash_dagger_guard 134,23 143,21 c0
rect sheet_4 236,12,28,26 7 e0
poly flash_anchor 250,17 250,32 244,27 256,27 250,32 0
rect sheet_5 278,18,30,22 15 e0
poly flash_star 293,23 296,30 303,30 297,34 300,41 293,36 286,41 289,34 283,30 290,30 0
rect window_frame 204,8,44,22 0
rect window_panes 207,11,38,16 1
line window_cross_v 226,11 226,27 c0
line window_cross_h 207,19 245,19 c0
line lamp_cord 160,0 160,20 c0
poly lamp_shade 142,34 178,34 169,20 151,20 14 e0
poly lamp_shade_side 169,20 178,34 170,34 163,20 6
ellipse bulb 160,37,6,4 15
rect chair_base 137,92,46,8 0
rect chair_post 151,70,18,24 8
rect chair_foot 132,99,56,6 0
poly chair_seat 118,62 202,62 210,76 110,76 4 e0
poly chair_seat_top 122,58 198,58 202,64 118,64 12
rect chair_back 96,30,18,36 6 e0
ellipse chair_headrest 105,26,12,6 7 e0
line chair_back_bar 114,44 128,58 c0
line chair_arm_left 126,54 116,70 c0
line chair_arm_right 190,54 202,71 c0
rect chair_footrest 196,82,42,5 8 e0
poly tattooist_leg_l 232,94 244,94 242,126 230,126 8
poly tattooist_leg_r 254,94 266,94 270,126 258,126 8
rect tattooist_shoe_l 226,124,20,5 0
rect tattooist_shoe_r 254,124,20,5 0
poly tattooist_apron 228,55 270,55 274,100 224,100 0 e0
poly tattooist_shirt 224,32 274,32 270,60 228,60 7 e0
poly tattooist_arm_l 222,36 212,62 220,64 232,40 12 e0
poly tattooist_arm_r 276,36 292,58 285,66 268,42 12 e0
line tattooist_needle 284,62 300,78 c0
poly tattooist_head 232,12 266,12 270,31 228,31 12 e0
poly tattooist_hair 232,12 266,12 264,20 234,20 0
poly tattooist_face_shade 260,18 268,18 266,29 258,29 6
dots flash_pins 52,12 62,11 76,12 90,8 100,8 110,9 124,14 134,14 146,15 238,10 250,10 262,10 280,16 293,15 c0
line floor_crack_1 40,112 92,116 c8
line floor_crack_2 250,108 306,113 c8
dots floor_boards 24,100 58,101 84,104 214,100 246,103 282,101 c0
line wall_base 0,91 320,91 c0
poly cast_shadow 92,126 236,126 272,136 60,136 0`,
    cycles: [
      {
        name: "lamp_flicker",
        areas: ["bulb", "floor_light"],
        colors: [15, 14, 14, 6],
        style: "flicker",
        ms: [700, 2200]
      }
    ],
    overlays: []
  },
  chapel: {
    version: 1,
    shot: "institution; a dim little stone chapel, empty pews facing a plain cross on the altar, one green wreath, a ceiling lamp and two candles; moves: nothing",
    draw: `rect ceiling 0,0,320,14 0
rect wall 0,14,320,64 8
poly shade_l 0,14 30,14 18,78 0,78 0
poly shade_r 320,14 290,14 302,78 320,78 0
line mortar1 0,30 320,30 c0
line mortar2 0,46 320,46 c0
line mortar3 0,62 320,62 c0
line joint1 60,14 60,30 c0
line joint2 150,14 150,30 c0
line joint3 240,14 240,30 c0
line joint4 100,30 100,46 c0
line joint5 210,30 210,46 c0
line joint6 45,46 45,62 c0
line joint7 130,46 130,62 c0
line joint8 265,46 265,62 c0
line joint9 80,62 80,78 c0
line joint10 230,62 230,78 c0
rect win_frame 26,22,40,34 0
rect win_pane 30,26,32,26 15
line win_bar_v 46,26 46,52 c0
line win_bar_h 30,39 62,39 c0
line cord 160,14 160,20 c0
ellipse glow_lamp 160,25,16,7 mix:15,8@0.5
ellipse lamp 160,23,9,4 15
rect floor_far 0,78,320,16 7
rect floor_mid 0,94,320,20 8
rect floor_near 0,114,320,22 8
poly winlight 34,78 70,78 92,116 16,116 15
line crack1 40,126 122,124 c0
line crack2 196,121 282,125 c0
rect cross_v 156,24,8,32 7 e0
rect cross_h 145,33,30,7 7 e0
rect altar_top 128,54,64,6 7 e0
rect altar_body 128,60,64,14 8 e0
line altar_seam 128,67 192,67 c0
ellipse wreath 160,54,8,3 2
rect candle_l 138,44,3,10 15
rect candle_r 179,44,3,10 15
ellipse glow_l 139.5,41,5,5 mix:15,8@0.5
ellipse glow_r 180.5,41,5,5 mix:15,8@0.5
ellipse flame_l 139.5,41,2,3 15
ellipse flame_r 180.5,41,2,3 15
rect pew_far_l 20,68,96,10 8 e0
line pew_far_l_lit 20,68 116,68 c7
rect pew_far_r 204,68,96,10 8 e0
line pew_far_r_lit 204,68 300,68 c7
rect pew_near_l 6,92,128,34 8 e0
rect pew_top_l 6,92,128,5 7 e0
rect pew_near_r 186,92,128,34 8 e0
rect pew_top_r 186,92,128,5 7 e0
line grain_l1 16,108 124,106 c0
line grain_l2 14,121 126,119 c0
line grain_r1 196,106 304,108 c0
line grain_r2 194,119 306,121 c0
line end_l 6,92 6,126 c0
line end_r 314,92 314,126 c0`,
    cycles: [
      {
        name: "candles",
        areas: ["flame_l", "flame_r"],
        colors: [15, 7],
        style: "flicker",
        ms: [500, 1500]
      }
    ],
    overlays: []
  }
};

export const endings = {
  arrest_boss: {
    version: 1,
    shot: "lamplight; a detective leading the gym boss out of the dark gym past the ring; moves: the hanging lamp flickers",
    draw: `rect wall 0,0,320,84 6
rect wall_shade 0,0,320,10 0
poly floor 0,84 320,84 320,136 0,136 6
poly floor_lit 40,84 280,84 300,136 20,136 14
rect floor_band 0,108,320,4 6
rect beam_l 0,80,36,56 0
rect beam_r 284,80,36,56 0
rect ring_post_l 96,52,6,52 0
rect ring_post_r 218,52,6,52 0
rect ring_base 84,96,152,10 0
rect ring_apron 88,78,144,20 4
rect ring_apron_dark 88,92,144,6 0
rect ring_mat 92,66,136,14 7
line rope1 92,70 228,70 c15
line rope2 92,76 228,76 c15
poly poster1 18,22 52,22 52,56 18,56 12 e0
poly poster1_fig 28,40 34,30 40,40 34,48 4
poly poster2 268,18 300,18 300,52 268,52 9 e0
poly poster2_fig 278,38 284,28 292,38 284,46 1
line poster_mark 24,26 46,26 c0
line poster_mark2 274,24 294,24 c0
rect lamp_cord 158,0,3,18 0
poly lamp_shade 146,18 173,18 178,30 141,30 14 e0
ellipse lamp_glow 159,34,26,7 14
rect door 236,44,60,92 0
rect door_lit 244,52,44,84 6
rect door_panel 252,60,28,32 0
rect door_panel2 252,100,28,18 0
line door_edge 236,44 236,136 c14
poly det_coat 120,58 138,58 142,108 116,108 1 e0
poly det_head 121,38 139,38 139,56 121,56 12 e0
rect det_hat 117,32,26,8 0
rect det_brim 113,38,34,4 0
poly det_leg_l 122,108 130,108 129,128 120,128 1
poly det_leg_r 132,108 140,108 142,128 133,128 1
line det_arm 136,64 156,78 c0
poly boss_coat 178,62 198,62 202,112 174,112 8 e0
poly boss_head 179,42 197,42 197,60 179,60 12 e0
rect boss_hat 175,37,26,7 0
poly boss_arm_l 178,66 168,88 174,90 184,70 8
poly boss_arm_r 198,66 208,88 202,90 192,70 8
poly boss_leg_l 180,112 189,112 188,130 178,130 0
poly boss_leg_r 191,112 200,112 202,130 192,130 0
line cuff_chain 156,78 172,84 c7
ellipse swallow_note 189,84,3,2 4
dots sweat 128,52 190,55 150,44 c7
poly shadow_det 116,128 146,128 150,133 112,133 0
poly shadow_boss 174,130 206,130 210,135 170,135 0
rect ring_shadow 84,106,152,6 0`,
    cycles: [
      {
        name: "lampflicker",
        areas: ["lamp_shade", "lamp_glow"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      }
    ]
  },
  pray: {
    version: 1,
    shot: "lamplight; a lone detective stands hat in hands before a plain cross in a dark stone chapel; moves: candle flame flickers",
    draw: `rect wall_end 70,8,180,88 6
poly side_l 0,0 70,8 70,96 0,136 0
poly side_r 250,8 320,0 320,136 250,96 0
poly floor 0,136 70,96 250,96 320,136 0
poly floor_band1 30,124 90,104 230,104 292,124 6
poly floor_band2 60,112 110,100 212,100 262,112 0
poly shaft 100,36 120,34 168,108 118,112 mix:14,6@0.5
ellipse halo 161,42,48,36 mix:14,6@0.5
rect window 92,16,16,20 mix:1,6@0.5 e0
line win_bar 100,16 100,36 c0
line win_bar2 92,26 108,26 c0
poly patch_floor 118,104 206,104 238,126 92,126 mix:14,6@0.5
rect cross_v 157,26,9,36 14 e0
rect cross_h 143,36,37,8 14 e0
line cross_shade 163,28 163,60 c6
line mortar1 84,52 108,52 c0
line mortar2 208,58 236,58 c0
line mortar3 84,76 104,76 c0
line mortar4 214,78 238,78 c0
line crack1 226,20 232,34 228,44 c0
line crack2 96,58 100,70 c0
poly bench_l_seat 22,108 92,100 92,107 22,117 6 e0
line bench_l_leg1 34,115 34,128 c0
line bench_l_leg2 78,107 78,121 c0
line bench_l_plank1 30,112 88,104 c0
poly bench_r_seat 228,100 300,108 300,117 228,107 6 e0
line bench_r_leg1 244,107 244,121 c0
line bench_r_leg2 288,115 288,128 c0
line bench_r_plank1 234,104 292,112 c0
ellipse glow 54,88,11,9 mix:14,6@0.5
rect candle 51,88,6,12 15 e0
line candle_wick 54,88 54,85 c0
poly tip_a 51,84 55,84 53,79 12
poly tip_b 55,84 58,84 56,80 14
poly coat 137,97 174,97 180,128 131,128 0 e0
ellipse head 155,85,6,7 0
poly arm_l 139,99 148,114 143,116 133,101 0
poly arm_r 172,99 163,114 168,116 178,101 0
ellipse hat 155,113,8,3 6 e0
line hat_band 149,112 161,112 c0
poly shadow 118,128 196,128 214,134 100,134 0`,
    cycles: [{ name: "flame", areas: ["tip_a", "tip_b"], colors: [12, 14], style: "flicker", ms: [500, 1600] }]
  }
};

export const cover = {
  shot: "the dwarf; lamplight palette; a lone detective small before a great swallow shadow over a fallen referee in a dark ring; who wore the swallow, and who killed him?; moves: the lamp swings and sputters, a cigarette ember pulses, smoke curls",
  draw: `rect wall 0,120,480,240 0
rect floor 0,360,480,110 6
line plank1 0,398 480,398 c0
line plank2 0,436 480,436 c0
line plank3 0,470 480,470 c0
dots nails1 60,378 180,378 320,378 430,378 c0
dots nails2 110,417 260,417 390,417 c0
rect win 384,146,40,52 1
line winbar_v 404,146 404,198 c0
line winbar_h 384,172 424,172 c0
rect winsill 378,198,52,6 6
rect barrel_l_top 8,300,64,14 6
ellipse barrel_l 40,300,32,10 6
rect barrel_l_body 8,300,64,66 6 e0
line barrel_l_band1 8,326 72,326 c0
line barrel_l_band2 8,350 72,350 c0
rect barrel_r_body 410,312,58,60 6 e0
ellipse barrel_r 439,312,29,9 6
line barrel_r_band 410,340 468,340 c0
rect post_l 96,278,10,96 6 e0
rect post_r 376,278,10,96 6 e0
ellipse postcap_l 101,276,8,5 14
ellipse postcap_r 381,276,8,5 14
line rope_l 0,300 96,306 c6
line rope_r 386,306 480,300 c6
line rope2_l 0,326 96,332 c6
line rope2_r 386,332 480,326 c6
line cord 240,120 240,148 c0
poly shade 214,172 266,172 252,148 228,148 6 e14
ellipse bulb 240,176,9,7 14
poly swallow 92,214 148,170 204,200 226,180 240,192 254,180 276,200 332,170 388,214 302,228 262,242 240,276 218,242 178,228 6 e14
poly tail_l 234,254 226,300 238,258 6 e14
poly tail_r 246,254 254,300 242,258 6 e14
ellipse pool 240,412,132,20 14
ellipse pool_in 240,412,84,12 12
ellipse shadow 252,414,70,9 0
ellipse torso 252,408,36,10 0
ellipse head_dead 214,406,8,8 0
rect arm_dead 232,404,26,5 0
rect leg_dead 268,406,34,6 0
poly det_body 128,352 172,352 182,438 118,438 0 e6
rect det_leg_l 128,436,20,26 0
rect det_leg_r 152,436,20,26 0
ellipse det_head 150,334,13,14 0 e6
rect det_brim 126,326,48,6 0 e6
poly det_crown 136,308 164,308 168,326 132,326 0 e6
poly det_arm 166,356 204,388 194,398 158,368 0 e6
dots ember 199,393 204,397 197,399 c4
rect casefile 60,432,34,10 7 e0
line file_mark 64,437 90,437 c0
rect ringapron 120,330,240,10 6 e0
dots scuffs 150,452 230,458 330,450 420,458 c0
rect cleared_bottom_band 0,470,480,90 bg`,
  cycles: [
    { name: "lamp", areas: ["bulb", "pool_in"], colors: [14, 12], style: "flicker", ms: [400, 1100] },
    { name: "emberpulse", areas: ["ember"], colors: [4, 14], style: "flicker", ms: [600, 1500] }
  ],
  loops: [
    {
      name: "smoke",
      at: [188, 356],
      frames: [
        ["..7..", "...7.", "....."],
        [".7...", "..7..", "...7."],
        ["7....", ".7...", "..7.."],
        ["7....", ".....", ".7..."]
      ],
      style: "loop",
      ms: 420
    }
  ],
  titleAt: "top"
};

export const boxart = {
  shot: "a dock at night; harbournight palette; a small detective before a huge ship hull under one lit porthole; who left Eddie by the water?",
  titleAt: "top",
  draw: `rect sky 0,96,480,112 0
rect horizon 0,196,480,12 1
rect water 0,208,480,58 mix:0,1@0.5
rect dock 0,266,480,134 6
line plank_a 0,302 480,302 c0
line plank_b 0,342 480,342 c0
line plank_c 0,380 480,380 c0
line seam_a 120,302 116,342 c0
line seam_b 300,302 306,342 c0
line seam_c 210,342 204,380 c0
line seam_d 400,342 406,380 c0
poly hull 50,122 430,122 398,242 82,242 6
poly hull_dark 250,122 430,122 398,242 262,242 0
line hull_rim 50,122 430,122 c15
poly funnel 268,102 322,102 316,126 274,126 0
line funnel_rim 268,102 322,102 c15
line rig_left 50,122 20,236 c0
line rig_right 430,122 460,236 c0
ellipse port_glow 148,182,14,14 mix:15,0@0.5
ellipse port_lit 148,182,6,6 15
ellipse port_a 208,182,6,6 0
ellipse port_b 272,182,6,6 0
ellipse port_c 340,182,6,6 0
line refl 148,244 148,262 c15
dots refl_dots 144,250 152,256 146,258 c15
rect crate_a 36,282,36,32 6 e0
line crate_cross_a 36,282 72,314 c0
line crate_cross_b 72,282 36,314 c0
rect crate_b 58,258,22,22 6 e0
line crate_top 58,258 80,258 c15
rect bollard 396,244,16,28 0
ellipse bollard_top 404,244,8,4 0
ellipse coil 112,330,12,5 0
ellipse coil_in 112,329,6,2 1
line pole 442,178 442,272 c0
line pole_arm 442,190 424,196 c0
ellipse lamp 424,199,7,5 15
ellipse lamp_glow 424,201,17,13 mix:15,0@0.5
poly light_patch 396,272 452,272 476,336 372,336 mix:15,6@0.5
poly shadow 150,336 210,336 258,350 142,350 0
ellipse head 168,272,7,8 0
poly hat 155,269 183,269 176,259 162,259 0
ellipse hat_top 169,258,9,3 0
poly coat 156,282 181,282 186,318 151,318 0
rect leg_a 158,318,9,18 0
rect leg_b 172,318,9,18 0
line arm_left 158,288 148,308 c0
line coat_rim 180,284 185,316 c15
line hat_rim 161,266 177,266 c15
line gull_a 108,150 116,144 124,150 c15
line gull_b 352,138 359,133 366,138 c15
dots stars 210,112 250,128 300,110 130,120 380,108 c15`
};

// The colour the cover and the box art stand on, as the world states it (BRIEF.md §7); a world that states none has none: the game measures it from the rooms.
export const bg = 8;
