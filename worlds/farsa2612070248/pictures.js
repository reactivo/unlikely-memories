// Pictures for "La farsa de Los Álamos" (shared by the world's languages): one per room (18) and one per ending (2), as the world's AI drew them in the short notation
// (BRIEF.md §7); the poster of its page (cover) and its box art. Written by tools/world.mjs add from the hand-in.

export default {
  zaguan: {
    version: 1,
    shot: "institution; a cold, nearly empty care-home entrance with the north door shut, a brass plaque and one sad plant; {door recibidor}, {bisagra}, {placa}; moves: nothing",
    draw: `rect ceil 0,0,320,26 8
rect wall_l 0,26,96,74 7
rect wall_c 96,26,128,74 7
rect wall_r 224,26,96,74 7
rect wall_shade_l 0,26,10,74 8
rect wall_shade_r 310,26,10,74 8
rect wains_l 0,74,96,12 8
rect wains_c 96,74,128,12 8
rect wains_r 224,74,96,12 8
line wains_edge 0,74 320,74 c0
rect floor1 0,86,320,16 8
rect floor2 0,102,320,16 8
rect floor3 0,118,320,18 0
line floor_seam1 0,102 320,102 c0
line floor_seam2 0,118 320,118 c0
poly tile_a 40,92 62,92 66,100 36,100 7
poly tile_b 130,92 152,92 156,100 126,100 7
poly tile_c 224,92 246,92 250,100 220,100 7
poly tile_d 82,112 112,112 118,128 74,128 7
poly tile_e 196,112 226,112 232,128 188,128 7
rect door_recibidor 132,30,56,66 6 e0
rect door_panel_l 139,38,18,22 8
rect door_panel_r 165,38,18,22 8
rect door_panel_lo 139,66,44,22 8
rect door_frame_l 126,26,7,72 8
rect door_frame_r 187,26,7,72 8
rect door_frame_t 126,24,68,7 8
line door_seam 160,36 160,94 c0
dots door_grain 145,50 174,44 150,74 178,82 c6
poly bisagra 130,44 137,42 137,52 130,54 4
poly bisagra_2 130,66 137,64 137,74 130,76 4
poly bisagra_3 183,44 190,42 190,52 183,54 4
poly bisagra_4 183,66 190,64 190,74 183,76 4
dots bisagra_rust 131,47 183,69 132,71 c6
rect placa 84,44,26,12 14 e6
rect placa_in 86,46,22,8 6
dots placa_glint 90,48 96,49 104,47 c15
rect bench_leg_l 236,96,5,14 6
rect bench_leg_r 288,96,5,14 6
rect bench_seat 228,88,74,8 6 e0
rect bench_seat_hi 228,88,74,2 12
rect plant_pot 250,66,16,12 12 e0
poly plant_leaf1 258,66 250,44 256,42 262,64 10
poly plant_leaf2 258,66 262,40 268,44 263,66 2
poly plant_leaf3 258,66 246,54 250,50 260,64 10
line tube 128,12 192,12 c15
rect tube_h 124,9,72,6 15
rect tube_h_core 132,11,56,2 11
poly tube_cap_l 120,9 126,9 126,15 120,15 8
poly tube_cap_r 194,9 200,9 200,15 194,15 8
poly light_patch 116,86 204,86 226,136 94,136 mix:7,8@0.5
rect scuff1 60,124,30,2 0
rect scuff2 210,120,24,2 0
rect scuff3 150,108,18,2 0
dots wall_crack 210,40 214,46 212,52 216,58 c8
line cable 96,26 118,14 c8
dots dust 30,60 286,52 60,30 c7`,
    cycles: [{ name: "tube", areas: ["tube_h_core"], colors: [11, 15], style: "flicker", ms: [700, 2200] }],
    loops: [],
    overlays: [{ object: "aceite", at: [168, 106] }, { object: "cartel", at: [232, 34] }]
  },
  recibidor: {
    version: 1,
    shot: "institution; an almost empty retirement-home reception waiting for inspection, bare walls, empty coat rack, a shining doorbell by the open doorway; {percha}; {timbre}; moves: nothing",
    draw: `rect ceiling 0,0,320,16 8
line ceil_edge 0,16 320,16 c0
rect wall 0,16,320,76 7
rect wall_shade_l 0,16,46,76 8
rect wall_shade_r 268,16,52,76 8
rect wall_patch1 96,22,40,10 8
rect wall_patch2 24,58,22,8 8
rect wall_patch3 282,64,26,9 8
line crack1 118,30 126,44 121,52 c0
line crack2 246,26 240,38 c0
rect skirting 0,84,320,9 8
line skirt_top 0,84 320,84 c0
rect floor_far 0,93,320,13 7
rect floor_mid 0,106,320,14 8
rect floor_near 0,120,320,16 8
line floor_line1 0,106 320,106 c0
line floor_line2 0,120 320,120 c0
line tile_a 60,93 40,136 c0
line tile_b 150,93 150,136 c0
line tile_c 240,93 262,136 c0
line tile_d 110,106 96,136 c0
line tile_e 200,106 214,136 c0
rect west_ajar 0,34,36,54 0
rect west_frame_top 0,30,40,5 8
rect west_frame_side 34,30,5,60 8
rect west_far 4,40,12,44 1
rect north_frame 166,26,60,68 8
rect north_dark 173,33,46,57 0
rect north_far 173,33,46,16 1
rect door_step 166,88,60,6 8
rect high_win 52,22,34,18 8
rect high_win_in 56,26,26,10 15
line win_bar_v 69,26 69,36 c8
line win_bar_h 56,31 82,31 c8
poly light_patch 44,120 96,120 118,136 30,136 15
rect bench_seat 56,102,88,6 8 e0
rect bench_leg_l 62,108,6,16 0
rect bench_leg_r 132,108,6,16 0
rect bench_back 56,88,6,16 8 e0
rect bench_back_r 138,88,6,16 8 e0
line bench_shadow 52,124 150,124 c0
rect plant_pot 236,112,18,12 8 e0
poly plant_leaf1 245,112 241,92 248,108 2
poly plant_leaf2 245,112 252,88 250,110 2
poly plant_leaf3 245,112 258,100 251,112 10
rect plant_pot_shade 236,112,5,12 0
rect percha_bar 238,52,58,6 8 e0
rect percha_mount_l 240,48,5,4 0
rect percha_mount_r 287,48,5,4 0
poly percha_hook1 246,58 252,58 250,66 248,66 6 e0
poly percha_hook2 264,58 270,58 268,66 266,66 6 e0
poly percha_hook3 282,58 288,58 286,66 284,66 6 e0
rect timbre 230,66,9,9 15 e0
dots timbre_dot 234,70 c8
line timbre_glint1 243,64 249,58 c15
line timbre_glint2 244,71 252,71 c15
line timbre_glint3 243,77 249,83 c15
rect notice_frame 96,36,30,20 8
rect notice_paper 99,39,24,14 15
line notice_line1 103,45 119,45 c7
line notice_line2 103,50 115,50 c7
dots dust1 160,116 176,124 210,112 128,128 c0
line wall_base_shade 0,92 320,92 c0`,
    cycles: [
      {
        name: "brillo_timbre",
        areas: ["timbre_glint1", "timbre_glint2", "timbre_glint3"],
        colors: [15, 7],
        style: "pingpong",
        ms: 700
      }
    ],
    loops: [],
    overlays: []
  },
  salon: {
    version: 1,
    shot: "institution; a solemn near-empty care-home salon, rows of chairs facing a closed office door, portraits of residents on the walls; {puerta despacho}, {radio vieja}, {inspectora}; moves: the inspectora crosses the room",
    draw: `rect ceil 0,0,320,17 8
rect cornice 0,17,320,3 0
rect wall 0,20,320,58 7
line pan_1 36,22 36,76 c8
line pan_2 108,22 108,76 c8
line pan_3 212,22 212,76 c8
line pan_4 284,22 284,76 c8
rect wains 0,62,320,15 8
line wain_top 0,62 320,62 c0
line wain_bot 0,77 320,77 c0
rect floor_far 0,77,320,20 7
rect floor_mid 0,97,320,19 8
rect floor_near 0,116,320,20 8
line tile_h1 0,97 320,97 c0
line tile_h2 0,116 320,116 c0
line tile_v1 60,136 128,77 c0
line tile_v2 130,136 148,77 c0
line tile_v3 190,136 172,77 c0
line tile_v4 262,136 194,77 c0
rect west_arch 0,30,13,48 0
poly west_arch_top 0,30 13,30 13,36 0,36 8
rect east_arch 307,30,13,48 0
poly east_arch_top 307,30 320,30 320,36 307,36 8
rect puerta_despacho_frame 141,20,38,5 8
rect puerta_despacho_postl 141,20,4,58 8
rect puerta_despacho_postr 175,20,4,58 8
rect puerta_despacho 145,25,30,53 6 e0
rect puerta_despacho_panel1 150,32,9,17 6 e0
rect puerta_despacho_panel2 161,32,9,17 6 e0
rect puerta_despacho_panel3 150,55,20,17 6 e0
dots puerta_despacho_knob 170,52 c14
rect puerta_despacho_open 145,25,30,53 0
poly puerta_despacho_open_door 145,25 126,31 126,81 145,78 6 e0
rect puerta_despacho_open_panel 130,38,8,28 8
dots puerta_despacho_open_knob 140,54 c14
rect port1_frame 50,28,26,31 14 e0
rect port1_inner 53,31,20,25 15
ellipse port1_head 63,42,4,5 8
poly port1_bust 55,56 57,49 69,49 71,56 8
rect port2_frame 244,28,26,31 14 e0
rect port2_inner 247,31,20,25 15
ellipse port2_head 257,42,4,5 8
poly port2_bust 249,56 251,49 263,49 265,56 8
ellipse clock 118,33,6,6 15 e0
line clock_h1 118,33 118,29 c0
line clock_h2 118,33 121,35 c0
poly plant_pot 268,64 294,64 290,78 272,78 6 e0
poly plant_leaf1 281,64 273,37 284,56 291,33 294,56 303,41 292,64 2 e0
ellipse lamp_glow 160,12,10,5 15
line lamp_cord 160,0 160,9 c0
ellipse lamp 160,11,6,3 14 e0
rect table_top 12,88,42,4 6 e0
line table_leg1 17,92 15,112 c0
line table_leg2 49,92 51,112 c0
rect chair_f1_back 74,84,14,13 8 e0
poly chair_f1_seat 71,100 91,100 88,96 74,96 8 e0
line chair_f1_leg1 73,100 73,106 c0
line chair_f1_leg2 89,100 89,106 c0
rect chair_f2_back 120,84,14,13 8 e0
poly chair_f2_seat 117,100 137,100 134,96 120,96 8 e0
line chair_f2_leg1 119,100 119,106 c0
line chair_f2_leg2 135,100 135,106 c0
rect chair_f3_back 188,84,14,13 8 e0
poly chair_f3_seat 185,100 205,100 202,96 188,96 8 e0
line chair_f3_leg1 187,100 187,106 c0
line chair_f3_leg2 203,100 203,106 c0
rect chair_f4_back 232,84,14,13 8 e0
poly chair_f4_seat 229,100 249,100 246,96 232,96 8 e0
line chair_f4_leg1 231,100 231,106 c0
line chair_f4_leg2 247,100 247,106 c0
rect chair_n1_back 34,99,35,27 8 e0
line chair_n1_slat 37,110 66,110 c0
poly chair_n1_seat 29,126 74,126 69,117 35,117 8 e0
line chair_n1_leg1 33,126 33,135 c0
line chair_n1_leg2 69,126 69,135 c0
rect chair_n2_back 251,99,35,27 8 e0
line chair_n2_slat 254,110 283,110 c0
poly chair_n2_seat 246,126 291,126 286,117 252,117 8 e0
line chair_n2_leg1 250,126 250,135 c0
line chair_n2_leg2 286,126 286,135 c0
rect runner 150,77,20,59 0`,
    cycles: [{ name: "lamp", areas: ["lamp_glow"], colors: [15, 7], style: "flicker", ms: [1100, 2600] }],
    loops: [],
    overlays: [{ object: "radio_vieja", at: [24, 72] }, { object: "inspectora", at: [205, 126], tall: 62 }]
  },
  comedor: {
    version: 1,
    shot: "institution; a near-empty dining hall awaiting inspection, long tables and ghost chairs; {mesas}; moves: inspectora",
    draw: `rect ceiling 0,0,320,14 8
line ceiling_edge 0,14 320,14 c0
rect wall 0,14,320,74 7
rect wall_shade 0,44,320,10 mix:8,7@0.5
rect floor_far 0,88,320,12 8
rect floor_mid 0,100,320,16 7
rect floor_near 0,116,320,20 8
line floor_l1 0,100 320,100 c0
line floor_l2 0,116 320,116 c0
rect door_n 132,26,56,62 8 e0
rect door_n_panel 140,34,40,54 6 e0
dots door_n_knoba 172,62 c7
rect door_n_top 132,26,56,6 0
poly door_e 258,52 300,58 300,88 258,88 6 e0
rect door_e_leaf 262,54,8,32 6 e0
poly door_w 20,54 62,58 62,88 20,88 6 e0
rect door_w_leaf 46,56,8,30 6 e0
rect window_1 74,24,34,30 9 e0
rect window_1_l 89,24,4,30 7
line window_1_h 74,39 108,39 c7
rect window_2 212,24,34,30 15 e0
rect window_2_l 227,24,4,30 7
line window_2_h 212,39 246,39 c7
rect table_far 118,66,84,10 6 e0
rect table_far_top 114,62,92,6 7 e0
rect table_near 60,100,200,16 6 e0
rect table_near_top 54,94,212,8 7 e0
line table_near_grain 70,104 250,104 c0
rect chair_1 84,74,10,16 6 e0
rect chair_1_back 84,66,10,8 6 e0
rect chair_2 158,74,10,16 6 e0
rect chair_2_back 158,66,10,8 6 e0
rect chair_3 226,74,10,16 6 e0
rect chair_3_back 226,66,10,8 6 e0
rect chair_4 96,116,12,18 6 e0
rect chair_4_back 96,106,12,8 6 e0
rect chair_5 214,116,12,18 6 e0
rect chair_5_back 214,106,12,8 6 e0
rect chair_6 150,120,12,16 8 e0
rect chair_6_back 150,111,12,8 8 e0
ellipse plate_1 90,99,5,2 15
ellipse plate_2 160,99,5,2 15
ellipse plate_3 228,99,5,2 7
rect plant_pot 22,66,14,12 4 e0
poly plant_leaf_1 29,66 26,46 31,62 2
poly plant_leaf_2 29,66 34,44 32,62 10
poly plant_leaf_3 29,66 22,52 28,62 10
rect lamp_cord_1 96,14,2,10 0
rect lamp_shade_1 88,24,18,6 8 e0
rect lamp_bulb_1 94,30,6,3 15
rect lamp_cord_2 226,14,2,10 0
rect lamp_shade_2 218,24,18,6 8 e0
rect lamp_bulb_2 224,30,6,3 15
ellipse lamp_glow_1 97,32,12,3 15
ellipse lamp_glow_2 227,32,12,3 15
line wall_crack 60,20 66,32 62,44 c0
line wall_crack_2 262,18 258,30 c0
dots dust_1 140,50 146,44 152,52 c7
dots dust_2 190,48 200,54 168,46 c7
rect exit_sign_n 146,18,28,6 8
dots exit_pin_n 160,21 c15
rect skirting 0,84,320,4 0
poly shadow_table 60,116 260,116 276,132 44,132 0`,
    cycles: [],
    loops: [],
    overlays: [{ object: "inspectora", at: [152, 44], tall: 52 }]
  },
  cocina: {
    version: 1,
    shot: "institution; una cocina institucional casi vacía con un fogón apagado, la {puerta almacen} cerrada al oeste y un arco al este; moves: nothing",
    draw: `rect ceil 0,0,320,12 8
rect wall 0,12,320,42 7
rect wains 0,54,320,30 8
line tile_h1 0,64 320,64 c0
line tile_h2 0,74 320,74 c0
line tile_v1 40,54 40,64 c0
line tile_v2 96,54 96,64 c0
line tile_v3 152,54 152,64 c0
line tile_v4 208,54 208,64 c0
line tile_v5 264,54 264,64 c0
line tile_v6 68,64 68,74 c0
line tile_v7 124,64 124,74 c0
line tile_v8 180,64 180,74 c0
line tile_v9 236,64 236,74 c0
line tile_v10 292,64 292,74 c0
line tile_v11 20,74 20,84 c0
line tile_v12 84,74 84,84 c0
line tile_v13 140,74 140,84 c0
line tile_v14 196,74 196,84 c0
line tile_v15 252,74 252,84 c0
line tile_v16 308,74 308,84 c0
rect floor 0,84,320,52 8
line floor_l1 0,102 320,102 c0
line floor_l2 0,122 320,122 c0
line floor_t1 60,84 40,136 c0
line floor_t2 150,84 140,136 c0
line floor_t3 240,84 252,136 c0
rect arch_shadow 262,36,44,72 0
poly arch_top 258,36 310,36 306,24 262,24 8 e0
rect arch_l 254,36,6,72 8 e0
rect arch_r 306,36,6,72 8 e0
rect win_frame 148,16,60,38 0
rect win_glass 152,20,52,30 15
line win_cross_v 178,20 178,50 c0
line win_cross_h 152,35 204,50 c0
poly light_patch 160,88 210,88 236,124 132,124 15
dots dust 172,70 186,78 197,66 168,80 c15
rect pipe 150,12,18,42 8 e0
rect stove_top 112,54,100,9 0
rect stove_body 118,63,88,47 7 e0
rect oven_door 128,74,36,28 8 e0
rect oven_glass 133,79,26,12 0
dots knobs 172,68 182,68 192,68 202,68 c15
line stove_foot1 124,110 124,118 c0
line stove_foot2 200,110 200,118 c0
rect shelf 66,46,34,4 0
poly pot 74,38 92,38 89,46 77,46 8 e0
poly leaf1 80,38 74,26 84,34 10
poly leaf2 84,38 84,22 90,34 10
poly leaf3 88,38 96,26 92,36 10
rect door_frame 14,26,58,86 0
rect puerta_almacen 19,31,48,76 8
line door_p1 25,42 61,42 c0
line door_p2 25,66 61,66 c0
line door_p3 25,92 61,92 c0
rect puerta_almacen_open 19,31,48,76 0
poly puerta_almacen_open_panel 4,40 19,31 19,107 4,96 7 e0
rect chair_back 224,64,6,34 7 e0
rect chair_seat 218,92,26,6 7 e0
line chair_leg1 222,98 222,112 c0
line chair_leg2 240,98 240,112 c0
poly sack 268,104 300,104 306,118 262,118 7 e0
line sack_tie 280,104 288,104 c0
dots crumbs 120,126 168,130 226,124 c0`,
    cycles: [],
    loops: [],
    overlays: []
  },
  despensa: {
    version: 1,
    shot: "institution; a narrow pantry under a bare bulb waits for the inspection: shelves of old tins, a wobbly chair, a dark doorway north; {latas}; moves: nothing",
    draw: `rect ceiling 0,0,320,16 8
rect wall 0,16,320,72 7
poly wall_shade_l 0,16 36,16 20,88 0,88 8
poly wall_shade_r 320,16 284,16 300,88 320,88 8
rect floor_far 0,88,320,10 7
rect floor_mid 0,98,320,18 8
rect floor_near 0,116,320,20 8
line ceiling_line 0,16 320,16 c0
line board_1 0,107 320,107 c8
line board_2 0,124 320,124 c0
line crack_1 52,28 60,44 55,60 c8
line crack_2 268,26 261,42 c8
poly corner_l 0,16 12,16 8,88 0,88 0
poly corner_r 320,16 308,16 312,88 320,88 0
rect ndoor_frame 132,30,56,58 8 e0
rect ndoor 138,36,44,52 0
poly spill 144,78 176,78 190,88 130,88 15
line ndoor_top 138,36 182,36 c15
poly wdoor 2,42 58,50 58,88 2,88 0 e0
line wdoor_frame 58,50 58,88 c8
poly edoor 318,42 262,50 262,88 318,88 0 e0
line edoor_frame 262,50 262,88 c8
line cord 160,16 160,29 c0
ellipse glow 160,36,15,9 mix:15,7@0.5
ellipse bulb 160,33,3,4 15
dots dust 148,44 172,47 160,53 c15
rect shelf_l_top 66,46,62,5 8
line shelf_l_top_edge 66,46 128,46 c7
rect shelf_l_bot 66,68,62,5 8
line shelf_l_bot_edge 66,68 128,68 c7
line shelf_l_brk_l 72,73 72,79 c0
line shelf_l_brk_r 122,73 122,79 c0
rect shelf_r_top 192,46,62,5 8
line shelf_r_top_edge 192,46 254,46 c7
rect shelf_r_bot 192,68,62,5 8
line shelf_r_bot_edge 192,68 254,68 c7
line shelf_r_brk_l 198,73 198,79 c0
line shelf_r_brk_r 248,73 248,79 c0
rect latas_1 72,36,8,10 7 e0
rect latas_2 84,38,8,8 8 e0
rect latas_3 96,33,9,13 7 e0
rect latas_4 110,37,8,9 8 e0
rect latas_5 200,36,8,10 7 e0
rect latas_6 212,38,9,8 8 e0
rect latas_7 226,34,8,12 7 e0
line latas_lid_1 72,39 80,39 c0
line latas_lid_3 96,36 105,36 c0
line latas_lid_5 200,39 208,39 c0
line latas_lid_7 226,37 234,37 c0
rect green_bottle 240,58,6,10 2 e0
rect green_neck 242,55,2,4 2
poly pool 128,96 196,96 214,110 112,110 7
poly chair_shadow 168,126 236,124 248,132 158,132 0
line chair_post_l 190,62 190,106 c0
line chair_post_r 212,62 212,106 c0
rect chair_back_top 185,60,32,6 8 e0
rect chair_back_mid 187,80,28,5 8 e0
poly chair_seat 178,102 226,100 231,111 182,113 8 e0
line chair_leg_fl 184,112 181,128 c0
line chair_leg_bl 193,112 193,124 c0
line chair_leg_br 210,111 209,123 c0
line chair_leg_fr 225,110 231,122 c0
line chair_rung 185,121 228,119 c0
line cobweb_1 284,18 312,18 c7
line cobweb_2 284,18 292,26 c7
line cobweb_3 312,18 298,27 c7
line cobweb_4 290,18 304,25 c7
dots mould 40,80 44,82 246,84 c8`,
    cycles: [],
    loops: [],
    overlays: [
      { object: "llave_despacho", at: [74, 52] },
      { object: "llave_almacen", at: [100, 52] },
      { object: "pilas", at: [206, 52] }
    ]
  },
  pasillo: {
    version: 1,
    shot: "institution; a dark, nearly empty corridor of a residence with crooked smiling portraits; {cuadros}; moves: nothing",
    draw: `rect bg 0,0,320,136 0
poly ceil 0,0 320,0 208,36 112,36 8
rect farwall 112,36,96,56 0
poly wall_l 0,0 112,36 112,92 0,136 8
poly wall_r 320,0 208,36 208,92 320,136 8
poly ceil_band 0,0 320,0 296,9 24,9 0
poly floor 0,136 320,136 208,92 112,92 8
line floor_seam1 150,92 118,136 c0
line floor_seam2 170,92 202,136 c0
line floor_seam3 118,92 56,130 c0
line floor_seam4 202,92 264,130 c0
line floor_band 78,106 242,106 c0
line skir_l 0,128 112,90 c0
line skir_r 320,128 208,90 c0
poly glow_floor 132,110 190,110 206,126 116,126 7
poly glow_ceil 138,24 182,24 192,34 128,34 7
rect fardoor 146,50,28,42 8 e7
line fardoor_mid 160,50 160,92 c0
line crack 122,58 133,55 143,64 c8
line crack2 196,44 188,56 199,60 c8
poly exw 52,40 90,50 90,96 52,110 0 e8
poly exe 230,50 268,40 268,110 230,96 0 e8
line exw_edge 52,40 90,50 c7
line exe_edge 268,40 230,50 c7
poly cuadros_f1 26,54 68,43 68,76 26,83 7 e0
poly cuadros_f1i 33,57 61,48 61,72 33,78 0
ellipse cuadros_f1h 47,60,4,5 7
poly cuadros_f1s 39,70 55,65 55,69 39,74 7
poly cuadros_f3 12,88 46,79 46,111 12,118 7 e0
poly cuadros_f3i 18,91 40,84 40,106 18,112 0
ellipse cuadros_f3h 29,97,4,4 7
poly cuadros_f3s 22,105 36,101 36,105 22,108 7
poly cuadros_f2 250,53 290,45 290,81 250,88 7 e0
poly cuadros_f2i 256,56 284,50 284,77 256,82 0
ellipse cuadros_f2h 270,62,4,4 7
poly cuadros_f2s 261,73 279,69 279,73 261,77 7
line wallpanel_l1 52,16 18,128 c0
line wallpanel_l2 84,27 62,113 c0
line wallpanel_r1 268,16 302,128 c0
line wallpanel_r2 236,27 258,113 c0
line cord 160,0 160,15 c0
ellipse lampshade 160,18,8,4 15
ellipse lampbulb 160,22,2,2 15
poly pot 272,110 292,110 288,126 276,126 7 e0
poly leaves 282,110 274,96 281,101 281,87 285,99 292,93 288,110 2
dots dust 150,60 172,48 164,74 204,66 c8`,
    cycles: [],
    loops: [],
    overlays: []
  },
  alcoba_norte: {
    version: 1,
    shot: "institution; a too-perfectly made bed in a nearly empty care-home alcoba, hard morning light, a pair of new shoes hidden under the bed; {cama}, {zapatos}, {puerta}, {ventana}; moves: the shoes glint",
    draw: `rect wall 0,0,320,74 7
rect walllow 0,58,320,16 8
rect floor 0,74,320,62 8
rect floorfar 0,74,320,8 7
line skirt 0,74 320,74 c0
rect ghostframe 146,18,26,17 7 e8
line crack1 250,28 256,36 253,44 c8
line crack2 60,34 66,40 c8
rect winframe 214,10,66,44 15 e0
line winbarv 247,12 247,52 c0
line winbarh 216,32 278,32 c0
rect winsill 210,54,76,5 8 e0
poly lightpatch 224,74 268,74 296,126 198,126 7
rect doorway 6,16,46,64 0
poly dooropen 52,20 74,30 74,86 52,76 8 e0
dots doorlatch 68,52 69,52 c15
rect lamp 152,0,18,4 8
rect headboard 88,28,12,44 8 e0
rect bedframe 96,64,152,20 8 e0
rect leg1 100,84,6,6 0
rect leg2 236,84,6,6 0
rect bedshadow 96,90,152,6 0
rect spread 96,54,152,14 15 e0
rect pillow 104,46,34,11 15 e0
line pillowc 108,51 134,51 c8
line fold1 132,56 132,67 c8
line fold2 160,56 160,67 c8
line fold3 214,56 214,67 c8
line spreadmid 96,61 248,61 c8
rect throw 168,54,38,14 2 e0
line throwa 176,56 176,66 c10
line throwb 188,56 188,66 c10
line throwc 200,56 200,66 c10
poly shoe1 146,93 156,93 159,97 143,97 0
poly shoe2 164,93 174,93 177,97 161,97 0
dots shoeglint 148,93 167,93 c15
rect chairseat 276,68,24,6 8 e0
rect chairback 276,44,6,28 8 e0
line chairleg1 280,74 280,88 c0
line chairleg2 296,74 296,88 c0
line floorboard1 20,104 130,104 c0
line floorboard2 170,112 310,112 c0
line floorboard3 40,126 240,126 c0
rect rug 118,108,84,10 7 e8
line rugline 124,113 196,113 c8`,
    cycles: [{ name: "glint", areas: ["shoeglint"], colors: [15, 7], style: "pingpong", ms: 700 }],
    loops: [],
    overlays: []
  },
  alcoba_sur: {
    version: 1,
    shot: "institution; a near-empty bedroom with a bed made too perfectly, a window and two doors; {bed} {door} {window}; moves: nothing",
    draw: `rect wall 0,0,320,74 8
rect ceiling 0,0,320,10 0
line ceiling_edge 0,10 320,10 c8
rect floor 0,74,320,62 7
rect floor_band1 0,86,320,12 8
rect floor_band2 0,100,320,10 0
line floor_line 0,74 320,74 c0
rect win 30,18,52,40 0 e0
rect win_glass 33,21,46,34 9
rect win_frame_v 53,21,4,34 8
rect win_frame_h 33,36,46,3 8
rect win_light 20,62,74,12 7
rect win_light2 30,74,56,8 15
rect door_n 128,14,44,60 0 e0
rect door_n_in 132,18,36,56 6
rect door_n_panel1 137,24,11,16 8
rect door_n_panel2 155,24,11,16 8
rect door_n_panel3 137,46,11,20 8
rect door_n_panel4 155,46,11,20 8
rect door_n_knob 163,47,3,3 15
rect door_e 238,20,56,66 0 e0
rect door_e_in 242,24,48,62 8
rect door_e_panel1 248,30,15,18 6
rect door_e_panel2 269,30,15,18 6
rect door_e_panel3 248,54,15,24 6
rect door_e_panel4 269,54,15,24 6
rect door_e_knob 252,55,3,3 15
rect bed_shadow 78,112,168,10 0
rect bed_frame 84,92,156,20 6 e0
line bed_stripe1 96,84 226,84 c8
line bed_stripe2 100,88 222,88 c8
rect pillow1 100,58,44,18 15 e0
rect pillow2 150,58,44,18 15 e0
line pillow1_crease 108,66 136,66 c7
line pillow2_crease 158,66 186,66 c7
rect blanket 88,80,144,12 1 e0
line blanket_edge 88,80 232,80 c0
line blanket_fold1 120,80 116,92 c0
line blanket_fold2 160,80 158,92 c0
poly chair 28,84 46,84 50,118 24,118 6 e0
rect chair_back 26,60,8,30 6 e0
rect chair_seat 24,92,24,7 6
line chair_leg1 28,99 26,118 c0
line chair_leg2 44,99 46,118 c0
rect plant_pot 268,96,18,14 4 e0
poly plant_leaf1 277,96 268,74 280,84 2 e0
poly plant_leaf2 277,96 288,72 284,86 10 e0
poly plant_leaf3 277,96 277,68 284,82 2 e0
rect side_table 214,84,30,8 6 e0
rect side_table_leg 224,92,8,26 6
rect lamp_base 222,78,14,6 8 e0
poly lamp_shade 218,62 240,62 236,78 222,78 14 e0
rect lamp_glow 224,54,10,6 15
line wall_crack 190,20 196,34 192,46 c0
dots dust 70,110 130,120 250,114 110,104 c8
rect baseboard 0,70,320,4 0`,
    cycles: [],
    loops: [],
    overlays: []
  },
  alcoba_fondo: {
    version: 1,
    shot: "institution; a near-empty back bedroom, bare bed, dust, a closed window; {ventana}; moves: nothing",
    draw: `rect ceiling 0,0,320,12 8
rect wall 0,12,320,78 8
line wall_seam 0,46 320,46 c0
line wall_panel_a 60,12 60,88 c0
line wall_panel_b 130,12 130,88 c0
line wall_panel_c 185,12 185,88 c0
line wall_panel_d 300,12 300,88 c0
poly peel_a 96,20 108,20 104,34 98,34 7
dots peel_b 240,58 246,66 150,30 90,64 c0
rect floor_far 0,88,320,14 7
rect floor_mid 0,102,320,14 8
rect floor_near 0,116,320,20 8
line floor_board_a 0,96 320,94 c8
line floor_board_b 0,110 320,108 c0
poly light_patch 208,92 286,92 302,116 190,116 15
poly light_patch_in 216,96 278,96 290,112 202,112 7
rect salida_oeste 0,36,30,58 0
rect salida_oeste_frame 0,34,4,60 7
rect salida_oeste_frame_top 0,34,32,4 7
rect salida_oeste_frame_side 28,36,3,56 7
line salida_oeste_step 0,94 30,92 c7
rect ventana_frame 214,18,72,56 0
rect ventana_frame_in 218,22,64,48 7
rect ventana_pane_a 222,26,26,18 mix:15,7@0.5
rect ventana_pane_b 252,26,26,18 mix:15,7@0.5
rect ventana_pane_c 222,48,26,18 mix:15,7@0.5
rect ventana_pane_d 252,48,26,18 mix:15,7@0.5
line ventana_mullion_v 250,24 250,68 c0
line ventana_mullion_h 220,46 280,46 c0
rect ventana_sill 210,74,80,5 7
dots ventana_dust 226,30 240,36 262,52 232,58 c15
rect bed_frame 18,84,116,8 0
rect mattress 22,72,108,14 7 e0
line mattress_seam 30,80 124,80 c8
poly pillow 30,64 62,64 60,74 32,74 15 e0
line bed_leg_a 24,92 24,116 c0
line bed_leg_b 128,92 128,112 c0
line bed_rail 18,100 134,98 c8
rect chair_seat 150,88,26,6 0
line chair_leg_a 152,94 152,118 c0
line chair_leg_b 174,94 174,118 c0
line chair_back 152,88 152,56 c0
line chair_back_top 152,56 172,58 c0
line chair_back_post 172,58 172,88 c0
rect plant_pot 268,96,18,14 8 e0
line plant_stem 277,96 277,74 c2
poly plant_leaf_a 277,80 262,72 268,86 2
poly plant_leaf_b 277,76 292,68 286,84 2
poly plant_leaf_c 277,72 272,58 283,68 10
dots dust_floor_a 60,108 90,120 140,106 200,124 250,110 c0
dots dust_floor_b 40,128 120,130 180,124 290,128 c8
dots dead_fly 110,88 111,88 c0
line crack_floor 90,116 104,120 118,116 c0
rect baseboard 0,84,320,5 8
line baseboard_top 0,84 320,84 c0`
  },
  bano: {
    version: 1,
    shot: "institution; a near-empty white bathroom in the Los Álamos residence before an inspection: north door, {grifos} dripping over a basin, a high frosted window, one potted plant; moves: the taps drip",
    draw: `rect wall 0,0,320,62 7
line tile_v1 20,0 20,62 c8
line tile_v2 60,0 60,62 c8
line tile_v3 100,0 100,62 c8
line tile_v4 140,0 140,62 c8
line tile_v5 180,0 180,62 c8
line tile_v6 220,0 220,62 c8
line tile_v7 260,0 260,62 c8
line tile_v8 300,0 300,62 c8
line tile_h1 0,20 320,20 c8
line tile_h2 0,42 320,42 c8
rect wainscot 0,62,320,28 8
line rail 0,62 320,62 c0
rect floor 0,90,320,46 8
rect floor_far 0,90,320,8 7
line floor_seam 0,114 320,114 c7
line floor_t1 40,90 20,136 c7
line floor_t2 150,90 150,136 c7
line floor_t3 262,90 288,136 c7
poly sunpatch 30,102 92,102 122,130 46,130 7
rect baseboard 0,86,320,4 0
rect win_frame 22,16,58,40 0
rect win_pane 27,21,48,30 15
line win_bar_v 51,21 51,51 c0
line win_bar_h 27,36 75,36 c0
line win_glare 33,26 45,40 c7
poly door_sliver 168,28 176,28 176,82 168,82 15
rect doorway 130,16,62,74 0
poly door_panel 130,18 112,28 112,84 130,90 8 e0
rect door_top 124,12,74,6 8
line crack 306,18 300,36 305,52 c8
line towel_rail 196,44 226,44 c0
rect towel 201,44,15,20 15
line towel_st1 201,51 216,51 c8
line towel_st2 201,58 216,58 c8
ellipse sink_shadow 252,120,40,4 0
rect pedestal 241,88,22,26 7
rect ped_base 229,114,46,6 7
poly basin 213,72 293,72 286,88 220,88 15 e0
line basin_shade 220,82 286,82 c8
rect ledge 224,56,66,6 8
rect grifos_spout 248,49,11,6 15 e0
rect grifos_tap_l 232,46,6,10 7 e0
rect grifos_tap_r 267,46,6,10 7 e0
rect grifos_handle_l 228,41,13,4 15 e0
rect grifos_handle_r 263,41,13,4 15 e0
rect grifos_drop_l 234,59,2,4 15
rect grifos_drop_r 269,63,2,4 15
rect mirror 230,12,48,24 7 e0
line mirror_glare 237,17 254,31 c15
ellipse plant_shadow 80,126,17,3 0
poly pot 70,108 92,108 88,124 74,124 8 e0
poly leaf_mid 80,78 86,102 74,102 2
poly leaf_left 66,88 78,103 66,104 10
poly leaf_right 95,86 84,103 96,103 2
line leaf_vein 80,84 80,101 c0`,
    cycles: [
      {
        name: "goteos",
        areas: ["grifos_drop_l", "grifos_drop_r"],
        colors: [15, 8],
        style: "blink",
        ms: 680
      }
    ],
    loops: [],
    overlays: []
  },
  despacho: {
    version: 1,
    shot: "institution; a bare director's office awaiting inspection, a desk with papers and a stamp, a long stick leaning by it, a shut roof hatch above; {palo} {sello} {puerta azotea}; moves: nothing",
    draw: `rect wall 0,0,320,80 8
line wall_seam1 0,26 320,26 c0
line wall_seam2 0,52 320,52 c0
line wall_panel1 54,0 54,80 c0
line wall_panel2 262,0 262,80 c0
rect wainscot 0,62,320,18 7
line wainscot_top 0,62 320,62 c0
dots wall_marks 30,14 88,40 180,18 236,44 292,12 130,34 c0
rect floor_far 0,80,320,12 7
rect floor_mid 0,92,320,20 8
rect floor_near 0,112,320,24 8
line floor_band1 0,92 320,92 c0
line floor_band2 0,112 320,112 c0
dots floor_grain 40,104 120,120 200,100 280,126 90,128 240,116 c0
rect hatch_frame 138,6,46,32 7 e0
rect hatch_door 142,10,38,24 8 e0
line hatch_cross1 142,10 180,34 c0
line hatch_cross2 180,10 142,34 c0
rect hatch_handle 156,20,9,4 0
rect window_frame 22,14,52,40 7 e0
rect window_pane1 26,18,20,14 15
rect window_pane2 50,18,20,14 15
rect window_pane3 26,36,20,14 15
rect window_pane4 50,36,20,14 15
line window_mullion_v 48,18 48,50 c0
line window_mullion_h 26,33 70,33 c0
poly light_patch 30,80 96,80 128,112 8,112 7
rect desk_top 96,64,118,10 7 e0
rect desk_front 100,74,110,40 8 e0
line desk_edge 96,64 214,64 c0
rect desk_drawer1 108,80,38,10 7
rect desk_drawer2 108,94,38,10 7
rect desk_drawer3 108,108,38,8 7
dots drawer_knobs 126,85 126,99 126,112 c0
rect desk_side 156,74,54,40 7 e0
poly paper1 112,58 136,57 138,62 113,63 15
poly paper2 146,60 168,59 169,64 147,65 15
poly paper3 122,51 138,50 139,54 123,55 15
rect sello_base 176,54,12,8 0 e7
rect sello_top 179,48,6,7 7 e0
line sello_knob 182,44 182,48 c0
ellipse sello_cap 182,43,3,2 7
line palo 226,34 210,78 c0
line palo_hi 227,36 212,74 c7
rect chair_back 236,44,18,26 8 e0
rect chair_seat 230,70,30,8 7 e0
line chair_leg1 234,78 230,100 c0
line chair_leg2 256,78 262,100 c0
rect plant_pot 288,72,18,14 7 e0
poly plant_leaf1 297,72 288,44 300,58 302,38 306,58 314,46 305,72 2 e0
line plant_vein 297,66 297,46 c0
line web1 0,0 34,26 c7
line web2 0,18 26,10 c7
line web3 0,0 20,0 c7
line web4 12,0 0,12 c7
dots dust1 60,40 150,30 210,52 100,44 260,64 40,66 190,24 c7
dots dust2 84,86 170,96 232,88 130,122 66,118 c0
poly shadow_desk 96,114 214,114 236,128 80,128 0
rect door_east 286,26,30,54 7 e0
rect door_east_in 290,30,22,46 8
rect door_east_knob 296,52,4,4 0
rect baseboard 0,74,320,4 0
dots cobweb2 318,0 310,8 304,14 314,10 306,4 c7`,
    cycles: [],
    loops: [],
    overlays: [
      { object: "listado", at: [112, 44] },
      { object: "acta_real", at: [148, 44] },
      { object: "inspectora", at: [210, 122], tall: 58 }
    ]
  },
  archivo: {
    version: 1,
    shot: "institution; un archivo vacío de la residencia Los Álamos, con {carpetas} en estanterías y el paso oeste al despacho; moves: nothing",
    draw: `rect ceiling 0,0,320,14 8
rect wall 0,14,320,74 7
rect wallshade 0,70,320,18 8
rect floor1 0,88,320,16 8
rect floor2 0,104,320,14 8
rect floor3 0,118,320,18 0
dots floormarks 30,112 90,124 150,110 210,126 280,114 c7
rect exit_west 0,34,34,54 1
poly exit_west_door 20,32 34,38 34,88 20,86 8 e0
rect exit_frame 0,30,4,62 0
rect lamp 150,8,60,5 15
line lampwire 180,0 180,8 c0
ellipse lampglow 180,16,40,6 15
rect shelf_right 210,40,108,8 8
rect shelf_right2 210,66,108,8 8
rect shelf_leg1 214,48,5,40 0
rect shelf_leg2 300,48,5,40 0
rect carpeta_1 220,26,10,14 8 e0
rect carpeta_2 233,28,9,12 7 e0
rect carpeta_3 245,25,11,15 8 e0
rect carpeta_4 259,29,8,11 7 e0
rect carpeta_5 270,26,10,14 10 e0
rect carpeta_6 283,28,9,12 8 e0
rect carpeta_7 294,27,10,13 7 e0
rect carpeta_8 222,52,11,14 7 e0
rect carpeta_9 236,54,9,12 8 e0
rect carpeta_10 248,51,10,15 7 e0
rect carpeta_11 261,53,12,13 8 e0
rect carpeta_12 276,52,9,14 7 e0
rect carpeta_13 288,54,10,12 8 e0
rect filing_cabinet 60,44,56,44 8 e0
rect filing_cabinet_top 60,44,56,6 7
rect filing_drawer1 66,56,44,12 7
rect filing_drawer2 66,72,44,12 7
rect drawer_handle1 84,61,8,2 0
rect drawer_handle2 84,77,8,2 0
line crack 96,44 100,58 97,70 c0
poly papers 140,96 176,98 172,104 144,103 7 e0
line paperlines 148,99 166,100 c8
rect chair_seat 118,84,22,6 0
rect chair_back 118,58,5,28 0
rect chair_leg1 120,90,4,18 0
rect chair_leg2 134,90,4,18 0
dots dust 70,24 130,30 190,22 250,18 110,44 c8
rect window 150,26,30,24 1 e0
rect window_bar1 163,26,3,24 0
rect window_bar2 150,37,30,3 0`,
    cycles: [{ name: "fluorescente", areas: ["lamp"], colors: [15, 7], style: "flicker", ms: [600, 2200] }],
    loops: [],
    overlays: []
  },
  azotea: {
    version: 1,
    shot: "noon; una azotea casi vacía con {ropa} tendida y {antena}, el pueblo abajo; moves: nothing",
    draw: `rect sky 0,0,320,30 9
rect sky_low 0,30,320,24 11
rect horizon 0,54,320,16 15
poly village_a 0,64 18,52 36,64 6 e0
rect village_b 24,58,26,12 12 e0
poly village_c 44,64 62,50 80,64 7 e0
rect village_d 76,60,20,10 12 e0
poly village_e 92,64 108,54 124,64 6 e0
rect village_f 118,59,24,11 7 e0
poly village_g 138,64 156,51 174,64 12 e0
rect village_h 168,60,22,10 12 e0
poly village_i 186,64 204,53 222,64 6 e0
rect village_j 216,59,26,11 7 e0
poly village_k 238,64 256,52 274,64 12 e0
rect village_l 268,60,22,10 12 e0
poly village_m 286,64 302,55 320,64 6 e0
dots birds 84,26 118,18 236,30 c1
rect parapet_top 0,66,320,5 14 e0
rect parapet_face 0,71,320,7 6
rect parapet_shade 0,74,320,4 8
rect floor_far 0,78,320,14 12
rect floor_mid 0,92,320,20 12
rect floor_near 0,112,320,24 12
line tile_a 0,92 320,92 c6
line tile_b 0,112 320,112 c6
line tile_c1 36,78 20,136 c6
line tile_c2 96,78 88,136 c6
line tile_c3 160,78 160,136 c6
line tile_c4 224,78 232,136 c6
line tile_c5 288,78 304,136 c6
poly shadow_line 30,112 210,100 232,108 52,124 0
poly shadow_antenna 262,96 284,92 300,100 276,106 0
rect trapa 138,108,46,12 6 e0
rect trapa_inner 144,111,34,6 0
rect trapa_plank 144,113,34,1 8
line trapa_edge 138,109 184,109 c14
rect pole_left 38,58,5,56 6 e0
rect pole_left_top 36,54,9,5 14
rect pole_right 218,62,5,50 6 e0
rect pole_right_top 216,58,9,5 14
line rope 42,60 130,66 224,64 c0
poly cloth_sheet 66,62 96,63 96,92 66,91 15 e0
line cloth_sheet_fold 74,64 74,89 c7
line cloth_sheet_fold2 86,64 86,90 c7
poly cloth_shirt 118,64 142,64 146,74 140,76 140,88 120,88 120,76 114,74 15 e1
poly cloth_trouser 164,66 186,66 186,86 176,86 176,74 174,74 174,86 164,86 11 e1
poly cloth_towel 196,64 214,64 214,80 196,79 13 e1
rect antenna_base 268,72,12,5 8 e0
line antenna_mast 274,72 273,34 c8
line antenna_bend 273,34 284,24 c8
line antenna_cross1 262,46 284,44 c8
line antenna_cross2 264,56 282,54 c8
dots antenna_tip 284,23 285,22 c0
line antenna_wire 273,40 316,58 c0
poly plant_pot 22,120 42,120 38,132 26,132 4 e0
poly plant_a 28,120 32,104 36,120 10 e0
poly plant_b 22,120 26,110 32,120 2 e0
poly plant_c 34,120 40,108 42,120 10 e0
rect crate 292,116,22,16 6 e0
line crate_slat 292,122 314,122 c0
line crate_slat2 292,128 314,128 c0
dots tile_marks 60,124 140,118 210,126 250,102 c6
dots tile_marks2 110,104 170,122 30,100 c6`,
    cycles: [],
    loops: [],
    overlays: []
  },
  lavanderia: {
    version: 1,
    shot: "institution; a bare laundry room awaiting inspection, work table with a sack of talc, west doorway to the oratory; {polvos}; a flickering fluorescent tube; moves: the tube's light",
    draw: `rect wall 0,0,320,90 7
line tile_h1 0,30 320,30 c8
line tile_h2 0,58 320,58 c8
line tile_v1 40,0 40,30 c8
line tile_v2 110,0 110,30 c8
line tile_v3 180,0 180,30 c8
line tile_v4 250,0 250,30 c8
line tile_v5 75,30 75,58 c8
line tile_v6 150,30 150,58 c8
line tile_v7 225,30 225,58 c8
line tile_v8 300,30 300,58 c8
line tile_v9 30,58 30,90 c8
line tile_v10 130,58 130,90 c8
line tile_v11 230,58 230,90 c8
rect floor 0,90,320,46 8
rect floor_far 0,90,320,10 7
rect floor_mid 0,104,320,14 8
rect floor_near 0,120,320,16 0
rect skirting 0,85,320,5 0
rect tube 118,5,84,6 15
rect tube_base 112,3,96,2 8
rect win_frame 236,14,58,44 0
rect win_glass 239,17,52,38 15
line win_cross_v 265,17 265,55 c0
line win_cross_h 239,36 291,36 c0
rect win_sill 232,58,66,5 8
poly light_patch 206,96 296,96 314,132 176,132 7
rect doorway_hole 8,24,56,62 0
rect door_frame_l 4,20,6,70 8
rect door_frame_r 62,20,6,70 8
rect door_frame_t 4,18,64,6 8
poly door_spill 10,86 62,86 74,116 2,116 7
rect pipe_h 0,12,118,4 8
line pipe_joint1 30,12 30,16 c0
line pipe_joint2 78,12 78,16 c0
rect sink_basin 74,52,46,12 7 e0
rect sink_inner 78,54,38,5 8
rect sink_ped 88,64,18,26 7
rect sink_foot 78,90,38,5 8
line tap_l 84,52 84,44 c0
line tap_r 110,52 110,44 c0
rect tap_bar 80,42,14,4 8
rect tap_bar2 106,42,14,4 8
rect bucket 66,100,22,18 2 e0
rect bucket_rim 63,97,28,5 10
rect table_top 138,70,118,9 8 e0
rect table_edge 138,77,118,3 0
rect table_leg_l 146,80,9,38 8
rect table_leg_r 240,80,9,38 8
rect table_shelf 150,102,96,4 7
poly polvos 176,70 179,50 188,43 205,43 213,51 216,70 15 e0
poly polvos_shade 205,43 213,51 216,70 200,70 203,50 198,43 7
line polvos_cinch 183,52 209,52 c0
dots powder_spill 168,66 224,68 236,74 c15
line table_crack 160,74 190,74 c0
rect chair 268,88,26,6 8 e0
rect chair_leg1 270,94,5,26 8
rect chair_leg2 288,94,5,26 8
rect chair_back 286,66,5,26 8
rect chair_backtop 268,64,24,5 8 e0
line cord_a 96,90 108,86 c0
dots dust 120,40 150,26 210,22 60,48 c7
rect crate 20,108,34,20 6
rect crate_lid 18,103,38,6 7
line crate_x1 22,112 52,124 c0
line crate_x2 52,112 22,124 c0`,
    cycles: [{ name: "tubo", areas: ["tube"], colors: [15, 7], style: "flicker", ms: [700, 2100] }],
    loops: [],
    overlays: []
  },
  oratorio: {
    version: 1,
    shot: "institution; a small empty oratory with unlit candles; {velas}; moves: nothing",
    draw: `rect ceiling 0,0,320,12 8
rect wall 0,12,320,64 7
rect wall_low 0,52,320,24 8
rect floor_far 0,76,320,16 7
rect floor_mid 0,92,320,20 8
rect floor_near 0,112,320,24 8
line wall_seam 0,52 320,52 c0
line floor_seam1 0,92 320,92 c0
line floor_seam2 0,112 320,112 c0
poly win_arch 44,18 76,18 84,28 84,50 36,50 36,28 40,22 44,18 15 e0
rect win_pane 42,24,36,24 mix:15,7@0.5
line win_bar_v 60,24 60,48 c0
line win_bar_h 42,36 78,36 c0
poly light_patch 30,96 92,96 116,116 12,116 7
rect niche 128,22,64,10 8
rect altar 122,54,76,22 8
rect altar_top 116,48,88,8 7 e0
rect altar_front 128,62,64,14 7
line altar_line 128,69 192,69 c8
rect velas_1 138,40,4,9 15
rect velas_2 152,36,4,13 15
rect velas_3 166,42,4,7 15
rect velas_4 180,38,4,11 15
rect velas 128,46,64,3 7
dots velas_wicks 140,39 154,35 168,41 182,37 c0
line tray 132,49 188,49 c0
poly bench_l 8,104 96,104 104,118 0,118 8 e0
rect bench_l_seat 10,100,88,5 7
poly bench_r 224,104 312,104 320,118 216,118 8 e0
rect bench_r_seat 226,100,88,5 7
rect bench_l_leg 18,118,6,10 8
rect bench_l_leg2 84,118,6,10 8
rect bench_r_leg 232,118,6,10 8
rect bench_r_leg2 300,118,6,10 8
rect plant_pot 268,84,16,14 8 e0
poly plant_leaf1 276,84 268,64 278,80 10
poly plant_leaf2 276,84 282,60 284,80 2
poly plant_leaf3 276,84 296,66 288,82 10
poly plant_leaf4 276,84 258,70 270,82 2
rect door_way 236,20,60,56 8
rect door_way_dark 242,26,48,50 0
line door_way_edge 236,20 296,20 c0
dots floor_marks 60,100 150,104 250,96 110,124 200,128 30,124 c8
dots floor_marks2 90,108 170,120 280,116 130,96 c7
line crack 140,120 168,124 c8
line crack2 168,124 176,130 c8`,
    cycles: [],
    loops: [],
    overlays: []
  },
  almacen: {
    version: 1,
    shot: "institution; a near-empty storage room in the old people's home, bulb hanging, dead things stacked, dark open doorway to the east for the kitchen; {radio vieja} on the crate, {abrigos} on the hooks; moves: nothing",
    draw: `rect ceiling 0,0,320,12 0
rect wall 0,12,320,80 8
poly wall_shade_l 0,12 34,12 18,92 0,92 0
poly wall_shade_r 320,12 292,12 306,92 320,92 0
rect wainscot 0,60,320,4 0
poly peel_1 40,20 66,18 70,34 44,36 7
poly peel_2 168,44 196,42 198,54 170,56 7
poly peel_3 236,18 258,20 256,32 238,31 8
line crack_1 120,16 132,34 126,52 c0
line crack_2 214,40 226,56 222,70 c0
rect shelf 16,40,96,5 7 e0
rect shelf_bracket_l 26,45,5,8 7
rect shelf_bracket_r 92,45,5,8 7
rect box_a 24,24,22,16 8 e0
rect box_b 52,28,18,12 7 e0
rect box_c 74,22,26,18 8 e0
line crate_line_1 26,32 44,32 c0
line box_line_1 76,31 98,31 c0
line coat_rail 130,26 206,26 c0
dots rail_hooks 140,25 158,25 176,25 194,25 c0
line bulb_cord 210,12 210,22 c0
ellipse bulb_glow 210,25,12,8 mix:15,8@0.5
ellipse bulb 210,24,5,5 15
rect door_frame 240,26,72,66 7 e0
rect door_dark 245,31,62,61 0
poly door_ajar 303,30 318,38 318,90 303,86 8 e0
line door_edge 303,30 303,86 c0
rect floor_far 0,92,320,14 7
rect floor_mid 0,106,320,14 8
rect floor_near 0,120,320,16 8
poly light_pool 158,94 268,94 296,134 122,134 7
line floorboard_1 0,113 320,113 c0
line floorboard_2 0,126 320,126 c0
line floorboard_3 30,100 130,100 c8
line floorboard_4 190,99 300,99 c8
rect crate_big 18,94,76,42 8 e0
line crate_plank_1 18,108 94,108 c0
line crate_plank_2 18,122 94,122 c0
line crate_cross_a 18,94 94,136 c0
line crate_cross_b 94,94 18,136 c0
rect crate_small 102,106,38,30 7 e0
line crate_small_line 102,120 140,120 c0
poly chair_back 150,58 158,58 160,92 152,92 0
poly chair_seat 140,92 172,92 176,100 136,100 0
line chair_leg_l 142,100 138,120 c0
line chair_leg_r 172,100 176,120 c0
line chair_leg_mid 157,100 157,118 c0
poly pile_left 108,78 128,66 146,80 146,92 108,92 8
line pile_mark 116,84 140,84 c7
poly plant_pot 282,74 302,74 298,92 286,92 8 e0
poly leaf_1 292,74 286,56 290,54 296,72 2
poly leaf_2 292,74 298,54 303,57 296,74 2
poly leaf_3 292,74 291,48 296,48 296,74 10
dots wall_nails 60,14 100,14 180,14 260,14 c0
dots dust_motes 200,34 222,30 214,44 190,40 c7
rect dead_radio_shadow 30,132,60,3 0
line skirting 0,90 320,90 c0`,
    cycles: [{ name: "bulb", areas: ["bulb"], colors: [15, 7], style: "flicker", ms: [700, 1800] }],
    loops: [],
    overlays: [{ object: "radio_vieja", at: [30, 74] }, { object: "abrigos", at: [142, 28] }]
  },
  jardin: {
    version: 1,
    shot: "institution; a dry garden, a white plastic chair facing the {tapia}, doorway east, pale morning sun; moves: nothing",
    draw: `rect sky 0,0,320,44 7
rect sky_band 0,36,320,10 8
ellipse sun 66,14,10,10 15
poly hill_far 0,40 60,32 130,40 200,34 320,42 320,48 0,48 8
rect ground_far 0,44,320,24 8
rect ground_mid 0,68,320,30 8
rect ground_near 0,98,320,38 8
line ground_step1 0,68 320,68 c0
line ground_step2 0,98 320,98 c0
rect tapia 24,22,236,44 7
rect tapia_cap 20,18,244,6 15
rect tapia_side 236,22,24,44 8
line tapia_top 20,18 264,18 c0
line tapia_base 24,64 260,64 c0
line tapia_m1 24,36 236,36 c8
line tapia_m2 24,50 236,50 c8
line tapia_v1 70,24 66,36 c8
line tapia_v2 120,36 124,50 c8
line tapia_v3 168,24 164,36 c8
line tapia_v4 212,36 216,50 c8
line tapia_v5 96,50 92,62 c8
line tapia_v6 190,50 194,62 c8
rect doorway 268,26,40,40 0
rect doorway_frame 264,22,6,44 8
rect doorway_frame2 302,22,6,44 8
rect doorway_floor 268,60,40,6 8
poly bush 44,52 52,40 60,50 66,44 72,54 66,60 50,60 2 e0
line bush_twig1 54,52 50,44 c0
line bush_twig2 60,54 64,46 c0
poly tuft1 30,116 33,106 36,116 0
poly tuft2 96,124 99,114 102,124 0
poly tuft3 218,120 221,110 224,120 0
poly tuft4 286,128 289,118 292,128 0
line tuft_a 33,110 31,104 c0
line tuft_b 99,118 101,112 c0
line tuft_c 221,114 219,108 c0
poly shadow 128,116 196,116 210,126 114,126 0
rect chair_leg_l 138,96,6,20 7
rect chair_leg_r 176,96,6,20 7
poly chair_back 136,56 184,56 188,100 132,100 15 e0
rect chair_back_shade 136,88,52,12 7
rect chair_slot1 146,66,8,22 8
rect chair_slot2 160,66,8,22 8
rect chair_slot3 174,66,8,22 8
poly chair_seat 130,100 190,100 196,112 124,112 7 e0
rect chair_seat_lit 130,100,60,4 15
rect chair_leg_front_l 130,112,6,12 8
rect chair_leg_front_r 186,112,6,12 8
line chair_edge 132,56 188,56 c0
rect stain1 40,84,18,3 8
rect stain2 236,92,22,3 8
rect stain3 150,130,40,2 8
dots pebble1 60,128 61,129 c7
dots pebble2 250,108 251,109 c7
dots pebble3 110,140 111,141 c7
rect patch_sun 80,74,90,8 mix:7,8@0.5
line crack1 26,88 70,92 96,88 c0
line crack2 200,80 236,84 268,80 c0`,
    cycles: [],
    loops: [],
    overlays: []
  }
};

