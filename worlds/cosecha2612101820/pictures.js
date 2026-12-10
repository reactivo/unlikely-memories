// Pictures for "La cosecha del manzanar" (shared by the world's languages): one per room (19) and one per ending (3), as the world's AI drew them in the short notation
// (BRIEF.md §7); the poster of its page (cover) and its box art. Written by tools/world.mjs add from the hand-in.

export default {
  despacho: {
    version: 1,
    shot: "lamplight; a narrow town-hall office: a desk with a lamp and cold papers, a chair, a shut door to the north {puerta despacho}; moves: the lamp flame (the candle recipe: a flicker), the lamplight on desk and wall (the lamplight recipe: a flicker)",
    draw: `rect wall 0,0,320,92 fade:6,0/160,16/160,92
rect wall_shade_l 0,0,60,92 mix:0,6@0.65
rect wall_shade_r 260,0,60,92 mix:0,6@0.65
rect floor 0,92,320,44 fade:6,0/160,92/160,136
line baseboard 0,92 320,92 c0
ellipse desk_shadow 160,120,120,10 mix:,0@0.7
poly puerta_despacho 137,14 183,14 183,84 137,84 6 e0
rect puerta_despacho_panel1 145,22,32,22 mix:6,0@0.45 e0
rect puerta_despacho_panel2 145,52,32,22 mix:6,0@0.45 e0
dots puerta_despacho_knob 176,52 c1 e0
poly puerta_despacho_open_frame 137,14 183,14 183,84 137,84 6 e0
rect puerta_despacho_open_dark 145,20,42,64 0
poly puerta_despacho_open_leaf 139,16 168,24 168,78 139,84 6 e0
line puerta_despacho_open_edge 168,24 168,78 c14
ellipse glow_outer 108,52,58,40 mix:,14@0.18
ellipse glow_mid 108,52,34,24 mix:,14@0.28
rect desk_top 64,76,192,10 6 e0
rect desk_front 72,86,176,34 6
rect desk_front_shade 72,86,176,34 mix:0,6@0.35
line desk_front_edge 72,86 248,86 c14
rect desk_side_l 64,76,10,44 mix:6,0@0.5 e0
rect desk_side_r 246,76,10,44 mix:6,0@0.5 e0
poly paper_a 118,74 138,72 142,79 122,81 15
poly paper_b 128,72 146,73 143,78 124,77 7
line paper_lines 124,75 136,74 c0
line paper_lines2 126,78 139,76 c0
ellipse cup 206,74,7,3 7 e0
rect cup_body 200,66,13,8 7 e0
rect coffee 201,66,11,2 6
ellipse cup_shadow 207,79,9,2 mix:,0@0.7
rect lamp_base 96,66,26,6 6 e0
rect lamp_stem 106,44,6,24 6 e0
poly lamp_shade 92,44 126,44 118,28 100,28 6 e0
line lamp_shade_lit 100,28 118,28 c14
ellipse flame 109,22,5,7 12
dots flame_core 109,21 109,24 c14
poly flame_tip_l 105,16 109,16 109,12 12
poly flame_tip_r 109,16 113,16 109,12 6
rect glow_patch 84,74,52,4 mix:,14@0.5
ellipse chair_back 148,96,16,14 6 e0
rect chair_back_top 134,84,30,6 6 e0
rect chair_seat 138,104,26,6 6 e0
rect chair_leg_l 140,110,5,20 6 e0
rect chair_leg_r 158,110,5,20 6 e0
line chair_leg_lit 140,110 140,130 c14
dots dust_a 100,60 130,40 150,64 c8
dots dust_b 88,46 170,52 118,34 c8`,
    cycles: [
      {
        name: "the lamp flame",
        areas: ["flame_tip_l", "flame_tip_r"],
        colors: [12, 6],
        style: "flicker",
        ms: [500, 1600]
      },
      {
        name: "the lamplight",
        areas: ["lamp_shade_lit", "desk_front_edge", "glow_mid", "glow_patch"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      }
    ],
    loops: [],
    overlays: [{ object: "llave_despacho", at: [150, 62] }, { object: "ficha_caso", at: [172, 62] }]
  },
  pasillo: {
    version: 1,
    shot: "institution; a long town-hall corridor going back to a bright far doorway, doors both sides, a hanging lamp and one green plant; {door s} {door e} {door n} {escalera} {planta} {lampara}; moves: the hanging lamp's light (the candlelight recipe: a flicker)",
    draw: `poly ceiling 0,0 320,0 204,46 116,46 mix:8,0@0.6
poly floor 0,136 320,136 204,84 116,84 mix:8,0@0.5
poly wall_l 0,0 0,136 116,84 116,46 fade:8,0/10,52/116,62
poly wall_r 320,0 320,136 204,84 204,46 fade:8,0/310,52/204,62
rect wall_far 116,46,88,38 mix:7,8@0.45
poly spill 148,84 172,84 196,112 124,112 mix:,15@0.3
poly door_n 146,52 174,52 174,84 146,84 15
line door_n_frame 143,52 177,52 c0
line door_n_l 146,52 146,84 c0
line door_n_r 174,52 174,84 c0
poly stairs 122,62 140,62 140,84 122,84 0
line step_a 124,74 138,74 c8
line step_b 124,68 138,68 c8
poly door_s 16,40 64,48 64,124 16,128 mix:8,0@0.3 e0
poly door_lfar 78,51 108,55 108,97 78,101 mix:8,0@0.55 e0
poly door_e 250,47 306,41 306,124 250,130 mix:8,0@0.3 e0
poly door_rfar 214,53 244,50 244,101 214,105 mix:8,0@0.55 e0
line panel_s_a 28,58 52,62 c0
line panel_s_b 28,92 52,95 c0
line panel_e_a 264,64 292,60 c0
line panel_e_b 264,96 292,92 c0
dots knob_s 58,88 60,88 c7
dots knob_e 258,88 256,88 c7
line wains_l 0,98 116,74 c0
line wains_r 320,98 204,74 c0
poly runner 122,84 198,84 252,136 68,136 mix:8,0@0.72
line run_l 122,84 68,136 c0
line run_r 198,84 198,84 c0
line run_rr 198,84 252,136 c0
ellipse glow_out 160,33,46,19 mix:,15@0.12
ellipse glow_mid 160,33,25,11 mix:,15@0.2
line cord 160,0 160,17 c0
poly shade 149,17 171,17 177,27 143,27 8 e0
dots halo 150,28 170,28 146,36 174,36 160,23 160,38 152,32 168,32 c15
dots halo2 157,29 163,29 151,34 169,34 160,27 c7
ellipse bulb 160,30,5,3 15
dots dust 150,44 166,42 158,54 174,50 c7
poly pot 268,115 288,115 284,130 272,130 mix:8,0@0.2 e0
line stem 278,100 278,117 c2
poly leaves 269,113 273,101 278,110 283,99 289,113 2
poly leaf_hi 276,108 279,99 283,109 10
line base_l 0,135 116,84 c0
line base_r 320,135 204,84 c0`,
    cycles: [
      {
        name: "the lamp's flicker",
        areas: ["halo", "halo2", "bulb"],
        colors: [15, 7],
        style: "flicker",
        ms: [700, 2200]
      }
    ],
    loops: [],
    overlays: []
  },
  sala_juntas: {
    version: 1,
    shot: "lowsun; the sala de juntas, hard morning sun through the east window onto the empty council table, {papeles} left behind; moves: dust in the sunbeam (the dust recipe: a pingpong)",
    draw: `rect wall 0,0,320,90 fade:6,0/255,20/0,80
rect floor 0,90,320,46 mix:1,0@0.4
poly sunpatch 150,96 320,96 320,132 190,128 mix:14,6@0.55
poly shaft 236,30 292,30 250,128 176,120 mix:,14@0.22
rect win_frame 232,10,64,52 6 e0
rect win_sky 238,16,52,40 fade:14,9/238,16/238,56
ellipse sun 262,30,8,8 14
line win_bar_v 264,16 264,56 c0
line win_bar_h 238,36 290,36 c0
rect win_sill 228,60,72,5 6 e0
poly tabletop 52,74 268,74 244,100 76,100 6 e0
poly tabletop_lit 200,74 268,74 244,100 196,100 mix:,14@0.35
poly tableshadow 84,102 236,102 226,116 94,116 mix:,0@0.7
rect leg_l 96,100,8,22 0
rect leg_r 216,100,8,22 0
poly chair_a 30,58 56,58 56,96 30,96 0
rect chair_a_back 26,40,34,20 6 e0
poly chair_b 262,54 292,54 292,96 262,96 0
rect chair_b_back 258,36,38,20 6 e0
rect chair_c 120,52,26,16 6 e0
rect chair_d 176,52,26,16 6 e0
poly paper1 118,80 152,78 156,86 122,88 15 e0
poly paper2 168,82 200,80 204,88 172,90 15 e0
poly paper3 138,88 164,87 167,93 141,94 7 e0
line paper1_l1 126,82 144,81 c0
line paper1_l2 127,85 146,84 c0
line paper2_l1 176,84 192,83 c0
line paper2_l2 177,87 194,86 c0
ellipse bowl 216,72,14,5 6 e0
ellipse apple_a 210,68,4,3 4
ellipse apple_b 221,67,4,3 4
ellipse apple_c 216,64,4,3 12
dots stems 210,65 221,64 216,61 c0
rect doorway 0,52,22,84 0
poly coat 8,58 18,58 19,84 7,84 5
ellipse coat_head 13,52,3,4 5
ellipse lamp 160,26,6,4 14 e0
line lamp_cord 160,0 160,22 c0
dots dust 236,44 244,52 230,60 252,68 240,76 226,84 258,88 246,98 234,108 214,72 268,52 276,64 222,96 208,86 c6
dots dust2 248,58 238,70 262,80 230,92 252,104 218,80 c6`,
    cycles: [
      {
        name: "the dust",
        areas: ["dust", "dust2"],
        colors: [6, 6, 6, 14, 15],
        rest: 40,
        style: "pingpong",
        scatter: true,
        ms: 380
      }
    ],
    loops: [],
    overlays: []
  },
  archivo: {
    version: 1,
    shot: "lamplight; a dusty archive room lit by one oil lamp and a high blue window, ledgers on dark shelves, the way west open; {libro actas}; moves: the lamp's glow (the candlelight recipe: a flicker), the dust in the light beam (the dust in a sunbeam recipe: a pingpong)",
    draw: `rect wall 0,0,320,98 fade:6,0/160,8/160,98
rect floor 0,98,320,38 fade:6,0/160,98/160,136
rect door_hole 0,34,30,64 0
poly door_swung 30,36 54,44 54,92 30,98 mix:6,0@0.4 e0
rect win 118,10,58,26 1 e0
line win_bar_v 147,10 147,36 c6
line win_bar_h 118,23 176,23 c6
poly beam 126,36 162,92 214,92 170,36 mix:,9@0.18
rect shelf_l 38,32,104,60 mix:6,0@0.65 e0
line shelf_l_r1 42,54 138,54 c0
line shelf_l_r2 42,74 138,74 c0
rect sp_l1 46,40,9,13 mix:14,6@0.35
rect sp_l2 57,41,7,12 mix:14,6@0.6
rect sp_l3 66,39,10,14 mix:6,0@0.3
rect sp_l4 78,42,8,11 4
rect sp_l5 88,40,9,13 mix:14,6@0.25
rect sp_l6 99,41,7,12 mix:14,6@0.5
rect sp_l7 108,40,10,13 mix:6,0@0.2
rect sp_l8 120,42,8,11 mix:14,6@0.4
rect sp_l9 47,62,10,11 mix:14,6@0.55
rect sp_l10 59,61,8,12 mix:6,0@0.35
rect sp_l11 69,63,11,10 mix:14,6@0.3
rect sp_l12 82,61,8,12 12
rect sp_l13 92,62,9,11 mix:14,6@0.6
rect sp_l14 103,63,9,10 mix:6,0@0.45
rect sp_l15 114,62,10,11 mix:14,6@0.2
rect shelf_r 206,28,108,72 mix:6,0@0.5 e0
line shelf_r_r1 210,54 310,54 c0
line shelf_r_r2 210,76 310,76 c0
rect sp_r1 214,36,9,16 mix:14,6@0.45
rect sp_r2 225,37,8,15 mix:6,0@0.25
rect sp_r3 235,35,10,17 mix:14,6@0.2
rect sp_r4 247,38,8,14 4
rect sp_r5 257,36,9,16 mix:14,6@0.6
rect sp_r6 268,37,9,15 mix:6,0@0.4
rect sp_r7 279,35,10,17 mix:14,6@0.3
rect sp_r8 291,38,8,14 mix:14,6@0.5
rect sp_r9 215,62,10,13 mix:6,0@0.3
rect sp_r10 227,61,9,14 mix:14,6@0.25
rect sp_r11 238,63,10,12 mix:14,6@0.55
rect sp_r12 250,61,8,14 mix:6,0@0.5
rect sp_r13 260,62,11,13 mix:14,6@0.35
rect sp_r14 273,63,8,12 mix:14,6@0.6
rect sp_r15 283,61,10,14 mix:6,0@0.2
rect sp_r16 295,63,8,12 mix:14,6@0.45
poly paper_floor1 56,116 76,112 84,121 64,125 mix:14,6@0.5
poly paper_floor2 232,118 252,114 260,123 240,127 mix:14,6@0.65
ellipse glow_outer 172,58,30,15 mix:,14@0.22
ellipse glow_inner 172,57,17,9 mix:,14@0.35
rect desk_body 116,96,100,32 mix:6,0@0.35 e0
rect desk_top 106,88,120,9 6 e0
line desk_lit 110,89 222,89 c14
ellipse lamp_base 172,88,9,3 6 e0
rect lamp_stem 169,68,6,20 6
ellipse lamp_bowl 172,67,8,4 14 e0
ellipse flame 172,60,4,6 12
dots flame_core 172,60 172,61 c14
rect tip_l 169,52,3,4 12
rect tip_r 173,52,3,4 6
poly papers_desk 128,84 142,82 150,88 134,90 mix:14,6@0.4
dots dust 138,50 150,60 162,70 176,78 156,56 170,68 c6
line desk_shadow 116,128 216,128 c0`,
    cycles: [
      {
        name: "the lamp's glow",
        areas: ["glow_outer", "glow_inner", "desk_lit"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      },
      {
        name: "the dust in the beam",
        areas: ["dust"],
        colors: [6, 6, 6, 14, 15],
        style: "pingpong",
        scatter: true,
        ms: 380
      }
    ],
    loops: [],
    overlays: [{ object: "libro_actas", at: [124, 72] }]
  },
  plaza: {
    version: 1,
    shot: "noon; the village plaza of Valdemanzanas on election day, a stone fountain in the middle and dark-faced neighbours under the arcades; {fuente}, {roque}, {soportales}; moves: the fountain water's glints (the shimmer recipe: a pingpong)",
    draw: `rect sky 0,0,320,54 fade:9,15/0,6/0,54
ellipse sun 268,14,8,8 15
ellipse cloud_a 60,14,14,4 15
ellipse cloud_b 170,20,18,4 15
poly hill_far 0,54 56,42 118,54 10
poly hill_far2 190,54 252,44 320,54 mix:10,9@0.5
rect north_b 108,32,104,26 14 e0
poly north_roof 100,32 160,12 220,32 6 e0
line north_trim 108,34 212,34 c6
rect north_door 152,42,16,16 0
ellipse north_arch 160,42,8,6 0
dots north_win 124,40 132,40 188,40 196,40 c1
rect west_b 0,34,92,54 14 e0
poly west_roof 0,34 46,20 92,34 6 e0
poly west_arch1 8,88 8,62 24,62 24,88 0
ellipse west_arch1t 16,62,8,7 0
poly west_arch2 34,88 34,62 50,62 50,88 0
ellipse west_arch2t 42,62,8,7 0
poly west_arch3 60,88 60,62 76,62 76,88 0
ellipse west_arch3t 68,62,8,7 0
rect west_sign 30,40,32,6 6
rect east_b 228,34,92,54 6 e0
poly east_roof 228,34 274,20 320,34 0 e0
poly east_arch1 236,88 236,62 252,62 252,88 0
ellipse east_arch1t 244,62,8,7 0
poly east_arch2 262,88 262,62 278,62 278,88 0
ellipse east_arch2t 270,62,8,7 0
poly east_arch3 288,88 288,62 304,62 304,88 0
ellipse east_arch3t 296,62,8,7 0
rect east_sign 258,40,32,6 14
rect floor 0,88,320,48 fade:12,6/0,88/0,136
line cobble_1 0,102 320,102 c6
line cobble_2 0,118 320,118 c6
dots cobbles 30,110 70,112 120,106 180,113 230,109 285,114 c6
ellipse basin_shadow 160,108,52,10 mix:,0@0.7
ellipse basin 160,96,46,9 6 e0
ellipse basin_inner 160,93,40,6 3
ellipse basin_rim 160,90,44,6 7 e0
rect column 152,58,16,32 7 e0
rect column_shade 160,58,8,32 mix:7,0@0.4
ellipse column_cap 160,56,14,5 6 e0
ellipse column_top 160,52,10,4 11
rect upper_bowl 148,44,24,8 6 e0
ellipse upper_rim 160,44,13,3 7
ellipse spout 160,40,5,3 15
line water_l 160,44 138,88 c11
line water_r 160,44 182,88 c11
line water_c 160,46 160,86 c9
line glint_a 148,66 152,66 c15
line glint_b 168,74 172,74 c11
line glint_c 154,80 158,80 c11
line glint_d 136,90 141,90 c15
line glint_e 176,92 181,92 c15
line glint_f 155,94 160,94 c15
ellipse shadow_roque 108,128,22,4 mix:,0@0.7
ellipse roque_head 104,66,5,6 6 e0
poly roque_hat 96,63 112,63 108,56 100,56 0 e0
poly roque_body 96,72 114,72 118,106 92,106 6 e0
poly roque_coat 100,74 108,74 110,104 98,104 mix:6,0@0.35
line roque_leg_l 100,106 99,122 c0
line roque_leg_r 110,106 112,122 c0
line roque_arm 114,78 120,96 c0
ellipse shadow_walker_a 216,112,14,3 mix:,0@0.7
ellipse walker_a_head 214,66,4,5 8
poly walker_a_body 208,72 220,72 222,98 206,98 8 e0
line walker_a_leg_l 209,98 208,110 c0
line walker_a_leg_r 218,98 219,110 c0
ellipse shadow_walker_b 262,100,12,3 mix:,0@0.7
ellipse walker_b_head 260,54,4,5 0
poly walker_b_body 254,60 266,60 268,84 252,84 0 e0
line walker_b_leg_l 255,84 254,95 c8
line walker_b_leg_r 264,84 265,95 c8
dots banner_hook 158,14 160,14 162,14 c0
poly banner 152,14 168,14 160,26 5 e0`,
    cycles: [
      {
        name: "the fountain's glints",
        areas: ["glint_a", "glint_b", "glint_c", "glint_d", "glint_e", "glint_f"],
        colors: [15, 11, 9],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: [],
    overlays: []
  },
  colegio_electoral: {
    version: 1,
    shot: "institution; an old schoolhouse used as a polling station on election morning; {urna}, {juez de paz}; moves: dust in the sunbeam (the dust in a sunbeam recipe: a pingpong)",
    draw: `rect wall 0,0,320,136 fade:8,0/150,20/150,136
rect floor 0,98,320,38 fade:8,0/160,98/160,136
line floor_board_a 0,110 320,108 c0
line floor_board_b 0,124 320,122 c0
rect blackboard 96,26,128,52 mix:2,0@0.45 e0
rect bb_frame_t 94,24,132,3 7
rect bb_frame_b 94,76,132,3 7
rect bb_frame_l 94,24,3,55 7
rect bb_frame_r 223,24,3,55 7
line chalk_a 110,40 158,40 c7
line chalk_b 110,52 190,52 c7
line chalk_c 110,64 142,64 c7
rect window 8,14,56,64 1 e0
rect win_frame_t 6,12,60,4 7
rect win_frame_b 6,76,60,4 7
rect win_frame_l 6,12,4,68 7
rect win_frame_r 60,12,4,68 7
line win_bar_v 34,14 34,76 c7
line win_bar_h 10,44 62,44 c7
poly sunbeam 12,20 58,20 150,120 60,120 mix:,15@0.18
rect door_frame 268,22,46,92 7
rect door_dark 274,28,34,86 0
rect door_step 266,114,50,6 8
rect table_top 96,92,130,6 mix:8,7@0.35 e0
rect table_leg_l 104,98,8,26 mix:8,0@0.4
rect table_leg_r 206,98,8,26 mix:8,0@0.4
rect table_shadow 96,124,130,5 mix:,0@0.7
poly urna 118,64 150,64 154,92 114,92 7 e0
rect urna_slot_a 126,72,22,3 0
poly urna_b 162,68 192,68 196,92 158,92 7 e0
rect urna_slot_b 170,75,18,3 0
rect urna_lit 118,64,6,28 mix:,15@0.35
rect urna_b_lit 162,68,5,24 mix:,15@0.3
dots urna_glint 121,70 165,73 c15
rect paper_a 156,88,8,4 15
rect paper_b 132,89,7,3 15
ellipse judge_head 236,34,6,7 mix:8,0@0.5 e0
poly judge_body 226,42 246,42 250,88 222,88 mix:8,0@0.35 e0
rect judge_arm_l 219,48,6,26 mix:8,0@0.5
rect judge_arm_r 245,48,6,26 mix:8,0@0.5
rect judge_leg_l 227,88,8,26 mix:8,0@0.6
rect judge_leg_r 238,88,8,26 mix:8,0@0.6
rect judge_collar 231,42,10,3 15
rect judge_sash 234,52,4,26 mix:7,8@0.5
dots dust 40,50 52,62 70,74 84,86 96,98 60,80 110,100 76,64 c6
dots glint_win 16,22 30,30 44,24 c15`,
    cycles: [
      {
        name: "the dust",
        areas: ["dust"],
        colors: [6, 6, 6, 15, 15],
        rest: 45,
        style: "pingpong",
        scatter: true,
        ms: 380
      }
    ],
    loops: [],
    overlays: []
  },
  meson: {
    version: 1,
    shot: "lamplight; la venta del pueblo, el ventero tras el mostrador y la trampilla de la bodega; {mostrador} {barriles} {ventero} {puerta bodega} {puerta}; moves: la llama de la lámpara (la receta de la vela: un flicker)",
    draw: `rect wall 0,0,320,88 fade:6,0/160,20/160,88
rect floor 0,88,320,48 fade:6,0/160,88/160,136
ellipse glow 160,32,48,20 mix:,14@0.3
rect window_frame 226,12,46,34 0
rect window 231,17,36,24 1
line window_bar_v 249,17 249,41 c0
line window_bar_h 231,29 267,29 c0
dots window_glints 240,22 258,35 244,36 c9
poly door_frame 8,38 30,16 52,38 52,92 8,92 6 e0
poly doorway 14,42 30,24 46,42 46,92 14,92 0
rect barrel_a 216,50,28,36 6 e0
ellipse barrel_a_top 230,50,14,5 14
line barrel_a_hoop1 216,61 244,61 c0
line barrel_a_hoop2 216,74 244,74 c0
rect barrel_b 252,54,24,32 6 e0
ellipse barrel_b_top 264,54,12,4 14
line barrel_b_hoop1 252,64 276,64 c0
line barrel_b_hoop2 252,75 276,75 c0
rect barrel_c 190,58,20,28 6 e0
ellipse barrel_c_top 200,58,10,4 14
line barrel_c_hoop 190,72 210,72 c0
ellipse patron_head 30,64,6,7 0
poly patron_body 21,73 39,73 42,98 18,98 0
line patron_arm 36,80 44,90 c0
rect table 12,98,48,6 6 e0
line table_leg_l 18,104 16,124 c0
line table_leg_r 54,104 56,124 c0
rect mug 40,89,6,9 14 e0
ellipse mesonero_head 168,42,7,8 12 e0
poly mesonero_body 156,52 180,52 185,94 151,94 7 e0
line mesonero_sleeve_l 156,56 146,74 c6
line mesonero_sleeve_r 180,56 190,74 c6
ellipse mesonero_belt 168,72,14,3 mix:7,0@0.5
rect counter_top 46,90,228,8 6
line counter_edge 46,90 274,90 c14
rect counter_front 46,98,228,28 mix:6,0@0.4 e0
line counter_panel1 96,100 96,124 c0
line counter_panel2 150,100 150,124 c0
line counter_panel3 204,100 204,124 c0
ellipse pool 160,93,72,5 mix:,14@0.3
rect trap_frame 124,116,72,17 0
rect puerta_bodega 128,119,64,11 6
line trap_plank1 144,119 144,130 c0
line trap_plank2 160,119 160,130 c0
line trap_plank3 176,119 176,130 c0
ellipse trap_ring1 149,124,2,2 8
ellipse trap_ring2 171,124,2,2 8
rect puerta_bodega_open 126,117,68,14 0
poly trap_planks_ajar 130,118 192,102 199,111 137,126 6 e0
line lamp_cord 160,0 160,13 c0
poly lamp_shade 145,13 175,13 181,25 139,25 6 e0
line lamp_rim 143,25 177,25 c14
ellipse flame 160,29,3,4 12
ellipse flame_core 160,30,1,2 14
poly flame_tip_l 157,25 160,25 158,20 12
poly flame_tip_r 160,25 163,25 162,20 6
dots counter_glints 70,92 120,91 240,92 c14`,
    cycles: [
      {
        name: "la llama de la lámpara",
        areas: ["flame_tip_l", "flame_tip_r"],
        colors: [12, 6],
        style: "flicker",
        ms: [500, 1600]
      }
    ],
    loops: [],
    overlays: [{ object: "llave_bodega", at: [200, 74] }]
  },
  bodega_del_meson: {
    version: 1,
    shot: "cellar; a dark cellar under the inn with a big cider barrel, shelves of bottles and a stair going up; {barril sidra}, {grifo}; moves: the hanging lamp's glow (the lamplight recipe: a flicker), the tap's glint (the sparkle recipe: a rotate with sweep)",
    draw: `rect wall 0,0,320,98 fade:6,0/150,24/150,98
rect floor 0,96,320,40 mix:6,0@0.65
line floorboards 0,112 320,112 c0
line floorboards2 0,124 320,124 c0
rect stairwell 6,18,54,80 0
poly stair_arch 6,18 60,18 60,98 6,98 0 e0
rect step1 10,84,46,6 mix:8,0@0.5
rect step2 14,66,38,6 mix:8,0@0.6
rect step3 18,48,30,6 mix:8,0@0.7
rect door_top 20,22,26,8 mix:1,0@0.6
rect far_barrel 66,58,26,40 mix:6,0@0.8
ellipse far_barrel_top 79,58,13,4 mix:6,0@0.8
ellipse glow_o 150,28,46,22 mix:,14@0.18
ellipse glow_i 150,28,24,12 mix:,14@0.4
line cord 150,0 150,16 c0
poly shade 132,18 168,18 174,33 126,33 6 e0
ellipse bulb 150,33,5,4 14
ellipse pool 150,112,72,10 mix:,14@0.35
ellipse barril_sidra_top 176,64,34,8 mix:6,14@0.35 e0
poly barril_sidra 142,64 210,64 217,106 205,124 147,124 135,106 6 e0
line stave1 158,66 152,122 c0
line stave2 176,67 176,123 c0
line stave3 194,66 200,122 c0
line hoop1 137,86 215,86 c0
line hoop2 140,104 212,104 c0
rect barril_sidra_tap 170,96,12,6 7 e0
line tap_spout 176,102 176,108 c7
dots spark_core 176,91 172,93 180,93 176,89 176,95 c6
dots spark_mid 173,90 179,90 173,96 179,96 171,93 181,93 176,87 176,99 c6
dots spark_tips 169,93 183,93 176,85 176,101 176,89 176,97 c6
rect shelf1 234,50,80,4 6
line shelf1_hi 234,50 314,50 c7
rect shelf2 234,78,80,4 6
line shelf2_hi 234,78 314,78 c7
line bracket1 242,54 242,64 c0
line bracket2 306,54 306,64 c0
line bracket3 242,82 242,92 c0
line bracket4 306,82 306,92 c0
rect bot1 244,32,8,18 8
rect bot1_neck 247,26,2,6 8
poly bot2 260,50 260,36 263,36 263,30 265,30 265,36 268,36 268,50 4
rect bot3 276,30,10,20 1
rect bot3_neck 279,24,4,6 1
rect bot4 294,36,7,14 8
rect bot4_neck 296,31,3,5 8
rect bot5 244,60,8,18 6
poly bot6 262,78 262,62 266,58 270,62 270,78 5
rect bot7 282,62,9,16 8
rect bot7_neck 285,57,3,5 8
poly bot8 300,78 300,64 304,60 308,64 308,78 4
rect crate 18,110,46,22 mix:6,0@0.4 e0
line crate_cross 18,110 64,132 c0
line crate_cross2 64,110 18,132 c0
ellipse puddle 96,128,16,3 mix:1,0@0.6
dots damp 40,120 120,132 250,120 300,128 c8`,
    cycles: [
      {
        name: "la luz del candil",
        areas: ["glow_o", "glow_i", "pool"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      },
      {
        name: "el brillo del grifo",
        areas: ["spark_core", "spark_mid", "spark_tips"],
        colors: [15, 15, 14, 6],
        rest: 46,
        style: "rotate",
        sweep: true,
        ms: 110
      }
    ],
    loops: [],
    overlays: []
  },
  calle_mayor: {
    version: 1,
    shot: "noon; la calle mayor de Valdemanzanas un día electoral de 1923, con la cancela del manzanar al fondo; {cancela}, {casas}, {transeuntes}; moves: los pájaros (the birds recipe: a travelling loop)",
    draw: `rect sky 0,0,320,64 fade:9,11/160,0/160,64
ellipse sun 276,12,7,7 15
ellipse sun_glow 276,12,13,13 mix:,15@0.35
poly cloud_a 34,17 64,12 92,17 64,21 mix:15,9@0.4
poly cloud_b 160,10 190,7 218,11 190,14 mix:15,9@0.5
rect far_field 114,50,92,28 fade:10,2/160,50/160,78
rect gate_post_l 149,53,4,25 6
rect gate_post_r 167,53,4,25 6
line gate_top 148,53 172,53 c6
line gate_bar1 155,56 155,78 c0
line gate_bar2 160,56 160,78 c0
line gate_bar3 165,56 165,78 c0
line gate_mid 149,65 171,65 c0
poly house_l 0,26 108,40 108,136 0,136 fade:15,8/8,28/108,46 e0
poly roof_l 0,24 112,38 107,29 0,15 6
poly house_r 212,38 320,22 320,136 212,136 fade:15,14/320,24/212,42 e0
poly roof_r 208,36 320,18 320,9 213,29 6
rect chimney_r 282,6,10,14 6
line cross_v 300,0 300,10 c6
line cross_h 296,4 304,4 c6
rect win_l1 13,49,14,15 1
line balc_l1 10,66 31,66 c0
dots balc_l1b 13,63 18,63 23,63 28,63 c0
rect win_l2 44,54,12,13 1
line balc_l2 41,69 60,69 c0
dots balc_l2b 44,66 49,66 54,66 c0
rect win_l3 74,59,10,11 1
line balc_l3 71,72 88,72 c0
dots balc_l3b 74,69 79,69 84,69 c0
poly shop_door 17,98 43,98 43,130 17,130 1
poly awning 11,86 49,86 45,97 15,97 4
dots awning_sc 17,98 25,98 33,98 41,98 c4
rect poster_c 60,82,7,9 12
rect win_r1 230,54,13,15 1
line balc_r1 227,71 247,71 c0
dots balc_r1b 230,68 236,68 242,68 c0
rect win_r2 263,48,15,17 1
line balc_r2 260,67 281,67 c0
dots balc_r2b 264,64 271,64 278,64 c0
rect win_r3 297,43,12,15 1
line balc_r3 294,60 313,60 c0
dots balc_r3b 298,57 304,57 310,57 c0
poly door_r 249,98 283,98 283,132 249,132 6
poly door_r_in 256,104 276,104 276,132 256,132 0
rect poster_a 232,84,7,9 12
rect poster_b 286,78,6,8 13
poly street 110,78 210,78 272,136 48,136 mix:14,6@0.4
poly walk_l 0,112 44,131 52,136 0,136 8
poly walk_r 320,106 276,131 268,136 320,136 8
dots cob 150,108 178,119 128,124 208,104 160,94 190,128 120,112 c6
line curb_l 112,80 52,136 c8
line curb_r 208,80 268,136 c8
ellipse sh_1 140,127,11,2 mix:,0@0.7
ellipse sh_2 197,112,8,2 mix:,0@0.7
ellipse head_1 140,99,4,4 6
poly body_1 136,103 145,103 147,118 134,118 6
line leg_1a 137,118 134,127 c6
line leg_1b 144,118 147,127 c6
ellipse head_2 197,89,3,3 0
poly body_2 193,93 201,93 203,103 191,103 0
line leg_2a 194,103 192,111 c0
line leg_2b 200,103 203,111 c0`,
    cycles: [],
    loops: [
      {
        name: "los pájaros",
        path: [[-30, 18], [350, 34]],
        travel: 16000,
        pause: 6000,
        frames: [
          [
            "..0...0.................",
            "...000........00000.....",
            "........................",
            "........................",
            "........................"
          ],
          [
            "..............0...0.....",
            "..00000........000......",
            "........................",
            "........................",
            "........................"
          ],
          [
            "........................",
            "...000........00000.....",
            "..0...0.................",
            "........................",
            "........................"
          ],
          [
            "........................",
            "..00000........000......",
            "..............0...0.....",
            "........................",
            "........................"
          ],
          [
            "........................",
            "..00000.......00000.....",
            "........................",
            "........................",
            "........................"
          ],
          [
            "........................",
            "..00000.......00000.....",
            "........................",
            "........................",
            "........................"
          ]
        ],
        style: "loop",
        ms: 340
      }
    ],
    overlays: []
  },
  tienda: {
    version: 1,
    shot: "cafe; la tienda de comestibles a media mañana: el {tendero} tras el mostrador contando monedas, sacos de harina y patatas, puerta al este a la calle mayor y puerta al norte al cementerio; moves: el polvo en el rayo de sol (el dust in a sunbeam recipe: a pingpong of glints)",
    draw: `rect wall 0,0,320,72 fade:14,6/160,0/160,72
rect floor 0,72,320,64 4
rect floor_shade 0,72,320,10 mix:,0@0.5
poly beam 236,30 320,18 320,84 236,72 mix:,15@0.2
ellipse beam_patch 268,78,34,7 mix:,15@0.3
rect door_n 138,18,34,54 0
rect door_n_frame 134,14,42,6 6
rect door_n_frame_l 134,14,6,60 6
rect door_n_frame_r 172,14,6,60 6
rect door_e 276,22,44,66 15
rect door_e_light 276,22,44,66 fade:15,14/276,22/320,88
line door_e_post 276,20 276,92 c6
rect shelf_back 8,26,108,6 6
rect shelf_back2 8,44,108,5 6
poly sack1 14,12 34,12 38,26 10,26 7 e0
poly sack2 40,14 58,14 61,26 37,26 15 e0
poly sack3 66,15 84,15 87,26 63,26 7 e0
ellipse sack4_top 24,12,10,3 15
ellipse sack2_top 49,14,9,3 7
ellipse sack3_top 75,15,9,3 15
rect tin1 16,34,10,10 8
rect tin2 32,32,12,12 7
rect tin3 50,34,14,10 8
rect tin4 70,33,10,11 15
rect tin5 86,34,12,10 7
rect barrel 20,50,30,22 6 e0
ellipse barrel_top 35,50,15,4 8
rect bin_pot 64,52,44,20 8 e0
ellipse bin_top 86,52,22,5 0
dots potatoes 74,51 82,50 92,51 100,51 c6
poly counter 96,84 236,84 244,128 88,128 6 e0
rect counter_top 92,78,148,10 8 e0
line counter_edge 94,80 238,80 c14
rect counter_front 100,96,132,26 mix:6,0@0.4
dots coins 150,76 158,75 166,77 174,76 c14
poly tendero_body 118,38 160,38 168,82 110,82 1 e0
rect tendero_shirt 128,40,22,16 15
poly tendero_arm_l 116,46 128,58 122,66 110,52 1 e0
poly tendero_arm_r 162,46 150,58 156,66 168,52 1 e0
ellipse tendero_hand_l 124,64,5,4 12
ellipse tendero_hand_r 154,64,5,4 12
ellipse tendero_head 139,26,12,11 12 e0
rect tendero_hair 127,18,24,7 6
dots dust 236,44 246,52 254,40 262,58 270,48 278,38 286,56 246,64 268,66 288,46 256,64 292,60 c6
dots dust_bg 240,50 258,46 274,52 284,44 c6`,
    cycles: [
      {
        name: "el polvo en el rayo de sol",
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
  iglesia: {
    version: 1,
    shot: "forest; a big apple tree with the candidate's body below it, a tipped basket of apples and a fallen ladder; {cuerpo}, {cesta}, {escalera}, {manzanas}; moves: the magpie crossing the sky (a flap-and-glide loop)",
    draw: `rect sky 0,0,320,60 fade:14,10/160,0/160,60
ellipse sun 266,15,9,9 14
poly hills_far 0,54 56,46 118,53 176,47 244,53 320,49 320,60 0,60 mix:10,2@0.4
rect treeline 0,52,320,10 mix:10,2@0.55
rect ground 0,60,320,76 2
rect ground_near 0,106,320,30 mix:2,0@0.45
poly path 140,136 196,136 178,84 152,84 fade:6,2/168,136/164,84
ellipse far_tree_a 34,58,12,7 mix:10,2@0.5
ellipse far_tree_b 92,55,10,6 mix:10,2@0.5
ellipse far_tree_c 232,56,11,6 mix:10,2@0.5
ellipse far_tree_d 292,55,9,6 mix:10,2@0.5
poly trunk_side 20,96 30,96 28,68 22,68 6
ellipse canopy_side 25,58,18,12 2 e0
poly trunk_side2 282,98 292,98 290,70 284,70 6
ellipse canopy_side2 287,60,17,11 2 e0
dots apples_side 18,58 30,63 284,59 292,64 c4
rect grass_a 0,96,60,10 mix:2,10@0.25
rect grass_b 250,100,70,10 mix:2,10@0.25
line grass_tuft_a 30,104 32,98 34,104 c10
line grass_tuft_b 58,108 60,102 62,108 c10
line grass_tuft_c 262,110 264,104 266,110 c10
line grass_tuft_d 300,106 302,100 304,106 c10
poly trunk 148,98 174,98 168,54 156,54 6 e0
ellipse canopy 161,34,48,21 2 e0
ellipse canopy_shade 161,42,44,10 mix:2,0@0.4
ellipse canopy_lit 146,26,22,8 mix:2,10@0.55
dots apples_top 128,32 150,22 172,28 196,34 138,42 176,40 c4
dots apples_top2 142,30 166,24 188,38 154,38 120,38 c12
line branch_a 158,56 132,66 c6
line branch_b 168,56 196,64 c6
line ladder_l 122,116 156,62 c6
line ladder_r 136,118 168,64 c6
line rung_a 130,101 139,103 c6
line rung_b 137,88 146,90 c6
line rung_c 144,75 153,77 c6
line rung_d 151,63 159,65 c6
ellipse shadow_body 224,116,34,5 mix:,0@0.7
ellipse shadow_tree 161,104,52,6 mix:,0@0.7
poly body 206,102 234,104 242,112 210,112 0
poly legs 234,104 260,107 260,114 236,112 0
line arm 212,104 226,110 c0
ellipse head 201,103,4,4 12 e0
poly hat 196,100 206,100 203,96 198,96 0
poly shirt 208,102 215,103 211,108 15
ellipse basket 122,118,11,5 6 e0
ellipse basket_rim 122,114,9,2 6
dots spilled 132,124 142,120 152,126 138,129 162,122 c4
dots spilled2 148,131 128,127 170,127 c12
poly sack 252,112 263,112 265,121 250,121 5 e0
line sack_tie 253,112 262,112 c0
dots spark_place 258,110 258,110 c13
ellipse pool_shade 90,120,16,4 mix:,0@0.6
poly far_door 0,0 0,0 0,0 0
`,
    cycles: [],
    loops: [
      {
        name: "the magpie",
        path: [[-20, 28], [340, 44]],
        travel: 16000,
        pause: 6000,
        frames: [
          [
            ".....0...0....",
            ".....00000....",
            "......000.....",
            "..............",
            "..............",
            ".............."
          ],
          [
            "..............",
            ".....00000....",
            "......000.....",
            "..............",
            "..............",
            ".............."
          ],
          [
            "..............",
            "......000.....",
            ".....0...0....",
            "..............",
            "..............",
            ".............."
          ],
          [
            "..............",
            ".....00000....",
            "......000.....",
            "..............",
            "..............",
            ".............."
          ],
          [
            "..............",
            ".....00000....",
            "......000.....",
            "..............",
            "..............",
            ".............."
          ],
          [
            "..............",
            ".....00000....",
            "......000.....",
            "..............",
            "..............",
            ".............."
          ]
        ],
        style: "loop",
        ms: 340
      }
    ],
    overlays: []
  },
  entrada_manzanar: {
    version: 1,
    shot: "forest; a wooden gate into an apple orchard on election morning, apples on the ground; {cancela}; moves: the grass in the wind (the grass in wind recipe: two tufts bending)",
    draw: `rect sky 0,0,320,48 fade:14,10/160,0/160,48
ellipse sun_halo 160,30,20,18 mix:,14@0.35
poly hill_l 0,44 60,32 130,45 0,48 2
poly hill_r 190,45 260,30 320,44 320,48 2
dots far_birds 96,18 104,16 232,20 c0
rect ground 0,46,320,90 fade:10,2/160,46/160,136
poly path 138,136 152,84 168,84 190,136 mix:14,2@0.55
poly far_tree_a 96,52 104,40 112,52 2
poly far_tree_b 140,50 148,38 156,50 2
poly far_tree_c 178,50 186,38 194,50 2
poly far_tree_d 214,52 222,41 230,52 2
ellipse canopy_l 58,52,46,26 2 e0
ellipse canopy_l_hi 46,44,20,10 10
ellipse canopy_r 262,52,46,26 2 e0
ellipse canopy_r_hi 252,44,18,9 10
dots apples_l 30,52 46,60 64,50 82,58 54,66 40,44 c12
dots apples_r 232,54 250,62 268,50 288,58 258,68 276,46 c12
rect trunk_l 52,66,11,34 mix:14,0@0.55 e0
rect trunk_r 257,66,11,34 mix:14,0@0.55 e0
ellipse canopy_mid 160,44,26,13 mix:2,0@0.4
dots apples_mid 150,44 162,48 172,42 c12
poly grass_tuft 20,124 24,112 28,124 34,124 38,114 42,124 mix:,0@0
line tuft_a 70,128 74,116 78,128 c10
line tuft_a_twin 70,128 75,114 80,128 c2
line tuft_b 236,128 240,116 244,128 c10
line tuft_b_twin 236,128 241,114 246,128 c2
poly gate_shadow 112,124 208,124 216,132 104,132 mix:,0@0.7
rect cancela_post_l 116,64,13,60 mix:14,0@0.4 e0
rect cancela_post_r 191,64,13,60 mix:14,0@0.4 e0
rect cancela_postcap_l 114,60,17,5 14
rect cancela_postcap_r 189,60,17,5 14
rect cancela_bar1 122,76,76,7 mix:14,2@0.45 e0
rect cancela_bar2 122,92,76,7 mix:14,2@0.45 e0
rect cancela_bar3 122,108,76,7 mix:14,2@0.45 e0
poly cancela_brace 126,110 134,110 190,78 182,78 mix:14,0@0.5 e0
dots gate_nails 126,79 192,79 126,95 192,95 126,111 192,111 c0
line cancela_edge_l 117,66 117,122 c14
line cancela_edge_r 192,66 192,122 c14
dots fallen_apples 96,126 130,130 176,128 214,124 148,133 240,131 c12
dots bitter_smell 108,98 150,88 205,101 c5
ellipse puddle 158,131,16,3 mix:1,0@0.5
line lit_bar 124,77 194,77 c14
dots dew 60,120 210,118 90,132 c15`,
    cycles: [
      {
        name: "el viento en la hierba",
        areas: ["tuft_a_twin", "tuft_b_twin"],
        colors: [10, 10, 2],
        rest: 57,
        style: "rotate",
        sweep: [4, 27],
        ms: 150
      }
    ],
    loops: [],
    overlays: []
  },
  casa_alcalde: {
    version: 1,
    shot: "lamplight; the dead mayor's dim house, a widow by the open door and a lamp on the table; {vera} {carta amenaza} {informe medico}; moves: the lamp's flame (the candle recipe: a flicker), the lamp's light (the candlelight recipe: a flicker)",
    draw: `rect wall 0,0,320,93 fade:6,0/170,18/170,93
rect floor 0,93,320,43 fade:6,0/150,93/150,136
line baseboard 0,93 320,93 c0
rect doorway_dark 20,20,52,73 0
poly door_panel 68,22 98,31 98,90 68,82 mix:6,0@0.55 e0
line door_edge 68,22 68,82 c14
dots door_studs 74,38 74,56 74,74 c6
rect window 246,22,46,38 1 e0
line window_bar_h 246,41 292,41 c0
line window_bar_v 269,22 269,60 c0
line window_rim 246,22 292,22 c9
dots window_glints 252,28 285,52 261,33 c9
rect picture_frame 126,18,26,20 mix:6,0@0.4 e0
poly picture_shade 130,34 148,22 149,38 mix:6,0@0.65
rect shelf 216,58,58,6 6 e0
dots shelf_apples 224,56 236,54 247,57 258,55 c4
dots shelf_apples_hi 225,55 248,56 c12
dots glow_outer 150,54 194,54 172,26 172,78 138,62 206,62 c6
dots glow_mid 157,49 187,49 172,35 172,67 c14
dots glow_core 164,45 180,45 172,41 172,53 c14
ellipse floor_pool 171,113,58,12 mix:,14@0.22
rect table_top 112,86,118,10 6 e0
line table_front 112,96 230,96 c0
rect table_leg_l 122,96,8,32 6 e0
rect table_leg_r 204,96,8,32 4 e0
ellipse lamp_base 171,84,10,3 6 e0
rect lamp_stem 169,66,5,17 14
poly lamp_shade 155,66 188,66 179,47 163,47 14 e0
poly lamp_shade_dark 179,47 188,66 179,66 172,49 mix:6,14@0.55
ellipse flame 171,41,4,6 12
rect flame_core 170,39,2,4 14
poly flame_tip_l 168,35 172,29 172,38 12
poly flame_tip_r 176,35 172,29 172,38 6
rect bowl 213,79,22,7 5 e0
dots apples 218,78 225,75 232,78 238,76 c4
dots apples_hi 218,77 232,77 c12
poly chair_back 28,96 52,92 54,102 30,106 mix:6,0@0.35 e0
poly chair_seat 30,110 62,108 66,122 28,124 6 e0
line chair_leg_a 32,124 30,134 c0
line chair_leg_b 60,122 64,134 c0
poly vera_dress 86,68 111,68 119,128 76,128 mix:1,0@0.35 e0
poly vera_bodice 91,58 106,58 111,78 86,78 1 e0
ellipse vera_head 98,51,6,7 8 e0
ellipse vera_bun 92,49,3,4 0
line vera_rim 103,46 104,59 c7
poly vera_arm_l 89,66 79,99 85,102 96,71 1 e0
poly vera_arm_r 107,66 116,96 110,100 100,71 1 e0
dots vera_hand_l 82,100 c5
dots vera_hand_r 112,98 c5
line vera_hem 79,124 116,124 c0
rect rug 118,124,92,6 mix:5,0@0.55
dots rug_worn 132,127 158,126 190,127 c6
line shadow_table 120,130 214,130 c0
poly shadow_door 18,92 76,92 60,118 10,112 mix:,0@0.55`,
    cycles: [
      {
        name: "the lamp's flame",
        areas: ["flame_tip_l", "flame_tip_r"],
        colors: [12, 6],
        style: "flicker",
        ms: [500, 1600]
      },
      {
        name: "the lamp's light",
        areas: ["glow_outer", "glow_mid", "glow_core"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      }
    ],
    loops: [],
    overlays: [{ object: "carta_amenaza", at: [130, 70] }, { object: "informe_medico", at: [190, 70] }]
  },
  cementerio: {
    version: 1,
    shot: "noon; a sun-struck cemetery with cypress trees and a lime-white tomb under a white sun; {tumba}; moves: a sparkle on the tomb (a sparkle recipe: a sweep)",
    draw: `rect sky 0,0,320,80 fade:9,15/160,0/160,80
ellipse glow_out 160,14,48,22 mix:,15@0.18
ellipse glow_in 160,13,27,13 mix:,15@0.3
ellipse sun 160,12,11,11 15
poly hill_far 0,80 52,66 108,76 158,64 214,74 268,66 320,76 320,82 0,82 mix:10,15@0.5
rect wall 0,74,320,9 mix:15,7@0.45
rect wall_shade 0,81,320,3 mix:7,0@0.35
rect ground 0,82,320,54 fade:14,12/160,82/160,136
poly cyp_far_l 100,42 107,64 93,64 mix:2,15@0.5
poly cyp_far_r 216,46 223,66 209,66 mix:2,15@0.5
poly cyp_far_c 160,50 165,66 155,66 mix:2,15@0.6
poly tumba_f1 26,76 42,76 40,69 28,69 mix:7,15@0.5
poly tumba_f2 118,72 134,72 132,67 120,67 mix:7,15@0.5
poly tumba_f3 240,73 256,73 254,68 242,68 mix:7,15@0.5
rect wall_post_l 58,68,4,14 mix:7,15@0.4 e0
rect wall_post_r 262,68,4,14 mix:7,15@0.4 e0
poly cyp_l 52,14 62,52 68,80 36,80 42,52 mix:2,0@0.35 e0
line cyp_l_lit 45,62 43,36 c10
poly cyp_r 269,20 277,55 283,82 255,82 261,55 mix:2,0@0.4 e0
line cyp_r_lit 263,64 261,40 c10
poly tumba_shadow 114,118 204,118 216,127 102,127 mix:,0@0.7
poly cyp_l_shadow 36,84 70,84 84,90 22,90 mix:,0@0.55
poly cyp_r_shadow 255,86 283,86 296,92 242,92 mix:,0@0.55
rect tumba_cv 157,48,7,36 15 e0
rect tumba_ch 145,59,31,7 15 e0
rect tumba_shade_cross 161,48,3,36 mix:7,0@0.3
rect tumba_top 122,82,76,12 15 e0
rect tumba_topshade 185,82,13,12 7
rect tumba_base 128,94,64,27 15 e0
rect tumba_shade 176,94,16,27 7
line tumba_crack 148,100 153,108 150,115 c8
line tumba_crack2 166,99 163,105 c8
poly tumba_l_body 58,112 94,112 90,97 62,97 15 e0
rect tumba_l_shade 82,97,8,15 7
rect tumba_l_cv 74,83,4,15 15 e0
rect tumba_l_ch 68,88,16,4 15 e0
poly tumba_r_body 228,114 264,114 260,100 232,100 7 e0
rect tumba_r_top 230,99,30,5 15
dots tumba_lime 134,102 146,113 160,100 170,111 141,90 189,88 76,104 246,106 c15
dots ground_lime 120,130 168,126 210,132 96,124 c15
dots stones_a 88,127 150,132 232,124 268,131 c6
dots stones_b 44,120 292,121 128,121 c8
line tuft_a 28,118 31,111 34,118 c2
line tuft_b 100,122 103,116 106,122 c2
line tuft_c 212,124 215,118 218,124 c2
line tuft_d 288,114 291,108 294,114 c2
line tuft_e 60,128 63,123 66,128 c2
line tuft_f 252,128 255,123 258,128 c2
dots core 184,105 184,101 184,109 180,105 188,105 c7
dots middle 181,102 187,102 181,108 187,108 184,99 184,111 178,105 190,105 c7
dots tips 184,96 184,114 176,105 192,105 c7`,
    cycles: [
      {
        name: "el destello de la cal",
        areas: ["core", "middle", "tips"],
        colors: [15, 15, 11, 7],
        style: "rotate",
        sweep: true,
        rest: 46,
        ms: 110
      }
    ],
    loops: [],
    overlays: []
  },
  manzanar: {
    version: 1,
    shot: "forest; a sad morning in the orchard: Don Aurelio Bravo lying dead under an apple tree, the doctor beside him, police tape across the grass; {manzana mordida} {medico}; moves: nothing",
    draw: `rect sky 0,0,320,74 fade:10,14/0,0/0,74
poly hills 0,66 60,54 120,64 180,52 250,64 320,58 320,74 0,74 mix:2,0@0.4
rect ground 0,74,320,62 2
rect ground_near 0,112,320,24 mix:2,0@0.55
rect secadero 148,50,26,20 mix:6,0@0.5
poly secadero_roof 144,50 161,40 178,50 mix:6,0@0.6 e0
dots secadero_win 155,58 166,58 c14
rect granero 2,52,34,22 mix:6,0@0.45
poly granero_roof 0,52 19,38 38,52 mix:6,0@0.6 e0
rect granero_door 13,62,12,12 mix:6,0@0.7
rect caseta 288,54,32,20 mix:6,0@0.45
poly caseta_roof 284,54 304,42 322,54 mix:6,0@0.6 e0
dots caseta_win 300,62 308,62 c14
poly trunk_l 58,96 62,52 76,52 82,96 mix:6,0@0.4
line trunk_l_lit 63,56 60,92 c12
ellipse canopy_l 70,34,46,26 2
ellipse canopy_l_shade 70,42,44,16 mix:2,0@0.45
ellipse canopy_l_lit 54,24,22,10 mix:10,2@0.4
dots apples_l 40,34 58,22 76,32 92,26 66,44 48,44 84,40 c4
dots apples_l_hi 58,21 76,31 92,25 c12
poly trunk_r 214,98 218,56 230,56 236,98 mix:6,0@0.4
line trunk_r_lit 219,60 217,94 c12
ellipse canopy_r 224,36,40,23 2
ellipse canopy_r_shade 224,44,38,14 mix:2,0@0.45
ellipse canopy_r_lit 210,27,18,9 mix:10,2@0.4
dots apples_r 200,36 222,24 244,34 232,45 210,44 250,42 c4
dots apples_r_hi 222,23 244,33 c12
poly body_coat 138,112 150,104 186,102 206,110 208,118 140,120 mix:6,0@0.55 e0
ellipse body_head 214,112,6,5 mix:12,6@0.4
poly hat 146,99 160,97 164,101 148,103 6 e0
dots body_hand 172,113 176,112 c12
line tape 6,130 314,100 c15
line tape_dark 60,125 96,121 c0
line tape_dark2 150,117 186,113 c0
line tape_dark3 236,110 272,106 c0
ellipse medico_head 120,72,5,6 mix:12,6@0.3
poly medico_coat 111,80 129,80 132,112 108,112 7 e0
poly medico_coat_shade 122,80 129,80 132,112 122,112 mix:7,0@0.4
line medico_arm 112,84 103,102 c7
line medico_arm2 128,84 136,100 c7
line medico_leg 114,112 112,124 c8
line medico_leg2 126,112 128,124 c8
dots ground_apples 96,124 156,126 236,122 270,128 44,118 c4
dots ground_apples_hi 96,123 236,121 270,127 c12
line grass_a 30,110 33,102 c10
line grass_b 250,116 253,108 c10
line grass_c 186,124 189,116 c10
dots fallen_leaves 120,130 210,128 300,120 c10
rect vignette 0,0,320,136 mix:,0@0.18`,
    cycles: [],
    loops: [],
    overlays: [{ object: "manzana_mordida", at: [180, 116] }]
  },
  caseta_hortelano: {
    version: 1,
    shot: "lamplight; a gardener's shed, tools on the wall, {catre} with a dark blanket, {casildo} standing dark against the lit north doorway, {nota casildo} left on the cot; moves: the dust in the doorway's beam (the dust recipe: a pingpong scatter)",
    draw: `rect wall 0,0,320,96 fade:6,0/8,24/312,104
rect floor 0,96,320,40 mix:6,0@0.55
rect wdoor 0,26,30,70 14
rect wdoor_jamb 30,26,6,70 mix:14,6@0.5
poly shaft 30,36 168,112 30,88 mix:,14@0.16
rect ndoor 132,22,46,66 fade:9,1/155,22/155,88
line ndoor_l 130,20 130,90 c0
line ndoor_top 130,20 180,20 c0
line ndoor_r 180,20 180,90 c0
line ndoor_step 128,90 182,90 c0
poly right_dark 320,0 320,136 258,136 296,0 mix:,0@0.45
line shovel_h 52,34 58,74 c8
poly shovel_b 48,74 66,74 61,90 53,90 8 e0
line rake_h 84,32 92,78 c8
line rake_head 80,36 100,42 c8
line rake_t1 84,38 82,46 c8
line rake_t2 89,39 87,47 c8
line rake_t3 94,40 92,48 c8
line hoe_h 112,36 118,76 c8
line hoe_b 118,40 125,33 130,38 c8
dots nails 56,30 88,29 116,33 c0
rect bucket 38,108,15,12 8 e0
line bucket_h 38,108 45,100 53,108 c8
rect catre_leg1 226,104,5,14 6 e0
rect catre_leg2 297,104,5,14 6 e0
rect catre_frame 220,88,88,8 6 e0
rect catre_mattress 224,76,80,12 7 e0
rect catre_blanket 264,68,40,9 mix:4,0@0.4 e0
rect catre_pillow 226,68,17,9 15 e0
poly casildo_leg_l 145,106 155,106 154,126 147,126 mix:1,0@0.35
poly casildo_leg_r 159,106 169,106 168,126 161,126 mix:1,0@0.35
poly casildo_arm_l 138,68 146,68 142,102 136,99 mix:6,0@0.35
poly casildo_arm_r 172,68 180,68 182,99 176,102 mix:6,0@0.35
poly casildo_body 138,66 178,66 173,110 143,110 6 e0
line casildo_belt 141,88 175,88 c0
ellipse casildo_head 158,52,7,8 mix:12,6@0.5 e0
poly casildo_hat 142,45 174,45 166,34 150,34 0
line casildo_hat_brim 140,45 176,45 c0
dots dust_specks 60,50 76,57 92,62 108,69 126,76 146,86 88,73 120,63 68,66 c6
dots floor_grain 60,116 120,124 210,118 260,128 300,112 c0`,
    cycles: [
      {
        name: "the dust in the doorway's beam",
        areas: ["dust_specks"],
        colors: [6, 6, 6, 14, 15],
        style: "pingpong",
        scatter: true,
        ms: 380
      }
    ],
    loops: [],
    overlays: [{ object: "nota_casildo", at: [274, 66] }]
  },
  granero: {
    version: 1,
    shot: "noon; the barn interior with grain sacks and loose straw, an open east door onto the sunlit apple orchard; {sacos}; moves: the dust in the sunbeam (the dust in a sunbeam recipe: a pingpong)",
    draw: `rect wall 0,0,320,88 fade:6,0/255,20/30,10
rect floor 0,88,320,48 fade:6,0/270,110/40,130
poly roof 0,0 320,0 320,12 0,24 0 mix:6,0@0.7
line plank1 0,42 228,36 c0
line plank2 0,66 228,60 c0
rect outsky 236,18,84,58 fade:11,15/236,18/236,76
rect outfield 236,76,84,56 10
poly outrow 236,102 320,92 320,108 236,120 mix:2,10@0.5
rect trunk1 262,58,5,20 6
ellipse canopy1 264,48,18,12 2
dots apples1 254,46 264,52 274,44 268,42 c4
rect trunk2 298,64,5,18 6
ellipse canopy2 300,54,15,11 2
dots apples2 292,52 302,58 308,50 c4
poly pool 238,92 320,80 320,136 196,136 mix:,14@0.35
poly shaft 240,30 202,34 98,130 164,130 mix:,14@0.22
poly beam_v 56,0 72,0 66,88 48,88 0
poly beam_top 0,18 320,4 320,11 0,25 0
rect post_l 230,14,9,118 6 e0
rect topbeam 226,10,94,9 6 e0
line post_lit 232,18 232,130 c14
dots wall_nails 120,40 180,38 90,18 205,44 c0
poly sacos_a 30,88 34,52 54,40 76,44 82,88 6 e0
ellipse sacos_a_top 55,44,15,6 mix:6,14@0.45
poly sacos_d 40,52 44,28 62,24 72,30 74,52 6 e0
line sacos_d_tie 48,32 66,30 c0
poly sacos_b 14,106 18,74 40,64 64,70 68,106 6 e0
line sacos_b_lit 21,78 39,68 c14
poly sacos_c 66,110 70,78 92,68 116,74 120,110 6 e0
line sacos_c_lit 74,82 92,73 c14
poly sacos_e 122,112 126,84 146,78 162,86 164,112 mix:6,0@0.4 e0
line sacos_e_lit 130,88 146,82 c14
dots sacos_dots 38,60 52,56 96,86 132,92 28,86 108,78 c0
line straw1 20,122 44,116 c14
line straw2 130,124 158,119 c14
line straw3 84,128 108,124 c14
line straw4 176,120 196,126 c14
line straw5 8,112 26,109 c14
dots strawdots 60,120 150,130 36,126 118,120 200,112 90,132 c14
line cobweb_a 0,4 34,22 c7
line cobweb_b 0,22 30,10 c7
dots cobweb_knots 12,12 22,16 c7
dots dust 152,62 182,74 212,52 226,88 172,96 132,110 200,118 c6
rect mousehole 96,96,18,14 0
ellipse mousehole_arch 105,96,9,7 0
line mousehole_lit 96,96 114,96 c6`,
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
  secadero: {
    version: 1,
    shot: "goldenhour; an open apple-drying shed in low morning sun, racks of apple slices drying on wicker frames, strings of apples from the beam, a crate in the corner; {cañizos}; moves: nothing",
    draw: `rect sky 0,0,320,74 fade:14,12/215,4/65,74
ellipse glow_outer 246,26,32,25 mix:,14@0.15
ellipse glow_inner 246,26,21,16 mix:,14@0.35
ellipse sun 246,26,12,12 14
poly hills 0,66 58,53 118,63 178,54 244,66 320,57 320,78 0,78 mix:5,0@0.5
rect ground 0,74,320,62 6
poly cast_shadow 36,114 284,114 320,136 0,136 mix:,0@0.7
rect back_wall 40,34,240,58 fade:6,0/64,40/272,92
poly roof 22,36 160,12 298,36 298,25 160,2 22,25 6 e0
line roof_lit 28,26 160,4 292,26 c14
rect post_left 46,36,9,58 mix:6,0@0.6 e0
rect post_right 265,36,9,58 mix:6,0@0.6 e0
rect beam 40,36,240,6 6
line str_a 108,42 108,54 c0
line str_b 160,42 160,50 c0
line str_c 214,42 214,56 c0
ellipse apple_a 108,59,4,5 4 e0
ellipse apple_b 160,54,4,5 4 e0
ellipse apple_c 214,61,4,5 4 e0
dots apple_shine 106,57 158,52 212,59 c12
poly rack_left 58,84 150,84 158,99 50,99 mix:12,6@0.35 e0
line leg_l1 64,99 58,121 c0
line leg_l2 146,99 152,121 c0
line leg_l3 70,84 62,99 c6
line leg_l4 138,84 148,99 c6
ellipse slice_a 74,89,4,2 14
ellipse slice_b 92,91,4,2 12
ellipse slice_c 110,89,4,2 14
ellipse slice_d 128,91,4,2 12
ellipse slice_e 88,96,4,2 12
ellipse slice_f 122,96,4,2 14
poly rack_right 170,88 258,88 264,102 162,102 mix:12,6@0.4 e0
line leg_r1 178,102 172,124 c0
line leg_r2 252,102 258,124 c0
ellipse slice_g 188,93,4,2 14
ellipse slice_h 210,95,4,2 12
ellipse slice_i 232,93,4,2 14
ellipse slice_j 200,99,4,2 12
ellipse slice_k 226,99,4,2 14
rect crate 222,104,46,20 6 e0
line crate_plank 222,111 268,111 c0
line crate_plank2 222,118 268,118 c0
line crate_edge 245,104 245,124 c0
poly sack 22,116 34,100 52,102 56,120 40,124 22,124 mix:12,6@0.5 e0
line sack_tie 33,103 51,105 c0
dots fallen_apples 118,128 190,122 84,126 c4
dots peel_bits 140,130 205,126 70,130 c14
rect floor_dark 0,126,320,10 mix:,0@0.4`,
    cycles: [],
    loops: [],
    overlays: [{ object: "matarratas", at: [237, 88] }]
  },
  pozo: {
    version: 1,
    shot: "forest; the well of the apple orchard with its worn rope and bucket; {pozo}; {cubo}; moves: the well water's glints (the shimmer recipe: a pingpong)",
    draw: `rect sky 0,0,320,42 fade:14,10/0,0/0,42
ellipse sun 258,16,8,8 14
poly far_trees 0,44 34,32 66,43 104,30 142,43 178,33 214,42 252,31 286,42 320,37 320,54 0,54 2
rect ground 0,54,320,82 fade:10,2/0,54/0,136
poly path 138,136 182,136 173,98 149,98 6
poly shadow_l 14,104 96,104 112,136 0,136 mix:2,0@0.6
poly shadow_r 224,104 306,104 320,136 208,136 mix:2,0@0.6
rect trunk_l 36,58,10,46 6
poly canopy_l 8,60 22,26 44,16 70,28 80,56 58,66 24,66 2 e0
ellipse canopy_l2 42,32,26,14 mix:10,2@0.35
dots apples_tree_l 24,44 38,30 56,40 66,52 30,56 48,22 c12
rect trunk_r 268,62,9,42 6
poly canopy_r 236,62 250,32 276,22 302,34 310,60 286,68 250,68 2 e0
ellipse canopy_r2 274,36,22,12 mix:10,2@0.35
dots apples_tree_r 252,46 268,32 288,44 296,56 258,58 c14
rect post_l 128,44,6,52 6 e0
rect post_r 190,44,6,52 6 e0
rect crossbar 122,40,80,7 6 e0
ellipse well_shadow 160,108,40,8 mix:2,0@0.7
ellipse well_outer 160,92,34,12 6 e0
ellipse well_inner 160,90,26,8 0
ellipse well_water 160,90,22,6 1
line rope 160,47 160,88 c6
rect bucket_side 204,102,16,14 6 e0
poly bucket_rim 202,100 222,100 220,106 204,106 8
line bucket_handle 204,100 213,92 222,100 c0
line stone_a 132,92 146,96 c8
line stone_b 168,99 184,96 c8
line stone_c 148,85 158,82 c8
dots grass_l 20,120 34,112 66,124 96,116 118,126 c10
dots grass_r 236,118 258,126 288,114 306,124 c2
dots fallen_apples 108,120 128,110 214,116 236,128 90,96 188,122 c4
line glint_a 152,89 157,89 c15
line glint_b 163,91 168,91 c15
line glint_c 156,93 159,93 c11
poly dark_corner 0,136 0,96 26,116 40,136 mix:2,0@0.6
poly dark_corner_r 320,136 320,100 296,118 282,136 mix:2,0@0.6`,
    cycles: [
      {
        name: "the well water's glints",
        areas: ["glint_a", "glint_b", "glint_c"],
        colors: [15, 11, 9],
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
  acusar_roque: {
    version: 1,
    shot: "institution; a queue of villagers casts votes at the old school's ballot boxes under a bright window while Roque Salcedo sits broken in the corner; moves: the dust's glints in the shaft (the dust-in-a-sunbeam recipe: a pingpong)",
    draw: `rect wall 0,0,320,98 fade:7,0/34,18/310,124
rect floor 0,98,320,38 mix:8,0@0.55
poly shaft 16,24 92,24 220,128 120,128 mix:,15@0.2
rect window 10,12,64,54 8 e0
rect pane 16,18,52,42 15
line bar_v 42,18 42,60 c8
line bar_h 16,39 68,39 c8
rect board 112,14,112,36 2 e0
dots chalk_smudge 124,24 146,38 172,22 200,34 214,26 c7
line tray 112,50 224,50 c0
poly judge_body 223,53 249,53 251,70 221,70 8
rect table 146,70,126,10 8 e0
rect leg_l 152,80,6,30 mix:8,0@0.6
rect leg_r 260,80,6,30 mix:8,0@0.6
rect box_back 198,44,30,26 7 e0
line slot_back 206,52 220,52 c0
poly paper_back 208,38 216,39 214,46 206,45 15
rect box_front 158,48,36,28 mix:7,0@0.25 e0
line slot_front 166,56 184,56 c0
poly paper_front 171,40 181,42 179,50 169,48 15
line box_lit 158,48 194,48 c15
rect judge_paper 230,58,12,8 15
line judge_arm 226,54 232,60 c8
ellipse v1_head 96,56,5,5.5 mix:8,0@0.35
poly v1_torso 88,63 104,63 106,88 86,88 mix:8,0@0.35
poly v1_leg_a 88,88 95,88 94,109 87,109 mix:8,0@0.35
poly v1_leg_b 97,88 104,88 105,109 98,109 mix:8,0@0.35
line v1_arm 103,65 112,77 c0
ellipse v2_head 62,64,4.5,5 mix:8,0@0.35
poly v2_torso 55,70 69,70 71,92 53,92 mix:8,0@0.35
poly v2_leg_a 55,92 61,92 60,110 54,110 mix:8,0@0.35
poly v2_leg_b 63,92 69,92 70,110 64,110 mix:8,0@0.35
line v2_arm 68,72 76,82 c0
ellipse v3_head 28,70,4,4.5 mix:8,0@0.35
poly v3_torso 22,75 34,75 36,94 20,94 mix:8,0@0.35
poly v3_leg_a 22,94 27,94 26,111 21,111 mix:8,0@0.35
poly v3_leg_b 29,94 34,94 35,111 30,111 mix:8,0@0.35
rect bench 236,116,78,6 8
poly roque_mass 240,116 242,98 258,88 278,94 284,116 0
ellipse roque_head 266,101,5.5,6 0
line roque_edge 246,96 259,88 c8
dots dust 88,58 118,70 148,82 178,94 204,106 c8`
  },
  acusar_casildo: {
    version: 1,
    shot: "goldenhour; the old school as polling station at dusk, ballot urns on the table, the judge of peace in shadow and Roque backlit in the doorway, smiling; moves: the dust in the sunbeam (the dust in a sunbeam recipe: a pingpong)",
    draw: `rect wall 0,0,320,96 fade:6,0/296,18/24,18
rect floor 0,96,320,40 fade:6,0/290,120/30,120
rect door_sky 216,32,54,44 fade:12,14/243,32/243,76
ellipse sun 243,64,9,8 14
poly roofs 216,60 225,52 234,60 243,55 252,61 261,55 270,61 270,70 216,70 0
rect door_ground 216,70,54,38 5
rect door_frame 210,26,66,88 6
rect door_open 216,32,54,78 fade:12,14/243,34/243,104
poly roofs2 216,60 225,52 234,60 243,55 252,61 261,55 270,61 270,70 216,70 0
ellipse sun2 243,62,8,7 14
rect door_ground2 216,70,54,38 5
poly shaft 220,36 266,36 308,130 244,130 mix:,14@0.2
rect glow_floor 226,108,74,22 mix:,14@0.3
poly shadow_table 84,118 214,118 238,134 60,134 mix:,0@0.7
poly bunting_a 0,14 60,22 30,26 0,18 4
poly bunting_b 34,19 88,26 60,31 26,23 14
poly bunting_c 66,23 128,31 96,35 56,27 4
poly bunting_d 104,28 160,35 132,39 92,31 12
line bunting_rope 0,12 168,33 c0
ellipse head_roque 243,66,4,4 0
poly body_roque 237,71 249,71 251,90 245,90 245,102 240,102 240,90 234,90 0
line brim_roque 237,62 249,62 c0
ellipse head_left1 34,58,6,7 mix:6,0@0.75
poly body_left1 20,66 48,66 52,112 16,112 mix:6,0@0.75
poly hat_left1 22,54 46,54 40,49 28,49 mix:6,0@0.75
ellipse head_left2 74,68,5,6 mix:6,0@0.6
poly body_left2 62,75 86,75 90,114 58,114 mix:6,0@0.6
ellipse head_judge 190,44,6,7 mix:6,0@0.8
line hat_brim 181,40 199,40 c0
poly hat_judge 183,40 197,40 193,34 187,34 mix:6,0@0.8
poly body_judge 176,52 204,52 208,92 172,92 mix:6,0@0.8
rect tabletop 82,88,134,8 6
line table_lit 82,88 216,88 c12
rect leg_l 92,96,8,26 mix:6,0@0.5
rect leg_r 198,96,8,26 mix:6,0@0.5
rect urn_one 106,64,24,24 mix:6,0@0.25 e0
line slot_one 112,72 124,72 c0
line urn_one_lit 129,66 129,86 c14
rect urn_two 148,64,24,24 mix:6,0@0.4 e0
line slot_two 154,72 166,72 c0
line urn_two_lit 171,66 171,86 c14
poly shadow_urn1 104,88 132,88 128,92 108,92 mix:,0@0.6
poly shadow_urn2 146,88 174,88 170,92 150,92 mix:,0@0.6
dots speckle 232,60 248,54 244,78 258,84 236,92 268,98 282,106 252,108 226,84 262,66 c6
line glint_door 217,34 217,108 c14`,
    cycles: [
      {
        name: "el polvo en el rayo de sol",
        areas: ["speckle"],
        colors: [6, 6, 6, 14, 15],
        style: "pingpong",
        scatter: true,
        ms: 380
      }
    ],
    loops: []
  },
  beber_sidra: {
    version: 1,
    shot: "cellar; a man slumped dead against a cider barrel under a hanging lamp in a dark bodega, an apple and a spilled cup at his feet; moves: the lamp (the candlelight recipe: a flicker)",
    draw: `rect wall 0,0,320,136 fade:6,0/150,34/30,136
rect floor 0,100,320,36 fade:6,0/150,100/150,136
line shelf_a 12,52 96,52 c0
line shelf_b 12,78 88,78 c0
rect jar_a 20,32,12,20 1 e0
rect jar_b 40,36,9,16 8 e0
rect jar_c 58,30,13,22 8 e0
rect jar_d 76,38,8,14 1 e0
ellipse jar_top_a 26,32,6,2 9
ellipse jar_top_c 64,30,6,2 7
rect jar_e 24,62,11,16 8 e0
rect jar_f 46,58,13,20 1 e0
rect jar_g 66,64,9,14 8 e0
ellipse barrel_shadow 96,116,66,8 mix:,0@0.7
ellipse figure_shadow 205,122,52,7 mix:,0@0.7
ellipse barrel_body 88,76,46,42 6 e0
ellipse barrel_top 88,36,40,10 6 e0
ellipse barrel_top_in 88,36,33,7 0
line barrel_rim 48,36 128,36 c0
line hoop_a 44,64 132,64 c0
line hoop_b 43,88 133,88 c0
line stav_a 66,42 64,112 c0
line stav_b 88,44 88,116 c0
line stav_c 110,42 112,112 c0
line barrel_lit 128,44 130,108 c14
ellipse barrel_bung 96,64,3,2 0
poly wine_drop 96,66 94,72 98,72 0
poly leg_a 176,116 232,112 234,120 178,124 1 e0
poly leg_b 172,124 226,126 224,132 174,131 1 e0
poly torso 168,72 196,70 204,114 166,116 6 e0
poly torso_lit 192,72 196,71 203,112 198,113 14
poly arm_dang 190,80 206,104 200,109 186,86 6 e0
poly hair 169,52 187,50 187,55 170,56 0
line neck 176,67 182,68 c0
dots apple_body 236,120 244,120 240,116 c0
ellipse apple 240,120,6,5 4 e0
line apple_stem 240,115 242,111 c0
dots apple_glint 237,118 c0
line cup_a 150,124 164,126 c7
line cup_b 150,124 152,128 c7
ellipse spill 158,131,8,2 mix:,4@0.6
ellipse glow_outer 160,34,96,44 mix:,14@0.10
ellipse glow_mid 160,32,62,28 mix:,14@0.14
ellipse glow_in 160,30,34,15 mix:,14@0.22
line cord 160,0 160,12 c0
poly shade 146,12 174,12 166,24 154,24 8 e0
line shade_lit 154,23 166,23 c14
ellipse flame 160,27,4,5 12
rect flame_core 159,25,2,4 14
poly tip_l 157,23 160,23 158,19 12
poly tip_r 161,23 164,23 163,19 14
dots dust 120,60 150,84 190,58 205,88 c14
ellipse floor_lit 160,118,74,10 mix:,14@0.18
dots moth_a 138,40 c0
dots moth_b 184,36 c0`,
    cycles: [
      {
        name: "la lámpara",
        areas: ["glow_outer", "glow_mid", "glow_in", "floor_lit", "shade_lit", "barrel_lit", "torso_lit"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      },
      { name: "la llama", areas: ["tip_r"], colors: [14, 6], style: "flicker", ms: [500, 1600] }
    ],
    loops: []
  }
};

export const cover = {
  shot: "the dwarf; goldenhour palette; a tiny dead candidate lying at the foot of a huge black apple tree heavy with red fruit, low sun striking the orchard; who poisoned the harvest?; moves: the bitten apple (the sparkle recipe), the flies over the body (a lazy scatter), birds crossing the sky (the birds far off loop)",
  draw: `rect sky 0,120,480,180 fade:12,14/240,120/240,300
poly corner_l 0,120 95,120 0,235 5
poly corner_r 480,120 385,120 480,235 5
ellipse sun 240,290,64,42 14
poly hills 0,282 110,256 205,282 320,258 430,280 480,276 480,318 0,318 mix:5,0@0.6
rect ground 0,298,480,172 6
rect ground_near 0,398,480,72 mix:6,0@0.45
ellipse shadow 235,346,155,22 mix:,0@0.6
ellipse canopy_main 240,182,132,60 mix:6,0@0.55
ellipse canopy_l 152,216,72,44 mix:6,0@0.55
ellipse canopy_r 330,216,72,44 mix:6,0@0.55
ellipse canopy_top 240,150,78,30 mix:6,0@0.4
line rim_l 132,196 200,138 c14
line rim_r 288,142 352,196 c14
line bark1 232,222 236,332 c0
line bark2 252,220 250,334 c0
poly branch 258,226 316,186 322,196 266,238 6
poly root_l 194,336 234,336 222,352 182,350 6
poly root_r 274,336 240,336 254,352 298,350 6
ellipse ap1 172,188,6,6 4
ellipse ap2 238,158,6,6 4
ellipse ap3 312,192,6,6 4
ellipse ap4 206,226,5,5 4
ellipse ap5 288,228,5,5 4
ellipse ap6 146,228,5,5 4
ellipse ap7 342,230,5,5 4
ellipse ap8 262,186,5,5 4
line stem_hang 314,190 314,204 c0
ellipse ap_hang 314,210,6,6 4
poly body 268,330 322,325 333,339 276,347 0
ellipse head 335,333,8,7 0
poly hat 326,326 344,324 348,330 324,332 0
poly urn 372,336 404,336 408,360 368,360 6 e0
rect urn_lid 366,330,44,7 6 e0
rect urn_slot 381,332,14,2 0
dots papers 356,362 420,364 342,368 c15
ellipse apple_fg 128,428,36,31 4 e0
ellipse bite 149,414,13,12 6
line stem_fg 126,398 132,388 c0
ellipse leaf_fg 141,391,7,3 10
poly grass_l 60,452 66,436 72,452 78,438 84,452 0
poly grass_r 400,452 406,438 412,452 418,440 424,452 0
dots flies_body 300,318 312,312 322,320 c0
dots sparkle_core 128,428 124,428 132,428 128,424 128,432 128,428 c15
dots sparkle_mid 121,421 135,421 121,435 135,435 120,428 136,428 128,420 128,436 c15
dots sparkle_tips 114,428 142,428 128,414 128,442 c15`,
  cycles: [
    {
      name: "el brillo de la manzana",
      areas: ["sparkle_core", "sparkle_mid", "sparkle_tips"],
      colors: [15, 15, 14, 4],
      rest: 46,
      style: "rotate",
      sweep: true,
      ms: 110
    },
    {
      name: "las moscas",
      areas: ["flies_body"],
      colors: [0, 8],
      style: "pingpong",
      scatter: true,
      ms: 520
    }
  ],
  loops: [
    {
      name: "pajaros lejanos",
      at: [0, 0],
      path: [[-30, 168], [510, 138]],
      travel: 16000,
      pause: 6000,
      frames: [
        ["0...0.....", ".000.0...0", ".....000.0"],
        [".....", "00000", "....."],
        [".....", ".000.", "0...0"],
        [".....", "00000", "....."],
        ["0...0.....", ".000.0...0", ".....000.0"],
        [".....", "00000", "....."]
      ],
      style: "loop",
      ms: 340
    }
  ],
  titleAt: "top"
};

export const boxart = {
  shot: "the dwarf; goldenhour palette; one huge bitten harvest apple glowing over a small fallen man and two bright ballot urns; whose hand was on the knife before the sun went down?",
  draw: `rect sky 0,0,480,205 fade:5,14/240,0/240,205
ellipse sun 240,178,96,58 14
ellipse sun_soft 240,176,122,72 mix:,14@0.35
rect ground 0,205,480,100 fade:6,0/240,205/240,305
rect far_hill 0,168,480,44 mix:5,6@0.55
rect church_body 52,140,38,34 mix:0,6@0.65
rect church_tower 63,112,16,36 mix:0,6@0.65
poly church_spire 63,112 71,88 79,112 mix:0,6@0.65
rect house_a 120,152,44,24 mix:0,6@0.6
poly roof_a 116,152 142,132 168,152 mix:0,6@0.6
rect house_b 330,150,52,26 mix:0,6@0.6
poly roof_b 326,150 356,128 386,150 mix:0,6@0.6
rect house_c 414,158,42,20 mix:0,6@0.65
poly roof_c 410,158 435,140 462,158 mix:0,6@0.65
line orchard_row_l 20,196 214,196 c0
line orchard_row_r 266,196 460,196 c0
rect trunk_far_1 96,166,5,32 mix:0,6@0.7
rect trunk_far_2 178,172,5,26 mix:0,6@0.7
rect trunk_far_3 306,170,5,28 mix:0,6@0.7
rect trunk_far_4 392,166,5,32 mix:0,6@0.7
ellipse crown_far_1 98,160,18,12 mix:0,6@0.75
ellipse crown_far_2 180,166,15,10 mix:0,6@0.75
ellipse crown_far_3 308,164,16,11 mix:0,6@0.75
ellipse crown_far_4 394,160,18,12 mix:0,6@0.75
poly branch_main 0,58 96,66 172,84 246,70 480,38 480,0 0,0 0 e0
poly branch_fork 150,76 210,40 236,34 190,82 0
rect grass_l 0,238,132,8 mix:0,6@0.45
rect grass_r 286,240,194,8 mix:0,6@0.45
ellipse apple 240,120,72,66 4 e0
ellipse apple_shade 266,124,44,56 mix:0,4@0.55
ellipse apple_lit 208,102,30,38 mix:,12@0.55
ellipse bite 292,102,21,18 0
rect stem 237,34,8,30 0
poly leaf 245,44 292,32 266,58 mix:12,6@0.35 e0
line apple_rim_l 176,96 168,128 176,156 c12
dots apple_glint 204,74 214,66 226,61 c14
rect urn_l 62,260,34,26 14 e0
rect urn_r 386,260,34,26 14 e0
line urn_slot_l 72,268 86,268 c0
line urn_slot_r 396,268 410,268 c0
rect urn_foot_l 58,286,42,6 mix:0,14@0.55
rect urn_foot_r 382,286,42,6 mix:0,14@0.55
ellipse fallen_head 150,224,10,11 0
poly fallen_torso 136,236 166,236 172,272 132,272 0
poly fallen_leg_l 132,270 154,270 146,292 120,292 0
poly fallen_leg_r 154,270 172,270 190,288 168,296 0
poly fallen_arm_l 138,240 116,262 124,268 146,246 0
poly fallen_arm_r 164,240 190,252 186,260 160,248 0
line fallen_rim 141,235 133,270 121,290 c12
ellipse standing_head 332,214,8,9 0
poly standing_body 320,224 344,224 350,262 314,262 0
poly standing_leg_l 318,260 331,260 328,286 312,286 0
poly standing_leg_r 333,260 346,260 354,285 338,286 0
poly standing_hat 318,211 346,211 340,202 324,202 0
line standing_rim 345,225 350,258 c12
ellipse fallen_apple_1 210,286,7,5 4
ellipse fallen_apple_2 246,292,6,5 12
ellipse fallen_apple_3 287,282,7,5 4
ellipse fallen_apple_4 112,278,5,4 12
dots leaf_scatter 96,296 176,262 230,266 268,296 356,278 420,298 c12
dots dark_seeds 236,120 248,132 258,112 c0
poly crow_1 92,96 100,88 108,96 100,92 0
poly crow_2 356,82 364,74 372,82 364,78 0
rect corner_l 0,0,54,305 mix:5,0@0.55
rect corner_r 426,0,54,305 mix:5,0@0.55`,
  titleAt: "bottom"
};

// The colour the cover and the box art stand on, as the world states it (BRIEF.md §7); a world that states none has none: the game measures it from the rooms.
export const bg = 6;
