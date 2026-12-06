// Pictures for "La huelga de la cúpula" (shared by the world's languages): one per room (11) and one per ending (2), as the world's AI drew them in the short notation
// (BRIEF.md §7); the poster of its page (cover) and its box art. Written by tools/world.mjs add from the hand-in.

export default {
  dormitorio_medico: {
    version: 1,
    shot: "institution; retro-futuristic medical rest quarters in 1969 lunar base with a bunk bed, steel locker, and {puerta dormitorio} to the north; moves: nothing",
    draw: `rect back_wall 0,0,320,80 8
rect ceiling 0,0,320,18 0
line ceil_seam 0,18 320,18 c8
rect ceil_light_frame 120,4,80,8 8
rect ceil_light 124,6,72,4 15
rect wall_panel_l 0,18,100,62 8
rect wall_panel_r 220,18,100,62 8
line seam_l 100,18 100,80 c0
line seam_r 220,18 220,80 c0
rect wall_stripe_l 0,38,100,4 7
rect wall_stripe_r 220,38,100,4 7
rect vent_grille 30,24,40,8 0
line v1 34,24 34,32 c8
line v2 42,24 42,32 c8
line v3 50,24 50,32 c8
line v4 58,24 58,32 c8
line v5 66,24 66,32 c8
rect floor_far 0,80,320,16 8
rect floor_mid 0,96,320,20 7
rect floor_near 0,116,320,20 8
line floor_line_1 0,80 320,80 c0
line floor_line_2 0,96 320,96 c0
line floor_line_3 0,116 320,116 c0
line diag_floor_1 60,80 20,136 c0
line diag_floor_2 120,80 90,136 c0
line diag_floor_3 200,80 230,136 c0
line diag_floor_4 260,80 300,136 c0
rect door_frame 126,24,68,56 0
rect puerta_dormitorio 130,28,60,52 7 e0
line door_seam_v 160,28 160,80 c8
line door_groove_h1 134,42 186,42 c8
line door_groove_h2 134,64 186,64 c8
rect door_lock_box 134,50,8,10 0
rect door_indicator 136,52,4,3 10
rect puerta_dormitorio_open 130,28,60,52 0
rect puerta_dormitorio_open_panel_l 130,28,12,52 7 e0
rect puerta_dormitorio_open_panel_r 178,28,12,52 7 e0
rect bunk_frame_l 10,44,6,70 0
rect bunk_frame_r 84,44,6,70 0
rect bunk_post_t 10,44,80,4 7
rect bunk_top_bed 16,52,68,6 8 e0
rect bunk_top_mattress 16,50,68,4 7
rect bunk_top_pillow 18,48,14,4 15 e7
rect bunk_top_blanket 34,49,50,4 10
rect bunk_mid_bar 10,72,80,3 7
rect bunk_bot_bed 16,84,68,8 8 e0
rect bunk_bot_mattress 16,80,68,6 7
rect bunk_bot_pillow 18,77,16,5 15 e7
rect bunk_bot_blanket 34,78,50,8 10
rect bunk_ladder_r1 80,56,4,4 7
rect bunk_ladder_r2 80,68,4,4 7
rect bunk_ladder_r3 80,80,4,4 7
rect bunk_ladder_r4 80,94,4,4 7
line bunk_ladder_pole 82,44 82,114 c0
rect desk 230,70,74,40 7 e0
rect desk_top 226,68,82,4 15 e0
rect desk_drawer1 270,74,30,12 8 e0
rect desk_drawer2 270,90,30,12 8 e0
rect desk_handle1 282,79,6,2 15
rect desk_handle2 282,95,6,2 15
rect monitor_base 240,64,16,4 0
rect monitor_body 236,46,24,18 8 e0
rect monitor_screen 238,48,20,14 2
rect chair_seat 242,92,20,4 0
rect chair_back 244,78,16,14 0
rect chair_leg 251,96,2,18 0
rect chair_base 244,114,16,2 0
rect wall_lamp 226,30,10,6 15 e0`,
    cycles: [],
    loops: [],
    overlays: [{ object: "intercomunicador", at: [250, 58] }, { object: "palanca_manual", at: [94, 98] }]
  },
  enfermeria_central: {
    version: 1,
    shot: "institution; lunar infirmary with medical gurney and flickering overhead strip; {armario medico}; moves: flickering light",
    draw: `rect bg 0,0,320,136 8
rect ceiling 0,0,320,32 0
rect wall_top 0,32,320,44 8
rect wall_mid 0,76,320,10 7
rect floor_far 0,86,320,16 8
rect floor_mid 0,102,320,18 7
rect floor_near 0,120,320,16 8
line floor_grid1 0,86 320,86 c0
line floor_grid2 0,102 320,102 c0
line floor_grid3 0,120 320,120 c0
line floor_diag1 40,86 10,136 c0
line floor_diag2 100,86 80,136 c0
line floor_diag3 160,86 150,136 c0
line floor_diag4 220,86 230,136 c0
line floor_diag5 280,86 300,136 c0
rect north_door_frame 132,36,56,50 0
rect north_door_back 136,40,48,46 0
rect north_door_light 144,48,32,38 8
poly north_corr_wall 144,48 136,40 136,86 144,86 0
line north_strip 158,42 162,42 c15
rect east_door_frame 276,42,44,44 0
rect east_door_back 280,46,40,40 0
poly east_door_recess 280,46 276,42 276,86 280,86 8
rect ceil_fixture1 60,12,80,8 0
rect ceil_fixture2 180,12,80,8 0
rect ceil_lamp1 64,14,72,4 15
rect ceil_lamp2 184,14,72,4 15
poly wall_panel1 20,40 40,40 40,70 20,70 7 e0
rect monitor_base 26,50,8,14 0
rect monitor_scr 24,44,12,8 2
rect monitor_glass 25,45,10,6 10
rect gurney_shadow 110,112,100,16 0
rect gurney_leg1 120,94,4,20 0
rect gurney_leg2 196,94,4,20 0
rect gurney_cross 120,108,80,3 0
rect gurney_wheel1 118,114,8,4 8 e0
rect gurney_wheel2 194,114,8,4 8 e0
rect gurney_top 112,88,96,8 7 e0
rect gurney_pad 114,84,92,5 15 e0
rect pillow 116,82,18,4 7 e0
rect drip_pole 104,54,2,48 7
rect drip_hook 102,52,6,2 0
rect drip_bottle 102,56,6,10 15 e0
line drip_tube 105,66 122,86 c0
rect armario_medico 56,42,36,44 7 e0
rect armario_medico_glass 60,46,28,18 8 e0
rect armario_medico_cross1 72,48,4,14 2
rect armario_medico_cross2 67,53,14,4 2
line armario_medico_split 74,42 74,86 c0
rect armario_medico_handle 72,66,4,2 0
rect armario_medico_open 56,42,36,44 0
rect armario_medico_open_inner 58,44,32,40 8
rect armario_medico_open_shelf 58,62,32,2 7
rect armario_medico_open_jar1 62,54,6,8 15 e0
rect armario_medico_open_jar2 72,56,4,6 2 e0
rect armario_medico_open_tray 64,72,20,4 7 e0
poly armario_medico_open_doorl 42,40 56,44 56,86 42,82 7 e0
poly armario_medico_open_doorr 106,40 92,44 92,86 106,82 7 e0`,
    cycles: [
      {
        name: "flicker_lights",
        areas: ["ceil_lamp1", "ceil_lamp2"],
        colors: [15, 7, 8, 0],
        style: "flicker",
        ms: [400, 1200]
      }
    ],
    loops: [],
    overlays: [{ object: "frasco_oxitocina", at: [66, 56] }]
  },
  sala_de_partos: {
    version: 1,
    shot: "institution; sterile lunar delivery room with emergency light, a delivery bed with {parturienta}, standing {matrona}, and a neonatal {incubadora termica}; moves: emergency light pulse",
    draw: `rect bg_wall 0,0,320,80 8
rect bg_stripe 0,38,320,6 0
rect bg_stripe_acc 0,44,320,2 2
rect floor_far 0,80,320,20 7
rect floor_mid 0,100,320,20 8
rect floor_near 0,120,320,16 0
line floor_grid_1 0,80 320,80 c0
line floor_grid_2 0,100 320,100 c7
line floor_grid_3 0,120 320,120 c8
line floor_vert_1 60,80 40,136 c0
line floor_vert_2 120,80 100,136 c0
line floor_vert_3 180,80 160,136 c0
line floor_vert_4 240,80 220,136 c0
line floor_vert_5 300,80 280,136 c0
rect exit_w_arch 10,25,36,55 0
rect exit_w_inner 14,29,28,51 8
line exit_w_light 14,29 14,80 c7
poly ceiling_lamp_base 140,0 180,0 174,10 146,10 0
rect ceiling_lamp 150,10,20,4 15
poly light_beam 120,14 200,14 250,136 70,136 mix:15,7@0.5
rect emer_light_box 290,12,16,10 0
rect emer_light 293,14,10,6 4
rect matrona_shadow 100,118,24,6 0
poly matrona_body 106,62 118,62 122,118 102,118 7
line matrona_seam 112,62 112,118 c0
ellipse matrona_head 112,52,6,8 8
rect matrona_cap 106,46,12,6 7
poly matrona_arm_l 106,64 100,80 104,82 109,68 7
poly matrona_arm_r 118,64 126,80 122,82 115,68 7
rect parturienta_bed_leg_1 140,95,4,25 0
rect parturienta_bed_leg_2 210,95,4,25 0
rect parturienta_bed_shadow 136,118,84,8 0
rect parturienta_bed_base 136,90,82,10 8
rect parturienta_bed_mat 134,84,84,6 7
poly parturienta 142,82 152,72 170,72 186,84 140,84 15
ellipse parturienta_head 144,70,6,6 8
poly parturienta_sheet 158,74 212,74 216,84 154,84 7
rect monitor_pole 224,50,3,45 0
rect monitor_body 216,36,18,16 0
rect monitor_screen 218,38,14,12 8
line monitor_ecg 219,44 222,44 224,40 226,48 228,44 231,44 c10
rect incubadora_termica_shadow 246,112,40,8 0
rect incubadora_termica_cart 248,88,36,24 8
rect incubadora_termica_wheel_1 250,110,6,6 0
rect incubadora_termica_wheel_2 274,110,6,6 0
rect incubadora_termica_base 246,82,40,6 7
rect incubadora_termica_hood 248,60,36,22 mix:11,7@0.5
rect incubadora_termica_top 252,58,28,2 7
line incubadora_termica_grid 250,94 282,94 c0
rect incubadora_termica_panel 252,98,10,8 0
dots incubadora_termica_leds 254,100 258,100 c10
rect table_tray 76,86,26,4 7
rect table_leg 88,90,3,30 0
rect table_foot 80,120,18,3 0`,
    cycles: [{ name: "pulse", areas: ["emer_light"], colors: [4, 12], style: "blink", ms: 600 }],
    loops: [],
    overlays: [{ object: "frasco_oxitocina", at: [80, 72] }]
  },
  pasillo_norte: {
    version: 1,
    shot: "institution; a lunar base basalt corridor with aluminum panels and loose cables, opening north to the central hub and west to the mess hall; {corridor}, {cables}, {panels}; moves: warning lamp",
    draw: `rect bg 0,0,320,136 0
poly rock_wall_l 0,0 80,0 70,136 0,136 8
poly rock_wall_r 240,0 320,0 320,136 250,136 8
poly arch_top 0,0 320,0 260,30 60,30 0
poly floor 70,85 250,85 270,136 50,136 8
rect floor_band1 60,115,200,21 7
rect floor_band2 66,98,188,17 8
rect north_exit 120,40,80,45 0
rect north_exit_frame 116,36,88,50 7 e0
rect north_exit_inner 124,42,72,43 0
rect north_hall_light 135,46,50,30 8
poly north_floor 124,70 196,70 205,85 115,85 7
rect panel_w_frame 40,35,30,65 0
poly panel_w_ajar 42,37 68,42 68,95 42,98 8
rect panel_w_dark 44,40,22,54 0
rect alum_panel_l1 76,32,30,55 7 e0
rect alum_panel_l2 78,35,26,20 15
rect alum_panel_l3 78,60,26,24 8
rect alum_panel_r1 214,32,30,55 7 e0
rect alum_panel_r2 216,35,26,20 15
rect alum_panel_r3 216,60,26,24 8
poly rock_tex_l1 20,20 45,15 35,40 10,35 0
poly rock_tex_l2 15,60 50,55 40,85 10,80 0
poly rock_tex_r1 270,25 305,20 295,50 265,45 0
poly rock_tex_r2 268,70 310,65 300,95 260,90 0
rect poster_l1 82,40,18,12 10 e0
rect poster_l2 82,65,16,14 7 e0
rect poster_r1 220,40,18,14 10 e0
rect poster_r2 222,64,16,12 7 e0
line poster_stripes_l 84,44 96,44 c0
line poster_stripes_r 222,45 234,45 c0
rect ceiling_beam 90,24,140,8 7 e0
rect ceiling_pipe 60,16,200,5 8
rect lamp_housing 150,22,20,6 0
rect lamp_light 152,24,16,3 15
rect lamp_warn 157,28,6,4 10
line cables_l1 30,120 70,126 110,128 140,132 c0
line cables_l2 32,122 72,128 112,130 142,134 c8
line cables_r1 290,122 240,126 190,127 160,133 c0
line cables_r2 288,124 238,128 188,129 158,135 c8
line cables_cross 110,128 135,110 170,112 190,127 c0
line cables_cross2 112,130 137,112 172,114 188,129 c8
line floor_seam1 70,85 50,136 c0
line floor_seam2 250,85 270,136 c0
line floor_line1 66,98 254,98 c0
line floor_line2 60,115 260,115 c0`,
    cycles: [{ name: "warning_blink", areas: ["lamp_warn"], colors: [10, 0], style: "blink", ms: 500 }],
    loops: [],
    overlays: []
  },
  comedor_comunitario: {
    version: 1,
    shot: "institution; retro-futuristic communal moonbase cafeteria with steel communal tables, stacked metal trays, and harsh neon ceiling lights; {mesas}, {bandejas}; moves: light flicker",
    draw: `rect bg 0,0,320,136 8
rect ceiling 0,0,320,28 0
rect wall_top 0,28,320,12 8
line wall_seam_1 0,40 320,40 c0
rect wall_mid 0,40,320,24 7
line wall_seam_2 0,64 320,64 c8
rect wall_low 0,64,320,12 8
line wall_base 0,76 320,76 c0
rect floor_far 0,76,320,14 8
rect floor_mid 0,90,320,18 7
rect floor_near 0,108,320,28 8
line floor_tile_1 0,90 320,90 c0
line floor_tile_2 0,108 320,108 c0
line floor_persp_1 40,76 0,136 c0
line floor_persp_2 100,76 60,136 c0
line floor_persp_3 160,76 160,136 c0
line floor_persp_4 220,76 260,136 c0
line floor_persp_5 280,76 320,136 c0
poly exit_w 12,42 36,42 36,76 12,76 0
rect exit_w_frame 10,40,28,36 8 e0
poly exit_w_dark 14,44 34,44 34,76 14,76 0
poly exit_e 284,42 308,42 308,76 284,76 0
rect exit_e_frame 282,40,28,36 8 e0
poly exit_e_dark 286,44 306,44 306,76 286,76 0
rect tube_base_1 80,8,60,6 8 e0
rect tube_base_2 180,8,60,6 8 e0
rect tube_light_1 82,10,56,3 15
rect tube_light_2 182,10,56,3 15
rect tube_glow_1 78,14,64,2 7
rect tube_glow_2 178,14,64,2 7
rect vent_1 146,32,28,6 0
line vent_slat_1 148,34 172,34 c8
line vent_slat_2 148,36 172,36 c8
rect poster_board 110,44,22,16 8 e0
rect poster_paper 112,46,18,12 15
rect poster_photo 114,48,14,8 0
rect banner_board 188,44,24,14 8 e0
rect banner_paper 190,46,20,10 15
line banner_line_1 192,48 208,48 c0
line banner_line_2 192,51 206,51 c0
line banner_line_3 192,53 204,53 c0
poly table_far_top 70,72 250,72 240,78 80,78 15 e0
poly table_far_face 80,78 240,78 240,82 80,82 7 e0
rect leg_far_1 88,82,4,14 0
rect leg_far_2 158,82,4,14 0
rect leg_far_3 228,82,4,14 0
poly bench_far_top 74,80 246,80 242,83 78,83 7 e0
rect bench_far_leg1 84,83,3,10 0
rect bench_far_leg2 233,83,3,10 0
rect counter_back 50,60,30,16 8 e0
rect urn_body 54,54,10,14 15 e0
rect urn_lid 53,52,12,2 7 e0
rect urn_spigot 64,62,3,2 0
rect tray_stack_1 68,58,10,2 15 e0
rect tray_stack_2 68,61,10,2 7 e0
rect tray_stack_3 68,64,10,2 15 e0
rect tray_stack_4 68,67,10,2 7 e0
rect tray_stack_5 68,70,10,2 15 e0
poly table_mid_top 40,88 280,88 266,102 54,102 15 e0
poly table_mid_front 54,102 266,102 266,107 54,107 7 e0
rect table_mid_leg_1 66,107,8,24 8 e0
rect table_mid_leg_2 156,107,8,24 8 e0
rect table_mid_leg_3 246,107,8,24 8 e0
poly bench_mid_top 48,106 272,106 264,113 56,113 7 e0
poly bench_mid_front 56,113 264,113 264,117 56,117 8 e0
rect bench_mid_leg_1 62,117,6,18 0
rect bench_mid_leg_2 252,117,6,18 0
rect ashtray_1 100,94,8,4 8 e0
rect ashtray_inner_1 102,95,4,2 0
dots ash_dot_1 103,95 105,95 c7
rect mug_1 112,91,4,6 15 e0
rect mug_handle_1 116,92,2,3 7
rect tray_pile_mid_1 180,92,20,4 7 e0
rect tray_pile_mid_2 181,90,18,2 15 e0
rect tray_pile_mid_3 180,88,20,2 7 e0
rect tray_pile_mid_4 182,86,16,2 15 e0
rect mug_2 210,93,4,5 7 e0
rect ashtray_2 222,96,7,3 8 e0
dots ash_dot_2 224,97 c15
poly table_near_top 10,122 310,122 290,136 30,136 15 e0
poly table_near_front 30,134 290,134 290,136 30,136 7 e0`,
    cycles: [
      {
        name: "light_flicker",
        areas: ["tube_light_1", "tube_glow_1"],
        colors: [15, 7, 8],
        style: "flicker",
        ms: [400, 1500]
      }
    ],
    loops: [],
    overlays: [{ object: "panfleto_reivindicativo", at: [140, 92] }]
  },
  oficina_sindical: {
    version: 1,
    shot: "institution; retro lunar base union office with desks, documents, rolled banners, and a glowing lunar mine map on the wall; {lider sindicato}, {mapa}, {mesas}, {pancartas}; moves: indicator lights on the terminal",
    draw: `rect bg 0,0,320,136 0
rect wall_back 0,0,320,80 8
rect wall_strip 0,38,320,4 0
rect wall_lower 0,42,320,38 7
rect floor_band1 0,80,320,18 8
rect floor_band2 0,98,320,20 0
rect floor_band3 0,118,320,18 8
line floor_seam1 0,80 320,80 c0
line floor_seam2 0,98 320,98 c0
line floor_seam3 0,118 320,118 c0
line floor_tile1 60,80 40,136 c0
line floor_tile2 120,80 100,136 c0
line floor_tile3 180,80 170,136 c0
line floor_tile4 240,80 235,136 c0
rect ceiling_beam1 20,0,12,80 0
rect ceiling_beam2 150,0,12,80 0
rect ceiling_beam3 280,0,12,80 0
rect lamp_ceil1 60,0,40,6 15
rect lamp_ceil2 190,0,40,6 15
rect lamp_glow1 50,6,60,4 mix:15,8@0.5
rect lamp_glow2 180,6,60,4 mix:15,8@0.5
rect door_east_frame 270,22,42,66 0
rect door_east_hole 274,26,34,58 8
poly door_east_shade 274,26 308,26 308,84 274,84 0
rect door_light_east 280,30,22,50 7
rect mapa_frame 100,12,110,48 0
rect mapa_bg 104,16,102,40 2
rect mapa_grid1 104,26,102,1 10
rect mapa_grid2 104,36,102,1 10
rect mapa_grid3 104,46,102,1 10
rect mapa_gridv1 124,16,1,40 10
rect mapa_gridv2 144,16,1,40 10
rect mapa_gridv3 164,16,1,40 10
rect mapa_gridv4 184,16,1,40 10
rect mapa_gridv5 204,16,1,40 10
poly mapa_crater1 114,24 122,20 134,22 138,30 130,36 118,34 112,28 10
poly mapa_crater1_inner 118,24 128,24 132,30 124,32 2
poly mapa_shaft1 140,32 170,26 182,34 176,46 148,44 10
rect mapa_shaft_core 154,32,16,10 0
rect mapa_node1 128,28,3,3 15
rect mapa_node2 160,35,3,3 15
rect mapa_node3 178,40,3,3 15
rect mapa_node4 145,28,3,3 15
rect pin_board 30,18,48,32 0
rect pin_board_in 32,20,44,28 8
rect paper1 36,24,10,12 15
rect paper2 50,22,12,16 7
rect paper3 64,28,8,10 15
rect paper4 42,38,14,8 15
rect term_stand 232,54,24,30 0
rect term_body 230,38,28,18 7 e0
rect term_screen 234,41,20,12 2
rect term_cursor 238,45,3,2 10
rect term_led1 234,58,2,2 15
rect term_led2 238,58,2,2 10
rect term_led3 242,58,2,2 15
rect shelf_unit 2,30,22,54 0
rect shelf_row1 4,32,18,14 8
rect shelf_row2 4,48,18,14 8
rect shelf_row3 4,64,18,18 8
rect binders1 6,36,14,10 7
rect binders2 6,52,12,10 15
rect box_shelf 6,68,14,12 0
rect pancartas_corner 22,70,14,24 0
poly pancartas_roll1 24,68 28,68 32,92 28,92 15 e0
poly pancartas_roll2 28,66 32,66 36,90 32,90 7 e0
poly pancartas_roll3 18,74 22,74 26,94 22,94 15 e0
rect chair_spokes 80,72,24,20 0
rect chair_seat 78,68,28,6 8 e0
rect chair_back 82,50,20,18 8 e0
rect mesas_leg_l 70,76,6,30 0
rect mesas_leg_r 204,76,6,30 0
rect mesas_leg_m1 114,76,6,30 0
rect mesas_leg_m2 160,76,6,30 0
rect mesas_base 64,68,152,10 0
rect mesas_top 60,64,160,6 7 e0
rect mesas_shadow 60,70,160,4 8
rect stack1 88,54,18,10 15 e0
rect stack2 110,50,16,14 7 e0
rect stack3 130,56,22,8 15 e0
rect stack4 156,52,14,12 15 e0
rect stack5 174,58,20,6 7 e0
rect actas_ajar 134,60,14,4 15
line actas_crease 141,60 141,64 c8
rect cup 198,58,6,6 15 e0
rect mic_stand 122,54,2,10 0
ellipse mic_head 123,52,3,3 0
rect mic_grille 122,51,2,2 7
rect lider_sindicato_shadow 138,110,32,8 0
poly lider_sindicato_body 144,52 162,52 166,88 140,88 0
rect lider_sindicato_torso 146,54,14,24 8
rect lider_sindicato_jacket_l 144,54,4,24 0
rect lider_sindicato_jacket_r 158,54,4,24 0
rect lider_sindicato_collar 148,54,8,8 15
ellipse lider_sindicato_head 153,44,6,7 7 e0
poly lider_sindicato_arm_l 142,56 136,74 142,76 146,62 0
poly lider_sindicato_arm_r 162,56 172,70 166,72 160,62 0
rect lider_sindicato_hand_l 136,74,6,5 7
rect lider_sindicato_hand_r 168,70,6,5 7
rect lider_sindicato_leg_l 144,88,8,24 0
rect lider_sindicato_leg_r 154,88,8,24 0
rect lider_sindicato_boot_l 142,108,10,4 0
rect lider_sindicato_boot_r 154,108,10,4 0
rect wastebin 218,84,14,18 8 e0
rect waste_paper1 220,80,6,6 15
rect waste_paper2 224,82,5,5 7`,
    cycles: [
      {
        name: "terminal_blink",
        areas: ["term_cursor", "term_led1"],
        colors: [10, 15],
        style: "blink",
        ms: 450
      },
      {
        name: "map_nodes",
        areas: ["mapa_node1", "mapa_node2", "mapa_node3", "mapa_node4"],
        colors: [15, 10, 2],
        style: "pingpong",
        scatter: true,
        ms: 400
      }
    ],
    loops: [],
    overlays: [{ object: "registro_turnos", at: [176, 52] }]
  },
  distribuidor_cupula: {
    version: 1,
    shot: "moonlight; the central dome plaza looking north toward the reactor archway, with starry black space and Earth visible through the vast geodesic glass above; {cupula}, {tierra}, {reactor}; moves: blinking beacon light",
    draw: `rect space_bg 0,0,320,80 0
dots stars_bg 18,12 35,45 52,22 88,14 115,38 142,10 185,25 210,12 248,32 275,18 298,44 310,15 70,55 130,50 230,48 c15
dots stars_dim 24,28 62,18 95,33 160,18 202,38 260,15 285,52 40,8 175,42 c9
ellipse earth_glow 160,28,17,17 1
ellipse earth_body 160,28,15,15 9
ellipse earth_shade 166,28,12,14 1
poly earth_cloud1 152,24 156,22 162,25 158,28 151,26 15
poly earth_cloud2 154,32 160,30 164,34 158,35 15
line dome_rib_l1 0,65 160,0 c8
line dome_rib_l2 45,75 160,0 c8
line dome_rib_l3 95,80 160,0 c8
line dome_rib_c 160,80 160,0 c8
line dome_rib_r3 225,80 160,0 c8
line dome_rib_r2 275,75 160,0 c8
line dome_rib_r1 320,65 160,0 c8
line dome_ring_1 15,48 80,30 160,20 240,30 305,48 c8
line dome_ring_2 5,68 65,58 160,48 255,58 315,68 c8
rect wall_back 0,70,320,25 8
rect base_rim 0,70,320,4 0
rect base_rim_lip 0,74,320,2 7
rect reactor_frame 126,62,68,33 0
rect reactor_door 130,66,60,29 1
rect reactor_inner 136,72,48,23 0
rect reactor_core_light 152,78,16,17 9
rect reactor_pillar_l 124,62,6,33 7
rect reactor_pillar_r 190,62,6,33 7
rect reactor_lintel 124,60,72,4 15
rect west_arch_frame 10,68,36,27 0
rect west_arch_ajar 14,72,28,23 1
rect west_arch_pillar 44,68,4,27 7
rect east_arch_frame 274,68,36,27 0
rect east_arch_ajar 278,72,28,23 1
rect east_arch_pillar 272,68,4,27 7
rect tower_shaft 148,42,24,18 7
rect tower_shaft_shade 148,42,6,18 8
rect tower_cab 140,34,40,8 15
rect tower_windows 142,36,36,4 9
rect beacon 158,30,4,4 15
rect floor_band1 0,95,320,10 8
rect floor_band2 0,105,320,14 1
rect floor_band3 0,119,320,17 0
line floor_tile_h1 0,105 320,105 c0
line floor_tile_h2 0,119 320,119 c8
line floor_tile_v1 30,95 0,135 c0
line floor_tile_v2 80,95 50,135 c0
line floor_tile_v3 130,95 110,135 c0
line floor_tile_v4 190,95 210,135 c0
line floor_tile_v5 240,95 270,135 c0
line floor_tile_v6 290,95 320,135 c0
rect console_l 70,92,28,14 7 e0
rect console_l_top 70,89,28,3 15
rect console_l_screen 74,93,10,6 9
rect console_l_keys 86,94,8,4 8
rect console_r 222,92,28,14 7 e0
rect console_r_top 222,89,28,3 15
rect console_r_screen 236,93,10,6 9
rect console_r_keys 226,94,8,4 8
rect ladder_u 156,60,8,15 0
line ladder_rungs 156,63 164,63 c7
line ladder_rung2 156,67 164,67 c7
line ladder_rung3 156,71 164,71 c7`,
    cycles: [{ name: "tower_beacon", areas: ["beacon"], colors: [15, 0], style: "blink", ms: 500 }],
    loops: [],
    overlays: []
  },
  taller_mantenimiento: {
    version: 1,
    shot: "institution; a lunar base maintenance workshop with tool benches, spare parts and grease stains; {caja herramientas}; moves: warning light blinking",
    draw: `rect wall_back 0,0,320,68 8
rect wall_panel_1 10,8,60,52 7 e0
rect wall_panel_2 80,8,70,52 7 e0
rect wall_panel_3 160,8,70,52 7 e0
rect wall_panel_4 240,8,70,52 7 e0
line ceiling_edge 0,0 320,0 c0
rect ceiling_beam 0,1,320,4 0
rect light_strip_1 90,4,50,2 15
rect light_strip_2 170,4,50,2 15
rect light_strip_3 250,4,50,2 15
poly exit_west_frame 0,14 44,14 44,88 0,88 0
rect exit_west_dark 0,18,40,70 0
rect floor_far 0,68,320,16 8
rect floor_mid 0,84,320,24 7
rect floor_near 0,108,320,28 8
line floor_line_1 0,68 320,68 c0
line floor_line_2 0,84 320,84 c0
line floor_line_3 0,108 320,108 c0
ellipse grease_1 70,118,24,6 0
ellipse grease_2 180,100,16,4 0
ellipse grease_3 260,122,30,7 0
ellipse grease_4 110,88,12,3 0
rect pegboard 86,16,58,32 8 e0
line peg_row_1 90,22 140,22 c0
line peg_row_2 90,28 140,28 c0
line peg_row_3 90,34 140,34 c0
line peg_row_4 90,40 140,40 c0
rect wrench_1 92,20,4,14 7 e0
rect wrench_2 100,22,3,12 7 e0
rect saw 112,24,16,6 7 e0
rect pipes_stack 248,34,50,24 7 e0
line pipe_div_1 248,42 298,42 c0
line pipe_div_2 248,50 298,50 c0
rect bench_top 80,56,140,8 7 e0
rect bench_face 80,64,140,24 8 e0
rect bench_leg_l 84,64,6,24 0
rect bench_leg_r 210,64,6,24 0
rect bench_shelf 90,80,120,4 0
rect rover_tire 236,70,18,36 0
ellipse tire_rim 245,88,5,10 8
rect spare_tank 264,62,20,38 7 e0
rect tank_band_1 264,70,20,2 0
rect tank_band_2 264,86,20,2 0
rect status_light 154,20,6,6 4 e0
rect warning_lamp 48,22,6,6 14
poly caja_herramientas 160,46 192,46 192,56 160,56 4 e0
rect caja_herramientas_handle 172,43,8,3 0
poly caja_herramientas_open 160,48 192,48 192,56 160,56 4 e0
poly caja_herramientas_open_lid 160,48 192,48 190,38 158,38 12 e0
rect caja_herramientas_open_in 162,49,28,6 0`,
    cycles: [{ name: "warning_blink", areas: ["warning_lamp"], colors: [14, 0], style: "blink", ms: 500 }],
    loops: [],
    overlays: [{ object: "fusible_alta_tension", at: [104, 44] }, { object: "cable_cobre", at: [132, 44] }]
  },
  sala_del_reactor: {
    version: 1,
    shot: "institution; massive stationary turbine and reactor chamber with overhead pipes, {panel reactor} console to the left, {generador auxiliar} beside the turbine; moves: blinking warning light",
    draw: `rect bg 0,0,320,136 8
rect wall_top 0,0,320,38 0
rect wall_mid 0,38,320,32 8
line rib_v1 40,0 40,70 c0
line rib_v2 110,0 110,70 c0
line rib_v3 210,0 210,70 c0
line rib_v4 280,0 280,70 c0
rect pipe_top1 0,10,320,8 7
rect pipe_top1_shadow 0,18,320,2 0
rect pipe_top2 0,24,320,5 8 e0
line pipe_joint1 65,10 65,18 c0
line pipe_joint2 175,10 175,18 c0
line pipe_joint3 250,10 250,18 c0
poly floor 0,70 320,70 320,136 0,136 7
rect floor_band1 0,70,320,12 8
rect floor_band2 0,82,320,16 7
rect floor_band3 0,98,320,38 7
line fl_line1 0,82 320,82 c0
line fl_line2 0,98 320,98 c0
line fl_tile1 70,70 50,136 c8
line fl_tile2 140,70 120,136 c8
line fl_tile3 200,70 210,136 c8
line fl_tile4 260,70 280,136 c8
rect turbine_shadow 120,84,85,16 0
rect turbine_base 125,72,75,20 0
rect turbine_body 130,40,65,36 8 e0
rect turbine_cyl1 135,32,55,10 7 e0
rect turbine_band1 138,42,49,8 0
rect turbine_band2 138,56,49,8 0
line turbine_groove1 145,40 145,76 c0
line turbine_groove2 162,40 162,76 c0
line turbine_groove3 180,40 180,76 c0
rect turbine_core 152,48,22,18 2 e0
rect turbine_core_glow 156,52,14,10 10
rect generador_auxiliar 210,54,50,38 0
rect generador_auxiliar_body 212,56,46,34 7 e0
rect generador_auxiliar_grill 216,62,18,22 8 e0
line generador_auxiliar_l1 218,66 231,66 c0
line generador_auxiliar_l2 218,70 231,70 c0
line generador_auxiliar_l3 218,74 231,74 c0
line generador_auxiliar_l4 218,78 231,78 c0
rect generador_auxiliar_box 238,62,16,14 0
dots generador_auxiliar_leds 241,66 245,66 249,66 c10
rect panel_reactor 52,50,44,46 0
rect panel_reactor_body 54,52,40,42 7 e0
rect panel_reactor_screen 58,56,32,18 0
rect panel_reactor_disp 60,58,28,14 2
line panel_reactor_grid 60,65 88,65 c10
line panel_reactor_beam 74,58 74,72 c10
rect panel_reactor_bank 58,78,32,12 8 e0
dots panel_reactor_btn1 62,82 66,82 70,82 74,82 78,82 82,82 c15
dots panel_reactor_btn2 62,86 66,86 70,86 74,86 78,86 82,86 c15
rect warn_light_housing 100,34,8,8 0
rect warn_light 102,36,4,4 15
rect pipe_drop1 80,18,8,36 7 e0
rect pipe_drop2 230,18,8,36 7 e0
line warning_stripe1 0,132 320,132 c0
line warning_stripe2 0,134 320,134 c8`,
    cycles: [{ name: "warning_blink", areas: ["warn_light"], colors: [15, 8], style: "blink", ms: 450 }],
    loops: [],
    overlays: [{ object: "llave_maestra_sindical", at: [108, 102] }]
  },
  esclusa_exterior: {
    version: 1,
    shot: "institution; airlock chamber with suit racks and massive circular hatch to lunar surface; {escotilla}, {trajes}, {soporte}; moves: warning light blinking",
    draw: `rect bg 0,0,320,136 8
rect wall_top 0,0,320,24 0
rect wall_mid 0,24,320,56 8
line wall_seam_1 0,24 320,24 c0
line wall_seam_2 0,80 320,80 c0
line wall_rib_1 40,24 40,80 c7
line wall_rib_2 80,24 80,80 c7
line wall_rib_3 240,24 240,80 c7
line wall_rib_4 280,24 280,80 c7
rect ceiling_beam 0,12,320,6 7
rect floor_base 0,80,320,56 0
poly floor_persp 0,80 320,80 320,136 0,136 8
poly floor_band_1 0,80 320,80 320,94 0,94 7
poly floor_band_2 0,94 320,94 320,112 0,112 8
poly floor_band_3 0,112 320,112 320,136 0,136 0
line grate_1 40,80 20,136 c0
line grate_2 90,80 70,136 c0
line grate_3 140,80 125,136 c0
line grate_4 180,80 195,136 c0
line grate_5 230,80 250,136 c0
line grate_6 280,80 300,136 c0
rect hatch_frame_outer 110,20,100,74 0
ellipse hatch_rim_1 160,57,44,34 7 e0
ellipse hatch_rim_2 160,57,38,29 8 e0
ellipse hatch_door 160,57,34,26 7 e0
ellipse hatch_inner 160,57,28,21 8 e0
rect hatch_brace_h 132,54,56,6 7 e0
rect hatch_brace_v 157,36,6,42 7 e0
ellipse hatch_wheel 160,57,10,10 0 e7
ellipse hatch_hub 160,57,4,4 15
rect hatch_bolt_top 155,24,10,6 15 e0
rect hatch_bolt_bot 155,84,10,6 15 e0
rect hatch_hinge_l1 122,42,6,8 0
rect hatch_hinge_l2 122,64,6,8 0
rect hatch_lock_r1 192,42,6,8 0
rect hatch_lock_r2 192,64,6,8 0
rect warn_box 152,10,16,8 0
rect warn_light 155,12,10,4 4
rect rack_l 44,32,32,52 0
rect rack_l_back 46,34,28,48 8
line rack_l_bar 46,42 74,42 c7
rect suit_l_head 54,44,12,10 15 e0
rect suit_l_vis 57,46,6,5 11 e0
rect suit_l_torso 50,54,20,20 7 e0
rect suit_l_chest 54,58,12,10 8 e0
rect suit_l_leg1 52,74,6,12 7 e0
rect suit_l_leg2 62,74,6,12 7 e0
rect rack_r 244,32,32,52 0
rect rack_r_back 246,34,28,48 8
line rack_r_bar 246,42 274,42 c7
rect suit_r_head 254,44,12,10 15 e0
rect suit_r_vis 257,46,6,5 11 e0
rect suit_r_torso 250,54,20,20 7 e0
rect suit_r_chest 254,58,12,10 8 e0
rect suit_r_leg1 252,74,6,12 7 e0
rect suit_r_leg2 262,74,6,12 7 e0
rect exit_e 304,30,16,74 0
poly exit_e_frame 304,30 320,20 320,114 304,104 7 e0
rect exit_e_dark 312,28,8,80 0
rect pipe_top 0,6,320,4 7
rect pipe_joint1 70,5,6,6 0
rect pipe_joint2 160,5,6,6 0
rect pipe_joint3 250,5,6,6 0
rect status_panel 92,44,12,18 0
rect status_screen 94,46,8,8 2
dots status_leds 94,57 97,57 100,57 c10`,
    cycles: [{ name: "warning_blink", areas: ["warn_light"], colors: [4, 12], style: "blink", ms: 400 }],
    loops: [],
    overlays: []
  },
  torre_control: {
    version: 1,
    shot: "institution; glazed lunar control tower cabin with radio consoles overlooking external craters; {antena transmisor}, consoles, lunar dome windows, microphone; moves: blinking radio signal lights",
    draw: `rect sky 0,0,320,68 0
dots stars_bg 18,12 45,8 82,19 110,6 142,22 195,14 240,9 285,18 305,25 c15
dots stars_faint 28,30 65,24 125,15 160,28 220,20 268,12 c7
poly moon_horizon 0,48 40,46 95,50 150,45 210,49 270,44 320,48 320,68 0,68 8
poly crater_rim_l 30,48 55,44 80,48 65,54 40,53 7
ellipse crater_shadow_l 55,49,18,3 0
poly crater_rim_r 220,47 250,43 280,48 260,53 235,52 7
ellipse crater_shadow_r 250,48,20,3 0
poly earth_globe 270,12 284,12 292,20 284,28 270,28 262,20 1
poly earth_cloud 266,16 276,14 286,18 280,24 268,22 15
poly earth_glow 264,14 274,13 282,15 9
rect window_frame_top 0,0,320,8 8 e0
line window_strut_1 60,0 50,68 c0
line window_strut_2 120,0 110,68 c0
line window_strut_3 200,0 210,68 c0
line window_strut_4 260,0 270,68 c0
rect window_sill 0,66,320,6 8 e0
line window_sill_hi 0,66 320,66 c7
rect floor_far 0,72,320,16 8
rect floor_mid 0,88,320,24 0
rect floor_near 0,112,320,24 8
line floor_line_1 0,88 320,88 c0
line floor_line_2 0,112 320,112 c0
line floor_tile_a 40,72 20,136 c0
line floor_tile_b 110,72 90,136 c0
line floor_tile_c 180,72 180,136 c0
line floor_tile_d 250,72 270,136 c0
rect hatch_rim 130,118,60,18 0
rect hatch_inner 134,121,52,15 8 e0
poly hatch_stairs 142,124 178,124 174,136 146,136 0
line hatch_step_1 144,127 176,127 c7
line hatch_step_2 145,131 175,131 c7
line hatch_step_3 146,135 174,135 c7
poly console_left 0,74 70,74 85,116 0,116 8 e0
poly console_left_top 0,74 70,74 65,82 0,82 7 e0
rect screen_l1 10,84,22,14 0
rect screen_l1_inner 12,86,18,10 2
line radar_sweep 21,86 21,96 c10
rect screen_l2 40,84,18,14 0
rect screen_l2_inner 42,86,14,10 1
dots chart_dots 44,92 48,89 52,93 c15
rect panel_l_bot 10,102,52,10 0
dots leds_l 14,106 20,106 26,106 34,106 40,106 46,106 c14
poly console_right 250,74 320,74 320,116 235,116 8 e0
poly console_right_top 250,74 320,74 320,82 255,82 7 e0
rect screen_r1 260,84,22,14 0
rect screen_r1_inner 262,86,18,10 0
line osc_1 264,91 268,88 272,94 276,91 c10
rect panel_r_bot 260,102,48,10 0
dots leds_r 265,106 271,106 277,106 285,106 291,106 297,106 c4
poly main_desk 72,78 248,78 260,112 60,112 7 e0
poly main_desk_face 60,112 260,112 255,124 65,124 8 e0
rect main_meter_panel 82,82,156,12 8 e0
rect meter_1 86,84,16,8 15 e0
line meter_needle_1 94,90 91,85 c4
rect meter_2 108,84,16,8 15 e0
line meter_needle_2 116,90 120,85 c4
rect meter_3 130,84,16,8 15 e0
line meter_needle_3 138,90 138,85 c4
rect tx_box 154,82,36,12 0 e8
rect tx_lamp_red 158,85,6,6 4
rect tx_lamp_green 168,85,6,6 10
rect tx_lamp_yellow 178,85,6,6 14
rect status_panel 198,82,34,12 0 e8
dots status_leds 202,86 208,86 214,86 220,86 226,86 c15
dots status_leds_2 202,90 208,90 214,90 220,90 226,90 c7
rect center_mic_base 155,98,10,6 0
poly center_mic_neck 159,98 161,98 162,88 158,88 8
poly center_mic_head 156,88 164,88 163,82 157,82 7 e0
line center_mic_grill 158,84 162,84 c0
line center_mic_grill2 158,86 162,86 c0
poly antena_transmisor 114,30 118,30 120,66 112,66 8 e0
line antena_transmisor_dish1 104,36 116,42 c7
line antena_transmisor_dish2 128,36 116,42 c7
line antena_transmisor_rod 116,22 116,42 c15
ellipse antena_transmisor_tip 116,21,2,2 14
line antena_transmisor_strut1 112,50 102,66 c0
line antena_transmisor_strut2 120,50 130,66 c0
rect tx_active_beacon 115,18,3,3 12
rect ceiling_beam_l 0,0,40,14 8 e0
rect ceiling_beam_r 280,0,40,14 8 e0
line ceiling_light 70,4 250,4 c15`,
    cycles: [
      {
        name: "tx_beacon_flash",
        areas: ["tx_active_beacon", "tx_lamp_red"],
        colors: [4, 12],
        style: "blink",
        ms: 400
      },
      {
        name: "console_leds_glow",
        areas: ["leds_l", "leds_r", "tx_lamp_yellow"],
        colors: [14, 7],
        style: "pingpong",
        scatter: true,
        ms: 500
      }
    ],
    loops: [],
    overlays: []
  }
};