export const endings = {
  dar_el_acta: {
    version: 1,
    shot: "institution; a lone figure standing small and dark between silent chair rows in the empty Los Álamos salon, portraits smiling down, new shoes shining; moves: the old radio's dial light flickers",
    draw: `rect ceil 0,0,320,10 0
rect ceilband 0,10,320,2 8
rect wall 0,12,320,74 8
rect wallband 56,26,96,9 7
rect floorfar 0,86,320,8 7
rect floor 0,94,320,42 8
rect base 0,84,320,3 0
poly flight 26,86 148,86 206,134 66,134 7
rect winframe 12,20,44,38 0
rect winglass 16,24,36,30 15
line winbar_v 34,24 34,54 c0
line winbar_h 16,39 52,39 c0
rect frame_a 80,24,36,32 0
rect inner_a 84,28,28,24 8
ellipse head_a 98,37,6,6 7
poly shoulders_a 88,52 108,52 104,44 92,44 7
line smile_a 95,40 101,40 c0
rect frame_b 142,20,46,40 0
rect inner_b 146,24,38,32 8
ellipse head_b 165,34,7,7 7
poly shoulders_b 153,56 177,56 173,46 157,46 7
dots eyes_b 162,32 168,32 c0
line smile_b 162,37 168,37 c0
rect frame_c 214,27,30,26 0
rect inner_c 218,31,22,18 8
ellipse head_c 229,37,5,5 7
poly shoulders_c 221,49 237,49 234,43 224,43 7
line smile_c 226,39 232,39 c0
rect doorframe 262,14,52,72 0
rect door 267,19,42,67 8
line doorpanel1 271,36 305,36 c0
line doorpanel2 271,58 305,58 c0
dots knob 300,51 c15
line fl1 16,124 44,124 c0
line fl2 190,120 224,120 c0
line fl3 118,131 152,131 c0
ellipse sh_chairl 69,124,26,3 0
ellipse sh_chairr 222,122,24,3 0
ellipse sh_fig 141,124,20,3 0
rect fc1b 30,74,9,9 8
rect fc1s 29,83,11,2 8
rect fc2b 74,74,9,9 8
rect fc2s 73,83,11,2 8
rect fc3b 118,74,9,9 8
rect fc3s 117,83,11,2 8
rect fc4b 162,74,9,9 8
rect fc4s 161,83,11,2 8
rect fc5b 206,74,9,9 8
rect fc5s 205,83,11,2 8
rect chair_l_back 56,88,26,18 0
ellipse chair_l_top 69,88,13,4 0
rect chair_l_seat 52,104,34,6 0
rect chair_l_leg1 54,110,4,13 0
rect chair_l_leg2 80,110,4,13 0
rect chair_r_back 210,90,24,16 0
ellipse chair_r_top 222,90,12,4 0
rect chair_r_seat 206,104,32,6 0
rect chair_r_leg1 208,110,4,12 0
rect chair_r_leg2 232,110,4,12 0
rect table 8,96,28,4 0
rect table_leg1 10,100,3,18 0
rect table_leg2 31,100,3,18 0
rect radio 10,82,22,14 8 e0
line radio_ant 27,82 34,70 c0
ellipse radio_dial 20,89,4,4 15
dots radio_spk 25,87 25,90 25,93 c0
poly pot 248,112 262,112 260,124 250,124 7
poly leaf1 255,112 247,88 253,90 258,110 2
poly leaf2 255,112 259,84 263,92 259,112 10
poly leaf3 258,113 269,97 266,103 259,114 2
ellipse p_head 141,60,6,6 0 e7
poly p_coat 131,70 151,70 155,100 127,100 0 e7
poly p_arml 132,72 126,93 131,95 137,74 0
poly p_armr 150,72 157,92 152,94 146,74 0
poly p_legl 132,100 139,100 138,118 132,118 0
poly p_legr 145,100 152,100 152,118 146,118 0
ellipse p_shoel 133,120,6,2 15
ellipse p_shoer 151,120,6,2 15`,
    cycles: [{ name: "radio", areas: ["radio_dial"], colors: [15, 7], style: "flicker", ms: [500, 1600] }]
  },
  decir_la_verdad: {
    version: 1,
    shot: "institution; an inspector in a near-empty solemn salon closes the truthful folder while her client stands small; moves: the old radio's green dial flickers",
    draw: `rect wall 0,0,320,86 8
rect lit_wall 104,8,96,78 7
rect cornice 0,0,320,5 0
line cornice_line 0,7 320,7 c0
rect floor_far 0,86,320,20 7
rect floor_near 0,106,320,30 8
poly light_pool 34,94 118,94 150,122 8,122 15
rect portrait_1 116,16,22,28 0
rect p1_in 118,18,18,24 8
ellipse p1_face 127,27,5,6 15
line p1_smile 124,31 130,31 c0
poly p1_body 121,40 133,40 135,42 119,42 15
rect portrait_2 146,12,26,32 0
rect p2_in 148,14,22,28 8
ellipse p2_face 159,24,6,6 15
line p2_smile 155,28 163,28 c0
poly p2_body 152,37 166,37 168,42 150,42 15
rect portrait_3 180,18,20,25 0
rect p3_in 182,20,16,21 7
ellipse p3_face 190,28,4,5 15
line p3_smile 188,31 193,31 c0
rect door_frame 240,18,58,88 7
rect doorway 245,23,48,83 0
rect door_open 249,27,20,75 8
line door_edge 269,25 269,106 c7
line wall_crack 40,30 52,40 48,52 c0
line wall_crack2 300,44 308,56 304,66 c0
rect chair_far_back 96,66,14,12 0
rect chair_far_seat 94,78,18,4 0
line chair_far_leg1 96,82 96,92 c0
line chair_far_leg2 110,82 110,92 c0
rect chair_mid_back 138,74,17,14 0
rect chair_mid_seat 136,88,21,5 0
line chair_mid_leg1 139,93 139,104 c0
line chair_mid_leg2 155,93 155,104 c0
rect chair_right_back 60,74,17,14 0
rect chair_right_seat 58,88,21,5 0
line chair_right_leg1 61,93 61,104 c0
line chair_right_leg2 77,93 77,104 c0
rect sideboard 196,94,46,22 8 e0
line sideboard_line 196,103 242,103 c0
rect radio 206,82,22,12 0 e0
line radio_ant 222,82 229,70 c0
dots dial 211,88 216,88 221,88 c10
rect insp_leg_l 149,102,5,17 0
rect insp_leg_r 160,102,5,17 0
poly insp_coat 144,68 170,68 175,104 139,104 0
poly insp_arm_l 144,70 137,92 143,95 150,72 0
poly insp_arm_r 168,70 176,84 171,88 162,74 0
rect folder 162,82,15,9 15 e0
line folder_line 162,86 177,86 c0
ellipse insp_head 157,58,7,8 0
ellipse insp_bun 163,53,3,3 0
poly collar 152,66 162,66 157,71 152,66 15
poly player_shoulders 0,136 0,117 20,111 52,111 68,121 68,136 0
ellipse player_head 34,116,11,10 0
line floor_board1 20,118 120,112 c8
line floor_board2 150,126 300,120 c0
dots dust1 70,60 96,48 210,58 c7`,
    cycles: [{ name: "radio_dial", areas: ["dial"], colors: [10, 2], style: "flicker", ms: [500, 1700] }]
  }
};

