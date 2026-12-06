// Pictures for "Lote Nueve" (shared by the world's languages): one per room (12) and one per ending (2), as the world's AI drew them in the short notation
// (BRIEF.md §7); the poster of its page (cover) and its box art. Written by tools/world.mjs add from the hand-in.

export default {
  caseta: {
    version: 1,
    shot: "lamplight; the inside of a small mountain-station hut at night, shut door north, a wall calendar and a low lamp; {puerta caseta}, {puerta caseta open}, {bote aceite}, {radio}; moves: the lamp flame gutters",
    draw: `rect wall 0,0,320,92 6
line plank1 0,18 320,18 c0
line plank2 0,38 320,38 c0
line plank3 0,58 320,58 c0
line plank4 0,78 320,78 c0
line vplank1 44,0 44,92 c0
line vplank2 96,0 96,92 c0
line vplank3 226,0 226,92 c0
line vplank4 282,0 282,92 c0
rect baseboard 0,84,320,8 0
rect floor 0,92,320,44 6
poly floor_far 0,92 320,92 320,102 0,102 6
poly floor_mid 0,102 320,102 320,116 0,116 0
poly floor_near 0,116 320,116 320,136 0,136 6
line floorboard1 0,110 320,110 c0
line floorboard2 0,124 320,124 c0
line floorgrain1 30,98 90,98 c0
line floorgrain2 150,105 230,105 c0
line floorgrain3 60,130 160,130 c0
rect light_pool 120,104,90,26 mix:14,6@0.5
rect doorway 136,26,52,66 0
poly door_lintel 130,22 194,22 190,30 134,30 8
rect puerta_caseta 140,30,44,62 6 e0
rect puerta_caseta_panel_top 145,36,34,24 8
rect puerta_caseta_panel_bot 145,64,34,22 6
line puerta_caseta_grain 152,42 172,42 c0
line puerta_caseta_grain2 152,52 168,52 c0
line puerta_caseta_rivet 150,33 150,33 c14
ellipse puerta_caseta_knob 179,63,2,2 14
rect puerta_caseta_open 140,30,44,62 0
poly puerta_caseta_open_door 140,30 118,40 118,92 140,92 6 e0
poly puerta_caseta_open_door_in 124,44 136,38 136,86 124,84 8
ellipse puerta_caseta_open_knob 130,64,2,2 14
poly open_dark_edge 184,30 188,34 188,88 184,92 8
rect calendar 54,32,28,34 15 e0
rect calendar_top 54,32,28,7 4
line calendar_ring1 62,28 62,34 c0
line calendar_ring2 74,28 74,34 c0
line calendar_x1 60,46 66,52 c4
line calendar_x2 66,46 60,52 c4
line calendar_x3 72,46 78,52 c4
line calendar_x4 78,46 72,52 c4
line calendar_x5 60,56 66,62 c4
line calendar_x6 66,56 60,62 c4
line calendar_mark1 72,58 79,58 c4
line calendar_mark2 60,63 79,63 c0
line cord 160,0 160,14 c0
poly shade 146,14 174,14 180,26 140,26 8 e0
rect lamp_glow 148,26,24,6 14
ellipse bulb 160,28,4,3 14
dots dust 120,44 200,36 96,60 224,52 c7
rect shelf 30,66,54,5 8
rect shelf_bracket1 36,71,4,8 0
rect shelf_bracket2 74,71,4,8 0
rect crate 214,74,66,20 8 e0
line crate_plank 214,84 280,84 c0
line crate_brace1 220,78 236,90 c0
line crate_brace2 268,78 250,90 c0
rect stool_leg1 96,112,5,20 0
rect stool_leg2 118,112,5,20 0
rect stool_seat 90,106,38,7 6 e0
poly cast_shadow 92,132 130,132 146,136 76,136 0
line cobweb1 0,0 30,22 c8
line cobweb2 0,10 26,22 c8
line cobweb3 8,0 26,18 c8
line hang_nail 160,14 160,14 c0`,
    cycles: [
      {
        name: "lamplight",
        areas: ["lamp_glow", "bulb", "light_pool"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      }
    ],
    overlays: [{ object: "radio", at: [238, 58] }, { object: "bote_aceite", at: [102, 90] }]
  },
  patio: {
    version: 1,
    shot: "moonlight; a dry patio under the moon before a dead space station, with {carretilla} and {caja lote}; moves: nothing",
    draw: `rect sky 0,0,320,54 0
rect horizon_band 0,44,320,10 1
dots stars 20,10 48,22 74,6 110,14 150,8 196,18 236,6 268,12 300,20 c15
dots stars2 36,28 132,24 224,26 286,26 c9
ellipse moon 262,16,10,10 15
ellipse moon_shade 258,14,3,3 9
rect far_wall 0,54,320,26 1 e0
rect far_wall_top 0,54,320,3 9
rect control_hut 120,40,56,16 0
rect control_hut_roof 116,38,64,3 1
rect control_hut_lit 138,46,10,6 mix:15,1@0.5
rect almacen 8,36,66,20 0
rect almacen_roof 4,33,74,4 1
rect almacen_door 34,44,14,12 0
rect almacen_door_edge 34,44,14,2 1
rect subastas 236,34,74,22 0
rect subastas_roof 232,31,82,4 1
rect subastas_door 268,44,16,12 1
poly gable_left 8,36 41,22 74,36 0
poly gable_right 236,34 273,20 310,34 0
rect ground_far 0,64,320,16 1
rect ground_mid 0,80,320,24 0
rect ground_near 0,104,320,32 0
rect puddle_dry 60,96,44,7 1 e0
rect puddle_dry2 74,98,18,3 9
rect puddle_dry3 140,116,30,6 1
dots puddle_crack 146,117 152,119 158,117 c9
poly weeds1 28,108 31,98 34,108 0
poly weeds2 34,108 38,100 41,108 0
poly weeds3 224,100 227,91 230,100 0
poly weeds4 230,100 234,93 237,100 0
poly weeds5 96,124 99,115 102,124 0
line crack1 120,88 146,92 c1
line crack2 118,92 150,96 c1
line crack3 200,124 236,120 c1
rect caseta_back 150,128,40,8 1
rect post_west 96,66,6,26 0
rect post_east 218,66,6,26 0
rect lintel 96,62,128,5 1
rect bell 154,57,10,6 6 e0
line bell_rope 159,63 159,70 c0
poly carretilla_body 40,108 84,102 88,112 44,118 6 e0
poly carretilla_tray 42,106 82,100 86,106 46,112 6
rect carretilla_leg 46,116,4,8 0
rect carretilla_leg2 76,112,4,8 0
line carretilla_handle 84,102 96,92 c6
line carretilla_handle2 88,108 100,98 c6
ellipse carretilla_shadow 60,126,40,4 0
rect caja_lote 182,96,26,16 6 e0
rect caja_lote_lid 182,96,26,5 14
line caja_lote_band 195,96 195,112 c0
dots caja_lote_nail 185,99 204,99 185,108 204,108 c0
ellipse caja_lote_shadow 195,114,18,3 0
poly caja_lote_open_panel 208,88 210,110 214,110 212,86 6 e0
rect caja_lote_open_inner 182,96,26,16 0 e0
rect caja_lote_open_lid 182,90,26,5 14 e0
line floor_plank1 8,132 312,132 c1
dots pebbles 52,84 108,100 170,84 250,112 132,128 286,84 c8`,
    cycles: [],
    overlays: [{ object: "rueda_recambio", at: [128, 112] }]
  },
  almacen: {
    version: 1,
    shot: "lamplight; a dusty station warehouse at night lit by one hanging lamp; {puerta archivo}, {caja lote}, {carretilla}; portable things carried off-screen; moves: lamp flame flickers",
    draw: `rect back_wall 0,0,320,84 6
rect back_wall_top 0,0,320,10 0
rect floor 0,84,320,52 6
rect floor_band 0,84,320,8 0
rect floor_mid 0,104,320,14 mix:6,0@0.5
rect floor_near 0,122,320,14 0
poly wall_shade_l 0,10 60,10 40,84 0,84 0
poly wall_shade_r 320,10 260,10 288,84 320,84 0
rect door_frame 138,18,46,66 0
rect puerta_archivo 142,22,38,62 6
line puerta_archivo_plank1 150,26 150,80 c0
line puerta_archivo_plank2 161,26 161,80 c0
line puerta_archivo_plank3 172,26 172,80 c0
rect puerta_archivo_panel 146,30,12,18 0
rect puerta_archivo_panel_b 164,30,12,18 0
rect puerta_archivo_panel_c 146,54,12,20 0
rect puerta_archivo_panel_d 164,54,12,20 0
rect puerta_archivo_handle 172,52,4,3 14
rect puerta_archivo_open 142,22,38,62 0
poly puerta_archivo_open_door 142,22 118,30 118,88 142,84 6
rect door_dark 150,30,26,48 0
rect lamp_cord 158,0,2,16 0
poly lamp_shade 146,16 172,16 178,26 140,26 0
rect lamp_bulb 154,26,10,5 14
ellipse lamp_glow 159,34,34,10 mix:14,6@0.5
rect lit_floor 108,96,100,20 mix:14,6@0.5
rect lit_wall_band 120,40,80,6 14
poly shadow_left 0,84 120,84 60,136 0,136 0
poly shadow_right 320,84 210,84 280,136 320,136 0
rect crate_big 18,44,52,40 6
line crate_big_a 18,58 70,58 c0
line crate_big_b 18,72 70,72 c0
line crate_big_v 44,44 44,84 c0
rect crate_big_top 18,44,52,6 14
rect crate_stack 26,18,36,26 6
line crate_stack_a 26,31 62,31 c0
line crate_stack_v 44,18 44,44 c0
rect crate_stack_top 26,18,36,5 14
rect caja_lote 236,52,56,32 6
line caja_lote_a 236,63 292,63 c0
line caja_lote_b 236,74 292,74 c0
line caja_lote_v 264,52 264,84 c0
rect caja_lote_top 236,52,56,5 12
rect caja_lote_mark 258,66,12,7 5
rect caja_lote_open 236,52,56,32 0
rect caja_lote_open_lid 236,30,56,10 6
line caja_lote_open_a 240,66 288,66 c12
rect crate_right 296,22,20,62 6
line crate_right_a 296,42 316,42 c0
line crate_right_b 296,62 316,62 c0
rect carretilla_wheel 96,72,12,12 0
rect carretilla_wheel_hub 100,76,4,4 8
rect carretilla_wheel2 84,72,12,12 0
rect carretilla_wheel2_hub 88,76,4,4 8
line carretilla_frame 78,74 100,34 c0
line carretilla_frame2 120,74 100,34 c0
line carretilla_handle 100,34 132,30 c0
line carretilla_fork 76,78 96,78 c0
poly dust1 30,100 70,98 66,102 32,102 8
poly dust2 200,110 250,108 246,113 202,113 8
poly dust3 130,120 180,118 176,123 132,123 8
dots dust_specks 40,120 90,112 150,128 230,124 280,118 c8
dots stars_attic 30,14 70,8 110,16 220,10 290,14 c8
rect beam1 0,12,320,3 0
poly flame_tip 156,27 159,24 162,27 12
poly flame_tip_b 157,28 159,26 161,28 6`,
    cycles: [
      {
        name: "lamp flicker",
        areas: ["flame_tip", "flame_tip_b"],
        colors: [12, 6],
        style: "flicker",
        ms: [500, 1600]
      },
      {
        name: "lamp light flicker",
        areas: ["lit_floor", "lit_wall_band"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      }
    ],
    overlays: [
      { object: "rueda_recambio", at: [24, 34] },
      { object: "pie_de_cabra", at: [292, 40] },
      { object: "cinta", at: [254, 60] },
      { object: "cartas", at: [250, 70] }
    ]
  },
  sala_subastas: {
    version: 1,
    shot: "lamplight; a dim auction room with empty chairs and a wooden lectern with a gavel; {subastador}; moves: nothing",
    draw: `rect ceil 0,0,320,16 0
rect wall 0,16,320,86 6
rect edge_l 0,16,9,86 0
rect edge_r 311,16,9,86 0
line crack 84,30 90,44 85,58 c0
line crack2 236,24 231,38 236,52 c0
rect wallwash 126,24,68,78 mix:14,6@0.5
rect floor 0,102,320,34 6
line floorb1 0,113 320,113 c0
line floorb2 0,125 320,125 c0
line floorseam1 74,102 66,113 c0
line floorseam2 210,113 204,125 c0
line floorseam3 150,125 146,136 c0
ellipse lightpool 160,123,66,9 14
line cord 160,16 160,34 c0
poly shade 148,34 172,34 178,46 142,46 14 e0
ellipse bulb 160,47,4,3 15
rect doorw_frame 24,38,48,64 0
rect doorw 29,43,38,59 1
line doorw_hor 29,80 67,80 c9
line doorw_step 29,88 67,88 c1
rect doore_frame 248,38,48,64 0
rect doore 253,43,38,59 6
line doore_seam 272,43 272,102 c0
line doore_p1 258,55 268,55 c0
line doore_p2 277,55 287,55 c0
line doore_p3 258,78 268,78 c0
line doore_p4 277,78 287,78 c0
rect chairf1 52,76,15,11 0
rect chairf1_seat 50,89,19,5 0
rect chairf2 92,76,15,11 0
rect chairf2_seat 90,89,19,5 0
rect chairf3 132,76,15,11 0
rect chairf3_seat 130,89,19,5 0
rect chairf4 172,76,15,11 0
rect chairf4_seat 170,89,19,5 0
rect chairf5 212,76,15,11 0
rect chairf5_seat 210,89,19,5 0
rect chairf6 250,76,15,11 0
rect chairf6_seat 248,89,19,5 0
rect chairn1_back 26,92,23,20 0
rect chairn1_seat 22,114,31,7 0
line chairn1_leg1 28,121 28,131 c0
line chairn1_leg2 47,121 47,131 c0
rect chairn2_back 88,94,23,20 0
rect chairn2_seat 84,116,31,7 0
line chairn2_leg1 90,123 90,133 c0
line chairn2_leg2 109,123 109,133 c0
rect chairn3_back 207,94,23,20 0
rect chairn3_seat 203,116,31,7 0
line chairn3_leg1 209,123 209,133 c0
line chairn3_leg2 228,123 228,133 c0
rect chairn4_back 267,92,23,20 0
rect chairn4_seat 263,114,31,7 0
line chairn4_leg1 269,121 269,131 c0
line chairn4_leg2 288,121 288,131 c0
poly subastador 145,54 175,54 181,94 139,94 0
ellipse subastador_head 161,46,7,7 0
line subastador_arm_l 147,60 143,80 c0
line subastador_arm_r 173,60 179,78 c0
poly lect 146,84 174,84 179,112 141,112 6 e0
poly lect_top 133,73 187,73 178,85 142,85 6 e0
line lect_lit 135,73 185,73 c14
rect gavel_head 153,66,14,6 0
line gavel_handle 167,67 179,60 c0
dots gavel_glint 156,68 160,68 c15
line lect_base 143,112 177,112 c0`,
    cycles: [
      {
        name: "lampara",
        areas: ["shade", "wallwash", "lightpool"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      }
    ],
    overlays: []
  },
  control: {
    version: 1,
    shot: "lamplight; a dead control room in 1969, one hanging lamp, empty consoles, an empty chair; {pantalla} {dial}; moves: the lamp flame gutters",
    draw: `rect wall 0,0,320,88 6
rect ceiling 0,0,320,10 mix:6,0@0.5
line pipe 0,26 320,24 c0
line pipe2 0,29 320,27 c0
dots rivets 30,20 80,19 130,21 180,20 230,19 285,21 c0
line panel_l 44,34 44,86 c0
line panel_r 268,34 268,86 c0
line panel_m 108,34 108,60 c0
rect poster 226,36,26,20 mix:6,0@0.5 e0
line poster_mark 230,46 248,44 c0
rect door_n 138,14,48,56 mix:6,0@0.5 e0
line door_n_panel 162,18 162,66 c0
line door_n_mid 142,42 182,42 c0
rect door_n_window 154,24,16,10 1
rect doorway_e 292,16,28,72 0
line doorway_e_frame 292,16 292,88 c0
line doorway_e_top 292,16 320,16 c0
rect floor 0,88,320,48 6
rect floor_mid 0,100,320,36 mix:6,0@0.5
line floor_seam 0,100 320,100 c0
line floor_seam2 0,116 320,116 c0
line floor_plank 60,104 58,132 c0
line floor_plank2 150,104 152,132 c0
line floor_plank3 240,104 242,132 c0
poly lightpool 118,96 206,96 236,134 88,134 14
poly lightpool_in 140,102 184,102 202,130 122,130 mix:14,6@0.5
rect console_body 56,64,208,34 6
rect console_face 56,74,208,24 mix:6,0@0.5
rect console_top 52,60,216,6 14
rect console_topshade 52,66,216,3 6
rect screen_frame1 66,74,44,18 0
rect pantalla 69,77,38,12 1
rect screen_frame2 116,74,44,18 0
rect pantalla_2 119,77,38,12 1
rect screen_frame3 166,74,44,18 0
rect pantalla_3 169,77,38,12 1
line screen_glint 72,86 84,78 c9
line screen_glint2 122,86 134,78 c9
line screen_glint3 172,86 184,78 c9
line dial_panel 218,70 218,96 c0
line dial1_n 230,77 232,74 c0
line dial2_n 246,77 244,74 c0
line dial3_n 230,89 233,91 c0
line dial4_n 246,89 246,85 c0
dots pilot 258,70 c4
rect console_base 56,96,208,5 6
rect chair_back 18,80,12,36 0
rect chair_backtop 14,74,20,8 0
rect chair_seat 14,112,34,7 0
rect chair_leg1 16,119,5,15 0
rect chair_leg2 41,119,5,15 0
line cord 160,0 160,24 c0
poly shade 146,24 174,24 183,38 137,38 14 e0
poly shade_dark 137,38 183,38 179,42 141,42 6
ellipse bulb 160,43,4,3 15
ellipse glow_out 160,45,11,7 mix:14,0@0.5
ellipse glow_in 160,43,6,4 14`,
    cycles: [
      {
        name: "lamp",
        areas: ["shade", "glow_in", "console_top"],
        colors: [14, 6],
        style: "flicker",
        ms: [600, 1800]
      }
    ],
    overlays: []
  },
  despacho: {
    version: 1,
    shot: "lamplight; a lamp-lit study office at night with yellow papers on a wooden desk; {mesa}, {lampara}, {papeles}, {ventana}; moves: the lamp flickers",
    draw: `rect wall 0,0,320,86 6
line wall_grain 20,30 60,28 c0
line wall_grain2 180,22 260,24 c0
line wall_grain3 90,55 150,53 c0
rect wainscot 0,60,320,26 0
line wainscot_top 0,60 320,60 c14
rect floor 0,86,320,50 0
rect floor_mid 0,100,320,36 6
rect floor_near 0,116,320,20 0
line floorboard1 0,108 320,106 c6
line floorboard2 0,124 320,122 c6
rect window 236,12,56,44 1 e0
rect window_pane_l 240,16,22,36 9
rect window_pane_r 266,16,22,36 9
line window_bar_v 264,12 264,56 c0
line window_bar_h 236,33 292,33 c0
rect window_sill 232,56,64,5 6 e0
rect door_north 128,14,44,72 6 e0
rect door_north_panel1 134,20,32,24 0
rect door_north_panel2 134,50,32,28 0
ellipse door_north_knob 164,52,2,2 14
rect east_opening 290,40,30,60 0 e0
rect desk 60,78,150,14 6 e0
rect desk_top 56,72,158,8 14
rect desk_front 64,92,142,26 6
rect desk_side 78,92,10,26 0
rect desk_side2 182,92,10,26 0
rect lamp_base 118,58,22,14 0
ellipse lamp_shade 129,50,17,10 14 e0
poly lamp_shade_top 118,42 140,42 136,50 122,50 14 e0
rect lamp_stem 127,50,4,10 0
ellipse lamp_glow 129,54,30,14 mix:14,6@0.5
rect paper1 84,64,14,7 14 e0
rect paper2 104,66,12,6 14 e0
rect paper3 150,65,16,7 14 e0
rect paper4 92,70,10,5 12 e0
rect paper5 160,70,11,5 14 e0
rect drawer 96,100,60,12 6 e0
ellipse drawer_knob 126,106,2,2 14
rect chair 220,96,26,10 6 e0
rect chair_back 224,74,6,26 6 e0
rect chair_leg1 222,106,5,26 0
rect chair_leg2 240,106,5,26 0
rect shelf 16,20,60,6 6 e0
rect book1 20,8,7,12 4
rect book2 28,6,6,14 2
rect book3 35,10,5,10 14
rect book4 41,7,7,13 12
rect plant 250,66,12,6 6 e0
poly plant_leaf 256,44 250,64 262,64 3
poly plant_leaf2 256,38 254,58 266,62 10 e0
poly plant_leaf3 256,46 244,60 254,62 2
rect lamp_tip1 126,33,2,3 12
rect lamp_tip2 132,33,2,3 6
dots floor_glint 40,112 150,120 260,112 c14`,
    cycles: [
      {
        name: "lamp_flicker",
        areas: ["lamp_tip1", "lamp_tip2"],
        colors: [12, 6],
        style: "flicker",
        ms: [500, 1500]
      },
      { name: "shade_flicker", areas: ["desk_top"], colors: [14, 6], style: "flicker", ms: [700, 2100] }
    ],
    overlays: [{ object: "llave_archivo", at: [138, 66] }]
  },
  archivo: {
    version: 1,
    shot: "lamplight; a dusty archive room of shelves and a table under a hanging lamp, the register book on it; {libro registro}; moves: the lamp flickers",
    draw: `rect wall 0,0,320,102 mix:0,6@0.5
rect floor 0,102,320,34 mix:0,6@0.5
line floor_line 0,102 320,102 c0
poly wall_pool 118,18 202,18 236,96 84,96 14
poly wall_pool_step 128,26 192,26 218,96 102,96 6
rect ceiling_beam 0,0,320,10 0
rect beam_left 24,10,14,6 0
rect beam_right 282,10,14,6 0
ellipse porthole 44,26,12,12 0
ellipse porthole_glass 44,26,9,9 1
line porthole_bar_h 35,26 53,26 c0
line porthole_bar_v 44,17 44,35 c0
rect shelf_l 8,36,96,66 6 e0
line shelf_l_top 8,36 104,36 c0
rect shelf_l_shadow 8,88,96,14 0
line shelf_l_row1 12,58 100,58 c0
line shelf_l_row2 12,80 100,80 c0
rect folder_l1 14,44,7,13 14
rect folder_l2 23,45,6,12 6
rect folder_l3 31,44,8,13 0
rect folder_l4 41,46,6,11 6
rect folder_l5 49,44,7,13 14
rect folder_l6 58,45,6,12 4
rect folder_l7 66,44,9,13 6
rect folder_l8 77,46,6,11 14
rect folder_l9 85,44,7,13 6
rect folder_l10 94,45,5,12 0
rect folder_l11 15,66,8,13 6
rect folder_l12 25,67,6,12 14
rect folder_l13 33,66,7,13 6
rect folder_l14 42,68,6,11 0
rect folder_l15 50,66,9,13 6
rect folder_l16 61,67,6,12 14
rect folder_l17 69,66,7,13 4
rect folder_l18 78,68,6,11 6
rect folder_l19 86,66,8,13 14
rect folder_l20 18,88,8,10 0
rect folder_l21 28,88,6,10 6
rect folder_l22 36,88,8,10 14
rect folder_l23 46,88,6,10 6
rect folder_l24 54,88,7,10 0
rect folder_l25 63,88,8,10 6
rect folder_l26 73,88,6,10 14
rect folder_l27 81,88,8,10 6
rect shelf_r 216,36,96,66 6 e0
rect shelf_r_shadow 216,88,96,14 0
line shelf_r_row1 220,58 308,58 c0
line shelf_r_row2 220,80 308,80 c0
rect folder_r1 224,44,7,13 6
rect folder_r2 233,45,6,12 14
rect folder_r3 241,44,8,13 0
rect folder_r4 251,46,6,11 6
rect folder_r5 259,44,7,13 6
rect folder_r6 268,45,6,12 4
rect folder_r7 276,44,9,13 14
rect folder_r8 287,46,6,11 6
rect folder_r9 295,44,7,13 0
rect folder_r10 226,66,8,13 14
rect folder_r11 236,67,6,12 6
rect folder_r12 244,66,7,13 0
rect folder_r13 253,68,6,11 6
rect folder_r14 261,66,9,13 14
rect folder_r15 272,67,6,12 6
rect folder_r16 280,66,7,13 4
rect folder_r17 289,68,6,11 6
rect folder_r18 297,66,8,13 14
rect folder_r19 228,88,8,10 6
rect folder_r20 238,88,6,10 0
rect folder_r21 246,88,8,10 14
rect folder_r22 256,88,6,10 6
rect folder_r23 264,88,7,10 6
rect folder_r24 273,88,8,10 0
rect folder_r25 283,88,6,10 14
rect folder_r26 291,88,8,10 6
line lamp_cord 160,10 160,30 c0
poly lamp_shade_back 146,42 174,42 168,30 152,30 6
poly lamp_shade 142,46 178,46 170,32 150,32 14 e0
rect lamp_rim 142,42,36,4 6
ellipse lamp_bulb 160,50,5,5 14
poly floor_pool 128,102 192,102 226,134 94,134 14
poly floor_pool_step 142,102 178,102 200,134 120,134 6
rect table_top 132,92,56,6 6 e0
rect table_top_lit 132,92,56,2 14
rect table_leg_l 138,98,6,32 0
rect table_leg_r 176,98,6,32 0
rect table_leg_l_in 140,98,2,32 6
rect table_leg_r_in 178,98,2,32 6
poly table_shadow 128,130 192,130 214,135 106,135 0
poly libro_registro 148,84 172,82 176,90 152,92 4 e0
poly libro_pages 150,86 170,84 172,88 152,90 14
line libro_spine 149,88 153,78 c0
line dust_1 120,60 126,60 c7
line dust_2 196,52 201,52 c7
line dust_3 160,70 165,70 c7
dots motes 140,64 178,58 158,74 c14`,
    cycles: [
      {
        name: "lampara",
        areas: ["wall_pool", "floor_pool", "lamp_bulb"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      }
    ],
    overlays: []
  },
  antena: {
    version: 1,
    shot: "dusk; a great radio antenna on a sierra ridge at sundown, lattice mast and dish silhouetted against a dying sky; {antena}; moves: the beacon on the mast blinks",
    draw: `rect sky_top 0,0,320,30 1
rect sky_mid 0,30,320,22 5
rect sky_low 0,52,320,22 12
dots stars 18,8 60,14 96,6 150,10 236,8 300,16 c9
ellipse sun 160,68,13,13 14
poly ridge_far 0,66 40,60 84,68 128,62 176,69 226,63 268,68 320,65 320,78 0,78 5
poly ridge_mid 0,78 56,72 120,78 190,74 250,79 320,75 320,92 0,92 6
rect ground 0,88,320,48 6
rect ground_dark 0,112,320,24 0
line ridge_edge 0,88 56,81 120,87 190,83 250,88 319,84 c0
poly mast_leg_l 176,118 188,52 193,52 184,118 0
poly mast_leg_r 236,118 214,52 209,52 222,118 0
line mast_brace_1 183,96 226,96 c0
line mast_brace_2 186,78 220,78 c0
line mast_brace_3 189,62 216,62 c0
line mast_cross_1 184,100 224,82 c0
line mast_cross_2 226,100 186,82 c0
line mast_cross_3 187,84 219,66 c0
line mast_cross_4 219,84 188,66 c0
rect mast_base 168,116,72,6 0
poly dish_back 138,40 262,40 246,22 154,22 6 e0
poly dish_face 142,38 258,38 244,24 156,24 8
ellipse dish_rim 200,38,58,9 0
ellipse dish_inner 200,37,52,6 1
poly dish_lit 156,27 244,27 238,30 162,30 9
line dish_feed_1 200,37 200,14 c0
line dish_feed_2 158,30 200,14 c0
line dish_feed_3 242,30 200,14 c0
ellipse feed_horn 200,13,4,3 6 e0
ellipse beacon 200,7,3,2 4
line wire_1 0,96 168,110 c0
line wire_2 240,110 320,98 c0
poly rock_1 24,124 34,116 46,124 0
poly rock_2 272,126 282,119 294,126 0
poly rock_3 96,130 104,124 114,130 0
line tuft_1 60,128 62,122 64,128 c0
line tuft_2 132,124 134,118 136,124 c0
line tuft_3 250,132 252,126 254,132 c0
line tuft_4 300,120 302,114 304,120 c0
line tuft_5 40,110 42,104 44,110 c0
dots pebbles 80,132 150,128 210,130 285,132 c8
poly path_s 128,136 196,136 178,124 148,124 8
line path_edge_l 148,124 128,136 c0
line path_edge_r 178,124 196,136 c0`,
    cycles: [{ name: "beacon", areas: ["beacon"], colors: [4, 8], style: "flicker", ms: [700, 1800] }],
    overlays: []
  },
  vivienda: {
    version: 1,
    shot: "lamplight; a shut, lamplit station-quarters room with a desk, an open hand-truck, a sealed lot crate and a night window; {escritorio} {petaca} {carretilla} {caja lote}; moves: the lamp flame flickers",
    draw: `rect ceiling 0,0,320,12 0
rect wall 0,12,320,76 6
rect floor 0,88,320,48 6
line wall_seam 0,46 320,46 c0
line wall_seam2 0,64 320,64 c0
line seam_v1 60,12 60,88 c0
line seam_v2 210,12 210,88 c0
poly corner_l 0,12 34,12 0,52 0,12 0
poly corner_r 320,12 286,12 320,52 0
rect west_ajar 10,42,38,46 0
poly west_arch 10,42 29,28 48,42 48,46 10,46 0
line west_frame 10,88 10,44 c6
line west_frame2 48,88 48,44 c6
rect north_ajar 138,28,46,60 0
rect north_frame_l 132,28,6,60 6
rect north_frame_r 184,28,6,60 6
rect north_frame_t 132,22,58,7 6
line north_frame_l_e 135,28 135,88 c0
line north_frame_r_e 187,28 187,88 c0
rect window_frame 232,32,62,42 0
rect window_glass 236,36,54,34 1
dots stars 246,44 258,52 274,42 284,56 264,60 c15
ellipse moon 276,48,4,4 15
line window_muntin 263,36 263,70 c0
line window_muntin2 236,53 290,53 c0
rect window_sill 230,74,66,5 6
line sill_e 230,74 296,74 c0
rect wall_glow 116,18,88,30 14
ellipse wall_glow_soft 160,34,40,12 14
line cord 160,12 160,24 c0
poly lamp_shade 144,26 176,26 184,38 136,38 14
line lamp_shade_e 136,38 184,38 c0
ellipse lamp_bulb 160,41,5,4 14
poly floor_light 118,88 202,88 240,136 80,136 14
line floor_light_e 118,88 80,136 c0
line floor_light_e2 202,88 240,136 c0
line plank1 0,102 320,102 c0
line plank2 0,118 320,118 c0
line plank_short1 96,102 96,118 c0
line plank_short2 210,102 210,118 c0
line plank_short3 150,118 150,136 c0
line plank_short4 268,118 268,136 c0
rect escritorio_top 62,76,74,7 14
line desk_top_e 62,83 136,83 c0
rect escritorio_face 62,83,74,12 6
line drawer_line 66,89 132,89 c0
dots drawer_knobs 96,92 106,92 c0
rect escritorio_leg_l 66,95,6,22 6
rect escritorio_leg_r 124,95,6,22 6
line desk_leg_shade_l 72,95 72,117 c0
line desk_leg_shade_r 130,95 130,117 c0
poly cast_desk 62,117 136,117 150,124 52,124 0
rect stool_seat 40,96,22,5 6
line stool_seat_e 40,101 62,101 c0
line stool_leg1 44,101 40,120 c0
line stool_leg2 58,101 62,120 c0
poly shawl 38,88 64,88 68,99 34,99 5
poly shawl_tail 46,99 54,99 52,112 44,110 5
poly cast_crate 200,126 278,126 296,133 190,133 0
rect caja_lote 206,92,66,34 6
rect caja_lote_lid 206,85,66,9 6
line caja_lote_lid_e 206,94 272,94 c0
line plank_a 224,94 224,126 c0
line plank_b 240,94 240,126 c0
line plank_c 256,94 256,126 c0
line caja_top_light 208,86 270,86 c14
line caja_side_dark 270,94 270,126 c0
dots caja_nails 210,90 238,90 268,90 210,121 238,121 268,121 c0
rect caja_lote_open 206,98,66,28 6
rect caja_lote_open_mouth 206,90,66,10 0
poly caja_lote_open_lid 206,90 200,60 210,58 218,88 6
line caja_lote_open_lid_e 206,90 200,60 c0
line caja_lote_open_plank_a 224,108 224,126 c0
line caja_lote_open_plank_b 240,108 240,126 c0
line caja_lote_open_plank_c 256,108 256,126 c0
line caja_lote_open_top 208,99 270,99 c14
poly carretilla_plate 288,88 298,88 298,116 288,116 8
line carretilla_back 288,116 286,74 c0
line carretilla_back2 298,116 300,74 c0
line carretilla_handle1 284,74 292,66 c0
line carretilla_handle2 302,74 294,66 c0
ellipse carretilla_wheel 293,122,5,5 8 e0
dots wheel_hub 293,122 c0
line carretilla_edge 289,90 297,90 c0
line carretilla_edge2 289,102 297,102 c0
dots dust 120,132 180,130 240,132 c8`,
    cycles: [
      {
        name: "lamplight_flicker",
        areas: ["lamp_shade", "lamp_bulb"],
        colors: [14, 6],
        style: "flicker",
        ms: [600, 1800]
      }
    ],
    overlays: [{ object: "petaca", at: [88, 60] }]
  },
  cocina: {
    version: 1,
    shot: "lamplight; a small cold kitchen at night lit by one oil lamp, a cold stove, an empty chair and two cups on the draining board; {taza}; moves: the lamp flame",
    draw: `rect wall 0,0,320,92 6
poly wall_shade_l 0,0 46,0 30,92 0,92 0
poly wall_shade_r 274,0 320,0 320,92 292,92 0
poly wall_light 132,24 190,24 178,68 144,68 14
rect beam 0,14,320,5 0
line crack 118,30 127,41 123,51 132,59 c0
rect frame_empty 150,32,19,15 0
rect frame_in 153,35,13,9 6
rect window_frame 26,28,58,46 0
rect window_pane 31,33,48,36 1
dots window_stars 40,40 67,38 54,58 c9
line window_bar_v 55,33 55,69 c0
line window_bar_h 31,51 79,51 c0
rect window_sill 22,74,66,5 6 e0
line wall_mark1 208,34 224,34 c0
line wall_mark2 236,70 250,70 c0
line wall_mark3 96,22 110,22 c0
line base 0,92 320,92 c0
rect floor 0,92,320,44 6
line floor_a 0,108 320,108 c0
line floor_b 0,124 320,124 c0
line plank_mark1 22,116 46,116 c0
line plank_mark2 252,116 286,116 c0
poly rug 106,125 216,125 228,135 94,135 4 e0
ellipse floor_light 160,117,66,9 14
rect stove_pipe 46,19,14,52 0
rect stove_body 20,70,64,40 0
rect stove_door 32,82,26,17 6
line stove_top 20,70 84,70 c0
line stove_vent1 36,89 54,89 c0
line stove_vent2 36,94 54,94 c0
poly kettle 36,58 68,58 64,70 40,70 6 e0
line kettle_spout 37,62 28,53 c0
line kettle_handle 42,58 52,49 62,58 c0
rect table_leg_l 112,101,6,26 6
rect table_leg_r 172,101,6,26 6
rect table_top 106,95,78,7 6 e0
poly bowl 140,87 160,87 155,95 145,95 4 e0
line lamp_cord 160,0 160,23 c0
poly lamp_shade_side 167,23 175,36 167,36 160,23 6
poly lamp_shade 144,36 176,36 167,23 153,23 14 e0
poly tip_b 158,41 163,41 160,34 14
poly tip_a 155,41 160,41 157,35 12
line lamp_rim 144,36 176,36 c0
poly chair_back 146,82 178,82 176,114 148,114 6 e0
line chair_leg_l 152,114 152,131 c0
line chair_leg_r 172,114 172,131 c0
line chair_slat 150,94 174,94 c0
rect shelf 236,56,72,5 6 e0
line shelf_bracket_l 248,61 248,70 c0
line shelf_bracket_r 296,61 296,70 c0
rect jar 244,43,12,13 6 e0
rect jar_lid 242,40,16,4 0
poly jar_small 264,47 275,47 277,56 262,56 0
poly sack 292,64 306,64 309,88 289,88 4 e0
rect drainboard 232,88,82,29 6 e0
line drain_a 238,99 308,99 c0
line drain_b 238,109 308,109 c0
rect taza_uno_saucer 243,84,17,3 14
rect taza_dos_saucer 267,84,16,3 6
rect taza_uno 246,71,11,13 14 e0
line taza_uno_handle 257,75 261,75 261,81 257,81 c0
rect taza_dos 270,73,10,11 6 e0
line taza_dos_handle 280,76 284,76 284,82 280,82 c0
dots ash_near_stove 30,118 38,124 70,120 c0`,
    cycles: [
      { name: "llama", areas: ["tip_a", "tip_b"], colors: [12, 14], style: "flicker", ms: [500, 1600] },
      {
        name: "luz_lampara",
        areas: ["wall_light", "floor_light"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      }
    ],
    overlays: []
  },
  dormitorio: {
    version: 1,
    shot: "lamplight; a sad nearly-empty dormitorio with a made bed and a small window onto the night; {cama}, {pañuelo}, {window}, {lamp}; moves: the lamp light flickers",
    draw: `rect wall 0,0,320,86 6
rect walltop 0,0,320,12 0
line wall_seam 0,26 320,24 c0
line wall_seam2 0,52 320,54 c0
dots wall_marks 60,18 150,40 250,60 90,66 300,30 c0
rect floor 0,86,320,50 6
line floor_back 0,86 320,86 c0
line floor_mid 0,108 320,104 c0
line floor_front 0,126 320,124 c0
line board1 60,86 20,136 c0
line board2 130,86 120,136 c0
line board3 205,86 235,136 c0
line board4 275,86 315,136 c0
poly lightfloor 96,98 236,98 292,136 40,136 14
poly lightfloor_in 130,106 214,106 252,128 76,128 6
rect win_frame 218,14,66,44 0
rect win_sky 222,18,58,36 1
poly win_hills 222,44 240,36 258,46 276,34 280,54 222,54 0
ellipse win_moon 262,28,5,5 15
line win_cross_v 250,18 250,54 c0
line win_cross_h 222,36 280,36 c0
rect frame_photo 108,26,20,16 6 e0
rect frame_hole 112,30,12,8 0
line cord 160,0 160,20 c0
poly shade 146,20 174,20 183,36 137,36 14 e0
line shade_low 137,36 183,36 c0
ellipse bulb 160,38,4,3 14
rect cama_head 18,40,14,54 6 e0
ellipse cama_knob 25,38,4,4 14 e0
rect cama_base 32,72,152,18 6 e0
rect cama_side 32,88,152,6 0
rect cama_blanket 40,58,138,18 4 e0
line blanket_fold 46,66 172,66 c0
dots blanket_worn 70,74 120,72 150,76 c0
rect cama_pillow 42,46,36,15 14 e0
line pillow_crease 48,53 72,53 c0
poly pañuelo 52,49 64,47 68,55 55,57 15 e0
line pañuelo_fold 56,52 63,51 c0
rect shadow_bed 14,90,176,6 0
poly shadow_right 250,60 320,44 320,86 252,86 0
line scratch 286,70 306,66 c0
line scratch2 290,78 310,76 c0
ellipse rug 120,124,60,6 6
line rug_edge 64,124 176,124 c0
dots dust 100,116 140,128 180,112 c6`,
    cycles: [{ name: "lamp", areas: ["lightfloor"], colors: [14, 6], style: "flicker", ms: [700, 2200] }],
    overlays: []
  },
  oficina_subastador: {
    version: 1,
    shot: "lamplight; a lamplit auctioneer's office at night, desk with papers and a cold cup, an auction catalogue, a window onto space to the north; {sello} and {vales} lie on the desk; moves: the lamp flame flickers",
    draw: `rect backwall 0,0,320,86 0
rect leftwall 0,0,44,86 6
rect rightwall 276,0,44,86 6
rect wall_main 44,0,232,86 6
line wall_seam_l 44,0 44,86 c0
line wall_seam_r 276,0 44,86 c0
line wall_seam_l2 46,0 46,86 c14
line wall_seam_r2 274,0 274,86 c0
rect floor 0,86,320,50 6
rect floor_step1 0,86,320,6 14
rect floor_step2 0,92,320,8 6
rect floor_step3 0,100,320,10 0
line floor_board1 0,112 320,112 c0
line floor_board2 0,124 320,124 c0
rect rug 90,108,150,22 4
rect rug_inner 96,112,138,14 5
line rug_edge 90,108 240,108 c14
rect window 118,10,92,40 1 e0
rect window_frame_top 114,6,100,5 6 e0
rect window_frame_bot 114,50,100,5 6 e0
rect window_frame_l 114,6,5,49 6 e0
rect window_frame_r 201,6,5,49 6 e0
rect window_mid 158,10,4,40 6
dots stars_a 126,16 142,26 176,14 188,30 132,36 168,40 190,20 c15
dots stars_b 150,18 182,24 136,22 c9
poly planet 146,44 152,38 162,38 166,44 162,47 150,47 6 e0
rect moonlit_sill 120,55,88,3 14
rect desk 78,66,164,10 6 e0
rect desk_top 70,60,180,8 14 e0
rect desk_top_mid 70,64,180,4 6
rect desk_leg_l 78,76,10,34 6 e0
rect desk_leg_r 232,76,10,34 6 e0
rect desk_drawer 130,68,60,7 6
dots drawer_knob 158,71 162,71 c14
rect chair_seat 250,96,34,8 6 e0
rect chair_back 268,62,8,38 6 e0
rect chair_leg1 252,104,6,18 0
rect chair_leg2 276,104,6,18 0
rect lamp_base 96,40,16,6 0
rect lamp_stem 102,18,4,24 14
poly lamp_shade 88,18 120,18 112,4 96,4 14 e0
rect lamp_shade_dark 88,15,32,3 6
rect lamp_glow_1 80,10,48,14 mix:14,6@0.5
poly flametip_a 102,2 105,2 103,-2 12
poly flametip_b 108,2 111,2 109,-2 6
rect papers_a 150,54,22,6 15 e0
line papers_a_l 153,56 168,56 c8
line papers_a_l2 153,58 166,58 c8
rect papers_b 176,56,18,4 7 e0
line papers_b_l 179,58 191,58 c0
rect vales_stack 214,52,26,8 15 e0
line vales_l1 216,55 238,55 c8
line vales_l2 216,57 238,57 c8
rect cup 116,52,10,8 12 e0
rect cup_handle 126,54,4,4 12
rect portrait 40,16,22,26 6 e0
rect portrait_inner 43,19,16,20 8
poly portrait_fig 47,36 51,26 55,36 5
rect shelf 236,20,60,5 6 e0
rect book1 240,10,6,10 4
rect book2 247,12,5,8 14
rect book3 253,8,7,12 1
rect book4 261,13,5,7 12
rect cab 240,30,44,26 6 e0
rect cab_door 244,34,16,18 0
rect cab_door2 264,34,16,18 0
rect seed_stain 120,100,26,4 mix:6,0@0.5
poly chair_shadow 244,124 292,124 284,131 252,131 0
poly desk_shadow 70,110 248,110 240,118 78,118 0
rect doorway 0,0,0,0 0
line exitwest 0,30 14,30 c0
rect exit_dark 0,26,10,48 0
rect exit_frame 10,26,3,48 6
dots dust 60,40 220,34 140,26 c7`,
    cycles: [
      {
        name: "lamplight_flicker",
        areas: ["lamp_glow_1", "lamp_shade", "moonlit_sill"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      },
      {
        name: "flame_flicker",
        areas: ["flametip_a", "flametip_b"],
        colors: [12, 6],
        style: "flicker",
        ms: [500, 1600]
      }
    ],
    overlays: []
  }
};

export const endings = {
  ending_dejar: {
    version: 1,
    shot: "lamplight; a man leaving a dark apartment where a tape waits on the desk; moves: lamp flame and light flicker",
    draw: `rect wall 0,0,320,78 6
rect wall_hi 0,0,320,18 8
rect back_trim 0,66,320,6 0
rect floor 0,78,320,58 6
rect floor_mid 0,96,320,22 mix:6,0@0.5
rect floor_near 0,118,320,18 0
line floorboard_a 0,92 320,88 c0
line floorboard_b 0,110 320,106 c0
poly window 24,14 92,14 92,58 24,58 1 e0
poly window_lit 30,20 86,20 86,52 30,52 9
line win_bar_v 58,20 58,52 c1
line win_bar_h 30,36 86,36 c1
rect hill 24,44,68,10 mix:1,9@0.5
rect moon 68,24,8,8 15
rect sill 20,56,76,6 0
rect doorway 238,10,66,122 0
rect door_edge 236,10,4,122 6
rect door_edge2 304,10,4,122 6
poly door_open 244,18 300,26 300,126 244,122 8 e0
poly crate 168,86 224,86 224,120 168,120 6 e0
rect crate_top 164,78,64,10 8 e0
line crate_plank_a 176,86 176,120 c0
line crate_plank_b 200,86 200,120 c0
line crate_rim 164,88 228,88 c0
line tape_cord 168,112 224,112 c0
rect desk 92,74,118,10 6 e0
rect desk_front 98,84,106,36 8 e0
line desk_leg_l 102,120 102,132 c0
line desk_leg_r 200,120 200,132 c0
rect drawer 118,92,58,12 6 e0
dots drawer_knob 144,98 154,98 c14
rect lamp_base 178,56,14,6 14 e0
rect lamp_stem 183,40,4,18 14
poly shade 168,40 202,40 194,22 176,22 14 e0
poly shade_dark 168,40 202,40 198,46 172,46 6 e0
poly bulb_glow 171,41 199,41 188,31 182,31 14 e0
poly flame_tip_a 184,29 187,23 190,30 12
poly flame_tip_b 187,30 190,24 193,31 6
ellipse glow_desk 182,82,56,8 6
rect tape_body 112,66,34,8 0 e15
ellipse reel_l 121,70,5,5 7 e0
ellipse reel_r 137,70,5,5 7 e0
dots reel_dots 121,70 137,70 c0
rect tape_ribbon 124,69,10,2 4
rect photo_frame 150,58,14,16 1 e14
dots photo_face 157,63 157,69 c12
poly man 252,34 276,34 284,64 280,96 258,96 250,66 1 e0
rect head 256,22,18,15 6 e0
poly cap 252,23 276,23 270,16 258,16 0
rect arm_back 244,44,12,34 1 e0
rect arm_front 276,46,12,30 1 e0
rect hand_back 244,76,9,7 12
rect hand_front 277,74,9,7 12
poly leg_l 258,94 268,94 264,128 252,128 0 e0
poly leg_r 270,94 280,94 286,128 274,128 0 e0
rect shoe_l 248,126,16,5 0
rect shoe_r 272,126,16,5 0
rect voucher 278,74,8,5 15 e0
line shadow 232,130 306,130 c0
line desk_shadow 82,131 226,131 c0
dots star_a 36,12 48,8 78,10 88,16 c7
dots star_b 24,26 92,24 c9`,
    cycles: [
      {
        name: "flame_flicker",
        areas: ["flame_tip_a", "flame_tip_b"],
        colors: [12, 6],
        style: "flicker",
        ms: [500, 1600]
      },
      {
        name: "lamp_light_flicker",
        areas: ["shade", "bulb_glow"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      }
    ]
  },
  ending_guardar: {
    version: 1,
    shot: "lamplight; Anselmo leaving the vivienda at 19:00, hand over the petaca on his chest; moves: a small glint on the petaca",
    draw: `rect ceiling 0,0,320,16 0
rect wall 0,16,320,86 6
rect wall_shade_left 0,16,22,86 0
rect wall_shade_right 298,16,22,86 0
line panel_h1 22,40 146,40 c0
line panel_h2 22,64 146,64 c0
line panel_h3 210,40 298,40 c0
line panel_h3b 210,64 298,64 c0
dots wall_crack 64,30 66,32 65,34 c0
dots wall_crack2 250,74 252,76 c0
rect floor 0,100,320,36 6
line floor_l1 0,110 320,110 c0
line floor_l2 0,122 320,122 c0
line floor_l3 0,132 320,132 c0
line plank_v1 60,100 54,110 c0
line plank_v2 150,110 144,122 c0
line plank_v3 240,122 236,132 c0
line plank_v4 120,100 116,110 c0
line plank_v5 290,110 284,122 c0
rect doorway 152,34,58,66 0
dots door_star1 166,48 c15
dots door_star2 194,42 c15
dots door_star3 178,62 c9
ellipse glow 96,58,42,22 14
line cord 96,16 96,33 c0
poly shade 82,33 110,33 116,45 76,45 14 e0
line shade_rim 76,45 116,45 c0
ellipse bulb 96,47,4,3 15
ellipse moon_port 252,32,13,13 1 e6
ellipse moon_crescent 249,30,6,7 9
line port_cross_v 252,20 252,44 c6
line port_cross_h 240,32 264,32 c6
rect desk_top 30,84,88,8 6 e0
line desk_edge 30,88 118,88 c0
rect desk_leg_a 36,92,7,28 6 e0
rect desk_leg_b 105,92,7,28 6 e0
line drawer 44,97 82,97 c0
dots drawer_knob 62,101 c14
poly crate_open 52,64 84,64 80,78 56,78 6 e0
ellipse crate_mouth 68,64,16,4 0
line crate_slat 56,71 80,71 c0
poly barrow_body 224,92 278,92 268,106 234,106 6 e0
line barrow_rim 224,92 278,92 c0
line barrow_slat 232,99 270,99 c0
line handle_a 224,93 208,84 c6
line handle_b 278,93 294,86 c6
line leg_barrow 268,106 274,116 c6
ellipse wheel 246,116,7,7 0 e6
ellipse wheel_hub 246,116,2,2 6
ellipse person_shadow 182,128,28,4 0
poly leg_left 172,102 179,102 178,125 171,125 0
poly leg_right 185,102 192,102 193,125 186,125 0
poly coat 167,62 193,62 197,106 163,106 0 e6
poly arm_hang 164,64 171,65 167,96 160,94 0 e6
poly arm_bent 191,64 198,66 189,79 183,75 0 e6
dots hand_chest 185,76 c6
rect petaca 175,72,11,9 6 e14
ellipse petaca_cap 180,71,3,2 14
dots petaca_glint 178,75 c15
ellipse head 180,52,7,8 0 e6
poly hat 172,47 188,47 184,41 176,41 0
line coat_fold 180,66 180,100 c6
rect door_frame_l 146,30,7,90 6 e0
rect door_frame_r 209,30,7,90 6 e0
rect door_lintel 146,28,70,7 6 e0
poly door_open 213,32 232,40 232,116 213,118 6 e0
line door_open_edge 213,32 232,40 c0
ellipse lamp_pool 96,116,34,5 14`,
    cycles: [{ name: "petaca_glint", areas: ["petaca_glint"], colors: [15, 14, 6], style: "pingpong", ms: 900 }]
  }
};

export const cover = {
  shot: "the dwarf; dusk palette; a small guard with a crate stands before the huge sierra space-station dish as 1969 fades; what will he dare to claim tonight?; moves: the mast beacon blinks, the dish keeps a cold glint, a bird crosses the last light",
  draw: `rect sky_a 0,120,480,64 1
rect sky_b 0,184,480,58 5
rect sky_c 0,242,480,52 12
ellipse sun 240,288,44,16 14
poly ridge_far 0,262 60,236 130,268 210,244 300,272 380,250 480,270 480,300 0,300 8
poly ridge_near 0,292 90,270 170,296 260,276 340,298 430,278 480,294 480,320 0,320 0
rect ground_a 0,300,480,50 5
rect ground_b 0,350,480,50 6
rect ground_c 0,400,480,70 5
rect ground_d 0,470,480,0 6
line ground_mark1 30,368 130,368 c0
line ground_mark2 300,392 420,392 c0
line ground_mark3 80,432 210,432 c0
line ground_mark4 330,446 450,446 c0
rect station_main 120,238,240,86 8
rect station_roof 112,230,256,12 0
rect station_annex 330,268,96,56 0
rect station_annex2 60,272,70,52 0
rect doorway 214,282,34,42 0
rect door_slit 228,282,6,42 6
rect win_dark1 150,258,22,14 0
rect win_dark2 286,258,22,14 0
ellipse dish 214,214,78,30 7 e0
ellipse dish_inner 214,210,62,20 8
ellipse dish_glint 214,206,30,8 9
line dish_strut 214,238 214,258 c0
rect mast 206,148,14,92 0
rect mast_top 210,140,6,12 0
ellipse beacon 213,138,6,5 4
line dish_feed 150,196 214,214 c0
line dish_feed2 278,196 214,214 c0
dots dish_rivets 160,214 190,219 240,219 270,214 c0
rect crate 262,392,66,44 6 e0
line crate_band 262,408 328,408 c0
line crate_band2 262,424 328,424 c0
line crate_strap 295,392 295,436 c0
ellipse crate_lock 295,413,4,4 14
rect man_leg_l 190,408,9,52 0
rect man_leg_r 210,408,9,52 0
poly man_coat 184,336 226,336 232,410 178,410 0
ellipse man_head 205,320,11,12 0
rect man_hat 190,308,30,6 0
rect man_brim 186,313,38,4 0
line man_arm 224,348 252,384 c0
line man_arm2 186,348 176,384 c0
ellipse man_hand 253,388,4,4 6
line rim_coat 226,340 231,408 c12
line rim_dish 146,200 214,190 c12
line rim_annex 330,268 426,268 c12
dots pebbles 120,452 160,458 380,455 425,438 60,448 c0`,
  cycles: [
    { name: "beacon", areas: ["beacon"], colors: [4, 0], style: "flicker", ms: [500, 1200] },
    { name: "glint", areas: ["dish_glint"], colors: [9, 11, 7], style: "pingpong", ms: [700] }
  ],
  loops: [
    {
      name: "bird",
      at: [330, 176],
      frames: [
        ["....", ".0.0", "..0.", "...."],
        ["....", "0.0.", "..0.", "...."],
        ["....", "..0.", ".0.0", "...."]
      ],
      style: "loop",
      ms: 320
    }
  ],
  titleAt: "top"
};

export const boxart = {
  shot: "dwarf composition; lamplight palette; a small guard stands in a dark auction hall before the huge lit crate of lot nine under one hanging lamp; what will he have to give to keep it?",
  titleAt: "bottom",
  draw: `rect wall 0,0,480,305 6
rect ceiling 0,0,480,64 0
rect cornice 0,64,480,8 0
line beam1 60,72 60,110 c0
line beam2 140,72 140,110 c0
line beam3 330,72 330,110 c0
line beam4 430,72 430,110 c0
rect shelf_l 18,128,74,10 0
rect shelf_l2 18,168,74,10 0
rect box_a 26,104,18,24 0
rect box_b 60,144,22,24 0
rect jar_a 34,148,10,20 0
rect window_r 356,110,52,64 1 e0
line win_cross_v 382,110 382,174 c0
line win_cross_h 356,142 408,142 c0
rect sill_r 350,174,64,6 0
poly cone 214,66 266,66 328,196 152,196 mix:14,6@0.5
line cord 240,0 240,50 c0
ellipse lamp_outer 240,58,18,9 0
ellipse lamp_face 240,60,14,6 14
ellipse glow1 240,96,66,28 mix:14,6@0.5
ellipse glow2 240,100,38,15 14
rect floor_band 0,240,480,65 mix:0,6@0.5
line floor_line1 0,258 480,254 c0
line floor_line2 0,282 480,280 c0
line plank1 90,250 84,304 c0
line plank2 210,248 208,304 c0
line plank3 330,248 336,304 c0
line plank4 420,250 432,304 c0
rect table 148,192,186,14 6 e0
rect table_face 152,206,178,56 6
line table_top_lit 152,194 330,194 c14
rect table_leg1 162,262,12,30 0
rect table_leg2 308,262,12,30 0
rect crate 176,120,128,72 6 e0
rect crate_lid 176,120,128,14 14
rect crate_lid_dark 176,134,128,5 mix:0,6@0.5
line crate_side1 208,139 208,192 c0
line crate_side2 272,139 272,192 c0
rect tape 226,156,28,16 0
rect tape_win 231,160,8,5 1
rect tape_win2 246,160,4,5 15
ellipse man_head 92,214,8,9 0
rect cap_top 83,203,18,6 0
rect cap_brim 78,209,28,3 0
poly man_body 79,224 105,224 112,272 72,272 0
poly man_arm_l 79,228 66,256 73,259 87,230 0
poly man_arm_r 105,228 116,254 109,257 98,230 0
rect man_leg1 81,272,9,26 0
rect man_leg2 97,272,9,26 0
line man_rim 105,226 111,270 c14
line rim_head 97,208 100,219 c14
poly shadow 118,298 372,298 440,304 40,304 0
line crack1 40,96 96,92 c0
line crack2 300,88 344,92 c0
dots dust 210,120 262,140 240,84 c14
rect rope 236,112,8,8 0`
};

// The colour the cover and the box art stand on, as the world states it (BRIEF.md §7); a world that states none has none: the game measures it from the rooms.
export const bg = 6;
