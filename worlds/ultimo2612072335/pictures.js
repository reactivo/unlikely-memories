// Pictures for "El último baño" (shared by the world's languages): one per room (9) and one per ending (3), as the world's AI drew them in the short notation
// (BRIEF.md §7); the poster of its page (cover) and its box art. Written by tools/world.mjs add from the hand-in.

export default {
  vestibulo: {
    version: 1,
    shot: "lamplight; a shuttered old public bathroom lobby, white tiles, back lockers, a wooden counter and the pasillo door; {locker}s, {counter}, {door}; moves: the hanging lamp (the candle recipe: a flicker), the puddle's glints (the shimmer recipe: a pingpong)",
    draw: `rect wall 0,0,320,86 fade:6,0/160,20/160,86
rect floor 0,86,320,50 mix:6,0@0.65
rect tileband 8,14,304,42 mix:7,8@0.45
line tile_top 8,14 312,14 c0
line tile_mid 8,35 312,35 c8
line tile_bot 8,56 312,56 c0
line grout_a 32,15 32,55 c8
line grout_b 60,15 60,55 c8
line grout_c 88,15 88,55 c8
line grout_d 116,15 116,55 c8
line grout_e 144,15 144,55 c8
line grout_f 172,15 172,55 c8
line grout_g 200,15 200,55 c8
line grout_h 228,15 228,55 c8
line grout_i 256,15 256,55 c8
line grout_j 284,15 284,55 c8
rect lock1 14,24,30,44 8 e0
rect lock2 46,24,30,44 8 e0
rect lock3 78,24,30,44 mix:8,0@0.4 e0
line lock1_vent 20,32 38,32 c0
line lock1_vent2 20,38 38,38 c0
line lock2_vent 52,32 70,32 c0
line lock2_vent2 52,38 70,38 c0
line lock3_vent 84,32 102,32 c0
line lock3_vent2 84,38 102,38 c0
dots lock_handles 40,46 72,46 104,46 c14
line lock_base 10,68 112,68 c0
rect mirror 124,20,62,26 mix:9,1@0.55 e0
line mirror_shine 132,40 158,22 c15
rect shelf 118,48,74,5 6 e0
poly counter_top 94,72 222,72 214,60 102,60 mix:6,14@0.45 e0
rect counter 98,72,120,44 6 e0
line counter_edge 98,72 218,72 c14
line plank_a 122,74 122,114 c0
line plank_b 148,74 148,114 c0
line plank_c 174,74 174,114 c0
line plank_d 198,74 198,114 c0
line floor_a 0,104 320,104 c0
poly counter_shadow 98,116 218,116 226,124 90,124 mix:,0@0.7
rect door 238,16,60,74 6 e0
rect door_panel1 246,24,18,24 mix:6,0@0.4 e0
rect door_panel2 272,24,18,24 mix:6,0@0.4 e0
rect door_panel3 246,54,44,26 mix:6,0@0.4 e0
dots door_knob 292,60 c14
line lamp_cord 160,0 160,17 c0
poly lamp_shade 146,27 174,27 167,17 153,17 14 e0
ellipse glow 160,33,24,11 mix:,14@0.25
ellipse bulb 160,32,5,4 14
ellipse pool 150,112,88,13 mix:,14@0.2
line cobweb_a 0,0 26,0 c7
line cobweb_b 0,0 0,18 c7
line cobweb_c 0,0 22,14 c7
ellipse puddle 190,124,36,5 1
ellipse puddle_deep 190,124,20,3 mix:1,0@0.5
line glint_a 182,123 188,123 c15
line glint_b 200,125 206,125 c14
line glint_c 212,123 215,123 c15`,
    cycles: [
      {
        name: "the lamp",
        areas: ["bulb", "lamp_shade", "counter_edge"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      },
      {
        name: "the puddle's glints",
        areas: ["glint_a", "glint_b", "glint_c"],
        colors: [15, 14, 6],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: [],
    overlays: [{ object: "cartel", at: [140, 48] }, { object: "barra", at: [284, 74] }]
  },
  pasillo: {
    version: 1,
    shot: "lamplight; a long tiled corridor of the old public baths with fogged mirrors, benches and a lamp, Lía waiting by the far mirror; {lia}, {mirror}, {bench}, {lamp}; moves: the lamp (the flicker recipe: a flicker)",
    draw: `rect backwall 96,18,128,66 fade:6,0/160,84/96,18
rect wall_west 0,10,96,94 fade:6,0/96,10/0,40
rect wall_east 224,10,96,94 0
rect floor 0,84,320,52 fade:6,0/160,84/160,136
poly ceiling 0,0 320,0 320,10 0,10 0
rect mirror_frame 132,30,56,40 mix:6,0@0.3 e0
rect mirror_glass 136,34,48,32 mix:7,8@0.6
line mirror_streak 144,44 172,40 c7
line mirror_streak2 142,54 168,50 c8
ellipse lamp_glow 160,14,60,16 mix:,14@0.25
ellipse lamp_glow2 160,12,30,9 mix:,14@0.4
line lamp_cord 160,0 160,6 c0
poly lamp_shade 148,6 172,6 178,16 142,16 14 e0
ellipse lamp_bulb 160,16,5,3 15
poly bench_west_seat 8,86 84,80 84,88 8,96 mix:6,0@0.6 e0
poly bench_west_leg1 14,96 22,96 20,116 14,116 0
poly bench_west_leg2 66,90 74,90 74,114 66,114 0
poly bench_east_seat 236,80 312,86 312,96 236,88 mix:6,0@0.6 e0
poly bench_east_leg1 244,88 252,88 252,112 244,112 0
poly bench_east_leg2 296,89 304,89 306,116 296,116 0
poly tileline_west 0,60 96,56 96,58 0,62 mix:6,0@0.5
poly tileline_east 224,56 320,60 320,62 224,58 mix:6,0@0.5
rect west_mirror1 12,22,34,30 mix:6,0@0.4 e0
rect west_mirror1_glass 15,25,28,24 mix:7,8@0.7
rect east_mirror1 274,22,34,30 mix:6,0@0.5 e0
rect east_mirror1_glass 277,25,28,24 mix:8,0@0.6
rect puddle 120,118,80,6 mix:1,0@0.5
line puddle_glint 138,121 162,120 c9
poly lia_hair 152,46 168,46 170,58 150,58 0
poly lia_body 149,58 171,58 175,92 145,92 4 e0
poly lia_leg_l 150,92 158,92 156,112 148,112 0
poly lia_leg_r 162,92 170,92 172,112 164,112 0
line lia_arm_l 150,62 144,78 c0
line lia_arm_r 170,62 176,78 c0
poly lia_satchel 166,74 174,74 174,84 166,84 6
dots tiles_west 20,70 44,68 68,66 c8
dots tiles_east 240,66 268,68 296,70 c8
rect doorway_north_glow 150,64,20,10 mix:,14@0.15
dots lamp_glow_dots 132,12 188,12 150,8 170,8 c14
line floor_shadow_l 0,110 120,96 c0
line floor_shadow_r 320,110 200,96 c0`,
    cycles: [
      {
        name: "the lamp",
        areas: ["lamp_glow", "lamp_glow2", "lamp_glow_dots", "doorway_north_glow"],
        colors: [14, 6],
        style: "flicker",
        ms: [800, 2200]
      }
    ],
    loops: [],
    overlays: []
  },
  piscina: {
    version: 1,
    shot: "lamplight; a huge dry empty public pool in the old bathhouse, tiles faded, one hanging lamp, {carmen} waiting at the far edge, {placa suelta} over the north hole, {puerta trastienda} shut on the west wall, an east passage back; moves: the dust in the sunbeam (the dust in a sunbeam recipe: a pingpong shimmer)",
    draw: `rect wall 0,0,320,74 fade:6,0/160,6/160,84
rect ceiling 0,0,320,13 0
line cord 160,0 160,12 c0
ellipse lamp 160,15,11,5 14
ellipse lamp_core 160,14,5,2 15
line beam_glow_l 152,18 138,30 c14
line beam_glow_r 168,18 182,30 c14
line tile_h1 0,30 138,30 c0
line tile_h1b 182,30 320,30 c0
line tile_h2 0,50 136,50 c0
line tile_h2b 184,50 320,50 c0
line tile_v1 40,13 40,72 c0
line tile_v2 96,13 96,72 c0
line tile_v3 224,13 224,72 c0
line tile_v4 282,13 282,72 c0
rect hueco 138,16,44,26 0
poly placa_suelta 141,19 178,15 181,36 144,41 7 e0
line placa_crack 158,22 163,31 c0
dots placa_rivets 146,21 176,18 178,33 148,38 c0
poly exit_e 262,32 313,24 313,98 262,88 0
poly exit_e_inner 276,40 306,34 306,88 276,82 0
line exit_e_edge 262,32 313,24 c14
rect floor 0,72,320,64 mix:6,0@0.55
poly beam 34,0 92,0 152,84 92,84 mix:,14@0.2
ellipse floor_patch 118,96,34,8 mix:,14@0.3
poly pool_rim 58,84 262,84 288,124 32,124 7
poly pool_in 74,91 246,91 268,117 52,117 mix:6,0@0.4
line pool_edge_n 58,84 262,84 c15
line plate_l1 70,101 250,101 c0
line plate_l2 62,108 258,108 c0
line plate_v1 96,92 88,116 c0
line plate_v2 128,92 124,117 c0
line plate_v3 160,92 160,117 c0
line plate_v4 192,92 196,117 c0
line plate_v5 224,92 232,116 c0
poly puerta_trastienda 10,28 66,22 66,102 10,106 6 e0
poly puerta_panel_a 18,38 58,34 58,66 18,69 mix:6,0@0.5 e0
poly puerta_panel_b 18,74 58,72 58,94 18,96 mix:6,0@0.5 e0
ellipse puerta_knob 52,66,2,2 14
poly puerta_trastienda_open_hole 10,28 66,22 66,102 10,106 0
poly puerta_trastienda_open_slab 10,32 30,38 30,98 10,103 mix:6,0@0.6 e0
ellipse carmen_head 212,52,5,6 7 e0
poly carmen_hair 207,49 217,49 215,45 209,45 6 e0
poly carmen_body 203,59 221,59 225,86 199,86 7 e0
line carmen_arm_l 203,62 196,76 c7
line carmen_arm_r 221,62 228,76 c7
poly carmen_hem 199,86 225,86 223,91 201,91 mix:,0@0.35
line carmen_leg_l 205,91 205,96 c0
line carmen_leg_r 219,91 219,96 c0
dots carmen_feet 205,97 219,97 c0
dots dust 62,26 84,40 104,54 126,66 74,52 c6`,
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
    overlays: [{ object: "carta", at: [232, 78] }]
  },
  vestuarios: {
    version: 1,
    shot: "lamplight; el vestuario del viejo baño público cerrándose para siempre: taquillas oxidadas, un banco corrido y un maletín de piel nuevo fuera de lugar; {taquillas} {maletin}; moves: la bombilla desnuda (recipe de luz de vela/lámpara: un parpadeo)",
    draw: `rect wall 0,0,320,92 fade:6,0/160,0/160,92
rect tiles 0,48,320,44 mix:8,6@0.5
line grout_a 0,66 320,66 c0
line grout_b 0,80 320,80 c0
line grout_v1 24,48 24,92 c0
line grout_v2 56,48 56,92 c0
line grout_v3 248,48 248,92 c0
line grout_v4 280,48 280,92 c0
line grout_v5 312,48 312,92 c0
line crack 236,12 240,21 237,29 243,37 c0
line web_a 0,15 22,0 c8
line web_b 0,7 12,0 c8
rect floor 0,92,320,44 fade:6,0/160,92/160,136
rect skirt 0,89,320,3 0
rect west_way 8,34,38,60 0
line west_frame_t 6,34 48,34 c6
line west_frame_l 6,34 6,94 c6
line west_frame_r 48,34 48,94 c6
rect west_step 8,94,38,4 mix:8,0@0.5
rect east_way 274,30,40,64 0
rect despacho_luz 306,38,5,54 14
poly east_door 274,30 300,36 300,92 274,94 6 e0
line east_frame_t 272,30 316,30 c6
line east_frame_r 314,30 314,94 c6
rect taquilla_shadow 64,88,192,6 mix:,0@0.7
rect taquilla 64,24,192,64 mix:6,8@0.45 e0
rect taquilla_top 62,20,196,6 6 e0
rect taquilla_leg_l 70,88,6,8 mix:6,0@0.6
rect taquilla_leg_r 244,88,6,8 mix:6,0@0.6
line taquilla_d1 88,26 88,86 c0
line taquilla_d2 112,26 112,86 c0
line taquilla_d3 136,26 136,86 c0
line taquilla_d4 160,26 160,86 c0
line taquilla_d5 184,26 184,86 c0
line taquilla_d6 208,26 208,86 c0
line taquilla_d7 232,26 232,86 c0
dots taquilla_vents 76,34 76,40 100,34 100,40 124,34 124,40 148,34 148,40 172,34 172,40 196,34 196,40 220,34 220,40 244,34 244,40 c0
dots taquilla_handles 84,52 132,52 180,52 228,52 c14
dots taquilla_rust 92,58 128,70 152,52 200,66 236,54 116,78 220,78 c4
rect bench_shadow 80,122,160,6 mix:,0@0.7
rect bench 84,102,152,7 6 e0
line bench_lit 84,102 236,102 c14
rect bench_leg_l 96,109,6,15 mix:6,0@0.5
rect bench_leg_r 216,109,6,15 mix:6,0@0.5
rect maletin 42,108,24,13 6 e0
line maletin_seam 42,113 66,113 c0
line maletin_handle 50,108 50,105 58,105 58,108 c0
dots maletin_clasp 53,111 55,111 c14
rect maletin_open_base 42,112,24,9 6 e0
poly maletin_open_lid 42,112 42,97 66,101 66,112 6 e0
rect maletin_open_dark 44,109,20,5 0
dots maletin_open_clasp 52,115 56,115 c14
ellipse pool 160,120,66,9 mix:14,6@0.55
line cord 160,0 160,22 c0
ellipse glow 160,34,30,16 mix:14,6@0.3
dots glow_dots 132,26 188,26 138,46 182,46 160,60 c14
ellipse bulb 160,27,5,6 14 e0`,
    cycles: [
      {
        name: "la bombilla",
        areas: ["pool", "glow", "glow_dots"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      }
    ],
    loops: [],
    overlays: [{ object: "contrato", at: [50, 112] }]
  },
  sala_de_vapor: {
    version: 1,
    shot: "cellar; a stifling steam room facing the furnace grate, chain and brass pull hanging from it; {cadena}; moves: the grate's fire (the candle recipe: a flicker), the lamp's glow (the candlelight recipe: a flicker)",
    draw: `rect wall 0,0,320,92 fade:6,0/158,18/158,96
rect side_l 0,0,60,92 mix:6,0@0.5
rect side_r 260,0,60,92 mix:6,0@0.5
rect floor 0,92,320,44 0
rect floor_lit 60,92,200,44 mix:6,0@0.55
rect back_panel 96,18,128,74 mix:0,6@0.6
poly boiler 108,84 108,30 128,18 192,18 212,30 212,84 6 e0
rect boiler_belly 116,44,88,36 mix:14,6@0.35
rect stack 148,0,24,20 0
rect stack_lip 142,16,36,6 8
rect grate 132,52,56,24 0
rect grate_glow 136,56,48,16 fade:14,4/160,56/160,72
rect grate_bar_1 144,52,5,24 0
rect grate_bar_2 157,52,5,24 0
rect grate_bar_3 170,52,5,24 0
line grate_iron 132,64 188,64 c0
rect fire_core 148,64,24,6 14
dots embers 142,70 152,72 168,71 180,70 c12
ellipse steam_top 160,26,70,14 mix:,7@0.35
ellipse steam_mid 110,58,52,22 mix:,7@0.3
ellipse steam_right 226,52,46,24 mix:,7@0.28
ellipse steam_low 160,88,120,16 mix:,7@0.22
rect lamp 28,20,10,14 6 e0
ellipse lamp_glow 33,34,22,20 mix:,14@0.3
rect lamp_stem 31,10,4,10 0
line chain_drop 160,0 160,30 c8
line cadena 160,30 160,58 c7
rect cadena_link1 157,32,6,4 7 e0
rect cadena_link2 157,44,6,4 7 e0
poly cadena_pull 152,58 168,58 172,66 168,74 152,74 148,66 14 e0
ellipse cadena_ring 160,66,5,4 mix:14,6@0.4
rect exit_arch 236,36,40,56 0
rect exit_arch_lit 240,40,32,52 mix:0,8@0.35
line arch_edge 236,36 236,92 c8
line arch_edge2 276,36 276,92 c8
rect bench_left 8,100,84,10 6 e0
rect bench_left_top 8,96,84,5 mix:14,6@0.5
rect bench_right 228,104,84,10 6 e0
rect bench_right_top 228,100,84,5 mix:14,6@0.5
rect drip_tray 120,108,80,6 8
line tray_glint 128,110 150,110 c7
dots steam_flecks 60,40 250,30 90,80 230,78 40,66 285,60 c7
dots steam_dark 120,34 200,40 140,78 190,80 c0
rect warm_patch 96,92,128,14 mix:,14@0.25
line lit_edge 108,30 128,19 192,19 212,30 c14`,
    cycles: [
      {
        name: "the grate's fire",
        areas: ["grate_glow", "fire_core", "embers"],
        colors: [14, 12, 4],
        style: "flicker",
        ms: [500, 1700]
      },
      {
        name: "the lamp's glow",
        areas: ["lamp_glow", "warm_patch"],
        colors: [14, 6],
        style: "flicker",
        ms: [800, 2300]
      }
    ],
    loops: [],
    overlays: []
  },
  trastienda: {
    version: 1,
    shot: "lamplight; TRASTIENDA, the cramped storeroom behind the old baths, shelves to the ceiling and stacked boxes, an east way to the pool; {registro} {shelves} {boxes} {bulb}; moves: the bare bulb (the candle recipe: a flicker), the bulb's glow (the candlelight recipe: a flicker)",
    draw: `rect backwall 0,0,320,136 fade:6,0/160,0/160,136
rect floor 0,112,320,24 mix:6,0@0.55
poly shelf_left 18,26 96,26 96,112 18,112 6 e0
line shelf_board1 18,48 96,48 c0
line shelf_board2 18,72 96,72 c0
line shelf_board3 18,94 96,94 c0
rect box_a1 28,32,22,16 8 e0
rect box_a2 54,34,28,14 5 e0
rect box_a3 30,56,34,15 8 e0
rect box_a4 66,57,22,13 6 e0
rect box_a5 26,80,26,13 5 e0
rect box_big 56,81,32,13 8 e0
poly shelf_right 210,20 300,20 300,112 210,112 6 e0
line shelf_rboard1 210,44 300,44 c0
line shelf_rboard2 210,68 300,68 c0
line shelf_rboard3 210,90 300,90 c0
rect box_b1 220,28,26,15 5 e0
rect box_b2 250,26,34,17 8 e0
rect box_b3 222,52,36,15 8 e0
rect box_b4 262,53,26,14 6 e0
rect box_b5 218,76,30,13 6 e0
rect box_b6 250,75,38,14 8 e0
poly crate_mid 118,86 200,86 206,112 112,112 6 e0
line crate_slat1 116,96 204,96 c0
line crate_slat2 114,105 205,105 c0
poly crate_top 124,64 196,64 200,86 120,86 6 e0
line crate_topslat 123,75 198,75 c0
rect tin1 132,72,14,10 8 e0
rect tin2 152,70,12,12 8 e0
rect tin3 170,73,16,9 5 e0
line door_east_frame 300,30 318,20 318,112 300,112 c0
poly door_east 302,34 318,25 318,112 302,112 mix:6,0@0.45 e0
rect doorway_dark 306,36,12,72 0
line cord 158,0 158,26 c0
poly shade 148,26 168,26 176,40 140,40 mix:8,0@0.4 e0
ellipse bulb 158,44,6,6 14
dots bulb_glint 156,42 c15
ellipse glow 158,46,34,22 mix:,14@0.28
poly floor_pool 108,112 210,112 240,136 80,136 mix:,14@0.22
poly light_on_crate 128,66 190,66 196,84 122,84 mix:,14@0.25
line shelf_lit 210,20 300,20 c14
line shelf_lit2 18,26 96,26 c14
dots dust 130,52 150,44 172,56 190,48 c7
dots bleach_stain 40,116 90,124 250,120 c8
poly shadow_east 290,30 320,18 320,136 290,136 mix:,0@0.55`,
    cycles: [
      { name: "the bulb", areas: ["bulb"], colors: [14, 12], style: "flicker", ms: [700, 2200] },
      {
        name: "the lamplight",
        areas: ["glow", "floor_pool", "light_on_crate"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      }
    ],
    loops: [],
    overlays: [{ object: "registro", at: [238, 54] }]
  },
  despacho: {
    version: 1,
    shot: "lamplight; el despacho del promotor: {duarte} tras la mesa, {planos} extendidos y una {lampara} encendida; moves: the lamp's glow (the candlelight recipe: a flicker)",
    draw: `rect wall 0,0,320,100 fade:6,0/150,30/310,120
rect floor 0,100,320,36 mix:6,0@0.55
line base 0,100 320,100 c0
rect door 12,24,50,80 mix:6,0@0.45 e0
line door_p1 22,40 52,40 c0
line door_p2 22,66 52,66 c0
line door_p3 37,24 37,104 c0
dots handle 54,58 c14
rect winframe 248,8,58,54 6
rect win 253,13,48,44 fade:9,1/253,13/301,57
line winbar_v 277,13 277,57 c6
line winbar_h 253,35 301,35 c6
line win_lit 254,12 300,12 c11
poly torso 124,54 196,54 204,94 116,94 0
ellipse head 160,34,11,12 0
line head_edge 169,25 171,43 c14
line collar 153,48 167,48 c8
line arm1 128,66 192,79 c8
line arm2 192,66 128,79 c8
dots buttons 160,58 160,64 c14
ellipse glow 221,56,26,13 mix:,14@0.35
poly desktop 78,88 242,88 254,100 66,100 6 e0
rect deskfront 72,100,176,34 6
rect deskshade 168,100,80,34 mix:,0@0.35
rect deskshadow 60,130,200,6 mix:,0@0.5
line deskedge 66,100 254,100 c14
line drawer1 84,112 124,112 c0
line drawer2 84,124 152,124 c0
dots knob1 104,117 c14
dots knob2 138,117 c14
poly plan1 110,84 152,82 160,91 116,93 15
poly plan2 156,83 202,84 196,92 152,91 7
line plan_l1 118,87 148,86 c0
line plan_l2 122,90 152,89 c0
line plan_l3 162,87 192,87 c0
line plan_l4 160,90 188,90 c0
rect cup 94,80,9,8 4
line cup_h 103,82 107,85 c4
line steam1 97,74 98,70 c7
line steam2 101,75 100,71 c7
rect lampbase 214,84,15,4 0
line stem 221,84 221,62 c0
poly shade 211,62 231,62 235,50 207,50 14 e0
line shade_edge 209,51 233,51 c15
line wall_rail 0,72 110,72 c0
dots wall_nail 60,34 c1
dots wall_nail2 88,60 c1`,
    cycles: [{ name: "the lamp", areas: ["glow", "shade"], colors: [14, 6], style: "flicker", ms: [700, 2200] }],
    loops: [],
    overlays: []
  },
  calderas: {
    version: 1,
    shot: "cellar; a dark boiler room of pipes with a hanging bulb and an iron shadow slumped among them; {tubo}; moves: the bare bulb's glow (the candlelight recipe: a flicker), the puddle's glints (the shimmer recipe: a pingpong), the drip from the pipe (the drip recipe)",
    draw: `rect wall 0,0,320,100 fade:6,0/170,8/170,104
rect floor 0,100,320,36 mix:6,0@0.65
line cord 160,0 160,17 c0
ellipse bulb 160,22,5,6 14 e0
dots glow 146,19 174,19 160,11 150,31 170,31 c14
ellipse lamp_pool 160,124,78,9 mix:,14@0.3
rect tubo_h1 0,34,320,10 mix:6,8@0.45
dots tubo_r1 30,39 96,39 150,39 205,39 268,39 c0
rect tubo_h2 0,64,320,7 mix:8,0@0.5
dots tubo_r2 60,68 140,68 236,68 c6
rect tubo_v1 56,18,12,84 mix:6,0@0.35 e0
rect tubo_v2 234,10,14,94 mix:6,8@0.5 e0
rect tubo_v3 128,44,9,58 mix:8,0@0.4
rect tubo_j1 53,46,18,6 0
rect tubo_j2 231,40,20,6 0
rect tubo_j3 125,72,15,5 0
dots tubo_riv 59,24 65,24 59,60 65,60 237,18 246,18 237,70 246,70 c8
poly heap 34,132 46,110 66,97 96,89 120,99 146,112 158,124 158,136 34,136 0
line heap_edge 48,111 67,98 96,90 120,100 c8
dots heap_glint 74,101 88,95 108,96 c6
ellipse puddle 218,126,36,5 1
line gl_a 199,124 205,124 c14
line gl_b 213,127 220,127 c14
line gl_c 228,124 234,124 c14
rect stain_a 20,20,30,26 mix:0,6@0.5
rect stain_b 268,72,26,22 mix:0,8@0.5
dots wall_mould 90,40 110,30 190,52 250,26 40,74 150,26 c0
line drip_pipe 138,99 138,104 c0
rect rail_edge 0,99,320,2 mix:0,6@0.7`,
    cycles: [
      {
        name: "the bulb's glow",
        areas: ["bulb", "glow", "lamp_pool"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      },
      {
        name: "the puddle's glints",
        areas: ["gl_a", "gl_b", "gl_c"],
        colors: [15, 14, 6],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: [
      {
        name: "the drip",
        at: [134, 104],
        frames: [
          [
            ".........",
            "....9....",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            "........."
          ],
          [
            ".........",
            "....9....",
            "....9....",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            "........."
          ],
          [
            ".........",
            "...9b9...",
            "....b....",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            "........."
          ],
          [
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            "....b....",
            "....9....",
            "....b....",
            "....9....",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            "........."
          ],
          [
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            "..9.f.9..",
            "...f.f...",
            "..b...b..",
            "........."
          ],
          [
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".9.....9.",
            "..b...b.."
          ]
        ],
        style: "loop",
        ms: 380
      }
    ],
    overlays: [{ object: "palanca", at: [118, 108] }]
  },
  galeria: {
    version: 1,
    shot: "lamplight; a hidden gap behind the old public bath's wall, a sheeted painting hanging in the dark; {cuadro}; {lienzo}; moves: the hanging bulb's light (the candlelight recipe: a flicker), the dust's glints (the shimmer recipe: a pingpong)",
    draw: `rect backwall 0,0,320,88 fade:6,0/160,0/160,88
rect floor 0,88,320,48 6
poly floor_shade 0,88 320,88 320,136 0,136 mix:,0@0.5
line plank1 0,100 320,100 c0
line plank2 0,114 320,114 c0
line plank3 0,128 320,128 c0
rect beam_left 24,0,14,136 6 e0
rect beam_right 282,0,14,136 6 e0
rect beam_top 0,0,320,10 6 e0
rect skirting 0,84,320,5 0
line beam_grain_a 30,20 30,120 c0
line beam_grain_b 288,24 288,116 c0
rect cord 158,10,4,26 0
ellipse bulb 160,42,7,8 14
ellipse bulb_core 160,43,3,4 15
ellipse glow 160,46,34,20 mix:,14@0.35
ellipse glow_far 160,48,60,32 mix:,6@0.3
poly sheet 128,56 192,56 200,132 120,132 7 e0
poly sheet_shade 160,56 192,56 200,132 160,132 mix:7,0@0.55
line sheet_fold_a 138,62 136,126 c8
line sheet_fold_b 152,60 151,129 c8
line sheet_fold_c 172,60 173,129 c8
line sheet_fold_d 186,62 189,126 c8
line sheet_hem 122,128 198,128 c0
dots sheet_dust 134,74 158,88 176,104 c15
rect crate 34,100,44,34 6 e0
line crate_x1 34,100 78,134 c0
line crate_x2 78,100 34,134 c0
rect crate_top 34,100,44,6 mix:6,14@0.3
poly bucket 232,106 266,106 260,134 238,134 8 e0
rect bucket_rim 230,102,38,5 7 e0
ellipse puddle 244,132,26,3 1
line glint_a 236,131 244,131 c9
line glint_b 250,133 258,133 c9
line glint_c 266,131 272,131 c9
poly sack 88,114 112,114 116,134 84,134 6 e0
line sack_tie 96,112 104,112 c0
dots dust_beam 150,58 166,66 154,74 172,82 146,90 162,98 150,106 170,72 140,84 c14`,
    cycles: [
      {
        name: "the bulb's light",
        areas: ["glow", "glow_far", "bulb"],
        colors: [14, 6],
        style: "flicker",
        ms: [900, 2600]
      },
      {
        name: "the dust's glints",
        areas: ["dust_beam"],
        colors: [14, 6, 6],
        style: "pingpong",
        scatter: true,
        ms: 500
      }
    ],
    loops: [],
    overlays: [{ object: "cuadro", at: [144, 76] }]
  }
};

export const endings = {
  entrega_cuadro_carmen: {
    version: 1,
    shot: "lamplight; doña Carmen alone in the empty pool hall, hugging her husband's painting to her chest; moves: the lamp (the candle recipe: a flicker), a sparkle on the gilt frame (the sparkle recipe)",
    draw: `rect wall 0,0,320,136 fade:6,0/160,8/160,128
rect basin 0,96,320,40 mix:6,0@0.55
line grout_v1 36,0 36,96 c0
line grout_v2 84,0 84,96 c0
line grout_v3 152,0 152,96 c0
line grout_v4 276,0 276,96 c0
line grout_h1 0,32 320,32 c0
line grout_h2 0,62 320,62 c0
poly door 12,40 58,40 58,98 12,98 mix:6,0@0.4 e0
poly doorway 17,47 36,47 36,98 17,98 0
rect plate_a 66,70,10,7 7 e0
rect plate_b 146,74,10,7 7 e0
rect plate_c 262,68,10,7 7 e0
dots plate_dots 71,73 151,77 267,71 c0
rect lip 0,93,320,4 6
poly basin_inner 0,97 320,97 320,136 0,136 mix:,0@0.35
poly plate_floor_1 70,116 84,116 84,124 70,124 mix:7,0@0.7
poly plate_floor_2 230,120 244,120 244,127 230,127 mix:7,0@0.7
line rail_l 250,110 250,84 c7
line rail_r 262,110 262,84 c7
ellipse glow1 118,36,38,13 mix:,14@0.16
ellipse glow2 118,38,22,8 mix:,14@0.25
ellipse poollight 118,106,46,8 mix:,14@0.22
line cord 118,0 118,14 c0
poly shade 103,25 133,25 126,15 110,15 14 e0
ellipse bulb 118,28,4,3 15
poly frame 190,62 240,62 240,92 190,92 6 e0
rect canvas 195,67,40,19 fade:12,6/195,67/235,86
ellipse h_head 215,74,4,5 0
poly h_body 206,86 224,86 219,79 211,79 0
poly arm_l 196,72 215,83 211,89 192,79 7 e0
poly arm_r 234,72 215,83 219,89 238,79 7 e0
poly robe 191,64 239,64 243,107 187,107 7 e0
poly robe_shade 225,64 239,64 243,107 225,107 mix:7,0@0.45
poly hem 195,107 235,107 239,125 191,125 7 e0
poly hem_shade 225,107 235,107 239,125 225,125 mix:7,0@0.45
line belt 191,90 239,90 c0
ellipse head 215,53,8,9 12 e0
ellipse bun 222,45,4,4 6
line lit_edge 191,66 189,104 c14
ellipse c_shadow 215,127,27,4 mix:,0@0.7
dots spk_core 194,63 194,65 194,67 193,64 195,64 c6
dots spk_mid 191,61 197,61 191,67 197,67 192,64 196,64 c6
dots spk_tips 194,59 194,69 189,64 199,64 194,58 194,70 186,64 202,64 c6`,
    cycles: [
      {
        name: "the lamp",
        areas: ["glow1", "glow2", "poollight"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      },
      {
        name: "the sparkle",
        areas: ["spk_core", "spk_mid", "spk_tips"],
        colors: [15, 15, 14, 6],
        style: "rotate",
        sweep: true,
        rest: 46,
        ms: 110
      }
    ],
    loops: []
  },
  entrega_cuadro_duarte: {
    version: 1,
    shot: "lamplight; Duarte at his desk at night, counting bills, an open briefcase holding the small glowing painting, demolition plans pinned behind him; moves: the lamp's light (the candlelight recipe: a flicker), the painting's glint (the sparkle recipe: a sweep)",
    draw: `rect wall 0,0,320,92 fade:6,0/160,0/160,92
rect floor 0,92,320,44 mix:6,0@0.65
line baseboard 0,92 320,92 c0
rect plan_left 22,18,48,36 mix:7,8@0.4 e0
line plan_left_a 28,26 64,26 c0
line plan_left_b 28,33 56,33 c0
line plan_left_x1 30,22 66,50 c4
line plan_left_x2 66,22 30,50 c4
rect plan_mid 96,10,38,28 7 e0
line plan_mid_a 102,18 128,18 c0
line plan_mid_b 102,25 122,25 c0
line plan_mid_x 100,14 132,34 c4
rect plan_right 254,18,44,32 mix:7,8@0.5 e0
line plan_right_a 260,26 292,26 c0
line plan_right_b 260,33 284,33 c0
line plan_right_x1 262,22 294,46 c4
line plan_right_x2 294,22 262,46 c4
ellipse glow_far 66,52,44,30 mix:,14@0.18
ellipse glow_near 66,50,22,16 mix:,14@0.3
ellipse desk_shadow 160,128,140,8 mix:,0@0.5
poly torso 166,104 172,58 222,58 230,104 8 e0
poly shoulder_l 172,58 158,66 166,78 182,64 8
poly arm_reach 176,62 148,80 153,88 183,70 8 e0
ellipse hand_reach 150,84,5,4 6 e0
ellipse head 197,40,10,11 6 e0
poly hair 187,34 207,34 204,27 190,27 0
line collar 188,56 206,56 c0
ellipse hand_rest 214,88,5,4 6
rect desk_top 16,88,288,15 6 e0
ellipse light_pool 68,90,36,5 mix:,14@0.35
rect desk_front 32,103,256,33 mix:6,0@0.45 e0
line drawer_a 60,114 130,114 c0
line drawer_b 190,114 260,114 c0
dots drawer_knobs 95,121 95,121 225,121 c14
rect lamp_base 36,84,18,5 8 e0
line lamp_arm 45,84 62,58 c8
poly lamp_shade 52,58 76,58 69,43 59,43 14 e0
rect bill_a 122,84,12,5 10 e0
rect bill_b 136,89,12,5 2 e0
rect bill_c 110,91,10,5 10 e0
rect bill_stack 138,74,16,10 10 e0
line stack_band 146,74 146,84 c0
rect cup 88,80,9,7 15 e0
line cup_handle 97,82 101,85 c15
ellipse cup_saucer 92,88,8,2 7
rect case_back 234,58,56,34 6 e0
rect case_back_in 239,63,46,24 mix:6,0@0.5
rect painting 246,66,32,19 11 e0
poly bathhouse 257,85 257,77 262,72 267,77 267,85 1
line bathhouse_door 260,85 260,80 c11
line bathhouse_roof 255,77 262,70 269,77 c0
rect case_front 232,92,60,18 6 e0
line case_seam 232,100 292,100 c0
line case_handle 252,110 272,110 c0 e0
dots spark_seed 1,1 2,2 3,3 c11
dots core 262,73 261,74 263,74 262,75 262,74 262,74 262,74 c11
dots middle 260,72 264,72 259,74 265,74 260,76 264,76 c11
dots tips 258,74 266,74 262,70 262,78 262,69 262,79 c11`,
    cycles: [
      {
        name: "the lamp light",
        areas: ["glow_near", "glow_far", "light_pool"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      },
      {
        name: "the painting's glint",
        areas: ["core", "middle", "tips"],
        colors: [15, 15, 14, 11],
        rest: 46,
        style: "rotate",
        sweep: true,
        ms: 110
      }
    ],
    loops: []
  },
  died: {
    version: 1,
    shot: "cellar; the boiler's dying mouth filling the last bath, chain hanging into it; moves: the boiler's ember-glow (the candle recipe: a flicker)",
    draw: `rect wall 0,0,320,136 fade:8,0/160,18/160,128
rect floor 0,98,320,38 mix:6,0@0.78
rect left_shade 0,0,58,136 mix:8,0@0.52
rect right_shade 262,0,58,136 mix:6,0@0.55
line tile_a 0,28 320,28 c8
line tile_b 0,56 320,56 c0
line tile_c 0,84 320,84 c8
line tile_d 64,28 64,98 c0
line tile_e 214,28 214,98 c0
poly niche 226,24 314,24 314,112 226,112 228,96 228,40 0
poly niche_inner 234,32 306,32 306,104 234,104 236,88 236,48 0
rect frame 242,48,50,36 6 e0
rect art 247,53,40,26 mix:5,12@0.4 e0
dots art_glint 287,58 253,73 267,63 c14
line crack_a 235,36 258,60 c6
line crack_b 236,39 259,63 c0
ellipse boiler_outer 132,82,72,56 6 e0
ellipse boiler_rim 132,82,57,43 8
ellipse glow 132,82,47,34 14
ellipse mouth 132,84,34,24 6
ellipse mouth_hot 132,84,22,15 14
line grate_a 104,78 160,78 c0
line grate_b 103,90 161,90 c0
line grate_c 120,62 120,106 c0
line grate_d 144,62 144,106 c0
line chain 132,0 132,62 c0
dots chain_links 132,8 132,22 132,36 132,50 c6
ellipse ring 132,64,5,4 0
ellipse ring_in 132,64,3,2 6
ellipse thief_head 92,70,7,8 0
poly thief_body 80,82 105,78 113,112 84,114 0
line thief_arm 103,86 128,74 c0
line thief_leg_a 92,112 83,128 c0
line thief_leg_b 108,112 118,128 c0
poly drip_tray 54,120 210,120 226,132 40,132 mix:8,0@0.65
dots steam_a 36,44 48,66 30,78 70,42 206,48 c7
dots steam_b 250,90 274,70 300,82 190,36 92,32 c8
dots ember_bed 108,103 124,106 144,105 158,102 c12
line floor_shine 240,126 292,126 c6`,
    cycles: [
      {
        name: "the boiler's ember-glow",
        areas: ["glow", "mouth_hot"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      }
    ],
    loops: []
  }
};

export const cover = {
  shot: "the dwarf; lamplight palette; a small courier standing before a vast tiled bathhouse wall, the ghost of a hidden painting glowing faintly behind the grout; what is sealed behind the tiles?; moves: the flame tips (the candle recipe: a flicker), the lamp heart (the candlelight recipe: a flicker), the plaque edge (a glint along an edge), the moths (moths round a light)",
  draw: `rect wall 0,120,480,350 fade:6,0/240,160/240,470
rect floor 0,425,480,45 mix:6,0@0.55
ellipse glow1 100,205,55,62 mix:,14@0.20
ellipse glow2 100,205,26,28 mix:,14@0.28
rect ghost 168,166,144,196 mix:,14@0.13
rect ghost_in 181,179,118,170 mix:,14@0.22
ellipse steam1 150,398,42,10 mix:,15@0.12
ellipse steam2 330,404,46,12 mix:,15@0.10
line tgrouth 0,205 480,205 c0
line tgrout2 0,263 480,263 c0
line tgrout3 0,322 480,322 c0
line tgrout4 0,382 480,382 c0
line tgrouta 70,120 70,425 c0
line tgroutb 152,120 152,425 c0
line tgroutc 240,120 240,425 c0
line tgroutd 330,120 330,425 c0
line tgroute 411,120 411,425 c0
rect plaque 338,432,50,11 6 e0
line g1 342,431 349,431 c7
line g2 351,431 358,431 c7
line g3 360,431 367,431 c7
line g4 369,431 376,431 c7
line g5 378,431 384,431 c7
line lampbrack 82,214 100,206 c0
rect lampbase 90,210,20,6 0
rect lamparm 96,206,8,8 0
ellipse flame 100,197,5,8 12
rect tipl 93,188,4,4 12
rect tipr 101,188,4,4 6
dots core 100,198 100,201 c14
rect leg1 228,418,10,34 0
rect leg2 244,418,10,34 0
rect boot1 224,448,15,6 0
rect boot2 243,448,15,6 0
poly body 222,344 258,344 265,421 215,421 0
poly arml 223,350 213,398 221,401 231,356 0
poly armr 257,350 267,398 259,401 249,356 0
ellipse head 240,332,9,10 0
line rim 224,351 218,414 c14
line strap 227,350 253,390 c7
rect bag 244,388,17,12 mix:6,0@0.35 e0
rect bagflap 244,388,17,4 0`,
  cycles: [
    {
      name: "the flame tips",
      areas: ["tipl", "tipr"],
      colors: [12, 6],
      style: "flicker",
      ms: [500, 1600]
    },
    { name: "the lamp heart", areas: ["core"], colors: [14, 6], style: "flicker", ms: [700, 2200] },
    {
      name: "the plaque edge",
      areas: ["g1", "g2", "g3", "g4", "g5"],
      colors: [15, 15, 7],
      rest: 33,
      style: "rotate",
      sweep: true,
      ms: 110
    }
  ],
  loops: [
    {
      name: "the moths",
      at: [87, 190],
      frames: [
        [
          "..........................",
          "..........................",
          "..........................",
          "..........................",
          "..........................",
          "..........................",
          ".....7.7..................",
          "..........................",
          "..........................",
          "..........................",
          "..........................",
          "..........................",
          "..........................",
          "..........................",
          "..................7.7.....",
          "..........................",
          "..........................",
          "..........................",
          "..........................",
          ".........................."
        ],
        [
          "..........................",
          "..........................",
          "..........................",
          "........8.................",
          "..........................",
          "..........................",
          "..........................",
          "..........................",
          "..........................",
          "..........................",
          "..........................",
          "..........................",
          "..........................",
          "..........................",
          "..........................",
          "..........................",
          "...............7..........",
          "..........................",
          "..........................",
          ".........................."
        ],
        [
          "..........................",
          "..........................",
          "............c.c...........",
          "..........................",
          "..........................",
          "..........................",
          "..........................",
          "..........................",
          "..........................",
          "..........................",
          "..........................",
          "..........................",
          "..........................",
          "..........................",
          "..........................",
          ".........c.c..............",
          "..........................",
          "..........................",
          "..........................",
          ".........................."
        ],
        [
          "..........................",
          "..........................",
          "..........................",
          "..........................",
          "..................7.......",
          "..........................",
          "..........................",
          "..........................",
          "..........................",
          "..........................",
          "..........................",
          "..........................",
          "......7...................",
          "..........................",
          "..........................",
          "..........................",
          "..........................",
          "..........................",
          "..........................",
          ".........................."
        ],
        [
          "..........................",
          "..........................",
          "..........................",
          "..........................",
          "..........................",
          "..........................",
          "..........................",
          "..........................",
          "...c.c....................",
          "..........................",
          "......................c.c.",
          "..........................",
          "..........................",
          "..........................",
          "..........................",
          "..........................",
          "..........................",
          "..........................",
          "..........................",
          ".........................."
        ],
        [
          "..........................",
          "..........................",
          "..........................",
          "........8.................",
          "..........................",
          "..........................",
          "..........................",
          "..........................",
          "..........................",
          "..........................",
          "..........................",
          "................7.........",
          "..........................",
          "..........................",
          "..........................",
          "..........................",
          "..........................",
          "..........................",
          "..........................",
          ".........................."
        ]
      ],
      style: "loop",
      ms: 170
    }
  ],
  titleAt: "top"
};

export const boxart = {
  shot: "a huge tiled bath-house wall with a faint gilt painting glowing behind the tiles; lamplight palette; two small dark figures before it; which tile will give way before the bath empties?",
  draw: `rect wall 0,0,480,258 fade:6,0/140,30/330,245
rect doorway 424,146,56,112 0
ellipse pool 150,264,105,11 mix:14,6@0.55
rect floor 0,255,480,50 mix:6,0@0.62
rect pipe 28,0,16,182 mix:8,6@0.5
rect pipe_joint 24,96,24,8 mix:8,0@0.5
line cord 148,0 148,48 c0
poly shade 122,48 174,48 162,66 134,66 0
ellipse bulb 148,70,8,7 14
ellipse glow 148,78,62,26 mix:,14@0.28
dots glow_hi 130,66 166,64 148,58 c15
rect ghost 262,80,122,102 mix:14,6@0.78
poly bather 300,150 306,112 322,100 336,112 340,150 0
ellipse ghost_head 321,94,9,10 mix:12,6@0.55
line tile_v1 66,20 66,255 c0
line tile_v2 128,10 128,255 c0
line tile_v3 200,26 200,255 c0
line tile_v4 238,20 238,255 c0
line tile_v5 386,24 386,255 c0
line tile_h1 0,84 480,76 c0
line tile_h2 0,142 480,150 c0
line tile_h3 0,206 480,200 c0
dots glint 296,112 352,132 322,168 c14
rect lockers 396,150,26,105 mix:8,0@0.65
line locker_d 409,158 409,248 c0
poly crack 246,96 252,128 244,150 254,176 248,196 0
dots dust 210,236 276,242 336,238 c7
ellipse drain 220,286,12,4 mix:0,6@0.4
poly carmen_skirt 92,206 128,206 136,258 84,258 0
poly carmen_torso 98,158 124,158 128,207 94,207 0
ellipse carmen_head 111,146,9,10 0
ellipse carmen_bun 111,135,4,4 0
line carmen_rim 122,160 126,204 c14
line carmen_rim2 126,212 132,252 c14
dots carmen_hands 106,208 118,208 c12
poly lia_legs 306,228 332,228 332,258 323,258 320,240 315,240 312,258 303,258 0
poly lia_body 304,178 334,178 337,229 301,229 0
rect satchel 288,200,17,15 mix:6,0@0.35 e0
line strap 308,180 296,210 c8
ellipse lia_head 319,163,8,9 0
line lia_rim 331,180 335,226 c14
line lia_rim2 322,172 327,176 c14
dots lia_glove 296,214 c12
ellipse castlia 319,258,30,5 mix:,0@0.7
dots steam 180,120 205,96 244,132 c7
dots steam2 356,104 300,66 236,104 c7
rect dark_l 0,0,480,6 mix:0,6@0.35`,
  titleAt: "bottom"
};

// The colour the cover and the box art stand on, as the world states it (BRIEF.md §7); a world that states none has none: the game measures it from the rooms.
export const bg = 6;
