// Pictures for "El deshielo de San Lorenzo" (shared by the world's languages): one per room (8) and one per ending (3), as the world's AI drew them in the short notation
// (BRIEF.md §7); the poster of its page (cover) and its box art. Written by tools/world.mjs add from the hand-in.

export default {
  despensa: {
    version: 1,
    shot: "cellar; the cool pantry with sacks of flour, pine shelves of jars, and a sturdy north door barred with a beam; {puerta despensa}, {tranca madera}; moves: the shaft of dust motes from high above (the dust in a sunbeam recipe: a pingpong)",
    draw: `rect bg 0,0,320,136 0
rect stone_wall 0,0,320,100 fade:8,0/160,0/160,100
rect stone_floor 0,100,320,36 mix:8,0@0.5
line floor_line 0,100 320,100 c0
line floor_seam_1 40,118 110,118 c0
line floor_seam_2 180,122 280,122 c0
line floor_seam_3 120,108 210,108 c0
rect doorway_frame 126,26,68,76 8 e0
rect doorway_recess 130,30,60,72 0
rect puerta_despensa 132,32,56,68 6 e0
line door_plank_1 146,32 146,100 c0
line door_plank_2 160,32 160,100 c0
line door_plank_3 174,32 174,100 c0
rect door_hinge_top 132,40,6,4 8
rect door_hinge_bot 132,84,6,4 8
rect bracket_l 136,60,6,10 8
rect bracket_r 178,60,6,10 8
rect tranca_madera 130,62,60,6 6 e0
line tranca_hi 131,63 189,63 c14
rect shelf_upright_l 20,15,4,85 6 e0
rect shelf_upright_r 90,15,4,85 6 e0
rect shelf_board_1 16,35,80,4 6 e0
rect shelf_board_2 16,58,80,4 6 e0
rect shelf_board_3 16,81,80,4 6 e0
line shelf_shadow_1 18,39 94,39 c0
line shelf_shadow_2 18,62 94,62 c0
line shelf_shadow_3 18,85 94,85 c0
rect jar_a1 24,24,8,11 mix:7,8@0.3 e0
rect lid_a1 25,22,6,2 6
rect jar_a2 36,26,7,9 7 e0
rect lid_a2 37,24,5,2 8
rect jar_a3 48,22,10,13 mix:7,14@0.2 e0
rect lid_a3 50,20,6,2 6
rect jar_a4 64,25,8,10 7 e0
rect lid_a4 65,23,6,2 8
rect jar_a5 78,24,7,11 mix:7,8@0.5 e0
rect lid_a5 79,22,5,2 6
rect jar_b1 26,47,9,11 mix:7,14@0.4 e0
rect lid_b1 27,45,7,2 6
rect jar_b2 40,49,8,9 7 e0
rect lid_b2 41,47,6,2 8
rect jar_b3 54,46,10,12 mix:7,8@0.2 e0
rect lid_b3 56,44,6,2 6
rect jar_b4 70,48,8,10 7 e0
rect lid_b4 71,46,6,2 8
rect jar_c1 24,70,10,11 mix:7,8@0.5 e0
rect lid_c1 25,68,8,2 6
rect jar_c2 42,72,8,9 7 e0
rect lid_c2 43,70,6,2 8
rect jar_c3 58,69,11,12 mix:7,14@0.3 e0
rect lid_c3 60,67,7,2 6
rect jar_c4 76,71,8,10 7 e0
rect lid_c4 77,69,6,2 6
poly sack_1 220,105 214,92 218,80 234,76 248,82 252,96 248,107 mix:7,8@0.4 e0
poly sack_1_neck 230,76 232,72 238,72 239,76 6 e0
poly sack_2 245,108 240,94 246,84 262,81 274,88 276,100 270,111 mix:7,8@0.2 e0
poly sack_2_neck 256,81 258,77 264,77 266,81 6 e0
poly sack_3 200,115 196,104 204,95 218,92 230,97 232,108 226,118 7 e0
poly sack_3_neck 214,93 216,88 221,88 222,93 6 e0
line sack_crease_1 224,88 238,98 c0
line sack_crease_2 250,91 262,101 c0
line sack_crease_3 208,103 220,110 c0
rect vent_grate 270,12,28,14 8 e0
line vent_bar_1 270,16 298,16 c0
line vent_bar_2 270,21 298,21 c0
line vent_bar_3 277,12 277,26 c0
line vent_bar_4 284,12 284,26 c0
line vent_bar_5 291,12 291,26 c0
poly sun_shaft 270,26 298,26 210,120 160,120 mix:,14@0.2
ellipse patch_floor 185,120,28,8 mix:,14@0.3
dots dust_motes 280,30 274,38 286,42 268,48 276,54 258,60 264,66 250,72 258,78 242,82 248,88 232,94 240,98 224,104 216,110 200,112 190,116 182,118 206,108 228,90 236,84 246,70 262,50 270,44 c8`,
    cycles: [
      {
        name: "the dust in a sunbeam",
        areas: ["dust_motes"],
        colors: [8, 8, 8, 14, 15],
        style: "pingpong",
        scatter: true,
        ms: 380
      }
    ],
    loops: [],
    overlays: [{ object: "respiradero", at: [276, 11] }, { object: "tarro_manteca", at: [38, 65] }]
  },
  cocina_parroquial: {
    version: 1,
    shot: "lamplight; a parish kitchen with a glowing iron stove, simmering soup pots, and Pilar the cook stirring; {cocinera pilar}; moves: the stove's fire (the fire recipe: a hearth flame), the lamplight glow (the firelight recipe: a flicker)",
    draw: `rect bg_wall 0,0,320,86 fade:6,0/160,0/160,86
rect stone_floor 0,86,320,50 mix:6,0@0.5
line floor_sep 0,86 320,86 c0
line stone_seam1 0,102 320,102 c0
line stone_seam2 0,118 320,118 c0
line seam_v1 60,86 60,102 c0
line seam_v2 140,86 140,102 c0
line seam_v3 220,86 220,102 c0
line seam_v4 300,86 300,102 c0
line seam_v5 20,102 20,118 c0
line seam_v6 100,102 100,118 c0
line seam_v7 180,102 180,118 c0
line seam_v8 260,102 260,118 c0
line seam_v9 50,118 50,136 c0
line seam_v10 130,118 130,136 c0
line seam_v11 210,118 210,136 c0
line seam_v12 290,118 290,136 c0
poly arch_w 0,20 32,20 32,96 0,96 0 e0
poly arch_s 276,28 320,28 320,98 276,98 0 e0
rect beam_hood 70,12,180,16 6 e0
poly hood 80,28 240,28 224,48 96,48 6 e0
line hood_trim 80,28 240,28 c14
rect stove_pipe 150,0,20,12 8 e0
rect stove_body 100,64,120,44 0
rect stove_top 94,60,132,6 8 e0
line stove_edge 95,60 225,60 c7
rect stove_door_frame 134,74,52,28 8 e0
rect stove_door 138,78,44,20 0
poly hearth_base 136,104 184,104 194,112 126,112 mix:6,0@0.7
rect pot1_body 106,46,28,15 8 e0
ellipse pot1_rim 120,46,14,3 7
line pot1_handle_l 104,49 106,49 c7
line pot1_handle_r 134,49 136,49 c7
rect pot2_body 146,42,36,19 8 e0
ellipse pot2_rim 164,42,18,4 7
line pot2_handle_l 143,45 146,45 c7
line pot2_handle_r 182,45 185,45 c7
rect pot3_body 192,48,24,13 6 e0
ellipse pot3_rim 204,48,12,3 7
rect table_plank 38,76,46,6 6 e0
rect table_leg_l 42,82,4,28 6 e0
rect table_leg_r 76,82,4,28 6 e0
rect shelf_board 180,24,64,4 6 e0
rect jar1 186,16,6,8 14 e0
rect jar2 196,14,8,10 4 e0
rect jar3 210,18,7,6 7 e0
rect jar4 222,15,8,9 6 e0
ellipse fire_glow_floor 160,108,38,8 mix:,14@0.3
ellipse fire_glow_stove 160,88,28,12 mix:,14@0.2
line stove_glow_lip 138,77 182,77 c14
poly shadow_pilar 66,112 92,112 86,118 60,118 mix:,0@0.7
poly cocinera_pilar_skirt 64,80 84,80 88,114 60,114 4 e0
rect cocinera_pilar_apron 66,80,16,30 15 e0
rect cocinera_pilar_body 68,64,14,18 6 e0
ellipse cocinera_pilar_head 75,57,5,6 12
poly cocinera_pilar_hair 71,53 79,53 81,59 71,59 0
poly cocinera_pilar_arm_r 80,66 94,62 94,66 82,72 6
line cocinera_pilar_ladle 93,60 114,48 c14
poly cocinera_pilar_arm_l 68,66 64,74 67,76 71,68 6
rect cocinera_pilar_foot_l 66,114,6,3 0
rect cocinera_pilar_foot_r 78,114,6,3 0`,
    cycles: [
      {
        name: "the lamplight glow",
        areas: ["stove_glow_lip", "fire_glow_stove", "fire_glow_floor"],
        colors: [14, 6],
        style: "flicker",
        ms: [500, 1600]
      }
    ],
    loops: [
      {
        name: "the stove's fire",
        at: [150, 82],
        style: "random",
        ms: 240,
        frames: [
          ["...44...", "..4cc4..", ".4cffc4.", ".cfeeec.", "4eeffee4", "eeeeeeee"],
          ["..4..4..", ".4c44c4.", ".4cffc4.", "4cfeeeec", "4eeffee4", "eeeeeeee"],
          ["....4...", ".4.4cc4.", "4c4cffc4", "ccefeeec", "4eeffee4", "eeeeeeee"],
          ["..4.4...", ".4cc.c4.", ".4cffc4.", "4cefeeec", "4eeffee4", "eeeeeeee"]
        ]
      }
    ],
    overlays: [
      { object: "taza_caldo", at: [44, 60] },
      { object: "palanca_hierro", at: [232, 88] },
      { object: "tarro_manteca", at: [64, 60] }
    ]
  },
  calle_mayor: {
    version: 1,
    shot: "lowsun; steep cobbled village street looking downhill towards the locksmith's workshop; {canaleta}, {taller cerrajero}, {cocina parroquial}; moves: the water's glints (the shimmer recipe: a pingpong)",
    draw: `rect sky 0,0,320,54 fade:14,9/160,0/160,54
poly distant_peak 80,48 116,22 140,32 165,18 205,48 80,48 8 e0
poly snow_cap_a 116,22 128,28 122,30 110,27 15
poly snow_cap_b 165,18 178,26 170,28 158,25 15
rect back_wall 105,46,110,38 8 e0
poly roof_north 100,46 160,28 220,46 6 e0
rect taller_cerrajero 142,60,36,24 0
rect taller_arch 140,58,40,2 6
line workshop_beam 142,62 178,62 c6
poly house_w 0,20 95,42 95,136 0,136 6 e0
poly roof_w -10,18 95,40 85,44 -10,24 4 e0
poly house_e 225,42 320,20 320,136 225,136 8 e0
poly roof_e 225,40 330,18 330,24 235,44 4 e0
rect win_w1 24,42,22,26 1 e0
line win_w1_v 35,42 35,68 c0
line win_w1_h 24,55 46,55 c0
rect win_w2 64,52,18,22 1 e0
line win_w2_v 73,52 73,74 c0
line win_w2_h 64,63 82,63 c0
rect door_w 38,88,28,48 0
poly door_arch_w 36,86 68,86 66,88 38,88 14
poly door_e_arch 248,80 278,76 278,136 248,136 0
rect win_e1 254,48,20,22 9 e0
line win_e1_v 264,48 264,70 c0
line win_e1_h 254,59 274,59 c0
poly street 95,84 225,84 320,136 0,136 fade:6,0/160,84/160,136
poly street_sun 95,84 150,84 120,136 0,136 mix:14,6@0.4
line cob_1 20,105 130,102 c0
line cob_2 10,120 140,116 c0
line cob_3 180,100 290,106 c0
line cob_4 170,118 310,126 c0
line cob_5 40,94 110,92 c0
line cob_6 195,92 260,94 c0
poly canaleta 152,84 168,84 174,136 146,136 1 e0
line canal_rim_l 152,84 146,136 c6
line canal_rim_r 168,84 174,136 c8
line glint_1 157,90 160,90 c14
line glint_2 155,98 159,98 c15
line glint_3 162,106 166,106 c14
line glint_4 158,114 163,114 c15
line glint_5 161,122 165,122 c11
line glint_6 156,128 162,128 c15
rect lamp_post 234,70,3,24 0
poly lamp_bracket 234,72 242,70 242,74 234,74 0
rect lamp_glass 240,73,5,7 14 e0
rect cocina_parroquial 248,82,28,54 0
poly sun_slant 0,20 140,84 90,136 0,136 mix:,14@0.15`,
    cycles: [
      {
        name: "the water's glints",
        areas: ["glint_1", "glint_2", "glint_3", "glint_4", "glint_5", "glint_6"],
        colors: [15, 14, 11],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: [],
    overlays: []
  },
  taller_cerrajero: {
    version: 1,
    shot: "lamplight; a locksmith workshop with bench, keys on the wall, {don cosme} standing by his vice, and a {cajon virutas} under the table; moves: the oil lamp's flame (the candle recipe: a flicker), the lamp's warm light (the candlelight recipe: a flicker)",
    draw: `rect back_wall 0,0,320,86 fade:6,0/160,0/160,86
rect floor 0,86,320,50 mix:6,0@0.6
rect baseboard 0,84,320,2 0
rect window_frame 30,12,36,44 0
rect window_glass 32,14,32,40 mix:1,9@0.5
line window_bar_v 48,14 48,54 c0
line window_bar_h 32,34 64,34 c0
rect tool_board 180,10,110,40 6 e0
line tool_rack_1 185,22 285,22 c0
line tool_rack_2 185,36 285,36 c0
dots keys_1 190,26 198,25 208,27 218,25 228,26 238,25 248,27 258,26 268,25 278,27 c14
dots keys_2 191,28 199,27 209,29 219,27 229,28 239,27 249,29 259,28 269,27 279,29 c7
dots tools_hang 192,40 204,41 216,39 230,41 244,40 256,42 270,39 282,41 c8
rect bench_top 80,68,150,8 6 e0
line bench_top_lit 80,68 230,68 c14
poly bench_leg_l 84,76 92,76 90,118 82,118 6 e0
poly bench_leg_r 218,76 226,76 224,118 216,118 6 e0
rect bench_shelf 88,102,132,4 6 e0
rect bench_shadow 76,118,156,6 mix:,0@0.7
poly cajon_virutas 102,94 138,94 135,116 99,116 6 e0
poly cajon_virutas_inside 103,95 137,95 134,103 100,103 0
poly cajon_virutas_brass 104,97 136,97 134,104 102,104 mix:14,6@0.3
rect vise_base 92,62,12,6 8 e0
poly vise_jaw 90,54 106,54 104,62 92,62 7 e0
line vise_handle 88,58 88,66 c7
ellipse lamp_pool 168,68,44,12 mix:,14@0.25
poly don_cosme_shadow 224,116 260,116 254,120 220,120 mix:,0@0.7
poly don_cosme_legs 234,88 252,88 250,118 232,118 8 e0
line don_cosme_legs_div 243,94 242,118 c0
poly don_cosme_apron 232,62 254,62 256,92 230,92 6 e0
poly don_cosme_torso 233,48 253,48 255,64 231,64 4 e0
rect don_cosme_arm_l 227,50,6,24 4 e0
rect don_cosme_arm_r 253,50,6,24 4 e0
ellipse don_cosme_head 243,40,6,7 12 e0
rect don_cosme_cap 238,33,11,4 8 e0
line don_cosme_brim 235,37 249,37 c0
ellipse don_cosme_spec 240,41,2,2 14
rect lamp_base 164,64,8,4 8 e0
rect lamp_stem 167,58,2,6 8
poly lamp_glass 163,50 173,50 171,58 165,58 mix:9,14@0.2 e7
ellipse lamp_glow 168,54,16,14 mix:,14@0.25
ellipse lamp_glow_core 168,54,8,7 mix:,14@0.4
ellipse lamp_flame 168,54,2,3 12
rect lamp_core 168,54,1,2 14
rect flame_tip_l 167,51,2,3 12
rect flame_tip_r 169,51,2,3 14
line brass_filings_1 140,68 155,68 c14
line brass_filings_2 180,68 195,68 c14
dots anvil_and_bits 130,66 132,67 135,66 200,67 205,66 c7`,
    cycles: [
      {
        name: "the flame",
        areas: ["flame_tip_l", "flame_tip_r"],
        colors: [12, 14],
        style: "flicker",
        ms: [500, 1600]
      },
      {
        name: "the lamplight",
        areas: ["lamp_glow", "lamp_glow_core", "lamp_pool", "bench_top_lit"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      }
    ],
    loops: [],
    overlays: [{ object: "lima_fina", at: [112, 60] }]
  },
  plaza_fuente: {
    version: 1,
    shot: "lowsun; the carved stone village fountain in the cobblestone square; {plaza fuente}, {fuente}, {gato lucas}, {cartel aviso}; moves: the fountain basin's glints (the shimmer recipe: a pingpong), the spouting stream (the running water recipe: a scroll)",
    draw: `rect sky 0,0,320,54 fade:14,9/160,0/160,54
poly mtn_far 0,44 48,32 108,42 165,28 220,40 280,30 320,42 320,54 0,54 mix:1,0@0.5
poly mtn_mid 0,54 52,40 115,50 185,36 245,48 320,38 320,62 0,62 mix:6,0@0.4
rect square_wall_e 250,38,70,36 mix:6,0@0.3 e0
poly roof_e 240,38 285,22 320,25 320,38 250,38 4 e0
rect square_wall_w 0,42,70,34 mix:6,0@0.3 e0
poly roof_w 0,26 40,24 70,42 0,42 4 e0
rect ground 0,62,320,74 fade:14,6/160,62/160,135
poly cobbles_l 0,66 90,66 110,135 0,135 mix:6,0@0.6
poly cobbles_r 230,66 320,66 320,135 210,135 mix:6,0@0.6
rect tree_trunk_l 34,25,10,48 6 e0
rect tree_trunk_r 276,22,11,50 6 e0
ellipse tree_top_l 39,22,26,18 mix:2,0@0.3
ellipse tree_top_r 281,18,28,19 mix:2,0@0.3
rect cartel_aviso 256,48,14,18 14 e0
line cartel_aviso_lines 258,52 267,52 c6
line cartel_aviso_l2 258,56 266,56 c6
line cartel_aviso_l3 258,60 264,60 c6
rect way_w 0,60,25,18 mix:1,0@0.5
poly way_e 290,64 320,58 320,74 290,74 mix:14,6@0.4
rect ftn_shadow 104,118,112,14 mix:,0@0.7
poly pilon_back 114,78 206,78 214,84 106,84 8 e0
poly basin_water 110,84 210,84 216,98 104,98 1
poly pilon_rim 106,84 214,84 220,100 100,100 7 e0
rect pilon_front 100,100,120,22 8 e0
rect pilon_base 94,122,132,6 6 e0
poly pilon_lit_rim 100,100 220,100 220,102 100,102 14
poly pillar_back 146,50 174,50 176,82 144,82 6 e0
poly pillar_front 148,50 172,50 174,80 146,80 8 e0
poly pillar_cap 142,48 178,48 174,52 146,52 14 e0
ellipse pillar_finial 160,44,6,5 14 e0
rect spout 157,66,6,4 7 e0
poly water_body 158,70 162,70 164,88 156,88 1
poly water_flow_1 157,72 163,72 163,74 157,74 mix:1,9@0.5
poly water_flow_2 157,78 163,78 164,80 156,80 9
poly water_flow_3 156,84 164,84 164,86 156,86 mix:1,9@0.75
line glint_1 122,88 126,88 c15
line glint_2 138,91 142,91 c11
line glint_3 150,86 154,86 c15
line glint_4 170,89 175,89 c11
line glint_5 186,87 191,87 c15
line glint_6 198,92 201,92 c11
poly gato_lucas 112,80 119,77 121,79 123,77 125,80 126,84 110,84 0
poly gato_lucas_body 105,82 113,82 113,84 104,84 0
line gato_lucas_tail 104,83 100,79 c0`,
    cycles: [
      {
        name: "the water's glints",
        areas: ["glint_1", "glint_2", "glint_3", "glint_4", "glint_5", "glint_6"],
        colors: [15, 11, 9],
        style: "pingpong",
        scatter: true,
        ms: 420
      },
      {
        name: "the fountain stream",
        areas: ["water_body", "water_flow_1", "water_flow_2", "water_flow_3"],
        style: "scroll",
        dir: "down",
        ms: 90
      }
    ],
    loops: [],
    overlays: []
  },
  senda_rio: {
    version: 1,
    shot: "lowsun; riverside path with swollen rushing mountain stream and willows; {camino}, {rio}, {sauces}; moves: the river's foam (the shimmer recipe: a pingpong)",
    draw: `rect sky 0,0,320,50 fade:14,9/160,0/160,50
poly mountain_far 0,38 70,22 140,32 230,16 320,30 320,52 0,52 1
poly mountain_mid 0,44 60,35 120,42 190,30 270,40 320,34 320,60 0,60 mix:6,1@0.5
poly hill_north 70,48 140,42 190,46 190,68 70,68 6 e0
rect dam_top 120,52,50,6 8 e0
line dam_line 120,54 170,54 c0
poly river_bed 0,55 320,55 320,136 0,136 1
poly river_flow 0,58 320,58 320,105 0,105 3
poly path_ground 0,98 320,95 320,136 0,136 6
poly path_mud 0,104 320,101 320,136 0,136 mix:6,0@0.4
line path_edge 0,98 320,95 c0
poly bank_grass 0,94 110,92 210,91 320,92 320,98 0,101 2
line bank_rim 0,94 320,92 c10
poly willow_trunk_1 35,46 41,46 45,96 32,96 0
poly willow_foliage_1 15,30 65,26 75,55 10,58 2 e0
poly willow_droop_1a 12,50 20,80 16,80 8,50 10
poly willow_droop_1b 25,52 32,84 28,84 21,52 2
poly willow_droop_1c 50,50 58,82 54,82 46,50 10
poly willow_droop_1d 62,48 68,76 65,76 58,48 2
poly willow_trunk_2 265,42 272,42 276,94 262,94 0
poly willow_foliage_2 245,24 298,22 308,52 238,54 2 e0
poly willow_droop_2a 242,46 250,78 246,78 238,46 10
poly willow_droop_2b 258,48 264,82 260,82 254,48 2
poly willow_droop_2c 280,46 288,80 284,80 276,46 10
poly willow_droop_2d 295,44 300,74 297,74 291,44 2
rect boulder_1 85,96,14,8 8 e0
rect boulder_2 180,106,18,9 8 e0
rect boulder_3 240,112,12,7 8 e0
line path_ruts_1 40,118 130,116 c0
line path_ruts_2 160,122 280,118 c0
line foam_a1 100,68 108,68 c15
line foam_a2 104,70 114,70 c11
line foam_a3 96,72 102,72 c15
line foam_b1 140,75 152,75 c15
line foam_b2 146,77 156,77 c11
line foam_b3 136,79 144,79 c15
line foam_c1 190,66 200,66 c15
line foam_c2 195,68 206,68 c11
line foam_c3 186,70 192,70 c15
line foam_d1 224,80 236,80 c15
line foam_d2 230,82 242,82 c11
line foam_d3 220,84 228,84 c15
line foam_e1 50,78 62,78 c15
line foam_e2 56,80 66,80 c11
line foam_e3 46,82 54,82 c15`,
    cycles: [
      {
        name: "the river's foam",
        areas: [
          "foam_a1",
          "foam_a2",
          "foam_a3",
          "foam_b1",
          "foam_b2",
          "foam_b3",
          "foam_c1",
          "foam_c2",
          "foam_c3",
          "foam_d1",
          "foam_d2",
          "foam_d3",
          "foam_e1",
          "foam_e2",
          "foam_e3"
        ],
        colors: [15, 11, 9],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: [],
    overlays: []
  },
  presa_vieja: {
    version: 1,
    shot: "lowsun; the old stone dam holding back the rushing meltwater, with a wedged log at the spillway; {tronco atascado}; moves: the rushing spillway water (the running water recipe: a scroll), the river pool shimmers (the shimmer recipe: a pingpong)",
    draw: `rect sky 0,0,320,44 fade:14,9/160,0/160,44
poly mtn_far 0,44 45,28 110,40 185,22 250,38 320,26 320,48 0,48 8
poly snow_far 45,28 60,34 35,35 15
poly snow_far2 185,22 205,30 170,31 15
poly mtn_near 0,48 70,36 150,48 230,34 320,46 320,56 0,56 mix:1,0@0.5
rect water_up 50,46,220,16 1
poly bank_l 0,42 60,56 40,85 0,90 6 e0
poly bank_r 260,54 320,42 320,95 270,88 6 e0
rect dam_crest 50,56,215,8 6 e0
line dam_edge 50,56 265,56 c14
poly wall_face 50,64 265,64 275,108 40,108 mix:6,0@0.5 e0
line stone_c1 70,64 70,72 c0
line stone_c2 120,64 120,72 c0
line stone_c3 180,64 180,72 c0
line stone_c4 230,64 230,72 c0
line stone_h1 50,72 265,72 c0
line stone_c5 95,72 95,84 c0
line stone_c6 150,72 150,84 c0
line stone_c7 205,72 205,84 c0
line stone_h2 46,84 268,84 c0
line stone_c8 75,84 75,96 c0
line stone_c9 125,84 125,96 c0
line stone_c10 185,84 185,96 c0
line stone_c11 240,84 240,96 c0
line stone_h3 43,96 271,96 c0
rect apron 40,106,235,6 6 e0
rect basin 0,108,320,28 1
poly fall_base 105,58 175,58 180,108 100,108 1
poly fall_r1 106,60 174,60 174,62 106,62 mix:1,9@0.5
poly fall_r2 105,65 175,65 175,67 105,67 9
poly fall_r3 104,70 176,70 176,73 104,73 mix:1,9@0.75
poly fall_r4 103,76 177,76 177,78 103,78 9
poly fall_r5 102,81 178,81 178,84 102,84 mix:1,9@0.5
poly fall_r6 102,87 178,87 178,89 102,89 9
poly fall_r7 101,93 179,93 179,96 101,96 mix:1,9@0.75
poly fall_r8 100,99 180,99 180,102 100,102 9
poly fall_r9 100,104 180,104 180,107 100,107 mix:1,9@0.5
line fall_lip 105,58 175,58 c14
line fall_edge_l 105,58 100,108 c0
line fall_edge_r 175,58 180,108 c0
rect fall_foam 94,106,92,6 9 e15
poly rock_l 25,95 55,90 60,118 20,120 mix:6,0@0.5 e0
poly rock_r 260,92 295,96 290,122 250,118 mix:6,0@0.5 e0
poly senda_path 100,135 220,135 200,122 120,122 6 e0
line glint_1 60,116 64,116 c14
line glint_2 70,120 73,120 c9
line glint_3 82,118 86,118 c14
line glint_4 110,116 114,116 c9
line glint_5 130,122 135,122 c14
line glint_6 150,118 153,118 c9
line glint_7 170,121 174,121 c14
line glint_8 195,117 199,117 c9
line glint_9 215,120 220,120 c14
line glint_10 230,116 234,116 c9
line glint_11 245,122 249,122 c14
poly tronco_atascado 115,55 160,59 158,65 113,61 6 e0
line tronco_atascado_lit 115,55 160,59 c14
poly tronco_atascado_br 142,56 148,50 152,51 146,57 6 e0
dots spray 96,105 102,104 178,104 184,105 c15`,
    cycles: [
      {
        name: "the rushing spillway water",
        areas: [
          "fall_base",
          "fall_r1",
          "fall_r2",
          "fall_r3",
          "fall_r4",
          "fall_r5",
          "fall_r6",
          "fall_r7",
          "fall_r8",
          "fall_r9"
        ],
        style: "scroll",
        dir: "down",
        ms: 90
      },
      {
        name: "the river pool shimmers",
        areas: [
          "glint_1",
          "glint_2",
          "glint_3",
          "glint_4",
          "glint_5",
          "glint_6",
          "glint_7",
          "glint_8",
          "glint_9",
          "glint_10",
          "glint_11"
        ],
        colors: [14, 9, 1],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: [],
    overlays: []
  },
  aliviadero: {
    version: 1,
    shot: "lowsun; heavy iron sluice gate and stone culvert blocking the canal; {candado boveda}; moves: the canal water's glints (the shimmer recipe: a pingpong)",
    draw: `rect sky 0,0,320,50 fade:14,9/160,0/160,50
poly mtns 0,50 45,28 110,42 180,22 250,38 320,18 320,50 0,50 1 e0
poly snow_peaks 40,30 45,28 55,34 105,43 110,42 120,46 175,24 180,22 195,29 245,40 250,38 262,43 315,20 320,18 320,24 248,43 182,27 108,46 42,32 15
rect ground 0,50,320,86 fade:6,0/160,50/160,136
poly path_north 140,50 180,50 195,85 125,85 mix:14,6@0.4
line grass_l 0,55 120,55 c2
line grass_r 200,55 320,55 c2
poly culvert_left 0,55 110,55 120,136 0,136 8 e0
poly culvert_right 210,55 320,55 320,136 200,136 8 e0
line stone_c1 20,70 108,70 c0
line stone_c2 15,90 112,90 c0
line stone_c3 10,110 116,110 c0
line stone_c4 212,70 300,70 c0
line stone_c5 208,90 305,90 c0
line stone_c6 204,110 310,110 c0
rect ditch_bed 110,65,100,71 0
poly water_flow 112,95 208,95 200,136 120,136 mix:1,0@0.3
line water_edge 112,95 208,95 c9
line water_glint_1 142,108 146,108 c15
line water_glint_2 170,114 175,114 c11
line water_glint_3 154,124 160,124 c9
line water_glint_4 180,103 183,103 c15
line water_glint_5 130,118 134,118 c11
rect arch_top 108,55,104,15 8 e0
line arch_detail 110,58 210,58 c7
rect frame_l 118,65,8,71 0
rect frame_r 194,65,8,71 0
line frame_highlight_l 126,65 126,136 c8
line frame_highlight_r 194,65 194,136 c8
rect beam_top 118,65,84,6 8 e0
rect gate 126,70,68,66 mix:8,0@0.5 e0
line gate_v1 138,70 138,136 c0
line gate_v2 150,70 150,136 c0
line gate_v3 160,70 160,136 c0
line gate_v4 170,70 170,136 c0
line gate_v5 182,70 182,136 c0
line gate_h1 126,85 194,85 c0
line gate_h2 126,105 194,105 c0
line gate_h3 126,125 194,125 c0
rect gate_bar_main 126,92,68,6 0
line bar_top_edge 126,92 194,92 c8
rect candado_boveda_shackle 155,90,10,8 7 e0
rect candado_boveda 152,95,16,15 mix:14,6@0.4 e0
rect candado_boveda_hole 159,102,2,4 0
line candado_boveda_glint 153,96 154,96 c15
poly candado_boveda_open_shackle 153,86 156,86 160,89 160,94 157,94 157,89 7 e0
poly candado_boveda_open 154,95 168,99 165,113 151,109 mix:14,6@0.4 e0
rect candado_boveda_open_hole 159,103,2,3 0`,
    cycles: [],
    loops: [],
    overlays: []
  }
};

export const endings = {
  mover_tronco: {
    version: 1,
    shot: "storm; the old stone dam breaching as rushing thaw water sweeps a figure over the edge; moves: rushing spillway water (the running water recipe: a scroll), foamy pool glints (the shimmer recipe: a pingpong)",
    draw: `rect sky 0,0,320,42 fade:0,8/160,0/160,42
poly mtn_far 0,42 45,28 110,38 180,24 250,36 320,26 320,48 0,48 8
poly mtn_snow 35,31 45,28 60,35 170,26 180,24 195,32 7
rect dam_top 0,48,320,18 mix:8,0@0.5 e0
line dam_edge 0,48 320,48 c7
rect dam_masonry_l 0,66,90,70 mix:8,0@0.7 e0
rect dam_masonry_r 230,66,90,70 mix:8,0@0.7 e0
line stone_c1 20,66 20,136 c0
line stone_c2 60,76 60,136 c0
line stone_c3 255,66 255,136 c0
line stone_c4 295,80 295,136 c0
line stone_r1 0,84 90,84 c0
line stone_r2 0,110 90,110 c0
line stone_r3 230,88 320,88 c0
line stone_r4 230,114 320,114 c0
rect spill_bg 90,56,140,80 1
poly water_flow 90,56 230,56 240,136 80,136 1
poly wf_01 92,60 228,60 227,62 93,62 mix:1,9@0.25
poly wf_02 93,66 227,66 226,69 94,69 mix:1,9@0.5
poly wf_03 95,73 225,73 224,76 96,76 mix:1,9@0.75
poly wf_04 96,80 224,80 223,83 97,83 9
poly wf_05 97,88 223,88 222,91 98,91 mix:1,9@0.5
poly wf_06 99,95 221,95 220,98 100,98 mix:1,9@0.75
poly wf_07 101,102 219,102 218,105 102,105 9
poly wf_08 103,109 217,109 216,112 104,112 mix:1,9@0.5
poly wf_09 105,116 215,116 214,119 106,119 mix:1,9@0.75
poly wf_10 106,123 214,123 213,126 107,126 9
poly wf_11 108,130 212,130 211,133 109,133 mix:1,9@0.5
poly crest_lip 90,55 230,55 228,58 92,58 9
line spill_left 90,56 80,136 c0
line spill_right 230,56 240,136 c0
poly rock_l 60,112 95,110 102,136 50,136 8 e0
poly rock_r 220,115 255,108 265,136 215,136 8 e0
poly basin 0,126 320,126 320,136 0,136 mix:1,0@0.5
line sh_1 110,128 114,128 c15
line sh_2 118,131 122,131 c9
line sh_3 130,129 133,129 c15
line sh_4 185,128 189,128 c9
line sh_5 198,130 203,130 c15
line sh_6 208,128 211,128 c9
poly log_a 115,82 178,65 182,72 119,89 0
poly log_b 117,83 176,67 180,71 121,87 6
line log_edge 117,83 176,67 c7
poly lever 128,60 131,58 148,84 145,86 6 e0
ellipse victim_head 160,82,3,3 0
poly victim_torso 156,85 166,85 170,97 154,95 0
line victim_arm_l 156,86 148,80 c0
line victim_arm_r 165,86 172,90 c0
line victim_leg_l 158,96 162,106 c0
line victim_leg_r 167,96 176,104 c0`,
    cycles: [
      {
        name: "rushing spillway water",
        areas: [
          "water_flow",
          "wf_01",
          "wf_02",
          "wf_03",
          "wf_04",
          "wf_05",
          "wf_06",
          "wf_07",
          "wf_08",
          "wf_09",
          "wf_10"
        ],
        style: "scroll",
        dir: "down",
        ms: 90
      },
      {
        name: "foamy pool glints",
        areas: ["sh_1", "sh_2", "sh_3", "sh_4", "sh_5", "sh_6"],
        colors: [15, 9, 1],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: []
  },
  abrir_aliviadero: {
    version: 1,
    shot: "lowsun; the open iron sluice gate diverts the roaring mountain thaw safely toward the dry meadow meadows while villagers celebrate; moves: the water's glints (the shimmer recipe: a pingpong), the torrent's fall (the running water recipe: a scroll)",
    draw: `rect sky 0,0,320,54 9
poly mtns_far 0,42 45,28 110,40 180,22 245,36 320,18 320,54 0,54 7
poly mtns_mid 0,54 35,42 90,48 140,38 210,50 280,36 320,44 320,68 0,68 8
rect church_tower 105,34,14,24 6
poly church_spire 105,34 112,20 119,34 0
rect town_cheer 35,52,65,6 0
rect stone_dam_left 0,58,128,78 mix:8,0@0.3
rect stone_dam_right 192,58,128,78 mix:8,0@0.3
rect wall_top_l 0,58,128,5 7
rect wall_top_r 192,58,128,5 7
poly canal_meadow 0,105 128,95 128,136 0,136 2
poly meadow_grass 0,118 70,110 120,136 0,136 10
rect sluice_frame_l 122,30,8,85 0
rect sluice_frame_r 190,30,8,85 0
rect sluice_beam 120,28,80,6 0
poly sluice_gate_raised 130,34 190,34 190,66 130,66 8 e0
line gate_rib_1 130,42 190,42 c0
line gate_rib_2 130,50 190,50 c0
line gate_rib_3 130,58 190,58 c0
rect rack_bar 158,16,4,40 7
rect winch_box 154,24,12,10 0
poly padlock_open 168,26 174,26 174,34 168,34 14 e0
line shackle 169,26 169,22 173,22 c7
rect sluice_opening 130,66,60,70 0
rect water_body 132,68,56,68 1
poly w_row_1 132,72 188,72 188,75 132,75 mix:1,9@0.5
poly w_row_2 132,80 188,80 188,84 132,84 mix:1,9@0.75
poly w_row_3 132,89 188,89 188,92 132,92 9
poly w_row_4 132,98 188,98 188,102 132,102 mix:1,9@0.5
poly w_row_5 132,108 188,108 188,112 132,112 mix:1,9@0.75
poly w_row_6 132,118 188,118 188,122 132,122 9
poly w_row_7 132,128 188,128 188,131 132,131 mix:1,9@0.5
poly water_flume 128,115 192,115 230,136 90,136 1
line spill_edge 130,67 190,67 c15
poly churn_base 118,126 202,126 215,136 105,136 mix:1,11@0.5
line glint_1 138,128 143,128 c15
line glint_2 170,129 175,129 c11
line glint_3 150,131 156,131 c15
line glint_4 180,132 185,132 c9
line glint_5 125,133 132,133 c11
line glint_6 162,134 168,134 c15
line glint_7 142,135 149,135 c11
poly hero_silhouette 104,74 108,74 107,82 105,82 0
ellipse hero_head 106,70,3,3 0
line hero_arm 107,76 114,70 c0
line hero_leg_l 105,82 103,94 c0
line hero_leg_r 107,82 109,94 c0
rect hero_crowbar 113,67,2,16 7`,
    cycles: [
      {
        name: "the torrent fall",
        areas: ["water_body", "w_row_1", "w_row_2", "w_row_3", "w_row_4", "w_row_5"],
        style: "scroll",
        dir: "down",
        ms: 90
      },
      {
        name: "the water glints",
        areas: ["glint_1", "glint_2", "glint_3", "glint_4", "glint_5", "glint_6", "glint_7"],
        colors: [15, 11, 9],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: []
  },
  died: {
    version: 1,
    shot: "lowsun; the broken log giving way as icy torrent surges over the old dam crest dragging the picaresque figure down; moves: the waterfall torrent (the running water recipe: a scroll), the churning pool's glints (the shimmer recipe: a pingpong)",
    draw: `rect sky 0,0,320,38 fade:14,9/160,0/160,38
poly mtns_far 0,38 45,22 92,30 160,18 230,28 320,16 320,44 0,44 8
poly mtns_snow 45,22 55,26 40,28 15
poly mtns_snow2 160,18 172,24 154,25 15
poly mtns_near 0,44 50,34 110,42 180,32 255,40 320,30 320,62 0,62 mix:6,0@0.5
rect dam_wall 0,62,320,44 fade:6,0/160,62/160,106
line dam_coping 0,62 320,62 c14
rect stone_blk_a 40,66,28,10 6 e0
rect stone_blk_b 90,68,34,12 6 e0
rect stone_blk_c 190,66,30,11 6 e0
rect stone_blk_d 240,70,32,10 mix:6,0@0.5 e0
rect stone_blk_e 60,82,32,12 8 e0
rect stone_blk_f 215,80,35,14 8 e0
poly chute_cut 105,62 215,62 230,106 90,106 0
rect fall_body 110,62,100,50 1
poly fall_strip_1 112,64 208,64 207,67 113,67 mix:1,9@0.25
poly fall_strip_2 113,70 207,70 206,73 114,73 mix:1,9@0.5
poly fall_strip_3 114,76 206,76 205,79 115,79 mix:1,9@0.75
poly fall_strip_4 115,82 205,82 204,85 116,85 mix:1,9@0.5
poly fall_strip_5 116,88 204,88 203,91 117,91 mix:1,9@0.75
poly fall_strip_6 117,94 203,94 202,97 118,97 mix:1,9@0.25
poly fall_strip_7 118,100 202,100 201,103 119,103 mix:1,9@0.5
line fall_lip 106,62 214,62 c15
poly rock_l 0,90 85,90 95,116 70,135 0,135 0
poly rock_l_lit 20,92 78,92 86,104 35,108 6
poly rock_r 235,88 320,88 320,135 245,135 225,112 0
poly rock_r_lit 242,90 300,90 295,105 238,102 mix:6,0@0.5
rect basin_deep 85,106,150,30 1
poly spill_l 85,106 115,106 100,126 75,126 mix:1,9@0.5
poly spill_r 205,106 235,106 245,126 220,126 mix:1,9@0.5
poly foam_edge 95,106 225,106 228,112 92,112 15
line sh_1 120,114 125,114 c15
line sh_2 128,115 133,115 c11
line sh_3 138,113 144,113 c15
line sh_4 150,116 156,116 c9
line sh_5 162,114 168,114 c15
line sh_6 174,115 180,115 c11
line sh_7 186,113 192,113 c15
line sh_8 132,122 139,122 c11
line sh_9 148,124 155,124 c15
line sh_10 165,121 172,121 c11
line sh_11 178,123 184,123 c15
poly log_falling 122,76 198,66 202,74 126,84 6 e0
line log_hilite 124,77 199,67 c14
poly crowbar 110,88 136,68 138,70 112,90 7 e0
ellipse p_head 158,80,3,3 0
poly p_torso 155,83 162,83 166,96 152,94 4 e0
line p_arm_l 154,84 140,86 c0
line p_arm_r 161,84 172,82 c0
poly p_leg_l 154,94 158,94 150,108 146,106 0
poly p_leg_r 162,94 166,94 170,105 167,108 0
poly wash_splash 142,96 178,96 174,104 146,104 mix:9,15@0.5`,
    cycles: [
      {
        name: "the waterfall torrent",
        areas: [
          "fall_body",
          "fall_strip_1",
          "fall_strip_2",
          "fall_strip_3",
          "fall_strip_4",
          "fall_strip_5",
          "fall_strip_6",
          "fall_strip_7"
        ],
        style: "scroll",
        dir: "down",
        ms: 90
      },
      {
        name: "the churning pool's glints",
        areas: ["sh_1", "sh_2", "sh_3", "sh_4", "sh_5", "sh_6", "sh_7", "sh_8", "sh_9", "sh_10", "sh_11"],
        colors: [15, 11, 9],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: []
  }
};

export const cover = {
  shot: "the icon composition; lowsun palette; the great iron padlock of the mountain sluice gate trapped in rushing meltwater, with the fountain cat Lucas watching above; can the village open the spillway before the fiesta flood?; moves: water rushing through sluice slats (the running water recipe: a scroll), glints along the padlock's brass tumbler (the glint along an edge recipe: a sweep), and Lucas the cat's tail twitching (a creature's tail custom loop).",
  draw: `rect sky 0,120,480,120 fade:14,9/240,120/240,240
poly mtns_far 0,180 80,140 160,175 240,135 340,170 420,130 480,165 480,240 0,240 mix:1,9@0.5
poly snow_peaks 70,145 80,140 92,150 150,178 160,175 168,180 230,140 240,135 252,142 410,135 420,130 435,145 15
poly mtns_near 0,210 100,180 200,215 300,175 410,210 480,185 480,270 0,270 1
rect dam_wall 0,250,480,140 mix:6,0@0.4 e0
line dam_coping 0,250 480,250 c14
line dam_shadow 0,254 480,254 c0
rect stone_block1 60,265,80,20 mix:6,8@0.5 e0
rect stone_block2 180,265,90,20 mix:6,8@0.5 e0
rect stone_block3 320,265,85,20 mix:6,8@0.5 e0
rect stone_block4 110,295,95,22 mix:6,8@0.5 e0
rect stone_block5 260,295,100,22 mix:6,8@0.5 e0
rect sluice_frame 170,240,140,190 0
rect sluice_recess 176,246,128,180 1
poly water_body 180,246 300,246 300,430 180,430 1
poly wrow1 180,252 300,252 300,255 180,255 mix:1,9@0.5
poly wrow2 180,265 300,265 300,268 180,268 9
poly wrow3 180,280 300,280 300,283 180,283 mix:1,9@0.5
poly wrow4 180,296 300,296 300,300 180,300 9
poly wrow5 180,314 300,314 300,318 180,318 mix:1,9@0.5
poly wrow6 180,332 300,332 300,336 180,336 9
poly wrow7 180,350 300,350 300,353 180,353 mix:1,9@0.5
poly wrow8 180,370 300,370 300,374 180,374 9
poly wrow9 180,390 300,390 300,394 180,394 mix:1,9@0.5
poly wrow10 180,410 300,410 300,414 180,414 9
rect bar1 198,246,6,180 0
rect bar2 220,246,6,180 0
rect bar3 254,246,6,180 0
rect bar4 276,246,6,180 0
line bar1_lit 198,246 198,426 c8
line bar2_lit 220,246 220,426 c8
line bar3_lit 254,246 254,426 c8
line bar4_lit 276,246 276,426 c8
poly shackle_outer 214,290 214,240 266,240 266,290 256,290 256,248 224,248 224,290 8 e0
line shackle_hi 216,242 222,242 c15
line shackle_hi2 258,242 264,242 c7
rect lock_body 206,285,68,75 8 e0
rect lock_face 210,289,60,67 mix:6,8@0.3
rect lock_trim 212,291,56,63 6 e0
line rim_t1 213,293 220,293 c14
line rim_t2 221,293 228,293 c14
line rim_t3 229,293 236,293 c14
line rim_t4 237,293 244,293 c14
line rim_t5 245,293 252,293 c14
line rim_t6 253,293 260,293 c14
line rim_t7 261,293 267,293 c14
rect lock_plate 228,310,24,34 0
rect keyhole_top 237,318,6,8 8
poly keyhole_bot 236,326 244,326 242,336 238,336 8
line lock_bolt1 214,348 218,348 c14
line lock_bolt2 262,348 266,348 c14
poly cat_body 310,248 322,238 342,238 348,248 6 e0
ellipse cat_head 315,241,6,6 6 e0
poly cat_ear1 310,236 312,231 315,236 6
poly cat_ear2 316,236 318,231 321,236 6
ellipse cat_paws 326,248,7,4 6
line cat_collar 317,244 321,245 c4
dots key_gleam 330,247 c14
poly apron 115,230 110,250 135,250 130,230 7 e0
poly cosme_body 112,216 133,216 136,250 109,250 0
ellipse cosme_head 122,207,7,7 6
ellipse cosme_cap 122,203,9,4 0
rect spectacles 119,207,7,3 14
rect basin_overflow 0,390,480,80 mix:1,0@0.5
line basin_edge 0,390 480,390 c14
poly water_spray1 174,380 184,395 168,395 9
poly water_spray2 296,380 312,395 296,395 9
line river_shine1 40,410 90,410 c14
line river_shine2 200,430 280,430 c14
line river_shine3 360,415 420,415 c14
rect village_roof1 15,225,35,15 4 e0
rect village_wall1 18,240,30,10 7 e0
rect village_roof2 430,222,40,16 4 e0
rect village_wall2 435,238,32,12 7 e0`,
  cycles: [
    {
      name: "sluice_water",
      areas: [
        "water_body",
        "wrow1",
        "wrow2",
        "wrow3",
        "wrow4",
        "wrow5",
        "wrow6",
        "wrow7",
        "wrow8",
        "wrow9",
        "wrow10"
      ],
      style: "scroll",
      dir: "down",
      ms: 90
    },
    {
      name: "padlock_glint",
      areas: ["rim_t1", "rim_t2", "rim_t3", "rim_t4", "rim_t5", "rim_t6", "rim_t7"],
      colors: [15, 15, 14],
      rest: 33,
      style: "rotate",
      sweep: true,
      ms: 110
    }
  ],
  loops: [
    {
      name: "lucas_tail",
      at: [346, 237],
      style: "pingpong",
      ms: 320,
      frames: [
        [".....", "..6..", ".6...", "6....", "6...."],
        [".....", "...6.", "..6..", ".6...", "6...."],
        ["....6", "...6.", "..6..", ".6...", "6...."]
      ]
    }
  ],
  titleAt: "top"
};

export const boxart = {
  shot: "the dwarf composition; lowsun palette; a solitary townsman with a crowbar standing before a colossal roaring mountain sluice and torrent; will the valve open in time?",
  draw: `rect sky 0,0,480,180 fade:14,9/240,0/240,140
ellipse sun 240,40,32,32 15
ellipse sun_glow 240,40,54,54 mix:,14@0.3
poly peak_far_l 0,110 90,30 180,110 0,110 9
poly peak_far_r 300,110 390,35 480,110 300,110 9
poly snow_l 75,45 90,30 105,45 90,55 15
poly snow_r 375,50 390,35 405,50 390,60 15
poly mtn_l 0,140 140,50 250,140 0,140 mix:1,0@0.5
poly mtn_r 230,140 340,55 480,140 230,140 mix:6,0@0.5
rect dam_base 60,110,360,95 6 e0
rect dam_shade 60,110,360,95 mix:6,0@0.6
rect sluice_gate 190,115,100,90 0
rect sluice_arch 190,105,100,16 6 e0
poly gate_iron 200,120 280,120 280,150 200,150 8 e0
rect lock_body 234,142,12,14 14 e0
rect lock_shackle 237,135,6,8 mix:14,0@0.4 e0
poly torrent_fall 205,150 275,150 295,210 185,210 fade:15,11/240,150/240,210
poly torrent_spray_l 170,195 210,180 200,210 15
poly torrent_spray_r 270,180 310,195 280,210 15
rect wall_left 0,140,120,164 mix:6,0@0.5 e0
rect wall_right 360,140,120,164 6 e0
poly roof_l -10,140 60,100 130,140 6 e0
poly roof_r 350,140 420,100 490,140 6 e0
rect roof_r_sun 350,136,70,8 14
rect village_bank 0,200,480,104 fade:6,0/240,200/240,304
poly water_rush 150,210 330,210 370,304 110,304 fade:11,1/240,210/240,304
poly water_foam_l 150,210 170,304 130,304 15
poly water_foam_r 330,210 350,304 310,304 15
poly water_crest 220,240 260,240 250,250 230,250 15
line surge_1 180,230 300,230 c15
line surge_2 160,260 320,260 c15
line surge_3 140,285 340,285 c15
rect pier_ledge 80,240,70,64 6 e0
poly pier_top 80,240 150,240 140,232 70,232 14 e0
rect log_stuck 220,190,70,12 6 e0
rect log_end 220,190,8,12 14 e0
rect shed_threat 370,220,90,84 6 e0
poly shed_roof 360,220 415,190 470,220 4 e0
rect shed_door 395,246,30,58 0
poly shed_water 370,280 460,280 460,304 370,304 mix:1,0@0.6
rect cosme_shadow 100,242,30,6 mix:,0@0.7
poly cosme_boots 110,230 114,230 114,242 110,242 0
poly cosme_boots_r 118,230 122,230 122,242 118,242 0
poly cosme_legs 110,214 122,214 122,232 110,232 1 e0
poly cosme_body 108,188 124,188 126,216 106,216 6 e0
rect cosme_apron 110,196,12,20 14 e0
line cosme_arm_l 108,190 102,206 c6
line cosme_arm_r 124,190 134,204 c6
ellipse cosme_head 116,180,5,6 14 e0
rect cosme_cap 111,174,10,4 0
line crowbar 100,212 142,176 c15
line crowbar_shadow 102,214 144,178 c0
ellipse cat_body 88,230,6,4 6 e0
ellipse cat_head 84,228,3,3 6 e0
dots cat_ears 83,225 85,225 c0
dots cat_gem 86,231 c14
line rail_pier 70,232 140,232 c0
line banner_wire 60,130 150,150 c0
poly flag_1 75,134 85,136 80,146 12 e0
poly flag_2 95,138 105,140 100,150 14 e0
poly flag_3 115,142 125,144 120,154 9 e0
poly flag_4 135,146 145,148 140,158 12 e0
line mist_edge 180,214 300,214 c15`,
  titleAt: "bottom"
};

// The colour the cover and the box art stand on, as the world states it (BRIEF.md §7); a world that states none has none: the game measures it from the rooms.
export const bg = 6;
