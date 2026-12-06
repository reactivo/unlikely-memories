// Pictures for "Los dados cargados" (shared by the world's languages): one per room (10) and one per ending (2), as the world's AI drew them in the short notation
// (BRIEF.md §7); the poster of its page (cover) and its box art. Written by tools/world.mjs add from the hand-in.

export default {
  dormitorio: {
    version: 1,
    shot: "noon; a small pension bedroom with an unmade bed, a chair against the wall and the swollen north door; {silla}, {puerta hinchada}; moves: nothing",
    draw: `rect wall 0,0,320,80 14
rect wall_shade 0,0,320,10 6
line ceiling_beam 0,12 320,12 c6
rect floor 0,80,320,56 6
rect floor_band1 0,80,320,10 12
rect floor_band2 0,90,320,12 6
rect floor_band3 0,110,320,10 0
line plank1 0,86 320,86 c0
line plank2 0,100 320,100 c0
line plank3 0,118 320,118 c0
line plank4 0,130 320,130 c0
poly door_frame 132,14 188,14 188,80 132,80 6 e0
poly puerta_hinchada 138,18 182,18 186,80 134,80 6 e0
poly puerta_swollen 142,22 172,22 174,76 142,76 12 e0
line door_crack 158,30 160,52 157,74 c0
dots door_nails 150,40 172,40 150,62 172,62 c0
ellipse door_handle 176,58,2,2 14
rect window_frame 236,18,64,40 6
rect window 242,24,52,28 15
line window_mullion_v 268,24 268,52 c6
line window_mullion_h 242,38 294,38 c6
poly light_patch 210,82 300,82 316,134 180,134 14
poly bed_shadow 12,66 128,66 140,84 4,84 0
rect bed_frame 10,52,112,14 6
rect mattress 12,40,108,16 15
line mattress_seam 12,48 120,48 c7
poly blanket 20,34 96,36 112,52 26,54 4 e0
poly blanket_fold 30,38 58,39 52,52 26,51 12 e0
line blanket_wrinkle 44,42 66,44 c0
line blanket_wrinkle2 70,42 92,45 c0
ellipse pillow 24,32,12,6 15 e7
rect bed_leg1 10,64,6,14 6
rect bed_leg2 114,64,6,14 6
poly chair_shadow 232,72 300,72 308,82 226,82 0
rect silla_back 252,28,10,30 6
rect silla_seat 244,54,44,8 6
rect silla_leg1 246,60,6,18 6
rect silla_leg2 280,60,6,18 6
line silla_slat 254,36 262,36 c0
line silla_slat2 254,45 262,45 c0
poly rug 150,96 226,96 240,122 138,122 4 e0
poly rug_inner 160,102 218,102 228,117 150,117 12 e0
rect side_table 108,58,18,6 6
rect table_leg 114,64,5,16 6
dots wall_crack 40,20 44,28 41,36 c6
dots wall_crack2 214,24 210,32 c6
dots fly1 190,44 226,30 c0
dots fly2 205,52 250,58 c0
rect baseboard 0,74,320,6 6`,
    cycles: [],
    overlays: [{ object: "recado", at: [116, 40] }]
  },
  pasillo: {
    version: 1,
    shot: "lamplight; a narrow pensión hallway seen from your room, closed room doors either side, open front door at the far end with daylight beyond; {puerta}; moves: nothing",
    draw: `poly ceiling 0,0 320,0 320,20 240,36 80,36 0,20 mix:0,6@0.5
line beam_l 60,0 118,34 c0
line beam_r 260,0 202,34 c0
poly wall_left 0,20 80,36 80,98 0,136 mix:0,6@0.5
poly wall_right 320,20 240,36 240,98 320,136 mix:0,6@0.5
poly wall_back 80,36 240,36 240,98 80,98 6
poly floor_base 0,136 80,98 240,98 320,136 mix:0,6@0.5
poly floor_far 80,98 240,98 268,108 52,108 mix:6,14@0.5
poly floor_mid 52,108 268,108 296,120 24,120 6
line edge_far 52,108 268,108 c0
line edge_mid 24,120 296,120 c0
line board_1 96,104 40,136 c0
line board_2 160,102 160,136 c0
line board_3 224,104 280,136 c0
poly pool_light 148,98 194,98 234,134 110,134 14
poly rug 152,100 190,100 224,136 120,136 4 e0
poly rug_inner 160,104 182,104 206,132 138,132 6
dots rug_tufts 150,112 172,122 196,116 166,128 12 c14
poly mat 138,98 184,98 192,105 130,105 0
poly patch_l 110,44 130,44 128,98 106,98 14
poly patch_r 192,44 210,44 216,98 194,98 6
rect doorway 142,42,36,32 9
rect outside_ground 142,74,36,24 12
ellipse sun 168,55,5,5 15
line frame_l 142,42 142,98 c0
line frame_r 178,42 178,98 c0
line frame_top 142,42 178,42 c0
poly lintel 142,42 178,42 178,47 142,47 0
poly open_door 140,46 114,56 114,110 140,98 6 e0
poly open_door_panel 131,56 121,61 121,98 131,94 0
line corner_l 80,36 80,98 c0
line corner_r 240,36 240,98 c0
line wainscot_l 4,94 74,82 c0
line wainscot_r 246,82 316,94 c0
poly door_l_far 52,52 74,47 74,106 52,112 mix:0,6@0.5 e0
poly door_l_far_pan 57,60 69,57 69,88 57,92 6
poly door_l_far_pan2 57,94 69,91 69,104 57,107 6
dots knob_l_far 70,84 c14
poly door_l_near 8,70 46,60 46,124 8,135 mix:0,6@0.5 e0
poly door_l_near_pan 16,79 38,72 38,102 16,110 6
poly door_l_near_pan2 16,112 38,105 38,122 16,129 6
dots knob_l_near 40,94 c14
poly door_r_far 268,52 246,47 246,106 268,112 mix:0,6@0.5 e0
poly door_r_far_pan 263,60 251,57 251,88 263,92 6
poly door_r_far_pan2 263,94 251,91 251,104 263,107 6
dots knob_r_far 250,84 c14
poly door_r_near 312,70 274,60 274,124 312,135 mix:0,6@0.5 e0
poly door_r_near_pan 304,79 282,72 282,102 304,110 6
poly door_r_near_pan2 304,112 282,105 282,122 304,129 6
dots knob_r_near 280,94 c14
line crack_back 210,58 204,66 209,71 c0
line floor_scratch 120,124 138,122 c0
line floor_scratch2 210,112 226,114 c0
dots wall_marks 60,44 232,40 c8
poly ceiling_stain 150,8 176,8 184,14 142,14 mix:0,6@0.5`
  },
  entrada_posada: {
    version: 1,
    shot: "lamplight; the dim hall of a village inn at morning, a bright north doorway behind the reception counter; {mostrador}, {puerta norte}, {puerta comedor}, {puerta cocina}, {campana}, {tintero}, {reloj}, {alfombra}; moves: nothing",
    draw: `rect ceiling 0,0,320,13 0
rect beam_a 40,13,12,8 0
rect beam_b 268,13,12,8 0
rect wall 0,13,320,79 6
rect wall_low 0,60,320,32 6
line dado_l 0,60 126,60 c0
line dado_r 194,60 320,60 c0
rect doorframe_n 126,24,68,68 0
rect doorway 131,29,58,63 15
rect plaza_low 131,64,58,28 14
poly torre 152,38 158,30 164,38 164,64 131,64 131,38 8
poly torre_top 150,30 166,30 158,22 8
rect tower_lit 156,40,3,10 9
rect door_west 14,32,50,60 0
rect door_west_in 19,37,40,55 6
line plank_w1 32,37 32,92 c0
line plank_w2 46,37 46,92 c0
rect door_east 256,32,50,60 0
rect door_east_in 261,37,40,55 6
line plank_e1 274,37 274,92 c0
line plank_e2 288,37 288,92 c0
rect floor 0,92,320,44 6
line plank_f1 0,104 320,104 c0
line plank_f2 0,119 320,119 c0
poly light_spill 139,92 181,92 218,136 102,136 14
rect rug 18,110,96,20 4
rect rug_in 24,114,84,12 12
rect rug_core 33,117,66,6 4
rect shelf 46,30,76,4 0
rect bottle_1 54,19,6,11 10
rect bottle_2 68,17,7,13 4
rect bottle_3 83,21,6,9 14
rect bottle_4 99,18,6,12 9
rect counter_top 52,74,156,13 14
rect counter_top_shade 52,85,156,3 0
rect counter_front 58,88,144,48 6
rect counter_side 202,74,16,62 0
line plank_c1 86,92 86,134 c0
line plank_c2 122,92 122,134 c0
line plank_c3 158,92 158,134 c0
rect counter_foot 58,128,160,8 0
rect tintero 118,66,9,8 0
rect tintero_glint 120,68,2,2 15
ellipse campana 92,72,7,4 14 e0
rect campana_base 85,75,14,2 0
ellipse campana_knob 92,67,2,2 0
ellipse reloj 236,22,8,8 15 e0
line reloj_h 236,22 236,17 c0
line reloj_m 236,22 240,23 c0
dots ganchos 210,44 218,44 226,44 c0
line crack_1 20,14 26,24 22,33 c0
line crack_2 300,50 294,58 299,66 c0
dots wall_marks 70,46 140,44 250,48 108,54 c0`,
    cycles: [],
    overlays: [{ object: "registro", at: [146, 59] }]
  },
  comedor_posada: {
    version: 1,
    shot: "cafe; a pensión dining room in the morning, wooden tables with uncleared coffee cups, a corner table where dice sit, a doorway east; {dados}; moves: steam above the coffee pot",
    draw: `rect wall 0,0,320,64 14
line wall_crack1 92,18 108,22 c6
line wall_crack2 214,12 226,20 c6
rect wainscot 0,64,320,26 6
line wainscot_top 0,64 320,64 c0
line wainscot_grain 10,74 70,74 c0
line wainscot_grain2 150,80 240,80 c0
line wainscot_grain3 260,71 310,71 c0
rect floor 0,90,320,46 4
line floor_b1 0,104 320,104 c0
line floor_b2 0,120 320,120 c0
line floor_j1 60,90 52,104 c0
line floor_j2 180,104 172,120 c0
line floor_j3 260,90 268,104 c0
line floor_j4 110,120 104,136 c0
line floor_j5 300,120 306,136 c0
poly sunpatch 26,96 96,96 124,136 4,136 14
rect door_frame 258,8,56,84 6 e0
rect door_dark 266,15,42,72 0
poly door_ajar 266,15 248,22 248,88 266,90 6 e0
line door_ajar_panel 252,32 262,30 c0
line door_ajar_panel2 252,58 262,56 c0
rect door_step 262,87,50,5 7
rect win_frame 14,8,56,40 6 e0
rect win_glass 19,13,46,30 11
line win_bar_v 42,13 42,43 c6
line win_bar_h 19,28 65,28 c6
dots win_glint 26,18 52,36 c15
rect sill 12,46,60,4 6
rect sideboard 112,36,92,8 6 e0
rect sideboard_body 118,44,80,22 6
rect sideboard_leg1 122,66,6,10 6
rect sideboard_leg2 188,66,6,10 6
line sideboard_grain 126,52 190,52 c0
line sideboard_grain2 126,59 176,59 c0
poly pot_body 142,28 162,28 166,36 138,36 8 e0
poly pot_lid 146,23 158,23 162,28 142,28 8
rect pot_knob 150,19,4,4 0
line pot_spout 162,31 172,26 c0
line pot_handle 138,31 130,27 c0
ellipse cup1 132,33,4,2 15
ellipse cup2 178,33,4,2 15
dots steam1 150,12 154,8 c15
dots steam2 146,14 158,11 c7
ellipse plate1 130,40,6,1 7
poly corner_top 10,54 72,54 78,64 4,64 6 e0
line corner_top_lit 12,55 70,55 c14
rect corner_leg1 12,64,6,18 6
rect corner_leg2 62,64,6,18 6
ellipse corner_cup 26,51,4,2 15
ellipse corner_cup2 52,52,4,2 7
dots corner_crumbs 36,57 44,55 c6
poly main_top 112,86 228,86 244,104 96,104 6 e0
line main_top_lit 116,88 224,88 c14
rect main_leg1 116,104,9,26 6
rect main_leg2 218,104,9,26 6
ellipse main_plate1 140,95,8,2 15
ellipse main_plate2 196,94,8,2 15
ellipse main_cup1 162,93,4,2 7
ellipse main_cup2 172,99,4,2 15
ellipse main_cup3 128,99,4,2 7
dots table_crumbs 150,100 185,91 c8
poly chair_l_back 74,84 92,84 92,88 74,88 6
rect chair_l_backpost1 74,88,5,26 6
rect chair_l_backpost2 87,88,5,26 6
poly chair_l_seat 70,112 98,112 102,120 66,120 7 e0
rect chair_l_leg1 68,120,5,14 6
rect chair_l_leg2 94,120,5,14 6
poly chair_r_back 240,86 258,86 258,90 240,90 6
rect chair_r_post1 240,90,5,22 6
rect chair_r_post2 253,90,5,22 6
poly chair_r_seat 236,110 264,110 268,118 232,118 7 e0
rect chair_r_leg1 234,118,5,15 6
rect chair_r_leg2 260,118,5,15 6
poly small_top 214,62 258,62 264,71 208,71 6 e0
rect small_leg 232,71,6,20 6
ellipse small_cup 236,58,4,2 15
rect picture1 100,8,18,14 6
rect picture1_in 103,11,12,8 9
rect picture2 200,10,14,12 6
rect picture2_in 203,13,8,6 12
rect shelf 84,30,20,4 6
rect bottle1 88,22,4,8 2
rect bottle2 96,20,5,10 4
line shadow_main 100,128 240,128 c0
line shadow_corner 8,82 74,82 c0`,
    cycles: [{ name: "steam", areas: ["steam1", "steam2"], colors: [15, 7], style: "pingpong", ms: 800 }],
    overlays: [{ object: "dados", at: [32, 40] }]
  },
  cocina_posada: {
    version: 1,
    shot: "cafe; la cocina de la pensión a la mañana, con la lumbre baja, el puchero al fuego, la mesa puesta para el café, ollas en el estante y el delantal colgado; {puerta} al oeste, {lumbre}, {puchero}, {mesa}, {estante}, {delantal}, {ventana}; moves: la llama de la lumbre",
    draw: `rect wall 0,0,320,84 14
line wall_crack_1 36,14 44,26 40,34 c12
line wall_crack_2 128,8 124,20 130,28 c12
line wall_mark_1 226,40 234,40 c12
line wall_mark_2 96,20 102,20 c12
rect beam 0,0,320,9 6
line beam_grain 20,4 300,4 c0
rect wainscot 0,62,320,22 6
line wainscot_top 0,62 320,62 c0
line wainscot_p1 30,66 30,82 c0
line wainscot_p2 90,66 90,82 c0
line wainscot_p3 150,66 150,82 c0
line wainscot_p4 210,66 210,82 c0
line wainscot_p5 270,66 270,82 c0
rect floor 0,84,320,52 4
line floor_band_1 0,102 320,102 c5
line floor_band_2 0,120 320,120 c5
line floor_plank_1 60,88 44,102 c5
line floor_plank_2 130,88 120,102 c5
line floor_plank_3 200,88 206,102 c5
line floor_plank_4 270,88 288,102 c5
line floor_plank_5 100,106 84,120 c5
line floor_plank_6 176,106 170,120 c5
line floor_plank_7 252,106 268,120 c5
poly glowfloor 232,88 292,88 314,130 262,130 14
rect door 6,26,36,58 6 e0
rect door_panel_1 12,36,11,18 0
rect door_panel_2 27,36,11,18 0
rect door_panel_3 12,60,26,16 0
rect door_knob 36,54,3,3 14
rect hearth 54,30,92,54 7 e0
rect hearth_opening 64,52,72,32 0
rect hearth_lintel 54,30,92,8 8
dots hearth_stone_1 60,44 74,38 92,44 122,40 c0
poly log_1 74,74 104,70 110,76 78,79 6
poly log_2 120,74 96,70 90,76 116,79 6
poly flame_a 82,66 88,52 94,66 12
poly flame_b 100,68 107,50 114,68 14
poly flame_c 90,68 96,58 102,68 14
line pot_chain 100,18 100,34 c0
rect pot 78,34,46,16 0
ellipse pot_rim 101,34,23,4 8
rect pot_lid 92,29,18,5 8
ellipse pot_knob 101,28,3,3 0
rect shelf 158,22,96,6 6
rect shelf_bracket_1 166,28,5,6 6
rect shelf_bracket_2 240,28,5,6 6
rect olla_1 168,8,16,14 7 e0
ellipse olla_1_top 176,8,8,2 15
rect olla_2 194,10,14,12 6 e0
ellipse olla_2_top 201,10,7,2 14
rect jar_1 216,6,12,16 15 e0
rect jar_2 236,12,14,10 8 e0
line hook_1 168,40 168,44 c0
line spoon_1 166,44 170,44 168,56 c0
line hook_2 182,40 182,44 c0
line ladle 180,44 184,44 182,58 c0
line hook_3 196,40 196,44 c0
line spoon_2 194,44 198,44 196,54 c0
line apron_nail 268,34 268,36 c0
poly apron 258,36 278,36 281,66 274,72 254,72 253,44 15 e0
line apron_strap_1 258,36 254,28 c0
line apron_strap_2 278,36 282,28 c0
line apron_fold_1 262,48 262,64 c7
line apron_fold_2 272,48 272,64 c7
rect winframe 288,14,28,40 6 e0
rect win_pane_1 292,18,9,14 11
rect win_pane_2 305,18,9,14 11
rect win_pane_3 292,36,9,14 11
rect win_pane_4 305,36,9,14 11
line win_bar_h 288,34 316,34 c6
line win_bar_v 302,14 302,54 c6
rect tabletop 140,78,100,9 6 e0
rect table_leg_1 147,87,9,28 6
rect table_leg_2 224,87,9,28 6
line table_grain 150,82 230,82 c0
ellipse coffee_pot 182,68,9,8 0
poly coffee_spout 190,66 198,62 192,71 0
rect coffee_pot_lid 178,59,9,3 0
ellipse cup_1 208,74,5,3 15
ellipse cup_2 160,74,5,3 15
rect tray 150,75,80,3 8
rect stool 46,104,26,6 6 e0
rect stool_leg_1 50,110,5,16 6
rect stool_leg_2 64,110,5,16 6`,
    cycles: [
      {
        name: "lumbre",
        areas: ["flame_a", "flame_b"],
        colors: [12, 14],
        style: "flicker",
        ms: [500, 1500]
      }
    ],
    overlays: []
  },
  plaza: {
    version: 1,
    shot: "noon; a village plaza with a bright stone fountain and the church to the north, arcades east and west; {fountain}, {iglesia}, {porches}, {guardia}; moves: the guardia strolls, the fountain sparkles",
    draw: `rect sky 0,0,320,26 9
rect sky_low 0,26,320,16 11
ellipse sun 264,12,9,9 15
rect church_body 132,20,56,32 14
poly church_gable 126,20 160,6 194,20 6
rect church_tower 150,2,20,20 14
poly tower_cap 146,2 160,-6 174,2 6
rect church_side 134,22,6,28 6
poly door_arch 150,52 150,40 160,34 170,40 170,52 6
rect tower_bell 156,8,8,8 0
poly flank_l_roof 92,30 113,20 134,30 6
rect flank_r 190,30,34,22 14
poly flank_r_roof 186,30 207,20 228,30 6
rect arcade_l 0,34,100,64 14
rect arcade_l_side 0,34,12,64 6
poly arcade_l_roof 0,34 50,18 100,34 6
poly arch_l1 10,98 10,72 22,64 34,72 34,98 0
poly arch_l2 44,98 44,74 54,67 64,74 64,98 0
poly arch_l3 74,98 74,75 82,69 90,75 90,98 0
rect arcade_r 220,34,100,64 14
rect arcade_r_side 308,34,12,64 6
poly arcade_r_roof 220,34 270,18 320,34 6
poly arch_r1 286,98 286,72 298,64 310,72 310,98 0
poly arch_r2 256,98 256,74 266,67 276,74 276,98 0
poly arch_r3 230,98 230,75 238,69 246,75 246,98 0
rect floor_far 0,52,320,14 12
rect floor_mid 0,66,320,28 12
rect floor_near 0,94,320,42 6
line cob_1 20,74 60,74 c6
line cob_2 90,80 150,80 c6
line cob_3 190,74 260,74 c6
line cob_4 30,90 110,90 c6
line cob_5 210,88 300,88 c6
line cob_6 14,108 90,108 c0
line cob_7 130,104 210,104 c0
line cob_8 240,116 312,116 c0
line cob_9 60,124 170,124 c0
rect step_plaza 118,52,84,6 6
ellipse fountain_shadow 160,116,46,6 0
ellipse fountain_base 160,104,40,10 15
ellipse fountain_base_in 160,102,32,7 11
ellipse fountain_col_base 160,96,12,4 15
rect fountain_col 154,66,12,32 15
rect fountain_col_shade 162,66,4,32 11
ellipse fountain_bowl 160,66,22,6 15
ellipse fountain_bowl_in 160,65,16,3 11
rect fountain_top 157,48,6,16 15
ellipse fountain_finial 160,47,5,4 15
line water_l 152,68 138,96 c11
line water_r 168,68 182,96 c11
line water_l2 156,70 150,98 c11
line water_r2 164,70 170,98 c11
dots water_glints 146,84 174,84 160,90 154,78 168,78 c15
ellipse bush_l 84,44,9,7 2
ellipse bush_r 236,44,9,7 2
ellipse bush_l2 84,41,5,4 10
ellipse bush_r2 236,41,5,4 10
dots birds 120,12 132,8 196,14 c0
line lintel_l 10,70 34,70 c6
line lintel_r 286,70 310,70 c6`,
    cycles: [
      {
        name: "sparkle",
        areas: ["water_glints"],
        colors: [15, 11],
        style: "pingpong",
        ms: 420,
        scatter: true
      }
    ],
    overlays: [{ object: "guardia", at: [214, 92], tall: 34 }]
  },
  bodega: {
    version: 1,
    shot: "cellar; a cool dark wine cellar with barrels, bottles and an east stair; {barrel}, {botellas}, {escalera}; moves: lamp flame",
    draw: `rect back 0,0,320,136 0
rect far_wall 0,14,320,82 8
rect far_wall_dark 0,14,320,18 0
rect floor_far 0,88,320,12 6
rect floor_mid 0,100,320,16 6
rect floor_near 0,116,320,20 0
rect floor_band_a 0,100,320,4 0
rect floor_band_b 0,116,320,4 0
line beam_1 0,26 320,22 c0
line beam_2 0,48 320,45 c0
poly stair_arch 238,28 312,24 312,112 238,116 1 e0
rect stair_beyond 250,40,58,64 7
rect stair_top_light 252,40,54,10 15
rect step_1 252,58,54,6 8
rect step_2 252,72,54,6 7
rect step_3 252,86,54,6 8
rect step_4 252,100,54,6 7
line stair_l 238,30 250,112 c0
line stair_r 312,26 312,112 c0
rect barrel_l_body 18,54,54,52 6 e0
ellipse barrel_l_top 45,54,27,8 6 e0
ellipse barrel_l_lid 45,54,18,5 14
rect barrel_l_shade 18,54,12,52 0
line hoop_l_1 22,68 68,68 c0
line hoop_l_2 22,88 68,88 c0
rect barrel_c_body 92,60,62,50 6 e0
ellipse barrel_c_top 123,60,31,9 6 e0
ellipse barrel_c_lid 123,60,21,6 14
rect barrel_c_shade 92,60,13,50 0
line hoop_c_1 96,75 150,75 c0
line hoop_c_2 96,96 150,96 c0
rect barrel_back_body 150,44,42,34 8 e0
ellipse barrel_back_top 171,44,21,6 8 e0
rect barrel_s_body 126,92,48,28 6 e0
ellipse barrel_s_top 150,92,24,6 14 e0
line hoop_s_1 130,103 170,103 c0
line hoop_s_2 130,114 170,114 c0
rect shelf 8,30,120,8 6 e0
line shelf_edge 8,38 128,38 c0
rect shelf_shadow 8,38,120,5 0
rect bottle_a 22,12,8,18 2
rect bottle_b 38,8,9,22 4
rect bottle_c 57,13,8,17 1
rect bottle_d 76,10,9,20 2
rect bottle_e 100,14,8,16 4
rect bottle_f 116,11,7,19 1
dots bottle_glints 24,15 41,11 60,16 79,13 103,17 118,14 c15
rect crate 190,96,42,26 6 e0
line crate_x_1 190,96 232,122 c0
line crate_x_2 232,96 190,122 c0
rect crate_light 190,96,42,5 14
line cord 154,0 154,34 c0
poly lamp_shade 132,34 176,34 168,48 140,48 6 e0
rect lamp_shade_lit 140,40,28,8 14
ellipse bulb 154,50,8,6 14
poly flame_a 154,42 151,49 157,49 14
poly flame_b 154,43 152,47 156,47 12
ellipse lamp_glow 154,52,44,22 mix:14,6@0.5
ellipse floor_light 154,124,82,8 14
rect lamp_pool 118,118,74,6 14
rect lamp_pool_dark 118,124,74,4 6
line floor_crack_1 40,128 88,124 c0
line floor_crack_2 206,132 262,126 c0
line wall_mortar_1 20,60 78,57 c8
line wall_mortar_2 96,34 146,32 c8
line wall_mortar_3 22,78 70,76 c0
dots dust_1 70,104 132,110 210,84 c7
poly door_east_sign 292,22 306,22 300,15 14
rect pillar_l 232,24,8,92 6 e0
rect pillar_r 306,22,6,96 6 e0
line barrel_staves_l 38,58 38,102 c0
line barrel_staves_l2 55,58 55,102 c0
line barrel_staves_c 116,64 116,108 c0
line barrel_staves_c2 134,64 134,108 c0`,
    cycles: [{ name: "lamp_light", areas: ["lamp_pool"], colors: [14, 6], style: "flicker", ms: [700, 2200] }],
    overlays: []
  },
  casa_partera: {
    version: 1,
    shot: "lamplight; a tidy 1946 midwife's house, bottles and dried herbs, Doña Paca watching; {dona paca}; moves: the lamp flame flickers",
    draw: `rect wall 0,0,320,96 6
rect ceiling 0,0,320,10 0
rect side_shade_l 0,10,22,108 0
rect side_shade_r 298,10,22,108 0
rect floor 0,96,320,40 6
poly floor_lit 118,96 214,96 244,136 88,136 14
line floor_board_1 0,108 320,108 c0
line floor_board_2 0,122 320,122 c0
line floor_grain_1 28,104 92,104 c0
line floor_grain_2 222,116 300,116 c0
rect door_west 18,38,42,84 0
poly door_west_edge 60,38 66,44 66,122 60,122 6 e0
rect door_west_floor 8,122,62,6 6
rect window 132,22,58,38 1
rect window_sill 126,60,70,5 14
line window_frame_v 161,22 161,60 c0
line window_frame_h 132,41 190,41 c0
rect window_light 136,26,22,12 9
line herb_bar 92,18 236,18 c0
line herb_string_1 108,18 104,38 c0
line herb_string_2 126,18 130,34 c0
line herb_string_3 204,18 200,40 c0
line herb_string_4 224,18 228,36 c0
ellipse herbs_1 104,42,6,9 2
ellipse herbs_2 130,38,5,8 10
ellipse herbs_3 200,44,6,10 2
ellipse herbs_4 228,40,5,8 10
line herb_leaf_1 101,40 107,46 c0
line herb_leaf_2 127,36 133,42 c0
line herb_leaf_3 197,42 203,48 c0
line herb_leaf_4 225,38 231,44 c0
rect shelf_back 224,52,78,8 0
rect shelf_top 220,50,86,4 14
rect bottle_1 232,28,8,22 11
rect bottle_2 246,34,7,16 12
rect bottle_3 260,26,9,24 1
rect bottle_4 276,36,8,14 14
rect bottle_5 288,30,7,20 15
line bottle_neck_1 235,24 237,28 c0
line bottle_neck_3 263,22 266,26 c0
rect shelf_low 226,74,70,7 0
rect cloth_stack_1 234,66,18,8 15
rect cloth_stack_2 236,62,14,5 7
rect cloth_stack_3 266,68,20,6 11
ellipse basin 202,104,22,7 7
ellipse basin_inner 202,101,14,4 1
rect basin_stand 196,110,12,16 0
rect table 54,82,74,10 6 e0
rect table_leg_1 60,92,8,30 0
rect table_leg_2 112,92,8,30 0
rect table_cloth 50,80,82,7 15
rect table_bottle_1 66,58,8,22 12
rect table_bottle_2 82,64,7,16 11
rect table_jar 100,62,12,18 7
ellipse table_jar_lid 106,60,7,2 15
dots shelf_dust 238,47 252,47 281,47 c14
rect lamp_cord 154,10,2,16 0
poly lamp_shade 140,30 172,30 166,42 146,42 14 e0
rect lamp_body 151,42,12,5 6
ellipse lamp_glow 156,50,34,17 mix:14,6@0.5
rect flame_t1 153,36,3,4 12
rect flame_t2 158,36,3,4 14
poly dona_paca_legs 214,100 224,100 226,124 214,124 1
poly dona_paca_skirt 204,66 238,66 246,104 196,104 1 e0
poly dona_paca_torso 208,38 234,38 238,70 204,70 1 e0
poly dona_paca_arm_l 206,42 198,70 204,72 212,46 1 e0
poly dona_paca_arm_r 232,42 244,66 239,70 226,46 1 e0
ellipse dona_paca_head 221,27,11,13 12 e0
ellipse dona_paca_bun 221,15,7,4 0
line dona_paca_hem 203,100 239,100 c0
line dona_paca_shoe_l 210,124 226,124 c0
rect dona_paca_apron 213,58,18,38 15
line apron_tie_1 213,68 231,68 c6
line apron_tie_2 213,82 231,82 c6
dots paces_bottles 70,74 88,75 105,78 241,43 276,43 291,43 c0
rect rug 96,124,132,10 4
line rug_stripe_1 108,124 108,134 c14
line rug_stripe_2 132,124 132,134 c14
line rug_stripe_3 156,124 156,134 c14
line rug_stripe_4 180,124 180,134 c14
rect cast_shadow_dona 190,124,78,6 0
rect cast_shadow_table 46,122,96,5 0`,
    cycles: [
      {
        name: "lamp_flicker",
        areas: ["flame_t1", "flame_t2", "lamp_glow", "lamp_shade"],
        colors: [14, 12, 6],
        style: "flicker",
        ms: [600, 1800]
      }
    ],
    overlays: []
  },
  iglesia: {
    version: 1,
    shot: "lamplight; the dim church interior with a bare altar and the sacristy door; {puerta sacristia}; moves: a candle flame flickers",
    draw: `rect ceiling 0,0,320,20 0
rect wall 0,18,320,70 6
line mortar1 0,40 320,40 c0
line mortar2 0,62 320,62 c0
line crack1 60,24 66,38 c0
line crack2 210,30 205,46 c0
poly win_arch 44,26 44,40 52,22 72,22 80,40 80,26 0
rect win_glass 47,26,30,17 9
line win_mull_v 62,24 62,43 c0
line win_mull_h 47,34 77,34 c0
poly beam 50,44 78,44 118,96 30,96 14
rect floor_far 0,84,320,16 6
rect floor_mid 0,100,320,18 6
rect floor_near 0,118,320,18 6
line floor_seam1 0,100 320,100 c0
line floor_seam2 0,118 320,118 c0
line grain1 40,108 90,108 c0
line grain2 180,112 250,112 c0
line grain3 110,126 210,126 c0
rect pillar_l 8,18,20,80 0
rect pillar_l_face 11,18,14,80 6
rect pillar_r 292,18,20,80 0
rect pillar_r_face 295,18,14,80 6
poly altar_top 118,60 202,60 210,68 110,68 15 e0
rect altar_front 112,68,96,26 7 e0
line altar_cloth 112,78 208,78 c0
rect altar_base 118,94,84,6 6 e0
poly cushion 148,56 172,56 176,61 144,61 4 e0
rect candle_l 130,44,5,14 14 e0
rect candle_r 186,44,5,14 14 e0
rect candle_l_base 127,58,11,3 6
rect candle_r_base 183,58,11,3 6
poly flame_l_tip 131,38 134,34 136,39 14
poly flame_r_tip 187,39 190,35 192,40 14
poly puerta_sacristia 234,96 234,52 243,42 263,42 272,52 272,96 6 e0
rect puerta_sacristia_panel 242,56,22,34 0
rect puerta_sacristia_panel2 246,60,14,26 6
poly puerta_sacristia_arch 234,52 243,42 263,42 272,52 272,48 263,38 243,38 234,48 0
rect puerta_sacristia_step 230,96,46,4 0
poly puerta_sacristia_open 234,96 234,52 243,42 263,42 272,52 272,96 0
poly puerta_sacristia_open_leaf 234,96 234,52 243,44 252,50 252,96 6 e0
line puerta_sacristia_open_edge 252,50 252,96 c14
rect puerta_sacristia_open_door_glow 236,60,14,30 1
rect bench_l 0,104,96,10 0
rect bench_l_top 0,100,100,5 6 e0
rect bench_l_leg1 12,114,8,18 0
rect bench_l_leg2 70,114,8,18 0
rect bench_r 224,104,96,10 0
rect bench_r_top 220,100,100,5 6 e0
rect bench_r_leg1 242,114,8,18 0
rect bench_r_leg2 300,114,8,18 0
dots dust 70,60 130,50 190,70 100,80 c15
rect shadow_altar 112,100,96,6 0
ellipse kneeler 160,124,26,5 6 e0`,
    cycles: [
      {
        name: "vela",
        areas: ["flame_l_tip", "flame_r_tip"],
        colors: [14, 6],
        style: "flicker",
        ms: [500, 1600]
      }
    ],
    overlays: []
  },
  sacristia: {
    version: 1,
    shot: "cafe; a quiet sacristy in morning light, chasubles on pegs, a chalice on the table, an open {almario}; moves: the glint inside",
    draw: `rect wall 0,0,320,84 14
rect wall_shade 0,0,320,10 6
rect wall_side 268,0,52,84 6
rect floor 0,84,320,52 4
poly floor_band1 0,84 320,84 320,100 0,100 4
poly floor_band2 0,100 320,100 320,118 0,118 12
poly floor_band3 0,118 320,118 320,136 0,136 4
line floorboard1 0,100 320,100 c6
line floorboard2 0,118 320,118 c6
rect window 28,14,56,44 6 e0
rect window_pane 32,18,22,36 11
rect window_pane2 58,18,22,36 9
line window_bar_v 55,18 55,54 c6
line window_bar_h 32,36 80,36 c6
poly light_patch 60,84 150,84 190,136 20,136 14
rect peg_rail 108,26,76,4 6
poly chasuble1 116,30 140,30 146,72 110,72 4 e0
line chasuble1_trim 113,64 143,64 c14
poly chasuble2 148,30 172,30 178,72 142,72 2 e0
line chasuble2_trim 145,64 175,64 c14
rect table 238,84,70,10 6
rect table_leg1 242,94,8,30 6
rect table_leg2 296,94,8,30 6
ellipse chalice_cup 273,66,8,7 14 e0
rect chalice_stem 271,73,4,9 14
rect chalice_base 265,82,16,4 14
rect almario 178,30,62,88 6 e0
rect almario_top 178,22,62,10 6
rect almario_shelf 184,66,50,4 6
rect almario_shelf2 184,96,50,4 6
rect almario_side 226,36,8,76 8
rect almario_back 184,36,4,76 8
rect almario_door 240,36,14,76 6 e0
rect almario_door_in 244,42,6,64 8
dots glint 205,52 211,54 208,58 c15
rect candle 24,64,6,14 15
poly flame 27,52 24,62 30,62 12
rect candle_stick 14,78,26,4 6
rect stool 96,104,30,8 6
rect stool_leg1 100,112,5,16 6
rect stool_leg2 117,112,5,16 6
dots dust1 90,60 130,48 160,70 c14
line crack1 200,110 226,116 c8
line crack2 60,120 92,124 c8`,
    cycles: [
      { name: "glint", areas: ["glint"], colors: [15, 14, 11], style: "pingpong", ms: 700, scatter: true }
    ],
    overlays: [{ object: "anillos", at: [200, 44] }]
  }
};

