// Pictures for "The Golden Gramophone" (shared by the world's languages): one per room (11) and one per ending (2), as the world's AI drew them in the short notation
// (BRIEF.md §7); the poster of its page (cover) and its box art. Written by tools/world.mjs add from the hand-in.

export default {
  private_office: {
    version: 1,
    shot: "noon; private investigator's office with sunlit blinds, battered {desk}, filing cabinet, and the north frosted-glass {office exit door}; moves: nothing",
    draw: `rect back_wall 0,0,320,80 6
rect baseboard 0,78,320,4 0
rect floor_far 0,82,320,18 6
rect floor_mid 0,100,320,18 4
rect floor_near 0,118,320,18 6
line plank_1 40,82 20,135 c0
line plank_2 110,82 90,135 c0
line plank_3 210,82 230,135 c0
line plank_4 280,82 300,135 c0
rect window_frame 18,12,60,60 0
rect window_inset 20,14,56,56 14
rect blind_slat_1 20,17,56,2 6
rect blind_slat_2 20,23,56,2 6
rect blind_slat_3 20,29,56,2 6
rect blind_slat_4 20,35,56,2 6
rect blind_slat_5 20,41,56,2 6
rect blind_slat_6 20,47,56,2 6
rect blind_slat_7 20,53,56,2 6
rect blind_slat_8 20,59,56,2 6
rect blind_slat_9 20,65,56,2 6
line blind_cord_l 34,14 34,68 c0
line blind_cord_r 62,14 62,68 c0
rect sunbeam_wall 78,35,44,45 14
line beam_stripe_1 78,41 122,41 c6
line beam_stripe_2 78,49 122,49 c6
line beam_stripe_3 78,57 122,57 c6
line beam_stripe_4 78,65 122,65 c6
rect office_exit_door_frame 128,14,64,68 0
rect office_exit_door 131,17,58,65 6
rect office_exit_door_pane 137,23,46,38 11
rect office_exit_door_shadow 137,23,46,4 7
rect office_exit_door_lower 137,66,46,14 0
rect office_exit_door_panel 139,68,42,10 6
ellipse office_exit_door_knob 180,52,2,2 14
rect office_exit_door_knob_sh 181,53,1,1 0
rect cabinet_sh 246,82,38,4 0
rect cabinet_side 248,32,34,50 8
rect cabinet_front 250,30,30,52 7
rect cab_dr_1 252,33,26,10 8
rect cab_dr_2 252,46,26,10 8
rect cab_dr_3 252,59,26,10 8
rect cab_dr_4 252,71,26,9 8
rect cab_handle_1 263,37,4,2 15
rect cab_handle_2 263,50,4,2 15
rect cab_handle_3 263,63,4,2 15
rect cab_handle_4 263,75,4,2 15
rect desk_shadow 70,114,116,14 0
rect desk_l_leg 78,92,10,26 0
rect desk_r_ped 152,86,30,32 0
rect desk_r_front 154,88,26,28 6
rect desk_dr_1 156,91,22,7 0
rect desk_dr_2 156,100,22,7 0
rect desk_dr_3 156,109,22,6 0
line desk_pull_1 165,94 169,94 c14
line desk_pull_2 165,103 169,103 c14
line desk_pull_3 165,112 169,112 c14
rect desk_modesty 88,86,64,16 0
rect desk_top_thick 72,83,116,6 0
poly desk_top 72,83 78,74 192,74 188,83 6
rect desk_top_lit 82,75,36,8 14
rect desk_blotter 106,76,34,7 8
rect desk_blotter_inner 108,77,30,5 2
rect paper_stack 92,76,10,5 15
rect paper_page 90,77,8,4 7
rect ashtray 146,77,6,3 7
rect mug 141,75,4,5 15
rect mug_shadow 143,76,2,4 7
rect chair_shadow 110,120,22,6 0
rect chair_seat 112,96,18,6 0
rect chair_back 114,84,14,12 8
rect chair_back_in 116,86,10,8 0
line chair_leg_l 115,102 113,122 c0
line chair_leg_r 127,102 129,122 c0
line chair_stem 121,102 121,118 c0
line chair_cross 113,118 129,118 c0
rect wastebasket 62,94,12,16 8
rect wastebasket_in 63,94,10,3 0
rect crumpled_paper 65,93,4,3 15
rect coat_stand_sh 222,86,10,4 0
line coat_stand_pole 227,30 227,88 c0
line coat_stand_l 227,88 222,90 c0
line coat_stand_r 227,88 232,90 c0
line coat_hook_l 227,34 223,31 c0
line coat_hook_r 227,34 231,31 c0
poly fedora_brim 220,33 234,31 232,34 218,36 8
rect fedora_crown 223,26,8,7 8
rect fedora_ribbon 223,31,8,2 0`,
    cycles: [],
    overlays: [{ object: "brass_office_key", at: [124, 77] }, { object: "transistor_radio", at: [164, 72] }]
  },
  outer_hallway: {
    version: 1,
    shot: "institution; looking north down a drab {hallway} toward double frosted {exit doors} leading to the street, flanked by office {doors} along waxed linoleum floor; moves: nothing",
    draw: `rect ceil 0,0,320,34 8
rect ceil_panel_l 30,2,70,26 7
rect ceil_panel_m 125,2,70,26 7
rect ceil_panel_r 220,2,70,26 7
rect lamp_far 150,14,20,4 15
rect lamp_mid 144,4,32,5 15
rect wall_back 120,34,80,62 8
poly wall_l 0,34 120,34 120,96 0,118 7
poly wall_r 320,34 200,34 200,96 320,118 7
rect baseboard_back 120,93,80,3 0
poly baseboard_l 0,115 120,93 120,96 0,118 0
poly baseboard_r 320,115 200,93 200,96 320,118 0
rect street_exit_frame 134,42,52,51 0
rect street_exit_glass_l 137,45,21,46 15
rect street_exit_glass_r 162,45,21,46 15
rect street_exit_shade_l 137,45,21,20 7
rect street_exit_shade_r 162,45,21,20 7
line street_exit_div 160,42 160,93 c0
line street_exit_push_l 137,68 158,68 c8
line street_exit_push_r 162,68 183,68 c8
poly door_l1 18,48 46,44 46,108 18,114 8
rect door_l1_inner 22,51,20,53 0
rect door_l1_panel_top 24,54,16,22 8
rect door_l1_panel_bot 24,80,16,21 8
poly door_l2 70,43 96,40 96,99 70,103 8
rect door_l2_inner 74,45,18,48 0
rect door_l2_panel_top 76,47,14,20 8
rect door_l2_panel_bot 76,71,14,19 8
poly door_r2 224,40 250,43 250,103 224,99 8
rect door_r2_inner 228,45,18,48 0
rect door_r2_panel_top 230,47,14,20 8
rect door_r2_panel_bot 230,71,14,19 8
poly door_r1 274,44 302,48 302,114 274,108 8
rect door_r1_inner 278,51,20,53 0
rect door_r1_panel_top 280,54,16,22 8
rect door_r1_panel_bot 280,80,16,21 8
poly trans_l1 18,39 46,36 46,43 18,46 7 e0
poly trans_l2 70,36 96,35 96,39 70,41 7 e0
poly trans_r2 224,35 250,36 250,41 224,39 7 e0
poly trans_r1 274,36 302,39 302,46 274,43 7 e0
poly floor_band_far 120,96 200,96 216,104 104,104 8
poly floor_band_mid 104,104 216,104 246,116 74,116 0
poly floor_band_fore 74,116 246,116 320,136 0,136 8
poly floor_refl_exit 134,96 186,96 198,116 122,116 mix:8,7@0.5
poly floor_refl_lamp 136,116 184,116 200,136 120,136 mix:8,7@0.5
line seam_far 104,104 216,104 c0
line seam_mid 74,116 246,116 c8
line seam_tile_l1 138,104 122,116 c0
line seam_tile_r1 182,104 198,116 c0
line seam_tile_l2 110,116 80,136 c0
line seam_tile_m1 160,116 160,136 c0
line seam_tile_r2 210,116 240,136 c0
rect plant_pot 106,86,10,10 0
rect plant_dirt 107,87,8,2 8
poly plant_leaf1 110,87 106,78 111,81 2
poly plant_leaf2 111,87 115,75 113,82 10
poly plant_leaf3 112,87 118,80 113,84 2
ellipse brass_plate_l 50,75,2,4 14
ellipse brass_plate_r 270,75,2,4 14`,
    cycles: [],
    overlays: [{ object: "birthday_invitation", at: [152, 108] }]
  },
  busy_street: {
    version: 1,
    shot: "noon; bustling sunny 1969 city avenue with a pawnshop {awning} to the east, concrete {sidewalk}, passing {car}, and tall brownstone office facades; moves: nothing",
    draw: `rect sky 0,0,320,50 9
rect sky_grad 0,38,320,12 11
rect bldg_far_w 0,10,65,40 7
rect bldg_far_m 110,5,50,45 8
rect bldg_far_e 250,15,70,35 7
rect bldg_brick_w 0,25,90,85 6
rect bldg_brick_w_shade 0,25,15,85 0
rect bldg_brick_e 215,20,105,90 6
rect win_w1 25,35,14,20 1
rect win_w2 55,35,14,20 1
rect win_w3 25,65,14,20 1
rect win_w4 55,65,14,20 1
rect win_w_glaze1 27,37,4,16 11
rect win_w_glaze2 57,37,4,16 11
rect win_w_glaze3 27,67,4,16 11
rect win_w_glaze4 57,67,4,16 11
rect pawn_facade 215,45,105,65 6
rect pawn_door 230,68,28,42 0
rect pawn_door_inner 232,70,24,40 1
rect pawn_window 268,68,45,35 1
rect pawn_window_glaze 272,72,8,27 11
poly awning 220,54 315,54 305,68 210,68 4
poly awn_stripe1 230,54 242,54 235,68 223,68 15
poly awn_stripe2 254,54 266,54 259,68 247,68 15
poly awn_stripe3 278,54 290,54 283,68 271,68 15
poly awn_stripe4 302,54 314,54 307,68 295,68 15
rect awn_valance 210,68,95,4 4
rect awn_shadow 225,72,85,6 0
rect pawn_sign_board 235,46,70,7 14
rect pawn_sign_trim 236,47,68,5 6
rect road_band1 0,80,320,12 8
rect road_band2 0,92,320,14 8
line road_divide1 20,86 50,86 c14
line road_divide2 90,86 130,86 c14
line road_divide3 170,86 210,86 c14
line road_divide4 250,86 290,86 c14
rect car_shadow 95,95,72,6 0
rect car_body 96,82,68,14 4
poly car_cab 110,74 150,74 156,82 105,82 4
rect car_windscreen 112,75,14,7 11
rect car_side_win 128,75,20,7 9
rect car_rear_win 150,75,4,7 11
rect car_bumper_f 94,90,4,5 7
rect car_bumper_r 162,90,3,5 7
rect car_wheel_f 105,89,12,12 0
rect car_wheel_r 145,89,12,12 0
ellipse car_hub_f 110,95,3,3 7
ellipse car_hub_r 150,95,3,3 7
rect curb 0,104,320,4 8
rect curb_edge 0,107,320,1 15
rect sw_far 0,108,320,7 7
rect sw_mid 0,115,320,10 7
rect sw_near 0,125,320,11 7
line sw_crack_1 40,108 35,135 c8
line sw_crack_2 110,108 102,135 c8
line sw_crack_3 185,108 178,135 c8
line sw_crack_4 260,108 252,135 c8
line sw_h1 0,115 320,115 c8
line sw_h2 0,125 320,125 c8
rect hydrant_shadow 78,118,10,4 0
rect hydrant_base 80,114,6,5 4
rect hydrant_body 81,109,4,6 4
rect hydrant_top 80,107,6,2 14
rect post_shadow 195,116,8,3 0
rect post_base 198,111,2,6 8
rect post_head 196,107,6,4 7
poly ped1_legs 52,106 58,106 60,118 50,118 0
rect ped1_torso 51,94,8,12 14
rect ped1_arm 49,95,2,9 14
ellipse ped1_head 55,90,3,3 6
poly ped2_dress 138,105 146,105 149,119 135,119 10
rect ped2_torso 139,94,7,11 12
ellipse ped2_head 142,89,3,3 6
poly ped3_legs 165,103 171,103 173,115 163,115 1
rect ped3_coat 164,92,8,12 6
ellipse ped3_head 168,88,3,3 6
rect ped3_hat 165,86,7,2 6`,
    cycles: [],
    overlays: []
  },
  pawnshop_front: {
    version: 1,
    shot: "lamplight: dusty 1969 pawnshop interior with {cluttered counter}, shadowy {pawnbroker}, stacked vintage televisions and guitars, with a reinforced door in the south background; moves: fluorescent bulb flicker",
    draw: `rect back_wall 0,0,320,80 8
rect ceiling 0,0,320,24 0
rect arch_north 120,24,80,56 0
rect north_room_bg 122,26,76,54 8
rect north_records_shelf 126,42,68,36 6
line shelf_lines 126,54 194,54 c0
line shelf_lines_2 126,66 194,66 c0
rect record_sleeves_1 128,44,14,10 4
rect record_sleeves_2 144,44,14,10 14
rect record_sleeves_3 160,44,14,10 9
rect record_sleeves_4 176,44,14,10 12
rect record_sleeves_5 130,56,16,10 1
rect record_sleeves_6 150,56,14,10 2
rect record_sleeves_7 168,56,18,10 5
rect door_frame 82,32,30,48 0
rect pawnbroker_office_door 84,34,26,46 8 e0
line pawnbroker_office_door_reinforce1 84,48 110,48 c0
line pawnbroker_office_door_reinforce2 84,62 110,62 c0
rect pawnbroker_office_door_plate 94,52,6,8 7
dots pawnbroker_office_door_rivets 86,36 108,36 86,76 108,76 c7
rect west_exit_frame 0,20,40,64 0
rect west_exit_light 0,24,36,56 1
rect west_exit_sill 0,76,36,4 6
rect floor_base 0,78,320,58 6
rect floor_band_mid 0,92,320,44 6
rect floor_band_fore 0,110,320,26 0
line floor_plank1 0,92 320,92 c0
line floor_plank2 0,110 320,110 c0
line floor_seam1 45,78 45,92 c0
line floor_seam2 110,78 110,92 c0
line floor_seam3 220,78 220,92 c0
line floor_seam4 75,92 75,110 c0
line floor_seam5 160,92 160,110 c0
line floor_seam6 260,92 260,110 c0
line floor_seam7 30,110 30,136 c8
line floor_seam8 120,110 120,136 c8
line floor_seam9 205,110 205,136 c8
line floor_seam10 280,110 280,136 c8
rect east_display_bg 280,36,40,44 0
rect east_case_glass 284,40,36,36 9
rect east_case_velvet 286,62,34,12 4
rect east_ring_box1 292,64,6,5 14
rect east_ring_box2 304,64,6,5 15
rect fl_fixture 110,12,100,5 8 e0
rect fl_bulb 112,14,96,2 15
poly light_beam 112,17 208,17 250,78 70,78 mix:14,6@0.5
rect tv_stack_base 36,68,34,26 6 e0
rect tv_stack_screen1 40,72,20,18 8 e0
ellipse tv_knob1 64,74,2,2 0
ellipse tv_knob2 64,80,2,2 0
rect tv_stack_top 42,48,24,20 6 e0
rect tv_stack_screen2 45,52,14,12 7 e0
line tv_antenna_l 50,48 42,34 c7
line tv_antenna_r 58,48 66,34 c7
poly guitar1_body 214,64 224,58 228,68 222,80 212,78 4 e0
line guitar1_neck 222,60 236,42 c6
rect guitar1_head 235,39,4,5 6
poly guitar2_body 228,68 238,62 242,72 236,84 226,82 14 e0
line guitar2_neck 236,64 250,46 c6
rect guitar2_head 249,43,4,5 6
rect amp_box 244,68,28,30 8 e0
rect amp_grille 248,72,20,22 0
line amp_stripe 248,82 268,82 c7
rect pawnbroker_head 150,42,12,12 6
poly pawnbroker_hair 149,42 163,42 163,45 150,46 0
rect pawnbroker_torso 144,54,24,26 8 e0
line pawnbroker_tie 155,54 155,68 c4
rect cluttered_counter 100,74,120,28 6 e0
rect cluttered_counter_lip 98,72,124,4 14 e0
rect cluttered_counter_front 102,78,116,24 6
line cluttered_counter_shadow 100,102 220,102 c0
rect cluttered_counter_register 106,60,18,14 8 e0
rect cluttered_counter_regtop 108,54,14,6 7 e0
rect cluttered_counter_scale 178,66,16,8 7 e0
rect cluttered_counter_tray 174,64,24,2 15
rect cluttered_counter_papers 132,71,22,3 15
rect cluttered_counter_glassjar 162,62,10,12 9 e0
rect cluttered_counter_jar_lid 163,60,8,2 14
rect poster_wall 84,18,16,12 12 e0`,
    cycles: [
      { name: "flicker_bulb", areas: ["fl_bulb"], colors: [15, 7, 8], style: "flicker", ms: [400, 1400] }
    ],
    overlays: [{ object: "silver_dollar", at: [140, 69] }]
  },
  record_corner: {
    version: 1,
    shot: "lamplight: a cozy 1969 pawnshop vinyl alcove with stacks of cardboard {crates} full of record albums, groovy psychedelic music {posters} pinned to the wood wall, and a colorful {birthday gift tag} dangling from a crate; moves: nothing.",
    draw: `rect wall_back 0,0,320,86 6
rect wall_panel_1 10,6,64,74 0 e6
rect wall_panel_2 84,6,68,74 0 e6
rect wall_panel_3 162,6,72,74 0 e6
rect wall_panel_4 244,6,66,74 0 e6
line beam_top 0,5 320,5 c0
line beam_mid 0,85 320,85 c0
rect poster_left 22,12,40,56 4
rect poster_l_inner 26,16,32,48 14
ellipse poster_l_sun 42,36,12,12 12
poly poster_l_psy 32,54 52,54 46,38 38,38 4
rect poster_center 96,10,46,62 1
poly poster_c_shape1 98,12 140,12 119,42 14
poly poster_c_shape2 98,70 140,70 119,40 12
ellipse poster_c_orb 119,41,7,7 15
rect poster_right 174,14,48,58 2
rect poster_r_band1 178,18,40,14 14
rect poster_r_band2 178,36,40,14 4
rect poster_r_band3 178,54,40,14 12
rect poster_far_right 256,12,44,60 14
ellipse poster_fr_circ 278,42,16,16 4
ellipse poster_fr_inner 278,42,8,8 0
rect floor_strip_1 0,86,320,12 0
rect floor_strip_2 0,98,320,16 6
rect floor_strip_3 0,114,320,22 4
line plank_line_1 40,98 30,136 c0
line plank_line_2 110,86 95,136 c0
line plank_line_3 185,86 175,136 c0
line plank_line_4 260,86 250,136 c0
rect crate_table 30,76,260,14 6 e0
rect crate_table_top 28,74,264,4 14
rect crate_leg_1 42,88,12,38 0
rect crate_leg_2 266,88,12,38 0
rect crate_mid_base 110,84,100,38 6 e0
rect crate_mid_shade 110,98,100,24 0
rect crate_l 46,58,54,34 6 e0
rect crate_l_face 48,64,50,26 14
rect crate_l_inside 48,60,50,6 0
rect vinyl_l1 50,52,8,14 0
rect vinyl_l2 60,50,8,16 7
rect vinyl_l3 70,53,8,13 4
rect vinyl_l4 80,49,8,17 14
rect vinyl_l5 89,51,7,15 1
rect crate_m 120,54,62,38 6 e0
rect crate_m_face 122,60,58,30 14
rect crate_m_inside 122,56,58,6 0
rect vinyl_m1 125,46,10,16 15
rect vinyl_m2 137,44,10,18 4
rect vinyl_m3 149,47,10,15 1
rect vinyl_m4 161,43,10,19 7
rect vinyl_m5 172,45,8,17 0
rect crate_r 202,60,56,32 6 e0
rect crate_r_face 204,66,52,24 14
rect crate_r_inside 204,62,52,6 0
rect vinyl_r1 206,53,8,15 4
rect vinyl_r2 216,50,8,18 0
rect vinyl_r3 226,52,8,16 14
rect vinyl_r4 236,49,8,19 7
rect vinyl_r5 246,54,8,14 1
rect crate_floor_l 20,96,52,36 6 e0
rect crate_fl_face 22,102,48,28 14
rect crate_fl_inside 22,98,48,6 0
rect vinyl_fl1 25,90,10,14 1
rect vinyl_fl2 37,88,10,16 4
rect vinyl_fl3 49,89,10,15 0
rect vinyl_fl4 59,91,9,13 7
rect crate_floor_r 230,94,58,38 6 e0
rect crate_fr_face 232,100,54,30 14
rect crate_fr_inside 232,96,54,6 0
rect vinyl_fr1 236,86,10,16 0
rect vinyl_fr2 248,84,10,18 15
rect vinyl_fr3 260,87,10,15 4
rect vinyl_fr4 272,85,10,17 1
line birthday_gift_tag_string 174,68 184,76 c15
poly birthday_gift_tag 182,75 192,72 198,82 188,85 12 e0
ellipse birthday_gift_tag_hole 185,75,1,1 0
rect birthday_gift_tag_ribbon 187,77,6,4 14`,
    cycles: [],
    overlays: [{ object: "silver_dollar", at: [148, 120] }]
  },
  jewelry_counter: {
    version: 1,
    shot: "lamplight; a long illuminated glass jewelry counter displaying curios and watches, with shelves on dark wood paneling; {glass case}; moves: nothing",
    draw: `rect bg 0,0,320,136 0
rect wall_top 0,0,320,38 6
rect wall_mid 0,38,320,34 6
line panel_div0 40,0 40,72 c0
line panel_div1 96,0 96,72 c0
line panel_div2 160,0 160,72 c0
line panel_div3 224,0 224,72 c0
line panel_div4 280,0 280,72 c0
rect trim_mould 0,36,320,3 0
rect trim_mould_hi 0,37,320,1 14
rect floor_far 0,72,320,18 6
rect floor_mid 0,90,320,22 4
rect floor_near 0,112,320,24 6
line floor_seam1 0,90 320,90 c0
line floor_seam2 0,112 320,112 c0
line plank_a 48,72 40,90 c0
line plank_b 120,72 108,90 c0
line plank_c 200,72 186,90 c0
line plank_d 272,72 258,90 c0
line plank_e 32,90 20,112 c0
line plank_f 100,90 84,112 c0
line plank_g 180,90 160,112 c0
line plank_h 254,90 232,112 c0
line plank_i 16,112 0,135 c0
line plank_j 78,112 56,135 c0
line plank_k 154,112 130,135 c0
line plank_l 226,112 200,135 c0
rect shelf_back 50,14,220,18 0
rect shelf_wood 46,31,228,4 6
line shelf_edge 46,31 274,31 c14
line shelf_shadow 46,35 274,35 c0
rect clock_body 148,15,24,16 6
rect clock_face 152,19,16,10 14
rect clock_top 154,12,12,3 14
rect clock_glass 154,21,4,4 15
rect curio_box 80,22,18,9 4
rect curio_lid 78,20,22,3 14
rect curio_plate 198,18,16,13 8
ellipse curio_plaque 206,24,5,5 14
rect flask 234,20,10,11 1
rect flask_neck 237,17,4,3 9
rect flask_cork 238,15,2,2 6
rect west_exit_arch 0,20,24,116 0
rect west_exit_jamb 22,20,4,116 6
rect glass_case 36,52,248,58 0
rect glass_case_base 36,88,248,22 6
rect glass_case_base_trim 36,88,248,2 14
rect glass_case_base_bot 34,108,252,3 0
line glass_case_seam1 118,88 118,108 c0
line glass_case_seam2 202,88 202,108 c0
rect glass_case_interior 40,54,240,34 0
rect glass_case_mat 42,80,236,7 4
rect glass_case_shelf 42,67,236,2 mix:14,6@0.5
line glass_case_shelf_edge 42,67 277,67 c15
rect tray_watches 54,78,36,8 6
rect tray_watches_pad 56,79,32,6 8
rect watch_a 60,81,4,3 14
rect watch_b 70,81,4,3 15
rect watch_c 80,81,4,3 14
rect tray_necklaces 108,77,48,9 8
rect tray_velvet 110,78,44,7 4
line chain_gold 114,81 128,84 c14
line chain_gold2 130,84 148,81 c14
ellipse pendant 130,84,2,2 14
rect skull_curio 172,74,12,12 15
rect skull_jaw 174,84,8,3 7
rect skull_eye1 174,77,2,3 0
rect skull_eye2 179,77,2,3 0
rect tray_rings 202,78,38,8 6
rect tray_rings_pad 204,79,34,6 4
rect ring_a 208,81,3,3 14
rect ring_b 216,80,4,4 14
rect ring_b_gem 217,80,2,2 12
rect ring_c 226,81,3,3 15
rect curio_statue 250,71,10,16 6
rect curio_statue_head 252,66,6,5 14
rect glass_case_top 38,50,244,4 15
line glass_case_top_hi 38,50 281,50 c15
line glass_case_top_lo 38,53 281,53 c7
rect glass_case_frame_l 36,50,4,40 6
rect glass_case_frame_r 280,50,4,40 6
rect glass_case_div_l 116,52,3,36 6
rect glass_case_div_r 200,52,3,36 6
line glass_shine_1 46,55 58,84 c15
line glass_shine_2 48,55 60,84 c15
line glass_shine_3 126,55 138,84 c15
line glass_shine_4 128,55 140,84 c15
line glass_shine_5 210,55 222,84 c15
line glass_shine_6 212,55 224,84 c15
rect counter_shadow 32,110,256,4 0`,
    cycles: [],
    overlays: []
  },
  storage_alcove: {
    version: 1,
    shot: "cellar: dusty {boxes} and wooden {shelves} crowd a dim alcove with a heavy wooden {storage crate} and an {iron crowbar} propped nearby, leading north to the counter and west through a doorway; moves: nothing",
    draw: `rect bg 0,0,320,136 0
rect wall_far 50,0,220,95 8
rect wall_shadow 50,0,220,20 0
line mortar_h1 50,30 270,30 c0
line mortar_h2 50,60 270,60 c0
line mortar_v1 85,0 85,30 c0
line mortar_v2 145,0 145,30 c0
line mortar_v3 205,0 205,30 c0
line mortar_v4 115,30 115,60 c0
line mortar_v5 175,30 175,60 c0
line mortar_v6 235,30 235,60 c0
line mortar_v7 85,60 85,95 c0
line mortar_v8 145,60 145,95 c0
line mortar_v9 205,60 205,95 c0
rect doorway_north 130,25,45,70 1
poly arch_north 130,25 152,18 175,25 6
rect door_frame_l 127,22,4,73 6
rect door_frame_r 174,22,4,73 6
rect door_frame_top 127,18,51,5 6
rect passage_floor 130,85,45,10 8
poly arch_west 0,10 35,5 35,115 0,130 0
line arch_west_frame 35,5 35,115 c6
poly arch_west_dark 0,12 33,8 33,113 0,126 1
poly floor_band1 0,95 320,95 320,108 0,108 6
poly floor_band2 0,108 320,108 320,122 0,122 8
poly floor_band3 0,122 320,122 320,136 0,136 0
line plank_line1 40,95 30,136 c0
line plank_line2 90,95 80,136 c0
line plank_line3 150,95 140,136 c0
line plank_line4 210,95 200,136 c0
line plank_line5 270,95 260,136 c0
rect shelf_upright_l 46,15,5,88 6 e0
rect shelf_upright_r 110,15,5,88 6 e0
rect shelf_board1 45,35,72,5 14 e0
rect shelf_board2 45,62,72,5 14 e0
rect shelf_board3 45,88,72,5 14 e0
line cobweb_s1 51,35 68,20 c7
line cobweb_s2 51,25 62,20 c7
line cobweb_s3 51,62 65,48 c7
rect cardboard_box1 54,42,22,20 6 e0
rect cardboard_top1 54,40,22,3 14
rect cardboard_box2 78,45,28,17 6 e0
rect cardboard_top2 78,43,28,3 14
rect stack_box3 60,67,25,21 6 e0
rect stack_top3 60,65,25,3 14
rect stack_box4 87,70,20,18 6 e0
rect stack_top4 87,68,20,3 14
rect shelf_r_upright_l 195,15,5,88 6 e0
rect shelf_r_upright_r 259,15,5,88 6 e0
rect shelf_r_board1 194,35,72,5 14 e0
rect shelf_r_board2 194,62,72,5 14 e0
rect shelf_r_board3 194,88,72,5 14 e0
line cobweb_r1 259,35 240,22 c7
line cobweb_r2 259,25 248,18 c7
line cobweb_r3 199,35 212,25 c7
rect cratlet1 202,42,24,20 6 e0
line cratlet1_x1 204,44 224,60 c0
line cratlet1_x2 224,44 204,60 c0
rect box_r2 230,46,25,16 6 e0
rect box_r2_top 230,44,25,3 14
rect cratlet2 206,68,48,20 6 e0
rect cratlet2_top 206,66,48,3 14
line cratlet2_v1 222,68 222,88 c0
line cratlet2_v2 238,68 238,88 c0
poly storage_crate_shadow 85,124 165,124 155,134 75,134 0
poly storage_crate_top 88,86 142,86 156,97 102,97 14 e0
rect storage_crate 88,97,54,32 6 e0
poly storage_crate_side 142,97 156,97 156,126 142,129 6 e0
line storage_crate_diag1 91,100 139,126 c0
line storage_crate_diag2 139,100 91,126 c0
line storage_crate_strip1 88,107 142,107 c14
line storage_crate_strip2 88,118 142,118 c14
line storage_crate_edge 142,97 142,129 c0
line iron_crowbar_shadow 160,102 178,131 c0
line iron_crowbar 158,100 175,130 c7
line iron_crowbar_bend 158,100 155,96 c7
line iron_crowbar_tip 155,96 154,97 c15
line iron_crowbar_foot 175,130 179,131 c7
line iron_crowbar_hilite 159,101 174,128 c15
poly junk_box_shadow 220,126 270,126 265,133 215,133 0
rect junk_box 220,102,46,26 6 e0
rect junk_box_lid 218,99,50,4 14 e0
line junk_seam 243,102 243,128 c0`,
    cycles: [],
    overlays: []
  },
  pawnbroker_office: {
    version: 1,
    shot: "lamplight; pawnbroker's private office with olive desk, {wall safe}, files, and doorway north; moves: nothing",
    draw: `rect back_wall 0,0,320,136 6
rect ceil 0,0,320,18 0
rect floor_band3 0,88,320,16 6
rect floor_band2 0,104,320,16 0
rect floor_band1 0,120,320,16 6
line plank_line1 0,88 320,88 c0
line plank_line2 0,104 320,104 c0
line plank_line3 0,120 320,120 c0
line plank_seam1 50,88 50,104 c0
line plank_seam2 140,88 140,104 c0
line plank_seam3 230,88 230,104 c0
line plank_seam4 90,104 90,120 c0
line plank_seam5 200,104 200,120 c0
line plank_seam6 40,120 40,136 c0
line plank_seam7 160,120 160,136 c0
line plank_seam8 270,120 270,136 c0
rect panel_w1 10,22,36,62 0
rect panel_w1_in 12,24,32,58 6
rect panel_w2 52,22,36,62 0
rect panel_w2_in 54,24,32,58 6
rect north_door_arch 130,18,60,70 0
rect north_doorway 134,22,52,66 1
poly north_glow 134,70 186,70 210,88 110,88 14
rect panel_e1 232,22,36,62 0
rect panel_e1_in 234,24,32,58 6
rect east_alcove_arch 278,20,42,68 0
rect east_alcove_inner 282,24,38,64 0
rect brick_patch 94,22,32,44 4
line brick_m1 94,30 126,30 c0
line brick_m2 94,38 126,38 c0
line brick_m3 94,46 126,46 c0
line brick_m4 94,54 126,54 c0
line brick_m5 94,62 126,62 c0
line brick_v1 110,22 110,30 c0
line brick_v2 102,30 102,38 c0
line brick_v3 118,30 118,38 c0
line brick_v4 110,38 110,46 c0
line brick_v5 102,46 102,54 c0
line brick_v6 118,46 118,54 c0
line brick_v7 110,54 110,62 c0
rect wall_safe 98,34,24,24 8 e0
rect wall_safe_rim 100,36,20,20 7 e0
ellipse wall_safe_dial 110,46,4,4 15
rect wall_safe_handle 115,45,3,2 0
dots wall_safe_bolt 102,38 102,53 c0
rect desk_shadow 80,98,160,24 0
rect desk_ped_left 100,74,24,34 2 e0
rect desk_ped_right 196,74,24,34 2 e0
rect desk_top 90,66,140,10 10 e0
rect desk_front 90,74,140,4 2
rect desk_drawer_l1 102,77,20,6 2 e0
rect desk_drawer_l2 102,85,20,6 2 e0
rect desk_drawer_l3 102,93,20,6 2 e0
rect desk_drawer_r1 198,77,20,6 2 e0
rect desk_drawer_r2 198,85,20,6 2 e0
rect desk_drawer_r3 198,93,20,6 2 e0
rect desk_drawer_m 130,76,60,6 2 e0
line desk_pull_l1 110,80 114,80 c14
line desk_pull_l2 110,88 114,88 c14
line desk_pull_l3 110,96 114,96 c14
line desk_pull_r1 206,80 210,80 c14
line desk_pull_r2 206,88 210,88 c14
line desk_pull_r3 206,96 210,96 c14
line desk_pull_m 158,79 162,79 c14
rect files_box 102,54,18,12 14 e0
rect files_p1 104,48,4,8 15 e0
rect files_p2 109,46,4,10 15 e0
rect files_p3 114,50,4,6 7 e0
rect lamp_base 206,62,10,4 14 e0
line lamp_stem 211,62 211,52 c14
poly lamp_shade 202,52 220,52 216,42 206,42 2 e0
poly lamp_light_cone 200,52 222,52 240,68 182,68 14
rect desk_pad 136,67,48,8 4 e0
rect file_tray 188,62,14,5 7 e0
rect baseboard 0,84,320,4 0`,
    cycles: [],
    overlays: [{ object: "alley_door_key", at: [152, 64] }]
  },
  back_alley: {
    version: 1,
    shot: "noon; alley between brick walls leading north to the {pawnshop} door, with {puddles} and a fire {escape}; moves: puddles",
    draw: `rect sky 0,0,320,38 9
rect sky_low 0,28,320,10 11
rect wall_l 0,0,72,136 6
rect wall_l_shadow 58,0,14,136 0
rect wall_r 248,0,72,136 6
rect wall_r_lit 248,0,16,136 14
line brick_l1 0,16 58,16 c0
line brick_l2 0,32 58,32 c0
line brick_l3 0,48 58,48 c0
line brick_l4 0,64 58,64 c0
line brick_l5 0,80 58,80 c0
line brick_l6 0,96 58,96 c0
line brick_l7 0,112 58,112 c0
line brick_r1 264,16 320,16 c6
line brick_r2 264,32 320,32 c6
line brick_r3 264,48 320,48 c6
line brick_r4 264,64 320,64 c6
line brick_r5 264,80 320,80 c6
line brick_r6 264,96 320,96 c6
line brick_r7 264,112 320,112 c6
rect escape_plat1 254,42,42,4 8
line escape_rail1 254,34 296,34 c8
line escape_post1a 258,34 258,42 c8
line escape_post1b 292,34 292,42 c8
line escape_lad1 262,46 270,74 c8
line escape_lad2 266,46 274,74 c8
rect escape_plat2 250,74,46,4 8
line escape_rail2 250,66 296,66 c8
line escape_post2a 254,66 254,74 c8
line escape_post2b 290,66 290,74 c8
line escape_lad3 280,78 280,108 c8
rect end_wall 72,24,176,64 8
rect end_trim 72,24,176,4 0
rect pawn_door_frame 140,52,38,36 0
rect pawn_door 144,56,30,32 6
rect pawn_transom 144,40,30,10 9
line transom_bar 159,40 159,50 c0
rect pawn_step 138,87,42,3 7
rect dock_base 216,68,32,20 8
rect dock_top 212,65,36,4 7
rect dock_bay 218,48,28,18 0
rect alley_ground_far 72,88,176,12 8
rect alley_ground_mid 72,100,176,14 7
rect alley_ground_near 0,114,320,22 8
poly shadow_l 58,88 110,136 0,136 0,88 0
ellipse puddle1 128,104,22,6 9
ellipse puddle1_rim 128,104,20,5 11
ellipse puddle2 186,118,30,7 9
ellipse puddle2_rim 186,118,27,6 11
ellipse puddle3 90,124,16,4 9
line pshimmer1 120,104 126,104 c15
line pshimmer2 132,103 138,103 c15
line pshimmer3 176,118 184,118 c15
line pshimmer4 192,117 199,117 c15
rect bin_l 76,80,18,16 8
rect bin_lid 74,78,22,3 7
line cobble1 100,94 108,94 c0
line cobble2 160,96 168,96 c0
line cobble3 112,112 120,112 c0
line cobble4 204,110 214,110 c0
line cobble5 140,126 150,126 c0
line cobble6 220,128 232,128 c0`,
    cycles: [
      {
        name: "puddle_glint",
        areas: ["pshimmer1", "pshimmer2", "pshimmer3", "pshimmer4"],
        colors: [15, 11, 9],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    overlays: []
  },
  loading_dock: {
    version: 1,
    shot: "institution: a raised concrete loading dock under a metal overhang with wooden {pallets} and a dock {guard}; damp alleyway opens to the west; moves: nothing.",
    draw: `rect sky 0,0,320,50 8
rect alley_wall 0,10,90,95 8
line alley_mortar_1 0,35 90,35 c0
line alley_mortar_2 0,60 90,60 c0
line alley_mortar_3 0,85 90,85 c0
rect alley_ground 0,105,110,31 8
line alley_puddle_edge 10,120 45,120 c7
rect alley_puddle 12,121,32,8 0
rect dock_backwall 90,12,230,68 8
rect overhang_roof 80,0,240,16 7 e0
line overhang_rib_1 95,0 95,16 c8
line overhang_rib_2 120,0 120,16 c8
line overhang_rib_3 145,0 145,16 c8
line overhang_rib_4 170,0 170,16 c8
line overhang_rib_5 195,0 195,16 c8
line overhang_rib_6 220,0 220,16 c8
line overhang_rib_7 245,0 245,16 c8
line overhang_rib_8 270,0 270,16 c8
line overhang_rib_9 295,0 295,16 c8
rect dock_lamp_housing 190,16,14,5 0
rect dock_lamp_glow 192,21,10,3 15
rect dock_wall_seam 200,24,1,56 0
rect dock_shutter 215,24,75,56 7 e0
line shutter_slat_1 215,32 290,32 c8
line shutter_slat_2 215,40 290,40 c8
line shutter_slat_3 215,48 290,48 c8
line shutter_slat_4 215,56 290,56 c8
line shutter_slat_5 215,64 290,64 c8
line shutter_slat_6 215,72 290,72 c8
rect dock_floor_top 90,80,230,22 7
rect dock_floor_edge 90,102,230,12 8 e0
line dock_lip 90,80 320,80 c15
rect ground_foreground 90,114,230,22 0
line ground_crack 115,125 150,131 c8
line ground_crack_2 240,122 275,126 c8
rect pallets 105,74,38,8 6 e0
rect pallets_mid 107,68,34,6 6 e0
rect pallets_top 109,62,30,6 6 e0
line pallet_gap_1 105,78 143,78 c0
line pallet_gap_2 107,71 141,71 c0
line pallet_gap_3 109,65 139,65 c0
line pallet_slot_1 114,79 119,82 c0
line pallet_slot_2 128,79 133,82 c0
rect dock_guard_shadow 160,82,18,4 0
poly dock_guard_legs 164,68 174,68 175,82 172,82 170,74 167,82 163,82 0
rect dock_guard_body 163,48,12,20 2 e0
rect dock_guard_arm_l 160,49,3,14 2 e0
rect dock_guard_arm_r 175,49,3,14 2 e0
ellipse dock_guard_head 169,42,4,5 7
rect dock_guard_cap 164,37,10,4 0
line dock_guard_visor 163,41 166,41 c0
rect dock_pillar 300,16,12,98 8 e0`,
    cycles: [],
    overlays: [{ object: "film_reel", at: [120, 46] }]
  },
  getaway_car: {
    version: 1,
    shot: "noon: the interior of a faded sedan looking out the grimy {windshield} to a sunlit alley north, with a steering wheel and {car ignition}; moves: nothing.",
    draw: `rect roof 0,0,320,18 6
rect sun_sky 0,18,320,38 9
rect alley_ground 0,40,320,24 6
poly alley_wall_l 0,18 70,18 60,52 0,56 8
poly alley_wall_r 240,18 320,18 320,56 250,52 8
rect dumpster 190,32,36,18 2 e0
rect dumpster_lid 188,30,40,3 0
rect crate 90,36,16,14 6 e0
line crate_x 90,36 106,50 c0
line crate_x2 106,36 90,50 c0
rect pillar_l 0,0,48,72 8
rect pillar_r 272,0,48,72 8
poly frame_top 0,14 320,14 320,24 0,24 0
poly cowl_dash 0,54 320,54 320,136 0,136 6
poly dash_top 20,54 300,54 320,72 0,72 14
poly dash_shade 0,68 320,68 320,76 0,76 6
rect mirror_mount 158,18,4,10 0
rect mirror 140,28,40,12 7 e0
rect mirror_glass 142,30,36,8 9
rect mirror_glint 144,31,8,2 15
dots dirt_specks 80,26 84,32 110,40 130,22 175,25 210,38 230,28 200,45 120,48 c8
dots dirt_specks2 95,30 150,22 165,34 240,42 70,44 c7
rect cluster_panel 50,76,80,36 8 e0
ellipse spd_dial 70,92,12,12 7
ellipse spd_dial_rim 70,92,12,12 0 e0
line needle 70,92 76,86 c4
ellipse gauge2 106,86,7,7 7
ellipse gauge3 106,102,7,7 7
rect radio_slot 145,80,42,16 0
rect radio_face 147,82,38,12 8
rect radio_dial 150,85,20,5 14
rect radio_knob1 174,85,4,4 7
rect radio_knob2 180,85,4,4 7
rect car_ignition 136,100,12,12 8 e0
ellipse car_ignition_slot 142,106,3,3 0
line car_ignition_keyway 142,104 142,108 c7
rect glove_box 200,76,80,34 6 e0
line glove_seam 200,76 280,76 c0
line glove_seam2 200,110 280,110 c0
line glove_seam3 200,76 200,110 c0
line glove_seam4 280,76 280,110 c0
rect glove_latch 236,79,8,4 7 e0
ellipse wheel_shadow 90,120,44,24 0
ellipse wheel_outer 88,110,40,32 0
ellipse wheel_inner 88,110,32,24 6
rect wheel_spoke_l 56,108,24,5 7
rect wheel_spoke_r 96,108,24,5 7
rect wheel_spoke_b 86,110,5,22 7
ellipse wheel_hub 88,110,10,10 7 e0
ellipse wheel_cap 88,110,6,6 14
poly wheel_rim_hi 52,102 60,90 88,86 116,90 124,102 120,102 114,92 88,88 62,92 56,102 14
rect ashtray 144,108,26,14 7 e0
rect ashtray_inner 146,110,22,10 0
rect ash_butt1 150,113,4,2 14
rect ash_butt2 158,114,5,2 15
rect ash_butt3 154,116,6,2 12
rect lower_dash 0,112,320,24 6
line lower_shadow 0,112 320,112 c0`,
    cycles: [],
    overlays: []
  }
};

export const endings = {
  bribe_guard: {
    version: 1,
    shot: "noon; Malone hands over film reel on sunlit concrete loading dock to syndicate guard in exchange for envelope; moves: nothing",
    draw: `rect sky 0,0,320,45 9
rect sky_haze 0,35,320,10 11
rect wall_back 0,42,320,40 14
line brick_1 0,48 320,48 c6
line brick_2 0,56 320,56 c6
line brick_3 0,64 320,64 c6
line brick_4 0,72 320,72 c6
line seam_1 40,42 40,48 c6
line seam_2 85,48 85,56 c6
line seam_3 130,56 130,64 c6
line seam_4 190,64 190,72 c6
line seam_5 250,48 250,56 c6
rect overhang_roof 0,0,320,24 8
rect overhang_lip 0,24,320,5 7
line overhang_rib1 30,0 30,24 c0
line overhang_rib2 70,0 70,24 c0
line overhang_rib3 110,0 110,24 c0
line overhang_rib4 160,0 160,24 c0
line overhang_rib5 210,0 210,24 c0
line overhang_rib6 260,0 260,24 c0
line overhang_rib7 300,0 300,24 c0
rect dock_shadow 0,29,320,22 8
rect dock_top 0,78,320,28 7
line dock_crack 120,84 135,88 c8
line dock_crack2 220,82 228,86 c8
rect dock_face 0,106,320,30 8
line dock_face_seam1 80,106 80,136 c0
line dock_face_seam2 180,106 180,136 c0
line dock_face_seam3 260,106 260,136 c0
rect pallet_base_1 35,90,45,6 6
rect pallet_top_1 33,87,49,3 14
rect pallet_base_2 36,81,43,6 6
rect pallet_top_2 34,78,47,3 14
rect pallet_base_3 250,92,45,6 6
rect pallet_top_3 248,89,49,3 14
rect crate_shade 265,68,25,21 6
rect crate_lit 265,68,25,12 14
line crate_x1 267,70 288,87 c6
line crate_x2 288,70 267,87 c6
rect malone_shadow 95,102,36,4 0
rect guard_shadow 185,102,38,4 0
rect malone_leg_l 104,82,6,22 8
rect malone_leg_r 114,82,6,22 8
rect malone_shoe_l 102,102,9,3 0
rect malone_shoe_r 114,102,9,3 0
poly malone_coat 102,52 122,52 126,84 98,84 6
rect malone_belt 101,68,22,3 0
poly malone_arm_l 102,54 94,66 100,72 106,62 6
poly malone_arm_r 118,54 136,66 142,66 122,60 6
rect malone_hand_r 140,64,6,5 14
ellipse malone_head 111,44,5,6 14
rect malone_hat_brim 101,40,22,2 6
rect malone_hat_crown 105,33,13,7 6
rect malone_hat_band 105,39,13,2 0
rect guard_leg_l 192,80,8,24 0
rect guard_leg_r 205,80,8,24 0
rect guard_shoe_l 189,102,11,3 8
rect guard_shoe_r 205,102,11,3 8
rect guard_torso 188,48,26,34 8
line guard_tie 200,52 200,64 c4
poly guard_arm_r 212,50 222,64 216,70 208,58 8
poly guard_arm_l 190,50 162,64 160,68 186,58 8
rect guard_hand_l 157,64,6,5 14
ellipse guard_head 201,40,6,7 14
rect guard_cap 194,32,15,5 0
rect guard_cap_visor 190,36,12,2 0
rect spool_edge 144,60,7,9 8
ellipse spool_front 145,64,4,6 7
ellipse spool_inner 145,64,2,3 0
rect envelope 152,65,10,6 15
line envelope_flap 152,65 157,68 c7
line envelope_flap2 162,65 157,68 c7`,
    cycles: []
  },
  drive_away: {
    version: 1,
    shot: "goldenhour; interior of a faded sedan tearing down an alley with a film reel on the vinyl seat and green bills scattered; moves: nothing",
    draw: `rect sky 0,0,320,56 12
rect sun_glow 130,10,60,30 14
poly alley_l 0,0 120,38 120,60 0,60 6
poly alley_r 200,38 320,0 320,60 200,60 6
rect brick_l1 15,10,20,4 4
rect brick_l2 45,22,18,5 4
rect brick_l3 80,30,12,3 4
rect brick_r1 280,12,25,4 4
rect brick_r2 240,26,18,4 4
poly alley_ground 120,38 200,38 220,62 100,62 0
rect car_hood 80,50,160,18 4
poly hood_slopes 30,68 80,50 240,50 290,68 4
poly hood_shade 30,68 100,62 220,62 290,68 0
rect roof_frame 0,0,320,16 6
poly pillar_l 0,0 45,0 20,70 0,70 6
poly pillar_r 275,0 320,0 320,70 300,70 6
rect mirror 145,14,30,12 8 e0
rect mirror_glass 147,16,26,8 9
rect dash_top 10,64,300,14 0
rect dash_face 10,78,300,20 6
rect dash_lip 10,76,300,2 14
rect glovebox 195,82,70,14 0
rect glove_latch 228,84,6,3 14
rect vent_l 35,82,25,10 0
rect vent_r 160,82,20,10 0
line vent_slat1 37,85 58,85 c8
line vent_slat2 37,89 58,89 c8
rect wheel_post 75,88,20,48 0
line wheel_col 80,88 80,135 c8
line wheel_col2 90,88 90,135 c8
ellipse wheel_outer 85,92,48,42 0
ellipse wheel_inner 85,92,42,36 6
ellipse wheel_center 85,92,12,12 8 e0
ellipse wheel_cap 85,92,6,6 14
line spoke_l 43,92 73,92 c0
line spoke_r 97,92 127,92 c0
line spoke_d 85,104 85,128 c0
rect key_ignition 122,86,10,8 0
rect key_tumbler 124,88,6,4 14
line key_blade 120,89 124,89 c7
rect key_ring 114,87,6,7 7
poly key_fob 108,92 116,92 114,106 106,106 4
poly seat_base 130,88 320,88 320,136 110,136 6
poly seat_crease1 130,98 320,98 320,101 126,101 0
poly seat_crease2 122,114 320,114 320,117 118,117 0
poly seat_rip 250,92 275,90 270,104 246,102 0
line rip_stuffing1 254,95 266,97 c14
line rip_stuffing2 252,99 262,101 c14
ellipse reel_outer_shadow 192,114,32,16 0
ellipse reel_outer 190,112,32,16 7 e8
ellipse reel_inner 190,112,24,12 8
ellipse reel_core 190,112,10,5 7 e0
ellipse reel_spindle 190,112,4,2 0
ellipse reel_hole1 176,112,4,3 0
ellipse reel_hole2 204,112,4,3 0
ellipse reel_hole3 190,108,5,2 0
ellipse reel_hole4 190,116,5,2 0
poly bill1_shadow 142,124 168,122 173,132 147,134 0
poly bill1 140,122 166,120 171,130 145,132 10 e2
poly bill2_shadow 224,122 250,118 254,128 228,132 0
poly bill2 222,120 248,116 252,126 226,130 10 e2
poly bill3 165,116 188,114 191,122 168,124 2 e10
poly bill4 235,124 256,121 258,129 237,132 10 e2
ellipse bill1_seal 155,126,3,2 2
ellipse bill2_seal 237,123,3,2 2
line speed_line1 110,48 70,52 c15
line speed_line2 210,46 250,50 c15
line speed_line3 125,55 90,58 c15
line speed_line4 195,53 235,56 c15
line dash_glint 130,76 170,76 c15
dots grime 40,30 95,25 150,22 185,32 245,28 260,40 c0`,
    cycles: []
  }
};

export const cover = {
  shot: "the icon, lamplight palette: a gleaming golden gramophone horn towering over a film reel and revolver on a cluttered velvet pawn counter, will Dex secure the reel in time? moves: horn glint and radio dial light flickering.",
  draw: `rect back_wall 0,120,480,349 0
rect counter_back 60,320,360,20 6 e0
rect counter_top 50,340,380,129 6 e0
rect counter_wood 50,380,380,89 mix:6,0@0.5 e0
line shelf_groove 50,360 430,360 c0
line plank_line1 140,380 140,469 c0
line plank_line2 240,380 240,469 c0
line plank_line3 340,380 340,469 c0
rect vinyl_stack_back 70,300,70,40 0 e8
rect vinyl_stack_front 72,295,68,45 8 e0
rect radio_body 340,290,80,50 6 e0
rect radio_dial 350,305,40,15 14 e0
rect radio_speaker 395,302,20,25 0
line radio_slat1 397,307 413,307 c8
line radio_slat2 397,314 413,314 c8
line radio_slat3 397,321 413,321 c8
ellipse base_shadow 240,342,90,18 0
rect base_lower 185,320,110,22 6 e0
rect base_upper 195,305,90,16 6 e0
rect base_accent 195,317,90,4 14
poly arm_bracket 270,300 286,290 284,275 272,278 0
poly tone_arm 275,280 230,285 220,295 224,297 14 e0
ellipse turntable 205,303,36,8 0 e8
ellipse horn_neck_base 280,270,12,12 14 e0
poly neck_curve 276,270 292,250 285,215 270,225 14 e6
poly horn_flare_dark 270,225 180,160 140,175 285,215 6 e0
poly horn_flare_mid 270,225 180,160 210,130 285,215 14 e0
ellipse horn_rim 175,170,65,45 14 e0
ellipse horn_interior 185,170,52,35 6
ellipse horn_deep 195,170,34,22 0
line glint_edge1 125,150 145,135 c15
line glint_edge2 120,165 135,185 c15
ellipse glint_spark 200,140,8,4 15
rect reel_shadow 100,380,90,20 0
ellipse reel_back_rim 145,370,42,16 8 e0
ellipse reel_front_rim 145,366,42,16 7 e0
ellipse reel_hub 145,366,16,6 0 e8
ellipse reel_hole1 130,366,5,3 0
ellipse reel_hole2 160,366,5,3 0
ellipse reel_hole3 145,363,4,2 0
ellipse reel_hole4 145,369,4,2 0
poly film_ribbon1 170,375 200,395 230,385 205,380 0
poly film_ribbon2 230,385 260,405 285,395 255,390 0
rect gun_shadow 280,385,85,20 0
rect gun_barrel 285,368,45,10 8 e0
rect gun_frame 320,366,22,16 8 e0
poly gun_grip 330,378 348,410 336,415 322,382 6 e0
poly gun_guard 318,378 326,390 320,390 0
rect gun_sight 286,365,4,3 7
rect tag_body 240,410,35,22 14 e0
line tag_hole 243,420 247,420 c0
line tag_string 243,420 230,405 c7
rect silhouette_pawnbroker 80,180,50,110 0
ellipse pawn_head 105,160,14,18 0
poly pawn_hat 85,160 125,160 115,145 95,145 0
rect pawn_arm 120,210,24,10 0
rect alley_glow 400,140,70,120 1 e0
line wall_trim 0,318 480,318 c6`,
  cycles: [
    { name: "dial_pulse", areas: ["radio_dial"], colors: [14, 6], style: "pingpong", ms: 400 },
    { name: "brass_sheen", areas: ["horn_flare_mid"], colors: [14, 12, 14], style: "pingpong", ms: 550 }
  ],
  loops: [
    {
      name: "horn_sparkle",
      at: [120, 138],
      frames: [
        ["...f...", "..fff..", ".fffff.", "..fff..", "...f..."],
        [".......", "...e...", "..eee..", "...e...", "......."],
        [".......", ".......", "...f...", ".......", "......."]
      ],
      style: "loop",
      ms: 300
    }
  ],
  titleAt: "top"
};

export const boxart = {
  shot: "the icon, lamplight, a towering golden gramophone and mysterious film reel inside a pawnshop, can Dex Malone recover the incriminating reel in time?",
  titleAt: "top",
  draw: `rect back_wall 0,96,480,209 0
rect wall_panel_left 0,96,110,209 6
rect wall_panel_right 370,96,110,209 6
rect wall_planks_l1 12,100,86,40 0
rect wall_planks_l2 12,145,86,40 0
rect wall_planks_l3 12,190,86,40 0
rect wall_planks_l4 12,235,86,40 0
rect wall_planks_r1 382,100,86,40 0
rect wall_planks_r2 382,145,86,40 0
rect wall_planks_r3 382,190,86,40 0
rect wall_planks_r4 382,235,86,40 0
rect back_counter 80,240,320,65 6
rect counter_front 80,255,320,50 0
line counter_rim 80,240 400,240 c14
line counter_edge 80,255 400,255 c6
rect floor_band1 0,305,480,95 6
rect light_pool_outer 140,110,200,195 mix:14,6@0.5
poly light_cone 200,100 280,100 370,305 110,305 mix:14,6@0.5
ellipse shadow_base 240,265,95,18 0
rect crate_l 90,200,45,55 6 e0
line crate_x1 90,200 135,255 c0
line crate_x2 135,200 90,255 c0
rect crate_r 345,190,50,65 6 e0
line crate_xr1 345,190 395,255 c0
line crate_xr2 395,190 345,255 c0
rect radio_box 105,180,25,20 4 e0
rect radio_dial 120,183,8,8 14
rect safe_metal 355,145,35,45 8 e0
ellipse safe_dial 372,167,6,6 7 e0
rect film_canister 150,250,48,15 8 e0
ellipse film_can_top 174,250,24,7 7 e0
ellipse film_can_mid 174,250,6,2 0
rect base_bottom 190,242,100,18 6 e0
rect base_top 200,232,80,10 14 e0
line base_trim 190,245 290,245 c14
rect base_plate 205,235,70,6 0
ellipse turntable 240,230,38,7 0
ellipse turntable_felt 240,229,34,5 4
ellipse vinyl_rec 240,228,32,4 0
ellipse vinyl_label 240,228,10,2 14
poly arm_base 275,232 282,232 280,215 273,215 7 e0
poly tone_arm 275,216 250,224 246,227 248,229 253,226 278,218 14
ellipse horn_stem 240,215,7,12 14 e0
poly horn_neck 236,215 244,215 238,180 242,180 6
poly horn_body 238,185 242,185 295,135 185,135 14 e0
ellipse horn_lip_back 240,135,55,20 6 e0
ellipse horn_interior 240,135,50,17 0
ellipse horn_throat 240,138,20,7 6
ellipse horn_flare_glow 240,135,46,14 4
ellipse horn_light_rim 240,135,40,10 14
line horn_rib1 240,180 195,140 c14
line horn_rib2 240,180 285,140 c14
line horn_rib3 240,180 240,152 c14
poly reel_rim_out 275,230 325,190 338,206 288,246 8 e0
poly reel_body 278,231 322,193 335,208 290,244 7
ellipse reel_hub 307,218,8,8 0
ellipse reel_hole1 298,210,4,4 0
ellipse reel_hole2 318,226,4,4 0
ellipse reel_hole3 318,208,4,4 0
ellipse reel_hole4 298,226,4,4 0
line film_strip1 280,242 265,260 c0
line film_strip2 265,260 220,265 c0
line film_strip3 220,265 198,258 c0
rect dex_trench 110,215,30,65 0
poly dex_shoulder 110,215 140,215 135,245 110,245 0
ellipse dex_head 124,197,7,8 0
poly dex_fedora_brim 112,197 138,195 136,193 114,195 0
rect dex_fedora_crown 118,186,14,8 0
line dex_coat_rim 130,215 136,255 c14
poly pawnbroker_arm 330,225 345,225 348,245 335,245 0
rect pawnbroker_vest 340,205,22,50 0
ellipse pawnbroker_head 350,192,6,8 0
rect pawnbroker_hair 345,186,11,5 0
line pawn_specs 344,192 354,192 c14
rect tag_body 220,252,14,9 14 e0
line tag_string 220,254 212,250 c14
ellipse coin1 202,255,4,2 15
ellipse coin2 208,257,4,2 15
ellipse coin3 205,259,4,2 7`
};

// The colour the cover and the box art stand on, as the world states it (BRIEF.md §7); a world that states none has none: the game measures it from the rooms.
export const bg = 6;
