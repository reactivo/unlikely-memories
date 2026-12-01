// Pictures for "The Last Ferry from Kobe" (shared by the world's languages): one per room (9) and one per ending (2), as the world's AI drew them in the short notation
// (BRIEF.md §7); the poster of its page (cover) and its box art. Written by tools/world.mjs add from the hand-in.

export default {
  entryway: {
    version: 1,
    shot: "goldenhour: sunken stone genkan with raised cedar ledge leading to a {sliding door}; an old {shoe rack} with {muddy boots} on the floor; moves: nothing",
    draw: `rect back_wall 0,0,320,80 fade:6,0/160,0/160,80
rect shoji_frame_bg 96,10,128,70 0
rect sliding_door 98,12,62,68 mix:14,6@0.4 e6
rect sliding_door_r 160,12,62,68 mix:14,6@0.4 e6
line sliding_door_grid_v1 113,12 113,80 c6
line sliding_door_grid_v2 128,12 128,80 c6
line sliding_door_grid_v3 143,12 143,80 c6
line sliding_door_grid_h1 98,28 160,28 c6
line sliding_door_grid_h2 98,44 160,44 c6
line sliding_door_grid_h3 98,60 160,60 c6
line sliding_door_r_grid_v1 175,12 175,80 c6
line sliding_door_r_grid_v2 190,12 190,80 c6
line sliding_door_r_grid_v3 205,12 205,80 c6
line sliding_door_r_grid_h1 160,28 222,28 c6
line sliding_door_r_grid_h2 160,44 222,44 c6
line sliding_door_r_grid_h3 160,60 222,60 c6
line sliding_door_tear 105,48 108,52 c0
line sliding_door_tear_edge 105,47 109,47 c14
rect cedar_step_top 60,76,200,10 fade:14,6/160,76/160,86
rect cedar_step_face 60,86,200,8 mix:6,0@0.6
rect hallway_floor_l 0,70,60,24 mix:6,0@0.7
rect hallway_floor_r 260,70,60,24 mix:6,0@0.7
rect floor_stone 0,94,320,42 fade:8,0/160,94/160,136
rect genkan_step_edge 60,85,200,1 14
rect genkan_step_shadow 60,94,200,4 0
rect shoe_rack 228,68,44,40 6
rect shoe_rack_top 226,67,48,3 14
rect shoe_rack_leg_l 228,70,4,38 mix:6,0@0.4
rect shoe_rack_leg_r 268,70,4,38 mix:6,0@0.4
rect shoe_rack_shelf1 230,82,40,3 0
rect shoe_rack_shelf2 230,96,40,3 0
rect shoe_rack_shadow 224,106,52,6 mix:,0@0.7
rect muddy_boots_l 176,104,10,14 4
poly muddy_boots_l_toe 176,112 186,112 188,118 174,118 mix:4,0@0.5
rect muddy_boots_r 190,103,10,14 4
poly muddy_boots_r_toe 190,111 200,111 202,117 188,117 mix:4,0@0.5
line muddy_boots_cuff 176,104 186,104 c6
line muddy_boots_cuff_r 190,103 200,103 c6
rect muddy_boots_mud 174,116,30,3 mix:6,0@0.6
rect muddy_boots_shadow 172,117,34,4 mix:,0@0.8
rect post_l 52,0,8,94 6
rect post_r 260,0,8,94 6
line post_edge_l 59,0 59,94 c14
line post_edge_r 260,0 260,94 c0
rect beam_top 0,0,320,10 6
line beam_edge 0,10 320,10 c14
rect puddle 82,112,40,12 mix:8,0@0.5
ellipse puddle_core 100,118,16,4 mix:14,8@0.3
line water_trickle 54,20 54,50 c8
dots trickle_drops 54,54 54,62 c7`,
    cycles: [],
    overlays: [{ object: "radio", at: [240, 61] }]
  },
  tatami_hall: {
    version: 1,
    shot: "goldenhour; tatami corridor leading north to glass veranda partition with {glass latch}, flanked by sliding doors and narrow wooden stairs leading up; moves: nothing",
    draw: `rect wall_bg 0,0,320,136 0
rect garden_sky 110,22,100,52 fade:12,14/160,22/160,74
rect garden_ground 110,74,100,16 6
poly garden_bushes 110,74 125,66 142,70 160,63 182,68 200,62 210,74 110,74 mix:6,0@0.6
rect back_frame_top 108,18,104,5 6 e0
rect back_frame_bot 108,88,104,4 6 e0
line back_frame_l 108,18 108,91 c0
line back_frame_r 211,18 211,91 c0
line back_door_seam 160,23 160,88 c0
line back_pane_h1 108,44 211,44 c0
line back_pane_h2 108,66 211,66 c0
line back_pane_v1 134,23 134,88 c0
line back_pane_v2 186,23 186,88 c0
poly sun_streak 120,88 160,88 230,135 150,135 mix:14,0@0.4
rect ceiling 0,0,320,24 fade:6,0/160,24/160,0
line beam_1 0,8 320,8 c0
line beam_2 0,16 320,16 c0
line beam_c 160,0 160,24 c0
poly wall_l 0,20 108,20 108,88 0,110 mix:6,0@0.5
poly wall_r 212,20 320,20 320,110 212,88 mix:6,0@0.5
poly floor_hall 108,88 212,88 320,135 0,135 fade:6,0/160,90/160,135
poly tatami_l 0,112 80,94 50,135 0,135 mix:6,14@0.25 e0
poly tatami_r 240,94 320,112 320,135 270,135 mix:6,14@0.25 e0
line tatami_border_l 80,94 50,135 c0
line tatami_border_r 240,94 270,135 c0
poly door_w_frame 16,32 54,28 54,98 16,104 6 e0
poly door_w_panel 20,34 50,30 50,96 20,102 mix:6,14@0.5 e0
line door_w_grid1 20,52 50,48 c0
line door_w_grid2 20,70 50,66 c0
line door_w_grid3 20,86 50,82 c0
poly door_e_frame 266,28 304,32 304,104 266,98 6 e0
poly door_e_panel 270,30 300,34 300,102 270,96 mix:6,14@0.5 e0
line door_e_grid1 270,48 300,52 c0
line door_e_grid2 270,66 300,70 c0
line door_e_grid3 270,82 300,86 c0
poly stairs_riser1 216,74 248,68 248,74 216,80 0
poly stairs_tread1 216,74 248,68 248,64 216,70 6
poly stairs_riser2 220,64 252,58 252,64 220,70 0
poly stairs_tread2 220,64 252,58 252,54 220,60 6
poly stairs_riser3 224,54 256,48 256,54 224,60 0
poly stairs_tread3 224,54 256,48 256,44 224,50 6
poly stairs_riser4 228,44 260,38 260,44 228,50 0
poly stairs_tread4 228,44 260,38 260,34 228,40 6
poly stairs_wall 212,20 236,20 264,36 212,88 0
line stair_rail 212,62 232,32 c6
line stair_post1 214,64 214,78 c0
line stair_post2 222,48 222,60 c0
line hall_plank1 126,88 64,135 c0
line hall_plank2 144,88 112,135 c0
line hall_plank3 162,88 168,135 c0
line hall_plank4 180,88 220,135 c0
line hall_plank5 198,88 268,135 c0
line glass_refl1 116,28 128,40 c15
line glass_refl2 168,26 182,42 c15
line glass_refl3 140,50 152,62 c15
line glass_refl4 192,48 204,60 c15
rect glass_latch_mount 158,54,4,14 0
rect glass_latch 157,56,6,10 6 e0
line glass_latch_bar 159,57 159,64 c14
dots dust_motes 142,68 152,80 166,74 178,92 184,82 148,96 170,104 158,112 c14
rect frame_v_l 104,18,4,72 6 e0
rect frame_v_r 212,18,4,72 6 e0`,
    cycles: [],
    overlays: []
  },
  small_kitchen: {
    version: 1,
    shot: "goldenhour; low sun striating an abandoned kitchen counter with an iron {burner}, an iron {kettle}, a dry stainless {sink}, an empty {shelf} above, and the open doorway east to the tatami hall; moves: nothing",
    draw: `rect bg 0,0,320,136 0
rect wall_base 0,16,260,68 mix:6,0@0.4
rect wall_tiles 0,20,256,60 fade:14,6/128,20/128,80
line tile_v1 32,20 32,80 c6
line tile_v2 64,20 64,80 c6
line tile_v3 96,20 96,80 c6
line tile_v4 128,20 128,80 c6
line tile_v5 160,20 160,80 c6
line tile_v6 192,20 192,80 c6
line tile_v7 224,20 224,80 c6
line tile_h1 0,35 256,35 c6
line tile_h2 0,50 256,50 c6
line tile_h3 0,65 256,65 c6
line tile_h4 0,80 256,80 c6
rect sun_beam 40,24,180,48 mix:,14@0.3
rect door_frame 260,16,60,120 6
rect door_void 268,24,52,112 0
poly door_tatami 268,106 320,106 320,136 268,136 mix:6,14@0.3
line door_inner_edge 268,24 268,136 c0
line door_thresh 260,135 320,135 c6
rect shelf_shadow 56,32,128,4 mix:,0@0.6
rect shelf 54,28,132,4 6
line shelf_top 54,28 186,28 c14
line shelf_bracket_l 64,32 64,40 c0
line shelf_bracket_r 176,32 176,40 c0
rect counter_backsplash 0,80,260,6 8
line backsplash_lip 0,80 260,80 c7
rect counter_top 0,86,260,22 7
rect counter_top_shadow 0,86,260,4 mix:,0@0.4
line counter_edge 0,108 260,108 c15
rect counter_front 0,108,260,28 fade:6,0/130,108/130,136
line cupboard_split1 86,108 86,136 c0
line cupboard_split2 172,108 172,136 c0
rect floor 0,134,320,2 0
rect sink_cutout 28,90,76,16 0
rect sink 30,91,72,14 mix:8,7@0.5
rect sink_bowl 32,93,68,11 8
line sink_rim_top 29,90 105,90 c15
line sink_rim_right 105,90 105,106 c15
line sink_rim_bot 29,106 105,106 c8
line sink_rim_left 29,90 29,106 c8
rect sink_drain 62,98,8,4 0
dots sink_drain_holes 64,99 66,99 64,100 66,100 c8
rect faucet_stem 64,74,4,14 8
line faucet_stem_hl 64,74 64,88 c15
rect faucet_spout 64,72,10,4 8
rect faucet_drop 72,76,2,4 8
rect faucet_knob 58,82,4,4 7
rect burner_pad 152,89,48,16 8
line burner_pad_edge 152,89 200,89 c7
ellipse burner_ring 176,96,16,6 0
line burner_grate1 162,96 190,96 c8
line burner_grate2 170,92 182,100 c8
line burner_grate3 170,100 182,92 c8
rect burner_knob 173,112,6,4 0
ellipse kettle_shadow 176,95,18,5 mix:,0@0.6
rect kettle 168,76,16,14 0
poly kettle_base 165,86 187,86 185,92 167,92 0
poly kettle_body 166,78 186,78 188,87 164,87 8
line kettle_highlight 168,80 184,80 c7
line kettle_glint 170,81 174,81 c15
rect kettle_lid 171,74,10,3 0
line kettle_lid_rim 170,76 182,76 c7
rect kettle_knob 175,72,2,2 8
poly kettle_spout 165,84 159,75 161,74 167,82 0
line kettle_spout_hl 160,75 163,80 c7
poly kettle_handle 168,76 168,66 184,66 184,76 0
line kettle_handle_arch 169,67 183,67 c8
rect sunset_slant 120,40,80,48 mix:,12@0.2`,
    cycles: [],
    overlays: [{ object: "matchbox", at: [120, 94] }]
  },
  sitting_room: {
    version: 1,
    shot: "dusk; a rainy boarding house room at 17:00 with low {table}, {cushions}, a {stove}, and a rain-streaked {window} facing an outside wall; moves: rain",
    draw: `rect bg 0,0,320,136 0
rect wall_back 0,0,320,80 fade:1,5/160,0/160,80
rect floor 0,80,320,56 fade:5,0/160,80/160,136
rect door_w 0,16,44,80 0
line door_frame 44,16 44,96 c5
line baseboard 44,80 320,80 c1
rect win_back 150,10,120,60 0
rect ext_wall 150,10,120,60 fade:1,0/210,10/210,70
rect win_glass 150,10,120,60 mix:5,0@0.7
rect rain_body 150,10,120,60 mix:1,0@0.85
line rain_d1 156,12 156,22 c9
line rain_d2 170,30 170,44 c9
line rain_d3 188,16 188,26 c9
line rain_d4 205,38 205,52 c9
line rain_d5 224,18 224,32 c9
line rain_d6 242,34 242,46 c9
line rain_d7 258,14 258,28 c9
line rain_d8 162,50 162,62 c9
line rain_d9 180,56 180,66 c9
line rain_d10 215,54 215,64 c9
line rain_d11 235,48 235,60 c9
line rain_d12 195,40 195,50 c9
rect win_frame 148,8,124,64 mix:6,0@0.3
rect win_inner 150,10,120,60 0
line win_mullion_v1 190,10 190,70 c6
line win_mullion_v2 230,10 230,70 c6
line win_mullion_h 150,40 270,40 c6
rect win_sill 146,71,128,4 6
line win_sill_edge 146,75 274,75 c0
ellipse stove_shadow 76,96,22,6 mix:,0@0.7
rect stove_base 62,88,28,6 8
rect stove_body 64,62,24,26 7
rect stove_grill 66,66,20,16 0
rect stove_tank 66,68,6,12 8
ellipse stove_burner 78,75,5,5 0
dots stove_spark 78,75 c14
rect stove_top 62,59,28,3 8
line stove_handle 63,60 63,54 89,54 89,60 c0
ellipse table_shadow 160,118,52,14 mix:,0@0.7
poly cushion_l 94,106 120,104 114,115 88,117 mix:5,0@0.4
poly cushion_l_top 96,105 118,103 113,108 91,110 5
poly cushion_r 202,104 228,106 234,117 208,115 mix:5,0@0.4
poly cushion_r_top 204,103 226,105 231,110 209,108 5
poly cushion_b 144,121 176,121 172,132 140,132 mix:5,0@0.4
poly cushion_b_top 146,120 174,120 170,125 142,125 5
rect leg_fl 118,110,4,14 6
rect leg_bl 124,104,4,10 mix:6,0@0.5
rect leg_fr 198,110,4,14 6
rect leg_br 192,104,4,10 mix:6,0@0.5
poly table_rim 110,102 210,102 208,112 112,112 mix:6,0@0.4
poly table_top 110,102 210,102 202,96 118,96 6
line table_edge 110,102 210,102 c14
line table_back 118,96 202,96 c0
line table_l 110,102 118,96 c14
line table_r 210,102 202,96 c0`,
    cycles: [],
    overlays: [{ object: "electronic_translator", at: [152, 97] }]
  },
  landing: {
    version: 1,
    shot: "goldenhour; the upper landing at dusk with cedar planks and doorways east and west; {rafters}, {floor}, {stairs}, {door west}, {door east}; moves: nothing",
    draw: `rect back_wall 0,0,320,136 0
rect wall_panel 40,16,240,84 fade:6,0/160,16/160,100
poly rafter_left 0,0 160,14 160,22 0,16 0
poly rafter_right 320,0 160,14 160,22 320,16 0
line ceiling_beam 0,16 320,16 c6
line ceiling_ridge 160,0 160,16 c0
rect transom_window 128,24,64,18 mix:12,14@0.4 e0
line transom_frame_m 160,24 160,42 c0
line transom_frame_h 128,33 192,33 c0
poly sun_slanted_beam 128,42 192,42 220,110 90,110 mix:,14@0.25
poly floor_planks 0,78 320,78 320,136 0,136 fade:6,0/160,78/160,136
line plank_line_1 0,88 320,88 c0
line plank_line_2 0,98 320,98 c0
line plank_line_3 0,108 320,108 c0
line plank_line_4 0,120 320,120 c0
poly sun_patch 108,82 188,82 208,106 82,106 mix:14,6@0.4
rect door_w_frame 48,34,32,68 0
rect door_west 52,38,24,64 mix:6,0@0.6 e0
line door_w_panel_h 52,70 76,70 c0
line door_w_rim 52,38 52,102 c6
dots door_w_pull 71,72 c14
rect door_e_frame 240,34,32,68 0
rect door_east 244,38,24,64 mix:6,0@0.6 e0
line door_e_panel_h 244,70 268,70 c0
line door_e_rim 267,38 267,102 c6
dots door_e_pull 248,72 c14
rect post_w 40,16,8,86 0
line post_w_hi 41,16 41,102 c6
rect post_e 272,16,8,86 0
line post_e_hi 272,16 272,102 c6
rect central_post_w 122,16,6,86 0
rect central_post_e 192,16,6,86 0
rect wall_mid 128,42,64,42 mix:6,5@0.5 e0
poly stair_shadow 110,108 210,108 230,136 90,136 0
poly stair_lip_1 106,108 214,108 218,114 102,114 6
line stair_edge_1 102,114 218,114 c14
line stair_riser_1 102,115 218,115 c0
poly stair_lip_2 98,122 222,122 226,128 94,128 6
line stair_edge_2 94,128 226,128 c12
line stair_riser_2 94,129 226,129 c0
rect baluster_left 88,72,6,40 0
line baluster_left_hi 89,72 89,112 c6
rect baluster_right 226,72,6,40 0
line baluster_right_hi 226,72 226,112 c6
poly handrail_left 40,70 92,70 92,76 40,76 0
line handrail_left_top 40,70 92,70 c6
poly handrail_right 228,70 280,70 280,76 228,76 0
line handrail_right_top 228,70 280,70 c6
rect baseboard_l 48,100,74,4 0
rect baseboard_r 198,100,74,4 0
line skirt_glow 108,102 188,102 c12
dots dust_motes 142,50 156,62 170,48 135,70 162,78 178,66 c14`,
    cycles: [],
    overlays: []
  },
  guest_room: {
    version: 1,
    shot: "goldenhour; low sun streams through a round {window} onto tatami {mats}, lighting a folded {futon} and cedar {tansu chest}; moves: nothing",
    draw: `rect back_wall 0,0,320,80 fade:6,0/160,0/160,80
rect ceiling 0,0,320,18 mix:6,0@0.7
line beam_top 0,18 320,18 c0
line bam_1 0,6 320,6 c8
line bam_2 0,12 320,12 c8
rect floor_base 0,76,320,60 fade:6,0/160,76/160,136
rect mat_left 0,78,100,58 mix:14,6@0.4 e0
rect mat_mid 104,78,112,58 mix:14,6@0.3 e0
rect mat_right 220,78,100,58 mix:14,6@0.5 e0
line mat_border_1 102,78 102,136 c0
line mat_border_2 218,78 218,136 c0
line mat_seam_1 104,107 216,107 c0
line mat_seam_2 0,107 100,107 c0
rect east_frame 274,18,46,100 mix:6,0@0.8 e0
rect east_door_dark 278,22,42,94 0
line east_shoji_1 278,50 320,50 c8
line east_shoji_2 278,80 320,80 c8
ellipse win_glow 160,42,28,28 mix:,14@0.3
ellipse win_sky 160,42,22,22 fade:12,14/160,20/160,64
line win_bar_h 138,42 182,42 c0
line win_bar_v 160,20 160,64 c0
poly sun_shaft 140,46 180,46 220,125 110,125 mix:,14@0.25
poly sun_floor_spot 114,88 206,88 220,120 106,120 mix:14,12@0.35
rect futon_shade 136,66,48,16 mix:6,0@0.6
rect futon_base 138,62,44,14 7 e0
rect futon_top 136,52,48,12 15 e8
rect futon_quilt 140,50,40,8 12 e4
rect futon_line 144,58,32,1 8
poly futon_light 152,52 174,52 172,64 148,64 mix:,14@0.4
rect chest_shade 52,60,48,34 mix:0,6@0.6
rect tansu_chest 54,42,44,48 6 e0
line tansu_chest_div1 54,58 98,58 c0
line tansu_chest_div2 54,74 98,74 c0
rect tansu_chest_d1 58,46,36,9 mix:6,0@0.3 e0
rect tansu_chest_d2 58,62,36,9 mix:6,0@0.3 e0
rect tansu_chest_d3 58,78,36,9 mix:6,0@0.3 e0
rect tansu_chest_h1 74,50,4,2 14
rect tansu_chest_h2 74,66,4,2 14
rect tansu_chest_h3 74,82,4,2 14
line tansu_chest_edge 54,42 54,90 c14
rect tansu_chest_open 54,42,44,48 6 e0
line tansu_chest_open_div1 54,58 98,58 c0
line tansu_chest_open_div2 54,74 98,74 c0
rect tansu_chest_open_d1 58,46,36,9 0
rect tansu_chest_open_d2 58,62,36,9 mix:6,0@0.3 e0
rect tansu_chest_open_d3 58,78,36,9 mix:6,0@0.3 e0
rect tansu_chest_open_lip 56,52,40,5 mix:6,0@0.5 e0
rect tansu_chest_open_h2 74,66,4,2 14
rect tansu_chest_open_h3 74,82,4,2 14
line tansu_chest_open_edge 54,42 54,90 c14
dots dust 150,38 165,48 158,58 172,70 145,82 180,80 162,94 c14`,
    cycles: [],
    overlays: [{ object: "brass_key", at: [120, 94] }]
  },
  study: {
    version: 1,
    shot: "goldenhour; low autumn sun slanting through a rain-streaked {window} across a heavy wooden {desk}; stacked {notebooks} and damp {paper} bundled with cord by the wall, doorway west; moves: nothing",
    draw: `rect bg_wall 0,0,320,84 fade:6,0/160,10/160,84
rect bg_floor 0,84,320,52 fade:6,0/160,84/160,135
rect door_frame 10,24,38,92 0
rect door_arch 12,26,34,90 mix:6,0@0.7
poly door_opening 14,28 44,28 44,114 14,114 0
line door_inner_edge 44,28 44,114 c6
line baseboard_left 0,84 10,84 c0
line baseboard_mid 48,84 120,84 c0
line baseboard_right 240,84 320,84 c0
rect win_frame 132,10,96,66 0
rect win_sill 128,74,104,4 6
line win_sill_top 128,74 232,74 c14
rect win_glass 136,14,88,58 fade:12,14/180,14/180,72
rect win_muntin_v 178,14,4,58 0
rect win_muntin_h 136,42,88,3 0
line win_light_v 180,14 180,72 c14
line win_light_h 136,43 224,43 c14
poly sunbeam 136,74 224,74 268,135 100,135 mix:,14@0.25
poly floor_planks_shadow 0,84 320,84 320,136 0,136 mix:,0@0.4
line plank_1 0,96 320,96 c0
line plank_2 0,110 320,110 c0
line plank_3 0,126 320,126 c0
line plank_beam_1 108,96 220,96 c14
line plank_beam_2 116,110 236,110 c14
line plank_beam_3 124,126 254,126 c14
rect paper_pile_base 64,74,26,14 6
rect paper_p1 63,72,26,4 7
rect paper_p2 62,68,28,4 15
rect paper_p3 64,64,25,4 7
rect paper_p4 63,60,26,4 15
rect paper_p5 65,56,23,4 7
line paper_edge1 63,72 63,76 c0
line paper_edge2 88,68 88,72 c0
line cord_v1 72,56 72,88 c6
line cord_v2 78,56 78,88 c6
line cord_h 63,70 89,70 c0
rect note_stack 92,68,22,20 4
rect note_top 91,65,24,4 12
rect note_mid 93,69,21,3 5
rect note_bot 92,75,22,5 4
line cord_note 102,65 102,88 c6
rect desk_back_leg_l 124,66,6,36 0
rect desk_back_leg_r 228,66,6,36 0
rect desk_top_shadow 116,56,128,4 mix:6,0@0.5
rect desk_top 114,54,132,6 6
line desk_top_edge 114,54 246,54 c14
rect desk_body 120,60,120,24 6
rect desk_foot_l 118,60,14,48 0
rect desk_foot_r 226,60,14,48 0
rect desk_leg_face_l 120,60,10,46 mix:6,0@0.3
rect desk_leg_face_r 228,60,10,46 mix:6,0@0.3
line desk_leg_hi_l 120,60 120,106 c14
line desk_leg_hi_r 228,60 228,106 c14
rect desk_kneehole 160,68,40,38 0
rect desk_drawer 136,64,22,18 6 e0
line desk_drawer_edge 136,64 158,64 c14
rect desk_drawer_pull 144,72,6,3 14
rect desk_drawer_open 136,64,22,18 0
rect desk_drawer_open_box 134,70,26,14 6 e0
rect desk_drawer_open_cavity 136,72,22,10 0
line desk_drawer_open_rim 134,70 160,70 c14
rect desk_drawer_open_pull 144,81,6,2 14
rect desk_r_drawer1 202,63,22,9 6 e0
line desk_r_edge1 202,63 224,63 c14
rect desk_r_pull1 210,67,6,2 14
rect desk_r_drawer2 202,74,22,9 6 e0
line desk_r_edge2 202,74 224,74 c14
rect desk_r_pull2 210,78,6,2 14
poly desk_cast_shadow 114,106 246,106 270,128 96,128 mix:,0@0.6
rect blotter 150,53,36,2 5
rect inkwell 192,50,6,4 0
dots ink_glint 193,50 c14
line pen 198,53 206,51 c14
rect book_on_desk 130,52,14,3 4
line book_edge 130,52 144,52 c12
dots dust_motes 150,78 162,90 178,82 170,102 186,112 194,96 142,94 158,114 c14`,
    cycles: [],
    overlays: []
  },
  rear_veranda: {
    version: 1,
    shot: "fog; a polished wooden {veranda} under deep eaves looks out on a rainy {garden} with dripping {pines}; moves: rain falling in the garden",
    draw: `rect sky 0,0,320,80 fade:7,15/160,0/160,80
rect garden_ground 0,65,320,30 mix:8,0@0.6
poly pine_left 0,10 55,20 40,75 0,75 8
poly pine_left_foliage 0,0 70,30 35,50 60,60 10,72 0,72 mix:8,0@0.5
poly pine_right 250,15 320,5 320,75 240,75 mix:8,0@0.5
poly pine_mid 105,25 155,10 170,45 130,70 mix:7,8@0.5
poly garden_stone 120,68 145,64 160,72 135,76 8
poly garden_stone_top 125,66 142,65 155,70 135,71 7
rect rain_layer 0,0,320,75 mix:7,15@0.3
rect roof_beam 0,0,320,18 0
rect eave_fascia 0,18,320,6 8
rect eave_underside 0,24,320,12 mix:8,0@0.7
line eave_shadow 0,36 320,36 c0
rect pillar_left 48,18,14,95 0
rect pillar_left_face 50,18,10,95 mix:8,0@0.4
rect pillar_right 258,18,14,95 0
rect pillar_right_face 260,18,10,95 mix:8,0@0.4
poly garden_steps 80,72 240,72 248,82 72,82 8
line step_edge_1 72,82 248,82 c7
poly step_riser_1 72,82 248,82 248,85 72,85 0
poly garden_steps_2 66,85 254,85 260,92 60,92 mix:8,7@0.5
line step_edge_2 60,92 260,92 c15
poly step_riser_2 60,92 260,92 260,95 60,95 0
rect veranda_deck 0,95,320,41 fade:8,0/160,95/160,135
line plank_line_1 0,103 320,103 c0
line plank_line_2 0,112 320,112 c0
line plank_line_3 0,122 320,122 c0
line plank_line_4 0,133 320,133 c0
rect deck_wet_rim 0,95,320,6 mix:7,8@0.3
line deck_rim_highlight 0,95 320,95 c15
line plank_seam_1 78,95 78,135 c0
line plank_seam_2 135,95 135,135 c0
line plank_seam_3 185,95 185,135 c0
line plank_seam_4 242,95 242,135 c0
poly deck_reflection_1 125,96 155,96 150,110 120,110 mix:7,0@0.7
poly deck_reflection_pillar 49,96 61,96 63,120 47,120 mix:8,0@0.8
poly deck_reflection_pillar_r 259,96 271,96 273,120 257,120 mix:8,0@0.8
rect shoji_rail_top 0,36,48,4 0
rect shoji_rail_top_r 272,36,48,4 0
rect partition_left 0,40,48,70 mix:7,8@0.8 e0
line screen_grid_1 0,55 48,55 c8
line screen_grid_2 0,70 48,70 c8
line screen_grid_3 0,85 48,85 c8
line screen_grid_v 24,40 24,105 c8
rect partition_right 272,40,48,70 mix:7,8@0.8 e0
line screen_grid_r1 272,55 320,55 c8
line screen_grid_r2 272,70 320,70 c8
line screen_grid_r3 272,85 320,85 c8
line screen_grid_rv 296,40 296,105 c8
dots drip_drops 49,38 72,40 160,37 248,39 270,38 c15`,
    cycles: [{ name: "falling_rain", areas: ["rain_layer"], style: "scroll", dir: "down", ms: 60 }],
    overlays: [{ object: "spirit", at: [160, 92], tall: 44 }]
  },
  wet_garden: {
    version: 1,
    shot: "fog; overgrown rainy garden with moss and pine silhouettes; stone {path}, old {stone lantern}, dripping {ferns}; moves: lantern light",
    draw: `rect fog_bg 0,0,320,80 fade:15,7/160,0/160,80
rect garden_ground 0,65,320,71 fade:8,0/160,65/160,135
poly pines_far_l 0,15 15,35 32,50 48,68 0,68 8
poly pines_far_r 260,20 285,42 305,58 320,68 250,68 8
line wall_top 0,66 320,66 c7
rect wall_base 0,67,320,8 8
line wall_seam1 45,67 45,74 c0
line wall_seam2 110,67 110,74 c0
line wall_seam3 195,67 195,74 c0
line wall_seam4 270,67 270,74 c0
poly pine_branch_l 0,0 70,25 60,35 0,15 0
poly pine_branch_r 240,10 320,0 320,25 255,20 0
rect moss_patch1 20,85,80,40 mix:8,0@0.5
rect moss_patch2 210,88,90,38 mix:8,0@0.5
ellipse puddle_rear 155,75,22,5 7
ellipse puddle_rear_water 155,75,20,4 15
ellipse puddle_mid 80,95,30,7 7
ellipse puddle_mid_water 80,95,28,6 15
ellipse puddle_fore 230,118,45,9 7
ellipse puddle_fore_water 230,118,42,7 15
poly stone_1 155,78 168,78 164,84 150,84 8 e7
poly stone_2 142,86 160,86 156,94 138,94 8 e7
poly stone_3 150,96 172,96 166,106 144,106 7 e8
poly stone_4 130,108 158,108 152,120 124,120 7 e8
poly stone_5 140,122 175,122 168,135 132,135 7 e8
rect fern_l1 15,100,25,12 8
line fern_l1_frond 15,110 35,98 c7
rect fern_l2 35,112,30,15 8
line fern_l2_frond 35,125 60,110 c7
rect fern_r1 265,95,30,14 8
line fern_r1_frond 295,107 270,93 c7
rect fern_r2 245,115,35,18 8
line fern_r2_frond 275,130 250,112 c7
poly veranda_post_l 0,40 10,40 10,136 0,136 0
poly veranda_post_r 310,40 320,40 320,136 310,136 0
line veranda_eave 0,40 320,40 c0
rect stone_lantern_base 188,96,16,8 8 e0
rect stone_lantern_shaft 193,82,6,14 8 e0
rect stone_lantern_platform 186,79,20,3 7 e0
rect stone_lantern_chamber 189,69,14,10 0
rect stone_lantern_light 191,71,10,6 14
rect stone_lantern_flame 195,73,2,3 15
poly stone_lantern_roof 182,69 206,69 200,63 188,63 7 e0
rect stone_lantern_finial 194,60,4,3 8
ellipse stone_lantern_glow 196,74,24,14 mix:,14@0.3
dots rain_drops 60,30 110,45 170,20 220,50 85,70 140,85 240,65 190,40 280,35 45,90 130,110 205,105 270,120 c7`,
    cycles: [
      {
        name: "lantern_flicker",
        areas: ["stone_lantern_flame", "stone_lantern_light"],
        colors: [15, 14],
        style: "flicker",
        ms: [500, 1500]
      }
    ],
    overlays: [{ object: "spirit", at: [128, 92], tall: 36 }]
  }
};

