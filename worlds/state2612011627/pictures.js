// Pictures for "The State Against Vance" (shared by the world's languages): one per room (8) and one per ending (2), as the world's AI drew them in the short notation
// (BRIEF.md §7); the poster of its page (cover) and its box art. Written by tools/world.mjs add from the hand-in.

export default {
  holding_cell: {
    version: 1,
    shot: "institution; basement holding cell viewed from within looking north at the {cell door} of heavy iron bars, overhead {pipes}, concrete walls; moves: nothing",
    draw: `rect bg 0,0,320,136 8
rect ceil 0,0,320,32 0
rect pipe1 0,8,320,6 7 e0
line pipe1_h 0,9 320,9 c15
rect pipe2 0,18,320,4 8 e0
rect wall_back 0,32,320,54 7
rect corridor_floor 48,70,224,16 8
line mort1 0,46 320,46 c8
line mort2 0,60 320,60 c8
line mort3 0,74 320,74 c8
line block1 40,32 40,46 c8
line block2 90,46 90,60 c8
line block3 150,32 150,46 c8
line block4 210,46 210,60 c8
line block5 270,32 270,46 c8
rect fl_band3 0,86,320,12 8
rect fl_band2 0,98,320,18 7
rect fl_band1 0,116,320,20 8
line fl_crack1 60,92 78,96 c0
line fl_crack2 210,104 235,110 c0
line fl_joint1 0,86 320,86 c0
line fl_joint2 0,98 320,98 c0
line fl_joint3 0,116 320,116 c0
rect frame_top 104,28,112,8 0
rect frame_l 104,36,8,80 0
rect frame_r 208,36,8,80 0
rect wall_l 0,28,104,88 8
rect wall_r 216,28,104,88 8
line wl_shade 104,28 104,116 c0
line wr_shade 215,28 215,116 c0
line wl_b1 20,44 104,44 c0
line wl_b2 0,64 104,64 c0
line wl_b3 30,84 104,84 c0
line wl_b4 0,104 104,104 c0
line wr_b1 216,44 300,44 c0
line wr_b2 216,64 320,64 c0
line wr_b3 216,84 290,84 c0
line wr_b4 216,104 320,104 c0
rect bench 24,100,68,16 7 e0
rect bench_top 24,96,68,4 15 e0
rect bench_leg1 30,116,8,16 0
rect bench_leg2 78,116,8,16 0
rect cell_door 112,36,96,80 0
rect cell_door_open 112,36,12,80 0
rect cell_door_in 120,38,80,76 7
rect cell_door_fl 120,76,80,38 8
line cell_door_bar1 122,36 122,116 c0
line cell_door_bar2 132,36 132,116 c0
line cell_door_bar3 142,36 142,116 c0
line cell_door_bar4 152,36 152,116 c0
line cell_door_bar5 162,36 162,116 c0
line cell_door_bar6 172,36 172,116 c0
line cell_door_bar7 182,36 182,116 c0
line cell_door_bar8 192,36 192,116 c0
line cell_door_bar9 202,36 202,116 c0
line cell_door_b1_h 123,36 123,116 c7
line cell_door_b2_h 133,36 133,116 c7
line cell_door_b3_h 143,36 143,116 c7
line cell_door_b4_h 153,36 153,116 c7
line cell_door_b5_h 163,36 163,116 c7
line cell_door_b6_h 173,36 173,116 c7
line cell_door_b7_h 183,36 183,116 c7
line cell_door_b8_h 193,36 193,116 c7
line cell_door_b9_h 203,36 203,116 c7
rect cell_door_rail_t 112,46,96,4 0
rect cell_door_rail_m 112,76,96,4 0
rect cell_door_rail_b 112,106,96,4 0
rect cell_door_lock 198,72,10,12 8 e0
ellipse cell_door_keyhole 202,78,1,2 0
rect cell_door_open_dark 124,36,84,80 8
line cell_door_open_b1 114,36 114,116 c0
line cell_door_open_b2 118,36 118,116 c0
line cell_door_open_b3 122,36 122,116 c0`,
    cycles: [],
    overlays: [{ object: "cell_guard", at: [140, 56] }]
  },
  basement_hallway: {
    version: 1,
    shot: "institution; bleak basement corridor under courthouse with overhead pipes, heavy wooden doors {records room} north and stairs leading up east; moves: light_tube",
    draw: `rect ceil 0,0,320,38 8
rect wall_back 0,38,320,52 7
rect wainscot 0,72,320,18 8
line wainscot_trim 0,72 320,72 c0
rect floor_band3 0,90,320,10 8
rect floor_band2 0,100,320,16 7
rect floor_band1 0,116,320,20 8
line floor_joint1 0,90 320,90 c0
line floor_joint2 0,100 320,100 c0
line floor_joint3 0,116 320,116 c0
line tile_v1 35,90 25,136 c0
line tile_v2 80,90 70,136 c0
line tile_v3 130,90 120,136 c0
line tile_v4 185,90 185,136 c0
line tile_v5 235,90 245,136 c0
line tile_v6 280,90 295,136 c0
rect beam_left 20,0,12,38 0
rect beam_mid 154,0,12,38 0
rect beam_right 288,0,12,38 0
rect pipe1 0,14,320,4 0
line pipe1_hi 0,14 320,14 c7
rect pipe2 0,22,320,3 0
line pipe2_hi 0,22 320,22 c8
rect pipe_drop_l 25,18,4,20 0
rect pipe_drop_r 292,18,4,20 0
rect valve_wheel 23,28,8,3 0
rect fix_bracket1 60,10,6,16 0
rect fix_bracket2 120,10,6,16 0
rect fix_bracket3 200,10,6,16 0
rect fix_bracket4 250,10,6,16 0
rect fl_fixture 90,8,140,5 0
rect fl_tube 92,11,136,3 15
rect north_frame 126,42,68,48 0
rect north_recess 130,44,60,46 8
rect door_records 134,46,52,44 6
rect door_panel_top 138,50,44,16 0
rect door_panel_bot 138,70,44,16 0
rect door_pane_inner_t 140,52,40,12 6
rect door_pane_inner_b 140,72,40,12 6
rect door_knob 180,68,4,4 15
rect transom 134,44,52,2 0
rect office_sign 144,40,32,4 8 e0
line sign_line 148,42 172,42 c0
poly arch_stairs 264,38 320,24 320,90 264,90 0
poly stairs_recess 268,42 320,30 320,90 268,90 8
rect stair_step1 270,84,50,6 7 e0
rect stair_step2 276,78,44,6 8 e0
rect stair_step3 282,72,38,6 7 e0
rect stair_step4 288,66,32,6 8 e0
rect stair_step5 294,60,26,6 7 e0
rect stair_step6 300,54,20,6 8 e0
line stair_rail 270,72 320,44 c0
line stair_post1 272,72 272,84 c0
line stair_post2 292,60 292,72 c0
rect vent_grate 34,50,36,18 8 e0
line vent_slat1 36,54 68,54 c0
line vent_slat2 36,58 68,58 c0
line vent_slat3 36,62 68,62 c0
line vent_slat4 36,66 68,66 c0
rect fuse_box 80,48,18,24 8 e0
rect fuse_pipe 88,38,3,10 0
rect fuse_latch 96,58,3,4 0
rect puddle 96,112,36,8 8
ellipse puddle_inner 114,116,14,3 7
rect pool_shadow 94,116,38,4 0
rect baseboard 0,88,320,2 0
rect post_cell_w 0,38,12,98 0
rect post_cell_shadow 12,38,4,98 8
rect washboard_accent 0,90,126,1 7
rect washboard_accent2 194,90,70,1 7
line drip 25,38 25,48 c7
rect fire_ext_mount 214,54,10,22 8 e0
rect fire_ext_body 216,56,6,16 4
rect fire_ext_top 217,53,4,3 0
line water_leak 25,50 25,86 c8`,
    cycles: [{ name: "light_tube", areas: ["fl_tube"], colors: [15, 7], style: "flicker", ms: [800, 2600] }],
    overlays: []
  },
  records_room: {
    version: 1,
    shot: "institution: basement records room, steel {shelves} of tax {binders}, swinging bare {bulb}, a wooden {desk} with a locked {briefcase}, tax {inspector} standing rigidly; moves: bulb flicker",
    draw: `rect bg 0,0,320,136 8
rect wall_mid 0,16,320,68 8
line mort_1 0,32 320,32 c0
line mort_2 0,48 320,48 c0
line mort_3 0,64 320,64 c0
line mort_4 0,80 320,80 c0
rect ceil 0,0,320,18 0
rect floor_far 0,84,320,16 8
rect floor_mid 0,100,320,18 7
rect floor_near 0,118,320,18 8
line fl_line_1 0,100 320,100 c0
line fl_line_2 0,118 320,118 c0
rect sh_l_frame 12,20,60,94 0
rect sh_l_in 14,22,56,90 8
rect sh_l_shelf1 14,38,56,3 7
rect sh_l_shelf2 14,56,56,3 7
rect sh_l_shelf3 14,74,56,3 7
rect sh_l_shelf4 14,92,56,3 7
rect bnd_l1 16,24,8,14 2
rect bnd_l2 25,25,7,13 0
rect bnd_l3 33,23,9,15 2
rect bnd_l4 43,24,6,14 7
rect bnd_l5 50,23,8,15 2
rect bnd_l6 59,25,9,13 0
rect bnd_l7 16,41,7,15 7
rect bnd_l8 24,42,9,14 2
rect bnd_l9 34,40,8,16 0
rect bnd_la 43,41,10,15 2
rect bnd_lb 54,42,7,14 7
rect bnd_lc 62,41,6,15 0
rect bnd_ld 16,59,9,15 0
rect bnd_le 26,60,8,14 2
rect bnd_lf 35,59,7,15 7
rect bnd_lg 43,60,11,14 2
rect bnd_lh 55,59,8,15 0
rect bnd_li 64,60,4,14 7
rect bnd_lj 16,77,10,15 2
rect bnd_lk 27,78,6,14 7
rect bnd_ll 34,77,9,15 0
rect bnd_lm 44,78,8,14 2
rect bnd_ln 53,77,7,15 2
rect bnd_lo 61,78,7,14 0
rect bnd_lp 16,95,8,16 7
rect bnd_lq 25,96,10,15 2
rect bnd_lr 36,95,7,16 0
rect bnd_ls 44,96,9,15 2
rect bnd_lt 54,95,8,16 7
rect bnd_lu 63,96,5,15 0
rect sh_r_frame 248,20,60,94 0
rect sh_r_in 250,22,56,90 8
rect sh_r_shelf1 250,38,56,3 7
rect sh_r_shelf2 250,56,56,3 7
rect sh_r_shelf3 250,74,56,3 7
rect sh_r_shelf4 250,92,56,3 7
rect bnd_r1 252,24,8,14 0
rect bnd_r2 261,23,9,15 2
rect bnd_r3 271,25,7,13 7
rect bnd_r4 279,24,8,14 2
rect bnd_r5 288,23,9,15 0
rect bnd_r6 298,24,6,14 2
rect bnd_r7 252,41,7,15 2
rect bnd_r8 260,42,8,14 7
rect bnd_r9 269,40,10,16 0
rect bnd_ra 280,41,7,15 2
rect bnd_rb 288,42,9,14 2
rect bnd_rc 298,41,6,15 7
rect bnd_rd 252,59,9,15 7
rect bnd_re 262,60,7,14 0
rect bnd_rf 270,59,8,15 2
rect bnd_rg 279,60,10,14 7
rect bnd_rh 290,59,7,15 0
rect bnd_ri 298,60,6,14 2
rect bnd_rj 252,77,8,15 0
rect bnd_rk 261,78,7,14 2
rect bnd_rl 269,77,10,15 7
rect bnd_rm 280,78,8,14 0
rect bnd_rn 289,77,7,15 2
rect bnd_ro 297,78,7,14 2
rect pipe_back 0,8,320,4 7
line cord 158,0 158,34 c0
rect socket 156,34,5,4 0
ellipse bulb_lit 158,41,4,4 15
ellipse bulb_core 158,41,2,2 15
ellipse floor_glow 158,110,52,18 7
ellipse floor_glow_inner 158,110,32,10 15
rect desk_top 88,86,78,6 0
rect desk_face 90,92,74,32 8
rect desk_leg_l 92,92,6,32 0
rect desk_leg_r 156,92,6,32 0
rect desk_drawer1 102,94,48,8 7
rect desk_drawer2 102,104,48,8 7
rect desk_drawer3 102,114,48,8 7
dots desk_knobs 126,98 126,108 126,118 c0
rect papers_stack 94,82,18,4 15
rect paper_single 116,84,14,2 15
rect briefcase 134,74,20,12 0
rect briefcase_face 135,75,18,10 8
line briefcase_handle 141,72 147,72 c0
dots briefcase_locks 138,79 150,79 c15
rect briefcase_open 134,74,20,12 0
rect briefcase_open_lid 132,60,22,14 0
rect briefcase_open_inside 136,76,16,8 8
rect briefcase_open_docs 138,77,12,5 15
rect tax_inspector 194,54,18,68 0
ellipse tax_inspector_head 203,46,5,6 7
rect tax_inspector_body 196,52,14,32 0
rect tax_inspector_tie 202,54,2,14 8
rect tax_inspector_shirt 201,52,4,4 15
rect tax_inspector_leg_l 197,84,5,34 0
rect tax_inspector_leg_r 204,84,5,34 0
rect tax_inspector_foot_l 195,118,7,4 0
rect tax_inspector_foot_r 204,118,7,4 0
rect tax_inspector_arm_l 193,54,4,28 0
rect tax_inspector_arm_r 209,54,4,28 0
rect tax_inspector_board 208,68,8,12 8
rect tax_inspector_board_paper 209,69,6,10 15`,
    cycles: [
      {
        name: "bulb_flicker",
        areas: ["bulb_lit", "floor_glow_inner"],
        colors: [15, 7],
        style: "flicker",
        ms: [600, 2400]
      }
    ],
    overlays: []
  },
  central_stairs: {
    version: 1,
    shot: "institution; looking up the grand stone stairs from the basement towards the bright rotunda above; {stairs}, {handrails}, {hallway}; moves: nothing",
    draw: `rect bg 0,0,320,136 8
rect rotunda_opening 100,0,120,44 15
rect rotunda_floor 100,40,120,6 7
rect rotunda_arch_l 80,0,20,44 8
rect rotunda_arch_r 220,0,20,44 8
line arch_top 100,0 220,0 c0
rect wall_l 0,0,80,136 8
rect wall_r 240,0,80,136 8
line stone_groove_l1 0,30 80,30 c0
line stone_groove_l2 0,60 80,60 c0
line stone_groove_l3 0,90 80,90 c0
line stone_groove_l4 0,115 80,115 c0
line stone_groove_r1 240,30 320,30 c0
line stone_groove_r2 240,60 320,60 c0
line stone_groove_r3 240,90 320,90 c0
line stone_groove_r4 240,115 320,115 c0
rect base_hallway_arch 0,70,45,66 0
rect base_hallway_lit 0,85,40,51 8
poly step_t11 104,44 216,44 214,47 106,47 7
rect step_r11 106,47,108,3 8
poly step_t10 102,50 218,50 216,54 104,54 7
rect step_r10 104,54,112,4 8
poly step_t9 99,58 221,58 219,62 101,62 7
rect step_r9 101,62,118,4 8
poly step_t8 96,66 224,66 222,71 98,71 7
rect step_r8 98,71,124,4 8
poly step_t7 93,75 227,75 225,80 95,80 7
rect step_r7 95,80,130,5 8
poly step_t6 89,85 231,85 229,91 91,91 7
rect step_r6 91,91,138,5 8
poly step_t5 85,96 235,96 233,102 87,102 7
rect step_r5 87,102,146,5 8
poly step_t4 80,107 240,107 238,114 82,114 7
rect step_r4 82,114,156,6 8
poly step_t3 74,120 246,120 244,127 76,127 7
rect step_r3 76,127,168,6 8
rect landing 45,133,235,3 8
rect rail_post_l_top 104,36,3,11 0
rect rail_post_l_mid 93,65,3,15 0
rect rail_post_l_low 78,98,4,22 0
line rail_l 105,36 79,99 c0
line rail_l_shadow 106,37 80,100 c0
rect rail_post_r_top 213,36,3,11 0
rect rail_post_r_mid 224,65,3,15 0
rect rail_post_r_low 238,98,4,22 0
line rail_r 214,36 240,99 c0
line rail_r_shadow 215,37 241,100 c0
rect rail_spindle_l1 100,46,2,9 0
rect rail_spindle_l2 86,77,2,14 0
rect rail_spindle_r1 218,46,2,9 0
rect rail_spindle_r2 232,77,2,14 0
rect rotunda_balustrade 118,34,84,6 7 e0
line rotunda_shadow 100,44 220,44 c0`,
    cycles: [],
    overlays: []
  },
  rotunda: {
    version: 1,
    shot: "institution; grand marble rotunda with tall {pillars}, arched double {doors} to the north courtroom, and a wide downward {staircase}; moves: nothing",
    draw: `rect ceiling_base 0,0,320,38 7
rect dome_band 0,0,320,14 8
ellipse dome_arch 160,18,96,18 15
ellipse dome_inner 160,16,90,14 7
rect wall_upper 0,38,320,32 7
rect cornice 0,36,320,4 8
line cornice_edge 0,40 320,40 c0
rect wall_mid 0,41,320,29 7
rect door_frame 126,38,68,62 8 e0
poly arch_top 126,38 160,24 194,38 8
poly arch_inner 130,40 160,28 190,40 0
rect doors 130,40,60,60 0
rect doors_l 132,42,27,58 8 e0
rect doors_r 161,42,27,58 8 e0
rect pan_l1 136,46,19,22 7 e0
rect pan_l2 136,72,19,24 7 e0
rect pan_r1 165,46,19,22 7 e0
rect pan_r2 165,72,19,24 7 e0
rect transom_bar 130,40,60,3 0
rect pil_l_far 82,38,14,62 8
rect pil_l_far_lit 84,38,4,62 15
rect pil_r_far 224,38,14,62 8
rect pil_r_far_lit 226,38,4,62 15
rect base_far_l 80,96,18,5 0
rect base_far_r 222,96,18,5 0
rect floor_upper 0,70,320,31 8
line floor_line_1 0,78 320,78 c7
line floor_line_2 0,86 320,86 c7
line floor_line_3 0,94 320,94 c0
rect floor_band 0,95,320,7 7
rect stair_opening 90,101,140,35 0
poly stair_shadow 90,101 230,101 220,135 100,135 0
rect stair_tread_1 104,103,112,4 7
rect stair_riser_1 104,107,112,3 8
rect stair_tread_2 107,110,106,4 7
rect stair_riser_2 107,114,106,3 8
rect stair_tread_3 110,117,100,4 7
rect stair_riser_3 110,121,100,3 8
rect stair_tread_4 113,124,94,4 7
rect stair_riser_4 113,128,94,3 8
rect stair_tread_5 116,131,88,3 7
rect stair_riser_5 116,134,88,2 8
poly rail_post_l 86,96 92,96 92,118 86,118 8 e0
poly rail_post_r 228,96 234,96 234,118 228,118 8 e0
rect rail_top_l 84,95,10,3 15 e0
rect rail_top_r 226,95,10,3 15 e0
line rail_diag_l 90,100 102,135 c8
line rail_diag_r 230,100 218,135 c8
rect pil_main_l 34,12,28,124 8 e0
rect pil_main_l_base 30,126,36,10 7 e0
rect pil_main_l_cap 30,12,36,8 7 e0
rect pil_main_l_light 38,20,8,106 15
rect pil_main_l_half 46,20,8,106 7
rect pil_main_r 258,12,28,124 8 e0
rect pil_main_r_base 254,126,36,10 7 e0
rect pil_main_r_cap 254,12,36,8 7 e0
rect pil_main_r_light 262,20,8,106 15
rect pil_main_r_half 270,20,8,106 7
rect floor_fg_l 0,102,90,34 8
rect floor_fg_r 230,102,90,34 8
poly tile_check_l1 0,108 40,108 30,136 0,136 7
poly tile_check_l2 45,104 88,104 80,120 40,120 7
poly tile_check_r1 232,104 275,104 280,120 238,120 7
poly tile_check_r2 280,108 320,108 320,136 290,136 7
rect plant_pot_l 12,88,16,14 8 e0
poly plant_bush_l 8,78 20,68 32,78 20,88 2
poly plant_leaf_l 14,72 20,64 24,72 10
rect plant_pot_r 292,88,16,14 8 e0
poly plant_bush_r 288,78 300,68 312,78 300,88 2
poly plant_leaf_r 294,72 300,64 304,72 10
line trim_top 0,0 320,0 c15`,
    cycles: [],
    overlays: [{ object: "clerk_memo", at: [76, 114] }]
  },
  courtroom: {
    version: 1,
    shot: "lamplight; courtroom hall facing north judge's bench; {bench}, {judge}, {chambers door} to the west, {windows} east, spectator {benches}; moves: nothing",
    draw: `rect bg_wall 0,0,320,60 8
rect wainscot 0,38,320,24 6
line wainscot_top 0,38 320,38 c14
line wainscot_div1 40,38 40,62 c0
line wainscot_div2 90,38 90,62 c0
line wainscot_div3 230,38 230,62 c0
line wainscot_div4 280,38 280,62 c0
rect window_frame1 240,6,26,44 6
rect window_frame2 278,6,26,44 6
rect win_glass1 243,9,20,38 9
rect win_glass2 281,9,20,38 9
line win_muntin1a 253,9 253,47 c6
line win_muntin1b 243,28 263,28 c6
line win_muntin2a 291,9 291,47 c6
line win_muntin2b 281,28 301,28 c6
rect floor_band1 0,62,320,20 6
rect floor_band2 0,82,320,24 0
rect floor_band3 0,106,320,30 6
line carpet_edge1 100,62 80,136 c14
line carpet_edge2 220,62 240,136 c14
rect carpet 110,62,100,74 4
poly carpet_trap 101,62 219,62 239,136 81,136 4
rect chambers_door 12,22,24,42 6 e0
line chambers_door_panel1 15,25 33,25 c14
line chambers_door_panel2 15,44 33,44 c0
rect chambers_door_knob 31,43,3,3 14
rect chambers_door_open 12,22,24,42 0
poly chambers_door_open_leaf 12,22 4,20 4,62 12,64 6 e0
rect dais 116,42,88,24 6 e0
rect dais_top 120,40,80,4 14
rect bench_body 124,46,72,26 6 e0
rect bench_top 120,44,80,4 14
line bench_panel 130,52 190,52 c0
line bench_panel_b 130,66 190,66 c0
line bench_panel_l 130,52 130,66 c0
line bench_panel_r 190,52 190,66 c0
rect judge_chair 150,30,20,20 0
rect judge_body 152,36,16,14 0
rect judge_collar 158,36,4,4 15
ellipse judge_head 160,30,5,6 14
rect judge_hair 155,25,10,4 7
rect gavel_block 182,43,6,2 0
rect gavel 184,41,4,2 14
line gavel_handle 182,42 184,42 c6
rect balc_arch 304,18,16,46 0
rect balc_ajar 308,22,12,42 9
rect rail_left 0,78,72,6 6 e0
rect rail_left_post 70,72,6,22 6 e0
rect rail_right 248,78,72,6 6 e0
rect rail_right_post 244,72,6,22 6 e0
rect bar_gate 76,78,30,4 14 e0
rect bar_gate_r 214,78,30,4 14 e0
rect table_def_body 64,86,48,18 6 e0
rect table_def_top 60,84,56,3 14
line table_def_leg1 66,104 66,112 c0
line table_def_leg2 106,104 106,112 c0
rect chair_def 80,78,16,16 0
rect papers_def 72,83,10,2 15
rect table_pro_body 208,86,48,18 6 e0
rect table_pro_top 204,84,56,3 14
line table_pro_leg1 210,104 210,112 c0
line table_pro_leg2 250,104 250,112 c0
rect chair_pro 224,78,16,16 0
rect papers_pro 236,83,12,2 15
rect bench_spec_1 16,114,90,8 6 e0
rect bench_spec_top1 14,112,94,3 14
line bench_spec_leg1 20,122 20,132 c0
line bench_spec_leg2 100,122 100,132 c0
rect bench_spec_2 214,114,90,8 6 e0
rect bench_spec_top2 212,112,94,3 14
line bench_spec_leg3 220,122 220,132 c0
line bench_spec_leg4 300,122 300,132 c0`,
    cycles: [],
    overlays: []
  },
  judges_chambers: {
    version: 1,
    shot: "lamplight; quiet judge's study with book-lined walls and arched window; {desk} in centre, heavy {drapes}, arched {window}, east {doorway}; moves: nothing",
    draw: `rect back_wall 0,0,320,136 6
rect ceiling 0,0,320,18 0
rect trim_ceil 0,18,320,4 6 e0
rect rug_band_0 0,92,320,44 4
rect rug_band_1 20,96,280,40 6
rect rug_band_2 36,102,248,34 4
line rug_border 36,102 284,102 c14
line rug_border_bot 36,134 284,134 c14
rect win_recess 124,14,62,76 0
poly win_arch 124,24 155,14 186,24 186,76 124,76 1
rect win_glass 126,26,58,50 9
line win_muntin_v 155,16 155,76 c0
line win_muntin_h1 126,42 184,42 c0
line win_muntin_h2 126,58 184,58 c0
rect drape_l 112,18,16,74 4 e0
rect drape_r 182,18,16,74 4 e0
poly drape_fold_l 114,22 122,22 120,92 112,92 0
poly drape_fold_r 188,22 196,22 198,92 190,92 0
rect drape_pelmet 110,14,90,8 4 e0
line drape_pelmet_trim 110,21 200,21 c14
rect bk_case_l 0,18,108,82 0
rect shelf_l1 4,22,100,16 6 e0
rect shelf_l2 4,42,100,16 6 e0
rect shelf_l3 4,62,100,16 6 e0
rect shelf_l4 4,82,100,16 6 e0
rect bk_l1_1 8,24,12,14 4
rect bk_l1_2 21,25,10,13 14
rect bk_l1_3 32,23,14,15 0
rect bk_l1_4 47,24,10,14 4
rect bk_l1_5 58,26,12,12 14
rect bk_l1_6 71,23,16,15 4
rect bk_l1_7 88,24,12,14 0
rect bk_l2_1 6,44,14,14 14
rect bk_l2_2 21,43,12,15 4
rect bk_l2_3 34,45,8,13 0
rect bk_l2_4 43,44,14,14 4
rect bk_l2_5 58,43,10,15 14
rect bk_l2_6 69,45,16,13 0
rect bk_l2_7 86,44,14,14 4
rect bk_l3_1 8,64,10,14 4
rect bk_l3_2 19,63,14,15 14
rect bk_l3_3 34,64,12,14 0
rect bk_l3_4 47,65,10,13 4
rect bk_l3_5 58,63,16,15 0
rect bk_l3_6 75,64,12,14 14
rect bk_l3_7 88,64,12,14 4
rect bk_l4_1 6,84,14,14 14
rect bk_l4_2 21,84,12,14 0
rect bk_l4_3 34,83,14,15 4
rect bk_l4_4 49,85,10,13 14
rect bk_l4_5 60,84,12,14 4
rect bk_l4_6 73,83,14,15 0
rect bk_l4_7 88,84,14,14 14
rect doorway_frame 266,26,50,78 0
rect doorway 270,30,46,74 6
rect door_inner 274,34,42,70 0
poly door_leaf 280,34 316,34 316,104 280,104 6 e0
line door_moulding 284,40 312,40 c0
line door_moulding2 284,98 312,98 c0
rect bk_case_r 202,18,60,82 0
rect shelf_r1 206,22,52,16 6 e0
rect shelf_r2 206,42,52,16 6 e0
rect shelf_r3 206,62,52,16 6 e0
rect shelf_r4 206,82,52,16 6 e0
rect bk_r1_1 208,24,12,14 4
rect bk_r1_2 221,23,10,15 14
rect bk_r1_3 232,24,14,14 0
rect bk_r1_4 247,25,10,13 4
rect bk_r2_1 208,44,14,14 14
rect bk_r2_2 223,43,12,15 0
rect bk_r2_3 236,44,10,14 4
rect bk_r2_4 247,43,10,15 14
rect bk_r3_1 208,63,12,15 0
rect bk_r3_2 221,64,14,14 4
rect bk_r3_3 236,65,10,13 14
rect bk_r3_4 247,64,10,14 0
rect bk_r4_1 208,84,14,14 4
rect bk_r4_2 223,83,10,15 14
rect bk_r4_3 234,84,12,14 0
rect bk_r4_4 247,84,10,14 4
rect chair_back 142,52,26,30 0
rect chair_inner 145,55,20,24 4
rect chair_post_l 140,78,4,14 0
rect chair_post_r 166,78,4,14 0
rect judge_desk 104,74,102,46 0
rect judge_desk_top 102,74,106,6 6 e0
rect judge_desk_ped_l 106,80,28,40 6 e0
rect judge_desk_ped_r 176,80,28,40 6 e0
rect judge_desk_modesty 134,80,42,20 6 e0
rect judge_desk_gap 134,100,42,20 0
rect judge_desk_drw_l1 110,84,20,8 0
rect judge_desk_drw_l2 110,96,20,8 0
rect judge_desk_drw_l3 110,108,20,8 0
rect judge_desk_drw_r1 180,84,20,8 0
rect judge_desk_drw_r2 180,96,20,8 0
rect judge_desk_drw_r3 180,108,20,8 0
line judge_desk_drw_h1 118,88 122,88 c14
line judge_desk_drw_h2 118,100 122,100 c14
line judge_desk_drw_h3 118,112 122,112 c14
line judge_desk_drw_h4 188,88 192,88 c14
line judge_desk_drw_h5 188,100 192,100 c14
line judge_desk_drw_h6 188,112 192,112 c14
rect judge_desk_open 104,74,102,46 0
rect judge_desk_open_top 102,74,106,6 6 e0
rect judge_desk_open_ped_l 106,80,28,40 6 e0
rect judge_desk_open_ped_r 176,80,28,40 6 e0
rect judge_desk_open_modesty 134,80,42,20 6 e0
rect judge_desk_open_gap 134,100,42,20 0
rect judge_desk_open_drw_l1 108,82,24,10 6 e0
rect judge_desk_open_drw_l1_void 110,84,20,6 0
rect judge_desk_open_drw_l2 110,96,20,8 0
rect judge_desk_open_drw_l3 110,108,20,8 0
rect judge_desk_open_drw_r1 180,84,20,8 0
rect judge_desk_open_drw_r2 180,96,20,8 0
rect judge_desk_open_drw_r3 180,108,20,8 0
line judge_desk_open_drw_h2 118,100 122,100 c14
line judge_desk_open_drw_h3 118,112 122,112 c14
line judge_desk_open_drw_h4 188,88 192,88 c14
line judge_desk_open_drw_h5 188,100 192,100 c14
line judge_desk_open_drw_h6 188,112 192,112 c14
rect desk_blotter 134,74,42,4 0
rect lamp_base 114,72,8,2 14
line lamp_neck 118,72 118,66 c14
rect lamp_shade 112,62,14,4 14 e0
rect papers_stack 184,72,12,2 15
rect judge_desk_shadow 102,120,106,4 0`,
    cycles: [],
    overlays: []
  },
  balcony: {
    version: 1,
    shot: "institution; morning balcony overlooking {plaza} with {state flag} on pole and {doorway} into courtroom; moves: state_flag",
    draw: `rect sky_top 0,0,320,38 9
rect sky_mid 0,38,320,16 11
rect sky_low 0,54,320,8 15
rect bldg_far_1 30,36,34,26 8
rect bldg_far_2 72,40,28,22 7
rect bldg_far_3 110,32,42,30 8
rect bldg_far_4 160,42,36,20 7
rect bldg_far_5 204,28,38,34 8
rect bldg_far_6 250,38,46,24 7
line bldg_div 0,62 320,62 c0
rect plaza 0,62,320,24 7
rect plaza_shade 0,62,320,6 8
rect tree_1 64,54,14,14 2
rect tree_2 136,52,16,16 2
rect tree_3 226,54,15,14 2
rect trunk_1 70,68,2,6 0
rect trunk_2 143,68,2,6 0
rect trunk_3 232,68,2,6 0
rect court_facade 0,0,52,136 7 e0
rect doorway 12,38,28,84 0
rect doorway_arch 12,32,28,6 8
rect door_lintel 10,30,32,4 7 e0
line door_frame_l 12,38 12,122 c8
line door_frame_r 40,38 40,122 c8
rect balcony_fl 46,116,274,20 8
rect balcony_shade 46,116,274,3 0
line stone_groove_1 46,122 320,122 c0
line stone_groove_2 46,129 320,129 c0
line joint_1 100,116 100,122 c0
line joint_2 180,116 180,122 c0
line joint_3 260,116 260,122 c0
line joint_4 135,122 135,129 c0
line joint_5 220,122 220,129 c0
rect col_left 42,0,16,118 7 e0
rect col_sh_l 42,0,4,118 8
rect col_lt_l 54,0,4,118 15
rect col_right 304,0,16,118 7 e0
rect col_sh_r 304,0,4,118 8
rect col_lt_r 316,0,4,118 15
rect balustrade_top 48,92,272,6 7 e0
line bal_top_hilite 48,92 320,92 c15
rect bal_base 48,112,272,5 7 e0
line bal_base_sh 48,116 320,116 c0
rect post_l 48,88,12,28 7 e0
rect post_m1 114,88,10,28 7 e0
rect post_m2 184,88,10,28 7 e0
rect post_m3 254,88,10,28 7 e0
rect post_r 308,88,12,28 7 e0
rect baluster_1 66,98,5,14 7 e0
rect baluster_2 78,98,5,14 7 e0
rect baluster_3 90,98,5,14 7 e0
rect baluster_4 102,98,5,14 7 e0
rect baluster_5 130,98,5,14 7 e0
rect baluster_6 142,98,5,14 7 e0
rect baluster_7 154,98,5,14 7 e0
rect baluster_8 166,98,5,14 7 e0
rect baluster_9 200,98,5,14 7 e0
rect baluster_10 212,98,5,14 7 e0
rect baluster_11 224,98,5,14 7 e0
rect baluster_12 236,98,5,14 7 e0
rect baluster_13 270,98,5,14 7 e0
rect baluster_14 282,98,5,14 7 e0
rect baluster_15 294,98,5,14 7 e0
rect flag_base 114,84,10,5 8 e0
rect state_flag_pole 118,12,2,74 15
line flag_shadow 120,86 122,116 c0
rect flag_finial 117,10,4,3 7 e0
rect state_flag_f1 120,14,28,18 1 e0
rect state_flag_seal 130,19,8,8 7
rect state_flag_gold 132,21,4,4 15`,
    cycles: [
      {
        name: "flag_flutter",
        areas: ["state_flag_f1", "state_flag_seal"],
        colors: [1, 8],
        style: "pingpong",
        ms: 400
      }
    ],
    overlays: []
  }
};

