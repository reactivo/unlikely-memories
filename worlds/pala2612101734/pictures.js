// Pictures for "La pala y el plomo" (shared by the world's languages): one per room (9) and one per ending (4), as the world's AI drew them in the short notation
// (BRIEF.md §7); the poster of its page (cover) and its box art. Written by tools/world.mjs add from the hand-in.

export default {
  deposito_de_cadaveres: {
    version: 1,
    shot: "cellar; cold underground mortuary with stone walls and a heavy wooden door to the north; {puerta deposito}; moves: dust motes in the slit of light (the dust recipe: motes)",
    draw: `rect bg 0,0,320,136 0
rect stone_wall 0,0,320,80 8
poly arch_top 100,10 220,10 226,80 94,80 0
rect arch_frame 104,14,112,66 6
line wall_c1 20,15 70,15 c0
line wall_c2 45,15 45,35 c0
line wall_c3 10,35 90,35 c0
line wall_c4 30,35 30,55 c0
line wall_c5 230,20 290,20 c0
line wall_c6 260,20 260,45 c0
line wall_c7 225,45 310,45 c0
line wall_c8 280,45 280,70 c0
line wall_c9 15,55 95,55 c0
line wall_c10 65,55 65,75 c0
rect dirt_far 0,80,320,16 6
rect dirt_mid 0,96,320,20 6 e0
rect dirt_fore 0,116,320,20 0
line dirt_str1 30,86 80,86 c0
line dirt_str2 140,90 190,90 c0
line dirt_str3 240,88 280,88 c0
line dirt_str4 60,104 120,104 c0
line dirt_str5 200,108 260,108 c0
line dirt_str6 80,124 160,124 c6
line dirt_str7 190,126 250,126 c6
poly puerta_deposito_open 108,18 108,80 128,78 128,24 6 e0
rect puerta_deposito_open_inner 128,24,84,56 0
poly puerta_deposito 108,18 212,18 212,80 108,80 6 e0
line puerta_deposito_p1 134,18 134,80 c0
line puerta_deposito_p2 160,18 160,80 c0
line puerta_deposito_p3 186,18 186,80 c0
rect puerta_deposito_b1 108,26,104,5 8 e0
rect puerta_deposito_b2 108,66,104,5 8 e0
rect puerta_deposito_lock 196,48,10,8 8 e0
dots puerta_deposito_rivets 114,28 140,28 166,28 192,28 206,28 114,68 140,68 166,68 192,68 206,68 c0
rect slit 158,16,4,64 14
poly light_patch 138,80 182,80 200,112 120,112 14
poly shadow_patch 130,80 190,80 182,80 138,80 6
rect table_top 18,72,54,6 6 e0
rect table_top_light 20,72,50,2 14
rect table_leg1 22,78,5,30 6 e0
rect table_leg2 63,78,5,30 6 e0
poly coffin 24,62 66,62 60,72 30,72 8 e0
poly coffin_rim 26,63 64,63 58,66 32,66 0
poly barrel 260,68 290,68 294,98 256,98 6 e0
line b_hoop1 259,76 291,76 c8
line b_hoop2 257,90 293,90 c8
line b_shade 286,68 290,98 c0
dots motes 148,30 152,42 166,35 150,56 168,52 146,70 172,68 142,86 164,84 152,94 176,96 136,102 160,105 178,104 146,110 c6`,
    cycles: [
      {
        name: "the dust motes",
        areas: ["motes"],
        colors: [6, 6, 6, 14, 15],
        style: "pingpong",
        scatter: true,
        ms: 380
      }
    ],
    loops: [],
    overlays: [{ object: "tubo_respiradero", at: [234, 82] }, { object: "barra_hierro", at: [78, 94] }]
  },
  callejon_trasero: {
    version: 1,
    shot: "goldenhour; a narrow dusty alley between weathered wooden shacks; {cobertizo}, {escombros}, {camposanto}; moves: the dust in the low sunbeam (the dust in a sunbeam recipe: a glint)",
    draw: `rect sky 0,0,320,50 14
rect sky_low 0,40,320,10 12
rect far_fence 140,42,90,14 6
line far_cross_v 170,36 170,48 c0
line far_cross_h 167,39 173,39 c0
line far_cross2_v 205,38 205,48 c0
line far_cross2_h 203,41 207,41 c0
rect wall_left_base 0,20,120,80 6
rect wall_left_shadow 0,20,120,80 mix:6,0@0.5
line left_p1 20,20 20,100 c0
line left_p2 50,20 50,100 c0
line left_p3 80,20 80,100 c0
line left_p4 110,20 110,100 c0
poly roof_left -10,16 125,24 120,30 -10,22 0
rect shed_right 220,15,100,85 6
rect shed_shade 220,15,30,85 0
poly roof_right 210,12 330,18 330,26 215,22 0
line right_p1 245,15 245,100 c0
line right_p2 275,15 275,100 c0
line right_p3 305,15 305,100 c0
rect ground_far 110,50,120,15 6
rect ground_mid 80,65,170,25 6
rect ground_near 0,90,320,46 6
poly ground_sun 120,50 200,50 240,135 110,135 14
poly ground_lowred 110,50 140,50 120,135 90,135 12
poly shadow_left 0,90 110,90 90,135 0,135 0
poly shadow_right 230,75 320,75 320,135 240,135 0
rect barrel 65,82,18,24 6 e0
line b_band1 65,88 83,88 c0
line b_band2 65,100 83,100 c0
poly junk_pile 195,85 240,80 250,105 185,105 6 e0
line junk_plank1 190,82 225,98 c12
line junk_plank2 205,102 245,86 c0
poly rubble 140,102 155,96 168,104 150,108 8 e0
line wheel_rim 85,92 100,107 c0
line wheel_spoke 92,99 97,95 c0
line fence_post1 145,50 145,62 c0
line fence_post2 160,52 160,63 c0
line fence_post3 180,51 180,62 c0
line fence_rail 140,54 190,55 c0
dots ground_cracks 135,70 145,72 155,68 180,80 160,88 190,92 140,118 175,125 c0
dots dust_motes 130,55 138,62 145,58 152,65 140,75 160,72 148,82 170,85 155,94 165,102 142,108 180,110 162,118 195,115 170,128 185,124 150,122 178,130 135,80 142,90 158,80 166,90 175,98 188,102 145,100 152,112 168,110 182,120 138,115 158,125 190,128 148,68 162,60 172,70 180,75 132,95 174,105 185,90 150,86 164,96 c6`,
    cycles: [
      {
        name: "the dust in the sunbeam",
        areas: ["dust_motes"],
        colors: [6, 6, 6, 14, 15],
        style: "pingpong",
        scatter: true,
        ms: 380
      }
    ],
    loops: [],
    overlays: [{ object: "llave_cobertizo", at: [150, 104] }]
  },
  patio_del_camposanto: {
    version: 1,
    shot: "goldenhour; an open grave and an ominous gravedigger in a dry western cemetery; {sepulturero}, {fosa abierta}, {lapida marcada}, {candado cobertizo}; moves: the dry grass tufts (the grass in the wind recipe: a rotate)",
    draw: `rect sky 0,0,320,44 12
rect sun_haze 0,34,320,10 14
poly hills 0,44 80,36 180,41 260,37 320,42 320,44 0,44 4
rect ground_far 0,44,320,20 6
rect ground_mid 0,64,320,32 6
rect ground_near 0,96,320,40 4
poly shed_wall 206,20 286,16 286,66 206,68 6 e0
poly shed_roof 198,20 246,10 294,16 206,20 4 e0
rect shed_door_frame 226,30,32,38 0
rect candado_cobertizo 228,32,28,36 6 e0
rect candado_padlock 238,48,8,10 14 e0
line shed_plank1 216,20 216,68 c0
line shed_plank2 268,18 268,66 c0
rect candado_cobertizo_open 228,32,28,36 0
poly cross1 50,48 53,48 53,68 50,68 6
poly cross1_bar 46,54 57,54 57,57 46,57 6
poly cross2 90,52 92,52 94,74 91,74 6
poly cross2_bar 86,58 97,56 96,59 86,61 6
poly cross3 160,56 163,56 163,78 160,78 6
poly cross3_bar 156,62 167,62 167,65 156,65 6
poly mound1 40,68 70,64 74,70 38,71 12
poly mound2 82,73 104,70 108,76 80,77 12
poly fosa_abierta 108,82 174,80 186,112 96,114 0
poly grave_edge 96,114 186,112 188,115 94,117 6
poly dirt_pile 68,86 102,80 106,108 62,104 12 e6
poly lapida_marcada 188,82 208,80 206,104 186,105 8 e0
line lapida_crack 194,86 198,92 c0
poly sepulturero_legs 134,70 146,70 148,84 132,84 0
poly sepulturero_coat 130,46 150,46 154,74 126,74 4 e0
poly sepulturero_arm 126,50 122,66 128,68 132,54 4
poly sepulturero_head 136,36 144,36 144,46 136,46 6
poly sepulturero_hat 128,36 152,36 148,32 132,32 0
line sepulturero_shovel 122,54 116,92 c8
poly sepulturero_blade 112,90 120,88 118,98 110,96 8 e0
line grass_twin1 24,116 27,112 30,116 c4
line grass_twin2 198,124 201,120 204,124 c4
line grass1 24,116 25,112 28,116 c14
line grass2 198,124 199,120 202,124 c14
line grass_still1 78,126 80,121 82,126 c14
line grass_still2 270,118 272,114 275,118 c14
dots stones 52,102 118,122 214,110 252,128 c8`,
    cycles: [
      {
        name: "the dry grass tufts",
        areas: ["grass_twin1", "grass_twin2"],
        colors: [14, 14, 4],
        rest: 57,
        style: "rotate",
        sweep: [4, 27],
        ms: 150
      }
    ],
    loops: [],
    overlays: []
  },
  cobertizo_de_herramientas: {
    version: 1,
    shot: "goldenhour; a tool shed stacked with coffin planks, worn shovels, and a small metal lockbox; {caja fuerte pequena}, {shovels}, {planks}; moves: the dust in the low sunbeam (the dust in a sunbeam recipe: a pingpong)",
    draw: `rect wall_back 0,0,320,84 6
rect wall_plank_1 0,16,320,2 0
rect wall_plank_2 0,34,320,2 0
rect wall_plank_3 0,52,320,2 0
rect wall_plank_4 0,70,320,2 0
rect beam_left 28,0,8,84 0
rect beam_right 284,0,8,84 0
rect beam_mid 156,0,8,84 0
rect beam_cross 0,22,320,6 0
rect floor_band_3 0,84,320,14 4
rect floor_band_2 0,98,320,18 6
rect floor_band_1 0,116,320,20 0
line plank_seam_1 40,84 20,136 c0
line plank_seam_2 110,84 95,136 c0
line plank_seam_3 180,84 175,136 c0
line plank_seam_4 250,84 265,136 c0
poly coffin_stack_l 34,42 74,38 88,88 30,92 0
poly coffin_front_l 36,44 72,40 84,86 32,90 6
line coffin_grain_l1 44,48 56,86 c0
line coffin_grain_l2 60,46 72,84 c0
poly coffin_stack_r 234,36 278,40 286,90 228,86 0
poly coffin_front_r 236,38 276,42 284,88 230,84 6
line coffin_grain_r1 246,44 240,84 c0
line coffin_grain_r2 262,44 258,84 c0
line shovel_handle_1 94,40 108,94 c0
line shovel_handle_1b 95,40 109,94 c6
poly shovel_blade_1 106,90 114,88 116,98 108,100 8 e0
line shovel_handle_2 108,36 120,96 c0
line shovel_handle_2b 109,36 121,96 c6
poly shovel_blade_2 118,92 126,90 128,102 120,104 8 e0
poly shovel_handle_3 216,42 204,96 206,96 218,42 0
poly shovel_blade_3 198,92 208,90 206,102 196,104 8 e0
rect crate_base 136,82,48,30 0
rect crate_face 138,84,44,26 6
line crate_x1 140,86 180,108 c0
line crate_x2 140,108 180,86 c0
rect caja_fuerte_pequena 148,70,24,14 8 e0
rect box_rim 149,71,22,2 7
rect box_keyhole 159,77,2,4 0
rect caja_fuerte_pequena_open 148,70,24,14 0
poly caja_fuerte_pequena_open_lid 148,70 144,56 168,56 172,70 8 e0
rect caja_fuerte_pequena_open_rim 149,71,22,2 7
poly sun_patch_wall 0,20 120,0 134,84 0,84 12
poly sun_patch_floor 0,84 134,84 170,136 0,136 14
poly sun_patch_coffin 36,44 68,41 74,70 42,76 14
line sun_strip_crate 138,84 146,84 c14
line sun_strip_box 148,70 154,70 c14
dots sun_dust 24,30 38,44 52,24 68,50 82,34 94,62 104,40 116,68 40,92 56,104 70,96 84,114 98,102 110,122 126,110 138,126 150,118 64,72 88,80 102,90 48,60 76,42 32,80 120,98 c6`,
    cycles: [
      {
        name: "the dust in the low sunbeam",
        areas: ["sun_dust"],
        colors: [6, 6, 6, 14, 15],
        style: "pingpong",
        scatter: true,
        ms: 380
      }
    ],
    loops: [],
    overlays: [{ object: "carta_marcada", at: [152, 72] }]
  },
  calle_mayor: {
    version: 1,
    shot: "goldenhour; main street of a desolate western mining town looking north; {oficina del sheriff}, {cantina el revolver}, {barril de agua}; moves: birds far off (the birds far off recipe: a loop)",
    draw: `rect sky 0,0,320,44 12
rect sun_haze 0,34,320,10 14
poly distant_hills 0,44 48,39 120,42 180,38 250,43 320,39 320,44 0,44 5
rect ground_far 0,44,320,18 6
rect ground_mid 0,62,320,32 12
rect ground_near 0,94,320,42 6
line ground_streak1 30,78 95,78 c14
line ground_streak2 170,88 260,88 c14
line ground_streak3 50,115 150,115 c4
line ground_streak4 200,122 290,122 c4
rect sh_front 126,38,68,44 6
rect sh_roof 122,34,76,4 4
rect sh_pediment 134,26,52,8 6
line sh_cornice 132,25 188,25 c4
rect sh_door 152,58,16,24 0
rect sh_door_frame 151,57,18,25 4 e0
rect sh_door_int 153,59,14,23 0
rect sh_win_l 132,48,12,16 0
rect sh_win_r 176,48,12,16 0
line sh_win_cross_l1 138,48 138,64 c4
line sh_win_cross_l2 132,56 144,56 c4
line sh_win_cross_r1 182,48 182,64 c4
line sh_win_cross_r2 176,56 188,56 c4
rect sh_boardwalk 118,80,84,6 4 e0
line sh_shadow 118,86 202,86 c0
rect sal_wall 0,16,86,76 6
rect sal_porch_roof 0,48,92,6 4
rect sal_beam_t 0,47,92,2 14
rect sal_post1 22,54,4,38 4
rect sal_post2 62,54,4,38 4
rect sal_post3 88,54,4,38 4
rect sal_boardwalk 0,90,96,8 4 e0
line sal_board_lines 0,94 96,94 c6
rect sal_doorway 34,58,20,32 0
rect sal_win 4,52,14,24 0
line sal_win_bar1 11,52 11,76 c4
line sal_win_bar2 4,64 18,64 c4
rect sal_hitch 8,82,48,2 4
rect sal_hitch_p1 12,84,2,8 4
rect sal_hitch_p2 50,84,2,8 4
rect east_wall 238,28,82,64 4
rect east_roof 232,24,88,5 6
rect east_porch_roof 228,52,92,5 6
rect east_post1 234,57,4,37 6
rect east_post2 278,57,4,37 6
rect east_boardwalk 226,92,94,8 6 e0
rect east_win1 246,58,14,20 0
rect east_win2 290,58,14,20 0
rect east_door 264,62,12,30 0
line sun_edge_sal 86,16 86,48 c14
line sun_edge_sh 194,26 194,80 c14
line sun_edge_east 228,52 228,94 c14
rect shadow_w 0,98,94,14 mix:0,6@0.5
ellipse barril_de_agua 98,92,6,9 6
rect barril_de_agua_body 92,86,12,12 6 e0
ellipse barril_de_agua_top 98,86,6,2 4
ellipse barril_de_agua_rim 98,87,5,1 0
line barril_de_agua_band1 92,89 104,89 c0
line barril_de_agua_band2 92,95 104,95 c0
ellipse barril_de_agua_shadow 102,98,7,2 0`,
    cycles: [],
    loops: [
      {
        name: "birds far off",
        frames: [
          ["0...0.....0...0", ".000.......000.", ".....00000....."],
          ["00000.....00000", ".....00000.....", "..............."],
          [".....0...0.....", ".000..000..000.", "0...0.....0...0"],
          [".....00000.....", "00000.....00000", "..............."],
          [".....00000.....", "00000.....00000", "..............."],
          [".000.......000.", "0...0000000...0", "..............."]
        ],
        style: "loop",
        ms: 340,
        path: [[-16, 12], [320, 26]],
        travel: 16000,
        pause: 6000
      }
    ],
    overlays: []
  },
  cantina_el_revolver: {
    version: 1,
    shot: "lamplight; a crowded western saloon with wooden counter, card tables, and pine door to the north; {camarero}, {puerta almacen}; moves: the lamp's light (the candlelight recipe: a flicker)",
    draw: `rect back_wall 0,0,320,80 6
rect ceiling_beam 0,0,320,10 0
rect wall_planks_shadow 0,10,320,4 0
line plank_v1 40,10 40,80 c0
line plank_v2 90,10 90,80 c0
line plank_v3 140,10 140,80 c0
line plank_v4 190,10 190,80 c0
line plank_v5 240,10 240,80 c0
line plank_v6 285,10 285,80 c0
rect floor_far 0,80,320,18 6
rect floor_mid 0,98,320,18 4
rect floor_near 0,116,320,20 0
line fl_line_1 0,98 320,98 c0
line fl_line_2 0,116 320,116 c0
line fl_p1 45,80 30,136 c0
line fl_p2 105,80 95,136 c0
line fl_p3 165,80 160,136 c0
line fl_p4 225,80 230,136 c0
line fl_p5 285,80 295,136 c0
rect doorway_east 290,26,30,70 0
poly east_exit_floor 290,94 320,94 320,98 290,98 4
rect puerta_almacen 70,22,40,58 6 e0
line door_p1 83,22 83,80 c0
line door_p2 96,22 96,80 c0
rect door_frame_top 68,20,44,4 0
rect door_knob 74,52,3,3 14
rect puerta_almacen_open 70,22,40,58 0
poly puerta_almacen_open_leaf 68,22 74,18 74,76 68,80 6 e0
rect lamp_chain 160,10,2,16 0
poly lamp_cap 155,26 167,26 164,30 158,30 0
rect lamp_glass 157,30,8,10 14
ellipse lamp_glow 161,35,18,12 14
rect lamp_base 156,40,10,3 0
rect bar_shelf 190,28,85,6 0
rect bottle_1 195,20,4,8 14
rect bottle_2 203,22,5,6 4
rect bottle_3 212,19,4,9 6
rect bottle_4 220,21,4,7 14
rect bar_shelf_2 190,44,85,5 0
rect bottle_5 235,37,4,7 4
rect bottle_6 242,36,5,8 6
rect bottle_7 252,38,4,6 14
rect bottle_8 260,37,4,7 4
poly camarero 206,42 216,42 220,56 202,56 14 e0
ellipse camarero_head 211,36,4,5 6
rect camarero_hat 204,33,14,2 0
rect camarero_crown 207,29,8,4 0
poly camarero_arms 198,46 224,46 220,54 202,54 14
rect bar_counter_top 180,56,100,6 14 e0
rect bar_counter_body 184,62,92,30 6 e0
line bar_panel_1 205,62 205,92 c0
line bar_panel_2 235,62 235,92 c0
line bar_panel_3 260,62 260,92 c0
rect bar_footrest 182,90,96,3 0
poly patron1 170,52 178,52 176,82 168,82 0
ellipse patron1_hat 174,48,7,2 0
rect patron1_crown 171,44,6,4 0
poly patron2 268,54 278,54 276,86 266,86 0
ellipse patron2_hat 273,50,8,2 0
rect patron2_crown 270,46,6,4 0
ellipse card_table 45,92,28,12 6 e0
rect card_table_leg 43,104,5,18 0
rect card_1 38,89,4,3 15
rect card_2 44,90,4,3 15
rect card_3 50,88,4,3 15
rect chips 34,91,4,2 4
rect chip_pile 56,90,3,3 14
poly stool_1 14,96 22,96 20,112 16,112 0
poly stool_2 68,96 76,96 74,112 70,112 0
ellipse pool_light 161,86,42,16 14
ellipse pool_light_inner 161,86,26,9 14`,
    cycles: [
      {
        name: "the lamp's light",
        areas: ["lamp_glow", "pool_light", "pool_light_inner"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      }
    ],
    loops: [],
    overlays: []
  },
  almacen_de_la_cantina: {
    version: 1,
    shot: "lamplight; a cluttered storehouse backroom with stacked wooden barrels and crates; {barrels}, {crates}; moves: the dust in a sunbeam (the dust in a sunbeam recipe: a pingpong)",
    draw: `rect bg 0,0,320,136 0
rect wall_far 20,10,280,75 6
line beam_v1 80,10 80,85 c0
line beam_v2 160,10 160,85 c0
line beam_v3 240,10 240,85 c0
line plank_h1 20,30 300,30 c0
line plank_h2 20,55 300,55 c0
line plank_h3 20,75 300,75 c0
rect floor_band1 0,85,320,15 6
rect floor_band2 0,100,320,20 6
rect floor_band3 0,120,320,16 6
line floor_line1 0,100 320,100 c0
line floor_line2 0,120 320,120 c0
line floor_gap1 40,85 30,136 c0
line floor_gap2 110,85 95,136 c0
line floor_gap3 190,85 180,136 c0
line floor_gap4 260,85 250,136 c0
rect gap_win 135,16,50,12 14
rect gap_bars 135,16,50,12 mix:14,6@0.5
line bar1 147,16 147,28 c0
line bar2 160,16 160,28 c0
line bar3 173,16 173,28 c0
poly sun_floor 120,95 200,95 230,130 90,130 14
poly sun_floor_edge 88,129 232,129 230,132 86,132 6
rect shelf_board 25,48,70,6 0
rect shelf_top 26,46,68,2 6
rect crate_l1 20,60,48,36 6 e0
line crate_l1_d1 20,60 68,96 c0
line crate_l1_d2 20,96 68,60 c0
rect crate_l2 24,96,52,36 6 e0
line crate_l2_p1 24,108 76,108 c0
line crate_l2_p2 24,120 76,120 c0
line crate_l2_d 24,96 76,132 c0
rect barrel_back 90,52,32,40 6 e0
line bb_h1 90,62 122,62 c0
line bb_h2 90,82 122,82 c0
rect barrel_l1 78,72,38,50 6 e0
line bl1_r1 78,82 116,82 c0
line bl1_r2 78,110 116,110 c0
line bl1_hl 88,73 88,121 c14
rect crate_c1 125,78,50,32 6 e0
line cc1_p 125,94 175,94 c0
line cc1_diag 125,78 175,110 c0
rect crate_c2 135,102,48,30 6 e0
line cc2_diag 135,132 183,102 c0
rect crate_r1 220,54,44,36 6 e0
line cr1_p 220,72 264,72 c0
rect crate_r2 250,75,42,42 6 e0
line cr2_d 250,75 292,117 c0
rect barrel_r1 190,68,40,54 6 e0
line br1_b1 190,78 230,78 c0
line br1_b2 190,110 230,110 c0
line br1_hl 198,70 198,120 c14
poly shadow_l 70,126 120,126 115,136 60,136 0
poly shadow_r 220,122 280,122 290,136 210,136 0
rect table_patch 130,74,22,4 14
rect table_patch2 142,98,24,4 14
rect bot1 30,36,4,10 6
rect bot1_neck 31,32,2,4 0
rect bot2 38,34,5,12 6
rect bot2_neck 39,30,3,4 0
rect bot3 48,37,4,9 0
rect bot4 56,35,5,11 6
rect bot4_neck 57,31,3,4 0
rect bot5 65,36,4,10 6
rect bot6 74,38,4,8 0
rect bot_crate1 226,48,4,6 0
rect bot_crate2 234,46,5,8 6
rect bot_crate3 244,47,4,7 0
rect bot_crate4 252,49,4,5 6
dots dust_motas 138,35 142,45 150,40 155,55 160,48 168,62 145,70 152,78 158,85 165,72 172,80 140,88 148,95 156,92 162,105 170,98 178,110 145,115 152,120 160,118 168,125 175,122 182,126 150,102 164,112 c6`,
    cycles: [
      {
        name: "the dust in a sunbeam",
        areas: ["dust_motas"],
        colors: [6, 6, 6, 14, 15],
        style: "pingpong",
        scatter: true,
        ms: 380
      }
    ],
    loops: [],
    overlays: [{ object: "botella_de_veneno", at: [132, 62] }, { object: "registro_de_apuestas", at: [146, 86] }]
  },
  oficina_del_sheriff: {
    version: 1,
    shot: "goldenhour; sheriff's office with an oak desk, sheriff standing behind it, barred window letting in late afternoon sun, and exit east to the stables; {escritorio}, {sheriff}, {estrella de alguacil}; moves: dust in the sunbeam (the dust in a sunbeam recipe: a scatter)",
    draw: `rect bg 0,0,320,136 6
rect wall_top 0,0,320,84 7
rect wbeam 0,0,320,8 6
line wbeam_line 0,8 320,8 c0
rect wall_dado 0,72,320,12 8
line dado_line 0,72 320,72 c0
line dado_bot 0,84 320,84 c0
rect floor_band1 0,84,320,16 6
rect floor_band2 0,100,320,18 4
rect floor_band3 0,118,320,18 6
line plank1 0,100 320,100 c0
line plank2 0,118 320,118 c0
line plank_v1 60,84 60,100 c0
line plank_v2 180,84 180,100 c0
line plank_v3 120,100 120,118 c0
line plank_v4 240,100 240,118 c0
line plank_v5 80,118 80,136 c0
line plank_v6 200,118 200,136 c0
rect door_e_frame 274,32,36,66 6 e0
rect door_e 278,36,32,62 0
poly door_arch 278,36 294,30 310,36 0
rect door_post 310,30,10,68 6 e0
rect map_frame 54,20,44,34 6 e0
rect map_paper 56,22,40,30 14
line map_riv1 62,30 76,28 c6
line map_riv2 76,28 88,40 c6
line map_mnt 66,42 70,36 74,42 78,38 82,42 c8
rect win_frame 104,14,48,54 6 e0
rect win_light 108,18,40,46 14
line bar1 116,18 116,64 c0
line bar2 124,18 124,64 c0
line bar3 132,18 132,64 c0
line bar4 140,18 140,64 c0
line win_sash_h 108,40 148,40 c0
poly sun_patch 108,64 148,64 195,112 120,112 14
poly sun_floor 120,112 195,112 210,130 110,130 12
rect sheriff_legs 168,72,16,28 8 e0
rect sheriff_torso 164,48,24,26 4 e0
rect sheriff_head 170,36,12,12 6
poly sheriff_hat 162,35 189,35 186,30 166,30 6 e0
line hat_brim 160,35 191,35 c0
rect sheriff_arm_l 160,49,5,22 4 e0
rect sheriff_arm_r 187,49,5,22 4 e0
rect estrella_de_alguacil 174,54,4,4 14 e0
poly estrella_de_alguacil_pt 176,52 178,56 174,56 14
rect escritorio 130,76,80,36 6 e0
rect desk_top 128,74,84,4 14 e0
rect desk_leg_l 132,78,8,34 6 e0
rect desk_leg_r 198,78,8,34 6 e0
rect desk_drawers 168,80,28,26 6 e0
line desk_d1 170,88 194,88 c0
line desk_d2 170,96 194,96 c0
rect desk_knob1 181,83,3,2 14
rect desk_knob2 181,91,3,2 14
rect desk_knob3 181,100,3,2 14
rect escritorio_open 168,88,28,10 0
rect escritorio_open_box 166,90,28,8 6 e0
rect escritorio_open_knob 179,93,3,2 14
rect gun_rack 230,28,32,44 6 e0
line rifle1 236,32 236,68 c8
line rifle2 244,32 244,68 c8
line rifle3 252,32 252,68 c8
dots dust 122,50 134,60 142,75 128,82 155,88 162,94 175,102 182,108 140,95 150,80 135,70 125,65 148,68 158,82 168,90 170,105 185,115 130,90 145,100 160,108 c6`,
    cycles: [
      {
        name: "the dust",
        areas: ["dust"],
        colors: [6, 6, 6, 14, 15],
        style: "pingpong",
        scatter: true,
        ms: 380
      }
    ],
    loops: [],
    overlays: [{ object: "carta_marcada", at: [142, 72] }]
  },
  establo_municipal: {
    version: 1,
    shot: "goldenhour; interior of the municipal stable with wooden stalls, golden dust motes in late afternoon sun, a chestnut horse, and the stable boy; {caballo propio}, {mozo de cuadra}; moves: dust in a sunbeam (the dust in a sunbeam recipe: a glint)",
    draw: `rect bg 0,0,320,136 6
rect back_wall 0,0,320,80 6
line beam_top 0,16 320,16 c0
line beam_mid 0,38 320,38 c0
line plank_v1 40,0 40,80 c0
line plank_v2 88,0 88,80 c0
line plank_v3 140,0 140,80 c0
line plank_v4 200,0 200,80 c0
line plank_v5 260,0 260,80 c0
rect sky_high 110,8,36,20 12
rect sun_opening 112,10,32,16 14
line bar_w1 118,10 118,26 c0
line bar_w2 128,10 128,26 c0
line bar_w3 138,10 138,26 c0
poly sun_floor 90,68 156,68 185,135 70,135 14
poly sun_wall 112,26 144,26 156,68 90,68 12
rect floor_band1 0,68,320,16 6
rect floor_band2 0,84,320,24 6
rect floor_band3 0,108,320,28 4
poly straw_patch1 10,90 60,88 75,102 15,104 14
poly straw_patch2 210,95 285,92 305,116 225,120 14
line straw_str1 25,94 40,92 c6
line straw_str2 50,98 62,96 c6
line straw_str3 230,102 245,100 c6
line straw_str4 260,110 278,106 c6
poly west_exit 0,20 28,15 28,105 0,115 0
line door_frame 28,15 28,105 c6
line door_top 0,20 28,15 c6
rect post_l 76,20,8,116 0
rect post_l_face 77,20,6,116 6
rect post_r 240,20,8,116 0
rect post_r_face 241,20,6,116 6
line stall_bar1 84,48 240,48 c0
line stall_bar2 84,54 240,54 c0
line stall_bar3 84,60 240,60 c0
rect stall_base 84,64,156,40 6
line stall_base_edge 84,64 240,64 c0
line stall_base_mid 84,84 240,84 c0
line stall_base_bot 84,104 240,104 c0
poly caballo_propio 148,32 165,30 178,38 185,48 182,65 140,65 136,52 140,42 12
poly caballo_propio_head 135,36 142,32 144,45 130,50 126,45 12
poly caballo_propio_ear 141,28 144,33 139,33 12
line caballo_propio_mane 145,30 156,36 c4
line caballo_propio_mane2 156,36 168,44 c4
rect caballo_propio_eye 133,40,2,2 0
rect caballo_propio_muzzle 126,46,4,4 4
poly mozo_de_cuadra 46,62 52,62 54,74 44,74 12
ellipse mozo_de_cuadra_head 49,56,4,5 6
rect mozo_de_cuadra_hat 44,53,10,3 0
rect mozo_de_cuadra_crown 46,50,6,3 0
poly mozo_de_cuadra_legs 45,74 53,74 55,100 43,100 0
line mozo_de_cuadra_arm 53,64 58,76 c12
line pitchfork_handle 57,60 62,102 c6
line pitchfork_tines 60,102 65,102 c0
line pitchfork_tine1 61,102 61,108 c0
line pitchfork_tine2 63,102 63,108 c0
line pitchfork_tine3 65,102 65,108 c0
dots dust 114,35 122,42 135,38 128,48 140,55 118,58 130,64 122,70 145,72 132,80 115,82 125,90 140,94 150,88 135,102 120,105 145,110 130,118 155,115 140,125 160,122 125,128 c6`,
    cycles: [
      {
        name: "the dust motes",
        areas: ["dust"],
        colors: [6, 6, 6, 14, 15],
        style: "pingpong",
        scatter: true,
        ms: 380
      }
    ],
    loops: [],
    overlays: []
  }
};

export const endings = {
  desafiar_al_sepulturero: {
    version: 1,
    shot: "goldenhour; Silas silhouetted over the open grave as earth showers down on the fallen stranger; moves: the spade's glint (the glint along an edge recipe: a sweep)",
    draw: `rect sky 0,0,320,68 12
rect sun_glow 130,16,60,40 14
poly hills 0,60 70,52 140,56 220,50 320,58 320,68 0,68 6
poly ground_far 0,68 320,68 320,84 0,84 6
rect ground_mid 0,84,320,20 6
poly ground_near 0,104 320,104 320,136 0,136 4
poly cross_wood1 40,56 43,56 43,76 40,76 0
poly cross_bar1 36,62 47,62 47,65 36,65 0
poly cross_wood2 75,54 78,54 78,74 75,74 0
poly cross_bar2 72,60 81,60 81,63 72,63 0
poly cross_wood3 260,55 264,55 264,75 260,75 0
poly cross_bar3 257,61 267,61 267,64 257,64 0
poly mound_dirt 60,94 110,88 126,98 60,100 4
poly pit_shadow 100,94 220,94 228,136 92,136 0
rect pit_deep 106,104,108,32 0
poly silas_boots 194,84 204,84 204,94 194,94 0
poly silas_legs 186,64 198,64 200,86 186,86 0
poly silas_body 180,42 196,40 196,65 178,65 0
poly silas_head 183,28 193,28 193,38 183,38 0
poly silas_hat 174,27 202,27 197,20 179,20 0
poly silas_arms 174,44 162,32 168,30 182,42 0
line spade_handle 156,22 180,56 c0
poly spade_blade 148,12 160,14 154,26 142,24 8
line edge_1 142,24 144,21 c7
line edge_2 144,21 146,18 c7
line edge_3 146,18 148,15 c7
line edge_4 148,15 150,12 c7
line edge_5 150,12 153,12 c7
line edge_6 153,12 156,13 c7
line edge_7 156,13 160,14 c7
poly fallen_torso 120,124 154,120 156,134 122,134 0
poly fallen_arm 116,118 124,124 120,132 112,126 0
ellipse fallen_head 162,128,6,5 0
poly fallen_hat 160,130 174,130 170,135 158,135 6
dots falling_dirt 146,30 148,34 144,38 147,44 142,50 145,55 140,62 143,68 138,76 141,84 136,92 139,100 134,108 137,114 132,120 135,125 c6
dots falling_specks 145,36 142,46 148,58 139,72 144,88 135,104 140,116 130,124 c4
dots dry_tufts 28,90 32,86 36,90 280,92 284,88 288,92 c6`,
    cycles: [
      {
        name: "the spade's glint",
        areas: ["edge_1", "edge_2", "edge_3", "edge_4", "edge_5", "edge_6", "edge_7"],
        colors: [15, 15, 7],
        rest: 33,
        style: "rotate",
        sweep: true,
        ms: 110
      }
    ],
    loops: []
  },
  beber_matarratas: {
    version: 1,
    shot: "lamplight; a fallen figure beside a dropped poison bottle in a dark storeroom; moves: dust in a sunbeam (the dust in a sunbeam recipe: a scatter)",
    draw: `rect wall 0,0,320,80 6
rect wall_dark 0,0,320,40 0
line plank_w1 0,20 320,20 c8
line plank_w2 0,45 320,45 c0
line plank_w3 0,65 320,65 c0
rect beam_window 260,10,35,50 1
line bar1 270,10 270,60 c0
line bar2 280,10 280,60 c0
line bar3 290,10 290,60 c0
rect floor_far 0,80,320,16 0
rect floor_mid 0,96,320,18 6
rect floor_near 0,114,320,22 8
line plank_f1 0,96 320,96 c0
line plank_f2 0,114 320,114 c0
line seam1 60,96 50,136 c0
line seam2 140,96 130,136 c0
line seam3 220,96 210,136 c0
line seam4 290,96 280,136 c0
rect barrel_l1 15,50,35,55 0
rect barrel_l2 45,62,30,45 6 e0
line hoop_l1 45,70 74,70 c8
line hoop_l2 45,95 74,95 c8
rect crate_l 10,90,40,35 6 e0
line crate_x1 10,90 50,125 c0
line crate_x2 10,125 50,90 c0
rect barrel_r1 265,55,35,55 0
rect barrel_r2 235,68,32,45 6 e0
line hoop_r1 235,76 266,76 c8
line hoop_r2 235,102 266,102 c8
rect crate_r 250,95,45,35 6 e0
line crate_rx1 250,95 295,130 c0
poly lit_beam 260,25 295,25 210,130 110,130 mix:14,6@0.5
poly floor_pool 115,105 180,105 205,128 130,128 14
poly shadow_body 95,115 165,115 175,130 90,130 0
poly leg_left 90,112 110,112 118,124 100,124 0
poly leg_right 105,110 125,110 135,122 118,122 0
poly torso 120,98 145,104 140,118 115,114 4 e0
ellipse shoulder 140,104,8,7 4
poly arm_down 136,107 145,118 152,116 142,105 4
poly arm_reach 142,106 162,112 166,109 144,103 4
ellipse head 148,103,6,6 0
poly hat 142,97 156,98 152,94 146,94 0
line hat_brim 140,99 158,100 c8
rect book 88,118,14,8 7 e0
line book_mid 95,118 95,126 c0
poly spilled_liquid 178,118 194,115 198,120 182,122 2
rect flask_body 168,115,9,6 9 e0
rect flask_neck 177,116,4,4 9
rect flask_cork 182,117,3,2 6
dots dust 160,55 175,48 190,62 182,75 168,82 195,85 205,68 215,52 225,40 240,35 250,45 235,60 220,78 200,95 185,102 170,110 155,95 162,70 180,88 210,92 230,70 245,58 255,50 178,60 192,72 208,60 222,66 238,48 185,80 198,82 172,90 c6`,
    cycles: [
      {
        name: "dust in a sunbeam",
        areas: ["dust"],
        colors: [6, 6, 6, 14, 15],
        style: "pingpong",
        scatter: true,
        ms: 380
      }
    ],
    loops: []
  },
  huir_a_pie: {
    version: 1,
    shot: "goldenhour; horsemen cornering a runner in the dusty desert street; moves: the buzzards (the birds far off recipe: a travelling loop)",
    draw: `rect sky 0,0,320,54 12
rect sky_horizon 0,42,320,12 14
poly mtn_far 0,44 48,32 108,44 172,30 240,42 320,34 320,54 0,54 6
poly dunes_mid 0,54 85,48 160,56 250,50 320,54 320,68 0,68 4
rect street_back 0,68,320,18 6
rect street_mid 0,86,320,24 6
rect street_front 0,110,320,26 6
line road_track_1 0,92 320,92 c4
line road_track_2 0,104 320,104 c4
line road_track_3 0,118 320,118 c4
poly bldg_l 0,38 38,36 38,82 0,82 4 e0
rect bldg_l_roof 0,34,40,4 6
rect bldg_l_win 12,48,14,16 0
poly bldg_r 274,32 320,30 320,84 274,84 4 e0
rect bldg_r_roof 272,28,48,4 6
rect bldg_r_door 286,52,18,32 0
poly barrel 46,74 54,74 56,88 44,88 6 e0
line barrel_band1 46,78 54,78 c8
line barrel_band2 45,84 55,84 c8
ellipse barrel_top 50,74,4,2 8
ellipse barrel_shadow 50,88,7,2 0
poly post_l 34,56 37,56 37,84 34,84 6 e0
poly runner_sh 140,105 166,105 162,109 136,109 0
poly horse1_sh 72,112 122,112 116,118 66,118 0
poly horse2_sh 178,110 228,110 222,116 172,116 0
poly horse3_sh 224,104 266,104 260,108 218,108 0
poly horse1_body 80,88 114,88 122,80 110,76 86,76 74,82 0
rect horse1_leg1 80,88,4,24 0
rect horse1_leg2 90,88,4,22 0
rect horse1_leg3 104,88,4,23 0
rect horse1_leg4 114,88,4,24 0
poly horse1_neck 72,70 82,78 88,78 78,66 0
poly horse1_head 66,66 74,66 76,72 68,74 0
rect rider1_body 90,62,10,16 0
ellipse rider1_head 95,57,4,4 0
line rider1_hat 87,55 103,55 c0
line rider1_gun 100,64 116,60 c0
poly horse2_body 184,86 218,86 226,78 214,74 190,74 178,80 0
rect horse2_leg1 184,86,4,24 0
rect horse2_leg2 194,86,4,22 0
rect horse2_leg3 208,86,4,23 0
rect horse2_leg4 218,86,4,24 0
poly horse2_neck 214,66 224,78 230,78 220,66 0
poly horse2_head 220,66 228,66 230,72 222,74 0
rect rider2_body 198,60,10,16 0
ellipse rider2_head 203,55,4,4 0
line rider2_hat 195,53 211,53 c0
poly horse3_body 230,82 256,82 262,76 252,72 234,72 226,78 0
rect horse3_leg1 230,82,3,20 0
rect horse3_leg2 238,82,3,18 0
rect horse3_leg3 248,82,3,19 0
rect horse3_leg4 256,82,3,20 0
poly horse3_neck 222,66 230,76 234,76 226,66 0
rect rider3_body 240,60,8,14 0
ellipse rider3_head 244,55,3,3 0
line rider3_hat 238,53 250,53 c0
poly runner_torso 146,84 154,84 152,98 144,98 0
ellipse runner_head 150,79,3,4 0
line runner_hat 144,77 156,77 c0
line runner_arm_l 147,87 141,94 c0
line runner_arm_r 153,87 160,92 c0
line runner_leg_l 146,98 140,106 c0
line runner_leg_r 152,98 158,105 c0
rect dust_puff1 138,103,6,3 14
rect dust_puff2 159,103,5,3 14
rect dust_h1 76,108,8,4 14
rect dust_h2 216,106,8,4 14`,
    cycles: [],
    loops: [
      {
        name: "the buzzards",
        path: [[320, 10], [-24, 22]],
        travel: 16000,
        pause: 6000,
        style: "loop",
        ms: 340,
        frames: [
          [
            "0...0...................",
            ".000....................",
            "...................0...0",
            ".....00000..........000.",
            "........................",
            "........................",
            "........................",
            "........................",
            "........................",
            "........................"
          ],
          [
            "........................",
            "00000...................",
            "........................",
            "......000..........00000",
            ".....0...0..............",
            "........................",
            "........................",
            "........................",
            "........................",
            "........................"
          ],
          [
            "........................",
            ".000....................",
            "0...0...................",
            ".....00000..............",
            "...................00000",
            "........................",
            "........................",
            "........................",
            "........................",
            "........................"
          ],
          [
            "........................",
            "00000...................",
            "...................0...0",
            ".....00000..........000.",
            "........................",
            "........................",
            "........................",
            "........................",
            "........................",
            "........................"
          ],
          [
            "........................",
            "00000...................",
            "........................",
            ".....00000.........00000",
            "........................",
            "........................",
            "........................",
            "........................",
            "........................",
            "........................"
          ],
          [
            ".000....................",
            "0...0...................",
            "........................",
            ".....00000.........00000",
            "........................",
            "........................",
            "........................",
            "........................",
            "........................",
            "........................"
          ]
        ]
      }
    ]
  },
  recuperar_caballo_y_partir: {
    version: 1,
    shot: "goldenhour; a rider on a chestnut horse gallops toward the sunset along a dusty road; moves: the dust specks in the low light (the dust recipe: a pingpong)",
    draw: `rect sky_top 0,0,320,40 5
rect sky_mid 0,40,320,25 12
rect sky_low 0,65,320,15 14
poly ridge_far 0,72 80,68 160,71 240,67 320,70 320,80 0,80 4
poly ridge_near 0,78 95,75 190,77 270,74 320,76 320,86 0,86 6
rect sun 148,60,24,12 14
ellipse sun_glow 160,66,18,8 14
rect ground_far 0,86,320,10 6
rect ground_mid 0,96,320,18 6
rect ground_fore 0,114,320,22 4
poly road 120,86 170,86 260,136 60,136 12
poly road_track 142,86 148,86 110,136 94,136 6
poly road_track2 152,86 158,86 210,136 194,136 6
poly town_silo 20,68 28,68 28,82 20,82 0
poly town_roof1 30,72 45,68 60,72 60,82 30,82 0
poly town_roof2 62,70 76,70 76,82 62,82 0
poly windmill_tower 265,62 267,62 270,82 262,82 0
line windmill_blades 258,60 274,64 c0
line windmill_blades2 263,55 269,69 c0
poly telegraph_p1 90,70 92,70 93,92 89,92 0
line crossbar1 87,73 95,73 c0
poly telegraph_p2 40,64 43,64 44,98 39,98 0
line crossbar2 36,68 47,68 c0
line wire1 42,68 91,73 c0
line wire2 91,73 140,79 c0
poly dust_cloud1 110,102 125,95 140,100 135,108 115,109 14
poly dust_cloud2 98,105 110,99 122,106 115,112 100,111 mix:14,6@0.5
poly horse_shadow 130,118 190,118 175,124 120,124 0
poly horse_rump 135,92 148,88 156,94 154,104 138,104 12
poly horse_torso 146,90 172,91 168,105 144,105 12
poly horse_neck 168,93 182,78 188,82 174,99 12
poly horse_head 182,77 194,76 192,83 180,84 12
poly horse_ears 183,74 186,77 181,77 12
poly horse_mane 168,80 176,92 173,95 165,84 6
poly horse_tail 134,92 122,98 126,104 136,98 6
poly horse_fl_leg 168,101 184,106 182,109 166,104 12
poly horse_fl_hoof 184,106 190,108 188,110 182,109 0
poly horse_fr_leg 171,103 178,114 175,116 168,105 6
poly horse_fr_hoof 178,114 182,118 179,119 175,116 0
poly horse_bl_leg 142,102 134,112 131,111 138,101 12
poly horse_bl_hoof 134,112 130,118 127,117 131,111 0
poly horse_br_leg 146,103 150,113 147,114 143,104 6
poly horse_br_hoof 150,113 152,118 149,119 147,114 0
poly saddle 148,89 164,89 161,96 150,96 6
poly rider_legs 150,92 159,92 163,106 156,106 0
poly rider_torso 151,80 162,81 160,93 149,92 6
poly rider_arm 156,84 168,89 166,92 154,88 6
line reins 168,89 184,84 c0
ellipse rider_head 156,76,4,4 12
poly hat_brim 148,76 166,74 165,76 148,78 0
poly hat_crown 152,71 161,70 162,75 153,76 0
poly grass_tuft1 70,126 73,118 76,126 6
poly grass_tuft2 230,122 233,115 237,122 6
poly grass_tuft3 275,128 277,121 281,128 6
dots specks 105,98 114,94 118,97 126,92 132,96 138,91 145,95 108,104 116,102 124,106 135,103 142,107 c6`,
    cycles: [
      {
        name: "the dust specks",
        areas: ["specks"],
        colors: [6, 6, 6, 14, 15],
        style: "pingpong",
        scatter: true,
        ms: 380
      }
    ],
    loops: []
  }
};

export const cover = {
  shot: "the dwarf composition; lowsun palette; the gravedigger Silas stands towering over a freshly dug grave facing the low sunset while a solitary crow flies past; will the stranger escape before dusk?; moves: shovel glint (a glint along an edge), distant birds (birds far off)",
  draw: `rect sky_top 0,120,480,70 14
rect sky_mid 0,190,480,50 9
rect hills_far 0,225,480,25 1
poly mnt1 30,225 90,195 150,225 1
poly mnt2 130,225 210,185 280,225 1
poly mnt3 320,225 390,190 460,225 1
ellipse sun 140,190,28,28 14
rect ground_far 0,240,480,35 6
rect ground_mid 0,275,480,65 6
rect ground_fore 0,340,480,130 0
poly hill_slope 0,310 480,270 480,470 0,470 6
rect town_wall1 50,230,40,25 0
poly roof1 45,230 70,218 95,230 0
rect town_wall2 95,235,30,20 0
rect church_tower 390,210,25,45 0
poly church_spire 388,210 402,180 417,210 0
rect cross_v 401,172,3,12 0
rect cross_h 398,175,9,3 0
rect fence1 0,265,4,18 0
rect fence2 25,268,4,16 0
rect fence3 50,270,4,16 0
rect fence_rail 0,272,60,3 0
rect tomb_c1_v 70,290,5,20 0
rect tomb_c1_h 64,295,17,4 0
poly headstone1 100,320 100,295 116,295 116,320 0
ellipse headstone1_top 108,295,8,8 0
rect tomb_c2_v 350,285,4,18 0
rect tomb_c2_h 345,289,14,3 0
poly headstone2 375,310 375,290 390,290 390,310 0
ellipse headstone2_top 382,290,7,7 0
poly headstone3 415,335 415,305 432,305 432,335 0
ellipse headstone3_top 423,305,8,8 0
rect headstone_rim 415,305,2,30 14
rect mound_shadow 160,380,180,75 0
poly dirt_mound 150,420 220,350 310,350 360,420 6
poly dirt_dark 165,420 225,365 295,365 340,420 0
rect pit_black 190,385,110,65 0
poly pit_lip 185,385 305,385 300,395 190,395 6
rect silas_boot_l 295,350,14,8 0
rect silas_boot_r 322,350,14,8 0
poly silas_leg_l 296,290 310,290 307,350 295,350 0
poly silas_leg_r 315,290 328,290 334,350 322,350 0
poly silas_torso 292,230 330,226 328,292 295,292 0
rect silas_rim_torso 291,230,3,60 14
poly silas_arm_r 325,232 342,260 336,264 322,238 0
poly silas_arm_l 295,235 278,268 284,272 300,240 0
ellipse silas_head 310,214,9,11 0
rect silas_brim 290,208,42,4 0
poly silas_crown 299,208 301,194 320,194 322,208 0
line silas_hat_rim 290,207 312,207 c14
rect shovel_pole 272,240,4,140 6
poly shovel_blade 266,375 282,375 280,410 268,410 8
line glint_1 266,376 266,380 c7
line glint_2 266,381 266,386 c7
line glint_3 266,387 266,392 c7
line glint_4 266,393 266,398 c7
line glint_5 266,399 266,404 c7
line glint_6 266,405 266,410 c7
poly forastero_body 140,325 150,325 152,360 138,360 0
ellipse forastero_head 145,318,4,5 0
rect forastero_hat 138,315,14,2 0
line forastero_rim 138,320 138,355 c14
rect bar1 130,290,3,80 0
rect bar2 142,290,3,80 0
rect bar3 154,290,3,80 0
rect bar4 166,290,3,80 0
rect bar_h1 128,300,42,3 0
rect bar_h2 128,360,42,3 0
dots grass_tufts 20,350 22,348 24,350 80,380 82,378 84,380 430,400 432,398 434,400 c14`,
  cycles: [
    {
      name: "shovel glint",
      areas: ["glint_1", "glint_2", "glint_3", "glint_4", "glint_5", "glint_6"],
      colors: [15, 15, 7],
      rest: 33,
      style: "rotate",
      sweep: true,
      ms: 110
    }
  ],
  loops: [
    {
      name: "distant birds",
      path: [[470, 150], [10, 175]],
      travel: 16000,
      pause: 6000,
      style: "loop",
      ms: 340,
      frames: [
        ["0...0........0...0......", ".000..........000.......", "........................"],
        [".....0...0..............", "00000.000.........00000.", "........................"],
        ["........................", ".000.00000........000...", "0...0............0...0.."],
        ["........................", "00000.............00000.", ".....0...0.............."],
        ["......000...............", "00000.............00000.", "........................"],
        [".000....................", "0...000000........00000.", "........................"]
      ]
    }
  ],
  titleAt: "top"
};

export const boxart = {
  shot: "the tower; goldenhour palette; the gravedigger Silas looming over an open freshly-dug grave at 16:00 low sun; will the stranger escape before sunset?",
  draw: `rect sky_top 0,0,480,100 12
rect sky_mid 0,100,480,50 14
rect sky_low 0,150,480,30 14
ellipse sun 340,110,38,38 15
ellipse sun_glow 340,110,44,44 mix:15,14@0.5
poly hills_far 0,160 110,145 220,158 350,142 480,152 480,185 0,185 4
poly ground_far 0,175 480,175 480,215 0,215 6
rect town_sil_1 40,148,24,28 0
poly town_roof_1 36,148 52,136 68,148 0
rect town_sil_2 72,154,36,22 0
rect town_sil_3 118,142,20,34 0
poly mine_head 390,132 406,112 422,132 0
line mine_leg1 394,132 394,175 c0
line mine_leg2 418,132 418,175 c0
line mine_cross1 394,142 418,162 c0
line mine_cross2 394,162 418,142 c0
rect wheel 402,112,8,8 0
rect g_mid 0,205,480,45 6
rect g_near 0,245,480,60 0
rect grave_edge_l 0,255,120,50 6
rect grave_edge_r 360,255,120,50 6
poly grave_pit 110,245 370,245 390,304 90,304 0
rect dirt_pile_l 60,230,70,30 6
poly dirt_mound_l 40,260 90,222 140,260 4
poly dirt_mound_r 340,260 395,218 450,260 4
poly dirt_shade_r 360,260 410,225 450,260 0
rect tomb_1 140,188,18,32 0
poly tomb_top_1 140,188 149,180 158,188 0
rect tomb_2 320,192,16,28 0
poly tomb_top_2 320,192 328,184 336,192 0
rect tomb_cross_v 92,185,6,35 0
rect tomb_cross_h 84,195,22,6 0
rect tomb_cross_v2 374,180,6,38 0
rect tomb_cross_h2 366,190,22,6 0
poly silas_boots 220,240 236,240 238,260 216,260 0
poly silas_boot_r 252,240 268,240 272,260 250,260 0
poly silas_leg_l 222,175 238,175 236,245 220,245 0
poly silas_leg_r 250,175 266,175 268,245 252,245 0
poly silas_coat 210,105 278,105 284,195 204,195 0
line silas_rim_coat 278,105 284,195 c14
poly silas_chest 218,80 270,80 276,125 212,125 0
line silas_rim_torso 270,80 276,125 c14
ellipse silas_head 244,60,11,14 0
poly silas_hat_brim 214,56 274,56 270,52 218,52 0
line silas_rim_hat 274,56 270,52 c14
rect silas_hat_crown 230,38,28,15 0
line silas_rim_crown 258,38 258,52 c14
poly silas_arm_l 212,85 198,125 206,128 220,92 0
poly silas_arm_r 268,85 292,120 286,126 262,94 0
line silas_rim_arm_r 268,85 292,120 c14
poly shovel_handle 202,120 206,118 296,262 292,264 4
poly shovel_blade 290,250 310,244 322,274 300,282 8
line shovel_rim 310,244 322,274 c14
rect plank1 120,260,18,44 6 e0
rect plank2 342,262,16,42 6 e0
line rope_edge 115,248 115,304 c4
line rope_edge2 365,248 365,304 c4
poly pit_depth 130,280 350,280 370,304 110,304 0
line dirt_cut 90,246 390,246 c14
line pit_lip_l 90,246 110,304 c6
line pit_lip_r 390,246 370,304 c6
dots clods 85,250 102,238 125,255 352,252 375,235 410,258 c4
dots stones 95,258 112,242 360,248 382,262 c7
rect grass_tuft1 30,225,6,10 4
rect grass_tuft2 440,218,6,12 4
rect grass_tuft3 170,210,5,8 4`,
  titleAt: "bottom"
};

// The colour the cover and the box art stand on, as the world states it (BRIEF.md §7); a world that states none has none: the game measures it from the rooms.
export const bg = 6;