export const endings = {
  atender_parto_electrico: {
    version: 1,
    shot: "institution; emergency-lit lunar delivery room with glowing incubator and newborn; moves: incubator warmth and monitor blink",
    draw: `rect back_wall 0,0,320,80 8
rect wall_mid 0,35,320,45 0
rect wall_panel 20,10,280,30 8 e0
line panel_grid1 60,10 60,40 c0
line panel_grid2 120,10 120,40 c0
line panel_grid3 180,10 180,40 c0
line panel_grid4 240,10 240,40 c0
rect window_frame 10,12,36,24 0
rect window_view 12,14,32,20 0
dots moon_stars 16,16 25,20 38,15 19,28 32,26 c15
rect floor_band1 0,80,320,15 8
rect floor_band2 0,95,320,20 7
rect floor_band3 0,115,320,21 8
line floor_t1 0,95 320,95 c0
line floor_t2 0,115 320,115 c0
line floor_d1 40,80 20,135 c0
line floor_d2 100,80 80,135 c0
line floor_d3 160,80 140,135 c0
line floor_d4 220,80 200,135 c0
line floor_d5 280,80 260,135 c0
rect red_lamp_l 75,5,10,6 4 e0
rect red_lamp_r 235,5,10,6 4 e0
rect mon_cart 45,65,25,35 8 e0
rect mon_head 47,48,21,17 0 e8
rect mon_screen 49,50,17,13 2
line ecg_line 49,57 53,57 55,52 57,60 59,55 61,57 65,57 c10
rect mon_led 62,51,2,2 10
rect iv_stand 80,40,2,55 7
line iv_legs 75,95 85,95 c0
rect iv_bottle 78,42,6,12 15 e0
rect marta_bed 85,75,75,25 7 e0
rect marta_pillow 88,71,16,8 15
poly marta_head 92,67 98,67 100,73 92,73 6
rect marta_body 100,73,55,14 8
poly marta_blanket 100,75 158,75 158,88 95,88 15 e0
rect matron_leg 215,85,10,35 8 e0
poly matron_skirt 210,62 230,62 235,88 208,88 7 e0
rect matron_body 214,46,14,18 7 e0
ellipse matron_head 221,38,5,6 6
rect matron_cap 216,33,10,4 15 e0
rect matron_arm1 206,48,8,16 7
rect matron_arm2 226,48,8,16 7
poly matron_hands 208,62 216,66 214,68 206,64 6
rect inc_base 165,70,38,30 8 e0
rect inc_post_l 168,90,4,20 0
rect inc_post_r 196,90,4,20 0
rect inc_glow 167,52,34,18 10
rect inc_hood 166,50,36,20 mix:10,15@0.5 e7
line inc_arch 166,50 202,50 c15
poly baby_head 176,60 180,60 181,64 176,64 6
rect baby_wrap 179,61,14,7 15 e0
rect inc_dial 170,74,8,4 0
rect inc_light 190,74,4,4 10
poly beam_glow 150,50 218,50 230,85 140,85 mix:10,7@0.5
line wall_pipe 0,8 320,8 c7
line wall_pipe_joint1 100,6 100,10 c0
line wall_pipe_joint2 200,6 200,10 c0`,
    cycles: [
      { name: "incubator_warmth", areas: ["beam_glow"], colors: [10, 2], style: "pingpong", ms: 450 },
      {
        name: "cardiac_monitor",
        areas: ["ecg_line", "mon_led"],
        colors: [10, 2],
        style: "blink",
        ms: 500
      }
    ]
  },
  pedir_evacuacion_medica: {
    version: 1,
    shot: "moonlight; control tower window looking out at lunar surface with descending rescue shuttle and Earth above; moves: beacon on transmitter antenna and shuttle thrusters",
    draw: `rect space 0,0,320,80 0
dots stars 18,12 35,6 62,24 88,10 115,28 142,8 200,16 230,9 265,22 290,14 310,28 15,35 170,25 245,34 c15
ellipse earth_glow 220,24,16,16 1
ellipse earth_body 220,24,14,14 9
poly earth_land 214,18 222,16 226,22 220,28 214,24 1
poly earth_cloud 212,22 224,20 228,26 218,27 15
poly hills_far 0,56 45,50 110,54 180,48 250,53 320,49 320,70 0,70 8
poly hills_mid 0,65 50,60 120,63 190,58 270,64 320,60 320,85 0,85 1
poly hills_near 0,75 70,70 160,73 240,68 320,74 320,95 0,95 9
ellipse crater_far 120,67,24,6 8
ellipse crater_far_in 120,68,20,4 0
ellipse crater_mid 200,76,35,8 1
ellipse crater_mid_in 200,77,30,5 0
poly lunar_surface 0,85 320,85 320,105 0,105 9
rect bay_window_frame 0,0,320,136 mix:0,8@0.5
poly window_glass 30,10 290,10 300,95 20,95 0
poly space_view 30,10 290,10 300,95 20,95 0
poly shuttle_body 140,42 155,36 170,42 165,50 145,50 15 e0
poly shuttle_cockpit 152,38 158,38 157,41 153,41 9
poly shuttle_cross 153,44 157,44 157,48 153,48 4
poly shuttle_wings 134,48 144,45 144,50 134,50 7
poly shuttle_wing_r 166,45 176,48 176,50 166,50 7
poly shuttle_flame 148,50 155,58 162,50 9
line shuttle_leg_l 142,50 140,54 c7
line shuttle_leg_r 168,50 170,54 c7
poly tower_beam_l 0,0 35,0 45,136 0,136 8 e0
poly tower_beam_r 285,0 320,0 320,136 275,136 8 e0
rect tower_roof 0,0,320,14 8 e0
line window_strut_1 100,10 95,95 c0
line window_strut_2 220,10 225,95 c0
rect console_base 20,95,280,41 8 e0
poly console_panel 30,95 290,95 300,115 20,115 1 e0
rect screen_1 40,98,30,14 0 e8
rect screen_2 85,98,35,14 0 e8
rect screen_3 205,98,35,14 0 e8
rect screen_4 250,98,30,14 0 e8
line waveform 88,105 92,102 96,108 100,100 104,110 108,103 112,106 116,105 c9
line heartrate 208,105 214,105 217,100 220,110 223,103 226,105 236,105 c15
rect radio_box 130,88,60,27 8 e0
rect radio_dial 136,94,18,10 0 e7
line radio_needle 145,95 145,103 c15
rect console_lights 160,94,24,4 1
dots buttons 162,96 168,96 174,96 180,96 c15
rect lower_deck 0,115,320,21 0
line deck_rail 0,115 320,115 c8
line console_edge 20,115 300,115 c9
poly ant_base 70,82 78,82 76,95 72,95 7 e0
line ant_mast 74,82 74,52 c7
line ant_dish_l 64,56 74,62 c15
line ant_dish_r 84,56 74,62 c15
line ant_spike 74,52 74,45 c15
ellipse beacon 74,44,2,2 15
poly nurse_sil 180,108 184,103 186,108 185,120 181,120 0
ellipse nurse_head 183,101,2,2 0`,
    cycles: [
      { name: "beacon_flash", areas: ["beacon"], colors: [15, 0], style: "blink", ms: 400 },
      { name: "thruster_glow", areas: ["shuttle_flame"], colors: [9, 15], style: "pingpong", ms: 300 }
    ]
  }
};

