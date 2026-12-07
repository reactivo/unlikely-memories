// Pictures for "La cuarentena de Valdeluz" (shared by the world's languages): one per room (18) and one per ending (3), as the world's AI drew them in the short notation
// (BRIEF.md §7); the poster of its page (cover) and its box art. Written by tools/world.mjs add from the hand-in.

export default {
  registro: {
    version: 1,
    shot: "institution; the tin registration hut at 09:00, a worn counter before a shut door, the armario beside it; {puerta registro} {armario}; moves: a hanging bulb flickers",
    draw: `rect wall 0,0,320,98 8
rect ceiling_shade 0,0,320,9 0
line seam_a 30,10 30,96 c0
line seam_b 62,10 62,96 c0
line seam_c 94,10 94,96 c0
line seam_d 206,10 206,96 c0
line seam_e 238,10 238,96 c0
line seam_f 270,10 270,96 c0
line seam_g 302,10 302,96 c0
line seam_h 0,36 320,36 c0
line seam_i 0,68 320,68 c0
line hi_a 34,14 34,60 c7
line hi_b 66,40 66,64 c7
line hi_c 210,14 210,60 c7
line hi_d 274,40 274,64 c7
rect floor 0,98,320,38 8
rect floor_far 0,98,320,5 7
line floor_l1 0,112 320,112 c0
line floor_l2 0,125 320,125 c0
line floor_v1 40,98 24,136 c0
line floor_v2 130,98 122,136 c0
line floor_v3 220,98 230,136 c0
line floor_v4 300,98 316,136 c0
poly sun_patch 34,100 92,100 118,134 8,134 7
rect win_frame 22,22,52,32 0
rect win_pane 26,26,44,24 15
line win_bar_v 48,26 48,50 c0
line win_bar_h 26,38 70,38 c0
line cord 112,9 112,24 c0
ellipse lamp_glow 112,31,11,8 7
ellipse lamp 112,30,5,5 15
rect doorframe 132,12,60,86 0
rect puerta_registro 138,18,48,80 7 e0
rect puerta_panel_top 144,46,36,18 8 e0
rect puerta_panel_bot 144,70,36,20 8 e0
dots puerta_grille 146,26 152,26 158,26 164,26 170,26 176,26 6 c0
rect puerta_win 144,22,36,8 9
line puerta_seam 162,18 162,100 c8
rect puerta_knob 176,58,3,3 0
rect puerta_registro_open 138,18,48,80 0
poly puerta_swung 138,18 156,26 156,92 138,98 8 e0
line puerta_swung_edge 156,26 156,92 c0
rect counter_top 30,78,216,9 7 e0
rect counter_face 30,87,216,28 8
rect counter_side 226,78,20,37 0
line counter_plank1 70,88 70,114 c0
line counter_plank2 112,88 112,114 c0
line counter_plank3 154,88 154,114 c0
line counter_plank4 196,88 196,114 c0
line counter_scratch1 44,96 88,93 c7
line counter_scratch2 130,104 178,107 c7
line counter_scratch3 90,110 120,109 c7
rect counter_shadow 30,115,216,5 0
rect armario 224,30,58,84 7 e0
rect armario_door_l 230,38,21,68 8
rect armario_door_r 255,38,21,68 8
line armario_mid 253,36 253,110 c0
dots armario_knobs 249,72 257,72 c0
rect armario_top 222,26,62,6 8 e0
rect armario_open 224,30,58,84 0
rect armario_open_shelf1 230,54,46,4 8
rect armario_open_shelf2 230,78,46,4 8
rect armario_open_box 236,40,16,10 8 e0
poly plant_pot 52,62 68,62 65,76 55,76 4 e0
line plant_leaf1 60,62 54,48 c2
line plant_leaf2 60,62 60,44 c10
line plant_leaf3 60,62 68,49 c2
line plant_leaf4 60,62 74,58 c10
dots plant_dots 54,48 60,44 68,49 74,58 c10`,
    cycles: [{ name: "bulb_flicker", areas: ["lamp"], colors: [15, 7], style: "flicker", ms: [500, 1600] }],
    loops: [],
    overlays: [{ object: "llave_registro", at: [150, 62] }, { object: "cartel_cuarentena", at: [96, 60] }]
  },
  plaza: {
    version: 1,
    shot: "noon; a sunlit empty village plaza with a dry fountain and the quarantine notice on the town-hall wall; {bando plaza}; moves: nothing",
    draw: `rect sky 0,0,320,44 9
rect horizon 0,38,320,8 11
poly far_roofs 0,44 40,30 78,44 120,34 168,44 210,32 258,44 320,36 320,48 0,48 7
rect ground 0,46,320,90 6
rect ground_band1 0,46,320,10 12
rect ground_band2 0,56,320,16 6
rect ground_band3 0,72,320,30 6
rect ground_near 0,102,320,34 6 e0
poly hall_east 236,26 320,26 320,116 236,116 14 e0
rect hall_side 236,26,14,90 6
rect hall_roof 232,20,92,10 4
rect hall_door 272,78,26,38 4 e0
rect hall_step 268,112,34,6 8
rect hall_win1 248,44,12,12 mix:14,6@0.5 e0
rect hall_win2 296,44,12,12 mix:14,6@0.5 e0
rect vets_west 0,34,84,82 7 e0
rect vets_roof 0,28,88,10 8
rect vets_door 26,84,20,32 8 e0
rect vets_cross_v 54,46,6,18 4
rect vets_cross_h 48,52,18,6 4
rect registro_south 118,118,84,18 8
rect street_north 128,44,64,10 7
rect fountain_base 132,96,60,12 7 e0
rect fountain_rim 126,88,72,10 9 e0
rect fountain_column 152,56,18,34 9 e0
rect fountain_top 142,48,38,10 7 e0
rect fountain_basin_in 134,91,56,5 8
line fountain_crack 150,84 156,92 153,97 c0
rect bando_plaza 258,58,16,20 15 e0
line bando_line1 261,64 271,64 c8
line bando_line2 261,68 271,68 c8
line bando_line3 261,72 268,72 c8
dots plaza_stones 30,120 80,108 120,126 200,110 250,124 300,112 c8
line flag_shadow 236,40 250,40 c6
poly fountain_shadow 126,108 198,108 214,118 112,118 0`,
    cycles: [],
    loops: [],
    overlays: []
  },
  ayuntamiento: {
    version: 1,
    shot: "noon; a bright official ayuntamiento office with a walnut desk, two plain flags, Aurelio behind it and the acta on the table; {acta} {aurelio}; moves: nothing",
    draw: `rect ceiling 0,0,320,12 14
rect wall 0,10,320,82 14
rect wall_side_l 0,10,30,82 12
rect wall_side_r 292,10,28,82 12
line wall_beam 0,24 320,24 c6
rect wainscot 0,66,320,26 6
line wains_top 0,66 320,66 c0
line wains_seams 34,66 34,92 c0
line wains_seams2 82,66 82,92 c0
line wains_seams3 246,66 246,92 c0
line wains_seams4 294,66 294,92 c0
rect floor_far 0,92,320,16 14
rect floor_mid 0,108,320,16 6
rect floor_near 0,124,320,12 8
line floor_joint 0,108 320,108 c0
line floor_joint2 0,124 320,124 c0
line tile_a 64,108 44,136 c0
line tile_b 128,108 128,136 c0
line tile_c 192,108 216,136 c0
line tile_d 256,108 300,136 c0
rect west_door 0,38,34,58 0
rect west_door_top 0,30,40,10 6 e0
rect west_light 28,54,6,42 14
rect window 44,22,58,44 15 e0
rect window_sky 48,26,50,16 11
rect window_sky2 48,42,50,20 9
line window_mull_v 73,22 73,66 c6
line window_mull_h 44,44 102,66 c6
poly light_floor 36,92 116,92 164,132 0,132 15
rect cert_l 116,26,26,20 15 e0
line cert_l_line 121,40 137,40 c0
rect cert_r 226,26,26,20 15 e0
line cert_r_line 231,40 247,40 c0
line flag_pole_l 128,32 128,96 c0
line flag_pole_r 236,32 236,96 c0
ellipse flag_finial_l 128,31,3,3 14 e0
ellipse flag_finial_r 236,31,3,3 14 e0
poly flag_l 129,36 164,36 158,50 164,64 129,64 14 e0
poly flag_l_stripe 129,45 161,45 160,55 129,55 6
poly flag_r 235,36 200,36 206,50 200,64 235,64 15 e0
poly flag_r_stripe 235,45 203,45 204,55 235,55 6
rect desk_shadow 96,118,152,10 0
poly desk_top 92,86 246,86 260,102 78,102 9 e0
poly desk_front 86,102 252,102 244,130 94,130 6 e0
rect desk_front_panel_l 104,110,42,14 8
rect desk_front_panel_r 168,110,42,14 8
line desk_panel_mid 158,104 158,128 c0
line desk_edge 92,86 246,86 c15
rect acta_paper 164,88,36,10 15 e0
line acta_text 169,92 195,92 c0
line acta_line 169,96 190,96 c4
ellipse aurelio_head 181,58,8,9 6 e0
rect aurelio_neck 176,66,10,5 6
poly aurelio_body 158,72 204,72 212,104 150,104 6 e0
poly aurelio_shirt 174,73 188,73 181,88 6
line aurelio_arm_l 160,78 148,98 c0
line aurelio_arm_r 202,78 214,98 c0
ellipse plant_pot 276,106,12,8 6 e0
poly plant_leaf1 276,84 264,104 276,100 10 e0
poly plant_leaf2 276,80 276,104 288,104 2 e0
poly plant_leaf3 276,86 292,102 280,102 10 e0
dots wall_marks 120,58 210,56 150,34 214,34 214,56 c6
dots floor_stones 32,118 112,116 232,116 296,128 c0`,
    cycles: [],
    loops: [],
    overlays: []
  },
  veterinaria: {
    version: 1,
    shot: "institution; a vet consultation room, steel table with Dra. Salas behind it, dog posters, a bright east door to the plaza; {salas} {poster1} {poster2} {puerta este} {puerta arriba} moves: the ceiling lamp flickers",
    draw: `rect ceiling 0,0,320,12 0
rect wall 0,12,320,46 8
rect wainscot 0,58,320,26 7
line wainscot_line 0,70 320,70 c8
line tile_v1 24,58 24,84 c8
line tile_v2 64,58 64,84 c8
line tile_v3 104,58 104,84 c8
line tile_v4 144,58 144,84 c8
line tile_v5 184,58 184,84 c8
line tile_v6 224,58 224,84 c8
line tile_v7 264,58 264,84 c8
line tile_v8 304,58 304,84 c8
line crack1 36,18 44,30 40,42 c0
line crack2 220,16 214,28 c0
rect floor_far 0,84,320,16 7
rect floor_near 0,100,320,36 8
line floor_line1 0,102 320,102 c0
line floor_line2 0,118 320,118 c0
line floor_tile1 60,102 44,136 c0
line floor_tile2 130,102 128,136 c0
line floor_tile3 200,102 214,136 c0
line floor_tile4 268,102 292,136 c0
rect door_e 246,24,62,82 0
rect door_e_light 250,28,54,74 15
rect door_e_sky 250,28,54,22 11
rect door_e_ground 250,88,54,14 12
poly light_patch 248,106 306,106 318,128 232,128 15
rect door_u 134,8,52,34 0
rect door_u_in 138,12,44,28 6
rect door_u_panel 146,17,12,8 14 e0
rect door_u_panel2 164,17,12,8 14 e0
dots door_u_knob 178,28 179,28 c14
rect step_u1 128,42,64,6 7 e0
rect step_u2 122,48,76,6 8 e0
rect cabinet 8,62,46,28 8 e0
line cabinet_door 31,64 31,88 c0
dots cabinet_knob 27,76 35,76 c7
rect poster1 18,16,42,32 15 e0
poly dog1_body 24,34 46,34 46,42 24,42 6
poly dog1_head 44,26 54,31 46,35 6
poly dog1_leg1 26,42 30,42 30,50 26,50 6
poly dog1_leg2 40,42 44,42 44,50 40,50 6
line dog1_tail 24,36 19,30 c6
rect poster2 70,22,32,24 15 e0
poly dog2_body 75,36 92,36 92,42 75,42 6
poly dog2_head 90,30 98,34 92,37 6
poly dog2_leg1 77,42 80,42 80,48 77,48 6
poly dog2_leg2 87,42 90,42 90,48 87,48 6
line dog2_tail 75,37 71,33 c6
line cord_lamp 160,12 160,15 c15
rect lamp 144,15,32,5 15 e0
poly salas_coat 145,49 175,49 179,82 141,82 15 e0
line salas_arm_l 147,53 136,68 c15
line salas_arm_r 173,53 184,68 c15
line salas_coat_line 160,50 160,80 c8
rect table_top 108,78,104,9 7 e0
rect table_glint 112,80,62,3 15
rect table_front 108,87,104,6 8
rect leg_l 116,93,8,27 8
rect leg_r 196,93,8,27 8
rect crossbar 116,104,88,4 0
dots wall_marks 250,20 240,44 90,52 c0`,
    cycles: [{ name: "lampara", areas: ["lamp"], colors: [15, 7], style: "flicker", ms: [600, 1900] }],
    loops: [],
    overlays: [{ object: "moneda", at: [152, 66] }]
  },
  despacho: {
    version: 1,
    shot: "institution; a small office above the clinic, shelves of old folders and a desk with the report; {informe} on the desk, {clock} on the wall, {plant} by the window; moves: nothing",
    draw: `rect wall 0,0,320,136 7
rect ceiling 0,0,320,10 8
rect floor 0,100,320,36 8
line floor_plank1 0,112 320,112 c0
line floor_plank2 0,124 320,124 c0
line floor_mark_a 36,118 92,118 c7
line floor_mark_b 170,130 236,130 c7
line floor_mark_c 262,106 300,106 c7
rect baseboard 0,92,320,8 8
rect win_frame 206,12,92,66 8 e0
rect win_glass 212,18,80,54 15
line win_mull_v 252,18 252,72 c8
line win_mull_h 212,45 292,45 c8
rect win_sill 200,78,104,6 8 e0
poly light_patch 222,104 290,104 308,134 204,134 15
rect shelf_upright 12,18,6,56 8
rect shelf1 12,38,142,6 8 e0
rect shelf2 12,70,142,6 8 e0
rect folders1 20,20,128,18 8
line f1_a 36,20 36,38 c0
line f1_b 54,20 54,38 c0
line f1_c 72,20 72,38 c0
line f1_d 92,20 92,38 c0
line f1_e 112,20 112,38 c0
line f1_f 130,20 130,38 c0
rect folder_w1 42,24,10,14 15
rect folders2 20,50,128,20 8
line f2_a 34,50 34,70 c0
line f2_b 50,50 50,70 c0
line f2_c 66,50 66,70 c0
line f2_d 84,50 84,70 c0
line f2_e 102,50 102,70 c0
line f2_f 120,50 120,70 c0
rect folder_w2 74,54,9,16 15
poly folder_lean 128,50 140,52 136,70 124,70 8 e0
rect desk_top 186,88,120,7 8 e0
rect desk_leg1 194,95,9,22 8
rect desk_leg2 289,95,9,22 8
rect desk_panel 226,95,42,14 8
line desk_panel_line 226,102 268,102 c0
rect informe 222,81,32,7 15 e0
line informe_a 226,84 250,84 c8
line informe_b 226,86 244,86 c8
rect pot 194,78,12,10 8 e0
poly plant_leaf 200,78 192,64 199,69 203,58 208,69 215,63 207,78 2 e0
ellipse clock 170,26,8,8 15 e0
line clock_h 170,26 170,21 c0
line clock_m 170,26 174,28 c0
rect chair_back 232,106,32,5 0 e8
rect chair_post1 234,111,4,9 0
rect chair_post2 258,111,4,9 0
rect chair_seat 228,120,40,5 0 e8
line chair_leg1 232,125 228,135 c0
line chair_leg2 264,125 268,135 c0
dots dust 240,40 268,58 232,60 268,34 c15`,
    cycles: [],
    loops: [],
    overlays: []
  },
  piso_alcalde: {
    version: 1,
    shot: "institution; el piso elegante del alcalde con cuadros caros y la {caja fuerte} en la pared del fondo, escalera abajo; moves: nothing",
    draw: `rect wall 0,0,320,88 8
rect wall_hi 0,0,320,10 7
rect floor 0,88,320,48 6
rect floor_far 0,84,320,8 8
poly carpet 96,96 224,96 252,136 68,136 4 e0
poly carpet_in 108,101 212,101 234,131 86,131 5
line baseboard 0,86 320,86 c0
rect win 236,14,56,44 1 e0
rect win_lite 240,18,48,36 11
line win_cross 264,18 264,54 c1
line win_cross2 240,36 288,36 c1
rect art1 24,22,44,32 6 e0
rect art1_in 29,27,34,22 14
poly art1_hill 29,45 40,35 50,44 63,33 63,49 29,49 2
ellipse art1_sun 52,31,3,3 15
rect art2 92,16,36,42 6 e0
rect art2_in 97,21,26,32 1
ellipse art2_fig 110,33,6,7 12
rect art2_bust 103,40,14,6 12
rect art3 148,24,30,26 6 e0
rect art3_in 152,28,22,18 9
poly art3_boat 152,42 174,42 168,46 158,46 0
rect frame_shadow 20,54,52,4 0
rect safe_house 196,34,46,44 7 e0
rect caja_fuerte 202,40,34,32 8 e0
rect caja_fuerte_face 206,44,26,24 7
dots caja_fuerte_bolts 208,46 230,46 208,66 230,66 c0
ellipse caja_fuerte_dial 219,56,5,5 15 e0
rect caja_fuerte_open 202,40,34,32 0 e0
rect caja_fuerte_open_inner 207,45,15,22 6
rect caja_fuerte_open_door 222,43,12,26 7 e0
line stair_rail 12,124 92,84 c6
poly stair_hole 4,136 84,96 96,104 20,136 0
rect stair_step1 8,128,30,6 8
rect stair_step2 22,120,28,6 7
rect stair_step3 36,112,26,6 8
rect table 128,96,64,8 6 e0
rect table_leg1 132,104,6,22 6
rect table_leg2 182,104,6,22 6
rect plant_pot 262,84,18,12 4 e0
poly plant_leaf1 271,84 258,60 272,76 12
poly plant_leaf2 271,84 271,54 276,78 10
poly plant_leaf3 271,84 286,62 276,78 2
rect chair_seat 34,110,26,6 6 e0
rect chair_leg1 36,116,4,14 0
rect chair_leg2 54,116,4,14 0
rect chair_back 34,88,5,24 6 e0
line sunbeam 244,54 168,96 c15
dots dust 200,74 218,66 232,60 246,55 c15`,
    cycles: [],
    loops: [],
    overlays: [{ object: "collar_de_plata", at: [152, 84] }]
  },
  calle: {
    version: 1,
    shot: "lowsun; an empty quarantined street at nine in the morning, closed shutters, bare elms and dry leaves, Rosa's house at the far end; {shutters} {casa rosa} {leaves}; moves: nothing",
    draw: `rect sky_top 0,0,320,26 9
rect sky_low 0,26,320,20 14
ellipse sun 165,21,9,8 14
poly hills 0,44 62,33 128,44 205,31 320,44 320,48 0,48 1
rect rosa 138,30,46,18 6 e0
poly rosa_roof 134,30 161,17 188,30 0
rect rosa_door 154,37,13,11 0
rect rosa_aviso 157,40,6,5 15
rect ground_far 0,46,320,16 6
rect ground_mid 0,62,320,26 6
rect ground_near 0,88,320,48 1
poly road 150,48 172,48 232,136 88,136 14
rect house_l 0,42,92,54 1 e0
poly roof_l 0,42 46,21 94,42 0
line roof_l_edge 2,41 46,22 92,41 c14
rect win_l1 12,55,17,15 6 e0
line win_l1_bars 17,55 17,70 c0
line win_l1_bars2 24,55 24,70 c0
rect win_l2 52,57,17,15 6 e0
line win_l2_bars 58,57 58,72 c0
line win_l2_bars2 65,57 65,72 c0
rect house_r 232,44,88,52 1 e0
poly roof_r 228,44 276,23 322,44 0
line roof_r_edge 232,43 276,24 318,43 c14
rect win_r1 246,58,16,15 6 e0
line win_r1_bars 251,58 251,73 c0
line win_r1_bars2 258,58 258,73 c0
rect win_r2 291,60,16,15 6 e0
line win_r2_bars 296,60 296,75 c0
line win_r2_bars2 303,60 303,75 c0
poly shadow_l 94,66 150,50 144,80 96,100 0
poly shadow_r 228,68 176,50 184,82 234,102 0
poly trunk_l 95,46 105,46 107,98 90,98 0
line branch_l1 100,52 84,34 c0
line branch_l2 100,54 118,32 c0
line branch_l3 101,60 128,48 c0
line branch_l4 99,64 74,50 c0
line branch_l5 84,34 76,26 c0
line branch_l6 118,32 126,24 c0
poly trunk_r 216,52 224,52 226,104 212,104 0
line branch_r1 220,58 204,40 c0
line branch_r2 220,58 238,38 c0
line branch_r3 221,66 246,54 c0
line branch_r4 219,68 196,56 c0
line rut_l 141,72 116,128 c6
line rut_r 166,72 196,128 c6
ellipse pile_l 66,117,15,5 6
dots leaves_l 58,114 70,116 78,112 46,124 88,119 62,120 c14
dots leaves_l2 52,121 74,113 96,123 34,128 108,128 c6
ellipse pile_r 244,113,16,5 6
dots leaves_r 234,111 248,113 258,109 228,122 268,118 300,126 c14
dots leaves_r2 240,117 262,116 282,124 222,129 312,128 c6
dots road_leaves 150,88 172,102 138,116 190,124 160,70 205,90 c6
line tuft_1 20,108 18,100 c0
line tuft_2 24,108 26,101 c0
line tuft_3 132,104 130,97 c0
line tuft_4 136,105 138,98 c0
line tuft_5 290,104 288,96 c0
line tuft_6 294,105 296,98 c0
line wall_l_crack 30,78 36,86 c0
line wall_l_crack2 36,86 33,92 c0
line wall_r_crack 268,84 262,92 c0
line wall_r_crack2 262,92 266,98 c0
dots bricks_l 8,62 40,60 8,80 44,84 76,66 c8
dots bricks_r 246,66 312,62 282,80 246,88 310,90 c8
line kerb_l 96,100 152,52 c15
line kerb_r 226,102 172,52 c15`
  },
  fuente: {
    version: 1,
    shot: "noon; a dry stone fountain in Valdeluz's quarantine plaza, church to the north, street east; {fuente} {iglesia} {calle}; moves: nothing",
    draw: `rect sky 0,0,320,58 9
rect horizon 0,46,320,12 11
ellipse sun 272,12,10,10 15
poly hill_l 0,58 56,42 120,58 10
poly hill_r 196,58 250,46 320,58 10
rect tower 130,16,26,42 14 e6
poly tower_roof 126,16 143,4 160,16 6
rect tower_win 139,28,8,10 0
rect nave 166,32,62,28 14 e6
poly nave_roof 162,32 197,18 232,32 6
rect nave_door 190,44,14,16 0
ellipse rose 197,38,4,4 1
line cross_v 197,8 197,18 c0
line cross_h 193,12 201,12 c0
rect house_l 34,42,38,18 11
poly house_l_roof 30,42 53,32 76,42 9
rect house_r 246,44,30,16 11
poly house_r_roof 242,44 261,35 280,44 9
rect ground_far 0,58,320,22 14
rect ground_near 0,80,320,56 6
line crack_plaza 30,98 74,104 c0
line crack_plaza2 236,94 288,100 c0
dots stones_far 40,66 96,62 150,70 226,64 268,70 c6
dots stones_near 30,112 78,124 120,96 210,126 268,112 c14
line stones_near2 150,128 190,128 c14
line stones_near3 52,92 92,92 c14
rect wall_l 0,24,30,112 14 e0
rect win_l 9,52,12,14 0
rect door_l 6,86,16,50 6
rect wall_r 292,28,28,108 14 e0
poly wall_r_roof 292,28 320,28 320,18 292,18 6
rect win_r 302,54,12,14 0
poly street_arch 296,88 316,88 316,136 296,136 11 e0
rect street_road 302,108,8,28 9
poly grass_l 52,128 58,112 63,126 68,114 73,128 2
poly grass_r 240,128 246,114 251,126 256,116 261,128 10
poly grass_l2 96,132 101,120 106,132 2
ellipse basin_out 160,112,84,15 6 e0
ellipse basin_rim 160,106,84,12 14
ellipse basin_in 160,105,66,9 6
line basin_crack 128,106 146,103 c14
line basin_crack2 178,107 200,104 c14
ellipse puddle 160,106,16,3 11
rect col 146,54,28,52 14 e6
rect col_dark 162,54,12,52 6
line col_l1 146,72 174,72 c6
line col_l2 146,88 174,88 c6
ellipse cap 160,54,20,5 14 e6
ellipse bowl 160,46,36,8 14 e6
ellipse bowl_in 160,44,28,4 6
rect spout 157,34,6,10 6
ellipse finial 160,32,4,3 14 e6
line drip 160,47 160,103 c11
line basin_front 84,116 236,116 c0
dots rim_marks 104,108 132,103 188,103 216,109 c6
ellipse basin_shadow 160,124,60,5 0`,
    cycles: [
      { name: "drip", areas: ["drip"], colors: [11, 15, 9], style: "flicker", ms: [700, 1800] },
      { name: "glint", areas: ["puddle"], colors: [15, 11, 9], style: "pingpong", ms: 500 }
    ],
    loops: [],
    overlays: []
  },
  lavadero: {
    version: 1,
    shot: "noon; a public stone washhouse with basins, running channels and laundry on lines; {aceite}; moves: nothing",
    draw: `rect sky 0,0,320,42 11
rect horizon 0,34,320,10 9
poly hill_far 0,40 60,26 130,40 210,30 320,40 320,46 0,46 10
rect ground 0,44,320,92 7
rect ground_band 0,44,320,6 15
rect ground_near 0,108,320,28 8
poly roof 40,18 280,18 296,44 24,44 6 e0
poly roof_lit 40,18 280,18 288,30 32,30 14
line roof_rib 96,18 84,44 c0
line roof_rib2 160,18 160,44 c0
line roof_rib3 224,18 236,44 c0
rect back_wall 40,44,240,34 12
rect wall_shade 40,44,240,6 6
rect arch_n 138,52,44,26 0
poly arch_n_top 138,56 160,46 182,56 182,52 138,52 6
rect arch_n_glow 144,58,32,20 8
rect post_w 24,44,18,64 6
rect post_w_lit 24,44,6,64 12
rect post_e 278,44,18,64 6
rect post_e_lit 278,44,6,64 12
rect basin_l 56,84,88,26 8
rect basin_l_top 52,78,96,10 7 e0
rect water_l 60,80,80,6 3
rect basin_l_face 56,94,88,16 8
line basin_l_crack 84,98 96,106 c0
rect basin_r 184,84,88,26 8
rect basin_r_top 180,78,96,10 7 e0
rect water_r 188,80,80,6 3
rect basin_r_face 184,94,88,16 8
line basin_r_crack 226,100 238,108 c0
rect channel 148,110,32,26 3
rect channel_edge_l 142,110,8,26 6
rect channel_edge_r 178,110,8,26 6
line ripple_1 152,116 172,116 c11
line ripple_2 154,124 174,124 c9
line ripple_3 152,132 172,132 c11
line ripple_l 66,82 84,82 c11
line ripple_r 214,82 236,82 c11
line rope_1 0,52 120,46 c6
line rope_2 200,46 320,52 c6
poly cloth_1 22,51 44,49 44,70 22,70 4
poly cloth_1_shade 36,50 44,49 44,70 36,70 12
poly cloth_2 60,49 82,48 82,66 60,66 15
poly cloth_2_fold 72,48 82,48 82,66 72,66 7
poly cloth_3 96,47 112,47 112,62 96,62 11
poly cloth_4 216,47 240,48 240,68 216,68 14
poly cloth_4_shade 232,48 240,48 240,68 232,68 6
poly cloth_5 262,48 284,50 284,64 262,64 9
poly cloth_6 296,50 312,51 312,66 296,66 13
line cloth_hem_1 22,66 44,66 c0
line cloth_hem_4 216,64 240,64 c0
poly pillar_l 0,44 22,44 22,136 0,136 6
poly pillar_l_lit 0,44 8,44 8,136 0,136 12
poly pillar_r 300,44 320,44 320,136 300,136 6
poly pillar_r_lit 300,44 306,44 306,136 300,136 12
dots stones_1 60,120 96,128 140,116 210,124 258,118 c6
dots stones_2 30,104 120,134 190,112 282,132 c7
line drain_w 0,84 40,84 c6
poly shadow_basin 52,110 148,110 160,120 40,120 0
poly shadow_basin_r 180,110 276,110 288,120 168,120 0
ellipse bucket 120,120,10,5 6
rect bucket_body 110,114,20,9 6
ellipse bucket_rim 120,114,10,3 7
rect doorway_n 150,58,20,20 0
rect doorway_n_step 146,78,28,4 8
line wall_mortar_1 60,52 108,52 c6
line wall_mortar_2 196,52 250,52 c6
dots moss 48,74 262,74 200,70 c2`,
    cycles: [
      {
        name: "agua",
        areas: ["ripple_1", "ripple_2", "ripple_3", "ripple_l", "ripple_r"],
        colors: [11, 9, 3],
        style: "rotate",
        ms: 600
      }
    ],
    loops: [],
    overlays: [{ object: "aceite", at: [104, 62] }]
  },
  casa_rosa: {
    version: 1,
    shot: "lamplight; a warm kitchen in Rosa's house, hearth, table and the garden door; {puerta huerto} {bisagra} {rosa}; moves: rosa",
    draw: `rect wall 0,0,320,136 6
rect wall_lit 70,20,180,80 14
rect floor 0,100,320,36 6
rect floor_mid 0,100,320,4 12
line planks 0,112 320,112 c0
line planks2 0,124 320,124 c0
dots grain 40,118 90,130 150,116 230,128 290,119 c0
rect beam 0,0,320,10 6
line beam_line 0,10 320,10 c0
rect door_frame 138,28,48,84 8
rect puerta_huerto 142,32,40,80 6 e0
line door_plank 155,32 155,112 c0
line door_plank2 168,32 168,112 c0
rect door_brace 142,66,40,7 8 e0
rect bisagra 138,46,8,6 4 e0
rect bisagra2 138,88,8,6 4 e0
rect door_top 138,28,48,4 8
ellipse door_knob 176,74,2,2 14
rect hearth 8,58,74,54 8
rect hearth_inner 16,66,58,46 0
rect hearth_back 22,72,46,40 4
rect cauldron 30,96,34,18 0
ellipse cauldron_top 47,96,17,4 8
ellipse broth 47,96,11,2 14
line broth_line 39,95 55,97 c12
poly flame1 40,88 44,78 48,88 12
poly flame1b 44,88 47,82 50,88 14
rect mantle 4,52,82,8 6 e0
rect pot1 14,44,10,8 4
rect pot2 30,46,8,6 8
rect pot3 52,42,12,10 3
rect shelf 232,44,76,6 6
line shelf_edge 232,50 308,50 c0
rect jar1 240,32,12,12 7 e0
rect jar2 258,34,10,10 11 e0
rect jar3 274,30,14,14 9 e0
rect bowl 292,36,14,8 12 e0
rect table 60,84,90,8 6 e0
rect table_leg1 66,92,6,22 6
rect table_leg2 138,92,6,22 6
rect tablecloth 58,82,94,5 15
dots cloth_dots 70,84 85,84 100,84 115,84 130,84 145,84 c5
rect hanging_herb 246,10,4,18 2
rect hanging_herb2 262,10,4,14 10
line herb_string 248,10 248,4 c14
line herb_string2 264,10 264,4 c14
rect window 236,60,52,34 0
rect window_glow 240,64,44,26 mix:14,6@0.5
line win_cross 262,64 262,90 c0
line win_cross2 240,77 284,77 c0
rect window_sill 234,92,56,4 6
ellipse lamp_glow 96,30,22,12 mix:14,6@0.5
rect lamp_cord 96,10,2,16 0
poly lampshade 86,32 106,32 102,22 90,22 14 e0
rect bowl_table 100,76,16,6 12 e0
ellipse bowl_food 108,76,8,3 10
rect basket 190,88,44,18 6 e0
line basket_weave 194,94 230,94 c0
line basket_weave2 194,100 230,100 c0
poly basket_handle 192,88 212,72 232,88 232,84 212,68 192,84 8 e0
rect sack 252,96,40,18 7 e0
line sack_tie 262,100 282,100 c0
dots floor_marks 30,120 120,126 200,118 300,124 c8`,
    cycles: [
      {
        name: "fuego",
        areas: ["flame1", "flame1b"],
        colors: [12, 14, 4],
        style: "flicker",
        ms: [500, 1600]
      }
    ],
    loops: [],
    overlays: [{ object: "rosa", at: [150, 66], tall: 58 }, { object: "receta", at: [104, 74] }]
  },
  perrera: {
    version: 1,
    shot: "lamplight; the inside of Rosa's kennel: a lamp, a bright doorway north to the corral, a dark way west to the house, cages and two kinds of dogs; {cachorros} {centella}; moves: Centella's tail",
    draw: `rect wall 0,0,320,84 6
rect wall_shade_l 0,0,60,84 0
poly wall_lit 120,10 205,10 205,84 120,84 14
poly wall_lit_core 138,18 188,18 188,84 138,84 14
rect beam 0,0,320,10 0
line beam_grain 20,5 300,5 c6
rect floor 0,84,320,52 6
rect floor_dark_l 0,84,70,52 0
rect floor_dark_r 268,84,52,52 0
poly floor_lit 128,84 196,84 216,136 108,136 14
line plank_1 0,96 320,96 c0
line plank_2 0,110 320,110 c0
line plank_3 0,124 320,124 c0
line plank_seam_1 60,84 44,136 c0
line plank_seam_2 150,84 150,136 c0
line plank_seam_3 240,84 258,136 c0
line wall_seam_1 30,10 30,84 c0
line wall_seam_2 92,10 92,84 c0
line wall_seam_3 228,10 228,84 c0
line wall_seam_4 290,10 290,84 c0
rect doorway_n 128,26,64,58 15
rect doorway_n_in 136,34,48,50 14
poly doorway_n_frame_l 122,20 130,20 130,84 122,84 0
poly doorway_n_frame_r 190,20 198,20 198,84 190,84 0
rect doorway_n_top 118,16,84,8 0
rect doorway_w 8,30,52,54 0
rect doorway_w_door 8,30,14,54 6
line doorway_w_edge 22,32 22,82 c6
rect cage_back 214,42,96,50 0
rect cage_top 210,38,104,6 6
rect cage_base 210,88,104,6 6
line cage_bar_1 226,44 226,88 c6
line cage_bar_2 242,44 242,88 c6
line cage_bar_3 258,44 258,88 c6
line cage_bar_4 274,44 274,88 c6
line cage_bar_5 290,44 290,88 c6
line cage_bar_6 304,44 304,88 c6
rect cage_latch 254,62,12,6 6
poly straw_1 222,84 236,84 229,78 6
poly straw_2 268,84 284,84 276,77 6
line lamp_cord 160,10 160,26 c0
poly lamp_shade 144,26 176,26 184,40 136,40 6 e0
rect lamp_shade_hi 146,28,28,4 14
ellipse lamp_glow_out 160,44,30,9 mix:14,6@0.5
ellipse lamp_glow_in 160,40,16,6 14
ellipse lamp_bulb 160,38,6,5 14
poly nest 236,116 312,116 306,128 244,128 6 e0
ellipse nest_inner 274,116,34,7 0
poly cachorros_1 248,108 258,108 256,118 250,118 14
ellipse cachorros_1_head 253,104,5,5 14
poly cachorros_2 268,110 278,110 276,120 270,120 12
ellipse cachorros_2_head 273,106,5,5 12
poly cachorros_3 288,109 297,109 295,119 290,119 14
ellipse cachorros_3_head 292,105,5,5 14
poly centella_body 84,88 148,88 156,110 78,110 0
poly centella_body_hi 92,90 140,90 144,98 88,98 6
poly centella_chest 140,86 160,92 158,112 138,110 0
poly centella_neck 146,66 162,66 166,92 144,94 0
ellipse centella_head 158,58,12,10 0
poly centella_snout 166,58 178,62 166,66 0
poly centella_ear 150,46 158,44 156,58 148,56 0
poly centella_ear_2 160,44 168,46 166,58 158,56 0
rect centella_leg_1 88,108,8,22 0
rect centella_leg_2 112,108,8,22 0
rect centella_leg_3 134,108,8,22 0
rect centella_tail_base 74,84,12,8 0
rect centella_collar 148,80,16,5 4
line floor_scratch_1 100,122 128,120 c0
line floor_scratch_2 190,100 226,98 c0
dots wall_crack 60,30 62,38 58,46 c0
dots wall_crack_2 250,20 254,26 252,33 c0`,
    cycles: [
      {
        name: "lamplight_flicker",
        areas: ["lamp_glow_in", "lamp_bulb"],
        colors: [14, 12],
        style: "flicker",
        ms: [500, 1600]
      }
    ],
    loops: [
      {
        name: "centella_tail",
        at: [58, 78],
        frames: [
          ["0...", ".0..", "..0.", "...0"],
          ["....", "0...", ".0..", "..0."],
          ["..0.", ".0..", "0...", "...."]
        ],
        style: "pingpong",
        ms: 260
      }
    ],
    overlays: []
  },
  corral: {
    version: 1,
    shot: "noon; a sunlit corral with goats munching hay, buckets and a trough; {cabras} {hueso}; moves: nothing",
    draw: `rect sky 0,0,320,58 9
rect horizon 0,44,320,14 11
ellipse sun 264,15,13,13 14
poly hill_far 0,58 70,32 150,58 10 e0
poly hill_far2 130,58 226,28 320,58 2 e0
line herb_hill 224,36 224,31 c10
line herb_hill2 227,36 229,31 c10
dots herb_hill3 226,30 225,33 229,33 c14
rect ground_far 0,58,320,16 12
rect ground_mid 0,74,320,32 14
rect ground_near 0,106,320,30 12
rect rail_top 0,56,320,5 6 e0
rect rail_low 0,69,320,5 6 e0
rect post_a 22,50,7,32 6 e0
rect post_b 78,50,7,32 6 e0
rect post_c 134,50,7,32 6 e0
rect post_d 190,50,7,32 6 e0
rect post_e 246,50,7,32 6 e0
rect post_f 300,50,7,32 6 e0
dots post_grain_a 24,58 26,68 24,74 c0
dots post_grain_b 136,56 138,66 136,74 c0
dots post_grain_c 248,58 250,68 248,74 c0
rect trough 204,82,84,10 6 e0
rect trough_top 202,80,88,4 14 e0
line trough_grain 210,86 282,86 c0
ellipse grain_heap 224,78,22,4 14
line hay_stroke1 212,77 218,73 c6
line hay_stroke2 226,76 232,72 c6
line hay_stroke3 240,77 246,73 c6
poly bucket_a 168,88 186,88 184,104 170,104 8 e0
rect bucket_a_band 168,93,18,3 7
dots bucket_a_scraps 173,98 178,100 181,96 c12
poly bucket_b 262,100 280,100 278,116 264,116 6 e0
rect bucket_b_band 262,105,18,3 14
dots bucket_b_scraps 267,110 272,112 275,108 c15
poly hay_pile 14,104 44,88 78,104 74,112 18,112 14 e0
line hay_pile_s1 28,102 44,92 c6
line hay_pile_s2 38,104 52,92 c6
line hay_pile_s3 52,104 62,94 c6
line straw1 96,118 108,116 c6
line straw2 150,124 162,122 c6
line straw3 60,124 70,122 c14
line straw4 250,126 262,124 c6
line tuft1 36,132 38,126 c2
line tuft2 120,131 122,125 c2
line tuft3 214,130 216,124 c2
line tuft4 296,133 298,127 c2
poly cabras_GoatA_tail 142,86 150,78 150,88 15 e0
ellipse cabras_GoatA_body 118,92,27,14 15 e0
ellipse cabras_GoatA_shade 128,97,15,9 7 e0
rect cabras_GoatA_leg1 100,100,4,23 0
rect cabras_GoatA_leg2 110,103,4,21 0
rect cabras_GoatA_leg3 126,103,4,21 0
rect cabras_GoatA_leg4 136,100,4,23 0
poly cabras_GoatA_neck 97,88 84,108 93,114 106,94 15 e0
poly cabras_GoatA_head 88,106 80,120 90,125 100,110 15 e0
line cabras_GoatA_horn1 92,102 88,94 c0
line cabras_GoatA_horn2 97,101 96,92 c0
dots cabras_GoatA_muzzle 81,123 84,126 c0
line cabras_GoatA_beard 85,124 84,130 c0
rect cabras_GoatA_hoof1 99,121,6,3 0
rect cabras_GoatA_hoof2 135,121,6,3 0
ellipse cabras_GoatB_body 226,104,21,12 6 e0
ellipse cabras_GoatB_shade 233,108,12,8 0
rect cabras_GoatB_leg1 212,110,4,19 0
rect cabras_GoatB_leg2 222,112,4,17 0
rect cabras_GoatB_leg3 236,112,4,17 0
rect cabras_GoatB_leg4 243,110,4,19 0
poly cabras_GoatB_neck 214,100 202,112 210,118 222,106 6 e0
poly cabras_GoatB_head 206,110 199,122 208,126 217,114 6 e0
line cabras_GoatB_horn1 211,104 206,97 c0
line cabras_GoatB_horn2 216,103 214,95 c0
dots cabras_GoatB_muzzle 200,125 203,127 c0
rect cabras_GoatB_hoof1 211,127,6,3 0
rect cabras_GoatB_hoof2 242,127,6,3 0
line fence_shadow 0,82 320,82 c0`,
    overlays: [{ object: "hueso", at: [156, 110] }]
  },
  iglesia: {
    version: 1,
    shot: "institution; a cold little church with the altar of San Roque and his dog, the donations box by the entrance; {cepillo}, {moneda}; moves: candle flames flicker",
    draw: `rect ceiling 0,0,320,16 8
line ceiling_edge 0,16 320,16 c0
line beam1 60,0 60,16 c0
line beam2 160,0 160,16 c0
line beam3 260,0 260,16 c0
rect wall 0,16,320,68 7
line stone1 20,30 44,30 c8
line stone2 90,24 120,24 c8
line stone3 150,22 190,22 c8
line stone4 200,40 226,40 c8
line stone5 16,52 34,52 c8
line stone6 96,46 118,46 c8
line stone7 190,58 214,58 c8
line stone8 90,66 120,66 c8
line stone9 280,30 306,30 c8
line stone10 276,56 300,56 c8
poly win 36,58 36,36 49,24 62,36 62,58 15 e0
line win_bar 49,26 49,58 c8
line win_bar2 36,44 62,44 c8
poly lightpatch 26,98 74,98 92,126 8,126 15
poly doorway 234,84 234,46 251,31 268,46 268,84 0
line doorway_lintel 234,46 251,31 268,46 c8
rect floor1 0,84,320,12 7
rect floor2 0,96,320,18 8
rect floor3 0,114,320,22 8
line floor_seam 0,96 320,96 c0
line floor_seam2 0,114 320,114 c0
line tile1 60,84 40,136 c8
line tile2 160,84 160,136 c8
line tile3 260,84 280,136 c8
line tile4 110,98 100,136 c0
line tile5 210,98 220,136 c0
rect altar_top 116,60,88,7 15
rect altar_body 121,67,78,30 8
line altar_panel1 138,70 138,94 c0
line altar_panel2 182,70 182,94 c0
line altar_base 121,90 199,90 c0
poly cloth 134,60 186,60 182,82 138,82 15 e0
line cloth_fold1 152,64 151,79 c7
line cloth_fold2 169,64 170,79 c7
ellipse statue_head 160,34,4,4 15 e0
poly statue_robe 152,40 168,40 173,62 147,62 15 e0
line statue_staff 149,41 144,61 c0
ellipse dog_head 184,52,3,3 7 e0
poly dog_body 173,56 186,56 188,62 173,62 7 e0
rect cand_l 126,48,4,12 15 e0
rect cand_r 190,48,4,12 15 e0
poly flame_l 128,42 126,48 130,48 12
poly flame_r 192,42 190,48 194,48 12
rect cepillo 30,98,22,17 8 e0
rect cepillo_top 30,93,22,6 7 e0
line cepillo_slot 36,102 46,102 c0
poly pot 207,70 221,70 219,80 209,80 8 e0
poly leaf1 214,54 210,68 218,68 2
poly leaf2 205,59 209,68 213,60 2
poly leaf3 223,59 219,68 215,60 2
rect pew_l 44,116,72,9 8 e0
rect pew_l_leg 50,125,6,9 0
rect pew_l_leg2 104,125,6,9 0
rect pew_r 204,116,72,9 8 e0
rect pew_r_leg 210,125,6,9 0
rect pew_r_leg2 264,125,6,9 0
line rug 130,104 190,104 c7
line rug2 124,110 196,110 c7`,
    cycles: [
      {
        name: "flames",
        areas: ["flame_l", "flame_r"],
        colors: [14, 12],
        style: "flicker",
        ms: [500, 1600]
      }
    ],
    loops: [],
    overlays: [{ object: "moneda", at: [152, 104] }]
  },
  cementerio: {
    version: 1,
    shot: "forest; a high cemetery among cypresses with a new bright gravestone and leaning old ones; {lapida}; moves: nothing",
    draw: `rect sky 0,0,320,58 10
rect sky_band 0,44,320,14 14
ellipse sun 268,16,10,10 15
poly hill_far 0,58 320,58 320,78 0,78 2
poly hill_mid 0,74 320,74 320,100 0,100 10
rect ground 0,96,320,40 2
line hill_edge 0,74 320,74 c0
poly path 148,136 172,136 166,96 154,96 6 e0
line path_edge_l 154,96 148,136 c0
line path_edge_r 166,96 172,136 c0
poly cyp1 30,18 44,18 50,92 24,92 0
poly cyp1_lit 34,20 40,20 44,88 29,88 2
poly cyp2 78,34 90,34 95,96 73,96 0
poly cyp3 236,30 248,30 253,94 231,94 0
poly cyp4 282,22 296,22 302,96 276,96 0
poly cyp4_lit 286,24 292,24 296,90 282,90 2
rect stone_old1 92,86,16,26 8 e0
poly stone_old1_top 92,86 100,78 108,86 8 e0
rect stone_old2 210,92,14,20 7 e0
poly stone_old2_top 210,92 217,85 224,92 7 e0
poly stone_old3 116,102 130,102 128,88 118,88 8 e0
rect stone_old4 246,108,18,22 8 e0
poly stone_old4_top 246,108 255,99 264,108 8 e0
rect slab_old 58,112,22,8 7 e0
dots old_marks 97,96 214,102 121,97 252,118 c0
rect lapida 138,60,44,62 7 e0
poly lapida_top 138,60 160,44 182,60 7 e0
rect lapida_lit 144,64,10,54 15
poly lapida_lit_top 144,62 160,49 168,57 160,54 15
line lapida_cross_v 160,66 160,96 c0
line lapida_cross_h 150,76 170,76 c0
rect lapida_base 130,120,60,10 8 e0
rect lapida_base_lit 130,120,60,3 7
poly lapida_shine 150,52 156,48 152,92 147,94 15
ellipse shadow 160,132,46,4 0
ellipse sh_old1 100,113,12,3 0
ellipse sh_old4 255,131,12,3 0
dots grass_tufts 24,120 40,128 70,118 88,126 120,124 196,122 232,126 282,122 306,130 c0
dots grass_tufts2 36,108 132,112 226,110 268,116 c10
line fence_l 0,84 60,80 c6
line fence_r 260,80 320,84 c6
poly grave_mound 96,128 124,128 118,121 102,121 6 e0
poly grave_mound2 206,132 236,132 230,125 212,125 6 e0
dots lapida_gleam 154,58 162,52 158,88 c15`,
    cycles: [
      {
        name: "lapida_gleam",
        areas: ["lapida_shine", "lapida_gleam"],
        colors: [15, 7, 11],
        style: "pingpong",
        ms: 700,
        scatter: true
      }
    ],
    loops: [],
    overlays: []
  },
  huerto: {
    version: 1,
    shot: "noon; a closed kitchen garden with ordered beds and a dry well in the middle, morning light; moves: nothing",
    draw: `rect sky 0,0,320,44 11
rect sky_band 0,36,320,10 9
ellipse sun 262,16,12,12 14
poly hill_far 0,44 60,26 130,44 1 e0
poly hill_far2 90,44 185,22 280,44 2 e0
rect hill_base 0,40,320,8 10
rect ground 0,44,320,92 2
rect field_far 0,52,320,20 10
line furrow_far1 20,58 300,58 c2
line furrow_far2 10,66 310,66 c2
poly soil_left 30,78 150,78 128,120 8,120 6
poly soil_right 175,78 295,78 315,120 195,120 6
line furrow_l1 48,88 138,88 c0
line furrow_l2 40,100 146,100 c0
line furrow_l3 28,112 152,112 c0
line furrow_r1 182,88 278,88 c0
line furrow_r2 188,100 288,100 c0
line furrow_r3 196,112 300,112 c0
poly sprout_l1 60,84 64,76 68,84 2
poly sprout_l2 95,84 99,75 103,84 2
poly sprout_l3 125,84 129,76 133,84 2
poly sprout_l4 55,96 59,88 63,96 2
poly sprout_l5 90,96 94,87 98,96 2
poly sprout_l6 120,96 124,88 128,96 2
poly sprout_l7 45,108 49,100 53,108 2
poly sprout_l8 80,108 84,99 88,108 2
poly sprout_l9 115,108 119,100 123,108 2
poly sprout_r1 205,84 209,76 213,84 2
poly sprout_r2 240,84 244,75 248,84 2
poly sprout_r3 268,84 272,76 276,84 2
poly sprout_r4 210,96 214,88 218,96 2
poly sprout_r5 245,96 249,87 253,96 2
poly sprout_r6 272,96 276,88 280,96 2
poly sprout_r7 220,108 224,100 228,108 2
poly sprout_r8 255,108 259,99 263,108 2
poly sprout_r9 285,108 289,100 293,108 2
rect well_base 128,60,64,34 8 e0
rect well_top 124,52,72,12 7 e0
ellipse well_mouth 160,54,34,8 0
ellipse well_inner 160,54,24,5 8
line well_stone1 132,70 148,70 c0
line well_stone2 176,70 194,70 c0
line well_stone3 140,82 160,82 c0
line well_stone4 172,82 190,82 c0
rect well_post_l 130,28,6,28 6
rect well_post_r 184,28,6,28 6
poly well_roof 122,30 160,10 198,30 4 e0
rect beam 132,38,56,5 6
ellipse rope_hook 160,44,2,2 0
line rope 160,45 160,53 c0
rect fence_l 0,40,10,34 6
rect fence_r 310,40,10,34 6
line fence_rail1 0,46 124,52 c6
line fence_rail2 196,52 320,46 c6
line fence_rail3 0,58 126,62 c6
line fence_rail4 194,62 320,58 c6
line fence_post1 30,38 30,66 c0
line fence_post2 66,38 66,66 c0
line fence_post3 246,38 246,66 c0
line fence_post4 288,38 288,66 c0
rect path_south 138,118,46,18 12
rect path_edge_l 132,118,6,18 6
rect path_edge_r 184,118,6,18 6
dots pebbles 150,126 172,130 160,122 c6
rect shadow_well 128,92,64,6 mix:2,0@0.5`,
    cycles: [],
    loops: [],
    overlays: []
  },
  monte: {
    version: 1,
    shot: "noon; a rocky cistus-covered hill with a path climbing north and pine wood west; {lobo} lying on the path watching; moves: nothing",
    draw: `rect sky 0,0,320,52 9
rect skyband 0,44,320,10 11
ellipse sun 262,16,12,12 14
rect farhill 0,50,320,16 7
poly farpeak 20,52 70,26 120,52 8 e0
poly farpeak2 180,52 246,30 312,52 8 e0
rect midground 0,64,320,30 6
poly slope_left 0,66 96,64 130,96 0,100 10 e0
poly slope_right 320,66 224,64 190,96 320,102 10 e0
rect ground 0,92,320,44 14
poly path 128,136 152,136 176,96 158,90 148,92 140,96 116,100 8 e0
poly path_lit 136,136 150,136 164,100 152,96 138,112 12
poly rock1 40,110 58,96 74,110 70,122 34,122 8 e0
poly rock1_top 40,110 58,96 74,110 58,116 7
poly rock2 236,104 254,88 276,104 272,118 232,118 8 e0
poly rock2_top 236,104 254,88 276,104 254,110 7
poly rock3 96,80 108,70 120,80 118,88 98,88 8 e0
poly rock4 206,76 216,68 226,76 224,84 208,84 8 e0
dots rockcracks 52,108 248,100 108,78 212,74 c0
poly jarabush1 16,96 30,78 46,96 42,102 20,102 2 e0
poly jarabush1_hi 22,92 31,80 40,92 2
dots jaradomain1 28,88 36,84 24,94 c10
poly jarabush2 66,92 78,76 92,92 88,98 70,98 2 e0
poly jarabush2_hi 72,88 79,78 88,88 10
dots jaradomain2 78,84 85,90 73,90 c14
poly jarabush3 268,94 282,78 298,94 294,100 272,100 2 e0
poly jarabush3_hi 274,90 283,80 292,90 10
dots jaradomain3 282,86 290,92 276,92 c14
poly jarabush4 130,74 142,60 156,74 152,80 134,80 2 e0
poly jarabush4_hi 136,70 143,62 152,70 10
poly jarabush5 178,72 190,58 204,72 200,78 182,78 2 e0
poly jarabush5_hi 184,68 191,60 200,68 10
line pinetrunk1 14,64 14,52 c6
poly pine1 4,54 14,28 24,54 2 e0
poly pine1_hi 9,50 14,32 19,50 10
line pinetrunk2 34,66 34,54 c6
poly pine2 24,56 34,34 44,56 2 e0
poly pine2_hi 29,52 34,38 39,52 10
line pinetrunk3 54,62 54,50 c6
poly pine3 45,52 54,30 64,52 2 e0
poly pine3_hi 50,48 54,34 59,48 10
line pinetrunk4 76,66 76,55 c6
poly pine4 67,57 76,38 86,57 2 e0
poly pine4_hi 72,53 76,42 81,53 10
rect hillgate 148,54,24,12 7
poly hillgap 152,66 168,66 162,52 158,52 8 e0
poly lobo_body 138,86 172,84 178,92 172,97 140,97 130,92 14 e0
poly lobo_head 168,80 182,74 190,82 184,88 172,88 14 e0
poly lobo_snout 184,82 194,84 186,88 14 e0
poly lobo_ear1 174,76 177,68 181,75 14 e0
poly lobo_ear2 180,75 184,68 187,76 14 e0
poly lobo_tail 128,92 116,98 130,97 14 e0
line lobo_leg 150,97 152,103 c0
line lobo_leg2 164,97 166,103 c0
dots lobo_nose 192,84 c0
dots lobo_eye 180,80 c0
line shadegrass1 20,126 24,118 c2
line shadegrass2 60,130 64,122 c2
line shadegrass3 250,128 254,120 c2
line shadegrass4 296,120 300,112 c2
line shadegrass5 108,120 112,113 c2
line shadegrass6 216,124 220,117 c2
ellipse lobo_shadow 152,101,34,3 0`,
    cycles: [],
    loops: [],
    overlays: [{ object: "hueso", at: [206, 112] }]
  },
  pinar: {
    version: 1,
    shot: "forest; a dark pine wood linking the hill and the cemetery, dry needles underfoot, a path running south and a gap east; moves: nothing",
    draw: `rect sky 0,0,320,44 2
rect sky_far 0,30,320,14 10
poly far_hill 0,40 60,26 120,38 180,24 240,38 320,32 320,44 0,44 2 e0
rect ground_far 0,44,320,26 2
rect ground_mid 0,70,320,32 0
rect ground_near 0,102,320,34 0
poly path_far 138,46 176,46 168,72 146,72 6
poly path_mid 146,72 168,72 182,102 132,102 6
poly path_near 132,102 182,102 210,136 104,136 6
line path_edge_l 138,46 104,136 c0
line path_edge_r 176,46 210,136 c0
poly path_stone_1 150,84 158,84 156,90 148,90 8
poly path_stone_2 128,116 140,116 138,124 124,124 8
poly path_stone_3 170,120 182,120 184,128 172,128 8
line needle_1 60,96 74,94 c10
line needle_2 210,92 226,94 c10
line needle_3 40,124 58,122 c10
line needle_4 236,124 256,122 c10
line needle_5 96,110 108,108 c10
line needle_6 214,108 226,110 c10
poly pine_far_1 96,44 104,18 112,44 6
poly pine_far_2 200,44 208,16 216,44 6
poly pine_far_3 150,46 158,24 166,46 6
rect trunk_far_1 102,42,5,8 6
rect trunk_far_2 206,42,5,8 6
rect trunk_far_3 156,44,5,7 6
poly pine_mid_1 30,86 46,34 62,86 2 e0
poly pine_mid_1b 34,62 46,26 58,62 2
rect trunk_mid_1 43,84,7,10 6
poly pine_mid_2 118,80 132,36 146,80 2 e0
poly pine_mid_2b 122,58 132,28 142,58 2
rect trunk_mid_2 129,78,7,9 6
poly pine_mid_3 190,82 204,34 218,82 2 e0
poly pine_mid_3b 194,58 204,26 214,58 2
rect trunk_mid_3 201,80,7,9 6
poly pine_mid_4 262,86 278,36 294,86 2 e0
poly pine_mid_4b 266,62 278,26 290,62 2
rect trunk_mid_4 275,84,7,10 6
poly pine_big_l 0,120 26,8 52,120 0
poly pine_big_l2 6,72 26,4 46,72 0
poly pine_big_l3 10,40 27,10 44,40 2
rect trunk_big_l 22,116,9,20 6 e0
poly pine_big_r 268,124 294,12 320,124 0
poly pine_big_r2 274,74 294,8 314,74 0
poly pine_big_r3 278,44 295,14 312,44 2
rect trunk_big_r 290,120,9,16 6 e0
poly branch_l_1 8,64 30,58 12,70 0
poly branch_l_2 312,70 286,62 306,76 0
line trunk_mark_l 24,124 24,132 c0
line trunk_mark_r 292,126 292,134 c0
dots needles_a 70,108 84,120 240,116 264,104 118,126 200,128 c10
dots needles_b 52,100 232,102 160,110 96,132 258,132 c2
poly gap_east 296,50 320,50 320,68 298,66 14
poly gap_east_dark 302,54 320,54 320,64 302,62 0
line gap_pine_l 298,48 298,70 c0
line gap_pine_r 318,48 318,70 c0
rect shade_path 150,58,14,6 mix:0,6@0.5
poly light_needles 140,52 158,52 150,58 146,58 14
poly headstone_hint 60,132 66,124 72,132 7
line horizon_soft 0,44 320,44 c10
dots sky_fleck 60,14 130,8 236,12 c14`,
    cycles: [],
    loops: [],
    overlays: []
  },
  colina_lobo: {
    version: 1,
    shot: "lowsun; a bare high rocky hill with a silver-leaved herb; {hierba lunar}; moves: nothing",
    draw: `rect sky_hi 0,0,320,44 14
rect sky_lo 0,34,320,20 9
ellipse sun 62,30,12,12 14
poly mount_far 0,54 60,30 118,54 150,54 214,26 282,54 320,54 320,58 0,58 6
poly mount_far2 120,54 214,28 306,54 306,58 120,58 6 e0
rect hill_far 0,54,320,18 6
poly ridge 0,66 90,58 180,64 320,60 320,74 0,74 8
rect ground_mid 0,72,320,26 12
rect ground_near 0,96,320,40 6
poly shadow_west 0,96 110,96 60,136 0,136 1
poly shadow_west2 0,96 70,96 30,136 0,136 0
poly sunpatch 150,100 300,96 320,136 130,136 14
poly rock_a 30,84 62,80 74,94 56,104 28,100 8
poly rock_a_top 30,84 62,80 68,88 34,90 12
line rock_a_crack 44,86 50,96 c0
poly rock_b 238,72 268,68 280,82 262,90 236,86 8
poly rock_b_top 238,72 268,68 273,75 243,77 12
line rock_b_crack 254,72 258,82 c0
poly rock_c 128,108 156,104 166,120 146,128 124,124 8
poly rock_c_top 128,108 156,104 161,112 133,114 12
line rock_c_crack 142,108 146,120 c0
poly rock_d 206,116 226,112 234,124 218,131 202,127 8
poly rock_d_top 206,116 226,112 230,118 210,120 12
poly rock_e 10,112 34,108 44,124 24,131 6,127 8
poly rock_e_top 10,112 34,108 38,115 14,117 12
poly rock_f 276,102 300,99 308,112 290,118 272,114 8
poly rock_f_top 276,102 300,99 303,105 279,107 12
dots grit 96,112 118,124 190,110 250,128 80,132 200,134 c6
dots grit2 140,96 240,90 40,120 300,134 c0
line grass_a 88,120 86,112 c2
line grass_a2 92,120 93,113 c10
line grass_a3 96,120 99,114 c2
line grass_b 172,92 171,86 c2
line grass_b2 176,92 178,87 c10
line grass_c 60,74 59,69 c2
line grass_c2 64,74 66,70 c10
line grass_d 262,94 261,89 c2
line grass_d2 266,94 268,90 c10
line grass_e 210,132 209,127 c2
line grass_e2 214,132 216,128 c10
poly path 150,136 170,118 188,118 200,136 7
poly path2 158,136 176,120 184,120 192,136 8
ellipse herb_soil 120,86,14,4 6
line herb_stem 121,82 121,62 c2
dots herb_leaf 117,72 125,70 119,64 126,62 c10
dots herb_spark 118,66 124,66 c15
poly gap_south 236,132 268,116 292,132 292,136 236,136 8 e0
poly gap_south_in 248,132 268,121 284,132 284,136 248,136 0`,
    cycles: [],
    loops: [],
    overlays: [{ object: "hierba_lunar", at: [112, 56] }]
  }
};

