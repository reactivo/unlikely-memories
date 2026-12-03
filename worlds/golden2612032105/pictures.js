// Pictures for "The Golden Anniversary" (shared by the world's languages): one per room (18) and one per ending (2), as the world's AI drew them in the short notation
// (BRIEF.md §7); the poster of its page (cover) and its box art. Written by tools/world.mjs add from the hand-in.

export default {
  attic: {
    version: 1,
    shot: "lamplight: dim sloped attic under timber beams with dusty boxes, an old circular window letting in afternoon light, and a heavy wooden {trapdoor} with a {brass latch} in the floor; moves: nothing",
    draw: `rect back_wall 0,0,320,136 0
poly roof_left 0,0 160,0 0,90 6
poly roof_right 160,0 320,0 320,90 6
poly wall_gable 0,30 160,0 320,30 320,80 0,80 6
line beam_left1 0,0 160,0 c0
line beam_slopel 0,0 0,90 c0
line beam_sloper 319,0 319,90 c0
poly beam_rafter1 30,0 50,0 0,70 0,55 0
poly beam_rafter2 100,0 120,0 0,90 0,80 0
poly beam_rafter3 270,0 290,0 320,55 320,70 0
poly beam_rafter4 200,0 220,0 320,80 320,90 0
poly beam_ridge 150,0 170,0 170,40 150,40 0
rect beam_cross 40,36,240,8 0
rect beam_cross_top 40,36,240,2 6
ellipse win_frame 160,26,22,22 0
ellipse win_glass 160,26,19,19 9
rect win_light_beam 145,26,30,10 14
line win_mullion_v 160,7 160,45 c0
line win_mullion_h 141,26 179,26 c0
poly light_shaft 145,26 175,26 230,110 90,110 mix:14,6@0.5
rect floor_band1 0,76,320,14 0
rect floor_band2 0,90,320,18 6
rect floor_band3 0,108,320,28 6
line plank1 0,90 320,90 c0
line plank2 0,108 320,108 c0
line plank_v1 60,76 60,90 c0
line plank_v2 190,76 190,90 c0
line plank_v3 110,90 110,108 c0
line plank_v4 240,90 240,108 c0
line plank_v5 80,108 80,136 c0
line plank_v6 210,108 210,136 c0
poly light_pool 105,92 215,92 230,122 90,122 14
line light_edge 90,122 230,122 c6
rect box_l1 20,68,34,22 6 e0
rect box_l1_top 20,68,34,4 14
rect box_l2 45,74,26,18 6 e0
rect box_l2_top 45,74,26,3 14
rect box_l3 12,82,30,18 6 e0
line box_tape1 34,68 34,90 c0
line box_tape2 24,82 24,100 c0
rect box_r1 260,65,38,26 6 e0
rect box_r1_top 260,65,38,5 14
rect box_r2 245,76,28,20 6 e0
rect box_r3 278,78,30,22 6 e0
line box_tape3 276,65 276,91 c0
line box_tape4 256,76 256,96 c0
poly trapdoor 120,98 200,98 210,130 110,130 0 e6
poly trapdoor_wood 123,100 197,100 207,128 113,128 6
line trapdoor_plank1 148,100 144,128 c0
line trapdoor_plank2 173,100 176,128 c0
rect trapdoor_hinge1 128,99,8,3 0
rect trapdoor_hinge2 184,99,8,3 0
rect attic_latch 156,120,8,5 14 e0
rect latch_ring 158,124,4,3 0
rect gar_left 22,58,10,6 4
rect gar_right 280,56,12,6 2
line gar_string 276,60 295,58 c14`,
    cycles: [],
    overlays: [{ object: "smart_speaker", at: [50, 70] }]
  },
  hallway: {
    version: 1,
    shot: "lamplight; sunny hallway with framed {photographs} and {doors} leading off, {wallpaper} on walls; moves: nothing",
    draw: `rect ceiling 0,0,320,24 6
rect wall_back 0,24,320,60 14
rect floor_base 0,84,320,52 6
poly carpet_runner 130,84 190,84 235,135 85,135 4
rect carpet_stripe_l 133,84,4,52 14
rect carpet_stripe_r 183,84,4,52 14
line w_pat1 0,32 320,32 c6
line w_pat2 0,44 320,44 c6
line w_pat3 0,56 320,56 c6
line w_pat4 0,68 320,68 c6
dots w_dots 20,28 60,28 100,28 140,28 180,28 220,28 260,28 300,28 40,40 80,40 120,40 160,40 200,40 240,40 280,40 c6
rect door_n_frame 140,30,40,54 0
rect door_n 143,33,34,51 6
rect door_n_panel1 146,38,28,18 0
rect door_n_panel2 146,60,28,20 0
ellipse door_n_knob 173,62,2,2 14
poly door_w_frame 30,20 48,26 48,96 30,108 0
poly door_w 32,23 46,28 46,94 32,104 6
rect door_w_knob 43,62,3,3 14
poly door_e_frame 272,26 290,20 290,108 272,96 0
poly door_e 274,28 288,23 288,104 274,94 6
rect door_e_knob 275,62,3,3 14
rect photo1_f 66,38,22,28 0
rect photo1_m 68,40,18,24 15
rect photo1_s 70,42,14,12 9
poly photo1_g 70,54 78,48 84,54 2
rect photo2_f 98,42,26,20 0
rect photo2_m 100,44,22,16 15
rect photo2_s 102,46,18,7 12
rect photo2_g 102,53,18,7 14
rect photo3_f 196,40,24,24 0
rect photo3_m 198,42,20,20 15
poly photo3_hill 198,58 208,48 218,58 6
ellipse photo3_sun 204,46,3,3 14
rect photo4_f 230,36,22,30 0
rect photo4_m 232,38,18,26 15
rect photo4_sky 234,40,14,12 9
rect photo4_sea 234,52,14,10 1
rect photo4_sand 234,60,14,2 14
rect w_skirting_l 0,80,140,4 0
rect w_skirting_r 180,80,140,4 0
rect ceiling_lamp 156,12,8,5 14
poly lamp_glow 152,17 168,17 174,30 146,30 mix:14,6@0.5
line f_plank1 0,94 85,94 c0
line f_plank2 235,94 320,94 c0
line f_plank3 0,114 70,114 c0
line f_plank4 250,114 320,114 c0`,
    cycles: [],
    overlays: []
  },
  parents_bedroom: {
    version: 1,
    shot: "noon; a bright master bedroom with sash windows, lace curtains, and a quilt-covered bed; tall {wardrobe} against the back wall, hallway exit east; moves: nothing",
    draw: `rect bg 0,0,320,136 6
rect wall_top 0,0,320,80 14
rect floor_band1 0,80,320,18 6
rect floor_band2 0,98,320,18 4
rect floor_band3 0,116,320,20 6
line baseboard 0,80 320,80 c0
line floor_line1 0,98 320,98 c0
line floor_line2 0,116 320,116 c0
rect win_l 30,12,40,64 9
rect win_l_sky 32,14,36,60 11
rect win_r 90,12,40,64 9
rect win_r_sky 92,14,36,60 11
line sash_l1 32,44 68,44 c15
line sash_l2 50,14 50,74 c15
line sash_r1 92,44 128,44 c15
line sash_r2 110,14 110,74 c15
poly curtain_l1 26,10 40,10 36,76 26,76 15
poly curtain_l2 72,10 60,10 64,76 74,76 15
poly curtain_r1 86,10 100,10 96,76 86,76 15
poly curtain_r2 132,10 120,10 124,76 134,76 15
poly sun_patch 35,80 135,80 160,136 10,136 mix:14,6@0.5
rect door_e 290,24,30,90 0
rect door_frame 286,20,4,96 6
rect door_top 286,20,34,4 6
rect bed_back 16,84,80,30 6
rect bed_mattress 18,74,76,14 15
rect bed_quilt 16,80,78,36 10
rect bed_quilt_fold 16,78,78,6 2
rect pillow_l 22,70,28,10 15
rect pillow_r 56,70,28,10 15
rect headboard 14,50,82,26 6
rect headboard_trim 14,48,82,4 14
line quilt_pat1 16,92 94,92 c14
line quilt_pat2 16,104 94,104 c14
line quilt_pat3 36,80 36,116 c14
line quilt_pat4 60,80 60,116 c14
line quilt_pat5 80,80 80,116 c14
rect rug 110,92,90,38 2
rect rug_inner 114,96,82,30 10
rect wardrobe_open 160,16,64,80 0
rect wardrobe_open_top 156,12,72,6 6
rect wardrobe_open_side_l 156,18,6,78 4
rect wardrobe_open_back 162,18,60,76 4
rect wardrobe_open_shelf 162,45,60,4 6
line wardrobe_open_rail 164,28 220,28 c7
poly wardrobe_open_door_l 160,18 144,24 144,98 160,94 6
poly wardrobe_open_door_r 222,18 238,24 238,98 222,94 6
rect wardrobe 156,16,68,80 4
rect wardrobe_top 154,12,72,6 6
rect wardrobe_panel_l 160,22,26,32 6
rect wardrobe_panel_r 194,22,26,32 6
rect wardrobe_panel_lb 160,58,26,32 6
rect wardrobe_panel_rb 194,58,26,32 6
line wardrobe_divide 190,18 190,96 c0
rect wardrobe_knob_l 186,56,2,4 14
rect wardrobe_knob_r 192,56,2,4 14
rect plant_stand 250,68,18,34 6
ellipse pot 259,66,8,5 4
ellipse leaves1 259,58,12,8 2
ellipse leaves2 259,56,9,6 10`,
    cycles: [],
    overlays: [{ object: "ribbon_spool", at: [175, 104] }]
  },
  guest_room: {
    version: 1,
    shot: "pinklobby; tidy guest room with {brass bed}, quilted throw, bedside table, open door west to hallway, and an ornate {music box}; moves: nothing",
    draw: `rect bg 0,0,320,136 13
rect wall_shade 0,0,320,70 13
rect wall_stripe_1 0,0,320,8 6
rect wall_stripe_2 0,68,320,2 6
line wall_pan_1 30,12 30,66 c6
line wall_pan_2 90,12 90,66 c6
line wall_pan_3 160,12 160,66 c6
line wall_pan_4 230,12 230,66 c6
line wall_pan_5 300,12 300,66 c6
rect floor_base 0,70,320,66 6
rect floor_band_1 0,70,320,12 8
rect floor_band_2 0,82,320,16 6
rect floor_band_3 0,98,320,18 6
rect floor_band_4 0,116,320,20 8
line floor_plank_1 40,70 20,136 c0
line floor_plank_2 100,70 85,136 c0
line floor_plank_3 180,70 175,136 c0
line floor_plank_4 260,70 270,136 c0
rect door_frame 0,14,36,88 8
rect door_hole 0,18,32,84 0
rect hall_wall 0,22,18,78 7
rect rug_base 110,90,190,42 7
rect rug_inner 114,93,182,36 8
rect rug_pat_1 120,96,170,30 13
rect bed_head_frame 150,28,120,54 14 e0
rect bed_head_inner 154,32,112,46 6
line bed_bar_1 164,32 164,78 c14
line bed_bar_2 178,32 178,78 c14
line bed_bar_3 192,32 192,78 c14
line bed_bar_4 206,32 206,78 c14
line bed_bar_5 220,32 220,78 c14
line bed_bar_6 234,32 234,78 c14
line bed_bar_7 248,32 248,78 c14
line bed_bar_8 256,32 256,78 c14
rect bed_base 140,68,140,40 7
rect bed_mattress 142,66,136,18 15
rect bed_quilt 140,78,140,28 7
rect bed_quilt_dark 140,94,140,12 8
line quilt_p1 150,78 270,106 c13
line quilt_p2 180,78 280,102 c13
line quilt_p3 210,78 280,94 c13
line quilt_p4 270,78 150,106 c13
line quilt_p5 240,78 140,102 c13
line quilt_p6 210,78 140,94 c13
rect bed_pillow_1 160,62,36,14 15 e7
rect bed_pillow_2 214,62,36,14 15 e7
rect bed_foot_post_l 138,62,6,48 14 e0
rect bed_foot_post_r 278,62,6,48 14 e0
rect bed_foot_rail 140,88,140,4 14 e0
line bed_foot_bar_1 160,88 160,108 c14
line bed_foot_bar_2 184,88 184,108 c14
line bed_foot_bar_3 208,88 208,108 c14
line bed_foot_bar_4 232,88 232,108 c14
line bed_foot_bar_5 256,88 256,108 c14
rect bed_knob_l 137,58,8,5 14
rect bed_knob_r 277,58,8,5 14
rect table_top 74,78,44,6 6 e0
rect table_leg_l 76,84,4,32 6 e0
rect table_leg_r 112,84,4,32 6 e0
rect table_shelf 78,102,36,4 6
rect lamp_base 100,74,12,4 14
rect lamp_stem 105,62,2,12 14
poly lamp_shade 96,62 116,62 120,48 92,48 15 e8
rect music_box 78,70,16,9 14 e0
rect music_box_top 79,68,14,3 6
rect music_box_open 78,72,16,7 14 e0
rect music_box_open_in 80,73,12,5 0
poly music_box_open_lid 78,72 94,72 90,60 74,60 6 e0
rect music_box_open_mech 83,74,6,3 14
rect art_frame 200,20,30,22 6 e0
rect art_canvas 203,23,24,16 13
rect art_sun 216,28,6,6 14`,
    cycles: [],
    overlays: [{ object: "ceremony_rings", at: [80, 94] }]
  },
  landing: {
    version: 1,
    shot: "lamplight: polished oak {landing} with a tall antique grandfather {clock}, stairs leading down and an arched {hallway} north; moves: clock_glint",
    draw: `rect bg 0,0,320,136 6
rect wall_upper 0,0,320,62 14
rect wainscot_base 0,62,320,4 6
rect wainscot 0,66,320,30 4
line wainscot_line1 0,66 320,66 c0
line wainscot_line2 0,96 320,96 c0
rect panel1 20,70,36,22 6 e0
rect panel2 66,70,36,22 6 e0
rect panel3 218,70,36,22 6 e0
rect panel4 264,70,36,22 6 e0
poly arch_shadow 118,10 202,10 202,96 118,96 0
poly arch_top 120,12 200,12 200,96 120,96 6
rect hall_dark 126,26,68,70 0
rect hall_floor 126,80,68,16 6
rect hall_runner 144,80,32,16 4
poly hall_arch_curve 126,26 160,14 194,26 194,32 160,20 126,32 14
rect floor_top 0,96,320,8 6
rect floor_mid 0,104,320,14 6
line floor_seam1 0,104 320,104 c0
line floor_seam2 0,118 320,118 c0
rect floor_bot 0,118,320,18 4
rect stair_drop 0,102,70,34 0
poly stair_tread1 0,104 64,104 56,112 0,112 6 e0
poly stair_tread2 0,114 54,114 44,124 0,124 6 e0
poly stair_tread3 0,126 42,126 30,136 0,136 6 e0
rect rail_post1 64,80,8,36 6 e0
rect rail_cap1 62,76,12,4 14 e0
rect rail_post2 42,96,8,36 6 e0
rect rail_cap2 40,92,12,4 14 e0
line banister_top 10,72 68,78 c14
line banister_bot 10,76 68,82 c0
rect rug_base 110,102,100,30 4 e0
rect rug_inner 118,106,84,22 14 e4
rect rug_centre 132,110,56,14 4
rect sconce_base_l 94,36,6,10 0
rect sconce_cup_l 92,34,10,4 14
ellipse sconce_glow_l 97,32,5,6 14
rect sconce_base_r 220,36,6,10 0
rect sconce_cup_r 218,34,10,4 14
ellipse sconce_glow_r 223,32,5,6 14
rect clock_shadow 224,20,28,82 0
rect clock_base 226,78,24,22 6 e0
rect clock_waist 228,38,20,40 6 e0
rect clock_hood 224,14,28,24 6 e0
poly clock_pediment 224,14 238,8 252,14 6 e0
ellipse clock_finial 238,6,3,3 14
rect clock_dial_bg 228,18,20,18 14 e0
ellipse clock_dial 238,27,7,7 15 e0
line clock_hands 238,27 238,23 c0
line clock_hands2 238,27 241,27 c0
rect clock_glass 232,44,12,30 0 e6
line clock_rod 238,44 238,60 c14
ellipse clock_pendulum 238,62,4,4 14 e0
dots clock_glint 238,62 238,27 c15
rect frame1 80,24,16,24 6 e0
rect art1 82,26,12,20 14
rect frame2 40,28,20,20 6 e0
rect art2 42,30,16,16 4`,
    cycles: [{ name: "clock_glint", areas: ["clock_glint"], colors: [15, 14], style: "pingpong", ms: 800 }],
    overlays: []
  },
  foyer: {
    version: 1,
    shot: "noon: bright sunny foyer with tall garden {windows}, central staircase leading up, archways east and west, polished tile floor, and a cellar {gate} in the corner; moves: nothing",
    draw: `rect sky_out 110,12,100,56 9
rect garden_out 110,48,100,20 2
rect bush_l 112,52,24,16 10
rect bush_r 184,52,24,16 10
rect wall_back 0,0,320,80 14
rect wall_shade 0,0,320,12 6
rect arch_west 0,18,42,70 6
rect arch_west_in 0,24,36,64 8
rect arch_east 278,18,42,70 6
rect arch_east_in 284,24,36,64 8
rect win_l 118,14,36,54 mix:11,15@0.5 e6
rect win_r 166,14,36,54 mix:11,15@0.5 e6
line win_mull_l1 136,14 136,68 c6
line win_mull_l2 118,40 154,40 c6
line win_mull_r1 184,14 184,68 c6
line win_mull_r2 166,40 202,40 c6
poly stair_wall 88,44 116,16 204,16 232,44 6
rect stair_top 130,16,60,12 8
poly stair_step1 126,28 194,28 198,34 122,34 6
poly stair_step2 122,34 198,34 202,40 118,40 14
poly stair_step3 118,40 202,40 206,46 114,46 6
poly stair_step4 114,46 206,46 210,52 110,52 14
poly stair_step5 110,52 210,52 216,60 104,60 6
poly stair_step6 104,60 216,60 222,68 98,68 14
poly stair_step7 98,68 222,68 228,78 92,78 6
line banister_l 88,38 126,14 c0
line banister_r 232,38 194,14 c0
line ban_post_l 88,38 88,78 c0
line ban_post_r 232,38 232,78 c0
rect ban_top_l 86,34,5,5 6 e0
rect ban_top_r 229,34,5,5 6 e0
rect floor_base 0,78,320,58 6
rect floor_band1 0,80,320,12 14
rect floor_band2 0,92,320,16 6
rect floor_band3 0,108,320,28 14
poly sun_patch 108,78 212,78 260,136 60,136 15
line tile_grid1 0,92 320,92 c8
line tile_grid2 0,108 320,108 c8
line tile_diag1 20,78 0,118 c8
line tile_diag2 60,78 10,136 c8
line tile_diag3 110,78 70,136 c8
line tile_diag4 160,78 130,136 c8
line tile_diag5 210,78 190,136 c8
line tile_diag6 260,78 250,136 c8
line tile_diag7 300,78 310,136 c8
rect corner_hatch 46,74,36,30 0
poly hatch_rim 44,72 84,72 86,104 42,104 8 e0
rect cellar_gate 46,74,36,28 8 e0
line cellar_gate_b1 52,74 52,102 c0
line cellar_gate_b2 58,74 58,102 c0
line cellar_gate_b3 64,74 64,102 c0
line cellar_gate_b4 70,74 70,102 c0
line cellar_gate_b5 76,74 76,102 c0
line cellar_gate_cross 46,88 82,88 c0
rect cellar_gate_open_hole 46,74,36,28 0
poly cellar_gate_open_door 44,68 44,102 30,96 30,62 8 e0
line cellar_gate_open_b1 34,64 34,98 c0
line cellar_gate_open_b2 38,65 38,100 c0
line cellar_gate_open_b3 41,67 41,101 c0
rect table_side 246,82,24,18 6 e0
rect table_top 244,80,28,4 14 e6
poly vase 254,72 262,72 260,80 256,80 11 e0
rect flower1 254,68,3,4 12
rect flower2 259,67,3,4 14
rect flower3 257,65,3,3 15
rect plant_pot 26,86,14,16 6 e0
ellipse plant_bush 33,80,10,8 10 e2
rect baseboard_l 0,76,44,4 6
rect baseboard_r 276,76,44,4 6`,
    cycles: [],
    overlays: []
  },
  living_room: {
    version: 1,
    shot: "lamplight: a cozy 2060s living room with stone {fireplace}, armchairs, archways east to {foyer} and west to {sunroom}, with {clara} and {script binder}; moves: fireplace flame tips",
    draw: `rect bg_wall 0,0,320,86 6
rect ceiling_beam 0,0,320,10 0
rect beam_side 0,10,320,4 6
line beam_divs 60,0 60,10 120,0 120,10 180,0 180,10 240,0 240,10 c0
poly arch_w 0,16 36,16 48,28 48,86 0,86 0
poly arch_w_inner 0,20 32,20 42,30 42,86 0,86 9
poly arch_e 272,28 284,16 320,16 320,86 272,86 0
poly arch_e_inner 278,30 288,20 320,20 320,86 278,86 1
rect floor_band3 0,86,320,14 6
rect floor_band2 0,100,320,16 4
rect floor_band1 0,116,320,20 6
line floor_planks 0,86 320,86 0,100 320,100 0,116 320,116 c0
line plank_v1 40,86 40,100 110,86 110,100 210,86 210,100 280,86 280,100 c0
line plank_v2 75,100 75,116 160,100 160,116 245,100 245,116 c0
line plank_v3 30,116 30,136 120,116 120,136 210,116 210,136 290,116 290,136 c0
ellipse rug_shadow 160,112,76,21 0
ellipse rug_base 160,110,74,20 4
ellipse rug_inner 160,110,60,15 14
ellipse rug_center 160,110,44,10 6
rect fireplace_body 124,24,72,62 8
rect fireplace_mantel 118,20,84,6 6
rect fireplace_mantel_top 116,18,88,3 14
rect fireplace_hearth 116,84,88,6 0
rect fireplace_opening 138,44,44,40 0
line stone_lines1 124,30 196,30 124,38 196,38 124,44 138,44 182,44 196,44 c0
line stone_lines2 124,54 138,54 182,54 196,54 124,64 138,64 182,64 196,64 c0
line stone_lines3 124,74 138,74 182,74 196,74 c0
line stone_vert1 144,24 144,30 176,24 176,30 132,30 132,38 160,30 160,38 188,30 188,38 c0
line stone_vert2 130,38 130,44 190,38 190,44 132,54 132,64 188,54 188,64 c0
line stone_vert3 130,64 130,74 190,64 190,74 134,74 134,84 186,74 186,84 c0
rect fire_log 146,78,28,6 6
poly fire_body 148,80 172,80 168,62 160,56 152,62 4
poly fire_core 152,80 168,80 164,66 160,60 156,66 14
rect fire_tip1 158,54,4,4 12
rect fire_tip2 162,56,3,3 0
rect gold_frame 144,2,32,16 14
rect gold_canvas 146,4,28,12 1
poly gold_mountain 146,14 156,7 166,14 6
poly gold_sun 164,6 168,6 168,10 164,10 14
rect table_shadow 144,116,32,10 0
rect table_top 142,102,36,6 6
rect table_top_hi 142,102,36,2 14
rect table_leg_l 146,108,4,12 0
rect table_leg_r 170,108,4,12 0
poly script_binder 154,98 166,98 168,102 152,102 15
line binder_spine 160,98 160,102 c4
rect chair_l_shadow 66,116,42,12 0
rect chair_l_back 70,68,34,32 4
rect chair_l_back_top 70,66,34,4 6
rect chair_l_cushion 72,94,30,12 14
rect chair_l_arm_l 64,78,10,24 6
rect chair_l_arm_r 100,78,10,24 6
rect chair_l_leg_l 66,108,4,8 0
rect chair_l_leg_r 104,108,4,8 0
rect chair_r_shadow 212,116,42,12 0
rect chair_r_back 216,68,34,32 4
rect chair_r_back_top 216,66,34,4 6
rect chair_r_cushion 218,94,30,12 14
rect chair_r_arm_l 210,78,10,24 6
rect chair_r_arm_r 246,78,10,24 6
rect chair_r_leg_l 212,108,4,8 0
rect chair_r_leg_r 250,108,4,8 0
rect clara_shadow 224,102,18,6 0
poly clara_skirt 224,84 242,84 246,102 220,102 1
rect clara_torso 226,68,14,18 14
rect clara_arm_l 222,70,5,16 14
rect clara_arm_r 239,70,5,16 14
ellipse clara_head 233,60,5,6 6
rect clara_hair 228,54,10,6 0
rect lamp_base 48,96,12,4 0
rect lamp_pole 53,46,2,50 8
poly lamp_shade 44,46 64,46 58,32 50,32 14
poly lamp_glow 40,46 68,46 76,96 32,96 mix:14,6@0.5
rect plant_pot 264,92,12,12 4
poly plant_leaf1 270,92 260,80 266,78 2
poly plant_leaf2 270,92 280,82 274,78 2
poly plant_leaf3 270,92 270,72 274,72 10`,
    cycles: [
      {
        name: "fire_flicker",
        areas: ["fire_tip1", "fire_tip2"],
        colors: [12, 0],
        style: "flicker",
        ms: [500, 1400]
      }
    ],
    overlays: []
  },
  sunroom: {
    version: 1,
    shot: "forest; a bright sunlit sunroom with tall glass panes looking out onto garden greenery, with {wicker chairs}, a {glass-topped table}, and a {glass display case}; moves: nothing",
    draw: `rect sky 0,0,320,50 9
rect lawn_far 0,50,320,20 10
rect garden_mid 0,60,320,20 2
rect lawn_near 0,72,320,18 10
line garden_hedge 0,64 320,64 c2
rect sun_patch 80,72,160,18 14
rect floor_base 0,80,320,56 6
rect floor_tile1 0,86,320,10 6 e0
rect floor_tile2 0,96,320,14 6 e0
rect floor_tile3 0,110,320,26 6 e0
rect sun_floor1 70,86,180,10 14 e6
rect sun_floor2 60,96,200,14 14 e6
rect sun_floor3 50,110,220,26 14 e6
rect frame_top 0,0,320,12 8 e0
rect frame_l 0,0,16,90 8 e0
rect frame_r 304,0,16,90 8 e0
rect pillar_1 76,0,10,90 8 e0
rect pillar_2 155,0,10,90 8 e0
rect pillar_3 234,0,10,90 8 e0
rect glass_pane1 16,12,60,70 mix:9,11@0.5
rect glass_pane2 86,12,69,70 mix:9,11@0.5
rect glass_pane3 165,12,69,70 mix:9,11@0.5
rect glass_pane4 244,12,60,70 mix:9,11@0.5
line glass_glint1 24,18 40,34 c15
line glass_glint2 96,18 116,38 c15
line glass_glint3 175,18 195,38 c15
line glass_glint4 254,18 270,34 c15
rect living_arch 292,30,28,60 0
rect living_glow 296,36,24,54 14
rect door_frame_s 0,80,320,6 0
rect plant_pot_l 22,70,16,18 4 e0
rect plant_foliage_l 18,52,24,20 2 e0
rect plant_pot_r 282,70,16,18 4 e0
rect plant_foliage_r 278,52,24,20 2 e0
rect glass_case 40,48,26,44 7 e0
rect glass_case_pane 42,50,22,40 11 e8
rect glass_case_shelf 42,70,22,2 15
rect glass_case_open 40,48,26,44 7 e0
rect glass_case_open_pane 42,50,22,40 0 e8
rect glass_case_open_door 20,48,22,44 11 e7
rect glass_case_open_shelf 42,70,22,2 15
rect chair_l_back 100,76,16,24 6 e0
rect chair_l_seat 100,92,18,8 14 e0
rect chair_l_leg1 102,100,3,14 6
rect chair_l_leg2 114,100,3,14 6
rect chair_r_back 204,76,16,24 6 e0
rect chair_r_seat 202,92,18,8 14 e0
rect chair_r_leg1 204,100,3,14 6
rect chair_r_leg2 216,100,3,14 6
rect table_shadow 124,118,72,12 0
rect table_leg_l 132,96,4,24 8 e0
rect table_leg_r 184,96,4,24 8 e0
rect table_base 126,94,68,4 8 e0
rect table_top 120,90,80,6 11 e15
line table_edge 120,96 200,96 c0
line table_shine 128,92 192,92 c15
rect vase 156,80,8,10 15 e0
rect flower 154,74,12,6 12 e0`,
    cycles: [],
    overlays: [{ object: "ceremonial_flag", at: [45, 56] }]
  },
  patio: {
    version: 1,
    shot: "noon; flagstone terrace with {chairs} set for guests outside the glass-panelled {doors} leading to the house, overlooking green {lawn}; moves: nothing",
    draw: `rect sky 0,0,320,38 9
rect sky_bright 0,26,320,12 11
rect house_wall 0,0,320,44 6
rect sunroom_frame 50,0,220,42 7
rect sunroom_glass_l 56,4,48,34 11
rect sunroom_glass_m 110,4,100,34 15
rect sunroom_glass_r 216,4,48,34 11
line frame_grid_1 56,16 264,16 c7
line frame_grid_2 56,28 264,28 c7
line frame_v1 80,4 80,38 c7
line frame_v2 135,4 135,38 c7
line frame_v3 160,4 160,38 c7
line frame_v4 185,4 185,38 c7
line frame_v5 240,4 240,38 c7
rect roof_trim 44,40,232,4 8
rect terrace_wall_l 0,42,50,14 8
rect terrace_wall_r 270,42,50,14 8
rect lawn_far 0,44,320,16 2
rect lawn_mid 0,60,320,12 10
rect patio_base 20,68,280,68 7
rect patio_step 0,72,320,64 8
poly flagstone_1 24,74 76,74 72,90 20,90 7 e8
poly flagstone_2 78,74 136,74 132,90 74,90 15 e8
poly flagstone_3 138,74 196,74 194,90 134,90 7 e8
poly flagstone_4 198,74 256,74 252,90 196,90 15 e8
poly flagstone_5 258,74 296,74 294,90 254,90 7 e8
poly flagstone_6 16,92 68,92 64,112 10,112 15 e8
poly flagstone_7 70,92 144,92 140,112 66,112 7 e8
poly flagstone_8 146,92 220,92 216,112 142,112 15 e8
poly flagstone_9 222,92 304,92 300,112 218,112 7 e8
poly flagstone_10 8,114 86,114 80,135 0,135 7 e8
poly flagstone_11 88,114 176,114 170,135 82,135 15 e8
poly flagstone_12 178,114 266,114 260,135 172,135 7 e8
poly flagstone_13 268,114 319,114 319,135 262,135 15 e8
rect planter_l 28,52,18,18 6 e0
rect planter_r 274,52,18,18 6 e0
ellipse bush_l 37,48,10,10 2 e10
ellipse bush_r 283,48,10,10 2 e10
rect chair_sh_1 60,86,16,3 0
rect chair_back_1 62,64,12,12 15 e8
rect chair_seat_1 60,76,16,4 15 e8
line chair_leg_1a 62,80 60,88 c7
line chair_leg_1b 74,80 76,88 c7
rect chair_sh_2 90,86,16,3 0
rect chair_back_2 92,64,12,12 15 e8
rect chair_seat_2 90,76,16,4 15 e8
line chair_leg_2a 92,80 90,88 c7
line chair_leg_2b 104,80 106,88 c7
rect chair_sh_3 214,86,16,3 0
rect chair_back_3 216,64,12,12 15 e8
rect chair_seat_3 214,76,16,4 15 e8
line chair_leg_3a 216,80 214,88 c7
line chair_leg_3b 228,80 230,88 c7
rect chair_sh_4 244,86,16,3 0
rect chair_back_4 246,64,12,12 15 e8
rect chair_seat_4 244,76,16,4 15 e8
line chair_leg_4a 246,80 244,88 c7
line chair_leg_4b 258,80 260,88 c7
rect chair_sh_5 50,110,20,4 0
rect chair_back_5 52,82,16,16 15 e8
rect chair_seat_5 50,98,20,5 15 e8
line chair_leg_5a 52,103 48,113 c7
line chair_leg_5b 68,103 72,113 c7
rect chair_sh_6 86,110,20,4 0
rect chair_back_6 88,82,16,16 15 e8
rect chair_seat_6 86,98,20,5 15 e8
line chair_leg_6a 88,103 84,113 c7
line chair_leg_6b 104,103 108,113 c7
rect chair_sh_7 214,110,20,4 0
rect chair_back_7 216,82,16,16 15 e8
rect chair_seat_7 214,98,20,5 15 e8
line chair_leg_7a 216,103 212,113 c7
line chair_leg_7b 232,103 236,113 c7
rect chair_sh_8 250,110,20,4 0
rect chair_back_8 252,82,16,16 15 e8
rect chair_seat_8 250,98,20,5 15 e8
line chair_leg_8a 252,103 248,113 c7
line chair_leg_8b 268,103 272,113 c7
poly ribbon_arch 140,46 180,46 178,49 142,49 14
poly ribbon_knot 158,46 162,46 164,52 156,52 12
rect aisle_carpet 128,70,64,65 14
rect aisle_trim_l 126,70,2,65 12
rect aisle_trim_r 192,70,2,65 12`,
    cycles: [],
    overlays: []
  },
  dining_room: {
    version: 1,
    shot: "goldenhour; banquet {table} set with white {linen} and sparkling crystal {glasses} in a sunlit dining hall; arched {doorway} to the kitchen east, foyer opening west; moves: nothing.",
    draw: `rect wall_back 0,0,320,80 6
rect wall_panel_l 0,0,50,80 5
rect wall_panel_r 270,0,50,80 5
rect dado_rail 0,55,320,4 4
rect wainscot 0,59,320,25 4
line wainscot_div1 60,59 60,84 c0
line wainscot_div2 110,59 110,84 c0
line wainscot_div3 160,59 160,84 c0
line wainscot_div4 210,59 210,84 c0
line wainscot_div5 260,59 260,84 c0
rect window_arch_bg 110,8,100,44 14
poly window_arch_top 110,8 160,0 210,8 210,12 110,12 6
rect window_frame_l 110,12,6,40 6
rect window_frame_r 204,12,6,40 6
rect window_sill 106,50,108,5 4
line window_mullion_v1 143,12 143,50 c6
line window_mullion_v2 177,12 177,50 c6
line window_mullion_h 116,30 204,30 c6
rect arch_east_frame 275,18,45,66 4
rect arch_east_inner 280,24,40,60 14
poly arch_east_top 275,18 297,10 320,18 320,24 280,24 4
rect opening_west 0,20,35,64 5
rect opening_west_frame 35,16,6,68 4
poly floor_band1 0,80 320,80 320,95 0,95 5
poly floor_band2 0,95 320,95 320,115 0,115 6
poly floor_band3 0,115 320,115 320,135 0,135 4
line floor_plank1 40,80 10,135 c0
line floor_plank2 100,80 80,135 c0
line floor_plank3 160,80 160,135 c0
line floor_plank4 220,80 240,135 c0
line floor_plank5 280,80 310,135 c0
poly sun_patch 115,80 205,80 240,135 80,135 12
poly table_shadow 50,118 270,118 285,128 35,128 0
poly chair_b1 85,50 100,50 100,75 85,75 4
poly chair_b2 145,50 160,50 160,75 4
poly chair_b3 205,50 220,50 220,75 4
poly chair_top1 85,46 100,46 100,50 85,50 6
poly chair_top2 145,46 160,46 160,50 6
poly chair_top3 205,46 220,46 220,50 6
poly table_top 55,68 265,68 280,102 40,102 6 e0
poly table_cloth_top 60,68 260,68 275,98 45,98 15
poly cloth_drape_front 45,98 275,98 275,116 45,116 15 e12
poly cloth_drape_l 40,102 45,98 45,116 40,112 12
poly cloth_drape_r 265,68 280,102 275,116 260,68 12
rect table_leg_l 46,116,8,16 6 e0
rect table_leg_r 266,116,8,16 6 e0
poly table_runner 130,68 190,68 198,116 122,116 14
rect centerpiece_base 150,78,20,4 6
ellipse centerpiece_vase 160,74,6,5 12
poly flower1 154,67 158,63 162,67 158,70 14
poly flower2 162,68 166,64 170,68 166,71 14
line stem1 158,70 160,74 c4
line stem2 166,71 160,74 c4
rect candelabra_l 95,70,2,12 14
line arm_l1 91,74 99,74 c14
rect candelabra_r 225,70,2,12 14
line arm_r1 221,74 229,74 c14
ellipse flame_l 96,67,2,3 12
ellipse flame_r 226,67,2,3 12
poly glass_1 75,76 81,76 80,84 76,84 15
poly glass_2 115,76 121,76 120,84 116,84 15
poly glass_3 200,76 206,76 205,84 201,84 15
poly glass_4 240,76 246,76 245,84 241,84 15
rect plate_1 72,85,14,4 15 e12
rect plate_2 112,85,14,4 15 e12
rect plate_3 194,85,14,4 15 e12
rect plate_4 234,85,14,4 15 e12
poly chair_f1 75,98 95,98 92,130 72,130 4 e0
rect chair_seat_f1 70,98,25,6 6
poly chair_f2 225,98 245,98 248,130 228,130 4 e0
rect chair_seat_f2 225,98,25,6 6
dots table_sparkles 77,77 117,77 202,77 242,77 160,65 c15`,
    cycles: [],
    overlays: [{ object: "iron_key", at: [152, 90] }]
  },
  kitchen: {
    version: 1,
    shot: "cafe; a bright warm kitchen with copper pans above a center island and freshly baked bread; {island}, {pans}, {bread}, {window}, {doorway}; moves: glints",
    draw: `rect back_wall 0,0,320,80 14
rect floor_band_0 0,80,320,16 6
rect floor_band_1 0,96,320,18 4
rect floor_band_2 0,114,320,22 4
line floor_tiles_0 0,96 320,96 c0
line floor_tiles_1 0,114 320,114 c0
line floor_grout_1 40,80 20,136 c0
line floor_grout_2 100,80 80,136 c0
line floor_grout_3 160,80 150,136 c0
line floor_grout_4 220,80 230,136 c0
line floor_grout_5 280,80 295,136 c0
rect wall_tiles_lo 0,55,320,25 7
line tile_grid_h1 0,63 320,63 c8
line tile_grid_h2 0,71 320,71 c8
line tile_grid_v1 30,55 30,80 c8
line tile_grid_v2 70,55 70,80 c8
line tile_grid_v3 110,55 110,80 c8
line tile_grid_v4 150,55 150,80 c8
line tile_grid_v5 190,55 190,80 c8
line tile_grid_v6 230,55 230,80 c8
line tile_grid_v7 270,55 270,80 c8
rect west_arch 0,20,38,70 6
rect west_inner 0,24,34,66 0
rect window_frame 120,8,80,42 6
rect window_pane_l 124,12,34,34 11
rect window_pane_r 162,12,34,34 11
rect window_sill 116,50,88,4 15
rect island_base 105,75,110,38 6
rect island_base_shadow 105,108,110,5 0
rect island_top 95,68,130,10 15
rect island_top_lip 95,76,130,3 7
rect bread_board 135,66,50,5 6
ellipse loaf_1 148,64,10,6 6
ellipse loaf_1_top 148,63,8,4 14
ellipse loaf_2 168,64,12,7 6
ellipse loaf_2_top 168,63,10,5 14
line rack_rail 110,18 100,0 c8
line rack_rail_r 210,18 220,0 c8
rect rack_bar 96,18,128,3 8
line pan_hook_1 110,21 110,26 c8
line pan_hook_2 135,21 135,26 c8
line pan_hook_3 160,21 160,26 c8
line pan_hook_4 185,21 185,26 c8
line pan_hook_5 210,21 210,26 c8
ellipse pan_1 110,33,9,7 6
ellipse pan_1_inner 110,33,7,5 14
ellipse pan_2 135,32,8,6 6
ellipse pan_2_inner 135,32,6,4 14
ellipse pan_3 160,35,11,8 6
ellipse pan_3_inner 160,35,9,6 14
ellipse pan_4 185,32,8,6 6
ellipse pan_4_inner 185,32,6,4 14
ellipse pan_5 210,33,9,7 6
ellipse pan_5_inner 210,33,7,5 14
rect cupb_l 42,28,40,46 6
rect cupb_l_door 44,30,36,42 14
line cupb_l_knob 74,51 76,51 c0
rect cupb_r 238,28,40,46 6
rect cupb_r_door 240,30,36,42 14
line cupb_r_knob 244,51 246,51 c0
rect pantry_frame 285,35,35,65 6
rect pantry_dark 290,40,30,60 0
dots glint_pans 108,31 158,33 208,31 c15`,
    cycles: [
      {
        name: "copper_glints",
        areas: ["glint_pans"],
        colors: [15, 14, 6],
        style: "pingpong",
        scatter: true,
        ms: 400
      }
    ],
    overlays: []
  },
  pantry: {
    version: 1,
    shot: "cafe; pantry with wooden {shelves} packed with jars and supplies, looking north through the open doorway to the bright {kitchen}; moves: nothing",
    draw: `rect back_wall 0,0,320,136 6
rect ceiling 0,0,320,20 8
rect doorway_frame 104,16,112,96 0
rect kitchen_bg 110,22,100,90 14
rect kitchen_floor 110,88,100,24 4
line kitchen_tile1 110,96 210,96 c0
line kitchen_tile2 110,104 210,104 c0
rect kitchen_counter 170,60,40,28 7 e0
rect kitchen_window 130,30,30,30 15 e0
line kitchen_win_v 145,30 145,60 c0
line kitchen_win_h 130,45 160,45 c0
rect floor_band1 0,112,320,8 6
rect floor_band2 0,120,320,8 4
rect floor_band3 0,128,320,8 0
line floor_plank1 60,112 40,136 c0
line floor_plank2 130,112 120,136 c0
line floor_plank3 200,112 210,136 c0
line floor_plank4 260,112 280,136 c0
poly left_wall 0,0 104,16 104,112 0,112 6
poly right_wall 216,16 320,0 320,112 216,112 6
poly l_shelf_top1 0,30 100,38 100,42 0,34 14 e0
rect l_shelf_front1 0,34,100,4 6
poly l_shelf_top2 0,56 100,62 100,66 0,60 14 e0
rect l_shelf_front2 0,60,100,4 6
poly l_shelf_top3 0,82 100,86 100,90 0,86 14 e0
rect l_shelf_front3 0,86,100,4 6
poly r_shelf_top1 220,38 320,30 320,34 220,42 14 e0
rect r_shelf_front1 220,42,100,4 6
poly r_shelf_top2 220,62 320,56 320,60 220,66 14 e0
rect r_shelf_front2 220,66,100,4 6
poly r_shelf_top3 220,86 320,82 320,86 220,90 14 e0
rect r_shelf_front3 220,90,100,4 6
rect jar_l1 15,18,10,14 4 e0
rect jar_l1_lid 16,16,8,2 7
rect jar_l2 32,20,8,12 14 e0
rect jar_l2_lid 33,18,6,2 7
rect jar_l3 46,16,12,16 4 e0
rect jar_l3_lid 47,14,10,2 15
rect jar_l4 64,22,8,10 7 e0
rect jar_l4_lid 65,20,6,2 0
rect jar_l5 78,20,10,12 14 e0
rect jar_l5_lid 79,18,8,2 6
rect jar_l6 12,42,14,16 15 e0
rect jar_l6_lid 13,40,12,2 6
rect jar_l7 34,44,10,14 4 e0
rect jar_l7_lid 35,42,8,2 7
rect jar_l8 52,46,12,12 7 e0
rect jar_l8_lid 53,44,10,2 0
rect jar_l9 72,42,10,16 14 e0
rect jar_l9_lid 73,40,8,2 6
rect box_l1 10,68,18,16 7 e0
rect box_l2 34,66,16,18 14 e0
rect jar_l10 58,70,12,14 4 e0
rect jar_l10_lid 59,68,10,2 15
rect jar_l11 76,72,10,12 7 e0
rect jar_l11_lid 77,70,8,2 0
rect jar_r1 228,24,10,12 14 e0
rect jar_r1_lid 229,22,8,2 6
rect jar_r2 244,20,12,16 4 e0
rect jar_r2_lid 245,18,10,2 15
rect box_r1 262,18,16,18 7 e0
rect jar_r3 284,20,10,14 4 e0
rect jar_r3_lid 285,18,8,2 7
rect jar_r4 300,16,14,18 14 e0
rect jar_r4_lid 301,14,12,2 6
rect jar_r5 226,48,12,12 7 e0
rect jar_r5_lid 227,46,10,2 0
rect jar_r6 244,44,10,16 4 e0
rect jar_r6_lid 245,42,8,2 15
rect jar_r7 260,46,14,14 14 e0
rect jar_r7_lid 261,44,12,2 6
rect box_r2 280,42,18,18 15 e0
rect jar_r8 304,44,10,16 4 e0
rect jar_r8_lid 305,42,8,2 7
rect jar_r9 228,70,14,14 14 e0
rect jar_r9_lid 229,68,12,2 6
rect box_r3 248,66,20,18 7 e0
rect jar_r10 274,68,12,16 4 e0
rect jar_r10_lid 275,66,10,2 15
rect jar_r11 294,70,14,14 7 e0
rect jar_r11_lid 295,68,12,2 0
rect sack_floor 18,92,24,20 14 e0
line sack_tie 26,96 34,96 c6
rect basket_floor 278,94,28,18 6 e0
line basket_weave1 280,100 304,100 c14
line basket_weave2 280,106 304,106 c14`,
    cycles: [],
    overlays: [{ object: "winding_key", at: [234, 58] }]
  },
  back_porch: {
    version: 1,
    shot: "goldenhour: covered wooden {porch} looking north through double doors into the {foyer}, potted hanging {ferns} above, steps down to the sunny {lawn} and flower beds; moves: nothing",
    draw: `rect sky 0,0,320,60 9
rect garden_bg 0,40,320,40 2
poly lawn_far 0,55 320,55 320,80 0,80 10
rect flowerbed_l 10,62,70,18 4
rect flowerbed_r 240,62,70,18 12
dots flowers_l 15,65 25,68 35,64 45,70 55,66 65,69 20,72 38,74 58,73 c14
dots flowers_r 245,66 255,70 268,64 280,68 292,65 302,72 260,75 285,74 c15
rect house_wall_l 0,0,90,110 6
rect house_wall_r 230,0,90,110 6
line wall_planks_l 0,20 90,20 c0
line wall_planks_l2 0,40 90,40 c0
line wall_planks_l3 0,60 90,60 c0
line wall_planks_l4 0,80 90,80 c0
line wall_planks_r 230,20 320,20 c0
line wall_planks_r2 230,40 320,40 c0
line wall_planks_r3 230,60 320,60 c0
line wall_planks_r4 230,80 320,80 c0
rect foyer_frame 90,15,140,85 0
rect foyer_inside 94,18,132,80 14
rect foyer_floor 94,70,132,28 6
rect foyer_rug 120,74,80,22 4
rect foyer_hall_back 130,25,60,50 12
rect foyer_lamp 155,30,10,12 15
rect door_frame_l 90,15,6,85 6 e0
rect door_frame_r 224,15,6,85 6 e0
rect door_frame_top 90,15,140,6 6 e0
poly door_ajar_l 96,21 116,25 116,92 96,98 6 e0
poly door_ajar_r 224,21 204,25 204,92 224,98 6 e0
rect door_glass_l 99,28,12,30 11
rect door_glass_r 209,28,12,30 11
rect roof_beam_top 0,0,320,16 6 e0
line roof_line 0,8 320,8 c0
rect rafter_1 40,0,12,20 6 e0
rect rafter_2 110,0,12,20 6 e0
rect rafter_3 198,0,12,20 6 e0
rect rafter_4 268,0,12,20 6 e0
rect post_l 20,0,14,115 6 e0
rect post_r 286,0,14,115 6 e0
rect post_l_base 18,105,18,12 0
rect post_r_base 284,105,18,12 0
line chain_1 50,16 50,32 c8
rect pot_1 44,32,12,8 4 e0
ellipse fern_1 50,32,16,8 2
ellipse fern_1_top 50,30,12,6 10
line chain_2 270,16 270,32 c8
rect pot_2 264,32,12,8 4 e0
ellipse fern_2 270,32,16,8 2
ellipse fern_2_top 270,30,12,6 10
rect porch_floor 0,95,320,18 6 e0
line deck_plank_1 0,101 320,101 c0
line deck_plank_2 0,107 320,107 c0
rect step_1 30,113,260,10 6 e0
line step_edge_1 30,113 290,113 c14
rect step_2 20,123,280,13 6 e0
line step_edge_2 20,123 300,123 c14
line deck_shadow 0,95 320,95 c0
rect gravel_path 110,123,100,13 14
dots gravel_specks 120,126 135,129 150,125 165,130 180,127 195,131 140,133 170,133 c6`,
    cycles: [],
    overlays: []
  },
  garden_path: {
    version: 1,
    shot: "forest; garden {path} between blooming flower beds and {lavender} leading north to the {porch}, west to the glass {greenhouse}, and east toward the {gazebo}; moves: nothing",
    draw: `rect sky 0,0,320,50 9
rect sky_horizon 0,42,320,10 11
poly hill_far 0,48 80,40 180,45 320,38 320,55 0,55 10
rect treeline 0,46,320,12 2
rect greenhouse_base 10,42,55,25 8
poly greenhouse_roof 10,42 37,28 65,42 11
line greenhouse_glaze1 10,42 37,28 c15
line greenhouse_glaze2 37,28 65,42 c15
line greenhouse_frame1 24,35 24,67 c0
line greenhouse_frame2 51,35 51,67 c0
rect greenhouse_pane1 14,46,8,16 mix:11,9@0.5
rect greenhouse_pane2 28,46,8,16 mix:11,9@0.5
rect greenhouse_pane3 42,46,8,16 mix:11,9@0.5
rect greenhouse_pane4 55,46,8,16 mix:11,9@0.5
rect porch_base 120,38,80,24 6
poly porch_roof 115,38 160,24 205,38 4
rect porch_shadow 125,44,70,18 0
rect porch_door 152,46,16,16 6
rect porch_step 140,60,40,4 7
line porch_post_l 130,38 130,60 c14
line porch_post_r 190,38 190,60 c14
rect gazebo_base 250,42,60,25 15
poly gazebo_roof 245,42 280,26 315,42 12
rect gazebo_shadow 255,45,50,20 0
line gazebo_p1 255,42 255,67 c15
line gazebo_p2 270,42 270,67 c15
line gazebo_p3 290,42 290,67 c15
line gazebo_p4 305,42 305,67 c15
rect lawn_bg 0,55,320,25 2
rect lawn_mid 0,70,320,30 10
rect lawn_fg 0,95,320,41 2
poly path_gravel 145,62 175,62 210,135 110,135 7
poly path_shade 145,62 155,62 125,135 110,135 8
dots path_pebbles 148,68 162,75 138,88 180,94 130,110 165,115 195,128 140,130 c15
dots path_dark 155,70 142,80 170,85 150,102 185,112 120,122 175,132 c0
rect bed_left_bg 0,65,130,20 2
rect bed_right_bg 190,65,130,20 2
ellipse bush_l1 30,72,25,10 10
ellipse bush_l2 75,70,30,12 2
ellipse bush_r1 240,70,30,12 2
ellipse bush_r2 290,72,25,10 10
poly lavender_l 5,78 125,78 105,110 0,110 5
poly lavender_shade_l 5,78 60,78 40,110 0,110 1
dots lav_spikes_l 15,75 25,73 35,76 50,74 65,77 80,73 95,75 105,76 c13
dots lav_buds_l 12,82 28,85 45,80 62,84 78,81 92,86 100,82 c15
poly lavender_r 195,78 315,78 320,110 215,110 5
poly lavender_shade_r 265,78 315,78 320,110 275,110 1
dots lav_spikes_r 205,75 220,73 235,76 250,74 265,77 280,73 295,75 308,76 c13
dots lav_buds_r 202,82 218,85 235,80 252,84 268,81 282,86 300,82 c15
poly bed_fg_l 0,105 100,105 70,135 0,135 6
poly bed_fg_r 220,105 320,105 320,135 250,135 6
ellipse flower_y1 25,115,8,6 14
ellipse flower_y2 60,122,10,7 14
ellipse flower_r1 40,110,7,5 12
ellipse flower_r2 75,128,9,6 12
ellipse flower_y3 260,122,10,7 14
ellipse flower_y4 295,115,8,6 14
ellipse flower_r3 245,128,9,6 12
ellipse flower_r4 280,110,7,5 12
dots flower_centers 25,115 60,122 40,110 75,128 260,122 295,115 245,128 280,110 c0
line border_l 143,62 108,135 c0
line border_r 177,62 212,135 c0`,
    cycles: [],
    overlays: []
  },
  greenhouse: {
    version: 1,
    shot: "forest: a bright humid greenhouse interior with glass arches, hanging {ferns}, seedling {trays}, potted orchids, and a flourishing {rose bush}; moves: nothing.",
    draw: `rect glass_back 0,0,320,80 10
rect sky_pane 0,0,320,40 14
poly glass_angle_l 0,0 160,0 160,40 0,60 14
poly glass_angle_r 160,0 320,0 320,60 160,40 10
line frame_arch_l 0,30 160,10 c0
line frame_arch_r 160,10 320,30 c0
line frame_rib1 80,0 80,50 c0
line frame_rib2 160,0 160,70 c0
line frame_rib3 240,0 240,50 c0
line frame_diag1 0,10 80,45 c0
line frame_diag2 80,45 160,30 c0
line frame_diag3 160,30 240,45 c0
line frame_diag4 240,45 320,10 c0
rect glass_wall_mid 0,40,320,40 2
rect foliage_bg_l 0,35,120,45 0
rect foliage_bg_r 200,35,120,45 0
ellipse bg_bush_1 40,55,35,20 2
ellipse bg_bush_2 85,50,30,18 10
ellipse bg_bush_3 235,50,30,18 2
ellipse bg_bush_4 280,55,35,20 10
rect door_frame_east 280,30,40,80 0
rect door_pane_east 284,34,36,76 14
line door_mullion_e 302,34 302,110 c0
rect floor_band1 0,80,320,15 0
rect floor_band2 0,95,320,18 2
rect floor_band3 0,113,320,23 6
line tile_grid_1 0,95 320,95 c0
line tile_grid_2 0,113 320,113 c0
line tile_vert_1 50,80 30,136 c0
line tile_vert_2 110,80 90,136 c0
line tile_vert_3 160,80 160,136 c0
line tile_vert_4 210,80 230,136 c0
line tile_vert_5 270,80 290,136 c0
line floor_grain1 130,122 150,122 c0
line floor_grain2 180,128 205,128 c0
line floor_grain3 70,105 85,105 c0
line floor_grain4 235,103 250,103 c0
rect table_top_l 10,75,70,8 6 e0
rect table_leg_l1 14,83,4,35 0
rect table_leg_l2 74,83,4,35 0
rect tray_1 15,70,28,6 0
rect tray_1_soil 16,71,26,4 6
dots tray_1_sprouts 18,70 22,69 26,70 30,69 34,70 38,69 c10
rect tray_2 48,70,28,6 0
rect tray_2_soil 49,71,26,4 6
dots tray_2_sprouts 52,69 56,70 60,69 64,70 68,69 72,70 c10
rect pot_l1 20,88,12,14 12 e0
ellipse orchid_l1 26,84,8,6 10
ellipse flower_l1 26,82,4,4 14
rect pot_l2 50,88,14,16 6 e0
ellipse orchid_l2 57,83,9,7 2
ellipse flower_l2 57,80,4,4 12
line fern_wire_1 80,0 80,22 c0
line fern_wire_2 75,22 80,28 c0
line fern_wire_3 85,22 80,28 c0
ellipse fern_pot_1 80,28,8,4 6 e0
ellipse fern_leaves_1a 74,30,10,6 2
ellipse fern_leaves_1b 86,30,10,6 10
ellipse fern_leaves_1c 80,34,12,7 2
line fern_frond_1 70,32 62,38 c10
line fern_frond_2 90,32 98,38 c2
line fern_frond_3 80,35 80,44 c10
line fern_wire_4 240,0 240,20 c0
line fern_wire_5 235,20 240,26 c0
line fern_wire_6 245,20 240,26 c0
ellipse fern_pot_2 240,26,8,4 6 e0
ellipse fern_leaves_2a 234,28,10,6 10
ellipse fern_leaves_2b 246,28,10,6 2
ellipse fern_leaves_2c 240,32,12,7 10
line fern_frond_4 230,30 222,36 c2
line fern_frond_5 250,30 258,36 c10
line fern_frond_6 240,33 240,42 c2
rect rose_bush_tub 130,105,40,26 6 e0
line rose_bush_band 130,118 170,118 c0
rect rose_bush_dirt 132,103,36,4 0
ellipse rose_bush_base 150,95,24,16 2
ellipse rose_bush_mid 148,82,28,18 10
ellipse rose_bush_top 152,68,22,16 2
ellipse rose_bush_l 136,80,16,14 2
ellipse rose_bush_r 164,78,16,14 10
ellipse rose_bush_shd 150,98,22,8 0
ellipse rose_bush_blm1 140,68,6,5 12 e4
ellipse rose_bush_blm2 160,72,6,5 12 e4
ellipse rose_bush_blm3 148,82,7,6 12 e4
ellipse rose_bush_blm4 134,84,5,4 12 e4
ellipse rose_bush_blm5 162,88,5,4 12 e4
dots rose_bush_core 140,68 160,72 148,82 134,84 162,88 c14
line rose_bush_stem1 148,103 144,92 c0
line rose_bush_stem2 152,103 156,90 c0
rect stand_r 205,80,50,6 6 e0
rect stand_leg_r1 208,86,4,28 0
rect stand_leg_r2 248,86,4,28 0
rect pot_r1 212,70,12,10 12 e0
ellipse plant_r1 218,66,8,6 10
rect pot_r2 234,68,14,12 6 e0
ellipse plant_r2 241,63,10,7 2
ellipse flw_r2 241,60,4,3 14`,
    cycles: [],
    overlays: [{ object: "shears", at: [35, 64] }]
  },
  gazebo: {
    version: 1,
    shot: "forest; garden garden gazebo decorated for an anniversary with ribbons; {gazebo}, {flagpole}, garden path; moves: nothing",
    draw: `rect sky 0,0,320,55 9
rect sky_grad 0,45,320,15 11
rect lawn_far 0,55,320,25 2
rect lawn_mid 0,80,320,30 10
rect lawn_near 0,110,320,26 2
ellipse bush_l1 20,60,25,18 2
ellipse bush_l2 45,65,20,15 10
ellipse bush_r1 295,60,30,20 2
ellipse bush_r2 270,68,22,14 10
poly path_w 0,115 120,95 130,105 0,135 6
line path_edge 0,115 120,95 c0
line path_edge2 0,135 130,105 c0
line path_g1 20,122 35,120 c14
line path_g2 60,112 75,110 c14
line path_g3 90,104 100,103 c14
rect gaz_deck 110,95,140,8 6 e0
poly gaz_roof_back 115,40 180,18 245,40 2
rect gaz_back_wall 125,40,110,55 2
rect gaz_lattice 128,45,104,45 10
line gaz_lat_d1 130,45 175,90 c2
line gaz_lat_d2 150,45 195,90 c2
line gaz_lat_d3 170,45 215,90 c2
line gaz_lat_d4 190,45 230,85 c2
line gaz_lat_d5 230,45 185,90 c2
line gaz_lat_d6 210,45 165,90 c2
line gaz_lat_d7 190,45 145,90 c2
line gaz_lat_d8 170,45 130,85 c2
rect gaz_post1 122,38,6,58 15 e0
rect gaz_post2 158,38,6,58 15 e0
rect gaz_post3 196,38,6,58 15 e0
rect gaz_post4 232,38,6,58 15 e0
poly gaz_roof 110,40 180,15 250,40 15 e0
poly gaz_roof_sh 110,40 180,15 180,40 14
line gaz_roof_ridge 180,15 180,40 c0
line gaz_roof_rim 108,40 252,40 c0
rect gaz_rail_top 122,68,116,4 15 e0
rect gaz_rail_bot 122,86,116,4 15 e0
line gaz_bal1 134,72 134,86 c15
line gaz_bal2 144,72 144,86 c15
line gaz_bal3 154,72 154,86 c15
line gaz_bal4 170,72 170,86 c15
line gaz_bal5 184,72 184,86 c15
line gaz_bal6 208,72 208,86 c15
line gaz_bal7 220,72 220,86 c15
poly rib1 123,70 140,78 157,70 12
poly rib2 159,70 177,78 195,70 12
poly rib3 197,70 214,78 231,70 12
poly rib_bow1 138,76 142,82 140,79 14
poly rib_bow2 175,76 179,82 177,79 14
poly rib_bow3 212,76 216,82 214,79 14
rect gaz_step 160,103,40,5 6 e0
line flagpole 75,30 75,108 c0
line flagpole_hi 76,30 76,108 c15
ellipse flagpole_finial 75,29,2,2 14
rect lawn_tuft1 88,118,4,2 10
rect lawn_tuft2 245,108,5,3 2
rect lawn_tuft3 260,122,6,3 10
rect lawn_tuft4 140,125,5,2 10`,
    cycles: [],
    overlays: [{ object: "ceremonial_flag", at: [78, 32] }]
  },
  meadow: {
    version: 1,
    shot: "forest: sunny open meadow framed by forest pines, with a decorated {altar table} set up for the ceremony; moves: nothing",
    draw: `rect sky 0,0,320,52 9
rect sky_grad 0,38,320,14 11
poly cloud_a 40,16 55,10 75,10 90,16 80,24 50,24 15
poly cloud_b 210,12 230,6 255,6 270,12 260,20 220,20 15
poly mtn_far 0,48 50,32 110,48 180,30 260,48 320,36 320,52 0,52 1
poly mtn_near 0,52 80,38 160,52 240,40 320,52 2
poly tree_back_1 10,24 20,44 0,44 0
poly tree_back_2 25,20 38,46 12,46 0
poly tree_back_3 50,26 62,48 38,48 0
poly tree_back_4 250,22 265,46 235,46 0
poly tree_back_5 275,18 290,48 260,48 0
poly tree_back_6 300,24 315,48 285,48 0
rect tree_l_t1 18,44,5,20 0
poly tree_l_f1 20,24 35,48 5,48 2
poly tree_l_f2 20,32 38,56 2,56 10
rect tree_l_t2 45,46,4,20 0
poly tree_l_f3 47,28 60,50 34,50 2
poly tree_l_f4 47,36 62,58 32,58 10
rect tree_r_t1 270,44,5,20 0
poly tree_r_f1 272,22 288,48 256,48 2
poly tree_r_f2 272,30 292,58 252,58 10
rect tree_r_t2 298,46,4,20 0
poly tree_r_f3 300,26 314,50 286,50 2
poly tree_r_f4 300,34 316,60 284,60 10
poly meadow_base 0,50 320,50 320,136 0,136 2
poly band_mid 0,66 320,66 320,136 0,136 10
poly band_fore 0,92 320,92 320,136 0,136 14
poly path_north 145,50 175,50 185,82 135,82 6
poly path_edge_l 143,50 146,50 134,82 131,82 0
poly path_edge_r 174,50 177,50 188,82 185,82 0
rect path_stone1 150,56,8,4 7
rect path_stone2 162,62,10,4 7
rect path_stone3 146,70,12,5 7
rect path_stone4 164,74,11,5 7
poly clover_patch_l 30,78 65,72 80,85 50,92 10
poly clover_patch_r 230,80 270,74 285,88 245,95 10
dots clovers_l 35,80 42,76 58,75 70,82 48,88 62,87 c14
dots clovers_r 238,82 250,78 265,76 278,84 255,90 c14
dots flowers_red 20,95 45,110 85,100 230,105 275,112 295,98 c12
dots flowers_ylw 15,105 55,120 100,115 215,118 260,125 305,110 c14
rect arch_leg_l 130,56,4,40 6
rect arch_leg_r 186,56,4,40 6
poly arch_top 128,56 160,42 192,56 188,60 160,46 132,60 6
poly arch_leaves 126,52 160,38 194,52 186,58 160,44 134,58 10
dots arch_ribbon 130,58 140,50 152,44 168,44 180,50 190,58 c12
rect altar_table_shadow 138,102,44,8 0
rect altar_table_leg_l 142,94,4,16 6
rect altar_table_leg_r 174,94,4,16 6
rect altar_table_shelf 142,100,36,3 6
poly altar_table_cloth 136,86 184,86 188,102 180,104 172,101 164,105 156,101 148,104 140,101 132,102 15
poly altar_table_cloth_shade 132,102 140,101 148,104 156,101 164,105 172,101 180,104 188,102 188,98 132,98 7
rect altar_table_runner 156,86,8,17 12
rect altar_table_vase 158,80,4,6 14
poly altar_table_flowers 155,76 160,72 165,76 160,78 12
dots altar_table_petals 157,74 163,74 160,76 c14
line meadow_grass1 10,128 12,120 c2
line meadow_grass2 28,132 30,122 c2
line meadow_grass3 75,130 78,124 c2
line meadow_grass4 240,132 242,122 c2
line meadow_grass5 285,128 288,120 c2
line meadow_grass6 310,134 311,126 c2`,
    cycles: [],
    overlays: []
  },
  wine_cellar: {
    version: 1,
    shot: "cellar; vaulted stone {wine cellar} lined with wine {racks} and dusty {bottles}, a wrought-iron {gate} leading to stone {steps} going up; moves: flame flickers on wall sconces",
    draw: `rect bg 0,0,320,136 0
rect wall_far 60,10,200,80 8
poly arch_vault 60,10 160,0 260,10 260,30 60,30 8
poly arch_shade 60,10 160,4 260,10 260,18 160,12 60,18 0
poly floor_band3 30,80 290,80 320,136 0,136 1
poly floor_band2 45,90 275,90 300,136 20,136 8
poly floor_band1 60,100 260,100 270,136 50,136 6
line flag_lines1 0,115 320,115 c0
line flag_lines2 0,130 320,130 c0
line flag_join1 70,100 65,115 c0
line flag_join2 130,100 125,115 c0
line flag_join3 190,100 195,115 c0
line flag_join4 250,100 255,115 c0
line flag_join5 100,115 95,130 c0
line flag_join6 160,115 160,130 c0
line flag_join7 220,115 225,130 c0
poly arch_passage 125,25 195,25 200,90 120,90 0
rect stairs_top 132,35,56,8 8
rect stairs_mid 128,45,64,10 8
rect stairs_low 124,58,72,12 8
rect stairs_base 120,72,80,18 6
line stair_lip1 132,43 188,43 c14
line stair_lip2 128,55 192,55 c14
line stair_lip3 124,70 196,70 c14
line stair_lip4 120,90 200,90 c14
rect gate_frame 120,25,80,65 0 e0
line gate_bar1 126,25 126,90 c8
line gate_bar2 136,25 136,90 c8
line gate_bar3 146,25 146,90 c8
line gate_bar4 156,25 156,90 c8
line gate_bar5 164,25 164,90 c8
line gate_bar6 174,25 174,90 c8
line gate_bar7 184,25 184,90 c8
line gate_bar8 194,25 194,90 c8
line gate_cross1 120,45 200,45 c8
line gate_cross2 120,70 200,70 c8
rect rack_l 10,25,50,75 6 e0
rect rack_l_inner1 15,30,40,12 0
rect rack_l_inner2 15,48,40,12 0
rect rack_l_inner3 15,66,40,12 0
rect rack_l_inner4 15,84,40,12 0
dots bottles_l1 18,36 24,36 30,36 36,36 42,36 48,36 c4
dots bottles_l2 18,54 24,54 30,54 36,54 42,54 48,54 c4
dots bottles_l3 18,72 24,72 30,72 36,72 42,72 48,72 c4
dots bottles_l4 18,90 24,90 30,90 36,90 42,90 48,90 c4
rect rack_r 260,25,50,75 6 e0
rect rack_r_inner1 265,30,40,12 0
rect rack_r_inner2 265,48,40,12 0
rect rack_r_inner3 265,66,40,12 0
rect rack_r_inner4 265,84,40,12 0
dots bottles_r1 268,36 274,36 280,36 286,36 292,36 298,36 c4
dots bottles_r2 268,54 274,54 280,54 286,54 292,54 298,54 c4
dots bottles_r3 268,72 274,72 280,72 286,72 292,72 298,72 c4
dots bottles_r4 268,90 274,90 280,90 286,90 292,90 298,90 c4
poly wall_plaque_l 85,38 95,38 97,55 83,55 6 e0
poly wall_plaque_r 225,38 235,38 237,55 223,55 6 e0
ellipse sconce_glow_l 90,40,18,18 14
ellipse sconce_glow_r 230,40,18,18 14
rect sconce_bracket_l 88,43,4,8 0
rect sconce_bracket_r 228,43,4,8 0
ellipse flame_l 90,38,3,5 14
ellipse flame_r 230,38,3,5 14
dots flame_tip_l 90,34 c12
dots flame_tip_r 230,34 c12
rect table_side 75,98,30,22 6 e0
rect table_top 72,96,36,4 14 e6
rect table_leg_l 76,102,4,18 0
rect table_leg_r 98,102,4,18 0
ellipse wine_shadow 90,96,8,2 0`,
    cycles: [
      {
        name: "flame_flicker",
        areas: ["flame_tip_l", "flame_tip_r"],
        colors: [12, 14],
        style: "flicker",
        ms: [500, 1600]
      },
      {
        name: "glow_flicker",
        areas: ["sconce_glow_l", "sconce_glow_r"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      }
    ],
    overlays: [{ object: "vintage_wine", at: [82, 80] }]
  }
};

export const endings = {
  conduct_rehearsal: {
    version: 1,
    shot: "forest: Arthur and Clara renew their vows at the ceremony table in the meadow as golden shimmer rises; moves: shimmer pingpong",
    draw: `rect sky 0,0,320,50 9
rect sky_horizon 0,45,320,12 11
poly woods_back 0,54 35,42 70,50 115,38 160,48 210,40 260,50 300,42 320,48 320,68 0,68 2
poly woods_mid 0,62 40,52 85,60 130,50 180,58 235,51 280,62 320,56 320,78 0,78 0
rect ground_far 0,72,320,14 2
rect ground_mid 0,84,320,20 10
rect ground_near 0,102,320,34 2
ellipse clearing_ring 160,112,110,22 10
ellipse clearing_spot 160,114,85,16 14
poly tree_l 0,0 32,0 36,40 28,80 18,136 0,136 0
poly tree_l_leaves 0,0 65,0 72,25 50,45 15,48 0,35 2
poly tree_r 302,0 320,0 320,136 304,136 295,85 290,40 0
poly tree_r_leaves 260,0 320,0 320,40 290,50 255,30 250,10 2
line branch_l 30,35 60,30 c0
line branch_r 292,38 265,32 c0
line grass_t1 60,90 62,86 c10
line grass_t2 75,95 73,90 c10
line grass_t3 240,92 242,87 c10
line grass_t4 258,98 256,92 c10
line grass_t5 105,108 107,102 c2
line grass_t6 215,110 213,104 c2
line grass_t7 140,128 138,122 c10
line grass_t8 180,130 182,124 c10
rect table_leg_l 148,94,3,18 6
rect table_leg_r 169,94,3,18 6
rect table_cross 148,102,24,2 0
rect table_top_shadow 144,92,32,3 0
rect table_top 143,87,34,6 6
rect table_cloth 146,86,28,8 15
poly table_cloth_drape 146,94 150,99 154,94 160,100 166,94 170,99 174,94 15
rect ring_box 154,84,4,3 0
dots rings 155,84 156,84 c14
ellipse rose_stem 163,86,4,1 2
ellipse rose_flower 165,85,2,2 15
ellipse arthur_head 124,70,3,4 6
rect arthur_neck 123,74,2,2 6
poly arthur_body 120,76 128,76 129,98 119,98 0
line arthur_arm_back 120,77 116,88 122,90 c0
line arthur_arm_front 127,77 134,85 144,85 c0
line arthur_leg_l 122,98 121,114 c0
line arthur_leg_r 126,98 127,114 c0
ellipse clara_head 196,72,3,4 6
poly clara_hair 193,70 199,70 200,78 193,78 6
rect clara_neck 195,76,2,2 6
poly clara_dress 192,78 199,78 204,113 188,113 15
line clara_arm_front 193,79 186,85 176,85 c15
line clara_arm_back 199,79 203,89 198,92 c15
poly arthur_shadow 116,113 132,113 135,116 114,116 0
poly clara_shadow 184,112 206,112 208,115 182,115 0
poly table_shadow 142,111 176,111 180,115 140,115 0
dots shimmer_low 148,82 152,80 159,79 166,81 172,83 150,75 160,73 170,76 c14
dots shimmer_mid 138,70 144,66 153,62 162,65 175,68 182,72 c14
dots shimmer_high 142,55 151,48 160,45 168,50 177,56 156,38 c14`,
    cycles: [
      {
        name: "shimmer",
        areas: ["shimmer_low", "shimmer_mid", "shimmer_high"],
        colors: [14, 10, 15],
        style: "pingpong",
        scatter: true,
        ms: 350
      }
    ]
  },
  toast_rehearsal: {
    version: 1,
    shot: "forest: Arthur pours glowing wine onto the meadow ceremony table as magic flares into golden mist; moves: sparkling golden magic particles",
    draw: `rect sky 0,0,320,52 9
rect sky_horizon 0,42,320,14 11
poly woods_back 0,56 40,42 90,48 140,38 190,46 250,40 320,54 320,68 0,68 2
poly woods_mid 0,60 30,50 70,54 120,44 160,52 210,46 280,56 320,50 320,74 0,74 0
rect meadow_far 0,68,320,18 2
rect meadow_mid 0,84,320,24 10
rect meadow_near 0,108,320,28 2
line clover_far_1 30,76 34,76 c10
line clover_far_2 85,74 88,74 c10
line clover_far_3 170,78 174,78 c10
line clover_far_4 240,75 244,75 c10
line clover_mid_1 20,92 26,92 c2
line clover_mid_2 60,98 68,98 c2
line clover_mid_3 100,90 106,90 c2
line clover_mid_4 220,94 228,94 c2
line clover_mid_5 270,100 278,100 c2
line clover_near_1 40,116 50,116 c10
line clover_near_2 90,124 102,124 c10
line clover_near_3 210,118 222,118 c10
line clover_near_4 260,126 274,126 c10
poly table_shadow 120,114 200,114 214,124 106,124 0
rect table_leg_l 126,92,6,24 0
rect table_leg_r 188,92,6,24 0
rect table_cloth_body 120,86,80,18 15 e0
poly table_top 116,84 124,78 204,78 196,84 11
rect table_cloth_drape 122,88,76,14 11
poly table_crease_1 136,88 138,102 134,102 15
poly table_crease_2 160,88 162,102 158,102 15
poly table_crease_3 184,88 186,102 182,102 15
ellipse rose_bloom 172,80,3,2 12
dots rose_stem 168,81 169,81 170,81 c2
ellipse ring_box 146,80,3,2 0
dots rings 145,79 147,79 c14
poly arthur_shadow 80,122 110,122 116,128 74,128 0
poly arthur_legs 88,98 94,98 96,122 86,122 0
rect arthur_body 86,74,14,26 2 e0
ellipse arthur_head 93,66,4,5 12 e0
poly arthur_arm_r 98,76 112,72 116,76 100,82 2 e0
poly arthur_arm_l 88,78 84,90 88,92 92,80 2 e0
poly bottle 114,68 122,64 124,67 116,72 0
line wine_stream 123,66 142,76 154,80 c12
poly clara_shadow 210,122 240,122 246,128 204,128 0
poly clara_dress 218,80 232,80 238,122 212,122 12 e0
ellipse clara_head 225,66,4,5 12 e0
poly clara_hair 222,62 229,62 231,70 220,70 0
poly clara_arm_l 218,78 210,82 214,86 222,82 12 e0
poly clara_arm_r 230,78 240,82 238,86 228,82 12 e0
ellipse magic_glow_core 154,80,18,8 14
ellipse magic_glow_mid 154,78,28,14 mix:14,10@0.5
ellipse magic_glow_outer 154,76,38,20 mix:10,2@0.5
dots magic_sparks_a 138,72 144,66 150,74 158,68 164,72 170,66 c14
dots magic_sparks_b 140,68 148,62 154,70 162,64 168,70 174,62 c15
dots magic_sparks_c 134,78 142,82 152,86 160,84 166,82 172,86 c14
dots magic_sparks_d 146,58 152,54 158,58 162,52 140,60 170,56 c14`,
    cycles: [
      {
        name: "golden_sparks",
        areas: ["magic_sparks_a", "magic_sparks_b", "magic_sparks_c", "magic_sparks_d"],
        colors: [14, 15, 10],
        style: "pingpong",
        scatter: true,
        ms: 320
      }
    ]
  }
};

export const cover = {
  shot: "the icon, goldenhour, two entwined floating golden rings glowing with warm domestic memory above the garden table, can Arthur renew the old family ties before dusk?; moves: ring glints flicker, floating magic motes shimmer.",
  draw: `rect frame_sky 0,120,480,180 5
rect frame_lawn 0,300,480,170 6
rect sun_band 0,120,480,30 12
rect horizon_glow 0,270,480,30 14
poly garden_terrace 40,470 120,330 360,330 440,470 4
poly stone_floor 70,470 140,340 340,340 410,470 6 e0
line flagstone_1 140,380 340,380 c4
line flagstone_2 100,420 380,420 c4
line flagstone_diag1 200,340 170,470 c4
line flagstone_diag2 280,340 310,470 c4
poly arbor_left 60,340 90,340 90,160 60,160 0
poly arbor_right 390,340 420,340 420,160 390,160 0
poly arbor_top 50,160 430,160 430,140 50,140 0
line vine_1 70,340 85,220 65,160 c4
line vine_2 405,340 395,210 415,160 c4
rect hedge_back_l 0,260,120,60 4
rect hedge_back_r 360,260,120,60 4
rect hedge_mid_l 0,270,100,50 6
rect hedge_mid_r 380,270,100,50 6
rect table_shadow 160,430,160,30 0
poly table_top 150,380 330,380 350,400 130,400 6 e0
rect table_cloth 160,382,160,24 14 e0
poly cloth_front 160,406 170,424 310,424 320,406 14 e0
line cloth_fold1 200,406 205,424 c6
line cloth_fold2 240,406 240,424 c6
line cloth_fold3 280,406 275,424 c6
rect table_leg_l 170,424,16,36 0
rect table_leg_r 294,424,16,36 0
poly chair_l_seat 90,400 130,400 135,415 85,415 6 e0
rect chair_l_back 90,330,14,70 0
rect chair_l_leg1 88,415,8,40 0
rect chair_l_leg2 128,415,8,40 0
poly chair_r_seat 350,400 390,400 395,415 345,415 6 e0
rect chair_r_back 376,330,14,70 0
rect chair_r_leg1 348,415,8,40 0
rect chair_r_leg2 388,415,8,40 0
poly arthur_legs 110,430 125,430 130,468 105,468 0
poly arthur_torso 108,350 128,350 124,430 110,430 0
ellipse arthur_head 118,338,7,9 0
line arthur_arm 122,360 145,385 c0
poly clara_skirt 360,390 384,390 392,440 354,440 0
poly clara_torso 364,342 380,342 382,390 362,390 0
ellipse clara_head 372,332,7,8 0
line clara_arm 368,360 350,385 c0
ellipse golden_aura_outer 240,230,84,84 12
ellipse golden_aura_mid 240,230,68,68 14
ellipse ring_shadow_ground 240,400,36,10 4
ellipse ring_a_out 216,226,44,44 6
ellipse ring_a_fill 216,226,38,38 14
ellipse ring_a_in 216,226,28,28 12
ellipse ring_b_out 264,234,44,44 6
ellipse ring_b_fill 264,234,38,38 14
ellipse ring_b_in 264,234,28,28 12
poly ring_overlap 232,204 248,204 248,256 232,256 14
ellipse ring_knot 240,230,8,16 12
rect spark_a1 214,180,4,8 15
rect spark_a2 212,182,8,4 15
rect spark_b1 262,270,4,8 15
rect spark_b2 260,272,8,4 15
rect ribbon_knot 236,270,8,8 6
poly ribbon_left 236,274 210,310 220,314 238,276 12
poly ribbon_right 244,274 270,310 260,314 242,276 12
ellipse lantern_l 64,190,8,14 14 e0
ellipse lantern_r 416,190,8,14 14 e0
line script_page 232,382 248,382 c15
line script_page2 232,385 248,385 c12
dots stars_dusk 140,135 180,145 300,138 340,148 c15
rect cleared_bottom_band 0,470,480,90 bg`,
  cycles: [
    {
      name: "ring_glow",
      areas: ["ring_a_fill", "ring_b_fill", "ring_overlap"],
      colors: [14, 15, 14, 12],
      style: "pingpong",
      ms: 320
    },
    {
      name: "spark_shimmer",
      areas: ["spark_a1", "spark_a2", "spark_b1", "spark_b2"],
      colors: [15, 14, 12, 14],
      style: "flicker",
      ms: [400, 850]
    }
  ],
  loops: [
    {
      name: "magic_motes",
      at: [232, 218],
      frames: [
        ["...e....", ".f.e.f..", "...f....", ".e...e..", "..f.f...", "....e...", ".e......", "........"],
        ["..f.....", "...e.e..", ".f...f..", "...f....", ".e...e..", "..e.f...", "....e...", "........"],
        ["....f...", ".e...e..", "..f.f...", "....e...", ".f.e.f..", "...f....", "..e.....", "........"]
      ],
      style: "loop",
      ms: 280
    }
  ],
  titleAt: "top"
};

export const boxart = {
  shot: "the icon, goldenhour, an ornate glowing anniversary music box and twin gold rings on a celebratory draped table, will old parlor magic reunite the family?",
  titleAt: "bottom",
  draw: `rect sky 0,0,480,304 6
rect sunbeam 140,0,200,304 mix:14,6@0.5
poly light_shaft 100,0 380,0 420,304 60,304 mix:14,6@0.5
rect back_wall 0,96,480,100 6
rect arch_trim 160,96,160,12 12
rect win_l 180,108,50,70 14
rect win_r 250,108,50,70 14
line mullion_l 205,108 205,178 c6
line mullion_r 275,108 275,178 c6
line transom 180,135 300,135 c6
rect sill 170,178,140,8 12
rect drape_l 150,96,26,90 4
rect drape_r 304,96,26,90 4
poly drape_fold_l 150,96 176,96 168,186 150,186 5
poly drape_fold_r 304,96 330,96 330,186 312,186 5
rect floor_band1 0,196,480,24 5
rect floor_band2 0,220,480,30 4
rect floor_band3 0,250,480,54 6
line plank1 0,220 480,220 c0
line plank2 0,250 480,250 c0
line plank_v1 80,196 60,220 c0
line plank_v2 200,196 180,220 c0
line plank_v3 340,196 320,220 c0
line plank_v4 120,220 90,250 c0
line plank_v5 280,220 250,250 c0
line plank_v6 400,220 370,250 c0
line plank_v7 160,250 120,304 c0
line plank_v8 320,250 280,304 c0
ellipse glow_outer 240,210,130,80 mix:14,6@0.5
ellipse glow_mid 240,205,90,55 14
ellipse shadow_tbl 240,285,140,18 0
poly table_leg_l 140,220 152,220 142,285 130,285 4
poly table_leg_r 328,220 340,220 350,285 338,285 4
rect table_top 110,210,260,12 12
poly table_cloth_front 110,222 370,222 385,275 95,275 4
poly cloth_lit 160,222 320,222 335,275 145,275 12
poly cloth_bright 200,222 280,222 290,275 190,275 14
line ribbon_l 95,250 385,250 c14
line ribbon_edge 95,253 385,253 c6
rect base_shadow 180,218,120,6 4
rect box_base 185,208,110,12 6
rect box_base_lit 195,208,90,12 12
rect box_body 190,172,100,36 6
rect box_body_mid 195,172,90,36 12
rect box_body_lit 205,172,70,36 14
rect box_inlay 215,180,50,20 4
rect box_inlay_core 220,184,40,12 14
poly lid_open 190,172 290,172 280,128 180,128 6
poly lid_open_inner 194,170 286,170 276,132 184,132 4
poly lid_open_gold 200,166 280,166 272,136 192,136 12
ellipse magic_glow 240,145,35,25 mix:14,6@0.5
ellipse ring_l 226,145,16,16 14
ellipse ring_l_hole 226,145,11,11 6
ellipse ring_r 254,145,16,16 14
ellipse ring_r_hole 254,145,11,11 6
line sparkle_v1 240,116 240,132 c15
line sparkle_h1 232,124 248,124 c15
line sparkle_v2 195,140 195,150 c14
line sparkle_h2 190,145 200,145 c14
line sparkle_v3 285,140 285,150 c14
line sparkle_h3 280,145 290,145 c14
dots glints 210,135 270,135 240,145 220,160 260,160 185,190 295,190 c15
rect glass_stem 140,195,4,16 14
poly glass_bowl 134,180 150,180 144,195 140,195 14
ellipse glass_base 142,211,8,2 14
rect wine_bottle 334,176,12,35 4
poly bottle_neck 337,162 343,162 345,176 335,176 4
rect bottle_foil 337,162,6,5 14
rect script_paper 304,213,24,6 15
poly script_curl 328,213 334,210 334,216 328,219 12
poly figure_arthur 90,200 98,200 102,304 80,304 0
ellipse arthur_head 94,188,6,8 0
poly figure_clara 380,210 392,205 408,304 372,304 0
ellipse clara_head 388,194,6,7 0`
};

// The colour the cover and the box art stand on, as the world states it (BRIEF.md §7); a world that states none has none: the game measures it from the rooms.
export const bg = 6;