export const endings = {
  devolver_anillos: {
    version: 1,
    shot: "lamplight; Doña Paca smiling as she slips the wedding rings into her bag; moves: the rings glint",
    draw: `rect wall 0,0,320,96 6
line wall_boards 0,30 320,30 c0
line wall_boards2 0,62 320,62 c0
rect floor 0,96,320,40 6
line floor_planks 0,110 320,110 c0
line floor_planks2 0,124 320,124 c0
line grain1 20,20 90,20 c0
line grain2 200,46 300,46 c0
line grain3 30,80 120,80 c0
rect shelf 20,34,84,6 0
rect bottle1 28,18,8,16 10 e0
rect bottle2 42,14,7,20 11 e0
rect bottle3 56,20,9,14 2 e0
rect bottle4 70,16,6,18 12 e0
rect bottle5 82,22,8,12 9 e0
line shelf_edge 20,34 104,34 c14
rect shelf2 218,52,82,6 0
rect bottle6 226,36,8,16 11 e0
rect bottle7 240,32,7,20 10 e0
rect bottle8 254,38,9,14 12 e0
rect bottle9 268,34,6,18 2 e0
rect bottle10 280,40,8,12 9 e0
line shelf2_edge 218,52 300,52 c14
rect window 130,14,60,44 1 e0
line window_cross_v 160,14 160,58 c0
line window_cross_h 130,36 190,36 c0
rect window_glow 132,16,26,18 mix:1,9@0.5
line curtain_left 124,12 124,60 c0
line curtain_right 196,12 196,60 c0
rect lamp_cord 157,0,2,16 0
poly lamp_shade 146,16 170,16 176,30 140,30 14 e0
line lamp_rim 140,30 176,30 c0
ellipse lamp_light 158,42,26,10 mix:14,6@0.5
poly paco_skirt 120,96 200,96 188,60 132,60 4 e0
rect paco_body 134,34,52,30 4 e0
rect paco_apron 146,52,28,40 14 e0
line apron_fold 160,56 160,88 c6
line apron_hem 148,86 172,86 c6
poly paco_arm_left 134,38 116,58 122,64 140,44 4 e0
poly paco_arm_right 186,38 214,64 220,58 192,34 4 e0
ellipse paco_hand_l 118,62,5,5 12 e0
ellipse paco_hand_r 218,64,5,5 12 e0
ellipse paco_head 160,20,12,13 12 e0
rect paco_bun 152,4,16,8 8 e0
ellipse paco_bun_top 160,5,8,4 8 e0
poly shawl 130,36 160,28 190,36 190,44 130,44 6 e0
rect bag_body 206,66,30,26 6 e0
line bag_handle 210,66 222,54 c0
line bag_handle2 232,66 222,54 c0
line bag_flap 206,76 236,76 c14
dots rings_glint 216,84 226,88 212,90 c15
dots rings_glint2 221,80 230,84 c14
line rug 96,118 224,118 c4
line rug2 104,126 216,126 c4
poly cat_sleep 258,108 292,108 288,98 262,98 8 e0
ellipse cat_head 264,96,7,6 8 e0
poly cat_ear1 259,93 262,87 265,93 8
poly cat_ear2 266,93 270,87 273,93 8
line cat_tail 290,106 300,100 c8
rect basin 30,92,26,10 7 e0
ellipse basin_top 43,92,13,4 15 e0
poly towel 60,92 74,92 72,110 62,110 15 e0
line towel_stripe 62,100 72,100 c4`,
    cycles: [
      {
        name: "ring_glint",
        areas: ["rings_glint", "rings_glint2"],
        colors: [15, 14, 12],
        style: "pingpong",
        ms: 600
      }
    ]
  },
  entregar_guardia: {
    version: 1,
    shot: "noon; a guardia civil pocketing the wedding rings beside the fountain while the sacristán is led off in the village square; moves: the fountain water falls, the rings glint",
    draw: `rect sky 0,0,320,34 11
rect horizon_band 0,26,320,10 15
ellipse sun 44,14,10,10 15
rect far_bldg_a 24,28,84,16 14
rect far_bldg_b 118,24,88,20 14
rect far_bldg_c 214,28,84,16 14
line roof_a 24,28 108,28 c6
line roof_b 118,24 206,24 c6
line roof_c 214,28 298,28 c6
rect left_arcade 0,40,118,50 14
rect right_arcade 202,40,118,50 14
poly arch_l1 10,88 10,62 22,62 22,88 8
poly arch_l2 40,88 40,62 52,62 52,88 8
poly arch_l3 70,88 70,62 82,62 82,88 8
poly arch_l4 96,88 96,66 108,66 108,88 8
poly arch_r1 212,88 212,62 224,62 224,88 8
poly arch_r2 242,88 242,62 254,62 254,88 8
poly arch_r3 272,88 272,62 284,62 284,88 8
rect left_lintel 0,40,118,7 6
rect right_lintel 202,40,118,7 6
dots arcade_shade 16,58 46,58 76,58 216,58 248,58 278,58 c6
rect ground_far 0,88,320,14 7
rect ground_mid 0,102,320,16 8
rect ground_near 0,118,320,18 6
line plaza_joint_a 30,106 120,106 c6
line plaza_joint_b 180,112 300,112 c0
line crack_near 60,126 92,124 c0
ellipse fountain_basin 160,86,30,8 7
ellipse fountain_water 160,84,24,5 9
rect fountain_pedestal 155,58,10,26 8
ellipse fountain_cap 160,58,12,4 7
rect water_body 157,46,6,13 3
line water_row_a 157,50 163,50 c11
line water_row_b 157,55 163,55 c11
ellipse water_drop 160,44,7,3 11
rect gc_legs 198,108,10,20 0
rect gc_legs_2 214,108,10,20 0
poly gc_body 194,72 226,72 230,110 190,110 2 e0
rect gc_belt 192,94,36,5 14
poly gc_arm_left 194,74 182,96 188,100 200,78 2 e0
poly gc_arm_right 224,74 236,88 232,94 220,80 2 e0
ellipse gc_head 210,61,7,8 12
poly gc_hat 198,55 222,55 217,46 203,46 0
rect gc_hat_brim 196,53,28,3 0
rect gc_collar 203,69,14,4 0
poly sac_robe 250,86 276,86 282,124 244,124 6 e0
rect sac_sash 250,102,28,4 5
ellipse sac_head 263,76,6,7 12
poly sac_cap 256,71 270,71 268,65 258,65 5
poly sac_arm 276,90 288,102 284,107 272,96 6 e0
dots ring_glint 234,90 237,92 232,93 c14
rect sun_patch_a 40,96,70,6 mix:14,7@0.5
rect sun_patch_b 210,120,80,6 mix:12,6@0.5`,
    cycles: [
      {
        name: "fountain",
        areas: ["water_body", "water_row_a", "water_row_b"],
        style: "scroll",
        dir: "down",
        ms: 90
      },
      { name: "rings_glint", areas: ["ring_glint"], colors: [14, 15], style: "pingpong", ms: 480 }
    ]
  }
};