export const endings = {
  curar_cachorros: {
    version: 1,
    shot: "goldenhour; Rosa hugging the player at the perrera door as puppies open their eyes at her feet; moves: puppy eyes open one by one",
    draw: `rect sky 0,0,320,58 12
rect sunpatch 0,40,320,18 14
rect hill_far 0,52,320,14 5
rect ground 0,66,320,70 6
rect ground_lit 60,66,200,10 12 e0
rect wall 96,26,128,72 6 e0
rect wall_lit 96,26,30,72 12
line planks 140,30 140,94 c0
line planks2 200,30 200,94 c0
rect roof 88,12,144,16 4 e0
poly roof_sun 88,12 160,12 150,20 96,20 12
rect door 142,46,40,52 0 e14
rect door_open 146,50,32,48 14
rect door_dark 146,50,32,48 6
rect step 138,96,48,6 8 e0
rect lamp_bracket 236,40,10,4 0
rect lamp 240,44,8,8 14 e0
ellipse glow 244,48,20,20 14
rect lamp_post 242,52,4,44 0
rect signboard 60,44,26,14 6 e0
line dog1 30,104 44,104 c0
line dog2 280,108 296,108 c0
ellipse pup1 120,108,6,5 12 e0
ellipse pup2 140,112,6,5 12 e0
ellipse pup3 160,108,6,5 12 e0
ellipse pup4 180,112,6,5 12 e0
poly ear1a 115,104 118,99 120,104 12 e0
poly ear1b 124,104 127,99 129,104 12 e0
poly ear2a 135,108 138,103 140,108 12 e0
poly ear2b 144,108 147,103 149,108 12 e0
poly ear3a 155,104 158,99 160,104 12 e0
poly ear3b 164,104 167,99 169,104 12 e0
poly ear4a 175,108 178,103 180,108 12 e0
poly ear4b 184,108 187,103 189,108 12 e0
ellipse tail1 114,108,3,2 12 e0
ellipse tail4 187,112,3,2 12 e0
poly rosa 210,56 226,56 230,96 206,96 5 e0
ellipse rosa_head 218,46,7,8 12 e0
poly rosa_hair 209,44 227,44 224,36 212,36 6 e0
poly arm_rosa 210,60 198,78 203,82 214,64 5 e0
poly you 252,58 266,58 272,98 246,98 1 e0
ellipse you_head 259,48,7,8 12 e0
poly arm_you 252,62 240,76 244,81 256,66 1 e0
poly arm_link 232,74 248,74 248,82 232,82 12
ellipse rosa_shoe 210,96,5,2 0
ellipse you_shoe 266,98,5,2 0
rect centella 70,96,26,10 14 e0
poly centella_head 92,84 104,84 102,98 90,98 14 e0
poly c_ear1 92,84 95,77 98,84 14 e0
poly c_ear2 99,84 102,77 105,84 14 e0
poly c_tail 66,92 60,84 64,82 70,92 14 e0
line c_legs 76,106 76,112 c0
line c_legs2 88,106 88,112 c0
dots eye1 118,106 121,106 c0
dots eye2 138,110 141,110 c0
dots eye3 158,106 161,106 c0
dots eye4 178,110 181,110 c0
dots eye1b 118,106 121,106 c14
dots eye2b 138,110 141,110 c14
dots eye3b 158,106 161,106 c14
dots eye4b 178,110 181,110 c14
line grass1 20,124 24,116 c2
line grass2 40,126 45,118 c2
line grass3 300,124 304,116 c2
dots grassdots 60,120 110,124 230,120 270,126 c2
rect cloud 30,10,40,5 12
rect cloud2 210,6,50,5 12
line birds 120,18 126,14 132,18 c0
line birds2 150,12 156,8 162,12 c0`,
    cycles: [
      {
        name: "puppy_eyes_open",
        areas: ["eye1b", "eye2b", "eye3b", "eye4b"],
        colors: [14, 0],
        style: "rotate",
        sweep: true,
        ms: 600
      }
    ]
  },
  firmar_acta: {
    version: 1,
    shot: "lamplight; Alcalde Aurelio behind a walnut desk stamps the quarantine act under a flickering brass lamp; moves: lamp flicker",
    draw: `rect ceiling 0,0,320,12 0
rect wall 0,12,320,80 6
poly corner_shadow_l 0,12 30,12 18,92 0,92 0
poly corner_shadow_r 320,12 290,12 302,92 320,92 0
line wainscot 0,66 320,66 c0
line panel_a 60,66 60,92 c0
line panel_b 120,66 120,92 c0
line panel_c 260,66 260,92 c0
rect floor 0,92,320,44 6
line floor_plank_a 0,106 320,103 c0
line floor_plank_b 0,120 320,123 c0
rect baseboard 0,88,320,4 0
rect flag_l_pole 27,17,32,2 14
rect flag_l 30,20,26,48 4
rect flag_l_band 30,38,26,12 14
line flag_l_edge 30,20 30,68 c0
line flag_l_edge2 56,20 56,68 c0
rect flag_r_pole 261,17,32,2 14
rect flag_r 264,20,26,48 4
rect flag_r_band 264,38,26,12 14
line flag_r_edge 264,20 264,68 c0
line flag_r_edge2 290,20 290,68 c0
rect win 86,16,32,26 1 e0
rect win_blind 86,16,32,11 6
line win_mullion_v 102,27 102,42 c0
line win_mullion_h 86,34 118,34 c0
rect frame 138,16,44,36 0
rect frame_in 141,19,38,30 6
ellipse emblem 160,34,9,9 14
dots emblem_dots 160,30 156,37 164,37 c0
rect desk_light 16,84,288,3 14
poly desk_top 8,84 312,84 302,99 18,99 6 e0
rect desk_front 18,99,284,35 6
line grain_a 30,110 150,107 c0
line grain_b 44,123 190,125 c0
dots knot_a 78,115 79,115 c0
dots knot_b 232,113 233,113 c0
ellipse shadow_under 160,133,148,6 0
ellipse glow_outer 58,46,46,22 mix:14,6@0.5
ellipse glow_inner 58,46,22,11 14
rect lamp_stem 55,50,6,32 14
ellipse lamp_base 58,83,12,4 14
poly lamp_shade 40,34 76,34 70,50 46,50 14 e0
poly lamp_shade_dark 58,34 76,34 70,50 58,50 6
ellipse lamp_under 58,50,12,3 6
poly torso 156,46 254,46 264,98 146,98 0
poly shirt 197,52 219,52 223,92 193,92 14
poly tie 205,56 213,56 215,79 209,86 203,79 4
poly lapel_l 156,46 199,52 185,98 146,98 0
poly lapel_r 254,46 217,52 231,98 264,98 0
poly arm_left 178,58 122,72 124,83 183,70 0
ellipse hand 117,78,8,5 14
poly arm_right 246,54 270,80 262,89 238,62 0
ellipse head 205,30,15,17 14
poly head_shade 211,14 220,25 219,38 208,46 210,32 210,20 6
poly hair 189,23 205,10 223,22 219,14 204,4 190,15 0
poly paper 120,75 178,71 185,88 126,94 14 e0
line paper_line_a 130,81 168,78 c6
line paper_line_b 132,86 172,82 c6
ellipse seal 159,82,6,5 4
dots seal_dots 159,82 156,82 162,82 c0
rect book1 248,76,40,7 4 e0
rect book2 253,69,29,7 6 e0
line book_stripe 253,72 282,72 c14
`,
    cycles: [
      {
        name: "lamp_flicker",
        areas: ["glow_outer", "lamp_shade"],
        colors: [14, 6],
        style: "flicker",
        ms: [500, 1700]
      }
    ]
  },
  entregar_collar: {
    version: 1,
    shot: "institution; the mayor in the council office receives the silver collar over the quarantine record; moves: the collar glints",
    draw: `rect ceil 0,0,320,14 8
rect wall 0,14,320,82 8
line panel_a 0,30 320,30 c0
line panel_b 0,58 320,58 c0
dots wall_marks 40,22 120,22 240,22 300,44 30,44 c8
rect floor 0,96,320,40 8
line floor_line 0,110 320,110 c0
poly flag_l 52,24 92,24 92,66 72,56 52,66 2 e0
poly flag_l_shade 72,24 92,24 92,66 72,56 2
line flagpole_l 47,18 47,96 c0
ellipse flagpole_l_top 47,16,3,3 15
poly flag_r 232,24 272,24 272,66 252,56 232,66 15 e0
line flagpole_r 277,18 277,96 c0
ellipse flagpole_r_top 277,16,3,3 15
ellipse emblem 160,34,17,17 7 e0
ellipse emblem_in 160,34,11,11 8
ellipse emblem_dot 160,34,4,4 15
poly mayor_body 132,96 138,52 182,52 188,96 8 e0
poly mayor_sash 150,52 158,52 172,96 162,96 2
ellipse mayor_head 160,36,11,12 7 e0
poly mayor_hair 149,32 171,32 171,27 149,27 0
rect mayor_glasses 153,36,14,3 0
rect desk_top 40,88,240,12 7 e0
rect desk_front 46,100,228,36 8 e0
line desk_panel_1 96,100 96,136 c0
line desk_panel_2 160,100 160,136 c0
line desk_panel_3 224,100 224,136 c0
rect desk_shadow 46,100,228,4 0
rect acta 128,78,66,12 15 e0
line acta_line_1 136,82 186,82 c8
line acta_line_2 136,86 178,86 c8
poly hand 0,66 34,60 52,64 52,76 34,80 0,82 0 e0
ellipse hand_palm 46,70,8,7 7 e0
poly collar 118,74 202,74 198,88 122,88 15 e0
ellipse collar_hole 160,81,30,5 8
ellipse collar_glint 160,81,8,2 15
line collar_edge_a 122,76 198,76 c7
line glint_a 132,72 140,70 c15
line glint_b 188,72 180,70 c15
line glint_c 160,68 160,73 c15
poly chair_l 60,96 88,96 84,84 64,84 6 e0
poly chair_r 236,96 264,96 260,84 240,84 6 e0`,
    cycles: [
      {
        name: "collar_glint",
        areas: ["glint_a", "glint_b", "glint_c", "collar_glint"],
        colors: [15, 11],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ]
  }
};

export const cover = {
  shot: "the dwarf; moonlight palette; a tiny woman before a huge darkened kennel, puppy eyes glowing behind the bars; who will open the door before the puppies die?; moves: puppy eyes flicker, stars twinkle, the dog's tail wags",
  draw: `rect sky 0,120,480,150 1
rect horizon 0,252,480,40 9
ellipse moon 372,166,30,30 15
dots craters 364,158 380,176 356,172 c9
dots stars 60,150 122,186 182,142 250,170 318,140 428,202 c15
poly farhill 0,282 70,256 150,286 225,252 315,288 400,258 480,284 480,322 0,322 mix:1,0@0.5
rect ground 0,300,480,170 mix:0,1@0.5
poly trunk 44,302 58,302 55,238 46,238 0
line br1 50,252 28,224 c0
line br2 52,260 76,230 c0
line br3 50,272 32,252 c0
poly roof 92,226 240,146 388,226 0
line roofrim 240,146 388,226 c9
rect wall 114,222,252,206 0
line p1 150,232 150,420 c1
line p2 178,232 178,420 c1
line p3 302,232 302,420 c1
line p4 330,232 330,420 c1
rect door 190,288,100,140 0 e9
rect gap1 208,297,5,126 9
rect gap2 237,297,5,126 9
rect gap3 267,297,5,126 9
ellipse eye1 212,368,3,3 15
ellipse eye2 224,368,3,3 15
ellipse eye3 241,400,3,3 15
ellipse eye4 253,400,3,3 15
ellipse eye5 271,356,3,3 15
ellipse eye6 283,356,3,3 15
rect notice 312,330,20,24 15 e0
line n1 316,338 328,338 c0
line n2 316,344 328,344 c0
line n3 316,350 324,350 c0
line rail 372,408 472,386 c1
rect fpost1 396,392,6,34 0
rect fpost2 442,382,6,34 0
ellipse dogpatch 205,459,36,6 1
poly dress 134,402 164,402 172,456 126,456 0
ellipse head 149,388,10,11 0
rect leg1 140,452,7,13 0
rect leg2 154,452,7,13 0
line rosarim 164,404 172,454 c9
poly arm 134,410 122,438 128,441 140,415 0
ellipse body 214,448,13,9 0
ellipse dhead 227,436,6,6 0
poly ear 223,431 227,424 230,431 0
line dogrim 222,444 226,441 c9
poly tuft1 60,442 64,424 68,442 1
poly tuft2 330,448 334,432 338,448 1
poly tuft3 420,432 424,416 428,432 1
poly tuft4 100,456 104,442 108,456 1
dots pebbles 90,430 350,440 440,455 c1`,
  cycles: [
    {
      name: "eyes",
      areas: ["eye1", "eye2", "eye3", "eye4", "eye5", "eye6"],
      colors: [15, 9],
      style: "flicker",
      ms: [500, 1100]
    },
    {
      name: "stars",
      areas: ["stars"],
      colors: [15, 9],
      style: "flicker",
      ms: [700, 1500],
      scatter: true
    }
  ],
  loops: [
    {
      name: "tailwag",
      at: [186, 428],
      frames: [
        ["00......", ".0......", ".0......", "..0.....", "...0....", "........", "........", "........"],
        ["........", "0.......", ".0......", "..0.....", "..00....", "........", "........", "........"],
        ["........", "........", "........", "0.......", ".0......", ".00.....", "........", "........"]
      ],
      style: "pingpong",
      ms: 320
    }
  ],
  titleAt: "top"
};

export const boxart = {
  shot: "a hill at sundown; dusk palette; a lone small woman before a giant glowing moon-herb on the quarantined hill above a dark village; will the herb reach the dying puppies in time?",
  draw: `rect sky_top 0,0,480,96 1
rect sky_mid 0,96,480,58 5
rect sky_low 0,154,480,52 12
ellipse sun 240,172,40,26 14
poly village_l 0,196 0,178 26,178 26,168 34,168 34,178 60,178 60,186 84,186 84,174 108,174 108,196 0,196 0
poly village_r 300,200 300,182 330,182 330,170 342,170 342,182 372,182 372,190 402,190 402,176 428,176 428,200 300,200 0
rect church_tower 150,150,22,52 0
poly church_roof 146,150 161,128 176,150 0
rect church_cross_v 159,116,4,16 0
rect church_cross_h 152,122,18,4 0
dots windows_v 156,186 166,186 c14
dots windows_r 318,190 352,192 386,196 414,186 c14
poly hill_far 0,214 130,200 260,212 480,206 480,236 0,236 5
poly hill 0,244 90,226 200,240 320,228 480,238 480,305 0,305 5 e0
poly path 218,305 236,258 252,258 268,305 12 e0
rect stem 234,148,10,118 2
poly leaf_l1 234,196 168,158 158,176 232,214 11 e0
poly leaf_r1 244,188 312,148 322,168 246,208 11 e0
poly leaf_l2 234,168 190,116 210,108 240,160 11 e0
poly leaf_r2 244,162 292,110 310,124 248,176 11 e0
poly leaf_top 239,150 222,96 240,78 258,96 243,150 11 e0
poly leaf_l1_hi 226,196 182,166 178,172 228,204 15
poly leaf_r1_hi 254,190 300,156 304,164 254,200 15
poly leaf_top_hi 240,140 230,100 240,86 246,100 242,140 15
ellipse glow 239,120,60,46 mix:11,12@0.5
dots leaf_spark 200,120 268,132 240,96 176,170 306,152 c15
rect body_rosa 150,256,14,30 0
poly skirt_rosa 146,286 168,286 172,302 142,302 0
ellipse head_rosa 157,248,7,7 0
rect bun_rosa 152,240,10,5 0
poly arm_rosa 164,262 178,272 175,278 161,268 0
ellipse basket 183,275,8,6 6 e0
ellipse head_rim 155,246,4,3 12
poly puppy_a 300,286 320,286 322,296 298,296 0
ellipse puppy_head 322,282,6,5 0
poly tail_pup 298,284 290,276 293,288 0
poly puppy_b 340,292 356,292 358,300 338,300 0
ellipse puppy_head_b 358,289,5,4 0
dots pup_eyes 323,281 359,288 c12
line fence_1 60,258 60,240 c0
line fence_2 96,252 96,236 c0
line fence_3 132,254 132,238 c0
line fence_top 52,246 140,244 c0
dots grave_l 420,262 444,268 c0
poly cross_g 428,246 431,246 431,254 437,254 437,258 431,258 431,266 428,266 428,258 422,258 422,254 428,254 0
line branch 24,300 60,288 c0
dots birds 120,96 150,84 300,88 330,110 c0
rect cleared_bottom_band 0,305,480,95 bg`,
  titleAt: "bottom"
};

// The colour the cover and the box art stand on, as the world states it (BRIEF.md §7); a world that states none has none: the game measures it from the rooms.
export const bg = 6;
