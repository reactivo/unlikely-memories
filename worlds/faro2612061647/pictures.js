// Pictures for "El faro del mar de niebla" (shared by the world's languages): one per room (11) and one per ending (2), as the world's AI drew them in the short notation
// (BRIEF.md §7); the poster of its page (cover) and its box art. Written by tools/world.mjs add from the hand-in.

export default {
  camarote_cerrado: {
    version: 1,
    shot: "moonlight; a dark wooden ship's cabin with a heavy {puerta camarote} to the north; {ojo de buey}, {barril}; moves: nothing",
    draw: `rect bg 0,0,320,136 0
rect ceiling 0,0,320,24 1
line beam_1 0,8 320,8 c0
line beam_2 0,16 320,16 c0
line beam_3 0,24 320,24 c0
poly wall_left 0,24 64,24 64,96 0,116 1 e0
poly wall_right 256,24 320,24 320,116 256,96 1 e0
rect wall_back 64,24,192,72 1
line plank_v1 88,24 88,96 c0
line plank_v2 112,24 112,96 c0
line plank_v3 208,24 208,96 c0
line plank_v4 232,24 232,96 c0
line plank_h1 64,48 256,48 c0
line plank_h2 64,72 256,72 c0
poly floor_band1 0,116 64,96 256,96 320,116 1 e0
rect floor_band2 0,116,320,20 0
line floor_p1 110,96 80,136 c1
line floor_p2 140,96 130,136 c1
line floor_p3 180,96 190,136 c1
line floor_p4 210,96 240,136 c1
poly moonbeam 58,48 100,126 170,126 70,48 mix:1,9@0.5
ellipse ojo_de_buey 58,48,12,12 8 e0
ellipse ojo_de_buey_rim 58,48,10,10 7 e0
ellipse ojo_de_buey_glass 58,48,8,8 9
ellipse ojo_de_buey_moon 60,46,3,3 15
rect barril_base 262,72,28,34 8 e0
rect barril_band1 262,78,28,3 0
rect barril_band2 262,96,28,3 0
poly barril_top 262,72 276,68 290,72 276,75 7 e0
rect shelf 72,40,32,4 8 e0
rect bottle 80,32,5,8 9 e0
rect cup 92,35,6,5 7 e0
rect cot_frame 218,60,34,4 8 e0
poly cot_cloth 218,64 252,64 248,78 222,78 1 e0
rect door_frame 126,28,68,68 8 e0
rect door_frame_inner 128,30,64,66 0
rect puerta_camarote 130,32,60,64 8 e0
rect puerta_camarote_p1 134,36,24,24 1 e0
rect puerta_camarote_p2 162,36,24,24 1 e0
rect puerta_camarote_p3 134,66,24,24 1 e0
rect puerta_camarote_p4 162,66,24,24 1 e0
rect puerta_camarote_lock 128,60,8,10 7 e0
ellipse puerta_camarote_knob 132,65,2,2 15
rect puerta_camarote_hinge1 186,38,4,8 0
rect puerta_camarote_hinge2 186,78,4,8 0
rect puerta_camarote_open_bg 130,32,60,64 0
line puerta_camarote_open_corridor 130,70 190,70 c1
poly puerta_camarote_open_door 130,32 112,38 112,98 130,96 8 e0
poly puerta_camarote_open_p1 126,40 114,44 114,64 126,62 1
poly puerta_camarote_open_p2 126,68 114,70 114,90 126,88 1
dots puddle 118,110 122,111 126,110 120,112 124,112 c9
dots dust 92,60 105,74 135,88 148,102 c15`,
    cycles: [],
    overlays: [{ object: "caracola_susurros", at: [76, 102] }, { object: "palanca_hierro", at: [204, 106] }]
  },
  pasillo_cubierta: {
    version: 1,
    shot: "eerie; narrow wooden ship corridor with wet floorboards and dripping water; {corridor}, {droplets}; moves: dripping water",
    draw: `rect bg 0,0,320,136 0
rect ceiling 0,0,320,32 0
rect beam_c1 0,0,320,8 2
rect beam_c2 0,14,320,4 2
line beam_line1 0,8 320,8 c0
line beam_line2 0,18 320,18 c0
rect wall_l_bg 0,32,80,76 0
rect wall_r_bg 240,32,80,76 0
poly wall_l 0,32 80,44 80,98 0,108 2 e0
poly wall_r 320,32 240,44 240,98 320,108 2 e0
line plank_l1 0,50 80,56 c0
line plank_l2 0,68 80,70 c0
line plank_l3 0,86 80,84 c0
line plank_r1 240,56 320,50 c0
line plank_r2 240,70 320,68 c0
line plank_r3 240,84 320,86 c0
rect door_w 12,46,36,56 0 e2
rect door_w_in 16,50,28,48 0
rect door_e 272,46,36,56 0 e2
rect door_e_in 276,50,28,48 0
poly arch_n 80,44 240,44 240,98 80,98 0
rect north_opening 96,44,128,54 0
rect north_back 104,48,112,46 2
line north_deck_line 104,80 216,80 c0
rect north_sky 112,50,96,28 0
poly rib_l1 76,32 84,32 84,100 76,102 10 e0
poly rib_r1 236,32 244,32 244,102 236,100 10 e0
rect lantern_beam 154,20,12,4 10
line lantern_chain 160,24 160,34 c0
rect lantern_top 155,34,10,3 0
rect lantern_glass 156,37,8,10 13
rect lantern_core 158,39,4,6 10
rect lantern_bot 155,47,10,3 0
ellipse glow_outer 160,42,28,22 mix:10,0@0.5
ellipse glow_inner 160,42,16,12 10
poly floor 0,108 80,98 240,98 320,108 2 e0
poly floor_band 0,118 80,108 240,108 320,118 10
rect floor_front 0,124,320,12 2
line floor_gap1 40,103 40,136 c0
line floor_gap2 100,98 100,136 c0
line floor_gap3 160,98 160,136 c0
line floor_gap4 220,98 220,136 c0
line floor_gap5 280,103 280,136 c0
line floor_seam1 0,108 320,108 c0
line floor_seam2 0,118 320,118 c0
line floor_seam3 0,126 320,126 c0
rect puddle_n 140,100,40,4 10
rect puddle_c 130,112,60,6 10
rect puddle_c_hi 144,113,32,3 13
rect puddle_l 70,116,35,5 10
rect puddle_r 215,115,35,5 10
rect drip_col 158,22,4,88 0
line drip_stream 159,24 159,106 c10
dots drip_drops 159,30 159,48 159,66 159,84 159,102 c13
ellipse ripple1 160,114,8,2 13
ellipse ripple2 160,114,14,3 mix:10,0@0.5`,
    cycles: [
      {
        name: "drip_flow",
        areas: ["drip_col", "drip_stream", "drip_drops"],
        style: "scroll",
        dir: "down",
        ms: 80
      }
    ],
    overlays: []
  },
  sala_de_espera: {
    version: 1,
    shot: "fog; the ship's waiting room with wooden benches and creeping fog, facing a {pasajero espectral}; {banco}, {niebla}; moves: fog glow",
    draw: `rect wall_back 0,0,320,80 8
rect wall_plank_1 0,16,320,1 0
rect wall_plank_2 0,32,320,1 0
rect wall_plank_3 0,48,320,1 0
rect wall_plank_4 0,64,320,1 0
rect wall_plank_5 0,80,320,1 0
rect win_frame_l 80,18,42,42 0
rect win_glass_l 82,20,38,38 7
rect win_bar_lh 82,38,38,2 0
rect win_bar_lv 100,20,2,38 0
rect win_frame_r 200,18,42,42 0
rect win_glass_r 202,20,38,38 7
rect win_bar_rh 202,38,38,2 0
rect win_bar_rv 220,20,2,38 0
rect door_w_frame 10,24,44,70 0
rect door_w_dark 12,26,40,68 0
rect door_w_mist 12,50,40,44 mix:7,8@0.5
rect floor_band_1 0,80,320,14 8
rect floor_band_2 0,94,320,16 0
rect floor_band_3 0,110,320,26 8
line floor_line_1 0,94 320,94 c0
line floor_line_2 0,110 320,110 c0
line plank_seam_1 40,80 30,136 c0
line plank_seam_2 110,80 95,136 c0
line plank_seam_3 180,80 165,136 c0
line plank_seam_4 250,80 235,136 c0
rect slit_glow_1 2,15,28,2 15
rect slit_glow_2 140,31,45,2 15
rect slit_glow_3 260,47,50,2 15
rect slit_glow_4 60,63,35,2 7
rect slit_glow_5 245,79,40,2 7
poly fog_bank_back 0,76 80,72 160,78 240,70 320,76 320,90 0,90 mix:7,8@0.5
poly bench_l_back 54,68 126,68 126,82 54,82 8 e0
poly bench_l_seat 50,82 130,82 134,92 46,92 7 e0
rect bench_l_leg1 52,92,5,16 0
rect bench_l_leg2 124,92,5,16 0
rect bench_l_brace 52,100,77,3 0
poly bench_r_back 194,68 266,68 266,82 194,82 8 e0
poly bench_r_seat 190,82 270,82 274,92 186,92 7 e0
rect bench_r_leg1 192,92,5,16 0
rect bench_r_leg2 264,92,5,16 0
rect bench_r_brace 192,100,77,3 0
poly pasajero_espectral_glow 216,42 244,42 254,92 206,92 mix:7,15@0.5
ellipse pasajero_espectral_head 230,50,6,7 15
poly pasajero_espectral_hat 221,46 239,46 236,38 224,38 7
line pasajero_espectral_brim 219,46 241,46 c15
poly pasajero_espectral_body 221,57 239,57 245,86 215,86 7
poly pasajero_espectral_coat 223,58 237,58 241,84 219,84 15
poly pasajero_espectral_arm 216,62 222,60 220,76 214,74 7
rect pasajero_espectral_legs 222,86,16,10 7
poly fog_drift_1 30,112 110,104 180,114 260,108 320,116 320,136 0,136 mix:7,8@0.5
poly fog_drift_2 70,120 150,115 220,122 300,118 320,126 320,136 0,136 mix:7,15@0.5
poly fog_wisps_3 0,128 90,122 170,130 250,124 320,132 320,136 0,136 15
rect lamp_bracket 158,16,4,12 0
rect lamp_hook 156,28,8,2 0
rect lamp_top 154,30,12,4 0
rect lamp_glass 155,34,10,12 14
rect lamp_base 154,46,12,3 0
ellipse lamp_halo 160,40,18,14 mix:14,7@0.5`,
    cycles: [
      {
        name: "slit_flicker",
        areas: ["slit_glow_1", "slit_glow_2", "slit_glow_3"],
        colors: [15, 7],
        style: "pingpong",
        scatter: true,
        ms: 600
      },
      {
        name: "ghost_glimmer",
        areas: ["pasajero_espectral_coat"],
        colors: [15, 7],
        style: "pingpong",
        ms: 800
      }
    ],
    overlays: []
  },
  bodega_proa: {
    version: 1,
    shot: "lamplight; ship's damp bow hold with wooden ribs, stacked empty {barriles}, and lantern; {barriles}, {farol}, {casco}; moves: lamp flicker",
    draw: `rect bg 0,0,320,136 0
poly hull_curve_w 0,0 80,0 45,136 0,136 8
poly hull_curve_e 240,0 320,0 320,136 275,136 8
rect wall_back 80,0,160,80 6
rect door_n 136,18,48,62 0
poly door_n_arch 136,18 160,8 184,18 0
line door_n_frame 134,80 134,18 160,6 186,18 186,80 c6
poly door_e 270,30 300,20 300,100 270,106 0
line beam_e_arch 268,108 268,28 302,18 c6
poly rib_l1 0,10 50,0 56,0 0,30 0
poly rib_l2 0,45 65,0 72,0 0,65 0
poly rib_l3 0,80 78,10 82,10 0,100 0
poly rib_r1 320,10 270,0 264,0 320,30 0
poly rib_r2 320,45 255,0 248,0 320,65 0
poly rib_r3 320,80 242,10 238,10 320,100 0
rect ceiling_beam 0,0,320,12 0
line ceiling_edge 0,12 320,12 c6
rect floor_base 45,76,230,60 6
rect floor_band1 0,80,320,18 6
rect floor_band2 0,98,320,18 6
rect floor_band3 0,116,320,20 0
line plank_0 45,80 275,80 c0
line plank_1 0,98 320,98 c0
line plank_2 0,116 320,116 c0
line seam_1 110,80 110,98 c0
line seam_2 210,80 210,98 c0
line seam_3 70,98 70,116 c0
line seam_4 170,98 170,116 c0
line seam_5 260,98 260,116 c0
line seam_6 120,116 120,136 c8
line seam_7 220,116 220,136 c8
line rope_hang 100,12 100,38 c0
rect lamp_top 96,38,9,3 8
rect lamp_glass 95,41,11,14 14
poly lamp_flame 99,50 101,45 103,50 12
rect lamp_flame_tip 100,44,2,2 14
rect lamp_base 96,55,9,3 8
line lamp_cage1 95,41 95,55 c0
line lamp_cage2 105,41 105,55 c0
line lamp_cage3 100,41 100,55 c0
ellipse light_glow_outer 100,48,45,25 mix:14,6@0.5
ellipse light_glow_inner 100,48,24,14 14
poly light_floor 60,95 145,95 165,130 40,130 14
poly light_floor_mid 75,98 130,98 145,122 55,122 6
poly barrel_stack_base 30,70 120,70 120,120 30,120 0
ellipse barrel1_body 48,100,16,18 6
ellipse barrel1_top 48,84,14,4 14
line b1_ring1 34,92 62,92 c0
line b1_ring2 34,108 62,108 c0
ellipse barrel2_body 78,104,17,20 6
ellipse barrel2_top 78,86,15,5 14
line b2_ring1 63,96 93,96 c0
line b2_ring2 63,114 93,114 c0
ellipse barrel3_body 108,102,16,18 6
ellipse barrel3_top 108,86,14,4 14
line b3_ring1 94,94 122,94 c0
line b3_ring2 94,110 122,110 c0
ellipse barrel4_body 62,76,15,16 6
ellipse barrel4_top 62,62,13,4 14
line b4_ring1 49,70 75,70 c0
line b4_ring2 49,82 75,82 c0
ellipse barrel5_body 92,78,15,16 6
ellipse barrel5_top 92,64,13,4 14
line b5_ring1 79,72 105,72 c0
line b5_ring2 79,84 105,84 c0
ellipse barrel_r1_body 230,105,16,18 6
ellipse barrel_r1_top 230,89,14,4 14
line br1_ring1 216,97 244,97 c0
line br1_ring2 216,113 244,113 c0
ellipse barrel_r2_body 256,102,15,17 0
ellipse barrel_r2_top 256,87,13,4 6
line br2_ring1 243,95 269,95 c8
line br2_ring2 243,109 269,109 c8
poly beam_arch_main 160,0 168,0 168,16 160,16 0
line beam_strut_w 160,12 80,12 c0
line beam_strut_e 168,12 240,12 c0
line puddle_1 140,118 165,118 c1
line puddle_2 142,119 162,119 c1
line water_drip 152,110 152,114 c9
dots mold_spots 35,60 38,62 245,60 248,58 250,62 c2`,
    cycles: [
      {
        name: "lantern_light",
        areas: ["light_glow_inner", "light_floor"],
        colors: [14, 6],
        style: "flicker",
        ms: [600, 1800]
      }
    ],
    overlays: [{ object: "saco_harina", at: [180, 96] }]
  },
  cocina_barco: {
    version: 1,
    shot: "lamplight; ship galley with copper pans hanging from beams and a cast iron stove; {fogon cocina}; moves: stove embers flicker",
    draw: `rect wall_back 0,0,320,85 0
rect wall_planks 0,10,320,75 6
line wall_lines 0,22 320,22 0,35 320,35 0,48 320,48 0,61 320,61 0,74 320,74 c0
rect beam_top 0,0,320,12 0
rect beam_cross1 40,0,16,136 0
rect beam_cross2 264,0,16,136 0
rect beam_ceil 0,8,320,6 8
rect floor_base 0,85,320,51 6
line floor_p1 0,97 320,97 c0
line floor_p2 0,111 320,111 c0
line floor_p3 0,125 320,125 c0
line floor_v1 60,85 50,136 c0
line floor_v2 120,85 110,136 c0
line floor_v3 180,85 175,136 c0
line floor_v4 240,85 245,136 c0
rect shelf_back 70,30,180,6 0
rect shelf_top 70,28,180,3 8
rect spice_1 80,20,6,8 4
rect spice_2 90,18,8,10 14
rect spice_3 102,22,5,6 7
rect spice_4 210,19,7,9 6
rect spice_5 222,21,6,7 12
rect spice_6 232,18,8,10 14
rect rack_bar 80,42,160,3 8
line hook_1 95,45 95,50 c8
line hook_2 125,45 125,50 c8
line hook_3 155,45 155,50 c8
line hook_4 185,45 185,50 c8
line hook_5 215,45 215,50 c8
ellipse pan_1 95,58,9,9 12
ellipse pan_1_inner 95,58,7,7 4
rect pan_1_handle 94,48,3,6 8
ellipse pan_2 125,56,12,12 12
ellipse pan_2_inner 125,56,9,9 4
rect pan_2_handle 124,47,3,6 8
ellipse pan_3 155,60,14,14 12
ellipse pan_3_inner 155,60,11,11 14
rect pan_3_handle 154,48,3,7 8
ellipse pan_4 185,57,11,11 12
ellipse pan_4_inner 185,57,8,8 4
rect pan_4_handle 184,47,3,6 8
ellipse pan_5 215,58,8,8 12
ellipse pan_5_inner 215,58,6,6 4
rect pan_5_handle 214,48,3,6 8
rect counter_left 0,72,65,48 0
rect counter_top_l 0,70,67,5 8
rect barrel_l 10,75,22,35 6
line barrel_band1 10,82 32,82 c0
line barrel_band2 10,100 32,100 c0
rect counter_right 255,72,65,48 0
rect counter_top_r 253,70,67,5 8
rect sack_r 270,82,24,28 14
poly sack_top 276,77 288,77 285,82 279,82 6
rect fogon_cocina_pipe 148,0,24,65 0
rect fogon_cocina_pipe_lit 150,0,8,65 8
rect fogon_cocina_hood 128,55,64,15 0
poly fogon_cocina_hood_lip 124,70 196,70 192,74 128,74 8
rect fogon_cocina_body 130,74,60,45 0
rect fogon_cocina_top 126,72,68,4 8
rect fogon_cocina_hearth 140,86,40,24 0
rect fogon_cocina_grate 142,88,36,20 4
rect fogon_cocina_glow 144,92,32,14 14
line fogon_cocina_bars 148,88 148,108 156,88 156,108 164,88 164,108 172,88 172,108 c0
rect fogon_cocina_leg_l 132,119,6,8 0
rect fogon_cocina_leg_r 182,119,6,8 0
ellipse fogon_cocina_glow_floor 160,123,38,8 14
ellipse fogon_cocina_pot 148,68,12,8 8
rect fogon_cocina_pot_rim 146,67,16,3 0
rect fogon_cocina_flicker 147,94,26,10 12
rect fogon_cocina_spark 155,90,6,4 14`,
    cycles: [
      {
        name: "stove_flicker",
        areas: ["fogon_cocina_flicker", "fogon_cocina_spark"],
        colors: [12, 14, 4],
        style: "flicker",
        ms: [450, 1400]
      },
      {
        name: "floor_light",
        areas: ["fogon_cocina_glow_floor"],
        colors: [14, 6],
        style: "flicker",
        ms: [600, 1800]
      }
    ],
    overlays: []
  },
  cubierta_principal: {
    version: 1,
    shot: "fog; haunted ship main deck with ghostly lantern, thick mist and mast; {gato marinero}, {mastil}, {barandilla}, {escaleras}; moves: lantern flame",
    draw: `rect bg_sky 0,0,320,136 7
rect fog_band_top 0,0,320,45 15
rect fog_band_mid 0,45,320,35 mix:15,7@0.5
poly sea_fog 0,60 320,60 320,85 0,85 8
poly hull_edge_l 0,70 60,70 80,95 0,105 8 e0
poly hull_edge_r 260,70 320,70 320,105 240,95 8 e0
rect deck_base 0,78,320,58 8
poly deck_persp 30,78 290,78 320,136 0,136 8
line plank_0 0,82 320,82 c0
line plank_1 0,88 320,88 c0
line plank_2 0,96 320,96 c0
line plank_3 0,106 320,106 c0
line plank_4 0,118 320,118 c0
line plank_5 0,132 320,132 c0
line plank_v1 60,78 40,136 c0
line plank_v2 110,78 95,136 c0
line plank_v3 160,78 160,136 c0
line plank_v4 210,78 225,136 c0
line plank_v5 260,78 280,136 c0
rect rail_l 10,62,80,4 0
rect rail_r 230,62,80,4 0
line post_l1 20,66 20,80 c0
line post_l2 45,66 45,80 c0
line post_l3 70,66 70,80 c0
line post_r1 250,66 250,80 c0
line post_r2 275,66 275,80 c0
line post_r3 300,66 300,80 c0
poly stairs_up 130,78 190,78 185,62 135,62 0
rect step_1 133,65,54,3 7 e0
rect step_2 131,69,58,3 7 e0
rect step_3 129,73,62,3 7 e0
rect mast_base 148,0,24,110 0
rect mast_mid 150,0,20,110 8
line mast_shadow 168,0 168,110 c0
line mast_highlight 152,0 152,110 c7
rect mast_ring 146,95,28,4 0
rect mast_cross 120,25,80,6 0
rect mast_cross_top 122,26,76,2 8
line rope_l1 122,28 30,78 c0
line rope_l2 122,28 70,78 c8
line rope_r1 198,28 290,78 c0
line rope_r2 198,28 250,78 c8
line rope_v1 152,0 140,95 c0
line rope_v2 168,0 180,95 c0
rect hatch_frame 75,98,32,24 0
rect hatch_inner 77,100,28,20 8
line hatch_p1 77,106 105,106 c0
line hatch_p2 77,113 105,113 c0
rect barrel1 235,92,18,22 0
rect barrel1_mid 237,94,14,18 8
line barrel1_b1 237,98 250,98 c0
line barrel1_b2 237,106 250,106 c0
rect barrel2 248,96,16,18 0
rect barrel2_mid 250,98,12,14 8
line barrel2_b1 250,102 261,102 c0
rect lantern_rope 174,40,2,15 0
rect lantern_cap 170,55,10,3 0
rect lantern_body 171,58,8,10 0
rect lantern_glass 172,59,6,8 14
rect lantern_glow 173,60,4,6 15
rect lantern_flicker 174,61,2,3 12
rect lantern_base 170,68,10,2 0
ellipse mast_light 160,82,18,8 mix:14,8@0.5
poly gato_marinero_shadow 190,116 214,116 210,120 194,120 0
ellipse gato_marinero_body 200,112,7,5 0
ellipse gato_marinero_head 194,107,4,4 0
poly gato_marinero_ear1 191,104 193,101 194,104 0
poly gato_marinero_ear2 195,104 196,101 198,104 0
poly gato_marinero_tail 206,113 214,110 212,106 210,108 0
dots gato_marinero_eyes 193,106 195,106 c14
poly mist_swirl1 20,40 80,35 120,42 90,48 40,46 15
poly mist_swirl2 200,50 270,45 310,52 280,58 220,56 mix:15,7@0.5
poly mist_deck 10,122 100,118 180,125 120,132 40,130 mix:15,7@0.5`,
    cycles: [
      {
        name: "lantern_flame",
        areas: ["lantern_flicker"],
        colors: [12, 14],
        style: "flicker",
        ms: [500, 1500]
      }
    ],
    overlays: []
  },
  puesto_timon: {
    version: 1,
    shot: "moonlight; the ship's raised stern and wheel in the mist; {timon madera}; moves: glints",
    draw: `rect sky 0,0,320,50 1
rect fog_band1 0,30,320,25 8
rect fog_band2 0,45,320,20 7
ellipse moon_glow 160,25,36,20 9
ellipse moon_disc 160,25,16,16 15
rect sea 0,55,320,30 1
poly fog_wisp1 20,48 90,44 140,50 80,54 7
poly fog_wisp2 190,46 260,42 310,48 240,52 7
poly stern_hull 0,72 320,72 320,136 0,136 0
poly deck_floor 10,76 310,76 320,136 0,136 1
poly deck_plank1 20,76 40,76 20,136 0,136 8
poly deck_plank2 70,76 90,76 80,136 60,136 8
poly deck_plank3 120,76 140,76 140,136 120,136 8
poly deck_plank4 180,76 200,76 200,136 180,136 8
poly deck_plank5 230,76 250,76 260,136 240,136 8
poly deck_plank6 280,76 300,76 320,136 300,136 8
line plank_seam1 0,88 320,88 c0
line plank_seam2 0,104 320,104 c0
line plank_seam3 0,120 320,120 c0
poly stern_rail_back 20,62 300,62 300,76 20,76 0
rect rail_top 15,60,290,4 8
rect rail_post1 30,62,6,14 0
rect rail_post2 65,62,6,14 0
rect rail_post3 100,62,6,14 0
rect rail_post4 214,62,6,14 0
rect rail_post5 249,62,6,14 0
rect rail_post6 284,62,6,14 0
line rail_highlight 15,60 305,60 c9
rect binnacle_base 100,82,24,32 0
rect binnacle_body 102,84,20,28 8
rect binnacle_hood 104,78,16,8 9
ellipse binnacle_glass 112,82,5,4 15
rect binnacle_shelf 98,96,28,4 0
rect pedestal_base 148,88,24,36 0
rect pedestal_mid 152,70,16,24 8
rect pedestal_trim 150,68,20,4 9
rect timon_madera_post 154,62,12,30 0
ellipse timon_madera_outer 160,60,32,32 0
ellipse timon_madera_outer_hole 160,60,27,27 1
poly timon_madera_skybg 135,35 185,35 185,62 135,62 8
ellipse timon_madera_inner 160,60,27,27 0
ellipse timon_madera_ring 160,60,24,24 8
ellipse timon_madera_ring_inner 160,60,20,20 1
ellipse timon_madera_hub 160,60,9,9 0
ellipse timon_madera_hub_core 160,60,6,6 9
ellipse timon_madera_hub_cap 160,60,3,3 15
rect timon_madera_spoke_v 158,32,4,56 0
rect timon_madera_spoke_h 132,58,56,4 0
poly timon_madera_spoke_d1 140,40 180,80 177,83 137,43 0
poly timon_madera_spoke_d2 140,80 180,40 183,43 143,83 0
line timon_madera_hl1 159,33 159,87 c9
line timon_madera_hl2 133,59 187,59 c9
rect timon_madera_handle_top 158,24,4,9 8
rect timon_madera_handle_bot 158,87,4,9 8
rect timon_madera_handle_l 124,58,9,4 8
rect timon_madera_handle_r 187,58,9,4 8
rect timon_madera_handle_tl 135,35,6,6 8
rect timon_madera_handle_tr 179,35,6,6 8
rect timon_madera_handle_bl 135,79,6,6 8
rect timon_madera_handle_br 179,79,6,6 8
line glint_sea1 40,56 46,56 c15
line glint_sea2 110,58 118,58 c9
line glint_sea3 210,57 218,57 c15
line glint_sea4 270,59 278,59 c9
line mist_deck1 30,126 70,126 c9
line mist_deck2 240,124 285,124 c9`,
    cycles: [
      {
        name: "sea_glints",
        areas: ["glint_sea1", "glint_sea2", "glint_sea3", "glint_sea4"],
        colors: [15, 9, 1],
        style: "pingpong",
        scatter: true,
        ms: 450
      }
    ],
    overlays: [{ object: "diario_capitan", at: [104, 94] }]
  },
  muelle_rocas: {
    version: 1,
    shot: "moonlight; wooden pier wedged among dark rocks next to the haunted ship's hull; {muelle}, {rocas}, {barco}; moves: water glints",
    draw: `rect sky 0,0,320,48 0
rect sea_bg 0,48,320,88 1
poly fog_layer 0,44 320,40 320,54 0,58 mix:1,0@0.5
ellipse moon 230,22,10,10 15
ellipse moon_halo 230,22,18,18 mix:9,0@0.5
poly ship_hull 0,0 110,0 95,90 0,100 0 e1
rect ship_rail 0,12,105,4 1
line ship_rigging_1 40,0 90,50 c1
line ship_rigging_2 20,0 80,70 c0
poly ship_plank_1 0,28 102,24 99,34 0,38 1 e0
poly ship_plank_2 0,50 96,46 92,58 0,62 0 e1
poly rocks_east 210,40 320,25 320,136 190,136 0 e1
poly rocks_east_top 225,50 310,32 320,60 215,75 1 e0
poly rocks_east_lit 240,55 295,42 305,62 235,70 9 e0
poly rock_spire 170,52 195,45 210,95 160,90 0 e1
poly rock_spire_hi 178,50 192,47 200,70 174,72 1
rect sea_mid 70,72,150,64 1
poly pier_posts_back 115,78 122,78 120,118 113,118 0
poly pier_posts_back2 155,75 162,75 160,112 153,112 0
poly pier_main 80,82 190,74 195,92 75,102 1 e0
poly plank_1 82,84 100,82 96,100 78,101 9 e0
poly plank_2 102,82 122,81 118,98 98,100 1 e0
poly plank_3 124,81 144,79 140,96 120,98 9 e0
poly plank_4 146,79 166,77 162,94 142,96 1 e0
poly plank_5 168,77 188,75 184,92 164,94 9 e0
poly pier_shadow 75,102 195,92 190,102 70,112 0
poly post_front_1 88,88 96,87 93,130 85,130 0 e1
poly post_front_2 132,84 140,83 137,126 129,126 0 e1
poly post_front_3 174,80 182,79 178,122 170,122 0 e1
poly rope_coil 142,88 152,87 150,94 140,95 9 e0
poly gangway 45,35 85,82 72,85 35,38 9 e0
line gangway_steps 48,42 58,40 c0
line gangway_steps2 56,52 66,50 c0
line gangway_steps3 64,62 74,60 c0
line gangway_steps4 72,72 82,70 c0
line water_wave_1 100,108 114,108 c9
line water_wave_2 145,104 162,104 c9
line water_wave_3 110,120 130,120 c9
line water_wave_4 150,116 172,116 c9
line water_wave_5 185,108 205,108 c9
line water_wave_6 75,118 92,118 c9
line water_glint_1 120,112 128,112 c15
line water_glint_2 155,110 165,110 c15
line water_glint_3 105,124 115,124 c15
line water_glint_4 140,122 148,122 c15
line water_glint_5 180,114 188,114 c15
poly rocks_fg_left 0,110 50,95 65,136 0,136 0 e1
poly rocks_fg_right 250,110 320,95 320,136 230,136 0 e1
poly path_east 200,85 240,78 280,82 220,92 1`,
    cycles: [
      {
        name: "glints",
        areas: ["water_glint_1", "water_glint_2", "water_glint_3", "water_glint_4", "water_glint_5"],
        colors: [15, 9, 1],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    overlays: []
  },
  sendero_acantilado: {
    version: 1,
    shot: "moonlight; steep cliffside stone path overlooking the nighttime sea and distant foggy lighthouse; {path}, {cliff}, {sea}, {fog}; moves: water glints",
    draw: `rect sky 0,0,320,60 0
rect sky_fog 0,45,320,15 1
poly distant_lighthouse_beam 240,15 0,35 0,55 9 e1
poly distant_lighthouse_beam_core 240,15 0,40 0,48 15
rect distant_tower 238,12,6,28 8 e0
rect distant_lantern 237,10,8,4 15
poly distant_cap 236,10 241,5 246,10 0
rect horizon_fog 0,56,320,10 mix:1,9@0.5
rect sea_bg 0,60,320,76 1
rect sea_band1 0,66,320,10 1
line sea_wave1 10,68 40,68 c9
line sea_wave2 80,72 130,72 c9
line sea_wave3 180,69 220,69 c9
line sea_wave4 260,74 300,74 c9
line glints_a 30,78 38,78 c15
line glints_b 110,82 122,82 c15
line glints_c 190,76 202,76 c15
line glints_d 240,84 252,84 c15
poly cliff_wall 0,0 170,0 120,60 80,136 0,136 0
poly cliff_shade 10,0 160,0 115,55 75,136 0,136 8 e0
poly cliff_high 0,0 100,0 60,60 30,136 0,136 0
poly cliff_strata1 30,10 80,20 60,40 10,30 8
poly cliff_strata2 40,50 110,55 90,80 30,70 8
line crack1 50,15 45,45 c0
line crack2 85,30 75,70 c0
line crack3 60,80 40,120 c0
poly cliff_lower 0,90 80,70 120,95 100,136 0,136 8 e0
poly path_base 0,115 60,100 160,80 240,68 320,60 320,80 250,90 170,105 80,128 0,136 8 e0
poly path_surface 0,118 60,103 160,83 240,71 320,63 320,74 248,82 168,96 78,118 0,128 9 e0
poly step1 20,118 55,108 50,115 15,125 7 e0
poly step2 70,105 110,96 105,102 65,111 7 e0
poly step3 125,93 165,85 160,91 120,98 7 e0
poly step4 180,82 215,76 210,81 175,87 7 e0
poly step5 230,73 265,68 260,72 225,77 7 e0
poly step6 275,66 310,62 308,65 272,69 7 e0
poly puddle1 30,121 45,117 40,121 25,124 15
poly puddle2 85,107 100,104 95,107 80,110 15
poly puddle3 140,94 155,91 150,94 135,97 15
poly puddle4 195,83 208,80 204,83 191,85 15
poly sea_spray_rocks 130,110 170,100 200,136 110,136 0
poly outer_cliff 120,136 180,105 260,85 320,72 320,136 120,136 8 e0
poly outer_cliff_edge 120,136 180,105 260,85 320,72 320,80 255,92 175,115 110,136 0
poly sea_foam_base 110,132 150,118 200,112 250,98 300,90 320,88 320,96 245,108 185,124 120,136 15
poly foam_overlay 115,134 155,120 195,115 240,102 295,93 320,91 320,94 242,105 182,121 122,136 9
line path_edge_highlight 0,118 60,103 160,83 240,71 320,63 c15
line cliff_edge_line 120,60 80,136 c0
line outer_ridge 180,105 210,136 c0
line outer_ridge2 260,85 290,136 c0
dots stars 40,12 85,8 140,22 190,15 290,10 310,25 c15
dots stars_dim 25,20 110,18 165,10 270,18 c9`,
    cycles: [
      {
        name: "water_glints",
        areas: ["glints_b"],
        colors: [15, 7, 9],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    overlays: []
  },
  puerta_faro: {
    version: 1,
    shot: "moonlight; base of a towering white stone lighthouse at night with a heavy arched door and cliff path leading down west; {puerta torre}; moves: stars",
    draw: `rect sky 0,0,320,80 0
rect sky_grad 0,40,320,40 1
dots stars_bg 18,12 35,8 60,22 84,15 110,6 230,10 255,20 280,14 305,8 c9
dots stars_twinkle 48,16 95,28 240,25 292,18 c15
ellipse moon 260,26,12,12 15
ellipse moon_crater 258,24,10,10 mix:15,9@0.5
poly cloud_1 0,30 50,22 90,32 70,42 0,40 1
poly cloud_2 210,35 260,28 320,38 320,50 220,48 1
rect sea 0,72,320,20 1
line sea_waves 0,78 320,78 c9
line sea_waves_2 0,84 320,84 c0
poly cliff_far_w 0,70 80,62 110,90 0,95 8
poly cliff_e 210,68 320,60 320,135 220,135 8
poly cliff_rock_e1 240,75 290,72 310,110 230,120 0
poly cliff_rock_e2 215,90 260,85 270,135 210,135 8
poly cliff_rock_e3 260,100 320,95 320,135 250,135 0
poly tower_base 100,0 220,0 235,135 85,135 7
poly tower_shade_l 100,0 120,0 110,135 85,135 8
poly tower_lit_mid 120,0 185,0 195,135 110,135 15
poly tower_shade_r 185,0 220,0 235,135 195,135 7
line tower_joint_1 100,20 220,20 c8
line tower_joint_2 98,42 223,42 c8
line tower_joint_3 95,65 226,65 c8
line tower_joint_4 92,88 229,88 c8
line tower_joint_5 88,112 232,112 c8
line tower_vert_1 140,0 138,20 c8
line tower_vert_2 175,0 178,20 c8
line tower_vert_3 125,20 123,42 c8
line tower_vert_4 160,20 162,42 c8
line tower_vert_5 195,20 198,42 c8
line tower_vert_6 142,42 140,65 c8
line tower_vert_7 180,42 182,65 c8
line tower_vert_8 118,65 116,88 c8
line tower_vert_9 155,65 156,88 c8
line tower_vert_10 195,65 198,88 c8
line tower_vert_11 135,88 133,112 c8
line tower_vert_12 175,88 178,112 c8
poly cliff_w_fg 0,82 85,82 105,135 0,135 8
poly path_base 0,96 80,90 100,135 0,135 0
poly path_steps 15,102 75,94 95,135 0,135 8
line step_edge_1 10,108 78,102 c0
line step_edge_2 5,118 85,112 c0
line step_edge_3 0,128 92,122 c0
poly ground_foreground 0,120 320,115 320,135 0,135 0
poly stone_porch 125,98 195,98 202,122 118,122 8
poly stone_step_1 122,122 198,122 205,128 115,128 7 e0
poly stone_step_2 112,128 208,128 212,135 108,135 8 e0
poly arch_outer 132,40 188,40 192,100 128,100 8
ellipse arch_top 160,42,28,18 8
rect arch_recess 138,44,44,56 0
ellipse arch_recess_top 160,44,22,14 0
poly puerta_torre 140,46 180,46 180,98 140,98 6 e0
ellipse puerta_torre_top 160,46,20,12 6
line puerta_torre_plank1 150,44 150,98 c0
line puerta_torre_plank2 160,34 160,98 c0
line puerta_torre_plank3 170,44 170,98 c0
rect puerta_torre_hinge_t 140,52,8,3 8
rect puerta_torre_hinge_b 140,86,8,3 8
ellipse puerta_torre_ring 172,72,3,4 8
poly puerta_torre_open 140,46 148,42 148,98 140,98 6 e0
rect puerta_torre_open_dark 148,42,32,56 0
ellipse puerta_torre_open_arch 160,44,22,14 0
poly lamp_post 204,78 208,78 207,102 205,102 0
rect lamp_box 202,68,8,10 0
rect lamp_glass 203,69,6,8 9
poly lantern_roof 200,68 212,68 206,62 0
poly sea_spray_w 0,130 30,120 45,135 0,135 mix:1,9@0.5`,
    cycles: [{ name: "stars", areas: ["stars_twinkle"], colors: [15, 9], style: "pingpong", ms: 2400 }],
    overlays: []
  },
  sala_linterna: {
    version: 1,
    shot: "eerie; the glass dome of a lighthouse tower overlooking a foggy sea with massive bronze gears and a glowing magical lamp; {lampara magica}, {engranajes}, {escalera}; moves: lamp glow",
    draw: `rect sky_night 0,0,320,80 0
rect fog_sea 0,40,320,40 2
rect fog_band 0,55,320,25 10
rect horizon_fog 0,68,320,12 15
line sea_waves 10,72 40,72 80,75 120,75 200,73 240,73 290,75 c0
line sea_waves2 30,76 70,76 150,77 190,77 260,76 c2
poly dome_back 40,10 280,10 300,80 20,80 0
rect dome_glass_left 20,10,80,70 mix:2,0@0.5
rect dome_glass_mid 100,10,120,70 mix:10,2@0.5
rect dome_glass_right 220,10,80,70 mix:2,0@0.5
line strut_1 40,10 20,80 c0
line strut_2 100,10 90,80 c0
line strut_3 160,10 160,80 c0
line strut_4 220,10 230,80 c0
line strut_5 280,10 300,80 c0
line dome_rim_top 40,10 280,10 c0
line dome_rim_mid 30,45 290,45 c0
rect floor_base 0,80,320,56 0
poly floor_stone 0,80 320,80 320,136 0,136 2
poly floor_shade 0,80 320,80 320,100 0,100 0
rect floor_tiles 0,100,320,36 2
line tile_grid_1 0,112 320,112 c0
line tile_grid_2 0,124 320,124 c0
line tile_diag_1 40,100 10,136 c0
line tile_diag_2 100,100 80,136 c0
line tile_diag_3 160,100 150,136 c0
line tile_diag_4 220,100 220,136 c0
line tile_diag_5 280,100 290,136 c0
poly gear_large_shadow 85,82 155,82 150,118 80,118 0
ellipse gear_large_body 115,95,28,16 10 e0
ellipse gear_large_rim 115,95,22,12 2 e0
ellipse gear_large_hub 115,95,8,4 10 e0
rect tooth_1 85,93,6,4 10 e0
rect tooth_2 139,93,6,4 10 e0
rect tooth_3 112,78,6,4 10 e0
rect tooth_4 112,108,6,4 10 e0
poly tooth_d1 93,84 98,82 95,88 10 e0
poly tooth_d2 132,104 137,102 134,108 10 e0
poly tooth_d3 132,84 137,88 132,90 10 e0
poly tooth_d4 93,104 98,108 93,110 10 e0
poly gear_small_shadow 145,88 195,88 190,122 140,122 0
ellipse gear_small_body 168,102,18,10 10 e0
ellipse gear_small_rim 168,102,12,6 2 e0
ellipse gear_small_hub 168,102,5,3 10 e0
rect stooth_1 148,101,4,3 10 e0
rect stooth_2 184,101,4,3 10 e0
rect stooth_3 166,91,4,3 10 e0
rect stooth_4 166,110,4,3 10 e0
poly shaft_mount 110,65 170,65 180,85 100,85 0
rect shaft_pillar_l 120,60,8,25 2 e0
rect shaft_pillar_r 152,60,8,25 2 e0
rect lamp_pedestal 130,45,20,25 0
rect lamp_base 125,42,30,5 2 e0
poly lamp_bracket_l 120,30 128,42 124,42 118,30 10 e0
poly lamp_bracket_r 160,30 152,42 156,42 162,30 10 e0
rect lampara_magica_mount 128,25,24,18 0
ellipse lampara_magica_fresnel 140,28,14,20 10 e0
ellipse lampara_magica_inner 140,28,10,14 13
ellipse lampara_magica_core 140,28,5,8 15
ellipse lampara_magica_glow 140,28,2,4 14
poly lamp_cap 126,12 154,12 148,8 132,8 2 e0
rect lamp_spire 138,2,4,6 10 e0
poly stair_well 230,85 300,85 315,130 245,130 0
poly stair_opening 234,88 296,88 310,126 248,126 0
rect stair_step_1 238,90,56,6 2 e0
rect stair_step_2 242,98,58,6 2 e0
rect stair_step_3 246,106,60,7 2 e0
rect stair_step_4 250,115,62,8 2 e0
rect stair_step_5 254,124,64,8 2 e0
line stair_rail_post1 236,82 236,100 c10
line stair_rail_post2 246,95 246,125 c10
line stair_rail_bar 234,80 250,115 c10
rect wall_panel_left 0,70,20,66 0
rect wall_panel_right 300,70,20,66 0
line dome_frame_bot 0,78 320,78 c0`,
    cycles: [
      {
        name: "lamp_pulse",
        areas: ["lampara_magica_core", "lampara_magica_glow"],
        colors: [15, 14, 13],
        style: "pingpong",
        ms: 450
      },
      {
        name: "magic_flicker",
        areas: ["lampara_magica_inner"],
        colors: [13, 5],
        style: "flicker",
        ms: [500, 1200]
      }
    ],
    overlays: []
  }
};

export const endings = {
  encender_faro: {
    version: 1,
    shot: "fog; magic lantern lamp shining golden beam out through lighthouse dome glass into foggy sea; moves: lantern beam and flame",
    draw: `rect sky_fog 0,0,320,68 8
rect sea_far 0,68,320,18 0
rect sea_mid 0,86,320,20 8
rect sea_near 0,106,320,30 0
line horizon 0,68 320,68 c8
poly fog_bank_l 0,30 90,45 140,68 0,68 7
poly fog_bank_r 180,68 230,45 320,32 320,68 7
poly beam_glow_back 160,54 0,0 0,60 14
poly beam_glow_fore 160,54 0,10 0,45 15
poly beam_glow_back_r 160,54 320,0 320,60 14
poly beam_glow_fore_r 160,54 320,10 320,45 15
poly sea_light_patch 100,70 220,70 260,100 60,100 7
poly sea_light_core 120,70 200,70 230,95 90,95 15
rect frame_top 0,0,320,16 0
rect frame_bot 0,122,320,14 0
poly dome_arch 40,16 160,0 280,16 270,22 160,8 50,22 0
line dome_rib_1 70,18 70,122 c0
line dome_rib_2 115,10 115,122 c0
line dome_rib_3 160,4 160,122 c0
line dome_rib_4 205,10 205,122 c0
line dome_rib_5 250,18 250,122 c0
line dome_horiz_1 40,48 280,48 c0
line dome_horiz_2 40,84 280,84 c0
rect glass_corner_l 0,0,48,136 0
rect glass_corner_r 272,0,48,136 0
rect gear_base 110,110,100,16 8 e0
ellipse gear_l 124,116,16,16 8 e0
ellipse gear_l_in 124,116,8,8 0
ellipse gear_r 196,116,16,16 8 e0
ellipse gear_r_in 196,116,8,8 0
ellipse gear_c 160,118,22,22 7 e0
ellipse gear_c_in 160,118,10,10 0
dots gear_teeth 124,99 124,133 107,116 141,116 196,99 196,133 179,116 213,116 c8
rect ped_body 144,82,32,30 8 e0
rect ped_top 138,78,44,5 7 e0
rect ped_band 144,92,32,4 0
poly lantern_base 142,78 178,78 172,66 148,66 6 e0
rect lantern_glass 146,42,28,24 mix:14,15@0.5 e0
poly lantern_cap 142,42 178,42 166,28 154,28 6 e0
rect lantern_spire 158,22,4,6 6 e0
ellipse lantern_knob 160,20,3,3 14 e0
poly flame_glow 160,54 150,48 160,40 170,48 14
ellipse flame_core 160,54,6,9 15
poly flame_tip 158,45 162,45 160,39 12
poly sailor_body 88,88 98,82 108,88 106,122 86,122 0
ellipse sailor_head 98,74,5,6 0
poly sailor_arm 102,86 122,76 126,80 106,94 0
line floor_line 0,122 320,122 c8
line rail_bar 48,102 272,102 c0`,
    cycles: [
      {
        name: "flame_flicker",
        areas: ["flame_tip", "flame_glow"],
        colors: [12, 14, 15],
        style: "flicker",
        ms: [450, 1400]
      },
      {
        name: "beam_pulse",
        areas: ["beam_glow_fore", "beam_glow_fore_r", "sea_light_core"],
        colors: [15, 14],
        style: "pingpong",
        ms: 500
      }
    ]
  },
  zarpar_fantasmas: {
    version: 1,
    shot: "eerie; the sailor takes the ship's helm as spectral mist figures rise around the glowing deck; moves: spectral glow flickering",
    draw: `rect bg_sky 0,0,320,60 0
rect fog_band_top 0,20,320,30 mix:0,2@0.5
rect fog_band_mid 0,40,320,40 2
rect fog_band_low 0,65,320,30 10
poly sea_fog 0,75 320,75 320,136 0,136 2
rect deck_poop 0,88,320,48 0
poly deck_planks 20,92 300,92 320,136 0,136 2
line plank_line_1 160,92 160,136 c0
line plank_line_2 110,92 80,136 c0
line plank_line_3 210,92 240,136 c0
line plank_line_4 60,92 10,136 c0
line plank_line_5 260,92 310,136 c0
rect rail_top 10,84,300,4 0
rect rail_post_1 30,88,6,12 0
rect rail_post_2 80,88,6,12 0
rect rail_post_3 234,88,6,12 0
rect rail_post_4 284,88,6,12 0
line rigging_l1 0,0 70,84 c8
line rigging_l2 40,0 100,84 c8
line rigging_r1 320,0 250,84 c8
line rigging_r2 280,0 220,84 c8
poly ghost_left_body 40,62 56,58 64,88 34,88 10
ellipse ghost_left_head 48,50,6,8 10
poly ghost_left_arm 56,64 72,72 68,76 54,68 10
poly ghost_right_body 260,60 278,56 288,88 252,88 10
ellipse ghost_right_head 270,48,7,8 10
poly ghost_right_arm 260,64 242,70 244,75 262,68 10
poly ghost_mid_l 95,50 110,48 116,84 90,84 mix:2,10@0.5
ellipse ghost_mid_l_head 102,42,5,6 10
poly ghost_mid_r 210,52 224,50 230,84 204,84 mix:2,10@0.5
ellipse ghost_mid_r_head 218,44,5,6 10
rect pedestal_base 136,104,48,24 0
rect pedestal_mid 142,94,36,16 8
rect pedestal_top 140,90,40,6 0
rect binnacle 148,82,24,12 0
ellipse compass_glow 160,86,6,4 13
ellipse wheel_rim_outer 160,66,22,22 0
ellipse wheel_rim_inner 160,66,18,18 2
ellipse wheel_rim_hole 160,66,14,14 0
line wheel_spoke_v 160,40 160,92 c0
line wheel_spoke_h 134,66 186,66 c0
line wheel_spoke_d1 142,48 178,84 c0
line wheel_spoke_d2 142,84 178,48 c0
ellipse wheel_hub 160,66,6,6 8
ellipse wheel_hub_glow 160,66,3,3 10
poly cap_coat_tail 144,116 176,116 182,136 138,136 0
poly cap_legs 150,118 170,118 174,136 146,136 8
poly cap_torso 146,80 174,80 178,118 142,118 0
poly cap_arm_l 146,84 132,70 138,66 152,80 0
poly cap_arm_r 174,84 188,70 182,66 168,80 0
rect cap_hand_l 130,64,6,6 10
rect cap_hand_r 184,64,6,6 10
poly ticket_paper 126,62 134,60 136,68 128,70 15
ellipse cap_neck 160,78,5,4 0
ellipse cap_head 160,68,7,9 0
poly cap_hat_brim 148,64 172,64 170,61 150,61 0
rect cap_hat_top 152,55,16,7 0
rect cap_hat_badge 158,58,4,3 13
poly eerie_light_l 110,68 142,90 120,110 98,82 mix:2,10@0.5
poly eerie_light_r 210,68 178,90 200,110 222,82 mix:2,10@0.5
dots eerie_sparkles 132,54 188,52 112,40 208,42 160,34 82,60 238,58 c13`,
    cycles: [
      {
        name: "ghost_flicker",
        areas: ["cap_hat_badge", "eerie_sparkles"],
        colors: [13, 5],
        style: "flicker",
        ms: [400, 1200]
      }
    ]
  }
};

export const cover = {
  shot: "the dwarf composition; fog palette; a sailor stands on the wrecked schooner facing the towering lighthouse in the spectral mist; will you break the curse or take command of the ghost ship?; moves: lighthouse beam pulses and spectral lantern flickers",
  draw: `rect fog_bg 0,120,480,349 7
rect fog_band_high 0,120,480,45 8
rect fog_band_low 0,260,480,90 7
rect sea_base 0,330,480,139 8
rect sea_front 0,380,480,89 0
poly crag_back 180,340 240,210 290,210 360,340 8
poly crag_mid 190,340 235,230 285,230 330,340 0
rect tower_base 242,210,36,90 0
poly tower_body 244,210 248,150 272,150 276,210 8
poly tower_shade 258,210 260,150 272,150 276,210 0
rect gallery_rail 242,150,36,4 0
rect lantern_room 248,136,24,14 15
rect lantern_core 252,139,16,9 14
poly tower_roof 244,136 260,122 276,136 0
poly light_beam_left 0,140 250,140 250,148 0,230 15
poly light_beam_right 270,140 480,180 480,260 270,148 15
poly mast_ghost 320,135 323,135 326,270 321,270 8
poly spar_ghost 290,170 360,165 360,169 290,174 8
poly sail_ghost 292,174 358,169 350,215 298,220 7
line ghost_rig1 322,135 290,170 c8
line ghost_rig2 322,135 360,165 c8
poly bowsprit 0,360 140,300 142,308 0,375 0
poly ship_hull 0,340 180,340 150,420 0,430 0
rect ship_rail 0,334,175,6 8
rect deck_plank1 0,350,170,4 8
rect deck_plank2 0,370,150,4 8
poly rock_fg_left 0,400 80,390 110,469 0,469 0
poly rock_fg_right 340,469 390,380 450,370 480,469 0
rect sailor_legs 110,314,8,26 0
rect sailor_coat 106,288,16,28 0
rect sailor_arm 118,294,6,18 0
ellipse sailor_head 114,280,5,6 0
rect sailor_hat 107,274,15,3 0
rect sailor_lantern 124,306,6,8 14
ellipse halo_lamp 127,310,10,10 7
line sea_ripple1 180,360 240,360 c7
line sea_ripple2 260,375 330,375 c7
line sea_ripple3 140,400 220,400 c8
line sea_ripple4 280,420 370,420 c8
line sea_ripple5 200,445 310,445 c8`,
  cycles: [
    {
      name: "lighthouse_flash",
      areas: ["lantern_core", "light_beam_left", "light_beam_right"],
      colors: [14, 15, 7],
      style: "pingpong",
      ms: 400
    },
    {
      name: "sailor_lamp",
      areas: ["sailor_lantern"],
      colors: [14, 7],
      style: "flicker",
      ms: [400, 850]
    }
  ],
  loops: [],
  titleAt: "top"
};

export const boxart = {
  shot: "the dwarf composition; fog palette; a sailor standing on a wrecked ship deck gazing up at a towering spectral lighthouse looming through the sea mist; can the curse of the haunted ship be broken?",
  titleAt: "top",
  draw: `rect sky 0,96,480,208 8
rect fog_band1 0,160,480,70 7
rect fog_band2 0,220,480,50 15
rect sea_bg 0,260,480,140 8
rect sea_mid 0,280,480,120 0
poly cliff_far 300,280 480,240 480,320 280,320 8
poly cliff_main 260,150 360,130 460,200 480,330 220,330 0
rect rock_detail1 280,210,50,8 8
rect rock_detail2 340,240,60,10 8
rect rock_detail3 300,270,90,12 8
poly beam_glow 310,135 0,100 0,170 310,145 15
poly beam_glow2 310,135 0,130 0,210 310,150 mix:15,7@0.5
poly lh_base 290,140 330,140 340,260 280,260 8 e0
poly lh_body 295,140 325,140 332,230 288,230 7 e0
rect lh_stripe 292,175,36,20 0
rect lh_stripe2 290,210,40,15 0
rect lh_balcony 285,138,50,6 0
rect lh_lantern 292,122,36,16 7 e0
rect lh_lamp 298,124,24,12 14
poly lh_roof 288,122 332,122 310,104 0
ellipse lh_cap 310,103,4,4 14
rect lh_door 305,240,10,20 0
poly fog_layer 0,250 480,250 480,275 0,280 mix:7,15@0.5
poly wreck_hull 0,280 240,290 260,370 0,400 0
rect wreck_rail 0,280,220,6 8 e0
rect wreck_post1 30,270,6,16 8 e0
rect wreck_post2 90,272,6,16 8 e0
rect wreck_post3 150,275,6,16 8 e0
rect wreck_post4 210,278,6,16 8 e0
rect mast_base 70,160,14,140 0
rect mast_cross 40,190,70,6 0
line rope1 76,160 0,285 c8
line rope2 78,160 150,280 c8
line rope3 45,190 77,240 c8
line rope4 105,190 77,240 c8
poly tattered_sail 78,196 115,196 95,240 78,230 7
rect deck_plank1 0,310,240,4 8
rect deck_plank2 0,335,250,4 8
rect deck_plank3 0,360,260,4 8
poly bowsprit 220,292 275,270 270,276 215,298 0
rect wheel_post 170,270,8,24 0
ellipse wheel_hub 174,270,12,12 0
ellipse wheel_inner 174,270,8,8 8
rect wheel_spoke1 172,256,4,28 0
rect wheel_spoke2 160,268,28,4 0
rect sailor_leg_l 126,268,6,24 0
rect sailor_leg_r 136,268,6,24 0
rect sailor_body 124,242,20,28 0
rect sailor_coat_trim 122,246,4,20 8
ellipse sailor_head 134,232,6,7 0
poly sailor_hat 122,228 146,226 142,222 126,223 0
rect sailor_arm_l 120,244,5,18 0
poly sailor_arm_r 142,244 154,258 150,262 140,250 0
poly cat_body 100,282 112,282 110,274 102,274 0
ellipse cat_head 113,273,4,4 0
poly cat_ear1 111,269 113,267 113,270 0
poly cat_ear2 114,269 116,267 115,270 0
line cat_tail 99,280 94,272 96,268 c0
dots cat_eye 114,273 c14
rect ghost_mist 360,260,40,30 mix:7,15@0.5
poly ghost_shroud 370,250 385,245 390,285 365,285 mix:15,7@0.5
ellipse ghost_head 380,242,5,6 15
rect water_ripple1 140,385,60,2 7
rect water_ripple2 260,360,80,3 7
rect water_ripple3 380,340,70,2 8
rect water_ripple4 320,380,90,3 8
rect water_wavelet 220,330,40,2 15`
};

// The colour the cover and the box art stand on, as the world states it (BRIEF.md §7); a world that states none has none: the game measures it from the rooms.
export const bg = 8;