export const endings = {
  present_ledger_to_judge: {
    version: 1,
    shot: "lamplight: Judge Harrison slams his gavel over the opened ledgers at his high bench, defense attorney Arthur Vance standing before him; moves: nothing",
    draw: `rect wall_top 0,0,320,38 0
rect wall_mid 0,38,320,42 6
rect wainscot_trim 0,38,320,3 0
rect wainscot_panel1 10,43,32,35 0
rect wainscot_in1 12,45,28,31 6
rect wainscot_panel2 48,43,32,35 0
rect wainscot_in2 50,45,28,31 6
rect wainscot_panel3 240,43,32,35 0
rect wainscot_in3 242,45,28,31 6
rect wainscot_panel4 278,43,32,35 0
rect wainscot_in4 280,45,28,31 6
rect win_l 18,6,20,30 9
rect win_r 282,6,20,30 9
line win_l_mull 28,6 28,36 c0
line win_l_trans 18,20 38,20 c0
line win_r_mull 292,6 292,36 c0
line win_r_trans 282,20 302,20 c0
rect floor_back 0,80,320,20 6
rect floor_mid 0,100,320,20 0
rect floor_front 0,120,320,16 6
line floor_line1 0,100 320,100 c6
line floor_line2 0,120 320,120 c0
rect door_chambers 248,34,26,46 0
rect door_inner 250,36,22,44 6
rect bench_base 90,44,140,56 0
rect bench_face 94,48,132,50 6
rect bench_panel_l 100,54,34,40 0
rect bench_panel_mid 143,54,34,40 0
rect bench_panel_r 186,54,34,40 0
rect bench_p_in_l 102,56,30,36 6
rect bench_p_in_m 145,56,30,36 6
rect bench_p_in_r 188,56,30,36 6
rect bench_top 84,40,152,6 14
rect bench_top_edge 84,45,152,2 6
rect judge_chair 148,16,24,32 0
rect judge_seat 150,18,20,28 4
ellipse judge_head 160,20,5,6 14
rect judge_hair 155,16,10,4 7
poly judge_robe 148,26 172,26 178,44 142,44 0
poly judge_collar 158,26 162,26 160,30 15
rect judge_arm_l 142,28,8,14 0
poly judge_arm_r 168,26 178,32 174,38 165,30 0
line gavel_handle 176,34 184,41 c14
rect gavel_head 181,39,8,5 6
rect gavel_strike 180,44,10,2 14
rect ledger_cover 134,41,28,5 4
rect ledger_pages 136,39,24,3 15
line ledger_spine 148,39 148,44 c0
rect doc_false 116,42,14,3 15
line doc_false_line 118,43 128,43 c0
ellipse vance_head 74,68,5,6 14
poly vance_hair 69,63 79,64 78,68 69,67 0
poly vance_body 68,74 80,74 83,108 67,108 0
rect vance_tie 74,75,2,12 4
rect vance_collar 73,74,4,2 15
poly vance_arm_r 79,76 88,88 84,90 77,78 0
poly vance_arm_l 69,76 88,58 92,60 71,80 0
rect vance_cuff 88,57,4,3 15
ellipse vance_hand 93,57,3,2 14
rect vance_leg_l 68,108,6,24 0
rect vance_leg_r 76,108,6,24 0
rect vance_shoe_l 66,131,8,4 0
rect vance_shoe_r 76,131,8,4 0
rect spect_rail_l 0,94,60,4 0
rect spect_rail_r 260,94,60,4 0
rect spect_post_l1 15,98,4,20 0
rect spect_post_l2 45,98,4,20 0
rect spect_post_r1 275,98,4,20 0
rect spect_post_r2 305,98,4,20 0
rect bench_spec_l 0,116,54,6 6
rect bench_spec_r 266,116,54,6 6`,
    cycles: []
  },
  confide_in_inspector: {
    version: 1,
    shot: "cellar; the tax inspector in the basement archive inspecting the open ledger under the bare bulb as Arthur Vance presents the final evidence; moves: bare bulb light flickers",
    draw: `rect bg_wall 0,0,320,86 8
rect bg_brick_shadow 0,0,320,86 mix:0,8@0.5
line mortar_1 0,16 320,16 c0
line mortar_2 0,34 320,34 c0
line mortar_3 0,52 320,52 c0
line mortar_4 0,70 320,70 c0
rect shelf_l 0,10,58,110 0
rect shelf_l_up 2,12,54,4 6
rect shelf_l_mid1 2,38,54,4 6
rect shelf_l_mid2 2,64,54,4 6
rect shelf_l_mid3 2,90,54,4 6
rect binders_l1 4,16,10,22 4
rect binders_l2 15,16,12,22 1
rect binders_l3 28,16,10,22 6
rect binders_l4 39,16,14,22 8
rect binders_l5 4,42,12,22 8
rect binders_l6 17,42,14,22 4
rect binders_l7 32,42,11,22 1
rect binders_l8 44,42,10,22 6
rect shelf_r 264,10,56,110 0
rect shelf_r_up 266,12,52,4 6
rect shelf_r_mid1 266,38,52,4 6
rect shelf_r_mid2 266,64,52,4 6
rect binders_r1 268,16,12,22 6
rect binders_r2 281,16,14,22 4
rect binders_r3 296,16,10,22 1
rect binders_r4 307,16,10,22 8
rect binders_r5 268,42,14,22 1
rect binders_r6 283,42,11,22 8
rect binders_r7 295,42,12,22 6
rect floor_deep 0,86,320,14 1
rect floor_mid 0,100,320,18 8
rect floor_front 0,118,320,18 0
poly floor_light 90,86 230,86 260,135 60,135 6
poly floor_core 115,86 205,86 235,135 85,135 14
line cord 160,0 160,28 c0
rect socket 158,26,4,4 8
ellipse bulb_glow 160,34,16,12 mix:14,6@0.5
ellipse bulb 160,33,5,6 14
dots bulb_hot 160,33 160,34 c15
rect table_top 108,74,104,8 0
rect table_wood 110,76,100,5 6
rect table_leg_l 114,81,6,36 0
rect table_leg_r 200,81,6,36 0
poly table_shade 100,116 220,116 210,122 110,122 0
rect case_body 116,66,22,9 0
rect case_lit 118,67,18,7 6
rect case_lock 125,69,4,3 14
poly vance_body 82,62 98,62 104,118 78,118 1
poly vance_arm_r 92,66 122,66 120,72 94,72 1
poly vance_hand 121,67 127,67 127,71 121,71 6
ellipse vance_head 90,52,6,7 6
rect vance_hair 85,46,12,6 0
rect vance_leg_l 82,118,7,16 0
rect vance_leg_r 93,118,7,16 0
poly insp_body 218,60 236,60 240,118 214,118 8
poly insp_coat_front 218,60 226,60 220,118 214,118 0
ellipse insp_head 228,50,6,7 6
rect insp_hat 220,44,16,4 0
rect insp_hat_top 223,39,10,6 0
poly insp_arm_l 220,66 172,66 174,72 222,72 8
poly insp_hand 170,67 175,67 175,71 170,71 6
rect insp_leg_l 218,118,7,16 0
rect insp_leg_r 230,118,7,16 0
poly ledger_l 140,68 158,64 158,74 140,73 15
poly ledger_r 158,64 176,68 176,73 158,74 7
line ledger_spine 158,64 158,74 c0
line ledger_bind_l 143,69 156,66 c0
line ledger_bind_r 160,66 173,69 c8
rect agent_door 234,36,24,50 0
poly agent_body 238,48 250,48 252,86 236,86 0
ellipse agent_head 244,42,4,5 6
rect agent_hat 239,38,10,3 0`,
    cycles: [
      {
        name: "bulb_flicker",
        areas: ["bulb_glow", "floor_core"],
        colors: [14, 6],
        style: "flicker",
        ms: [600, 2400]
      }
    ]
  }
};