export const cover = {
  shot: "an institution corridor; institution palette; a pair of new shiny shoes waiting before the far door of Los Álamos, small empty hall behind them; who will notice the shoes before the inspector does?; moves: the bare bulb flickers, the shoe glints catch the light, a moth circles the bulb",
  draw: `rect wall 0,120,480,132 8
line wall_seam_l 92,120 92,252 c0
line wall_seam_r 388,120 388,252 c0
rect chair_rail 0,246,480,6 7
rect floor_far 0,280,480,44 7
rect floor_near 0,324,480,146 8
line floor_seam1 0,352 480,352 c0
line floor_seam2 60,398 200,398 c0
line floor_seam3 280,398 420,398 c0
rect door_frame 206,150,68,140 7
rect door 214,158,52,132 0
rect door_glass 226,176,28,22 15
line door_glass_bar 240,176 240,198 c0
dots door_knob 258,236 259,236 c7
poly frame_left 96,158 150,150 154,206 100,214 7 e0
poly frame_left_inner 103,166 143,159 146,200 106,207 0
poly frame_right 330,150 384,158 380,214 326,206 7 e0
poly frame_right_inner 337,159 377,166 373,207 333,200 0
line coat_rail 36,168 108,168 c0
poly coat_1 44,168 74,168 78,232 40,232 0 e7
poly coat_2 72,168 102,168 106,224 68,224 0 e7
line coat_rail2 372,168 444,168 c0
poly coat_3 380,168 410,168 414,228 376,228 0 e7
poly coat_4 408,168 438,168 442,220 404,220 0 e7
rect plant_pot 356,238,26,20 7 e0
poly plant_leaves 369,238 358,206 368,214 372,196 378,214 388,204 381,238 10
line cord 240,120 240,148 c0
ellipse bulb 240,156,8,10 15
rect shoe_shadow_l 152,272,96,10 0
rect shoe_shadow_r 240,272,96,10 0
poly shoe_l 156,238 214,232 232,244 240,260 236,272 158,272 152,254 6 e0
poly shoe_r 244,254 252,244 272,232 330,238 332,254 326,272 248,272 6 e0
poly shoe_l_top 162,240 212,235 224,244 164,250 8
poly shoe_r_top 258,244 276,235 322,240 322,250 262,250 8
rect sole_l 154,266,84,7 0
rect sole_r 246,266,84,7 0
ellipse glint_l 186,248,10,3 15
ellipse glint_r 300,248,10,3 15
line toe_l 168,262 226,262 c8
line toe_r 258,262 316,262 c8
dots floor_tiles 120,368 200,368 280,368 360,368 160,420 240,420 320,420 c0
rect baseboard 0,268,480,8 0`,
  cycles: [
    { name: "bulb", areas: ["bulb"], colors: [15, 7], style: "flicker", ms: [500, 1300] },
    { name: "shoe_glint", areas: ["glint_l", "glint_r"], colors: [15, 7], style: "pingpong", ms: 650 }
  ],
  loops: [
    {
      name: "moth",
      at: [252, 132],
      frames: [
        ["f...f", ".f7f.", "..f.."],
        [".f.f.", "..7..", ".f.f."],
        ["f...f", ".f7f.", "..f.."],
        [".ff..", "..7.f", "....."]
      ],
      style: "random",
      ms: 320
    }
  ],
  titleAt: "top"
};