export const cover = {
  shot: "lamp-lit pensión table at night; lamplight palette; a wedding ring and a bone die spotlit under the lamp, a watcher at the window; who took the rings and who saw?; moves: lamp flame flickers, ring glints, dust motes drift, a moth and a bird stir",
  draw: `rect wall 0,120,480,180 14
rect wallband 0,300,480,72 12
rect skirting 0,362,480,12 6
rect floor 0,374,480,96 6
line plank1 0,400 480,400 c0
line plank2 0,428 480,428 c0
line plank3 0,452 480,452 c0
line joint1 90,374 80,400 c0
line joint2 250,400 260,428 c0
line joint3 380,428 370,470 c0
line joint4 160,374 150,400 c0
line joint5 330,400 340,428 c0
line joint6 460,374 470,400 c0
line joint7 60,428 70,470 c0
dots floorknots 150,415 320,440 c0
dots knots2 240,455 90,440 c0
line wallseam 0,300 480,300 c6
line brick1 30,265 130,265 c6
line brick2 160,240 260,240 c6
line brick3 40,225 110,225 c6
line brick4 200,190 320,190 c6
line brick5 250,275 360,275 c6
line crack 300,150 312,205 296,240 c6
dots mortar 120,250 230,150 350,230 c6
rect winframe 36,150,118,128 6
rect winglass 48,162,94,104 1
line mullionv 95,162 95,266 c6
line mullionh 48,214 142,214 c6
line winshine 60,170 80,192 c9
ellipse watcher_head 95,232,13,12 0
poly watcher_shoulders 66,266 124,266 112,240 78,240 0
rect sill 30,278,130,10 6
line cord 386,120 386,168 c0
poly shade 352,206 420,206 400,168 372,168 14 e0
ellipse lampflame 386,210,8,11 14
ellipse wallglow 386,236,34,16 12
rect doorway 428,146,52,226 6
rect doorgap 428,146,6,226 14
dots doorknob 452,260 c14
dots keyring 440,212 c14
poly tabletop 70,330 410,330 440,378 40,378 0
rect tableleg_l 105,378,20,72 0
rect tableleg_r 355,378,20,72 0
rect stick 132,296,8,34 14
ellipse stickbase 136,330,14,5 14
rect bottle 94,296,18,34 2 e0
rect neck 99,278,8,18 2
rect bottle2 392,300,15,30 5 e0
ellipse ring 200,262,58,62 14 e0
ellipse ringhole 200,262,32,37 6
line glint_ring 168,222 182,205 c15
rect die 258,238,92,90 15 e0
dots diepips 274,254 334,254 274,283 334,283 274,312 334,312 c0
line dieedge 262,244 344,244 c15
rect book 175,338,62,10 4 e0
rect recado 240,350,52,12 15 e0
line pen 252,356 284,356 c0
ellipse plate 352,348,24,6 15
dots motes 250,300 300,290 340,305 c15
rect cleared_bottom_band 0,470,480,90 bg`,
  cycles: [
    { name: "lampflame", areas: ["lampflame"], colors: [14, 12], style: "flicker", ms: [400, 800] },
    { name: "ringglint", areas: ["glint_ring"], colors: [15, 12], style: "pingpong", ms: [700] },
    { name: "motes", areas: ["motes"], colors: [15, 12], style: "pingpong", ms: [600], scatter: true }
  ],
  loops: [
    {
      name: "moth",
      at: [330, 140],
      frames: [
        [
          "................",
          "..00..00........",
          ".0000000........",
          "..00000.........",
          "...0.0..........",
          "................"
        ],
        [
          "................",
          "....00000.......",
          "...0000000......",
          "....00000.......",
          ".....0.0........",
          "................"
        ],
        [
          "................",
          "......00..00....",
          ".....0000000....",
          "......00000.....",
          ".......0.0......",
          "................"
        ]
      ],
      style: "pingpong",
      ms: [300]
    },
    {
      name: "bird",
      at: [56, 182],
      frames: [
        ["0........0", "00......00", "000....000", ".000..000.", "..000000..", "....00...."],
        ["..........", "00......00", "000....000", "0000000000", ".00000000.", "...0000..."],
        ["..........", "00....00..", "000..000..", "000000000.", ".000000...", ".........."]
      ],
      style: "random",
      ms: [500]
    }
  ],
  titleAt: "top"
};

