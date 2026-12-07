// Pictures for "El deshielo de 1923" (shared by the world's languages): one per room (8) and one per ending (2), as the world's AI drew them in the short notation
// (BRIEF.md §7); the poster of its page (cover) and its box art. Written by tools/world.mjs add from the hand-in.

export default {
  habitacion: {
    version: 1,
    shot: "fog; cold attic room at dawn with frosty window and locked door; {puerta habitacion}, {ventana}; moves: frosty glints on glass",
    draw: `rect bg 0,0,320,136 0
rect wall_back 30,10,260,86 fade:8,0/160,10/160,96
rect wall_left 0,0,30,136 mix:8,0@0.7
rect wall_right 290,0,30,136 mix:8,0@0.7
poly ceiling 0,0 320,0 290,10 30,10 mix:8,0@0.85
poly floor 0,136 30,96 290,96 320,136 fade:8,0/160,136/160,96
line floor_plank1 60,96 40,136 c0
line floor_plank2 110,96 90,136 c0
line floor_plank3 160,96 150,136 c0
line floor_plank4 210,96 220,136 c0
line floor_plank5 260,96 280,136 c0
line baseboard 30,96 290,96 c0
rect win_frame 170,22,80,64 0
rect win_recess 172,24,76,60 8
rect win_glass 175,27,70,54 fade:7,15/210,27/210,81
rect win_pane1 177,29,32,24 mix:15,7@0.4
rect win_pane2 211,29,32,24 mix:15,7@0.3
rect win_pane3 177,55,32,24 mix:15,7@0.5
rect win_pane4 211,55,32,24 mix:15,7@0.4
line win_mullion_v 210,27 210,81 c0
line win_mullion_h 175,54 245,54 c0
line win_sill 168,82 252,82 c7
rect win_sill_b 169,83,82,3 0
poly win_light 175,81 245,81 285,136 140,136 mix:,15@0.15
poly win_frost1 177,29 195,29 177,45 mix:15,7@0.8
poly win_frost2 243,29 230,29 243,40 mix:15,7@0.8
poly win_frost3 177,79 190,79 177,65 mix:15,7@0.8
poly win_frost4 243,79 225,79 243,62 mix:15,7@0.8
dots glint1 185,34 220,40 190,70 c15
dots glint2 235,32 182,58 238,72 c7
rect puerta_habitacion 65,24,50,72 0
rect puerta_habitacion_inner 67,26,46,68 8
rect puerta_habitacion_panel1 71,30,38,28 mix:8,0@0.4 e0
rect puerta_habitacion_panel2 71,62,38,28 mix:8,0@0.4 e0
ellipse puerta_habitacion_knob 73,60,2,2 7
rect puerta_habitacion_bar 62,54,56,5 0
rect puerta_habitacion_bar_in 63,55,54,3 7
rect puerta_habitacion_open 65,24,50,72 0
rect puerta_habitacion_open_dark 67,26,46,68 0
poly puerta_habitacion_open_door 67,26 50,20 50,92 67,94 8 e0
rect table_top 220,84,55,5 0
rect table_surf 221,85,53,3 7
rect table_leg_l 224,89,4,26 mix:8,0@0.5 e0
rect table_leg_r 267,89,4,26 mix:8,0@0.5 e0
rect table_shadow 220,115,54,6 mix:,0@0.7
rect bed_frame 35,88,65,28 0
rect bed_mattress 37,90,61,12 mix:7,8@0.5
rect bed_blanket 50,88,48,16 mix:8,0@0.4
rect bed_pillow 38,89,12,8 15 e0
rect bed_leg1 36,116,3,8 0
rect bed_leg2 97,116,3,8 0
rect bed_shadow 35,122,65,6 mix:,0@0.7`,
    cycles: [
      {
        name: "frost_glint",
        areas: ["glint1", "glint2"],
        colors: [15, 7, 8],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: [],
    overlays: [{ object: "radio_galena", at: [235, 70] }, { object: "palanca_hierro", at: [140, 105] }]
  },
  pasillo: {
    version: 1,
    shot: "lamplight; a narrow pine corridor looking north toward the lit cantina doorway; {floor}, {door}, {lamp}; moves: lamp light",
    draw: `rect back_wall 0,0,320,136 0
rect cantina_bg 132,32,56,72 fade:14,6/160,32/160,104
rect cantina_floor 132,88,56,16 6
line cantina_beam 132,32 188,32 c0
line cantina_side_l 132,32 132,104 c0
line cantina_side_r 188,32 188,104 c0
poly ceil 0,0 320,0 196,28 124,28 fade:0,6/160,0/160,28
line beam_1 124,28 0,0 c0
line beam_2 196,28 320,0 c0
line beam_c 124,28 196,28 c0
poly wall_l 0,0 124,28 124,104 0,136 fade:6,0/124,64/0,64
poly wall_r 320,0 196,28 196,104 320,136 fade:6,0/196,64/320,64
poly floor 0,136 124,104 196,104 320,136 fade:6,0/160,104/160,136
line plank_1 138,104 70,136 c0
line plank_2 152,104 120,136 c0
line plank_3 168,104 200,136 c0
line plank_4 182,104 250,136 c0
line wall_plank_l1 0,34 124,46 c0
line wall_plank_l2 0,68 124,68 c0
line wall_plank_l3 0,102 124,88 c0
line wall_plank_r1 320,34 196,46 c0
line wall_plank_r2 320,68 196,68 c0
line wall_plank_r3 320,102 196,88 c0
poly door_l 40,40 84,48 84,112 40,126 mix:6,0@0.6 e0
line door_l_frame 38,38 86,46 86,114 38,128 c0
poly door_r 280,40 236,48 236,112 280,126 mix:6,0@0.6 e0
line door_r_frame 282,38 234,46 234,114 282,128 c0
ellipse glow_cantina 160,64,36,36 mix:,14@0.2
ellipse glow_cantina_inner 160,64,20,24 mix:,14@0.35
rect table_far 144,78,32,8 mix:6,0@0.4 e0
rect chair_far 136,74,6,14 mix:6,0@0.5 e0
rect bottle_far 156,72,3,6 1
poly arch_top 122,26 198,26 190,34 130,34 0
line arch_frame_l 122,26 122,105 c0
line arch_frame_r 198,26 198,105 c0
line wire_lamp 160,28 160,42 c0
rect lamp_top 156,42,8,3 0
rect lamp_glass 157,45,6,8 mix:14,15@0.3 e0
rect lamp_base 156,53,8,3 0
dots lamp_flame 160,48 160,49 c14
ellipse lamp_glow_1 160,49,18,14 mix:,14@0.25
ellipse lamp_glow_2 160,49,32,24 mix:,14@0.12
poly rug 140,104 180,104 220,136 100,136 mix:4,0@0.5 e0
line rug_edge_l 140,104 100,136 c4
line rug_edge_r 180,104 220,136 c4
line coat_peg 220,54 220,58 c0
poly coat_shape 216,58 226,60 228,88 214,86 0
line window_slit 120,44 122,44 c9
line window_slit2 120,48 122,48 c9
dots dust 152,58 168,62 148,70 172,52 c14`,
    cycles: [
      {
        name: "lamp_flicker",
        areas: ["lamp_flame", "lamp_glass"],
        colors: [14, 12, 15],
        style: "flicker",
        ms: [400, 1200]
      }
    ],
    loops: [],
    overlays: [{ object: "moneda_plata", at: [140, 112] }]
  },
  cantina: {
    version: 1,
    shot: "lamplight; a low wooden mining saloon bar counter with bottles and the {tabernero} behind it, lit by an overhead lamp; {puerta} to the east; moves: lamp flicker",
    draw: `rect bg 0,0,320,136 0
rect wall_back 0,0,320,80 fade:0,6/160,0/160,80
rect floor 0,80,320,56 mix:6,0@0.6
rect sawdust 0,90,320,46 mix:14,6@0.75
poly ceiling_beam 0,0 320,0 320,18 0,18 0 e6
poly beam_post_l 20,0 32,0 32,80 20,80 mix:6,0@0.5 e0
poly beam_post_r 290,0 302,0 302,80 290,80 mix:6,0@0.5 e0
rect shelf_top 40,24,240,6 6 e0
rect shelf_mid 40,42,240,6 6 e0
rect bottles_top 48,12,224,12 mix:1,0@0.4
rect bottles_mid 48,30,224,12 mix:4,0@0.4
rect bottle_1 52,14,6,10 2 e0
rect bottle_2 62,13,5,11 4 e0
rect bottle_3 70,12,7,12 1 e0
rect bottle_4 82,14,6,10 14 e0
rect bottle_5 110,13,6,11 2 e0
rect bottle_6 120,12,5,12 6 e0
rect bottle_7 130,14,7,10 4 e0
rect bottle_8 180,13,6,11 1 e0
rect bottle_9 192,12,5,12 14 e0
rect bottle_10 202,14,7,10 2 e0
rect bottle_11 240,12,6,12 4 e0
rect bottle_12 252,13,6,11 6 e0
rect bottle_13 56,32,6,10 4 e0
rect bottle_14 68,31,5,11 1 e0
rect bottle_15 80,30,6,12 2 e0
rect bottle_16 114,31,7,11 14 e0
rect bottle_17 126,32,5,10 6 e0
rect bottle_18 184,30,6,12 4 e0
rect bottle_19 196,31,7,11 2 e0
rect bottle_20 236,32,6,10 1 e0
rect bottle_21 248,30,5,12 14 e0
poly puerta_frame 272,28 316,28 316,92 272,92 0 e6
poly puerta 276,32 312,32 312,92 276,92 mix:6,0@0.3 e0
rect puerta_window 282,38,24,24 1 e0
line puerta_cross_h 282,50 306,50 c0
line puerta_cross_v 294,38 294,62 c0
rect door_knob 280,64,3,3 14
poly bar_back 60,60 260,60 260,82 60,82 mix:6,0@0.7 e0
poly tabernero_body 142,34 178,34 182,78 138,78 mix:8,0@0.4 e0
ellipse tabernero_head 160,26,8,10 mix:6,14@0.4 e0
poly tabernero_apron 148,46 172,46 176,78 144,78 15 e0
poly tabernero_arm_l 138,38 146,38 140,68 132,66 8 e0
poly tabernero_arm_r 174,38 182,38 188,66 180,68 8 e0
rect tabernero_cloth 134,64,12,10 7 e0
poly counter_top 30,76 260,76 270,88 20,88 14 e6
poly counter_front 20,88 270,88 270,126 20,126 6 e0
rect counter_panel_1 36,94,48,26 mix:6,0@0.5 e0
rect counter_panel_2 96,94,48,26 mix:6,0@0.5 e0
rect counter_panel_3 156,94,48,26 mix:6,0@0.5 e0
rect counter_panel_4 214,94,48,26 mix:6,0@0.5 e0
poly footrail 16,122 274,122 274,126 16,126 8 e0
ellipse stool1_top 54,104,14,5 6 e0
poly stool1_leg1 46,108 44,132 48,132 49,108 0
poly stool1_leg2 62,108 64,132 60,132 59,108 0
ellipse stool2_top 120,104,14,5 6 e0
poly stool2_leg1 112,108 110,132 114,132 115,108 0
poly stool2_leg2 128,108 130,132 126,132 125,108 0
ellipse stool3_top 210,104,14,5 6 e0
poly stool3_leg1 202,108 200,132 204,132 205,108 0
poly stool3_leg2 218,108 220,132 216,132 215,108 0
line lamp_cord 160,0 160,12 c0
poly lamp_shade 150,12 170,12 176,18 144,18 8 e0
ellipse lamp_bulb 160,20,4,3 14
ellipse lamp_glow_1 160,24,18,10 mix:,14@0.4
ellipse lamp_glow_2 160,30,36,18 mix:,14@0.2
ellipse lamp_glow_pool 160,82,70,14 mix:,14@0.3
rect glass_bar 100,72,5,6 15 e0
rect glass_bar2 220,72,5,6 15 e0
poly glass_shadow 98,78 108,78 106,81 96,81 mix:0,6@0.5
poly glass_shadow2 218,78 228,78 226,81 216,81 mix:0,6@0.5
rect lamp_flicker_1 159,20,2,2 12
rect lamp_flicker_2 160,21,2,2 14`,
    cycles: [
      {
        name: "lamp_flicker",
        areas: ["lamp_flicker_1", "lamp_flicker_2"],
        colors: [14, 12, 6],
        style: "flicker",
        ms: [400, 1800]
      }
    ],
    loops: [],
    overlays: [{ object: "moneda_plata", at: [180, 74] }]
  },
  calle_mayor: {
    version: 1,
    shot: "lowsun; the thawing muddy main street of a 1923 mining town at early dawn with a wooden bridge ahead and the reporter waiting; {periodista}, {puente}, {cantina}, {almacen mina}; moves: nothing",
    draw: `rect sky 0,0,320,45 fade:9,14/160,0/160,45
poly mountains 0,45 40,25 90,40 140,20 200,38 270,18 320,40 320,50 0,50 mix:1,8@0.5
poly colliery_bg 180,42 195,28 205,28 215,42 215,50 180,50 0
line headframe_l 195,28 190,50 c8
line headframe_r 205,28 210,50 c8
line headframe_x1 193,36 207,44 c8
line headframe_x2 207,36 193,44 c8
rect ground_base 0,45,320,91 6
poly bridge_arch 120,45 200,45 205,62 115,62 mix:8,0@0.5 e0
poly bridge_road 125,50 195,50 202,58 118,58 mix:6,8@0.3
line bridge_rail_top 118,48 202,48 c0
line bridge_post_1 130,48 130,55 c0
line bridge_post_2 150,48 150,55 c0
line bridge_post_3 170,48 170,55 c0
line bridge_post_4 190,48 190,55 c0
poly river_bed 125,58 195,58 210,75 110,75 fade:1,9/160,58/160,75
poly mud_street 0,60 320,60 320,136 0,136 fade:6,0/160,60/160,136
poly snow_patch_l1 0,65 60,60 80,72 20,80 mix:15,7@0.4
poly snow_patch_r1 250,62 320,66 320,82 230,76 mix:15,7@0.4
poly snow_patch_c1 130,78 185,76 175,85 140,86 mix:15,7@0.6
poly snow_patch_fg 40,110 110,105 130,125 15,135 mix:15,7@0.3
poly snow_patch_fg2 220,115 295,108 315,130 200,135 mix:15,7@0.3
poly cantina_facade 0,35 95,48 95,115 0,125 6 e0
poly cantina_roof 0,25 98,40 95,48 0,35 8 e0
poly cantina_porch 0,70 85,78 85,110 0,118 mix:6,0@0.6
line cantina_pillar1 30,73 30,115 c0
line cantina_pillar2 75,77 75,111 c0
rect cantina_win1 15,50,22,18 14 e0
rect cantina_win2 50,54,22,18 14 e0
line cantina_win1_bar 26,50 26,68 c0
line cantina_win2_bar 61,54 61,72 c0
poly cantina_door 40,82 65,85 65,112 40,110 0
poly almacen_facade 225,48 320,35 320,125 225,115 mix:6,8@0.5 e0
poly almacen_roof 222,40 320,25 320,35 225,48 8 e0
rect almacen_door 245,75,35,40 0 e8
line almacen_beam 245,75 280,75 c6
rect almacen_win 290,52,20,16 14 e0
line almacen_win_bar 300,52 300,68 c0
line rut_l1 95,90 135,136 c0
line rut_r1 215,90 185,136 c0
ellipse puddle1 160,105,28,6 1
ellipse puddle1_shine 158,104,20,3 9
ellipse puddle2 110,125,18,4 1
ellipse lamp_glow 218,65,10,10 mix:,14@0.3
line lamp_post 218,65 218,88 c0
rect lamp_head 216,63,5,6 14 e0
line lamp_arm 225,70 218,65 c0
poly periodista_shadow 160,112 178,112 185,115 155,115 mix:,0@0.7
poly periodista 158,74 164,74 167,79 168,98 165,112 157,112 154,98 155,79 0
ellipse periodista_head 161,71,3,4 6
rect periodista_hat 157,67,8,2 0
rect periodista_hat_crown 159,64,5,3 0
poly periodista_coat 155,75 167,75 169,100 153,100 mix:6,0@0.4
rect periodista_legs 158,100,2,12 0
rect periodista_leg_r 162,100,2,12 0
rect periodista_pad 166,84,3,4 15`,
    cycles: [],
    loops: [],
    overlays: []
  },
  puente: {
    version: 1,
    shot: "fog; an old stone bridge over a turbulent thawing river at early dawn; {puente}, {rio}, {orilla rio}, {minero retirado}; moves: river ripples",
    draw: `rect sky 0,0,320,50 fade:7,15/160,0/160,50
poly mtns_far 0,42 45,30 90,38 150,22 210,34 275,25 320,38 320,52 0,52 mix:8,7@0.6
poly mtn_snow 140,24 150,22 162,28 156,31 144,28 15
poly mtn_snow2 268,27 275,25 285,31 278,33 15
rect fog_band 0,40,320,16 mix:7,15@0.4
poly bank_left 0,50 80,50 100,75 75,135 0,135 mix:8,0@0.5 e0
poly bank_right 240,50 320,50 320,135 235,135 220,80 mix:8,0@0.5 e0
poly rio 75,50 245,50 250,135 70,135 fade:1,3/160,50/160,135
poly snow_patch1 10,55 55,52 48,68 8,62 15
poly snow_patch2 260,56 310,54 295,72 250,65 15
poly snow_patch3 245,95 285,90 290,110 240,105 15
line path_east 180,95 210,98 250,112 280,128 c8
line path_east_edge 180,96 210,99 250,113 280,129 c0
poly puente_arch_bg 110,105 110,65 210,65 210,105 160,82 0
poly puente_pillar_l 85,55 115,55 115,115 85,115 mix:8,0@0.4 e0
poly puente_pillar_r 205,55 235,55 235,115 205,115 mix:8,0@0.4 e0
poly puente_arch 100,52 220,52 220,80 205,74 160,62 115,74 100,80 mix:7,8@0.5 e0
poly puente_road 70,72 250,72 240,82 80,82 mix:8,7@0.3 e0
rect puente_parapet_far 75,60,170,8 mix:8,0@0.6 e0
rect puente_parapet_near 65,78,190,10 mix:7,8@0.4 e0
line parapet_top 65,78 255,78 c15
line parapet_bot 65,88 255,88 c0
rect pillar_cap_l 82,52,35,4 7 e0
rect pillar_cap_r 203,52,35,4 7 e0
poly ice_block1 120,110 135,108 142,116 125,118 15 e0
poly ice_block2 170,122 190,120 185,129 168,127 15 e0
poly ice_block3 145,85 158,83 154,90 142,89 11 e0
line rip1 100,68 125,68 c11
line rip2 180,72 205,72 c3
line rip3 130,95 165,95 c11
line rip4 160,102 195,102 c3
line rip5 95,118 135,118 c11
line rip6 185,115 220,115 c3
line rip7 130,128 175,128 c11
poly minero_retirado_body 128,52 136,52 138,74 126,74 8 e0
ellipse minero_retirado_head 132,47,3,4 6 e0
poly minero_retirado_hat 127,45 137,45 135,42 129,42 0
poly minero_retirado_arm 126,55 124,66 128,66 130,55 0
line cane 124,64 121,78 c0`,
    cycles: [
      {
        name: "river_flow",
        areas: ["rip1", "rip2", "rip3", "rip4", "rip5", "rip6", "rip7"],
        colors: [1, 3, 11],
        style: "rotate",
        ms: 400
      }
    ],
    loops: [],
    overlays: []
  },
  orilla_rio: {
    version: 1,
    shot: "fog; snowy riverbank with melting ice and water under dawn light; {bloque hielo}; moves: water ripples",
    draw: `rect sky 0,0,320,55 fade:15,7/160,0/160,55
poly distant_hills 0,42 60,35 140,40 220,32 320,38 320,55 0,55 mix:8,7@0.5
poly forest_line 0,48 45,44 110,47 180,43 260,48 320,44 320,58 0,58 mix:0,8@0.5
poly river_far 0,56 120,58 240,57 320,60 320,82 0,80 8
poly river_water 0,68 140,66 260,69 320,70 320,102 0,98 fade:8,0/160,68/160,102
line rip1 40,74 70,74 c7
line rip2 120,78 160,78 c15
line rip3 200,73 235,73 c7
line rip4 80,85 130,85 c15
line rip5 180,88 240,88 c7
line rip6 260,82 295,82 c15
line rip7 30,92 75,92 c7
line rip8 140,94 190,94 c15
poly west_slope 0,30 50,45 80,75 60,136 0,136 mix:7,8@0.4 e0
poly bridge_arch 0,32 35,38 45,55 30,70 0,65 mix:0,8@0.7 e0
poly bank_ground 40,85 110,75 220,76 320,82 320,136 40,136 fade:7,8/160,85/160,136
poly bank_snow1 60,88 120,80 180,82 150,96 70,98 15
poly bank_snow2 190,84 260,83 310,88 280,102 210,98 15
poly bank_snow3 80,108 170,104 220,112 180,128 90,126 15
poly pebbles1 80,95 95,92 105,98 88,102 mix:0,8@0.5 e0
poly pebbles2 140,90 155,88 162,94 148,97 mix:0,8@0.5 e0
poly pebbles3 220,92 238,89 245,96 228,100 mix:0,8@0.5 e0
poly pebbles4 110,120 128,116 135,124 118,128 mix:0,8@0.5 e0
poly pebbles5 240,110 262,106 270,116 248,122 mix:0,8@0.5 e0
poly pebbles6 170,122 185,118 192,126 178,130 mix:0,8@0.5 e0
ellipse shadow_ice 160,112,36,12 mix:,0@0.7
poly bloque_hielo 130,95 155,82 188,85 195,102 170,115 135,110 mix:15,7@0.3 e15
poly bloque_hielo_top 132,95 155,83 186,86 165,94 15
poly bloque_hielo_side 165,94 186,86 194,102 170,114 mix:7,8@0.5 e0
poly bloque_hielo_front 132,95 165,94 170,114 135,110 mix:15,8@0.3 e7
line bloque_hielo_crack 150,92 158,102 154,108 c0
dots bloque_hielo_glint 140,94 141,94 155,85 166,95 167,95 c15
line shore_edge 40,86 110,75 220,76 320,83 c0`,
    cycles: [{ name: "ripples", areas: ["rip3"], colors: [8, 7, 15], style: "rotate", ms: 500 }],
    loops: [],
    overlays: [{ object: "caja_metalica", at: [152, 96] }]
  },
  almacen_mina: {
    version: 1,
    shot: "lamplight; a damp mine storehouse with chestnut beams, tools and an open doorway west; {pico minero}; moves: nothing",
    draw: `rect backwall 0,0,320,136 0
rect wall_boards 40,16,240,100 fade:6,0/160,20/160,116
poly beam_top 0,0 320,0 320,18 0,18 mix:6,0@0.3
line beam_edge 0,18 320,18 c0
poly post_left 30,0 48,0 48,136 30,136 mix:6,0@0.4 e0
poly post_right 272,0 290,0 290,136 272,136 mix:6,0@0.5 e0
poly beam_mid1 110,0 122,0 122,120 110,120 mix:6,0@0.6 e0
poly beam_mid2 200,0 212,0 212,120 200,120 mix:6,0@0.6 e0
rect door_outer 0,24,40,112 0
poly door_opening 0,28 32,28 32,136 0,136 9 e0
poly snow_outside 0,110 32,106 32,136 0,136 15
poly floor 0,112 320,112 320,136 0,136 fade:6,0/160,112/160,136
line floor_line 32,112 320,112 c0
rect window_glow 140,24,40,32 9 e0
line win_bars_v 160,24 160,56 c0
line win_bars_h 140,40 180,40 c0
ellipse light_cone 160,42,48,28 mix:,14@0.2
poly shelf_top 130,68 190,68 190,72 130,72 mix:6,0@0.2 e0
poly shelf_bot 130,88 190,88 190,92 130,92 mix:6,0@0.2 e0
rect shelf_leg_l 132,68,4,44 0
rect shelf_leg_r 184,68,4,44 0
rect jar_1 138,60,6,8 8 e0
rect jar_2 148,58,7,10 7 e0
rect jar_3 166,62,8,6 6 e0
rect box_1 140,78,14,10 mix:6,0@0.5 e0
rect box_2 160,76,16,12 mix:6,0@0.3 e0
poly barrels_l 56,84 80,84 82,120 54,120 mix:6,0@0.4 e0
line b_hoop_1 56,92 80,92 c8
line b_hoop_2 55,108 81,108 c8
poly barrels_r 226,80 252,80 254,120 224,120 mix:6,0@0.5 e0
line b_hoop_3 226,90 252,90 c8
line b_hoop_4 225,106 253,106 c8
poly sack 88,102 108,102 112,124 84,124 mix:14,6@0.6 e0
poly planks_stack 198,104 224,96 226,124 200,124 mix:6,0@0.3 e0
line planks_lines 198,110 224,102 c0
line planks_lines2 199,116 225,108 c0
line snow_patch 0,126 40,126 c15
poly snow_drift 24,122 46,122 50,132 20,132 mix:15,9@0.4`,
    cycles: [],
    loops: [],
    overlays: [{ object: "pico_minero", at: [104, 98] }]
  },
  despacho_alcalde: {
    version: 1,
    shot: "lamplight; mayor's office with burning fireplace, heavy desk with dossiers, and the mayor standing in silhouette; {chimenea}, {escritorio}, {legajos}, {puerta}, {alcalde}; moves: fire in fireplace",
    draw: `rect back_wall 0,0,320,100 fade:6,0/160,20/160,95
rect floor 0,100,320,36 mix:6,0@0.7
line baseboard 0,100 320,100 c0
rect wnd_frame 48,15,42,60 0
rect wnd_glass 50,17,38,56 1
line wnd_mull_v 69,17 69,72 c0
line wnd_mull_h 50,45 87,45 c0
poly wnd_snow 50,68 87,68 87,72 50,72 15
rect door_frame 140,16,46,84 0
rect puerta 143,19,40,81 6 e0
line door_panel_top 148,25 178,25 c0
line door_panel_bot 148,60 178,60 c0
rect door_p1 148,28,30,26 mix:6,0@0.4 e0
rect door_p2 148,63,30,32 mix:6,0@0.4 e0
dots door_knob 146,62 c14
rect chimenea_mantel 220,30,64,10 6 e0
rect chimenea_body 226,40,52,60 8 e0
rect chimenea_hearth 236,58,32,42 0
poly hearth_arch 236,58 252,50 268,58 0
ellipse glow_far 252,80,34,24 mix:,14@0.2
ellipse glow_mid 252,80,22,16 mix:,14@0.4
rect hearth_bed 242,92,20,6 0
rect log_1 244,91,16,4 6
rect bookcase_left 10,20,28,80 0
rect bookcase_shelves 12,22,24,76 6 e0
line shelf_1 12,40 35,40 c0
line shelf_2 12,58 35,58 c0
line shelf_3 12,76 35,76 c0
rect books_row1 13,28,22,12 4
rect books_row2 13,46,22,12 14
rect books_row3 13,64,22,12 8
poly desk_shadow 80,118 200,118 215,134 65,134 mix:,0@0.7
rect escritorio_back 85,82,105,30 6 e0
rect escritorio_top 80,78,115,8 6 e0
line desk_lip 80,86 195,86 c14
rect desk_leg_l 85,86,12,30 0
rect desk_leg_r 178,86,12,30 0
rect desk_modesty 97,88,81,20 mix:6,0@0.5 e0
rect legajos_stack1 92,68,18,10 7 e0
rect legajos_stack2 94,62,14,6 15 e0
rect legajos_ajar 120,74,24,4 15 e0
line paper_mid 132,74 132,78 c0
rect lamp_base 165,74,10,4 0
rect lamp_stem 169,66,2,8 14
ellipse lamp_shade 170,64,8,4 14 e0
ellipse lamp_pool 170,82,24,8 mix:,14@0.3
rect rug 110,105,100,28 4 e0
rect rug_inner 114,108,92,22 mix:4,14@0.3 e0
poly mayor_shadow 200,126 225,126 235,135 190,135 mix:,0@0.7
rect alcalde_leg_l 208,98,5,28 0
rect alcalde_leg_r 216,98,5,28 0
poly alcalde_coat 202,52 226,52 228,102 200,102 0
rect alcalde_arm_l 198,54,5,30 0
rect alcalde_arm_r 225,54,6,28 0
ellipse alcalde_head 214,42,5,6 0
poly alcalde_hat 206,40 222,40 219,34 209,34 0
line alcalde_rim 204,40 224,40 c0
line alcalde_edge 227,54 229,100 c14
line fireplace_mantel_lit 220,30 284,30 c14
line floor_trim_lit 210,100 290,100 c14
dots ember_dots 246,88 250,86 258,89 254,84 c14`,
    cycles: [
      {
        name: "glow_flicker",
        areas: ["glow_far", "glow_mid"],
        colors: [14, 6, 4],
        style: "flicker",
        ms: [400, 900]
      }
    ],
    loops: [
      {
        name: "fire_anim",
        at: [244, 74],
        frames: [
          [
            "....44....",
            "...4cc4...",
            "..4ceec4..",
            ".4ceeeec4.",
            ".4ceeeec4.",
            "4ceeeeeec4",
            "4ceeeeeec4",
            "4ceeeeeec4",
            "4eeeeeeee4",
            "4eeeeeeee4"
          ],
          [
            "...444....",
            "..4cc44...",
            ".4ceec4...",
            "4ceeeec4..",
            "4ceeeeec4.",
            "4ceeeeeec4",
            ".4ceeeeec4",
            "4ceeeeeec4",
            "4eeeeeeee4",
            "4eeeeeeee4"
          ],
          [
            "....44....",
            "...4cc4...",
            "...4ceec4.",
            "..4ceeeec4",
            ".4ceeeeec4",
            "4ceeeeeec4",
            "4ceeeeec4.",
            "4ceeeeeec4",
            "4eeeeeeee4",
            "4eeeeeeee4"
          ],
          [
            ".....44...",
            "...44cc4..",
            "..4ceec4..",
            ".4ceeeec4.",
            ".4ceeeec4.",
            "4ceeeeeec4",
            "4ceeeeeec4",
            ".4ceeeeec4",
            "4eeeeeeee4",
            "4eeeeeeee4"
          ]
        ],
        style: "random",
        ms: 240
      }
    ],
    overlays: []
  }
};

export const endings = {
  entregar_carta_alcalde: {
    version: 1,
    shot: "lamplight; the mayor at his wooden desk locking away the written confession while dawn enters; moves: fireplace embers",
    draw: `rect back_wall 0,0,320,95 fade:6,0/160,0/160,95
rect floor 0,95,320,41 mix:6,0@0.6
rect wnd_frame 195,14,46,62 0
rect wnd_glass 198,17,40,56 1
rect wnd_sky 198,35,40,38 9
rect wnd_mtn 198,42,40,18 mix:1,0@0.5
line wnd_mull_v 218,17 218,72 c0
line wnd_mull_h 198,45 237,45 c0
ellipse wnd_dawn_glow 218,50,30,25 mix:,14@0.25
rect shelf_l 10,18,42,76 0
rect shelf_l_in 12,20,38,72 mix:6,0@0.7
rect shelf_b1 14,24,34,14 6
rect shelf_b2 14,44,34,14 4
rect shelf_b3 14,64,34,22 mix:6,0@0.4
rect shelf_r 268,18,42,76 0
rect shelf_r_in 270,20,38,72 mix:6,0@0.7
rect shelf_rb1 272,25,34,18 mix:6,0@0.5
rect shelf_rb2 272,50,34,16 6
rect shelf_rb3 272,72,34,14 4
rect fplace_arch 245,68,36,48 0
rect fplace_in 249,76,28,38 mix:4,0@0.6
ellipse fire_glow 263,98,22,14 mix:,14@0.35
poly flame_base 257,108 269,108 266,97 263,94 260,98 4
poly flame_mid 259,108 267,108 265,99 263,96 261,100 14
poly flame_tip 262,94 264,94 263,90 12
rect rug 90,105,130,28 mix:4,0@0.5 e0
line rug_edge 92,106 218,106 c6
rect desk_shadow 80,108,110,22 mix:,0@0.7
rect desk_body 82,72,96,44 0
rect desk_face 84,74,92,40 mix:6,0@0.3
rect desk_panel_l 86,78,26,32 0
rect desk_drawer_top 88,80,22,8 6
rect desk_drawer_mid 88,90,22,8 6
rect desk_drawer_open 88,100,22,8 mix:14,6@0.5
rect drawer_pull 97,83,4,2 14
rect drawer_pull2 97,93,4,2 14
rect drawer_pull3 97,103,4,2 0
rect desk_panel_r 148,78,26,32 0
rect desk_r_in 150,80,22,28 mix:6,0@0.5
rect desk_top 76,68,108,6 6 e0
line desk_hl 77,69 183,69 c14
rect desk_lamp_base 162,65,10,3 0
rect desk_lamp_stem 166,54,2,11 6
poly desk_lamp_shade 160,54 174,54 170,48 164,48 2
ellipse lamp_halo 167,58,18,12 mix:,14@0.3
rect paper_stack1 140,65,14,4 15 e0
rect paper_stack2 124,66,12,3 7 e0
poly mayor_chair 110,50 128,50 130,76 108,76 0
poly mayor_torso 112,52 126,52 130,86 108,86 0
poly mayor_coat 113,54 125,54 128,84 110,84 mix:8,0@0.6
ellipse mayor_head 119,42,5,6 0
poly mayor_collar 117,47 121,47 120,53 118,53 15
poly mayor_arm_r 124,56 136,66 132,70 122,60 0
poly mayor_arm_l 113,58 102,74 96,96 101,97 108,78 116,62 0
poly doc_hand 94,94 100,92 98,102 92,100 15 e0
line mayor_shoulder_hl 114,53 125,53 c7
line doc_glint 95,95 99,99 c14
rect door_frame 120,6,40,60 0
rect door_panel 122,8,36,58 mix:6,0@0.8
rect door_top_win 126,12,28,14 1
rect door_sky 126,18,28,8 9
line baseboard 0,94 320,94 c0`,
    cycles: [
      {
        name: "fireplace_embers",
        areas: ["flame_tip"],
        colors: [12, 14, 4],
        style: "flicker",
        ms: [400, 1200]
      }
    ]
  },
  entregar_carta_prensa: {
    version: 1,
    shot: "desertdawn; the journalist reading the revelatory letter in the thawing street at dawn; moves: shimmering meltwater",
    draw: `rect sky 0,0,320,68 fade:1,12/160,0/160,68
poly distant_mountains 0,55 45,42 90,52 140,38 190,48 240,36 290,50 320,44 320,68 0,68 mix:1,0@0.6
poly snow_peaks 45,42 60,48 50,52 40,48 12
poly snow_peaks_2 140,38 155,44 145,47 132,43 12
poly snow_peaks_3 240,36 258,43 248,46 232,41 12
rect mining_headframe 30,30,20,38 mix:0,1@0.7
line frame_struts 30,30 50,68 c0
line frame_struts_2 50,30 30,68 c0
poly village_left 0,50 25,48 45,54 75,52 85,68 0,68 0
poly village_right 235,52 260,46 295,50 320,48 320,68 235,68 0
rect roof_snow_l 5,49,18,3 12
rect roof_snow_r 262,45,28,3 12
rect ground_mud 0,68,320,68 fade:5,0/160,68/160,135
poly snow_patch_1 10,72 80,70 65,85 15,82 mix:12,1@0.4
poly snow_patch_2 230,75 310,71 295,88 240,84 mix:12,1@0.4
poly snow_patch_3 85,110 140,108 125,128 70,125 mix:12,1@0.5
poly snow_patch_4 210,115 285,112 265,134 195,130 mix:12,1@0.5
line melt_stream_1 60,86 95,98 120,115 110,135 c9
line melt_stream_2 250,88 220,102 185,122 175,135 c9
line melt_glint_1 80,92 88,95 c15
line melt_glint_2 105,106 112,110 c15
line melt_glint_3 235,95 228,99 c15
line melt_glint_4 200,112 192,118 c15
ellipse sun_glow 160,58,35,16 mix:,12@0.4
ellipse dawn_sun 160,58,14,7 12
poly puddles_center 130,95 190,95 210,112 110,112 mix:1,9@0.5
line puddle_rim 130,95 190,95 c12
rect street_lamp_post 98,45,2,45 0
poly street_lamp_head 95,41 103,41 101,45 97,45 0
ellipse lamp_dormant 99,43,2,2 12
poly shadow_person 125,122 195,122 180,129 110,129 mix:,0@0.7
poly leg_left 145,102 151,102 147,124 142,124 0
poly leg_right 155,102 161,102 165,124 159,124 0
poly coat_body 140,74 166,74 172,104 136,104 0
line coat_edge 140,74 136,104 c1
line coat_split 153,82 153,104 c1
poly arm_left 140,76 132,88 142,92 146,82 0
poly arm_right 164,76 172,86 160,92 156,82 0
poly hands_holding 144,88 158,88 156,94 146,94 5
rect letter_paper 147,84,10,7 15 e12
line letter_fold 147,87 157,87 c12
poly head_neck 149,67 155,67 155,74 149,74 0
ellipse fedora_brim 152,64,12,3 0
poly fedora_crown 146,55 158,55 157,63 147,63 0
line fedora_band 147,61 157,61 c5
dots morning_mist 120,62 135,60 182,61 205,63 c9`,
    cycles: [
      {
        name: "water_shimmer",
        areas: ["melt_glint_1", "melt_glint_2", "melt_glint_3", "melt_glint_4"],
        colors: [15, 9, 1],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ]
  }
};

export const cover = {
  shot: "the dwarf composition; lowsun palette; a detective in fedora stands before the massive thawing riverbank and towering wooden mine headframe at morning thaw; what secret emerges from the melting ice?; moves: river melt glints, mine headframe chimney smoke",
  draw: `rect sky 0,120,480,130 fade:14,9/240,120/240,250
poly mountain_back 0,210 110,165 240,195 360,160 480,210 480,250 0,250 mix:1,8@0.5
poly mountain_snow 100,169 110,165 135,178 120,182 15
poly mountain_snow2 345,166 360,160 380,172 368,175 15
rect mist_layer 0,230,480,30 mix:,9@0.4
poly mine_hill 0,240 180,215 320,230 480,210 480,320 0,320 mix:6,0@0.6
rect headframe_leg1 190,145,6,85 0
rect headframe_leg2 245,145,6,85 0
rect headframe_beam1 185,175,70,5 0
rect headframe_beam2 188,205,65,5 0
line headframe_cross1 192,150 248,205 c0
line headframe_cross2 248,150 192,205 c0
rect headframe_top 180,138,80,8 0
ellipse wheel_shadow 220,138,12,12 8
ellipse wheel 220,138,11,11 0
ellipse wheel_hub 220,138,3,3 14
poly mine_roof 260,195 330,195 345,225 245,225 0
rect mine_wall 252,225,85,35 6
rect mine_win1 265,232,10,14 14
rect mine_win2 290,232,10,14 14
rect mine_win3 315,232,10,14 14
rect mine_door 278,242,12,18 0
rect chimney 320,175,8,22 0
poly snow_patch1 30,245 90,240 120,252 50,258 15
poly snow_patch2 340,242 410,236 450,250 370,255 15
poly river_bed 0,280 480,265 480,470 0,470 fade:1,0/240,280/240,460
poly ice_bank_left 0,280 160,280 200,320 120,360 0,360 mix:9,15@0.5
poly ice_bank_right 320,270 480,265 480,350 300,350 mix:9,15@0.5
poly ice_floe1 130,370 240,360 270,390 150,405 15
poly ice_floe1_side 130,405 150,405 270,390 270,398 145,414 1
poly ice_floe2 260,320 360,310 390,335 285,348 11
poly ice_floe3 40,395 120,390 140,420 50,430 9
rect river_glint1 210,310,35,2 14
rect river_glint2 170,345,40,2 14
rect river_glint3 280,410,45,2 11
rect river_glint4 210,435,30,2 14
rect river_glint5 140,448,50,2 11
poly mud_bank_fore 60,420 420,410 480,470 0,470 fade:6,0/240,410/240,470
poly slush_snow 100,430 200,425 240,445 130,455 mix:9,15@0.4
poly slush_snow2 310,422 410,418 450,440 350,450 mix:9,15@0.4
poly melted_pool 215,445 285,440 305,465 195,468 0
poly lockbox_shadow 240,458 275,458 280,466 235,466 0
poly lockbox 245,448 268,446 272,458 243,460 6 e14
dots box_glint 246,449 268,447 c15
ellipse fedora_brim 175,372,16,3 0
rect fedora_crown 169,364,12,8 0
ellipse head_shape 175,375,5,6 0
poly coat_body 166,380 184,380 192,430 158,430 0
line coat_split 175,395 175,430 c8
rect left_leg 165,430,6,24 0
rect right_leg 179,430,6,23 0
rect left_boot 163,452,8,4 0
rect right_boot 179,451,8,4 0
line left_arm 168,382 162,408 c0
line right_arm 182,382 190,405 c0
rect briefcase 190,402,12,9 6
line coat_rim 166,380 158,430 c14
line hat_rim 160,372 176,370 c14
line pickaxe_handle 110,430 135,455 c6
poly pickaxe_head 106,434 114,426 116,430 108,438 7
rect cleared_bottom_band 0,470,480,90 bg`,
  cycles: [
    {
      name: "river_gleam",
      areas: ["river_glint1", "river_glint2", "river_glint4"],
      colors: [14, 11, 9, 1],
      style: "pingpong",
      ms: 420
    },
    {
      name: "water_shimmer",
      areas: ["river_glint3", "river_glint5"],
      colors: [11, 15, 14, 9],
      style: "pingpong",
      ms: 550
    }
  ],
  loops: [
    {
      name: "chimney_smoke",
      at: [320, 148],
      frames: [
        ["....77..", "..778...", ".788....", ".88.....", "..8.....", "..8....."],
        ["...77...", ".7788...", "..78....", "..88....", "...8....", "..8....."],
        [".77.....", "7788....", ".78.....", "..88....", "..8.....", "..8....."],
        ["..778...", ".788....", "..78....", "..88....", "...8....", "..8....."]
      ],
      style: "loop",
      ms: 320
    }
  ],
  titleAt: "top"
};

export const boxart = {
  shot: "the dwarf composition; lowsun palette; a solitary inspector watches the frozen river break apart as mining headframes tower in the dawn cold; what secrets will thaw?",
  draw: `rect sky 0,0,480,160 fade:14,9/240,160/240,0
rect sun_glow 180,100,120,60 mix:,14@0.3
ellipse sun 240,130,36,36 14
poly mt_back 0,140 70,80 150,120 220,70 310,130 400,65 480,110 480,160 0,160 mix:1,9@0.6
poly mt_mid 0,150 90,95 180,140 260,90 350,135 440,85 480,115 480,175 0,175 mix:6,1@0.5
poly headframe_far 340,70 355,50 370,70 362,145 348,145 0
line hf_far_cross1 345,65 365,95 c8
line hf_far_cross2 365,65 345,95 c8
rect mine_bldg 310,130,90,30 0
rect mine_roof 305,124,100,6 6
line mine_chimney 385,100 385,124 c0
rect town_ridge 0,155,480,35 fade:6,0/240,155/240,190
poly roof1 60,145 85,132 110,145 0
rect wall1 65,145,40,25 6
rect win1 75,152,6,8 14
poly roof2 120,148 145,136 170,148 0
rect wall2 125,148,40,20 8
poly church_spire 210,105 216,70 222,105 0
rect church_tower 210,105,12,50 6
line cross_v 216,62 216,70 c14
line cross_h 213,65 219,65 c14
rect bank_left 0,185,170,120 fade:6,0/0,185/0,305
rect bank_right 310,185,170,120 fade:6,0/480,185/480,305
poly river_bed 140,185 340,185 380,305 100,305 fade:1,0/240,185/240,305
poly ice_sheet1 170,190 280,188 260,215 150,210 15 e11
poly ice_sheet2 210,215 315,210 335,245 220,250 11 e15
poly ice_sheet3 130,225 205,220 190,265 115,260 9 e15
poly ice_sheet4 180,255 300,250 280,300 160,295 15 e11
poly water_gap1 190,210 260,215 220,250 150,210 1
poly water_gap2 280,248 340,245 350,285 295,295 0
rect snow_patch1 20,200,90,15 15
rect snow_patch2 360,210,100,20 15
rect snow_patch3 40,240,70,12 11
rect snow_patch4 380,250,80,18 11
poly headframe_big_l 370,185 380,110 390,110 405,185 0
poly headframe_big_r 400,185 415,110 425,110 440,185 0
line hf_big_b1 380,115 425,115 c8
line hf_big_b2 385,140 420,140 c8
line hf_big_x1 382,115 420,140 c0
line hf_big_x2 423,115 385,140 c0
line hf_big_b3 390,165 430,165 c8
line hf_big_x3 387,140 430,165 c0
line hf_big_x4 418,140 392,165 c0
ellipse wheel1 402,108,14,14 0
ellipse wheel1_in 402,108,9,9 14
ellipse wheel1_hub 402,108,3,3 0
poly promontory 70,230 165,240 155,305 60,305 0
rect prom_snow 75,230,85,8 15
rect shadow_man 115,246,30,5 mix:0,6@0.7
poly coat_legs 126,242 129,247 131,247 128,242 0
poly coat_legr 133,242 136,247 138,247 135,242 0
poly coat_body 123,205 138,205 142,242 122,242 0 e6
line rim_coat 138,206 142,242 c14
poly coat_collar 126,203 136,203 138,212 124,212 0
ellipse head 131,198,4,5 0
rect brim 123,195,17,2 0
poly crown 126,190 137,190 136,195 127,195 0
line hat_band 127,194 136,194 c6
line hat_rim 135,190 137,195 c14
poly arm_l 123,208 120,222 124,222 126,208 0
line scarf 132,204 135,215 c14
poly ice_clue 232,260 252,258 248,272 228,270 15
poly clue_box 237,263 245,262 244,268 236,269 6 e0
line clue_glint 234,259 238,259 c14
dots river_glints 160,205 270,200 300,235 210,280 250,290 c14
dots snow_glints 85,232 105,233 140,234 50,242 390,212 c15
rect cleared_bottom_band 0,305,480,95 bg`,
  titleAt: "bottom"
};

// The colour the cover and the box art stand on, as the world states it (BRIEF.md §7); a world that states none has none: the game measures it from the rooms.
export const bg = 6;