export const boxart = {
  shot: "an empty care-home hall awaiting inspection; institution palette; one huge pair of shiny new shoes before a tiny caretaker dwarfed by a towering shut door; will anyone say the house is empty?",
  draw: `rect wall 0,0,480,205 8
rect ceil 0,0,480,14 0
rect wainscot 0,150,480,55 7
line rail 0,150 480,150 c0
line seam1 60,20 60,150 c8
line seam2 130,20 130,150 c8
line seam3 350,20 350,150 c8
line seam4 420,20 420,150 c8
rect floor_far 0,205,480,28 7
rect floor_mid 0,233,480,32 8
rect floor_near 0,265,480,40 8
line floorline1 0,233 480,233 c0
line floorline2 0,265 480,265 c0
poly door_frame 196,205 196,84 214,50 266,50 284,84 284,205 7 e0
poly door 206,205 206,88 222,62 258,62 274,88 274,205 0
line door_plank1 226,88 226,205 c8
line door_plank2 240,74 240,205 c8
line door_plank3 254,88 254,205 c8
poly door_panel_top 222,96 258,96 258,128 222,128 8
poly door_panel_bot 222,140 258,140 258,186 222,186 8
ellipse knob 262,150,3,3 7
ellipse tiny_head 240,104,5,5 0
poly tiny_body 240,110 232,132 232,158 248,158 248,132 0
poly tiny_legs 233,158 233,178 239,178 239,158 0
poly tiny_legs2 241,158 241,178 247,178 247,158 0
line tiny_arm 233,124 226,142 c0
line tiny_arm2 247,124 254,142 c0
line coat_rail 28,88 158,84 c0
rect hook1 44,84,4,6 0
rect hook2 88,82,4,6 0
rect hook3 132,82,4,6 0
poly coat1 34,92 58,92 62,150 30,150 0
poly coat1_hem 30,150 62,150 58,160 34,160 8
poly coat2 76,90 102,90 106,146 72,146 0
poly coat2_hem 72,146 106,146 102,156 76,156 8
poly coat3 120,90 144,90 150,140 116,140 0
poly coat3_hem 116,140 150,140 146,150 120,150 8
ellipse hat 88,74,12,5 0
rect hat_top 78,58,20,16 0
poly pic1 166,60 206,56 208,96 168,100 7 e0
poly pic1_in 172,66 200,63 202,90 174,93 0
poly pic2 284,58 322,62 320,100 282,94 7 e0
poly pic2_in 290,64 316,68 314,94 288,90 0
line pic2_tilt 296,74 310,86 c7
rect table_top 300,176,160,9 0
rect table_leg1 310,185,10,20 0
rect table_leg2 442,185,10,20 0
rect radio 330,152,34,22 0
ellipse radio_dial 340,163,5,5 8
rect radio_slot 350,160,10,3 7
line antenna 356,152 372,128 c0
rect pot 402,164,16,12 2
poly leaf1 410,164 400,146 412,158 0
poly leaf2 410,164 410,140 418,158 0
poly leaf3 410,164 422,148 418,160 0
rect table_left 8,182,108,9 0
rect tleg1 16,191,9,14 0
rect tleg2 96,191,9,14 0
rect books 30,170,14,6 7
rect books2 46,166,10,10 8
rect books3 58,172,18,4 7
ellipse shoe_shadow 240,297,150,7 0
poly shoe1 128,270 232,270 240,284 230,293 140,293 122,284 7 e0
poly shoe1_sole 122,284 240,284 240,290 122,290 0
poly shoe1_toe 214,270 232,270 240,284 218,284 15
poly shoe1_heel 128,270 150,270 146,278 130,279 15
line shoe1_shine 150,276 196,276 c15
poly shoe2 244,266 352,266 362,281 350,292 256,292 236,282 7 e0
poly shoe2_sole 236,282 362,282 362,288 236,288 0
poly shoe2_toe 332,266 352,266 362,281 340,281 15
poly shoe2_heel 244,266 268,266 263,275 248,276 15
line shoe2_shine 266,273 314,273 c15
line lace1 258,278 270,280 c0
line lace2 272,276 284,278 c0
dots dust 180,250 300,244 236,254 c15
dots dust2 210,236 268,232 330,248 c7
poly rug 150,299 330,299 350,304 130,304 8
line rug_edge 160,301 340,301 c7
rect bulb 234,14,12,6 7
line cord 240,14 240,30 c0
ellipse glow 240,36,22,9 mix:15,8@0.5
rect threshold 200,197,80,4 7`,
  titleAt: "bottom"
};

// The colour the cover and the box art stand on, as the world states it (BRIEF.md §7); a world that states none has none: the game measures it from the rooms.
export const bg = 8;