export const endings = {
  answer_spirit: {
    version: 1,
    shot: "fog: rear veranda under gray rain, ghost woman dissolving into mist before dark garden pines; moves: rain falling",
    draw: `rect sky 0,0,320,80 fade:7,8/160,0/160,80
rect garden_ground 0,80,320,56 8
poly pine_far_1 20,80 50,25 80,80 mix:8,0@0.5
poly pine_far_2 70,80 110,20 150,80 mix:8,0@0.5
poly pine_far_3 160,80 190,30 220,80 mix:8,0@0.5
poly pine_far_4 230,80 270,18 310,80 mix:8,0@0.5
poly pine_near_left 0,85 30,30 65,85 0
poly pine_near_mid 100,85 130,22 165,85 0
poly pine_near_right 240,85 275,15 315,85 0
line trunk_1 30,70 30,95 c0
line trunk_2 130,65 130,95 c0
line trunk_3 275,60 275,95 c0
rect engawa_deck 0,88,320,48 mix:8,0@0.4
rect cedar_wet_edge 0,88,320,4 0
line cedar_seam_1 0,96 320,96 c0
line cedar_seam_2 0,105 320,105 c0
line cedar_seam_3 0,115 320,115 c0
line cedar_seam_4 0,126 320,126 c0
rect eaves_beam 0,0,320,16 0
poly eaves_shadow 0,16 320,16 320,28 0,28 mix:8,0@0.7
rect pillar_left 40,0,10,88 0
rect pillar_right 260,0,10,88 0
rect pillar_shadow_l 38,88,14,4 mix:8,0@0.8
rect pillar_shadow_r 258,88,14,4 mix:8,0@0.8
rect veranda_edge_sheen 0,92,320,2 mix:7,8@0.5
ellipse mist_body 180,68,18,34 mix:15,7@0.6
ellipse mist_fade 180,62,14,24 mix:15,8@0.5
ellipse mist_glow 180,50,9,14 mix:15,7@0.3
poly ghost_dress 172,88 188,88 185,58 175,58 mix:15,7@0.7
poly ghost_torso 174,62 186,62 184,46 176,46 15
ellipse ghost_head 180,41,4,5 15
poly ghost_sleeve_l 175,48 169,60 173,63 177,52 mix:15,7@0.5
poly ghost_sleeve_r 185,48 191,60 187,63 183,52 mix:15,7@0.5
line ghost_hair 176,38 180,36 184,38 c8
line ghost_bow 178,44 182,44 c7
ellipse ghost_dissolve_1 188,40,6,8 mix:15,8@0.4
ellipse ghost_dissolve_2 172,48,7,10 mix:15,8@0.4
ellipse ghost_dissolve_3 182,30,5,6 mix:15,7@0.3
ellipse ghost_dissolve_4 186,22,3,4 mix:15,8@0.5
dots ghost_motes 170,35 174,28 186,26 192,34 180,20 184,16 178,14 c15
ellipse floor_reflection 180,94,12,3 mix:15,0@0.5
rect rain_layer_1 0,16,320,80 mix:7,0@0.9
line drip_1 48,16 48,88 c7
line drip_2 110,16 110,88 c7
line drip_3 210,16 210,88 c7
line drip_4 280,16 280,88 c7
line drip_5 160,16 160,88 c7
dots rain_drops_a 64,24 82,40 144,30 202,36 228,22 250,48 296,32 c7
dots rain_drops_b 70,55 95,68 120,45 155,60 215,58 240,70 285,62 c7
dots rain_splashes 48,89 110,89 160,89 210,89 280,89 c15`,
    cycles: [
      {
        name: "falling_rain",
        areas: ["drip_1", "drip_2", "drip_3", "drip_4", "drip_5"],
        style: "scroll",
        dir: "down",
        ms: 70
      }
    ]
  },
  leave_in_silence: {
    version: 1,
    shot: "fog; pale ghostly woman fading into the misty garden near a mossy stone lantern; moves: lamp flicker and water glints",
    draw: `rect bg 0,0,320,136 8
rect sky_mist 0,0,320,80 fade:7,8/160,0/160,80
rect ground 0,80,320,56 fade:8,0/160,80/160,136
poly pines_far 0,80 20,45 45,80 50,42 75,80 95,50 120,80 230,80 260,35 285,80 305,48 320,80 mix:8,0@0.6
poly pines_mid 10,80 30,30 55,80 70,38 95,80 215,80 240,25 270,80 290,32 315,80 mix:8,0@0.3
rect grass_strip 0,76,320,12 mix:8,7@0.5
poly moss_bank_left 0,86 110,86 130,136 0,136 mix:8,0@0.4
poly moss_bank_right 190,86 320,86 320,136 170,136 mix:8,0@0.4
poly path_puddle 110,86 190,86 210,136 90,136 mix:7,8@0.3
ellipse puddle_1 145,100,24,6 7 e8
ellipse puddle_2 165,118,30,7 7 e8
ellipse puddle_3 125,126,18,5 7 e8
ellipse stone_1 135,92,12,4 mix:8,0@0.5 e0
ellipse stone_2 160,98,15,5 mix:8,0@0.5 e0
ellipse stone_3 140,110,16,6 mix:8,0@0.5 e0
ellipse stone_4 175,122,14,5 mix:8,0@0.5 e0
ellipse stone_5 130,130,18,5 mix:8,0@0.5 e0
poly fern_l1 15,110 5,95 25,102 10,88 32,96 22,82 40,94 mix:8,0@0.7
poly fern_l2 40,125 30,105 50,115 42,98 62,110 mix:8,0@0.7
poly fern_r1 280,115 295,95 275,105 305,90 280,125 mix:8,0@0.7
rect lantern_base 80,105,20,12 mix:8,0@0.6 e0
rect lantern_pedestal 86,85,8,20 mix:8,0@0.6 e0
rect lantern_middle 82,82,16,3 0
rect lantern_box 84,70,12,12 0
rect lantern_glow_box 85,71,10,10 14
poly lantern_roof 76,70 104,70 90,62 mix:8,0@0.6 e0
ellipse lantern_jewel 90,60,3,2 0
ellipse lamp_glow_outer 90,76,26,20 mix:,14@0.15
ellipse lamp_glow_mid 90,76,16,13 mix:,14@0.3
ellipse lamp_puddle_glow 135,100,12,3 mix:,14@0.25
poly woman_aura 190,44 198,36 210,36 218,44 224,68 226,108 184,108 184,68 mix:7,15@0.3
poly woman_skirt 192,72 216,72 222,106 186,106 fade:15,7/204,72/204,106
poly woman_torso 196,52 212,52 215,74 193,74 fade:15,7/204,52/204,74
ellipse woman_head 204,45,6,8 15
poly woman_hair 198,42 210,42 213,56 206,53 195,55 0
poly woman_sleeve_r 212,55 220,68 216,72 208,60 15
poly woman_sleeve_l 196,55 188,72 192,75 200,61 15
line glint_1 142,99 146,99 c15
line glint_2 160,117 166,117 c15
line glint_3 124,125 128,125 c15
dots mist_flecks 120,40 150,55 170,35 230,45 250,60 180,68 110,65 c7
dots rain_dots 70,20 100,35 130,15 160,45 190,25 220,15 250,40 280,20 c7`,
    cycles: [
      {
        name: "lantern_flicker",
        areas: ["lantern_glow_box", "lamp_glow_mid"],
        colors: [14, 6],
        style: "flicker",
        ms: [500, 1800]
      },
      {
        name: "water_shimmer",
        areas: ["glint_1", "glint_2", "glint_3"],
        colors: [15, 7, 8],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ]
  }
};

export const cover = {
  shot: "the split; dusk; silhouette of a traveler facing the pale ghost in a decaying tatami corridor, rain outside; moves: lantern glow cycle and falling rain loop",
  draw: `rect sky_base 0,120,480,240 fade:1,5/240,120/240,300
rect sky_horizon 0,260,480,100 fade:5,12/240,260/240,360
rect garden_ground 0,340,480,128 mix:0,1@0.4
line horizon_sea 0,290 480,290 c1
rect far_ferry 220,284,32,5 0
rect ferry_funnel 232,280,4,4 12
rect ferry_mast 224,277,1,7 0
rect veranda_lintel 0,120,480,22 mix:6,0@0.6 e0
rect pillar_l 60,120,20,280 0
rect pillar_r 400,120,20,280 0
rect sliding_frame_l 80,135,150,225 mix:0,6@0.4 e0
line shoji_v1 130,135 130,360 c0
line shoji_v2 180,135 180,360 c0
line shoji_h1 80,180 230,180 c0
line shoji_h2 80,230 230,230 c0
line shoji_h3 80,280 230,280 c0
line shoji_h4 80,330 230,330 c0
rect sliding_frame_r 250,135,150,225 mix:0,6@0.4 e0
line shoji2_v1 300,135 300,360 c0
line shoji2_v2 350,135 350,360 c0
line shoji2_h1 250,180 400,180 c0
line shoji2_h2 250,230 400,230 c0
line shoji2_h3 250,280 400,280 c0
line shoji2_h4 250,330 400,330 c0
rect tatami_floor 0,360,480,108 fade:6,0/240,360/240,468
line tatami_border1 0,360 480,360 c0
line tatami_seam1 140,360 90,468 c0
line tatami_seam2 340,360 390,468 c0
rect engawa_plank 0,350,480,12 6
line engawa_edge 0,362 480,362 c0
rect stone_lantern_base 68,310,16,30 0
rect lantern_light 70,296,12,14 14
rect lantern_cap 64,290,24,6 0
poly traveler_legs 300,370 290,440 310,440 320,390 332,440 348,440 336,370 0
rect traveler_coat 292,270,50,110 0
poly traveler_shoulders 282,270 317,242 352,270 0
ellipse traveler_head 317,226,12,14 0
poly traveler_hat 298,222 317,212 336,222 342,226 292,226 0
rect traveler_bag 336,290,14,24 mix:6,0@0.5 e0
line bag_strap 304,248 340,300 c0
line rim_traveler_back 282,270 292,380 c12
line rim_traveler_hat 298,222 317,212 c14
poly ghost_hem 140,410 126,430 186,430 172,410 mix:1,0@0.6
poly ghost_robe 134,260 178,260 182,414 130,414 mix:1,0@0.5
poly ghost_sleeves 116,285 136,260 176,260 196,285 186,340 174,310 138,310 126,340 mix:1,0@0.4
ellipse ghost_glow 156,225,22,28 mix:,1@0.5
ellipse ghost_head 156,225,11,14 7
rect ghost_hair_l 144,215,6,36 0
rect ghost_hair_r 162,215,6,36 0
poly ghost_hair_top 144,218 156,208 168,218 0
line ghost_neck 152,240 160,240 c7
rect ghost_sash 138,300,36,12 mix:5,0@0.5 e0
line ghost_contour_r 168,215 178,260 c1
line ghost_contour_l 144,215 134,260 c1
rect journal 232,388,18,12 12
line journal_edge 232,388 232,400 c14
line journal_pages 234,390 248,390 c15
rect radio 260,378,12,8 8
line radio_ant 270,366 270,378 c7
rect kettle 370,352,14,12 0
line kettle_spout 366,354 370,358 c0
line kettle_handle 372,348 382,348 c0
line storm_line1 100,140 90,190 c1
line storm_line2 200,160 190,210 c1
line storm_line3 280,130 270,180 c1
line storm_line4 380,150 370,200 c1`,
  cycles: [{ name: "lantern_glow", areas: ["lantern_light"], colors: [14, 12], style: "pingpong", ms: 450 }],
  loops: [
    {
      name: "rain_drift",
      at: [210, 150],
      frames: [
        [".1......", "..1.....", "........", ".....1..", "......1.", "........"],
        ["........", ".1......", "..1.....", "........", ".....1..", "......1."],
        ["......1.", "........", ".1......", "..1.....", "........", ".....1.."]
      ],
      style: "loop",
      ms: 120
    }
  ],
  titleAt: "top"
};

export const boxart = {
  shot: "the dwarf, dusk, a lone traveler at the veranda facing a towering spirit in the garden rain, will the parting words be spoken?",
  titleAt: "top",
  draw: `rect bg_top 0,0,480,96 bg
rect sky_dusk 0,96,480,140 fade:1,5/240,96/240,236
poly dusk_glow 120,236 240,160 360,236 fade:12,5/240,160/240,236
ellipse low_sun 240,195,24,24 14
rect garden_ground 0,236,480,70 fade:0,6/240,305/240,236
poly roof_house 0,96 220,110 210,135 0,145 0
poly house_wall 0,135 200,128 190,260 0,265 mix:6,0@0.6 e0
rect shoji_frame 40,140,130,95 mix:6,0@0.4 e0
rect shoji_paper 45,145,120,85 14
line shoji_grid_v1 75,145 75,230 c6
line shoji_grid_v2 105,145 105,230 c6
line shoji_grid_v3 135,145 135,230 c6
line shoji_grid_h1 45,165 165,165 c6
line shoji_grid_h2 45,185 165,185 c6
line shoji_grid_h3 45,205 165,205 c6
rect veranda_deck 0,235,220,30 mix:6,0@0.3 e0
line veranda_plank1 0,245 220,245 c0
line veranda_plank2 0,255 220,255 c0
rect post_l 35,135,8,100 0
rect post_r 185,130,8,105 0
poly lantern_roof 340,215 370,200 400,215 0
rect lantern_box 355,215,30,22 mix:0,8@0.5 e0
rect lantern_light 362,220,16,12 14
rect lantern_stem 365,237,10,25 0
poly lantern_base 350,262 390,262 395,270 345,270 0
poly pine_branch1 420,110 480,96 480,140 400,135 0
poly pine_branch2 380,140 480,130 450,165 370,160 0
poly pine_branch3 410,165 480,160 480,195 390,190 0
poly spirit_aura 270,120 330,110 350,160 360,250 280,260 250,200 mix:,13@0.3
poly spirit_body 280,145 320,140 340,200 350,265 270,265 260,200 mix:1,0@0.5 e13
poly spirit_kimono_sleeve_l 255,170 280,160 275,225 245,210 mix:1,0@0.6 e13
poly spirit_kimono_sleeve_r 320,160 345,175 355,220 325,230 mix:1,0@0.6 e13
ellipse spirit_head 300,132,10,14 15
poly spirit_hair 290,120 312,120 315,145 288,145 0
line spirit_edge 298,146 304,146 c13
poly spirit_obi 280,195 330,192 332,210 278,212 5
poly rain_mist 220,200 400,200 420,270 200,270 mix:,9@0.2
line rain_1 220,120 210,150 c9
line rain_2 260,110 250,140 c9
line rain_3 350,105 340,135 c9
line rain_4 380,130 370,160 c9
line rain_5 230,170 220,205 c9
line rain_6 370,180 360,215 c9
line rain_7 310,100 300,125 c9
line rain_8 420,200 410,230 c9
line rain_9 270,220 260,250 c9
line rain_10 190,220 180,250 c9
rect traveler_shadow 130,262,40,6 mix:0,@0.7
poly traveler_legs 145,235 155,235 158,264 142,264 0
poly traveler_coat 138,185 162,185 168,238 135,238 mix:6,0@0.7 e12
poly traveler_arm 136,190 144,220 138,225 132,195 0
rect traveler_bag 130,205,10,14 4
ellipse traveler_head 150,174,6,8 0
poly traveler_hat 140,172 160,170 156,165 144,165 0
rect journal_hand 142,215,5,7 12
line traveler_rim 160,170 165,225 c12
rect bg_bottom 0,305,480,95 bg`
};

// The colour the cover and the box art stand on, as the world states it (BRIEF.md §7); a world that states none has none: the game measures it from the rooms.
export const bg = 6;