export const cover = {
  shot: "the tower, lamplight, the monolithic courtroom bench looming over the attorney with a glowing green desk lamp and balanced scales of justice; will the ledger prove innocence before the gavel falls? moves: desk lamp flicker, dust motes drifting in the window beam",
  draw: `rect bg_base 0,120,480,350 0
rect wall_back 0,120,480,180 6
rect wall_shade 0,120,480,60 0
rect panel_left 20,130,90,160 0
rect panel_l_in 26,136,78,148 6
rect panel_right 370,130,90,160 0
rect panel_r_in 376,136,78,148 6
rect window_arch 200,120,80,100 1
poly window_top 200,140 240,122 280,140 1
rect win_pane_l 206,144,32,70 9
rect win_pane_r 242,144,32,70 9
line win_mullion 239,122 239,214 c0
line win_transom 200,175 280,175 c0
poly light_shaft 200,150 280,150 380,380 100,380 mix:14,6@0.5
rect bench_tier3 120,190,240,40 0
rect bench_tier3_face 124,194,232,32 6
rect bench_tier2 100,225,280,50 0
rect bench_tier2_top 102,226,276,6 14
rect bench_tier2_face 104,232,272,40 6
rect bench_panel_1 114,238,48,30 0
rect bench_p1_in 117,241,42,24 6
rect bench_panel_2 178,238,52,30 0
rect bench_p2_in 181,241,46,24 6
rect bench_panel_3 250,238,52,30 0
rect bench_p3_in 253,241,46,24 6
rect bench_panel_4 318,238,48,30 0
rect bench_p4_in 321,241,42,24 6
rect bench_main 70,270,340,90 0
rect bench_ledge 66,270,348,10 14
rect bench_face 74,280,332,80 6
rect panel_m1 88,290,64,62 0
rect panel_m1_in 92,294,56,54 6
rect panel_m2 168,290,64,62 0
rect panel_m2_in 172,294,56,54 6
rect panel_m3 248,290,64,62 0
rect panel_m3_in 252,294,56,54 6
rect panel_m4 328,290,64,62 0
rect panel_m4_in 332,294,56,54 6
rect judge_chair 216,145,48,75 0
rect judge_c_top 220,140,40,10 4
rect judge_body 224,165,32,55 0
ellipse judge_head 240,158,10,12 0
rect judge_collar 236,170,8,8 15
rect seal_plate 220,200,40,24 14
rect seal_inner 224,203,32,18 6
ellipse seal_round 240,212,7,7 14
rect flag_pole_l 130,135,4,110 14
poly flag_fabric_l 134,140 165,150 160,195 134,185 4
rect flag_pole_r 346,135,4,110 14
poly flag_fabric_r 346,140 315,150 320,195 346,185 1
line scale_stand 240,240 240,268 c14
line scale_beam 222,244 258,248 c14
line scale_cord_l1 222,244 216,256 c14
line scale_cord_l2 222,244 228,256 c14
poly scale_pan_l 214,256 230,256 222,260 14
line scale_cord_r1 258,248 252,260 c14
line scale_cord_r2 258,248 264,260 c14
poly scale_pan_r 250,260 266,260 258,264 14
rect gavel_block 290,265,18,4 0
rect gavel_head 284,258,12,6 6
line gavel_handle 296,261 306,255 c14
rect lamp_base 140,265,14,4 14
line lamp_stem 147,265 147,255 c14
rect lamp_shade 138,250,20,8 2
rect lamp_glow 136,258,24,10 14
rect floor_band1 0,360,480,30 0
rect floor_band2 0,390,480,40 6
rect floor_band3 0,430,480,40 0
rect table_counsel 140,410,200,60 0
rect table_top 136,406,208,8 6
rect briefcase 160,396,28,18 0
rect brief_lock 172,404,4,4 14
rect ledger 270,402,32,8 15
rect ledger_spine 268,402,4,8 4
poly lawyer_torso 225,320 255,320 262,420 218,420 0
ellipse lawyer_head 240,308,11,14 0
rect lawyer_collar 237,322,6,8 15
poly lawyer_larm 225,324 212,360 220,380 228,360 0
poly lawyer_rarm 255,324 268,355 260,380 252,360 0
rect lawyer_lleg 222,420,14,50 0
rect lawyer_rleg 244,420,14,50 0
line rim_light_lawyer 225,310 212,360 c14
line rim_light_bench 66,270 414,270 c14`,
  cycles: [
    {
      name: "desk_lamp_flicker",
      areas: ["lamp_glow"],
      colors: [14, 10, 14, 15],
      style: "flicker",
      ms: [400, 850]
    },
    {
      name: "window_pulse",
      areas: ["win_pane_l", "win_pane_r"],
      colors: [9, 11, 9, 1],
      style: "pingpong",
      ms: 1100
    }
  ],
  loops: [
    {
      name: "dust_motes",
      at: [230, 190],
      frames: [
        ["....e...........", "................", ".........e......", "................", "...e............"],
        [".....e..........", "....e...........", "................", ".........e......", "................"],
        ["................", ".....e..........", "....e...........", "................", ".........e......"],
        ["...e............", "................", ".....e..........", "....e...........", "................"]
      ],
      style: "loop",
      ms: 320
    }
  ],
  titleAt: "top"
};

// The colour the cover and the box art stand on, as the world states it (BRIEF.md §7); a world that states none has none: the game measures it from the rooms.
export const bg = 8;