export const boxart = {
  shot: "the dwarf; goldenhour palette; a small traveller with a suitcase stands before the huge dark church where the wedding rings were stolen; who took them, and why?",
  titleAt: "top",
  draw: `rect sky 0,96,480,124 12
ellipse sun_glow 240,214,78,18 14
ellipse cloud_a 118,142,36,7 5
ellipse cloud_b 356,124,42,8 5
ellipse cloud_c 210,168,26,5 5
poly far_ridge 0,214 84,188 168,214 246,192 332,214 480,202 480,234 0,234 5
rect ground_far 0,222,480,48 12
rect ground_mid 0,270,480,62 6
rect ground_near 0,332,480,68 5
poly path 224,332 258,332 302,400 178,400 12
rect church_body 120,168,240,160 6
poly church_gable 120,168 240,120 360,168 6 e0
rect gable_shade 330,168,30,160 5
rect tower 208,120,64,208 6
rect tower_cap 200,112,80,10 6
line cross_v 240,96 240,112 c0
line cross_h 230,103 250,103 c0
rect tower_rim 208,120,6,208 12
rect bell_open 226,156,28,24 0
ellipse bell_arch 240,156,14,10 0
ellipse bell 240,168,5,6 14
rect door 216,238,48,90 0
ellipse door_arch 240,238,24,14 0
line door_plank1 228,248 228,326 c6
line door_plank2 240,250 240,328 c6
line door_plank3 252,248 252,326 c6
line door_rim 263,242 263,326 c12
rect win_l 150,212,18,26 0
ellipse win_l_top 159,212,9,8 0
rect win_r 314,212,18,26 0
ellipse win_r_top 323,212,9,8 0
line stone_1 140,256 172,256 c0
line stone_2 288,256 322,256 c0
line stone_3 146,288 176,288 c0
line stone_4 292,292 326,292 c0
line gable_tile1 168,158 312,158 c0
line gable_tile2 196,142 284,142 c0
line roof_edge 240,122 130,168 c12
ellipse shadow 240,348,32,5 0
ellipse hat_brim 240,266,12,3 0
rect hat_top 232,256,16,8 0
ellipse head 240,270,7,8 0
poly body 228,278 252,278 257,314 223,314 0
rect leg_l 230,314,9,24 0
rect leg_r 242,314,9,24 0
line arm 250,284 261,302 c0
rect suitcase 258,300,14,11 6 e0
line case_handle 261,300 269,300 c0
ellipse case_glint 262,305,2,2 12
line bird_1 148,152 155,147 162,152 c0
line bird_2 296,140 303,135 310,140 c0
dots stones 120,360 340,372 210,384 310,352 c0
line tuft_1 96,348 100,338 104,348 c0
line tuft_2 372,356 376,346 380,356 c0
line tuft_3 160,330 163,322 166,330 c0`
};

// The colour the cover and the box art stand on, as the world states it (BRIEF.md §7); a world that states none has none: the game measures it from the rooms.
export const bg = 6;