export const cover = {
  shot: "the dwarf composition; moonlight palette; a lone midwife stands inside the lunar mining dome looking out at Earth in 1969 while red strike warning lights pulse; will the power return in time for the birth?; moves: warning lights blink, Earth atmosphere glints",
  draw: `rect space 0,120,480,350 0
dots stars 40,135 90,160 110,130 180,145 220,125 310,130 380,150 430,135 460,170 30,220 70,250 420,240 450,210 c15
dots dim_stars 60,180 140,190 280,150 350,180 400,195 20,280 460,280 c7
ellipse earth_glow 340,180,44,44 1
ellipse earth_ocean 340,180,40,40 1
poly earth_cont1 324,165 336,155 350,162 342,175 330,175 9
poly earth_cont2 345,185 362,180 358,205 348,200 9
ellipse earth_cloud1 332,160,14,5 15
ellipse earth_cloud2 352,192,18,6 15
ellipse earth_shadow 324,180,38,40 0
poly moon_horizon 0,260 160,255 300,265 480,250 480,310 0,310 8
poly moon_crater1 120,270 145,268 150,275 130,278 0
poly moon_crater2 380,262 410,260 415,266 390,268 0
poly dome_frame_left 0,120 180,290 190,300 0,140 8 e0
poly dome_frame_right 480,120 300,290 290,300 480,140 8 e0
line dome_arc1 60,300 240,160 c8
line dome_arc2 240,160 420,300 c8
rect interior_wall 0,300,480,170 8
rect floor_band1 0,330,480,30 0
rect floor_band2 0,360,480,50 8
rect floor_band3 0,410,480,60 0
line floor_tile1 60,330 20,470 c8
line floor_tile2 160,330 130,470 c8
line floor_tile3 240,330 240,470 c8
line floor_tile4 320,330 350,470 c8
line floor_tile5 420,330 460,470 c8
rect airlock_door 200,300,80,80 0 e8
rect airlock_window 230,315,20,20 1
rect airlock_cross 225,324,30,2 8
rect strike_beacon_l 185,295,10,12 4
rect strike_beacon_r 285,295,10,12 4
rect beacon_glow_l 183,293,14,16 mix:4,0@0.5
rect beacon_glow_r 283,293,14,16 mix:4,0@0.5
rect console_left 50,340,70,50 0 e8
rect console_scr1 60,348,20,15 1
rect console_scr2 90,348,20,15 9
rect console_right 360,340,70,50 0 e8
rect console_scr3 370,348,22,16 0
rect console_scr4 400,348,20,15 1
rect cart 130,370,40,30 7 e0
ellipse incubator_glow 150,365,14,10 9
rect midwife_legs 234,400,12,30 0
poly midwife_coat 230,350 250,350 256,410 224,410 15 e0
poly midwife_shadow 210,430 270,430 260,440 220,440 0
rect midwife_arm_l 226,355,6,25 15
rect midwife_arm_r 248,355,6,25 15
ellipse midwife_head 240,338,6,8 0
rect med_cross_v 239,365,2,8 4
rect med_cross_h 236,368,8,2 4`,
  cycles: [
    {
      name: "strike_alert",
      areas: ["strike_beacon_l", "strike_beacon_r"],
      colors: [4, 0],
      style: "pingpong",
      ms: 400
    },
    {
      name: "console_flicker",
      areas: ["console_scr2"],
      colors: [9, 1],
      style: "flicker",
      ms: [500, 1000]
    }
  ],
  loops: [],
  titleAt: "top"
};

