// Pictures for "El perro del mercado" (shared by the world's languages): one per room (11) and one per ending (4), as the world's AI drew them in the short notation
// (BRIEF.md §7); the poster of its page (cover) and its box art. Written by tools/world.mjs add from the hand-in.

export default {
  puesto_mercado: {
    version: 1,
    shot: "noon; a shuttered fruit stall in the heat, the metal shutter stuck halfway down over the north passage, empty crates and overripe fruit; {persiana} {fruta}; moves: a glint running along the shutter's lower edge (a glint along an edge: a sweep)",
    draw: `rect sky_out 74,4,172,52 fade:15,9/160,4/160,56
poly far_roof 74,38 120,26 150,34 196,22 246,38 246,56 74,56 8
rect wall_l 0,0,74,136 fade:6,14/0,68/74,68
rect wall_r 246,0,74,136 fade:14,6/246,68/320,68
rect ceiling 0,0,320,10 mix:6,0@0.6
rect floor 0,108,320,28 mix:6,0@0.45
rect floor_near 0,122,320,14 mix:6,0@0.7
poly awning_cloth 8,10 312,10 304,26 268,18 236,28 190,17 152,27 108,18 62,27 26,17 12,26 12,10 12 e0
line awning_tear1 236,28 232,36 c6
line awning_tear2 152,27 156,35 c6
line awning_tear3 62,27 58,34 c6
rect persiana 76,30,168,66 mix:7,8@0.35 e0
line slat1 78,38 242,38 c8
line slat2 78,46 242,46 c8
line slat3 78,54 242,54 c8
line slat4 78,62 242,62 c8
line slat5 78,70 242,70 c8
line slat6 78,78 242,78 c8
line slat7 78,86 242,86 c8
rect persiana_bar 74,90,172,8 mix:8,0@0.4 e0
rect rail_l 68,26,8,72 mix:8,0@0.55
rect rail_r 244,26,8,72 mix:8,0@0.55
rect gap_shadow 76,98,168,10 mix:,0@0.7
line glint_a 82,94 100,94 c7
line glint_b 108,94 124,94 c7
line glint_c 132,94 148,94 c7
line glint_d 156,94 172,94 c7
line glint_e 180,94 196,94 c7
line glint_f 204,94 224,94 c7
rect crate_l 18,96,96,36 6 e0
line crate_l_plank1 20,108 112,108 c0
line crate_l_plank2 20,120 112,120 c0
line crate_l_post 66,96 66,132 c0
rect crate_r 208,100,92,32 6 e0
line crate_r_plank1 210,112 298,112 c0
line crate_r_plank2 210,124 298,124 c0
rect crate_mid 122,110,78,24 6 e0
line crate_mid_in 126,118 196,118 c0
ellipse fruit_pile1 60,94,26,7 mix:5,4@0.5
ellipse fruit_pile2 252,98,24,7 mix:5,4@0.5
dots fruit_1 46,92 58,89 71,93 84,90 c4
dots fruit_2 240,96 254,93 266,97 278,94 c12
dots fruit_3 52,96 66,94 78,95 c13
dots fruit_4 236,99 258,98 272,99 c4
dots fruit_5 148,114 164,113 180,115 c6
ellipse fruit_one 150,108,5,5 4 e0
poly sack 108,120 116,104 128,104 134,120 6 e0
rect persiana_open 76,4,168,16 mix:7,8@0.5 e0
ellipse persiana_open_roll 160,22,84,6 mix:8,0@0.4 e0
line persiana_open_slat1 78,10 242,10 c8
line persiana_open_slat2 78,16 242,16 c8
rect persiana_open_gap 76,22,168,80 mix:,0@0.15
line edge_l 74,26 74,98 c0
line edge_r 246,26 246,98 c0
dots fly_rest 140,66 198,58 c8`,
    cycles: [
      {
        name: "the glint along the shutter",
        areas: ["glint_a", "glint_b", "glint_c", "glint_d", "glint_e", "glint_f"],
        colors: [15, 15, 7],
        rest: 33,
        style: "rotate",
        sweep: true,
        ms: 110
      }
    ],
    loops: [],
    overlays: [{ object: "palanca", at: [30, 78] }, { object: "radio", at: [236, 82] }]
  },
  pasaje_mercado: {
    version: 1,
    shot: "noon; a shaded passage behind the market stalls, empty crates stacked and smoke drifting in from the east; {puerta nave}, the stacked crates, a fallen fruit; moves: the smoke (the smoke recipe: a loop)",
    draw: `rect far_gap 128,24,64,86 fade:15,12/160,24/160,110
rect far_floor 128,96,64,14 fade:12,5/160,96/160,110
poly wall_l 0,0 128,24 128,110 0,136 fade:6,14/8,120/128,30
poly wall_r 320,0 192,24 192,110 320,136 fade:6,14/312,120/192,30
poly floor 0,136 128,110 192,110 320,136 mix:6,0@0.35
line floor_edge_l 0,136 128,110 c0
line floor_edge_r 320,136 192,110 c0
line wall_l_shade 96,32 24,128 c8
line wall_r_shade 224,32 296,128 c8
poly smoke_gap 262,8 320,0 320,46 262,54 mix:,0@0.55
rect gap_dark 292,10,28,28 mix:0,0@0.5
poly puerta_nave 30,56 74,47 74,106 30,117 mix:6,0@0.55 e0
line puerta_nave_p1 44,53 44,113 c0
line puerta_nave_p2 59,50 59,110 c0
dots puerta_nave_knob 66,84 66,85 c14
line door_lit 30,56 74,47 c12
poly crate_tip 158,104 196,96 203,116 165,125 mix:6,0@0.5 e0
poly crate_tip_in 166,107 192,101 197,113 171,120 mix:,0@0.5
rect c1 208,92,46,26 6 e0
line c1a 208,92 254,118 c0
line c1b 254,92 208,118 c0
rect c1shade 208,92,46,26 mix:,0@0.25
rect c2 214,66,36,26 6 e0
line c2a 214,66 250,92 c0
line c2b 250,66 214,92 c0
rect c2shade 214,66,36,26 mix:,0@0.2
rect c3 222,44,22,22 6 e0
line c3a 222,44 244,66 c0
line c3b 244,44 222,66 c0
line c2lit 214,66 214,92 c12
line c1lit 208,92 208,118 c12
line c3lit 222,44 222,66 c12
poly shadow_crates 196,118 268,112 292,124 240,133 190,130 mix:,0@0.7
poly shadow_door 22,117 84,106 96,118 30,129 mix:,0@0.7
ellipse fruit 148,124,4,3 12 e0
dots fruit_hi 146,122 c14
dots fruit_spill 262,124 272,127 252,128 268,131 c5
dots fruit_spill2 236,126 244,130 258,123 c12
line crate_edge_hi 208,92 254,92 c14
line smoke_stain 276,20 312,12 c8
dots wall_nails 60,70 120,44 236,52 286,80 c0`,
    cycles: [],
    loops: [
      {
        name: "the smoke",
        at: [272, 4],
        frames: [
          [
            "............",
            "......8.....",
            ".....8......",
            "...8........",
            "....8.......",
            "..8.........",
            "...7........",
            "..7.8.......",
            "...7........",
            "..7.........",
            ".7..........",
            ".77.........",
            "77..........",
            "77..........",
            "777.........",
            "7.7.........",
            "777.........",
            "............",
            "............",
            "............",
            "............",
            "............"
          ],
          [
            "............",
            ".....8......",
            "....8.......",
            "...8........",
            "..8.........",
            "...7........",
            "..7.8.......",
            "...7........",
            "..7.........",
            ".7..........",
            ".77.........",
            "77..........",
            "77..........",
            "777.........",
            "7.7.........",
            "777.........",
            "............",
            "............",
            "............",
            "............",
            "............",
            "............"
          ],
          [
            "............",
            "....8.......",
            "...8........",
            "..8.........",
            "...7........",
            "..7.8.......",
            "...7........",
            "..7.........",
            ".7..........",
            ".77.........",
            "77..........",
            "77..........",
            "777.........",
            "7.7.........",
            "777.........",
            "............",
            "............",
            "............",
            "............",
            "............",
            "............",
            "............"
          ],
          [
            "............",
            "...8........",
            "..8.........",
            "...7........",
            "..7.8.......",
            "...7........",
            "..7.........",
            ".7..........",
            ".77.........",
            "77..........",
            "77..........",
            "777.........",
            "7.7.........",
            "777.........",
            "............",
            "............",
            "............",
            "............",
            "............",
            "............",
            "............",
            "............"
          ],
          [
            "............",
            "..8.........",
            "...7........",
            "..7.8.......",
            "...7........",
            "..7.........",
            ".7..........",
            ".77.........",
            "77..........",
            "77..........",
            "777.........",
            "7.7.........",
            "777.........",
            "............",
            "............",
            "............",
            "............",
            "............",
            "............",
            "............",
            "............",
            "............"
          ],
          [
            "............",
            "...7........",
            "..7.8.......",
            "...7........",
            "..7.........",
            ".7..........",
            ".77.........",
            "77..........",
            "77..........",
            "777.........",
            "7.7.........",
            "777.........",
            "............",
            "............",
            "............",
            "............",
            "............",
            "............",
            "............",
            "............",
            "............",
            "............"
          ]
        ],
        style: "loop",
        ms: 280
      }
    ],
    overlays: []
  },
  nave_mercado: {
    version: 1,
    shot: "ember; the dark market hall with the shut north gate glowing faintly from the fire beyond; {puerta plaza}, {puerta carniceria}, {caja}, {eastern passage}; moves: the firelight through the gate cracks (the candlelight recipe: a flicker), the embers at the gate foot (the fire's embers recipe: a pingpong)",
    draw: `rect wall 0,0,320,84 fade:4,0/160,0/160,84
rect floor 0,84,320,52 fade:6,0/160,84/160,136
rect back_haze 60,0,200,40 mix:,4@0.3
rect east_way 268,36,52,58 0
poly east_way_arch 268,36 320,30 320,94 268,94 mix:6,0@0.6
rect puerta_plaza_frame 122,12,76,74 6 e0
rect puerta_plaza_panel 128,18,64,62 fade:4,0/160,18/160,80
line plank1 140,20 140,78 c0
line plank2 152,20 152,78 c0
line plank3 168,20 168,78 c0
line plank4 180,20 180,78 c0
line gate_crack1 146,22 146,76 c12
line gate_crack2 174,24 174,74 c12
line gate_seam_top 128,30 192,30 c0
line gate_seam_bot 128,52 192,52 c0
ellipse gate_glow 160,84,58,10 mix:,14@0.35
ellipse floor_glow 160,112,74,14 mix:,12@0.3
rect puerta_carniceria_frame 6,32,46,58 6 e0
rect puerta_carniceria_panel 12,38,34,46 fade:6,0/29,38/29,84
line puerta_carniceria_seam 29,40 29,82 c4
line carniceria_top 12,52 46,52 c0
rect counter1 56,92,84,22 6 e0
rect counter1_top 52,86,92,8 8
poly counter1_fruit 66,86 76,76 88,86 6
poly counter2_fruit 96,86 106,78 118,86 6
rect counter2 182,94,76,20 6 e0
rect counter2_top 178,88,84,8 8
rect crate1 34,110,26,18 6 e0
rect crate2 258,112,30,16 mix:6,0@0.5
ellipse bowl 224,100,12,5 8
rect caja 226,104,46,22 6 e0
rect caja_lid 222,96,54,10 5 e0
dots galletas 234,101 246,100 258,101 c14
dots smoke_a 148,16 162,12 176,15 c8
dots smoke_b 138,22 188,20 c5
dots embers_gate 142,80 154,81 166,80 178,81 c12
dots dust_a 120,50 200,58 160,38 96,64 c8
line counter_edge 56,100 140,100 c0
line counter2_edge 182,102 258,102 c0
rect pillar_l 100,8,12,80 fade:6,0/106,8/106,88
rect pillar_r 210,8,12,80 fade:6,0/216,8/216,88
dots crack_warm 146,34 146,58 174,40 174,62 c14`,
    cycles: [
      {
        name: "the firelight through the cracks",
        areas: ["gate_crack1", "gate_crack2", "crack_warm"],
        colors: [12, 4],
        style: "flicker",
        ms: [500, 1600]
      },
      {
        name: "the embers at the gate foot",
        areas: ["embers_gate"],
        colors: [12, 4, 14],
        style: "pingpong",
        scatter: true,
        ms: 300
      }
    ],
    loops: [],
    overlays: [{ object: "galleta", at: [242, 92] }]
  },
  carniceria: {
    version: 1,
    shot: "lamplight; a shuttered butcher's shop, empty hooks over an old counter and a half barrel of sour water under a bare bulb; {barril}, {agua estancada}, {cartel barril}; east a dark doorway back to the market hall; moves: the bulb's glow (the candlelight recipe: a flicker), the water's glints (the shimmer recipe: a pingpong)",
    draw: `rect wall 0,0,320,97 fade:6,0/80,10/290,55
rect floor 0,97,320,39 fade:6,0/115,97/250,136
line tile_h 0,64 320,64 c8
line tile_v1 26,50 26,64 c8
line tile_v2 64,48 64,64 c8
line tile_v3 102,52 102,64 c8
line tile_v4 140,49 140,64 c8
line tile_v5 178,51 178,64 c8
line tile_v6 216,49 216,64 c8
line tile_v7 254,52 254,64 c8
line tile_v8 292,50 292,64 c8
rect counter 0,84,76,13 6 e0
line counter_top 0,84 76,84 c14
poly stain_1 14,120 34,118 44,122 30,124 12,123 mix:4,0@0.6
ellipse stain_2 236,126,12,3 mix:4,0@0.6
line rail 10,26 128,22 c0
line hook_1 36,25 36,33 42,33 c0
line hook_2 62,24 62,32 68,32 c0
line hook_3 88,23 88,31 94,31 c0
line hook_4 114,22 114,30 120,30 c0
line cord 150,0 150,24 c0
ellipse bulb 150,29,5,6 14 e0
dots glow 132,32 168,32 150,44 126,20 174,20 138,18 162,18 c14
ellipse pool 148,114,62,9 mix:,14@0.22
rect door_dark 246,42,52,55 0
line door_hd 240,38 306,38 c6
line door_l 242,38 242,97 c6
line door_r 302,38 302,97 c6
line door_in 250,46 250,97 c8
poly barrel_body 118,80 186,80 190,124 114,124 6 e0
ellipse barrel_top 152,80,34,8 6 e0
line band_1 117,97 187,97 c0
line band_2 115,113 189,113 c0
line stave_1 134,82 132,123 c0
line stave_2 152,83 152,123 c0
line stave_3 170,82 172,123 c0
ellipse barrel_water 152,80,25,5 mix:2,0@0.45 e0
line gl_1 136,79 144,79 c14
line gl_2 158,81 166,81 c15
line gl_3 147,78 151,78 c14
poly cartel_paper 138,99 168,99 167,118 139,118 7 e0
dots cartel_nail 153,101 c0
line scr_1 144,106 162,106 c8
line scr_2 144,110 158,110 c8
line scr_3 144,114 161,114 c8
dots flyspecks 205,72 214,66 209,78 c0`,
    cycles: [
      {
        name: "the bulb's glow",
        areas: ["glow", "pool"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      },
      {
        name: "the water's glints",
        areas: ["gl_1", "gl_2", "gl_3"],
        colors: [15, 14, 6],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: [],
    overlays: [{ object: "cuchillo", at: [30, 68] }]
  },
  almacen: {
    version: 1,
    shot: "noon; a shuttered municipal warehouse, door open onto the bright plaza, empty shelves, a torn sack and dust in the sunbeam; {estante}; moves: the dust motes in the shaft (the dust recipe: a shimmer-like glint)",
    draw: `rect wall 0,0,320,92 fade:6,14/20,10/300,40
rect floor 0,92,320,44 6
rect floor_shade 0,92,150,44 mix:6,0@0.5
rect doorway 246,14,58,106 9
rect door_sky 246,14,58,40 11
rect door_sun 262,22,16,10 15
line door_horizon 246,54 304,54 c1
rect door_ground 246,56,58,64 12
rect door_edge_l 244,12,4,110 0
rect door_edge_t 244,10,64,4 0
rect door_edge_r 302,12,4,110 0
poly door_ajar 246,14 268,20 268,110 246,120 6
line door_ajar_edge 268,20 268,110 c0
poly light_pool 250,118 306,110 316,134 236,134 mix:,14@0.3
poly shaft 252,18 296,16 236,132 168,132 mix:,15@0.18
rect shelf_l_back 18,34,96,66 mix:6,0@0.6
rect upright_l1 18,30,6,74 6
rect upright_l2 66,30,6,74 6
rect upright_l3 108,30,6,74 6
rect plank_l1 14,52,100,5 6 e0
rect plank_l2 14,78,100,5 6 e0
rect shelf_m_back 140,40,88,60 mix:6,0@0.6
rect upright_m1 140,36,6,68 6
rect upright_m2 182,36,6,68 6
rect upright_m3 224,36,6,68 6
rect plank_m1 136,58,94,5 6 e0
rect plank_m2 136,86,94,5 6 e0
rect sack 36,96,26,14 8 e0
poly sack_tear 44,96 54,96 50,104 8
poly spill 50,108 74,112 52,116 7
dots spill_grain 56,112 62,114 68,113 c7
dots cobweb 20,32 30,34 24,40 c7
line shelf_notch 182,52 190,52 c0
dots dust_a 250,40 258,52 246,66 262,78 240,92 254,100 c6
dots dust_b 232,60 222,74 226,88 212,102 224,112 c6
dots dust_c 268,34 276,58 270,84 258,96 246,110 c6
line crack_wall 96,20 108,36 102,52 c0
line crack_wall2 96,20 84,30 c0
dots wall_stain 130,26 138,28 134,34 c6
ellipse dust_mote 282,30,3,2 15`,
    cycles: [
      {
        name: "the dust",
        areas: ["dust_a", "dust_b", "dust_c"],
        colors: [6, 6, 6, 14, 15],
        style: "pingpong",
        scatter: true,
        ms: 380
      }
    ],
    loops: [],
    overlays: [{ object: "agua_limpia", at: [158, 44] }]
  },
  plaza: {
    version: 1,
    shot: "noon; a Spanish plaza under a brutal sun with a dry stone fountain, shuttered buildings and smoke low on the horizon; {fuente}; {puerta almacen}; moves: nothing",
    draw: `rect sky 0,0,320,52 fade:9,15/160,0/160,52
ellipse sun 268,14,11,11 14
poly smoke_far 150,44 190,38 235,43 250,50 140,50 5
rect far_hills 0,48,320,8 mix:5,6@0.5
rect ground 0,56,320,80 12
rect ground_shade 0,96,320,40 mix:6,12@0.4
rect bld_left 0,26,78,66 6
rect bld_left_face 0,26,78,66 mix:6,0@0.25
rect bld_right 236,22,84,70 14
rect bld_right_face 236,22,84,70 mix:14,6@0.35
rect bld_mid 78,34,92,58 12
rect bld_mid_shade 150,34,20,58 mix:12,6@0.5
rect shutter_l1 12,44,12,16 mix:6,0@0.6
rect shutter_l2 34,44,12,16 mix:6,0@0.6
rect shutter_l3 56,44,12,16 mix:6,0@0.6
line shutter_l1_slats 13,50 23,50 c0
line shutter_l1_slats2 13,56 23,56 c0
line shutter_l2_slats 35,50 45,50 c0
line shutter_l3_slats 57,50 67,50 c0
rect shutter_m1 96,50,11,15 mix:12,6@0.6
rect shutter_m2 118,50,11,15 mix:12,6@0.6
rect shutter_m3 140,50,11,15 mix:12,6@0.6
line shutter_m1_slats 97,56 106,56 c6
line shutter_m2_slats 119,56 128,56 c6
rect shutter_r1 252,40,12,16 mix:6,0@0.55
rect shutter_r2 274,40,12,16 mix:6,0@0.55
rect shutter_r3 296,40,12,16 mix:6,0@0.55
line shutter_r1_slats 253,46 263,46 c0
line shutter_r2_slats 275,46 285,46 c0
poly puerta_almacen 96,86 96,58 128,58 128,86 6 e0
rect puerta_almacen_plank 108,58,4,28 mix:6,0@0.5
rect doorway_dark 100,62,24,24 mix:6,0@0.75
line door_lintel 92,56 132,56 c0
rect calle_east 300,58,20,64 mix:0,6@0.7
poly fuente_base 118,108 202,108 210,124 110,124 8 e0
poly fuente_rim 126,98 194,98 202,108 118,108 7 e0
ellipse fuente_basin 160,99,34,6 8
ellipse fuente_inner 160,98,26,4 6
rect fuente_pillar 150,72,20,28 7
poly fuente_pillar_shade 160,72 170,72 170,100 160,100 mix:7,0@0.4
ellipse fuente_top 160,70,16,5 8 e0
ellipse fuente_dry 160,70,9,3 6
poly fuente_crack 158,80 162,88 157,96 6
dots heat_shimmer 60,70 90,64 240,66 280,72 c7
dots plaza_stones 40,120 90,112 150,130 230,118 290,126 c6
rect shadow_fountain 118,124,92,6 mix:,0@0.7
rect shadow_bld_left 0,92,78,10 mix:,0@0.55
poly shadow_left_cast 20,96 130,124 40,124 0,98 mix:,0@0.6
line lit_edge_fountain 126,99 150,74 c12
line sun_glint_rim 150,67 168,67 c15`,
    cycles: [],
    loops: [],
    overlays: []
  },
  calle_mayor: {
    version: 1,
    shot: "noon; La Calle Mayor, empty and white under a brutal sun, shuttered houses both sides and smoke rising on the horizon; {humo}; moves: the smoke (the smoke recipe: a loop in place)",
    draw: `rect sky 0,0,320,58 fade:9,15/160,0/160,58
dots sun_glare 150,10 160,8 170,12 300,6 c15`,
    cycles: [],
    loops: [],
    overlays: []
  },
  punto_encuentro: {
    version: 1,
    shot: "noon; a white evacuation van and a volunteer waiting in a sun-struck lot with smoke on the horizon; {camioneta} {voluntaria}; moves: the fire glow on the horizon (the candle recipe: a flicker)",
    draw: `rect sky 0,0,320,66 fade:9,11/160,0/160,66
ellipse sun 262,18,13,13 15
dots sun_glints 252,12 272,26 266,9 c15
poly far_ridge 0,58 42,50 86,56 128,46 176,57 226,49 276,56 320,52 320,66 0,66 mix:8,6@0.55
poly smoke_far 96,30 132,18 176,28 214,14 246,34 236,50 150,52 106,46 mix:8,0@0.65
ellipse smoke_puff_a 146,30,26,12 mix:8,0@0.55
ellipse smoke_puff_b 205,26,34,14 mix:8,0@0.6
ellipse smoke_puff_c 250,38,22,10 mix:6,0@0.6
poly fire_glow 118,56 152,50 190,55 228,50 252,57 228,60 150,60 mix:12,4@0.35 e0
poly fire_core 150,56 176,52 204,56 184,59 162,59 12
poly fire_tip_a 168,53 174,46 180,54 12
poly fire_tip_b 196,54 201,47 207,55 14
rect ground 0,62,320,74 14
poly ground_shade 0,96 320,82 320,136 0,136 mix:14,6@0.35
poly road 96,136 138,68 186,68 258,136 mix:6,14@0.18
dots road_stones 132,108 158,116 190,104 224,122 146,126 205,92 c6
poly van_shadow 70,108 240,108 252,124 58,124 mix:,0@0.55
rect camioneta_body 78,66,132,42 mix:15,7@0.25 e0
poly camioneta_hood 210,84 226,90 226,108 210,108 mix:7,8@0.45 e0
rect camioneta_cab 150,54,64,54 mix:15,9@0.18 e0
poly camioneta_roof 146,54 220,54 210,44 158,44 mix:15,11@0.25 e0
poly camioneta_windshield 162,58 190,58 190,78 158,78 mix:1,8@0.25 e0
poly camioneta_sidewindow 198,58 212,58 208,78 198,78 mix:1,8@0.2 e0
rect camioneta_doorline 188,58,2,50 mix:7,0@0.7
rect camioneta_stripe 80,86,128,6 12
poly camioneta_dirt 82,100 208,100 208,108 82,108 mix:6,14@0.35
rect camioneta_bumper 204,102,22,6 7 e0
rect camioneta_light 219,94,5,5 14 e0
ellipse camioneta_wheel_a 108,108,13,13 0 e7
ellipse camioneta_wheel_b 188,108,13,13 0 e7
ellipse camioneta_hub_a 108,108,5,5 7
ellipse camioneta_hub_b 188,108,5,5 7
ellipse voluntaria_shadow 252,120,18,5 mix:,0@0.6
rect voluntaria_legs 244,94,6,24 1
rect voluntaria_leg2 256,94,6,24 mix:1,0@0.25
poly voluntaria_torso 238,62 266,62 270,98 234,98 10 e0
poly voluntaria_vest 242,64 262,64 264,88 240,88 14 e0
line voluntaria_arm_a 239,70 230,88 c10
line voluntaria_arm_b 265,70 276,86 c10
ellipse voluntaria_head 252,49,9,10 12 e0
poly voluntaria_hair 243,46 252,38 262,46 259,50 247,50 0
line voluntaria_bottle 277,84 281,94 c11
poly dead_tree 36,62 42,34 46,62 40,62 44,22 49,62 0
line dead_branch_a 44,36 28,26 c0
line dead_branch_b 45,44 60,34 c0
poly scrub_a 18,74 26,58 34,74 2 e0
poly scrub_b 284,76 292,60 302,76 10 e0
dots heat_sparks 160,52 178,49 205,53 226,54 c14
line fence_left 0,84 54,76 c6
line fence_right 262,78 320,88 c6`,
    cycles: [
      {
        name: "the fire glow",
        areas: ["fire_glow"],
        colors: [12, 4, 14],
        style: "flicker",
        ms: [700, 1800]
      }
    ],
    loops: [],
    overlays: []
  },
  patio_granja: {
    version: 1,
    shot: "noon; a sun-baked whitewashed courtyard of a dog breeder with a half-open sack of feed and the dog kennel at the back; {puerta casa}, {puerta caseta}, {caseta}, {saco pienso}; moves: the smoke of the fire far off (the shimmer recipe: a pingpong)",
    draw: `rect sky 0,0,320,48 fade:9,11/0,0/0,48
ellipse sun 42,13,8,8 15
poly far_hills 0,44 62,38 132,45 214,40 320,46 320,50 0,50 8
dots smoke_far 232,36 240,30 247,24 253,18 c8
rect wall 0,48,320,34 fade:15,7/0,48/0,82
line wall_top 0,48 320,48 c7
rect wall_shade 0,74,320,8 mix:7,0@0.3
rect ground 0,82,320,54 fade:12,6/0,82/0,136
rect wall_shadow 0,82,320,9 mix:,0@0.7
rect archw 6,54,26,27 0
rect archw_in 9,57,20,24 fade:11,15/18,57/18,81
poly archw_top 4,54 34,54 30,48 8,48 6 e0
poly puerta_casa_arch 138,82 138,56 160,46 182,56 182,82 6 e0
rect puerta_casa 146,58,28,24 6
line puerta_casa_plank1 153,60 153,80 c0
line puerta_casa_plank2 167,60 167,80 c0
rect puerta_casa_knob 169,71,2,2 14
rect doorstep 140,82,40,4 8
poly caseta_roof 224,46 298,46 308,62 214,62 4 e0
rect caseta 232,62,70,30 6 e0
rect caseta_side 284,62,18,30 mix:6,0@0.5
rect puerta_caseta 252,64,32,28 6 e0
line puerta_caseta_bar 252,73 284,73 c0
rect puerta_caseta_lock 264,73,8,7 8 e0
rect puerta_caseta_open 252,64,32,28 0
poly puerta_caseta_open_leaf 252,64 239,60 239,93 252,92 6 e0
line caseta_shadow 232,92 302,92 c0
poly saco_pienso 94,98 126,98 131,126 89,126 6 e0
line saco_pienso_tie 96,102 124,102 c0
dots saco_pienso_grain 104,99 112,97 120,100 c14
poly saco_pienso_open 94,98 126,98 131,126 89,126 6 e0
line saco_pienso_open_tie 96,102 124,102 c0
ellipse saco_pienso_open_mouth 110,99,15,4 0
dots saco_pienso_open_grain 103,99 111,98 119,100 c14
ellipse bowl 244,110,9,3 8 e0
dots stones 58,120 152,130 208,117 300,126 c8
line tuft_a 40,96 43,88 46,96 c2
line tuft_b 196,104 199,97 202,104 c2
line tuft_c 296,100 299,93 302,100 c2
line crack1 120,116 138,120 152,117 c6
line crack2 230,124 248,128 262,124 c6
dots grain_spill 100,130 108,132 116,129 124,132 c14`,
    cycles: [
      {
        name: "the smoke from the fire far off",
        areas: ["smoke_far"],
        colors: [8, 7],
        style: "pingpong",
        scatter: true,
        ms: 600
      }
    ],
    loops: [],
    overlays: []
  },
  casa_criador: {
    version: 1,
    shot: "noon; the breeder's low house, open and silent, table laid with a paper on it and the fan stopped; {mesa}, {hoja criador}, {ventilador}, {silla}, {ventana}; moves: nothing",
    draw: `rect wall_back 0,0,320,84 fade:14,6/0,0/0,84
rect wall_right 200,0,120,84 mix:14,6@0.4
rect floor 0,84,320,52 fade:6,0/0,84/0,136
rect window_glow 96,18,74,46 15
rect window_frame 96,18,74,46 11
rect window_inner 100,22,66,38 15
line mullion_v 133,22 133,60 c6
line mullion_h 100,41 166,41 c6
poly sunpatch 110,84 200,84 236,136 70,136 mix:,15@0.35
rect table 108,88,110,10 6 e0
rect table_leg_l 116,98,8,26 6 e0
rect table_leg_r 198,98,8,26 6 e0
rect cloth 104,82,118,9 12 e0
line cloth_hem 104,91 222,91 c4
ellipse plate_l 128,84,13,4 15 e0
ellipse plate_r 192,84,13,4 15 e0
poly hoja_criador 148,79 166,78 168,85 150,86 15 e0
line fan_rod 160,0 160,20 c0
ellipse fan_hub 160,23,5,4 8 e0
poly fan_blade_l 156,22 116,17 115,23 156,26 8 e0
poly fan_blade_r 164,22 204,17 205,23 164,26 8 e0
poly fan_blade_f 158,25 150,44 158,45 163,26 8 e0
poly chair_l 44,70 64,70 60,92 48,92 6 e0
rect chair_leg_l 46,92,6,22 6 e0
rect chair_leg_l2 56,92,6,22 6 e0
poly chair_r 258,72 278,72 274,93 262,93 6 e0
rect chair_r_leg 260,93,6,20 6 e0
rect chair_r_leg2 270,93,6,20 6 e0
ellipse pot 232,60,10,6 8 e0
rect shelf 236,44,56,5 6 e0
rect jar_a 244,32,9,12 5 e0
rect jar_b 262,34,8,10 2 e0
rect jar_c 278,30,10,14 12 e0
line doorway_dark 300,20 300,84 c0
rect doorway 302,22,16,62 0
dots dust 120,50 138,64 152,44 176,58 c15
dots floor_shade 20,120 90,128 260,120 300,128 c0`,
    cycles: [],
    loops: [],
    overlays: [{ object: "llave_candado", at: [152, 72] }]
  },
  caseta_perros: {
    version: 1,
    shot: "ember; una caseta de obra a oscuras con la perra y sus cachorros encadenados a la pared y el resplandor del incendio entrando por la puerta del oeste; {perra} {cadenas}; moves: el resplandor del incendio en el vano (the lamplight-style flicker), las brasas suspendidas en la puerta (the ember recipe: a pingpong), el rabo de la perra que golpea flojo (a loop)",
    draw: `rect wall 0,0,320,100 fade:12,0/55,25/310,95
rect floor 0,98,320,38 fade:6,0/170,98/170,136
rect roof 0,0,320,16 mix:6,0@0.55
line beam1 0,16 320,10 c0
line beam2 0,23 210,17 c0
rect doorway 4,26,48,84 fade:14,12/12,30/12,108
poly door_ground 4,88 52,88 52,110 4,110 14
rect door_lintel 0,18,60,9 6 e0
line door_post 52,24 52,112 c0
poly shaft 8,108 52,102 128,132 18,136 mix:,14@0.3
poly stain1 118,28 152,24 160,48 126,52 mix:6,0@0.5
poly stain2 236,18 268,22 262,40 232,36 mix:6,0@0.6
dots grime 92,18 176,32 246,52 138,64 288,30 c0
dots straw1 58,120 96,112 148,124 206,118 262,126 c6
dots straw2 74,126 128,118 236,124 292,120 c12
line chain_link1 234,54 226,62 c8
line chain_link2 226,62 218,70 c0
line chain_link3 218,70 210,77 c8
ellipse anchor_ring 236,51,4,4 8 e0
ellipse perra_body 198,88,46,17 mix:6,0@0.55 e0
poly perra_chest 158,72 178,70 182,104 160,106 6 e0
poly perra_head 136,56 166,54 173,80 142,83 6 e0
poly ear_near 145,55 151,41 157,55 6 e0
poly ear_far 156,54 163,43 168,55 mix:6,0@0.4
ellipse snout 138,72,6,4 6
poly leg_front 162,100 168,100 166,116 160,116 6
poly leg_hind 226,100 233,100 235,115 228,115 6
line tail_base 242,84 250,80 c6
ellipse cachorrito1 190,102,8,5 mix:6,0@0.4 e0
ellipse cachorrito2 214,104,7,5 6 e0
poly pup_head1 184,94 190,94 189,101 184,100 6
poly pup_head2 219,96 225,96 224,103 219,102 6
dots eye_glint 150,66 190,98 220,100 c12
rect straw_heap 60,124,44,6 mix:6,0@0.5
dots door_embers 14,58 24,76 34,50 18,92 28,66 c14
dots dust 110,84 150,58 250,70 200,40 c8`,
    cycles: [
      {
        name: "el resplandor del incendio",
        areas: ["doorway", "door_ground"],
        colors: [14, 12],
        style: "flicker",
        ms: [700, 2000]
      },
      {
        name: "las brasas en el vano",
        areas: ["door_embers"],
        colors: [14, 12, 4],
        style: "pingpong",
        scatter: true,
        ms: 300
      }
    ],
    loops: [
      {
        name: "el rabo de la perra",
        at: [244, 74],
        frames: [
          [
            "..................6.",
            ".................6..",
            "................6...",
            "...............6....",
            "..............6.....",
            ".............6......",
            "............6.......",
            "..........6.........",
            "....6...............",
            "....................",
            "....................",
            "....................",
            "....................",
            "...................."
          ],
          [
            "....................",
            "....................",
            "....................",
            "....................",
            ".................6..",
            "...............6....",
            ".............6......",
            "...........6........",
            ".........6..........",
            ".......6............",
            "....................",
            "....................",
            "....................",
            "...................."
          ],
          [
            "....................",
            "....................",
            "....................",
            "....................",
            "....................",
            "....................",
            "....................",
            "................6...",
            ".............6......",
            "..........6.........",
            "........6...........",
            ".....6..............",
            "....................",
            "...................."
          ]
        ],
        style: "pingpong",
        ms: 480
      }
    ],
    overlays: []
  }
};

export const endings = {
  tocar_perra: {
    version: 1,
    shot: "ember; a chained dog lunging at a fallen arm as smoke rolls through the caseta's doorway; moves: the firelight (the candlelight recipe: a flicker), the smoke (the smoke recipe: a loop)",
    draw: `rect backwall 0,0,320,100 fade:12,0/285,25/30,70
rect floor 0,96,320,40 mix:4,0@0.65
line floorshadow 0,98 320,98 c0
ellipse glow 268,62,34,46 mix:,12@0.45
poly doorway 236,16 300,16 300,116 236,116 0
rect doorfire 244,30,48,84 fade:14,4/268,112/268,28
poly doorframe_top 230,10 306,10 306,18 236,18 6 e0
rect post_l 230,18,8,100 6 e0
rect post_r 296,18,8,100 6 e0
line litpost 231,20 231,114 c12
line emberline 246,112 292,112 c14
dots embers 252,108 264,112 278,107 288,111 c14
ellipse glowpool 200,120,90,10 mix:,14@0.3
poly dog_body 108,74 178,66 192,94 178,114 114,114 98,94 0 e0
poly dog_haunch 150,58 190,72 192,98 168,112 146,100 0
poly dog_chest 82,60 116,64 122,90 98,100 74,90 0
poly ear_a 88,44 100,62 78,58 0
poly ear_b 110,46 118,64 96,60 0
poly jaw_top 58,72 88,68 88,79 58,82 0
poly jaw_low 58,93 88,88 88,95 58,99 0
line dog_back 116,66 176,58 c12
line dog_flank 186,74 190,96 c12
line dog_cheek 84,62 74,76 c12
dots teye 92,70 c15
dots teeth 62,81 62,91 70,80 c15
rect leg_front_a 104,100,7,18 0
rect leg_front_b 122,100,7,18 0
rect leg_hind 158,102,10,16 0
poly tail 188,70 206,52 210,56 194,76 0
poly collar 96,84 112,88 111,93 95,89 4
line chain_a 104,88 60,44 c7
line chain_b 104,88 150,26 c7
line chain_c 104,88 210,40 c8
line anchor_post_l 56,40 66,48 c6
line anchor_top 146,22 156,30 c6
rect arm 30,96,52,11 mix:12,4@0.6 e0
poly hand 76,92 92,95 92,104 76,105 0
poly torso 8,110 66,108 74,128 4,130 mix:6,0@0.4 e0
poly leg_a 58,120 96,126 95,134 56,128 mix:6,0@0.4 e0
poly leg_b 40,124 26,134 36,136 52,128 mix:6,0@0.4 e0
ellipse fallen_head 14,112,7,6 mix:6,0@0.4 e0
line litarm 32,97 78,93 c12
dots dust 150,30 190,44 120,34 c4
line wallcrack 40,20 62,38 54,52 c0
line beam 200,10 226,30 c6
dots pawprints 150,122 168,126 132,127 c0`,
    cycles: [
      {
        name: "the firelight",
        areas: ["glowpool", "doorfire", "emberline"],
        colors: [14, 12, 4],
        style: "flicker",
        ms: [500, 1600]
      },
      {
        name: "the embers",
        areas: ["embers"],
        colors: [14, 12, 4],
        style: "pingpong",
        scatter: true,
        ms: 300
      }
    ],
    loops: [
      {
        name: "the smoke",
        at: [242, 0],
        frames: [
          [
            "......7.......",
            ".....77.......",
            "......7.......",
            ".......7......",
            "......77......",
            ".....7........",
            "......7.......",
            ".....77.......",
            "....7.........",
            ".....8........",
            "....8.........",
            ".....8........",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            ".............."
          ],
          [
            "..............",
            ".....7........",
            "......7.......",
            ".....77.......",
            "......7.......",
            ".......7......",
            "......77......",
            ".....7........",
            "......7.......",
            ".....77.......",
            "....7.........",
            "....8.........",
            ".....8........",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            ".............."
          ],
          [
            "..............",
            "..............",
            ".....7........",
            "......7.......",
            "......7.......",
            ".....77.......",
            "......7.......",
            ".......7......",
            "......77......",
            ".....7........",
            "......8.......",
            ".....77.......",
            "....7.........",
            ".....8........",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            ".............."
          ],
          [
            "..............",
            "..............",
            "..............",
            ".7............",
            "......7.......",
            "......7.......",
            ".....77.......",
            "......7.......",
            ".......7......",
            "......77......",
            ".....7........",
            ".....8........",
            "......7.......",
            "....8.........",
            ".....8........",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            ".............."
          ],
          [
            "..............",
            "..............",
            "..............",
            "..............",
            ".7............",
            "......7.......",
            "......7.......",
            ".....77.......",
            "......7.......",
            ".......7......",
            "......77......",
            ".....7........",
            ".....8........",
            "..............",
            "....8.........",
            ".....8........",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            ".............."
          ],
          [
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            ".7............",
            "......7.......",
            "......7.......",
            ".....77.......",
            "......7.......",
            ".......7......",
            "......77......",
            ".....7........",
            ".....8........",
            "..............",
            "....8.........",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            "..............",
            ".............."
          ]
        ],
        style: "loop",
        ms: 280
      }
    ]
  },
  beber_agua: {
    version: 1,
    shot: "ember; a fallen figure on the butcher shop floor beside a tipped water barrel, empty hooks above, a handwritten sign nailed to the wall, firelight through the doorway; moves: the doorway fire (the candle recipe: a flicker), the fire's embers (the firelight recipe: embers)",
    draw: `rect back_wall 0,0,320,136 6
rect wall_dark 0,0,320,136 mix:6,0@0.35
rect floor 0,96,320,40 fade:6,0/160,96/160,136
rect flame_zone 118,28,84,74 4
poly door_glow 118,30 202,30 210,102 110,102 12
poly door_glow_in 132,42 188,42 194,100 126,100 14
rect door_lintel 112,18,96,12 6
rect hook_rail 20,22,90,4 0
line hook1 34,26 34,36 c0
line hook2 60,26 60,40 c0
line hook3 88,26 88,34 c0
ellipse hook1_curve 34,38,3,3 mix:6,0@0.6
ellipse hook2_curve 60,42,3,3 mix:6,0@0.6
ellipse hook3_curve 88,36,3,3 mix:6,0@0.6
rect counter 216,64,84,34 6 e0
poly counter_top 212,58 304,58 308,66 212,66 12
rect counter_front 220,66,76,28 mix:6,0@0.4
poly sign_board 228,26 276,24 278,50 230,52 7 e0
line sign_nail 252,25 252,29 c0
line sign_line1 236,33 268,31 c6
line sign_line2 236,40 266,38 c6
line sign_line3 236,46 256,45 c6
poly barrel 26,66 62,66 58,102 30,102 6 e0
rect barrel_band1 27,74,34,4 8
rect barrel_band2 29,88,30,4 8
ellipse barrel_mouth 44,66,18,4 0
poly spill 62,100 96,104 120,112 70,110 9
dots spill_dots 78,105 92,107 106,110 c11
poly body 128,96 176,94 206,108 208,120 140,122 118,112 12
poly head 118,92 136,88 142,108 124,112 12
poly arm 160,96 196,112 192,118 156,102 12
poly leg 150,116 196,118 194,126 148,124 12
dots fall_embers 130,116 152,120 180,114 c14
rect door_black 150,44,16,54 0
poly flame_a 138,88 146,62 154,88 4
poly flame_b 156,88 166,52 176,88 12
poly flame_c 172,88 180,66 188,88 4
dots tip_l 146,62 148,58 c12
dots tip_r 166,52 163,48 c12
dots ember_base 142,88 156,88 170,88 c12`,
    cycles: [
      {
        name: "the doorway fire",
        areas: ["tip_l", "tip_r", "flame_b"],
        colors: [12, 14, 4],
        style: "flicker",
        ms: [500, 1500]
      },
      {
        name: "the fire's embers",
        areas: ["ember_base"],
        colors: [12, 4, 14],
        style: "pingpong",
        scatter: true,
        ms: 300
      },
      {
        name: "the light on the fall",
        areas: ["body", "leg"],
        colors: [12, 6],
        style: "flicker",
        ms: [700, 2100]
      }
    ],
    loops: []
  },
  subir_camioneta: {
    version: 1,
    shot: "goldenhour; a white evacuation pickup with a bitch and her pups in the bed, a volunteer closing the door, fire glow behind the village; moves: the fire's glow (the candlelight recipe: a flicker), the dog's tail (a small loop)",
    draw: `rect sky 0,0,320,64 fade:5,12/160,0/160,64
ellipse sun 66,50,13,13 14
ellipse sun_glow 66,50,24,17 mix:,14@0.35
poly hills 0,60 58,46 112,58 168,48 238,62 320,56 320,70 0,70 mix:6,0@0.6
poly village 196,62 204,48 210,62 218,52 226,62 236,46 244,62 254,54 262,62 0
ellipse fire_glow 232,60,30,8 12
rect ground 0,64,320,72 fade:6,0/160,64/160,136
poly track 60,136 148,102 210,102 300,136 8
ellipse shadow 160,118,92,9 mix:,0@0.7
ellipse wheel_back 122,110,10,10 0
ellipse wheel_front 212,110,10,10 0
dots hubs 122,110 212,110 c7
poly dog_body 104,84 126,84 129,97 101,97 0
ellipse dog_head 131,80,5,5 0
poly dog_ear 128,76 131,71 133,77 0
ellipse pup_one 143,93,3,3 0
ellipse pup_two 152,94,3,3 0
rect bed 92,90,66,16 15 e0
rect chassis 92,102,152,10 15 e0
poly cab 148,64 194,64 210,88 210,102 148,102 15 e0
poly hood 210,86 240,92 240,102 210,102 15 e0
poly window 156,70 190,70 201,87 156,87 1
line roof_glint 152,65 190,65 c14
rect lamp 236,94,4,4 14
line door_seam 198,72 198,100 c0
line handle 202,88 206,88 c0
line bumper 244,100 252,100 c7
poly vol_body 250,68 266,68 268,102 248,102 1 e0
ellipse vol_head 258,61,4,5 1 e0
line vol_arm 250,74 238,84 c1
ellipse vol_cap 258,57,5,2 6
poly smoke_a 226,44 232,32 229,22 mix:8,0@0.5
poly smoke_b 238,40 244,28 241,18 mix:8,0@0.5
dots embers 224,56 236,53 246,57 c12
dots dust 40,120 150,124 280,128 c12`,
    cycles: [
      {
        name: "the fire's glow",
        areas: ["fire_glow"],
        colors: [12, 4],
        style: "flicker",
        ms: [500, 1600]
      }
    ],
    loops: [
      {
        name: "the dog's tail",
        at: [96, 74],
        frames: [
          ["0.......", "00......", ".00.....", "..00....", "...00..."],
          ["........", "........", "0.......", "00......", ".000...."]
        ],
        style: "pingpong",
        ms: 300
      }
    ]
  },
  died: {
    version: 1,
    shot: "ember; a fallen person bitten by the penned dog as smoke rolls in from the burning doorway of the works shed; moves: the firelight's flicker (the firelight recipe: a flicker), the embers (the firelight recipe: a pingpong)",
    draw: `rect wall 0,0,320,90 fade:12,0/300,30/30,40
rect floor 0,90,320,46 mix:4,0@0.55
rect doorway 234,12,86,124 fade:14,4/277,16/277,132
rect lintel 230,8,94,8 0
poly smoke_hi 240,30 268,26 288,40 296,58 250,54 236,44 mix:0,4@0.6 e0
poly smoke_mid 246,52 276,50 300,66 306,86 258,80 242,68 0
poly smoke_low 250,74 284,72 308,92 312,112 262,102 248,90 0
ellipse glow_floor 205,116,78,15 mix:,14@0.3
rect chain_post 176,96,4,26 6
line chain_a 178,100 166,112 c8
line chain_b 166,112 158,122 c8
ellipse shadow_p 118,124,66,7 mix:,0@0.7
ellipse shadow_d 210,122,44,7 mix:,0@0.7
poly leg_far 128,96 150,74 162,80 146,106 0
ellipse knee_far 156,77,6,6 0 e12
poly leg_near 140,102 176,88 184,98 152,118 0
ellipse knee_near 178,93,6,6 0 e12
poly torso 88,98 138,92 152,112 104,124 0
poly arm_out 132,104 186,100 190,110 140,116 0
poly hand 184,99 196,101 196,111 186,111 0
ellipse head 74,110,8,8 0
line rim_back 96,98 142,92 c12
line rim_arm 150,105 188,101 c12
dots pup_one 34,124 40,124 c0
dots pup_two 48,126 54,126 c0
dots pup_eyes 36,122 50,124 c14
poly dog_body 186,74 232,70 244,88 238,104 200,106 182,94 0
poly dog_chest 226,80 244,82 248,100 232,102 0
poly dog_neck 226,58 246,60 250,82 230,82 0
poly dog_head 224,46 250,48 256,62 246,72 226,68 0
poly dog_ear 228,46 234,32 242,48 0
poly dog_ear2 242,46 252,34 254,50 0
poly dog_jaw 246,64 262,68 248,76 0
line fang 254,68 258,72 c15
poly dog_leg1 194,100 200,100 198,120 192,120 0
poly dog_leg2 210,102 216,102 218,122 212,122 0
poly dog_leg3 230,100 236,100 234,120 228,120 0
line rim_dog 188,76 230,72 c14
line rim_head 228,48 250,50 c14
line tail 184,78 172,66 c0
line tail_lit 176,72 172,66 c12
line chain_collar 232,84 214,110 c7
line door_edge 234,12 234,132 c0
line door_edge2 320,12 320,132 c0
ellipse light_pool 280,120,40,10 mix:,14@0.35
dots embers 244,128 258,130 272,126 288,129 300,127 c12
dots sparks 262,40 278,34 268,52 c14
line smoke_thread 268,20 276,14 c0
ellipse lamp_halo 277,60,34,44 mix:,14@0.25`,
    cycles: [
      {
        name: "the firelight",
        areas: ["glow_floor", "light_pool", "lamp_halo", "rim_back", "rim_arm", "rim_dog", "rim_head"],
        colors: [14, 4],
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
      }
    ],
    loops: []
  }
};

export const cover = {
  shot: "the dwarf; ember palette; a small bitch with her pups before the huge shut market hall under a burning sky; will the market give them up?; moves: the embers (the fire recipe: ember scatter), the fire glow (the firelight recipe: a flicker), the smoke over the roof (the smoke recipe: a loop)",
  draw: `rect sky 0,120,480,165 fade:4,12/240,120/240,285
ellipse sun 240,272,64,26 14
ellipse glow 240,272,120,42 mix:,14@0.3
poly ridge 0,272 90,244 170,266 250,240 340,262 430,246 480,268 480,300 0,300 mix:,0@0.55
rect hall 70,250,340,182 0
poly gable 146,250 240,204 334,250 0
rect tower 224,182,32,64 0
line roofline 148,250 240,205 332,250 c14
line toweredge 224,184 256,184 c14
poly doorarch 196,432 196,336 240,304 284,336 284,432 0
rect door 200,340,80,92 mix:4,0@0.55
rect win_l 116,300,18,16 mix:4,0@0.6
rect win_r 346,300,18,16 mix:4,0@0.6
line winbar_l 116,308 134,308 c0
line winbar_r 346,308 364,308 c0
dots attic 236,214 244,214 240,222 c0
rect ground 0,428,480,42 mix:6,0@0.55
line curb 0,428 480,428 c0
ellipse dog_body 238,444,26,11 0 e12
poly dog_head 214,446 208,424 220,420 226,434 0 e12
ellipse dog_ear 212,418,3,5 0
poly dog_snout 206,428 214,428 210,436 0
rect leg_1 220,450,5,14 0
rect leg_2 232,452,5,12 0
rect leg_3 248,452,5,12 0
rect leg_4 258,450,5,13 0
line dog_tail 262,442 274,432 276,424 c0
line taiprim 262,440 273,431 c12
ellipse pup_1 288,452,6,5 0 e12
ellipse pup_2 190,454,6,5 0 e12
ellipse pup_3 262,456,5,4 0 e12
dots embers 96,206 148,178 206,158 300,176 356,204 396,224 262,150 130,224 340,152 176,196 c14`,
  cycles: [
    {
      name: "the embers",
      areas: ["embers"],
      colors: [14, 12, 4],
      style: "pingpong",
      scatter: true,
      ms: 300
    },
    { name: "the fire glow", areas: ["sun"], colors: [14, 12], style: "flicker", ms: [700, 2200] }
  ],
  loops: [
    {
      name: "the smoke",
      at: [228, 152],
      frames: [
        [
          "............",
          "....88......",
          "...8..8.....",
          "....8.......",
          "...8....8...",
          ".....8......",
          "..8..8......",
          "...8........",
          "....8....7..",
          ".....8......",
          "...7.8......",
          "....7.......",
          ".....7..7...",
          "...7.7......",
          "....7.......",
          "...77.......",
          "....7.......",
          "....7......."
        ],
        [
          "............",
          ".....88.....",
          "....8.......",
          "...8..8.....",
          "....8.......",
          ".....8..8...",
          "....8.......",
          "..8..8......",
          "....8.......",
          ".....8..7...",
          "....7.......",
          "...7.8......",
          "....7.......",
          ".....7..7...",
          "...7.7......",
          "....7.......",
          "...77.......",
          "....7......."
        ],
        [
          "............",
          "....88......",
          "...8........",
          "....8..8....",
          "...8........",
          "....8.......",
          ".....8..8...",
          "....8.......",
          "..8..8......",
          "....8.......",
          ".....8..7...",
          "....7.......",
          "...7.8......",
          "....7.......",
          ".....7..7...",
          "...7.7......",
          "....7.......",
          "...77......."
        ],
        [
          "............",
          "...88.......",
          "..8..8......",
          "....8.......",
          "...8....8...",
          "....8.......",
          ".....8......",
          "....8..8....",
          "...8........",
          "....8.......",
          ".....8..7...",
          "....7.......",
          "...7.8......",
          "....7.......",
          ".....7..7...",
          "...7.7......",
          "....7.......",
          "...77......."
        ],
        [
          "............",
          "....88......",
          ".....8......",
          "...8..8.....",
          "....8.......",
          "...8....8...",
          "....8.......",
          ".....8......",
          "....8..8....",
          "...8........",
          "....8.......",
          ".....8..7...",
          "....7.......",
          "...7.8......",
          "....7.......",
          ".....7..7...",
          "...7.7......",
          "....7......."
        ],
        [
          "............",
          ".....88.....",
          "....8.......",
          ".....8..8...",
          "...8..8.....",
          "....8.......",
          "...8....8...",
          "....8.......",
          ".....8......",
          "....8..8....",
          "...8........",
          "....8.......",
          ".....8..7...",
          "....7.......",
          "...7.8......",
          "....7.......",
          ".....7..7...",
          "...7.7......"
        ]
      ],
      style: "loop",
      ms: 280
    }
  ],
  titleAt: "top"
};

export const boxart = {
  shot: "the dwarf; ember palette; a tiny figure and a dog before the huge shuttered market under a white-hot sky as fire glows on the ridge; what is inside, and will they get out before the smoke?",
  draw: `rect sky 0,0,480,150 fade:14,4/240,0/240,150
ellipse sun 240,128,74,34 14
ellipse sunglow 240,128,110,52 mix:,14@0.35
poly ridge_l 0,150 60,118 120,142 180,124 240,150 0,150 mix:4,0@0.55
poly ridge_r 240,150 320,120 400,138 480,110 480,150 240,150 mix:0,4@0.6
ellipse fireglow 430,132,60,44 mix:14,4@0.5
dots embers 392,120 420,104 448,126 470,98 372,132 436,86 c14
rect ground 0,148,480,158 fade:6,0/240,150/240,306
rect market 92,84,296,178 mix:6,0@0.35
poly roof 78,86 240,38 402,86 6 e0
poly roof_lit 240,38 402,86 372,86 240,44 mix:12,6@0.5
rect sign_board 188,96,104,22 mix:6,0@0.15 e0
ellipse lamp_dot 240,107,5,3 14
rect shutter 186,132,108,130 mix:8,0@0.45
line slat_1 188,146 292,146 c0
line slat_2 188,158 292,158 c0
line slat_3 188,170 292,170 c0
line slat_4 188,182 292,182 c0
line slat_5 188,194 292,194 c0
line slat_6 188,206 292,206 c0
line slat_7 188,218 292,218 c0
line slat_8 188,230 292,230 c0
line slat_9 188,242 292,242 c0
rect door_side 118,150,44,110 mix:6,0@0.6 e0
rect door_side2 320,150,44,110 mix:6,0@0.6 e0
rect crate_a 128,236,22,18 mix:6,0@0.2 e0
rect crate_b 336,244,26,16 mix:6,0@0.2 e0
ellipse smoke_1 330,64,46,20 mix:0,4@0.55
ellipse smoke_2 380,36,40,17 mix:0,6@0.6
ellipse smoke_3 268,46,34,14 mix:0,4@0.65
ellipse smoke_4 428,20,34,15 mix:0,0@0.7
ellipse smoke_dark 240,84,30,12 mix:0,4@0.7
poly flame_1 396,92 404,66 412,88 420,60 428,90 414,86 0 e0
poly flame_2 400,90 406,74 413,88 421,70 425,89 12
ellipse figure_head 232,196,6,7 0
poly figure_body 222,204 242,204 246,238 218,238 0
poly figure_leg_l 220,236 230,236 227,268 216,268 0
poly figure_leg_r 234,236 244,236 248,268 238,268 0
line figure_arm_l 224,208 210,232 c0
line figure_arm_r 240,208 254,230 c0
line figure_rim 243,205 247,236 c14
dots figure_glint 247,212 248,222 249,231 c14
ellipse dog_body 282,252,11,6 0
ellipse dog_head 293,244,5,5 0
poly dog_ear 291,240 294,234 297,240 0
line dog_leg_1 274,256 274,268 c0
line dog_leg_2 282,257 282,268 c0
line dog_leg_3 290,256 290,268 c0
line dog_tail 271,250 264,242 c0
line dog_rim 289,241 296,244 c14
line shadow_fig 214,270 268,270 c0
rect heat_haze 0,120,480,30 mix:14,@0.18
dots birds 120,60 150,44 348,74 c0
dots far_lights 60,142 430,140 c14
rect front_shade 0,282,480,24 mix:0,6@0.55
rect cleared_bottom_band 0,305,480,95 bg`,
  titleAt: "bottom"
};

// The colour the cover and the box art stand on, as the world states it (BRIEF.md §7); a world that states none has none: the game measures it from the rooms.
export const bg = 6;