export const boxart = {
  shot: "the dwarf composition; moonlight palette; the massive glowing lunar geodesic dome rising above the dark cratered moonscape under the Earth, while a lone midwife silhouette stands before locked blast doors with an incubator box; will the child survive the strike?",
  draw: `rect space 0,0,480,180 0
dots stars 30,20 65,45 110,15 145,55 190,30 220,10 290,40 330,22 380,50 420,18 460,40 25,90 85,110 395,100 440,125 465,85 c15
ellipse earth_glow 120,60,26,26 1
ellipse earth_body 120,60,22,22 9
poly earth_continent 110,50 125,48 132,58 126,72 114,68 116,56 1
poly earth_cloud 112,44 128,42 136,54 130,58 120,52 15
ellipse earth_shadow 128,60,16,22 0
poly mountain_back 0,160 70,130 160,155 240,125 340,150 430,128 480,150 480,200 0,200 8
poly mountain_mid 0,175 90,145 180,170 280,140 380,165 480,142 480,220 0,220 1
ellipse dome_glow 240,170,145,105 1
ellipse dome_back 240,170,135,95 9
ellipse dome_inner 240,172,125,88 15
line dome_lat1 135,130 240,145 345,130 c1
line dome_lat2 165,105 240,118 315,105 c1
rect base_rim 80,168,320,22 8
rect base_rim_lip 70,185,340,8 0
rect airlock_block 190,170,100,50 8 e0
rect airlock_door 215,182,50,38 0
rect airlock_warning 210,175,60,4 14
poly moon_ground_far 0,190 480,190 480,230 0,230 1
poly moon_ground_mid 0,225 480,225 480,265 0,265 8
poly moon_ground_near 0,260 480,260 480,305 0,305 0
ellipse crater1 110,240,45,12 0
ellipse crater1_inner 110,240,38,9 8
ellipse crater2 370,250,55,14 0
ellipse crater2_inner 370,250,46,10 8
ellipse crater3 220,290,70,16 8
ellipse crater3_shadow 220,290,60,11 0
rect path_lit 225,220,30,85 1
line path_edge_l 223,220 205,305 c8
line path_edge_r 257,220 275,305 c8
rect pylon_l 150,160,4,45 0
rect pylon_lamp_l 147,156,10,6 14
rect pylon_r 330,160,4,45 0
rect pylon_lamp_r 327,156,10,6 14
ellipse fig_shadow 240,292,18,5 0
poly fig_legs 236,260 233,290 238,290 240,270 242,290 247,290 244,260 0
poly fig_coat 232,238 248,238 252,272 228,272 15 e0
poly fig_arm_l 232,240 226,258 230,260 235,246 15 e0
poly fig_arm_r 248,240 254,256 250,260 245,246 15 e0
ellipse fig_head 240,230,6,7 15 e0
rect fig_hair 235,224,10,5 0
rect incubator_box 252,252,14,12 9 e0
rect incubator_glow 254,255,10,6 14
rect strike_banner 200,162,80,6 14
line banner_pole_l 198,160 198,178 c0
line banner_pole_r 282,160 282,178 c0
rect cleared_bottom_band 0,305,480,95 bg`,
  titleAt: "bottom"
};

// The colour the cover and the box art stand on, as the world states it (BRIEF.md §7); a world that states none has none: the game measures it from the rooms.
export const bg = 8;
