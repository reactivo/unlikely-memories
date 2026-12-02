// Pictures for "A Spy in the Kennels" (shared by the world's languages): one per room (13) and one per ending (2), as the world's AI drew them in the short notation
// (BRIEF.md §7); the poster of its page (cover) and its box art. Written by tools/world.mjs add from the hand-in.

export default {
  guest_bedroom: {
    version: 1,
    shot: "lamplight: nostalgic guest bedroom with floral wallpaper, {wardrobe}, {washstand}, {bed}, {bedroom door} north; moves: nothing",
    draw: `rect back_wall 0,0,320,84 6
rect wall_lower 0,70,320,14 4
line wainscot_line 0,70 320,70 c0
line wainscot_base 0,84 320,84 c0
rect floral_pat_1 10,12,8,6 14
rect floral_pat_2 34,24,8,6 14
rect floral_pat_3 58,10,8,6 14
rect floral_pat_4 82,22,8,6 14
rect floral_pat_5 106,12,8,6 14
rect floral_pat_6 210,14,8,6 14
rect floral_pat_7 234,26,8,6 14
rect floral_pat_8 258,12,8,6 14
rect floral_pat_9 282,24,8,6 14
rect floral_pat_10 306,10,8,6 14
rect floor_band_1 0,84,320,16 6
rect floor_band_2 0,100,320,18 4
rect floor_band_3 0,118,320,18 0
line plank_1 30,84 10,136 c0
line plank_2 85,84 75,136 c0
line plank_3 150,84 145,136 c0
line plank_4 215,84 220,136 c0
line plank_5 270,84 285,136 c0
rect rug_base 100,92,120,38 4 e0
rect rug_inner 108,96,104,30 14 e6
rect rug_center 130,103,60,16 4 e0
rect bedroom_door_frame 134,22,52,62 0
rect bedroom_door 137,25,46,59 6 e0
rect door_panel_top 142,30,36,22 4 e0
rect door_panel_bot 142,56,36,24 4 e0
rect door_knob 140,54,4,4 14 e0
rect bedroom_door_open_dark 137,25,46,59 0
poly bedroom_door_open 137,25 152,19 152,78 137,84 6 e0
rect bedroom_door_open_p1 140,28,8,20 4
rect bedroom_door_open_p2 140,55,8,20 4
rect wardrobe 10,18,56,76 4 e0
rect wardrobe_top 8,15,60,4 6 e0
rect wardrobe_door_l 13,22,24,66 6 e0
rect wardrobe_door_r 39,22,24,66 6 e0
rect wardrobe_handle_l 34,54,2,6 14
rect wardrobe_handle_r 41,54,2,6 14
rect wardrobe_feet_l 12,94,6,4 0
rect wardrobe_feet_r 58,94,6,4 0
rect washstand 74,48,46,44 6 e0
rect washstand_top 72,46,50,4 14 e0
rect washstand_splash 74,36,46,10 6 e0
rect washstand_mirror 84,20,26,22 9 e0
rect washstand_mirror_glint 87,23,4,14 15
ellipse basin 97,49,14,4 15 e0
poly jug 82,40 88,40 90,48 80,48 15 e0
rect washstand_shelf 76,70,42,2 0
rect washstand_legs_1 76,88,4,6 0
rect washstand_legs_2 114,88,4,6 0
rect bed_headboard 248,34,64,56 6 e0
rect bed_post_1 246,28,5,62 4 e0
rect bed_post_2 309,28,5,62 4 e0
rect bed_base 226,68,86,40 6 e0
rect bed_mattress 222,64,88,24 15 e0
rect bed_quilt 220,68,62,26 4 e0
line quilt_pat_1 230,68 250,94 c14
line quilt_pat_2 250,68 270,94 c14
ellipse pillow_1 286,64,12,6 15 e0
rect nightstand 198,58,26,34 6 e0
rect nightstand_top 196,56,30,3 14 e0
rect nightstand_leg_l 200,88,3,6 0
rect nightstand_leg_r 219,88,3,6 0
rect lamp_base 207,52,8,4 14 e0
poly lamp_shade 205,52 217,52 214,42 208,42 14 e0
rect lamp_neck 210,40,2,2 6
rect nightstand_drawer 200,62,22,10 4 e0
dots nightstand_knob 211,67 c14`,
    cycles: [],
    overlays: [{ object: "bedside_pocket_watch", at: [200, 48] }]
  },
  upstairs_hallway: {
    version: 1,
    shot: "gaslight; corridor perspective facing north to the {staircase}, framed {portraits} of dogs on wood-panelled walls, red carpet {runner} stretching north, door west to {study}; moves: sconces flickering.",
    draw: `rect ceiling 0,0,320,30 8
line beam_c1 0,10 320,10 c0
line beam_c2 0,20 320,20 c0
poly wall_l 0,0 100,28 100,104 0,136 6
poly wall_r 320,0 220,28 220,104 320,136 6
poly floor 0,136 100,104 220,104 320,136 8
line flor_plank1 25,136 108,104 c0
line flor_plank2 60,136 116,104 c0
line flor_plank3 295,136 212,104 c0
line flor_plank4 260,136 204,104 c0
poly runner 110,136 138,104 182,104 210,136 4
poly runner_border_l 110,136 114,136 141,104 138,104 14
poly runner_border_r 206,136 210,136 182,104 179,104 14
line run_pat1 130,130 190,130 c14
line run_pat2 134,122 186,122 c14
line run_pat3 138,114 182,114 c14
line run_pat4 140,108 180,108 c14
rect arch_back 100,28,120,76 0
poly arch_top 100,28 160,18 220,28 6 e0
rect stair_wall 110,34,100,70 8
rect stair_window 142,38,36,44 1
line win_mull1 160,38 160,82 c0
line win_mull2 142,60 178,60 c0
poly stair_steps 130,86 190,86 195,104 125,104 6
line step1 127,92 193,92 c0
line step2 129,98 191,98 c0
rect banister_l 124,78,4,26 6 e0
rect banister_r 192,78,4,26 6 e0
line handrail 124,78 196,78 c14
poly w_door_frame 12,38 34,42 34,118 12,128 0
poly w_door 15,41 31,44 31,115 15,124 6
line w_door_panel1 18,48 28,50 c0
line w_door_panel2 18,78 28,80 c0
line w_door_panel3 18,108 28,110 c0
ellipse w_knob 28,82,2,2 14
poly p1_frame 48,42 78,45 78,82 48,84 14 e0
poly p1_canv 52,45 74,47 74,79 52,81 8
ellipse p1_dog_body 63,68,6,4 7
ellipse p1_dog_head 58,62,3,4 7
ellipse p1_dog_ear 57,60,1,2 0
line p1_dog_snout 55,64 57,64 c0
line p1_dog_leg1 60,72 60,76 c7
line p1_dog_leg2 65,72 65,76 c7
poly p2_frame 242,45 272,42 272,84 242,82 14 e0
poly p2_canv 246,47 268,45 268,81 246,79 8
ellipse p2_dog_body 257,68,6,5 6
ellipse p2_dog_head 262,61,4,3 6
ellipse p2_dog_ear 264,62,2,3 0
line p2_dog_leg1 254,73 254,77 c6
line p2_dog_leg2 260,73 260,77 c6
poly p3_frame 84,48 96,49 96,74 84,75 14 e0
poly p3_canv 86,50 94,51 94,72 86,73 7
ellipse p3_dog 90,62,3,4 0
poly p4_frame 224,49 236,48 236,75 224,74 14 e0
poly p4_canv 226,51 234,50 234,73 226,72 7
ellipse p4_dog 230,62,3,4 0
rect sconce_l_base 82,34,3,6 0
line sconce_l_arm 85,38 90,34 c0
rect sconce_l_cup 89,32,5,3 14
ellipse sconce_l_glow 91,27,6,8 mix:14,6@0.5
ellipse sconce_l_flame 91,28,2,4 14
rect sconce_l_tip 91,25,2,2 12
rect sconce_r_base 235,34,3,6 0
line sconce_r_arm 235,38 230,34 c0
rect sconce_r_cup 226,32,5,3 14
ellipse sconce_r_glow 229,27,6,8 mix:14,6@0.5
ellipse sconce_r_flame 229,28,2,4 14
rect sconce_r_tip 228,25,2,2 12
poly panell_1 40,88 78,85 78,114 40,121 6 e0
poly panell_2 82,85 98,83 98,107 82,110 6 e0
poly panelr_1 242,85 280,88 280,121 242,114 6 e0
poly panelr_2 222,83 238,85 238,110 222,107 6 e0
line cor_trim_l 0,135 100,103 c0
line cor_trim_r 320,135 220,103 c0
line cor_trim_t1 0,0 100,28 c0
line cor_trim_t2 320,0 220,28 c0`,
    cycles: [
      {
        name: "sconce_flicker",
        areas: ["sconce_l_tip", "sconce_r_tip"],
        colors: [12, 6],
        style: "flicker",
        ms: [500, 1400]
      },
      {
        name: "glow_pulse",
        areas: ["sconce_l_flame", "sconce_r_flame"],
        colors: [14, 6],
        style: "flicker",
        ms: [600, 1800]
      }
    ],
    overlays: []
  },
  study: {
    version: 1,
    shot: "lamplight; a heavy oak study with book-lined shelves, a desk with a {desk safe} and a {guest ledger}, doorway east; moves: nothing",
    draw: `rect wall_base 0,0,320,136 0
rect wall_panel 0,0,270,95 6
rect ceiling_beam 0,0,320,12 0
rect door_frame 270,12,50,124 0
rect door_void 274,18,46,118 1
rect door_lintel 270,12,50,6 6
rect wall_moulding 0,12,270,4 0
rect wainscot_div 0,90,270,4 0
rect floor_band1 0,94,320,12 6
rect floor_band2 0,106,320,14 0
rect floor_band3 0,120,320,16 6
line plank_1 40,94 40,136 c0
line plank_2 95,94 95,136 c0
line plank_3 160,94 160,136 c0
line plank_4 225,94 225,136 c0
rect bookcase 20,16,80,74 0
rect shelf_1 24,20,72,12 6
rect shelf_2 24,36,72,12 6
rect shelf_3 24,52,72,12 6
rect shelf_4 24,68,72,18 6
rect book_a1 26,22,6,10 4
rect book_a2 33,23,8,9 8
rect book_a3 42,21,5,11 1
rect book_a4 48,22,10,10 14
rect book_a5 59,24,7,8 4
rect book_a6 67,21,6,11 8
rect book_a7 74,23,9,9 1
rect book_a8 84,22,8,10 4
rect book_b1 26,38,9,10 14
rect book_b2 36,37,6,11 4
rect book_b3 43,39,8,9 8
rect book_b4 52,38,7,10 1
rect book_b5 60,37,10,11 4
rect book_b6 71,39,6,9 8
rect book_b7 78,38,8,10 14
rect book_b8 87,37,7,11 1
rect book_c1 26,54,8,10 8
rect book_c2 35,53,6,11 1
rect book_c3 42,55,9,9 4
rect book_c4 52,53,7,11 14
rect book_c5 60,54,8,10 8
rect book_c6 69,55,10,9 4
rect book_c7 80,53,6,11 1
rect book_c8 87,54,7,10 8
rect dog_bust_plinth 125,48,20,42 0
rect dog_bust_col 127,50,16,40 6
ellipse bust_chest 135,42,7,6 7
ellipse bust_head 135,34,5,5 7
poly bust_ear_l 130,30 132,36 135,33 7
poly bust_ear_r 140,30 138,36 135,33 7
rect bust_snout 133,35,4,4 8
rect desk_body 110,72,150,56 0
rect desk_top 106,70,158,6 6
rect desk_kneehole 160,86,42,42 0
rect desk_drawers_l 114,80,40,44 6
rect desk_drawers_r 208,80,44,44 6
line desk_sep_l1 114,94 154,94 c0
line desk_sep_l2 114,108 154,108 c0
line desk_sep_r1 208,94 252,94 c0
line desk_sep_r2 208,108 252,108 c0
rect desk_pull_l1 132,86,4,2 14
rect desk_pull_l2 132,100,4,2 14
rect desk_pull_l3 132,114,4,2 14
rect desk_pull_r1 228,86,4,2 14
rect desk_pull_r2 228,100,4,2 14
rect desk_pull_r3 228,114,4,2 14
rect blotter 150,71,52,4 4
rect lamp_base 230,68,12,3 14
rect lamp_stem 235,56,2,12 14
ellipse lamp_shade 236,54,9,5 2
ellipse lamp_bulb 236,56,4,3 14
poly lamp_light_cone 165,72 260,72 250,110 180,110 mix:14,6@0.5
rect pipe_stand 218,69,8,2 8
rect pipe_bowl 223,66,3,4 6
rect guest_ledger 152,70,18,3 8
rect guest_ledger_spine 152,70,3,3 4
rect desk_safe 112,50,34,21 8 e0
rect desk_safe_panel 115,53,28,15 0
ellipse desk_safe_dial 129,60,4,4 7 e0
rect desk_safe_open 112,50,34,21 8 e0
rect desk_safe_open_cavity 115,53,28,15 0
poly desk_safe_open_door 112,50 102,46 102,67 112,71 8 e0
rect desk_safe_open_hinge 111,53,2,15 7
rect desk_safe_open_shelf 115,60,28,2 8
rect chair_back 170,60,22,26 6 e0
rect chair_cushion 168,82,26,4 4`,
    cycles: [],
    overlays: [{ object: "blueprints", at: [120, 61] }]
  },
  grand_staircase: {
    version: 1,
    shot: "lamplight; grand sweeping mahogany {staircase} with red carpet descending north into the foyer, flanked by carved {balusters} under arched wall sconces; moves: flame tips flicker.",
    draw: `rect ceiling 0,0,320,30 0
rect upper_wall 0,25,320,40 6
rect wall_panel_l 10,32,50,30 0 e6
rect wall_panel_r 260,32,50,30 0 e6
poly arch_shadow 95,20 225,20 225,65 95,65 0
poly arch_opening 100,25 220,25 220,65 100,65 6
rect lower_hall_wall 110,35,100,30 0
rect lower_foyer_floor 100,65,120,25 6
rect foyer_carpet 140,65,40,25 4
rect sconce_back_l 75,36,6,14 0
rect sconce_arm_l 77,44,10,3 14
rect sconce_cup_l 85,41,6,4 6
rect sconce_bulb_l 86,37,4,5 14
rect flame_tip_l 87,35,2,3 12
rect sconce_back_r 239,36,6,14 0
rect sconce_arm_r 233,44,10,3 14
rect sconce_cup_r 229,41,6,4 6
rect sconce_bulb_r 230,37,4,5 14
rect flame_tip_r 231,35,2,3 12
ellipse light_glow_l 88,40,22,18 mix:14,6@0.5
ellipse light_glow_r 232,40,22,18 mix:14,6@0.5
poly step_1_wood 120,65 200,65 206,70 114,70 6 e0
poly step_1_carpet 144,65 176,65 178,70 142,70 4
poly step_2_wood 114,70 206,70 212,76 108,76 6 e0
poly step_2_carpet 142,70 178,70 181,76 139,76 4
poly step_3_wood 108,76 212,76 218,83 102,83 6 e0
poly step_3_carpet 139,76 181,76 184,83 136,83 4
poly step_4_wood 102,83 218,83 226,91 94,91 6 e0
poly step_4_carpet 136,83 184,83 188,91 132,91 4
poly step_5_wood 94,91 226,91 234,100 86,100 6 e0
poly step_5_carpet 132,91 188,91 192,100 128,100 4
poly step_6_wood 86,100 234,100 244,110 76,110 6 e0
poly step_6_carpet 128,100 192,100 198,110 122,110 4
poly step_7_wood 76,110 244,110 256,122 64,122 6 e0
poly step_7_carpet 122,110 198,110 206,122 114,122 4
poly step_8_wood 64,122 256,122 272,135 48,135 6 e0
poly step_8_carpet 114,122 206,122 216,135 104,135 4
line carpet_edge_l 144,65 142,70 139,76 136,83 132,91 128,100 122,110 114,122 104,135 c14
line carpet_edge_r 176,65 178,70 181,76 184,83 188,91 192,100 198,110 206,122 216,135 c14
line stair_shadow_l 120,65 114,70 108,76 102,83 94,91 86,100 76,110 64,122 48,135 c0
line stair_shadow_r 200,65 206,70 212,76 218,83 226,91 234,100 244,110 256,122 272,135 c0
rect upper_floor_l 0,65,110,71 0
rect upper_floor_r 210,65,110,71 0
poly upper_landing_l 0,65 110,65 80,135 0,135 6 e0
poly upper_landing_r 210,65 320,65 320,135 240,135 6 e0
line landing_planks_l 0,85 100,85 c0
line landing_planks_l2 0,110 90,110 c0
line landing_planks_r 220,85 320,85 c0
line landing_planks_r2 230,110 320,110 c0
poly handrail_l 118,52 122,52 46,118 42,118 6 e0
line handrail_top_l 118,52 42,118 c14
rect baluster_l1 116,56,4,14 6 e0
rect baluster_l2 104,66,4,16 6 e0
rect baluster_l3 92,76,4,18 6 e0
rect baluster_l4 80,86,4,20 6 e0
rect baluster_l5 68,96,4,22 6 e0
rect baluster_l6 56,106,4,24 6 e0
rect newel_post_l 38,106,10,29 6 e0
rect newel_cap_l 36,103,14,4 14 e0
ellipse newel_finial_l 43,98,5,5 14 e0
poly handrail_r 202,52 198,52 274,118 278,118 6 e0
line handrail_top_r 202,52 278,118 c14
rect baluster_r1 200,56,4,14 6 e0
rect baluster_r2 212,66,4,16 6 e0
rect baluster_r3 224,76,4,18 6 e0
rect baluster_r4 236,86,4,20 6 e0
rect baluster_r5 248,96,4,22 6 e0
rect baluster_r6 260,106,4,24 6 e0
rect newel_post_r 272,106,10,29 6 e0
rect newel_cap_r 270,103,14,4 14 e0
ellipse newel_finial_r 277,98,5,5 14 e0
rect upper_balustrade_l 0,55,90,4 6 e0
line upper_balustrade_l_top 0,55 90,55 c14
rect upper_baluster_l1 15,59,4,12 6 e0
rect upper_baluster_l2 35,59,4,12 6 e0
rect upper_baluster_l3 55,59,4,12 6 e0
rect upper_baluster_l4 75,59,4,12 6 e0
rect upper_balustrade_r 230,55,90,4 6 e0
line upper_balustrade_r_top 230,55 320,55 c14
rect upper_baluster_r1 245,59,4,12 6 e0
rect upper_baluster_r2 265,59,4,12 6 e0
rect upper_baluster_r3 285,59,4,12 6 e0
rect upper_baluster_r4 305,59,4,12 6 e0`,
    cycles: [],
    overlays: []
  },
  foyer: {
    version: 1,
    shot: "lamplight; grand Bavarian foyer with marble tiles and an ornate staircase; {chandelier}, marble {floor}, {staircase}, brass stick {stand}, archways {east} and {west}; moves: chandelier glint",
    draw: `rect back_wall 0,0,320,136 6
rect wall_upper 0,0,320,54 0
poly w_arch 0,38 0,118 42,108 42,48 24,38 0,38 0
rect w_arch_inner 0,44,38,62 8
poly e_arch 278,48 278,108 320,118 320,38 296,38 278,48 0
rect e_arch_inner 282,44,38,62 8
rect stairs_bg 96,20,128,68 0
poly stairs_mid 104,24 216,24 228,86 92,86 6
line stair_step_1 94,84 226,84 c14
line stair_step_2 96,80 224,80 c14
line stair_step_3 98,76 222,76 c14
line stair_step_4 100,72 220,72 c14
line stair_step_5 102,68 218,68 c14
line stair_step_6 104,64 216,64 c14
line stair_step_7 106,60 214,60 c14
line stair_step_8 108,56 212,56 c14
line stair_step_9 110,52 210,52 c14
line stair_step_10 112,48 208,48 c14
line stair_step_11 114,44 206,44 c14
line stair_step_12 116,40 204,40 c14
rect stairs_top_wall 118,16,84,24 8
rect stained_win 148,18,24,20 1
rect stained_bar 159,18,2,20 0
line stair_banister_l 90,88 114,36 c14
line stair_banister_r 230,88 206,36 c14
line stair_post_l1 94,86 94,76 c0
line stair_post_l2 102,72 102,62 c0
line stair_post_l3 110,54 110,44 c0
line stair_post_r1 226,86 226,76 c0
line stair_post_r2 218,72 218,62 c0
line stair_post_r3 210,54 210,44 c0
rect w_dado 42,74,48,16 6 e0
rect e_dado 230,74,48,16 6 e0
line w_rail 42,74 90,74 c14
line e_rail 230,74 278,74 c14
rect floor_base 0,86,320,50 6
poly tile_blk_1 30,86 64,86 48,96 8,96 0
poly tile_blk_2 98,86 132,86 122,96 82,96 0
poly tile_blk_3 166,86 200,86 196,96 156,96 0
poly tile_blk_4 234,86 268,86 270,96 230,96 0
poly tile_wht_1 0,86 30,86 8,96 0,96 7
poly tile_wht_2 64,86 98,86 82,96 48,96 7
poly tile_wht_3 132,86 166,86 156,96 122,96 7
poly tile_wht_4 200,86 234,86 230,96 196,96 7
poly tile_wht_5 268,86 302,86 304,96 270,96 7
poly tile_blk_5 0,96 38,96 18,110 0,110 0
poly tile_blk_6 78,96 118,96 104,110 58,110 0
poly tile_blk_7 158,96 198,96 190,110 144,110 0
poly tile_blk_8 238,96 278,96 276,110 230,110 0
poly tile_wht_6 38,96 78,96 58,110 18,110 7
poly tile_wht_7 118,96 158,96 144,110 104,110 7
poly tile_wht_8 198,96 238,96 230,110 190,110 7
poly tile_wht_9 278,96 318,96 316,110 276,110 7
poly tile_blk_9 48,110 98,110 78,136 20,136 0
poly tile_blk_10 148,110 198,110 184,136 126,136 0
poly tile_blk_11 248,110 298,110 290,136 232,136 0
poly tile_wht_10 0,110 48,110 20,136 0,136 7
poly tile_wht_11 98,110 148,110 126,136 78,136 7
poly tile_wht_12 198,110 248,110 232,136 184,136 7
poly tile_wht_13 298,110 320,110 320,136 290,136 7
poly cast_shadow 130,104 190,104 200,126 120,126 mix:0,7@0.5
line chandelier_rod 160,0 160,22 c0
ellipse chandelier_tier1 160,24,24,5 14
ellipse chandelier_tier2 160,30,18,4 14
ellipse chandelier_tier3 160,35,10,3 15
ellipse chandelier_drop 160,39,2,3 15
dots ch_crystals 142,25 148,26 154,25 166,25 172,26 178,25 c15
dots ch_crystals_low 148,31 154,32 166,32 172,31 c15
rect rug_edge 92,84,136,3 4
rect w_door_frame 38,40,4,68 0
rect e_door_frame 278,40,4,68 0
rect stand_base 68,112,14,4 14 e0
rect stand_tub 70,98,10,14 14 e0
line stand_rim 69,98 81,98 c0
line cane_1 72,84 74,106 c6
poly cane_handle_1 70,84 74,82 72,86 6
line cane_2 77,82 76,104 c0
poly cane_handle_2 75,82 79,80 77,84 14
line cane_3 75,86 78,106 c6
rect port_frame_l 54,54,20,16 0
rect port_pic_l 56,56,16,12 4
rect port_frame_r 246,54,20,16 0
rect port_pic_r 248,56,16,12 1`,
    cycles: [
      {
        name: "chandelier_twinkle",
        areas: ["ch_crystals", "ch_crystals_low"],
        colors: [15, 14],
        style: "pingpong",
        ms: 450
      }
    ],
    overlays: []
  },
  dining_room: {
    version: 1,
    shot: "lamplight; grand Bavarian dining hall with a long linen {table} under chandeliers, silver service, an archway west to foyer and door east to kitchen; moves: chandelier candlelight",
    draw: `rect back_wall 0,0,320,80 6
rect wainscot 0,48,320,32 0
rect panel_1 10,52,35,24 6 e0
rect panel_2 55,52,35,24 6 e0
rect panel_3 100,52,35,24 6 e0
rect panel_4 185,52,35,24 6 e0
rect panel_5 230,52,35,24 6 e0
rect panel_6 275,52,35,24 6 e0
line wainscot_trim 0,48 320,48 c14
poly west_arch 0,16 35,16 35,80 0,80 0
poly west_arch_top 0,16 35,16 17,6 0
rect west_foyer_glow 0,22,30,58 1 e0
poly east_door_frame 285,18 320,18 320,80 285,80 0
rect east_door_ajar 288,22,32,58 14
poly kitchen_dark 295,22 320,22 320,80 295,80 6
rect floor_band_far 0,80,320,14 6
rect floor_band_mid 0,94,320,18 0
rect floor_band_near 0,112,320,24 6
line parquet_1 0,86 320,86 c0
line parquet_2 0,102 320,102 c6
line parquet_3 0,122 320,122 c0
line diag_1 20,80 0,100 c0
line diag_2 60,80 20,135 c0
line diag_3 100,80 60,135 c0
line diag_4 140,80 100,135 c0
line diag_5 180,80 140,135 c0
line diag_6 220,80 180,135 c0
line diag_7 260,80 220,135 c0
line diag_8 300,80 260,135 c0
rect rug 48,82,224,50 4 e0
rect rug_inner 54,86,212,42 6 e14
rect portrait_frame 135,12,50,30 14 e0
rect portrait_bg 138,15,44,24 1
ellipse portrait_head 160,24,5,6 6
poly portrait_body 151,39 169,39 160,29 0
rect candelabra_chain_l 100,0,2,18 0
rect candelabra_chain_r 220,0,2,18 0
line candelabra_bar_l 85,18 115,18 c0
line candelabra_bar_r 205,18 235,18 c0
rect candle_l1 88,12,2,6 15
rect candle_l2 99,10,2,8 15
rect candle_l3 110,12,2,6 15
rect candle_r1 208,12,2,6 15
rect candle_r2 219,10,2,8 15
rect candle_r3 230,12,2,6 15
dots candle_glow_still 88,11 99,9 110,11 208,11 219,9 230,11 c14
dots candle_tips 88,10 99,8 110,10 208,10 219,8 230,10 c12
poly chair_far_1 82,62 90,62 90,74 82,74 0
poly chair_far_2 122,62 130,62 130,74 122,74 0
poly chair_far_3 190,62 198,62 198,74 190,74 0
poly chair_far_4 230,62 238,62 238,74 230,74 0
rect chair_cushion_1 83,63,6,8 4
rect chair_cushion_2 123,63,6,8 4
rect chair_cushion_3 191,63,6,8 4
rect chair_cushion_4 231,63,6,8 4
poly table_shadow 58,116 262,116 250,122 70,122 0
poly table 60,72 260,72 266,114 54,114 15 e0
poly table_top 60,72 260,72 254,84 66,84 7
rect runner 74,74,172,10 4
rect table_side 54,84,212,30 15 e0
line drape_fold_1 80,84 78,114 c7
line drape_fold_2 110,84 108,114 c7
line drape_fold_3 140,84 139,114 c7
line drape_fold_4 170,84 171,114 c7
line drape_fold_5 200,84 202,114 c7
line drape_fold_6 230,84 232,114 c7
rect platter_center 145,76,30,5 7 e0
ellipse dome 160,76,10,4 15
dots goblet_1 85,74 85,75 c11
dots goblet_2 115,74 115,75 c11
dots goblet_3 195,74 195,75 c11
dots goblet_4 225,74 225,75 c11
rect plate_1 82,77,8,2 7
rect plate_2 112,77,8,2 7
rect plate_3 192,77,8,2 7
rect plate_4 222,77,8,2 7
line center_candelabra 159,62 161,62 c0
line center_candelabra_stem 160,62 160,74 c14
dots center_flame 160,60 c14
poly chair_near_1 90,104 102,104 104,130 88,130 0
rect chair_back_1 92,106,8,16 4
poly chair_near_2 218,104 230,104 232,130 216,130 0
rect chair_back_2 220,106,8,16 4`,
    cycles: [
      { name: "candlelight", areas: ["candle_tips"], colors: [12, 6], style: "flicker", ms: [500, 1600] }
    ],
    overlays: [{ object: "gate_key", at: [140, 74] }]
  },
  kitchen: {
    version: 1,
    shot: "gaslight; warm Victorian kitchen with white glazed tiles, copper {saucepans} hanging over a prep {table}, a north doorway to the {pantry} and an open archway west to the {dining room}; moves: nothing",
    draw: `rect bg 0,0,320,136 8
rect wall_base 0,20,320,68 7
line tile_v0 20,20 20,88 c8
line tile_v1 40,20 40,88 c8
line tile_v2 60,20 60,88 c8
line tile_v3 80,20 80,88 c8
line tile_v4 100,20 100,88 c8
line tile_v5 120,20 120,88 c8
line tile_v6 140,20 140,88 c8
line tile_v7 180,20 180,88 c8
line tile_v8 200,20 200,88 c8
line tile_v9 220,20 220,88 c8
line tile_v10 240,20 240,88 c8
line tile_v11 260,20 260,88 c8
line tile_v12 280,20 280,88 c8
line tile_v13 300,20 300,88 c8
line tile_h1 0,34 320,34 c8
line tile_h2 0,48 320,48 c8
line tile_h3 0,62 320,62 c8
line tile_h4 0,76 320,76 c8
line tile_h5 0,88 320,88 c0
rect ceiling_beam 0,0,320,20 6 e0
line ceiling_edge 0,20 320,20 c0
rect floor_band1 0,88,320,16 6
rect floor_band2 0,104,320,16 4
rect floor_band3 0,120,320,16 6
line floor_grout1 0,104 320,104 c0
line floor_grout2 0,120 320,120 c0
line floor_dv1 50,88 30,136 c0
line floor_dv2 110,88 90,136 c0
line floor_dv3 170,88 150,136 c0
line floor_dv4 230,88 210,136 c0
line floor_dv5 290,88 270,136 c0
rect west_arch 0,24,44,76 0
rect west_floor 0,100,44,36 0
poly dining_room_view 0,26 40,26 40,98 0,98 6
rect dining_dark 0,26,40,72 mix:0,6@0.5
rect pantry_frame 142,32,36,56 6 e0
rect pantry_door 146,36,28,52 0
rect pantry_shelves 148,46,24,3 6
rect pantry_shelves2 148,60,24,3 6
rect pantry_jar1 152,41,5,5 7
rect pantry_jar2 162,54,6,6 14
rect lamp_pipe 159,0,2,24 0
ellipse lamp_shade 160,24,12,5 7 e0
ellipse lamp_glow 160,27,8,4 14
rect table_shadow 76,112,168,14 0
rect table_top 70,80,180,10 6 e0
rect table_top_hi 71,80,178,2 14
rect table_apron 76,90,168,6 6 e0
rect table_leg_fl 76,96,8,28 6 e0
rect table_leg_fr 236,96,8,28 6 e0
rect table_leg_bl 92,90,6,24 0
rect table_leg_br 222,90,6,24 0
rect rack_bar1 80,30,160,3 0
line rack_chain_l 96,16 96,30 c0
line rack_chain_r 224,16 224,30 c0
line hook1 106,33 106,37 c0
line hook2 130,33 130,37 c0
line hook3 188,33 188,37 c0
line hook4 212,33 212,37 c0
rect pot1_handle 105,37,2,8 0
ellipse pot1_body 106,49,8,6 4 e0
ellipse pot1_lit 105,48,5,3 14
rect pot2_handle 129,37,2,12 0
ellipse pot2_body 130,53,10,7 6 e0
ellipse pot2_lit 129,52,6,4 14
rect pot3_handle 187,37,2,10 0
ellipse pot3_body 188,51,9,7 4 e0
ellipse pot3_lit 187,50,5,4 14
rect pot4_handle 211,37,2,6 0
ellipse pot4_body 212,47,7,5 6 e0
ellipse pot4_lit 211,46,4,3 14
rect board 100,77,22,3 6 e0
rect bowl 174,74,16,6 7 e0
ellipse bowl_in 182,74,7,2 14
rect cleaver_blade 206,76,8,4 7 e0
rect cleaver_handle 214,78,4,1 0
rect wall_cabinet 274,34,46,44 6 e0
line cab_split 297,34 297,78 c0
rect cab_panel_l 277,38,17,36 0
rect cab_panel_r 300,38,17,36 0
rect cab_door_l 279,40,13,32 6
rect cab_door_r 302,40,13,32 6
dots cab_knobs 294,56 300,56 c14`,
    cycles: [],
    overlays: []
  },
  pantry: {
    version: 1,
    shot: "cellar: Bavarian estate pantry with hanging {herbs}, cured hams, wooden shelves holding jars and root vegetables, lit by a single lantern; moves: nothing.",
    draw: `rect bg 0,0,320,136 0
rect wall_back 40,16,240,84 8
rect wall_shade_l 0,0,54,136 0
rect wall_shade_r 266,0,54,136 0
rect ceiling 40,0,240,24 8
line ceil_beam_1 54,20 266,20 c0
line ceil_beam_2 54,8 266,8 c0
poly floor_band_3 40,100 280,100 286,114 34,114 8
poly floor_band_2 34,114 286,114 296,126 24,126 6
poly floor_band_1 24,126 296,126 310,136 10,136 6
line flag_1 70,100 50,136 c0
line flag_2 110,100 95,136 c0
line flag_3 160,100 155,136 c0
line flag_4 210,100 220,136 c0
line flag_5 250,100 275,136 c0
rect shelf_unit_l 52,24,40,78 6 e0
rect shelf_l1 52,42,40,4 14
rect shelf_l2 52,62,40,4 14
rect shelf_l3 52,82,40,4 14
rect sack_1 54,86,16,14 6 e0
rect sack_2 72,85,18,15 14 e6
rect jar_l1 56,34,6,8 1
rect jar_l2 65,33,7,9 4
rect jar_l3 76,35,6,7 14
rect jar_l4 58,54,8,8 4
rect jar_l5 70,53,9,9 8
rect shelf_unit_r 228,24,40,78 6 e0
rect shelf_r1 228,42,40,4 14
rect shelf_r2 228,62,40,4 14
rect shelf_r3 228,82,40,4 14
rect crock_1 232,84,14,16 8 e0
rect crock_2 250,83,14,17 6 e0
rect bottle_1 234,51,5,11 1
rect bottle_2 242,50,4,12 8
rect jar_r1 254,53,8,9 14
rect turnip_bin 232,32,32,10 6 e0
ellipse turnip_1 238,34,3,3 14
ellipse turnip_2 246,33,4,3 7
ellipse turnip_3 255,34,3,3 14
line rack_bar 96,24 224,24 c0
line string_1 108,24 108,30 c0
line string_2 122,24 122,32 c0
line string_3 136,24 136,28 c0
line string_4 184,24 184,32 c0
line string_5 198,24 198,29 c0
line string_6 212,24 212,31 c0
poly ham_1 104,30 112,30 115,44 108,50 101,44 4 e0
poly ham_light_1 106,34 110,34 112,44 108,48 104,44 14
poly ham_2 132,28 140,28 143,42 136,47 129,42 4 e0
poly garlic_bunch 120,32 124,32 125,48 119,48 7 e0
poly herb_bundle_1 181,32 187,32 189,46 179,46 6 e0
poly herb_bundle_2 195,29 201,29 203,45 193,45 8 e0
poly sausage_chain 208,31 216,31 215,49 209,49 4 e0
rect table_top 120,78,80,8 6 e0
rect table_lip 120,84,80,2 0
rect table_leg_l 124,86,8,24 6 e0
rect table_leg_r 188,86,8,24 6 e0
line table_cross 126,98 194,98 c0
poly table_shadow 118,106 202,106 210,116 110,116 0
rect cheese_wheel 130,70,18,8 14 e6
poly cheese_cut 140,70 148,70 144,78 136,78 6
rect lantern_top 156,52,9,3 8
rect lantern_glass 157,55,7,9 14 e0
rect lantern_base 156,64,9,3 8
ellipse lantern_glow 160,59,14,10 mix:14,6@0.5
rect light_pool 132,74,56,4 14
poly floor_light 142,100 178,100 192,122 128,122 14
line wall_stone_1 100,56 116,56 c0
line wall_stone_2 108,56 108,68 c0
line wall_stone_3 204,58 220,58 c0
line wall_stone_4 212,58 212,70 c0`,
    cycles: [],
    overlays: [{ object: "roast_sausage", at: [164, 68] }]
  },
  trophy_room: {
    version: 1,
    shot: "lamplight: Bavarian estate trophy room; glass {cabinets} filled with silver {cups} and rosettes; door east to foyer; moves: nothing",
    draw: `rect bg 0,0,320,136 0
rect wall_back 0,0,320,86 6
rect wall_panel 0,60,320,26 0
line w_rail 0,60 320,60 c6
rect floor_band1 0,86,320,16 6
rect floor_band2 0,102,320,16 4
rect floor_band3 0,118,320,18 6
line plank1 0,102 320,102 c0
line plank2 0,118 320,118 c0
line plank_v1 60,86 60,102 c0
line plank_v2 180,86 180,102 c0
line plank_v3 120,102 120,118 c0
line plank_v4 240,102 240,118 c0
line plank_v5 50,118 50,136 c0
line plank_v6 170,118 170,136 c0
rect door_frame 266,28,46,74 0
rect door_hole 270,32,38,70 14
poly door_leaf 270,32 284,36 284,102 270,102 6 e0
line door_shad 284,36 284,102 c0
rect lamp_bracket 160,14,4,10 0
poly lamp_shade 154,24 170,24 166,20 158,20 0
ellipse lamp_bulb 162,26,4,4 15
ellipse lamp_glow 162,26,8,6 mix:14,6@0.5
rect rug 90,92,130,36 4 e0
rect rug_inner 96,96,118,28 6 e14
rect rug_center 108,102,94,16 4
rect cab_left 20,22,80,72 0
rect cab_left_in 24,26,72,64 6
rect cab_left_shelf1 24,46,72,2 0
rect cab_left_shelf2 24,66,72,2 0
rect cab_mid 114,34,92,60 0
rect cab_mid_in 118,38,84,52 6
rect cab_mid_shelf1 118,54,84,2 0
rect cab_mid_shelf2 118,70,84,2 0
rect cab_mid_top 112,30,96,4 0
rect cab_left_top 18,18,84,4 0
poly cup_l1 36,36 44,36 42,46 38,46 7 e15
rect cup_l1_stem 39,43,2,3 15
rect cup_l1_base 37,45,6,1 15
poly cup_l2 60,34 72,34 70,44 62,44 15 e7
rect cup_l2_stem 65,42,2,4 7
rect cup_l2_base 62,45,8,1 0
line cup_l2_h1 58,35 60,39 c15
line cup_l2_h2 74,35 72,39 c15
ellipse rosette_l1 40,56,4,4 4
ellipse rosette_l1_c 40,56,2,2 14
line rosette_l1_r1 39,60 38,65 c4
line rosette_l1_r2 41,60 42,65 c4
ellipse rosette_l2 56,56,4,4 1
ellipse rosette_l2_c 56,56,2,2 15
line rosette_l2_r1 55,60 54,65 c1
line rosette_l2_r2 57,60 58,65 c1
poly cup_l3 76,54 84,54 82,64 78,64 7 e15
rect cup_l3_base 77,64,6,2 0
poly cup_l4 34,74 46,74 44,84 36,84 15 e7
rect cup_l4_base 36,84,8,2 0
poly cup_l5 56,72 70,72 68,84 58,84 7 e15
line cup_l5_h1 54,74 56,78 c7
line cup_l5_h2 72,74 70,78 c7
rect cup_l5_base 60,84,6,2 0
ellipse rosette_l3 80,78,4,4 4
ellipse rosette_l3_c 80,78,2,2 14
poly cup_m1 130,42 140,42 138,52 132,52 15 e7
rect cup_m1_base 132,52,6,2 0
poly cup_m2 154,40 166,40 164,52 156,52 7 e15
line cup_m2_h1 152,42 154,46 c7
line cup_m2_h2 168,42 166,46 c7
rect cup_m2_base 156,52,8,2 0
ellipse rosette_m1 184,46,5,5 1
ellipse rosette_m1_c 184,46,2,2 15
line rosette_m1_r1 183,51 181,54 c1
line rosette_m1_r2 185,51 187,54 c1
ellipse rosette_m2 132,62,4,4 4
ellipse rosette_m2_c 132,62,2,2 14
poly cup_m3 148,58 158,58 156,68 150,68 15 e7
rect cup_m3_base 150,68,6,2 0
poly cup_m4 172,56 186,56 184,68 174,68 7 e15
line cup_m4_h1 170,58 172,62 c15
line cup_m4_h2 188,58 186,62 c15
rect cup_m4_base 174,68,8,2 0
poly cup_m5 126,76 138,76 136,88 128,88 7 e15
rect cup_m5_base 128,88,8,2 0
poly cup_m6 150,74 168,74 165,88 153,88 15 e7
line cup_m6_h1 147,76 150,81 c15
line cup_m6_h2 171,76 168,81 c15
rect cup_m6_base 153,88,12,2 0
ellipse rosette_m3 182,78,4,4 4
ellipse rosette_m3_c 182,78,2,2 14
line glass_glare_l1 28,28 40,48 c15
line glass_glare_l2 32,28 44,48 c7
line glass_glare_l3 68,28 80,48 c7
line glass_glare_m1 122,38 136,60 c15
line glass_glare_m2 126,38 140,60 c7
line glass_glare_m3 172,38 186,60 c7
rect frame_mid 114,34,92,60 mix:6,0@0.5 e0
rect frame_left 20,22,80,72 mix:6,0@0.5 e0
line frame_l_div 60,22 60,94 c0
line frame_m_div 160,34 160,94 c0`,
    cycles: [],
    overlays: [{ object: "dog_whistle", at: [100, 106] }]
  },
  courtyard: {
    version: 1,
    shot: "moonlight: high Bavarian estate {courtyard} with gravel {paths}, manicured flowerbeds, and arched manor {foyer} entrance under a full moon; moves: twinkling stars.",
    draw: `rect sky 0,0,320,54 1
ellipse moon 232,18,8,8 15
ellipse moon_halo 232,18,13,13 mix:9,1@0.5
dots stars_still 20,8 45,14 82,6 115,20 178,11 276,15 302,8 c9
dots stars_twinkle 60,11 138,8 195,22 288,24 c15
rect manor_base 48,24,224,44 0
poly roof_left 36,26 60,8 90,26 0
poly roof_mid 120,24 160,2 200,24 0
poly roof_right 230,26 260,8 284,26 0
rect wall_far 52,26,216,40 1
line timber_diag1 52,26 72,46 c0
line timber_diag2 92,26 72,46 c0
line timber_diag3 228,26 248,46 c0
line timber_diag4 268,26 248,46 c0
line timber_h1 52,46 268,46 c0
rect win_l 72,30,12,14 mix:15,9@0.5 e0
line win_l_bar 78,30 78,44 c0
rect win_r 236,30,12,14 mix:15,9@0.5 e0
line win_r_bar 242,30 242,44 c0
rect foyer_arch 146,32,28,34 0
ellipse foyer_top 160,32,14,12 0
rect foyer_inner 150,38,20,28 9
rect foyer_door_l 152,42,7,24 1 e0
rect foyer_door_r 161,42,7,24 1 e0
rect lamp_bracket 141,38,3,6 0
rect lamp_glass 140,44,5,7 15
rect lamp_r_brk 176,38,3,6 0
rect lamp_r_gls 175,44,5,7 15
rect wall_l_high 0,30,52,50 1 e0
rect wall_r_high 268,30,52,50 1 e0
line brick_l1 0,38 52,38 c0
line brick_l2 0,46 52,46 c0
line brick_l3 0,54 52,54 c0
line brick_l4 0,62 52,62 c0
line brick_l5 0,70 52,70 c0
line brick_r1 268,38 320,38 c0
line brick_r2 268,46 320,46 c0
line brick_r3 268,54 320,54 c0
line brick_r4 268,62 320,62 c0
line brick_r5 268,70 320,70 c0
rect ground_band1 0,66,320,14 1
rect ground_band2 0,80,320,18 1
rect ground_band3 0,98,320,20 1
rect ground_band4 0,118,320,18 0
poly courtyard_terrace 124,66 196,66 210,74 110,74 9
rect steps_edge 110,73,100,2 15
poly path_main 110,74 210,74 246,136 74,136 9
poly path_curve_l 82,88 124,88 90,136 20,136 9
poly path_curve_r 196,88 238,88 300,136 230,136 9
poly bed_mid_l 92,78 120,78 98,110 58,102 0
poly bed_mid_r 200,78 228,78 262,102 222,110 0
rect urn_ped_l 100,71,8,6 1 e0
ellipse urn_top_l 104,69,5,3 9 e0
rect urn_ped_r 212,71,8,6 1 e0
ellipse urn_top_r 216,69,5,3 9 e0
ellipse bush_l1 72,92,14,9 0
ellipse bush_l2 78,89,10,7 1
ellipse bush_r1 248,92,14,9 0
ellipse bush_r2 242,89,10,7 1
poly bed_front_l 4,106 50,96 66,136 0,136 0
poly bed_front_r 270,96 316,106 320,136 254,136 0
ellipse hedge_fl 28,114,18,12 1 e0
ellipse hedge_fr 292,114,18,12 1 e0
dots flower_w1 22,110 34,116 18,118 c15
dots flower_w2 286,112 300,116 294,120 c15
dots gravel_tex1 140,84 180,82 155,94 165,98 c15
dots gravel_tex2 120,108 200,104 148,118 172,122 c15
dots gravel_tex3 134,128 186,130 102,126 218,124 c15
rect gate_post_l 48,112,10,24 1 e0
rect gate_post_r 262,112,10,24 1 e0
rect post_cap_l 46,110,14,3 9
rect post_cap_r 260,110,14,3 9
ellipse post_ball_l 53,107,4,4 15
ellipse post_ball_r 267,107,4,4 15
line rail_s_l 0,126 48,126 c0
line rail_s_r 272,126 320,126 c0`,
    cycles: [{ name: "stars", areas: ["stars_twinkle"], colors: [15, 9], style: "pingpong", ms: 2400 }],
    overlays: []
  },
  kennels: {
    version: 1,
    shot: "lamplight; corrugated roof over kennel pens with a watchful {guard dog} and sleeping hounds; exits {yard} north, {shed} west; moves: dog breathing and glowing lamp",
    draw: `rect sky_back 0,0,320,136 0
rect roof_tin 0,0,320,38 8
line roof_rib1 20,0 20,38 c0
line roof_rib2 50,0 50,38 c0
line roof_rib3 80,0 80,38 c0
line roof_rib4 110,0 110,38 c0
line roof_rib5 140,0 140,38 c0
line roof_rib6 170,0 170,38 c0
line roof_rib7 200,0 200,38 c0
line roof_rib8 230,0 230,38 c0
line roof_rib9 260,0 260,38 c0
line roof_rib10 290,0 290,38 c0
poly north_arch 130,32 190,32 190,78 130,78 1
rect yard_moonlit 132,45,56,33 9
poly beam_top 0,34 320,34 320,40 0,40 6
rect west_doorway 0,40,32,80 0
rect west_shed_glimpse 0,55,24,60 6
rect east_wall 290,40,30,96 8
poly floor_stone 0,76 320,76 320,136 0,136 8
poly floor_perspective 30,76 290,76 320,136 0,136 6
line flagstone_1 60,88 260,88 c0
line flagstone_2 30,105 290,105 c0
line flagstone_3 0,123 320,123 c0
poly straw_patch1 90,82 115,80 120,86 95,87 14
poly straw_patch2 170,84 210,83 205,89 168,88 14
poly straw_patch3 100,108 140,106 145,114 98,115 14
poly straw_patch4 180,110 230,108 225,117 175,116 14
poly straw_patch5 130,124 165,122 170,132 128,131 14
poly straw_dark1 92,84 105,83 103,86 14
poly straw_dark2 185,112 205,111 202,115 6
line pen_l_top 32,50 120,70 c0
line pen_l_bot 32,95 120,82 c0
line pen_l_p1 32,50 32,95 c0
line pen_l_p2 60,56 60,91 c0
line pen_l_p3 90,63 90,87 c0
line pen_l_p4 120,70 120,82 c0
line pen_l_w1 32,60 120,74 c8
line pen_l_w2 32,70 120,77 c8
line pen_l_w3 32,80 120,80 c8
line pen_l_v1 45,53 45,93 c8
line pen_l_v2 75,60 75,89 c8
line pen_l_v3 105,67 105,84 c8
ellipse hound_sleep1 70,85,14,7 6
ellipse hound_sleep1_head 80,86,6,5 6
line pen_r_top 288,50 200,70 c0
line pen_r_bot 288,95 200,82 c0
line pen_r_p1 288,50 288,95 c0
line pen_r_p2 260,56 260,91 c0
line pen_r_p3 230,63 230,87 c0
line pen_r_p4 200,70 200,82 c0
line pen_r_w1 288,60 200,74 c8
line pen_r_w2 288,70 200,77 c8
line pen_r_w3 288,80 200,80 c8
line pen_r_v1 275,53 275,93 c8
line pen_r_v2 245,60 245,89 c8
line pen_r_v3 215,67 215,84 c8
ellipse hound_sleep2 245,85,15,6 0
ellipse hound_sleep2_ear 235,84,4,3 6
line lamp_wire 160,34 160,46 c0
rect lamp_cap 156,46,8,2 0
rect lamp_glass 157,48,6,7 14
rect lamp_base 156,55,8,2 0
ellipse lamp_pool 160,98,38,12 14
ellipse lamp_halo 160,51,12,12 mix:14,6@0.5
rect lamp_wick 159,50,2,3 15
poly guard_dog_shadow 140,118 180,118 175,124 135,124 0
poly guard_dog_body 144,88 168,91 165,110 142,108 0
poly guard_dog_chest 137,92 146,88 144,110 135,103 0
poly guard_dog_head 133,76 145,74 148,86 132,86 0
poly guard_dog_snout 126,80 134,78 134,85 127,85 0
poly guard_dog_ear 141,71 146,71 144,77 139,77 0
rect guard_dog_collar 134,86,12,3 4
rect guard_dog_leg_fl 138,107,4,14 0
rect guard_dog_paw_fl 136,120,7,3 0
rect guard_dog_leg_fr 145,108,4,13 0
rect guard_dog_paw_fr 144,120,6,3 0
rect guard_dog_leg_bl 158,107,5,14 0
rect guard_dog_paw_bl 157,120,7,3 0
rect guard_dog_leg_br 164,107,4,13 0
rect guard_dog_paw_br 164,119,6,3 0
poly guard_dog_tail 168,93 176,88 174,86 167,90 0
dots guard_dog_eye 133,79 c14
poly guard_dog_lit 138,92 145,90 144,104 137,100 6`,
    cycles: [{ name: "lamp_glow", areas: ["lamp_wick"], colors: [15, 14], style: "flicker", ms: [600, 1800] }],
    overlays: []
  },
  grooming_shed: {
    version: 1,
    shot: "lamplight: wooden {shed} interior with benches, frosted {window}, lantern, {clippers} on bench, doorway east; moves: lantern flicker",
    draw: `rect bg 0,0,320,136 0
rect roof_beams 0,0,320,24 6
line beam1 0,8 320,8 c0
line beam2 0,16 320,16 c0
line vbeam1 60,0 60,24 c0
line vbeam2 160,0 160,24 c0
line vbeam3 240,0 240,24 c0
rect wall_back 0,24,230,68 6
rect wall_dark 0,24,230,68 mix:6,0@0.5
line wplank1 0,38 230,38 c0
line wplank2 0,52 230,52 c0
line wplank3 0,66 230,66 c0
line wplank4 0,80 230,80 c0
rect door_outer 230,24,90,112 6
rect door_hole 240,34,70,96 0
rect door_night 242,36,66,94 1
poly door_ground 242,100 308,100 308,130 242,130 8
line door_frame 240,34 240,130 c6
rect win_frame 96,32,48,32 0
rect win_glass 98,34,44,28 9
line win_mullion_v 120,34 120,62 c0
line win_mullion_h 98,48 142,48 c0
rect win_frost 99,35,20,12 mix:9,15@0.5
rect win_frost2 121,49,20,12 mix:9,15@0.5
rect floor_base 0,92,240,44 6
rect floor_shadow 0,92,240,44 mix:6,0@0.5
poly floor_light 90,92 190,92 220,136 50,136 14
poly floor_light_mid 110,92 170,92 195,136 80,136 14
line fplank1 0,104 240,104 c0
line fplank2 0,118 240,118 c0
line fplank3 0,132 240,132 c0
rect bench_top 20,72,170,10 6
rect bench_top_lit 80,72,90,10 14
line bench_edge 20,82 190,82 c0
rect bench_leg1 30,82,8,36 0
rect bench_leg2 100,82,8,36 6
rect bench_leg3 170,82,8,36 0
line bench_leg2_edge 108,82 108,118 c0
rect straw1 35,116,18,6 14
rect straw2 125,122,22,5 14
rect straw3 210,110,14,4 6
line straw_bit1 40,114 44,120 c6
line straw_bit2 130,120 136,126 c6
line straw_bit3 212,108 216,112 c0
rect soap_dish 45,68,14,4 7
rect soap_bar 47,65,10,4 4
rect lantern_bracket 148,24,4,14 0
rect lantern_hood 144,38,12,4 0
rect lantern_glass 145,42,10,12 14
rect lantern_base 144,54,12,4 0
rect lantern_glow 147,45,6,6 15
rect lantern_flick 148,46,4,4 14
rect grooming_clippers 118,69,16,3 7
rect grooming_clippers_blade 130,68,6,5 15
rect grooming_clippers_hinge 124,68,3,5 8
line clippers_detail 118,70 134,70 c0`,
    cycles: [{ name: "flame", areas: ["lantern_flick"], colors: [14, 12], style: "flicker", ms: [500, 1600] }],
    overlays: []
  },
  carriage_house: {
    version: 1,
    shot: "lamplight; timber carriage house with vintage motorcar and double rear gate; {motorcar}, {back gate}, {rafters}; moves: nothing",
    draw: `rect wall_back 0,0,320,85 0
rect roof_pitch 0,0,320,38 6
line rafter_top 0,10 320,10 c0
line rafter_mid 0,22 320,22 c0
line truss_1 30,0 80,38 c0
line truss_2 110,0 160,38 c0
line truss_3 210,0 160,38 c0
line truss_4 290,0 240,38 c0
rect wall_mid 0,38,320,47 6 e0
line plank_1 0,48 320,48 c0
line plank_2 0,58 320,58 c0
line plank_3 0,68 320,68 c0
line plank_4 0,78 320,78 c0
rect floor_band_3 0,85,320,15 8
rect floor_band_2 0,100,320,18 6
rect floor_band_1 0,118,320,18 0
poly cobble_pool 60,95 260,95 285,135 35,135 6
poly cobble_light 100,100 220,100 240,132 80,132 14
line cob_1 40,90 280,90 c0
line cob_2 20,102 300,102 c0
line cob_3 0,116 320,116 c0
line cob_vert_1 70,86 70,90 c0
line cob_vert_2 120,86 120,90 c0
line cob_vert_3 180,86 180,90 c0
line cob_vert_4 240,86 240,90 c0
line cob_vert_5 90,91 90,101 c0
line cob_vert_6 150,91 150,101 c0
line cob_vert_7 210,91 210,101 c0
line cob_vert_8 270,91 270,101 c0
line cob_vert_9 60,103 60,115 c0
line cob_vert_10 130,103 130,115 c0
line cob_vert_11 200,103 200,115 c0
line cob_vert_12 280,103 280,115 c0
line cob_vert_13 90,117 90,135 c0
line cob_vert_14 170,117 170,135 c0
line cob_vert_15 250,117 250,135 c0
rect doorway_frame 126,24,68,62 0
rect back_gate 128,26,64,59 6 e0
line back_gate_seam 160,26 160,85 c0
line back_gate_bar1 128,40 192,40 c0
line back_gate_bar2 128,72 192,72 c0
line back_gate_diag1 128,40 160,72 c0
line back_gate_diag2 160,72 192,40 c0
rect back_gate_open 128,26,64,59 1
poly back_gate_open_l 128,26 142,34 142,85 128,85 6 e0
poly back_gate_open_r 192,26 178,34 178,85 192,85 6 e0
rect post_left 122,22,6,64 0
rect post_right 192,22,6,64 0
line lantern_bracket 116,40 122,40 c0
rect lantern_body 113,41,7,11 0
rect lantern_glass 114,43,5,7 14
rect lantern_glow 115,45,3,3 15
rect motorcar_shadow 42,106,72,12 0
rect motorcar_body 46,74,60,24 4 e0
rect motorcar_bonnet 40,84,28,14 4 e0
rect motorcar_radiator 37,85,4,13 8 e0
line motorcar_grill 38,87 38,96 c0
rect motorcar_cab 68,65,34,16 6 e0
rect motorcar_windscreen 64,66,4,14 9 e0
rect motorcar_side_win 73,67,12,12 9 e0
rect motorcar_rear_win 90,67,8,12 9 e0
rect motorcar_roof 62,63,44,3 0
rect motorcar_fender_f 33,96,22,4 0
rect motorcar_fender_r 88,96,24,4 0
rect motorcar_running_board 55,98,33,2 0
ellipse motorcar_wheel_f 44,103,8,8 0
ellipse motorcar_wheel_f_hub 44,103,4,4 8
ellipse motorcar_wheel_r 100,103,8,8 0
ellipse motorcar_wheel_r_hub 100,103,4,4 8
rect motorcar_lamp 34,88,4,5 14 e0
poly motorcar_beam 12,98 34,88 34,93 10,108 mix:14,6@0.5
rect post_side 10,38,8,62 0
rect post_side_r 302,38,8,62 0
rect rafters 0,36,320,6 0`,
    cycles: [],
    overlays: []
  }
};

export const endings = {
  escape_by_car: {
    version: 1,
    shot: "lamplight; a roaring vintage motorcar crashes through splintering estate gates into the night; moves: headlight beams and lanterns flicker",
    draw: `rect sky_night 0,0,320,136 0
rect yard_ground 0,70,320,66 0
rect wall_far_l 0,10,60,70 6
rect wall_far_r 260,10,60,70 6
rect roof_beam 0,0,320,16 6 e0
line timber_diag_l 0,16 48,56 c0
line timber_diag_r 320,16 272,56 c0
rect stone_pier_l 52,18,24,70 8 e0
rect stone_pier_r 244,18,24,70 8 e0
rect pier_cap_l 50,15,28,4 7 e0
rect pier_cap_r 242,15,28,4 7 e0
rect lantern_l 60,26,8,11 6 e0
rect lantern_glow_l 62,28,4,7 14
rect lantern_r 252,26,8,11 6 e0
rect lantern_glow_r 254,28,4,7 14
poly night_vista 76,16 244,16 250,88 70,88 0
rect mountain_sill 76,46,168,14 1
poly alp_peak 120,46 142,28 160,46 1
poly alp_peak_2 165,46 182,34 205,46 1
rect gravel_floor 0,74,320,62 6
rect gravel_band_1 0,86,320,50 6
rect gravel_band_2 0,102,320,34 0
poly headbeam_l 130,94 0,135 150,135 14
poly headbeam_r 178,94 160,135 319,135 14
poly gate_post_l 74,20 82,20 82,88 74,88 6 e0
poly gate_post_r 238,20 246,20 246,88 238,88 6 e0
rect gate_plank_l1 78,30,20,4 6 e0
rect gate_plank_l2 78,50,18,5 6 e0
rect gate_plank_r1 222,32,20,4 6 e0
rect gate_plank_r2 224,54,18,5 6 e0
poly splinter_1 90,40 106,34 102,42 6 e0
poly splinter_2 96,62 118,58 112,68 6 e0
poly splinter_3 208,44 226,38 220,48 6 e0
poly splinter_4 198,64 218,60 214,70 6 e0
poly splinter_5 130,52 142,42 136,54 6 e0
poly splinter_6 172,50 186,44 180,56 6 e0
rect tire_l 104,80,18,48 0
rect tire_r 186,80,18,48 0
rect wheel_spoke_l 108,86,10,36 8
rect wheel_spoke_r 190,86,10,36 8
poly car_grille 134,64 174,64 170,100 138,100 8 e0
rect grille_core 140,68,28,28 0
line grille_slat_1 144,68 144,96 c7
line grille_slat_2 149,68 149,96 c7
line grille_slat_3 154,68 154,96 c7
line grille_slat_4 159,68 159,96 c7
line grille_slat_5 164,68 164,96 c7
poly car_bonnet 132,52 176,52 174,64 134,64 4 e0
rect car_cowl 126,44,56,12 4 e0
rect cowl_shadow 126,52,56,4 0
ellipse headlamp_l 124,74,7,8 7 e0
ellipse lamp_bulb_l 124,74,5,6 14
ellipse headlamp_r 184,74,7,8 7 e0
ellipse lamp_bulb_r 184,74,5,6 14
poly windshield_frame 128,34 180,34 182,44 126,44 8 e0
rect glass 132,36,44,8 9
rect agent_torso 138,32,16,14 8
ellipse agent_head 145,26,5,6 6
rect agent_cap 140,22,12,4 0
rect agent_arm 150,34,12,6 8
rect steering_wheel 152,32,10,10 0 e7
rect bag_leather 162,38,12,8 6 e0
line bag_strap 144,32 166,42 c0
rect bumper 110,98,88,6 7 e0
rect splash_dust_1 92,118,16,8 6
rect splash_dust_2 200,118,16,8 6
rect splash_dust_3 82,124,10,6 8
rect splash_dust_4 216,124,12,6 8
dots debris 114,48 122,36 190,38 198,54 108,70 196,72 c6`,
    cycles: [
      {
        name: "headlights",
        areas: ["headbeam_l", "headbeam_r", "lamp_bulb_l", "lamp_bulb_r"],
        colors: [14, 6],
        style: "flicker",
        ms: [500, 1500]
      },
      {
        name: "lanterns",
        areas: ["lantern_glow_l", "lantern_glow_r"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2100]
      }
    ]
  },
  escape_on_foot: {
    version: 1,
    shot: "forest; agent slipping past open iron back gate into deep pine woods clutching folder; moves: stars twinkling",
    draw: `rect sky 0,0,320,60 0
dots still_stars 12,8 35,14 62,5 110,18 210,12 245,7 288,19 305,10 c10
dots twin_stars 48,11 82,6 185,15 264,12 c14
poly mtn_back 0,55 50,38 120,48 200,32 270,44 320,35 320,65 0,65 2
poly mtn_mid 0,65 40,50 95,58 160,45 230,55 320,48 320,80 0,80 0
poly pine_far_1 20,65 28,30 36,65 2
poly pine_far_2 70,68 78,35 86,68 2
poly pine_far_3 115,70 124,32 133,70 2
poly pine_far_4 180,68 188,28 196,68 2
poly pine_far_5 235,70 244,34 253,70 2
poly pine_far_6 290,65 298,31 306,65 2
rect ground_back 0,65,320,18 2
rect ground_mid 0,83,320,24 0
rect ground_fore 0,107,320,29 2
line ground_ridge_1 0,83 320,83 c10
line ground_ridge_2 0,107 320,107 c0
poly trunk_l1 8,20 18,20 22,120 4,120 0
poly pine_l1_a 0,45 13,10 26,45 0
poly pine_l1_b 0,70 13,35 26,70 0
poly trunk_r1 298,15 308,15 312,125 294,125 0
poly pine_r1_a 290,40 303,8 316,40 0
poly pine_r1_b 288,68 303,32 318,68 0
rect wall_l 0,50,82,86 0
rect wall_l_top 0,46,84,4 10
rect wall_r 242,50,78,86 0
rect wall_r_top 240,46,80,4 10
rect post_l 72,40,18,96 10 e0
rect post_l_cap 70,36,22,5 14 e0
rect post_l_shade 82,41,7,95 2
rect post_r 234,40,18,96 10 e0
rect post_r_cap 232,36,22,5 14 e0
rect post_r_shade 244,41,7,95 2
rect stone_l1 10,60,18,8 2
rect stone_l2 34,62,20,8 2
rect stone_l3 18,78,22,8 2
rect stone_l4 48,80,18,8 2
rect stone_l5 12,98,24,9 2
rect stone_l6 42,100,20,9 2
rect stone_r1 258,60,22,8 2
rect stone_r2 286,62,18,8 2
rect stone_r3 252,78,20,8 2
rect stone_r4 278,80,24,8 2
rect stone_r5 260,98,22,9 2
rect stone_r6 288,100,20,9 2
line gate_hinge_l1 90,52 90,126 c10
line gate_hinge_r1 234,52 234,126 c10
poly gate_l_open 90,48 108,54 108,126 90,128 0 e10
line gate_bar_l1 94,50 94,127 c10
line gate_bar_l2 99,52 99,126 c10
line gate_bar_l3 104,53 104,126 c10
line gate_cross_l 90,52 108,124 c10
poly gate_r_open 234,48 212,55 212,126 234,128 0 e10
line gate_bar_r1 230,50 230,127 c10
line gate_bar_r2 224,52 224,126 c10
line gate_bar_r3 218,54 218,126 c10
line gate_cross_r 234,52 212,124 c10
rect cobble_band 90,116,144,20 0
rect cob1 96,120,12,5 2
rect cob2 112,118,14,5 2
rect cob3 130,121,13,5 10
rect cob4 148,119,15,5 2
rect cob5 168,120,12,5 10
rect cob6 184,118,14,5 2
rect cob7 202,121,15,5 2
rect cob8 104,128,15,6 10
rect cob9 124,127,16,6 2
rect cob10 144,128,14,6 10
rect cob11 162,127,18,6 2
rect cob12 184,128,16,6 10
rect cob13 204,127,14,6 2
poly spy_shadow 140,114 175,114 190,119 135,119 0
poly leg_l 148,94 154,94 151,114 145,114 0
poly leg_r 158,94 164,94 169,114 163,114 0
poly coat_body 145,68 167,68 171,96 142,96 0 e10
poly arm_l 145,70 140,84 144,88 148,74 0
rect folder 138,82,6,9 12 e14
poly arm_r 166,70 172,82 168,86 163,74 0
ellipse head 156,58,5,6 0
poly fedora_brim 148,56 164,56 166,58 146,58 10
rect fedora_crown 151,51,10,5 0
line fedora_band 151,55 161,55 c12
rect key_body 88,88,4,2 14
rect key_ring 86,87,2,4 14
rect lantern_iron 66,54,6,10 0 e10
rect lantern_glass 67,56,4,6 14
dots lantern_glow 68,58 69,59 68,60 c12`,
    cycles: [{ name: "stars", areas: ["twin_stars"], colors: [14, 10], style: "pingpong", ms: 2400 }]
  }
};

export const cover = {
  shot: "the dwarf, moonlight palette; a tiny British agent stands before a colossal stone Bavarian kennel archway guarded by a hulking shadow mastiff beneath a full moon; moves: moon mist flickering and kennel lantern pingpong.",
  draw: `rect sky 0,120,480,350 0
rect sky_grad 0,120,480,110 1
rect sky_band 0,180,480,60 9
ellipse moon 340,165,30,30 15
ellipse moon_glow 340,165,38,38 mix:15,9@0.5
poly bldg_back 60,160 140,140 380,140 440,170 440,300 60,300 1
poly roof_main 50,160 240,125 430,160 420,180 60,180 0
rect roof_strip 70,175,340,8 8
rect tower_l 80,145,50,140 0
poly tower_l_spire 75,145 105,120 135,145 8
rect tower_r 350,145,50,140 0
poly tower_r_spire 345,145 375,120 405,145 8
rect arch_outer 140,160,200,160 8
rect arch_mid 155,175,170,145 0
poly arch_curve 155,200 180,175 300,175 325,200 325,320 155,320 1
rect arch_open 175,205,130,115 0
line bar1 185,205 185,320 c8
line bar2 205,205 205,320 c8
line bar3 225,205 225,320 c8
line bar4 245,205 245,320 c8
line bar5 265,205 265,320 c8
line bar6 285,205 285,320 c8
line bar_horiz1 175,230 305,230 c8
line bar_horiz2 175,280 305,280 c8
rect ground_far 0,270,480,60 1
rect ground_mid 0,310,480,60 8
rect ground_fore 0,360,480,110 0
rect stone_1 140,290,28,10 8
rect stone_2 172,295,32,8 7
rect stone_3 310,292,30,11 8
rect cobble_1 110,335,35,12 8
rect cobble_2 160,340,40,14 7
rect cobble_3 220,330,38,12 8
rect cobble_4 280,342,42,12 7
rect cobble_5 345,335,36,15 8
rect cobble_6 90,380,55,18 8
rect cobble_7 170,390,60,20 7
rect cobble_8 250,385,58,18 8
rect cobble_9 330,395,62,22 7
rect cobble_10 130,425,70,25 8
rect cobble_11 230,430,75,24 7
rect cobble_12 330,425,80,26 8
poly dog_body 230,230 320,230 340,300 240,300 0
ellipse dog_chest 250,260,25,28 0
ellipse dog_head 230,210,24,20 0
poly dog_snout 205,210 230,200 230,225 210,225 0
poly ear_l 225,190 235,190 230,205 0
poly ear_r 245,192 255,195 248,208 0
rect collar 226,220,22,7 8
dots collar_studs 228,223 234,223 240,223 245,223 c15
dots dog_eye 220,208 c15
rect lamp_bracket 148,210,8,24 8
line lamp_arm 148,210 165,210 c0
rect lamp_box 160,212,12,18 0
rect lamp_glass 162,215,8,12 15
ellipse lamp_halo 166,221,18,18 mix:15,9@0.5
line wall_crack1 100,200 106,215 c0
line wall_crack2 375,190 382,210 c0
poly agent_shadow 110,435 150,435 170,442 90,442 0
ellipse agent_head 124,370,6,6 0
poly agent_hat 116,368 132,368 129,363 119,363 0
line agent_brim 114,369 134,369 c8
poly agent_torso 118,376 130,376 132,410 116,410 0
poly agent_arm_l 118,378 113,395 116,400 119,385 0
poly agent_arm_r 129,378 136,392 133,398 128,385 0
rect agent_leg_l 119,410,4,22 0
rect agent_leg_r 126,410,4,22 0
rect agent_bag 134,395,8,10 8
line agent_bag_strap 122,377 136,396 c8
line rim_agent_hat 122,364 128,364 c9
line rim_agent_shoulder 118,377 116,395 c9
line dog_rim_back 250,230 320,230 c9
line dog_rim_head 220,195 235,195 c9
rect fog_band_1 0,265,480,6 mix:9,1@0.5
rect fog_band_2 0,285,480,8 mix:9,8@0.5
rect mist_puddle1 190,360,40,3 9
rect mist_puddle2 290,380,50,4 9`,
  cycles: [
    { name: "kennel_lantern", areas: ["lamp_glass"], colors: [15, 9], style: "pingpong", ms: 450 },
    {
      name: "mist_glow",
      areas: ["mist_puddle1", "mist_puddle2"],
      colors: [9, 8, 1],
      style: "pingpong",
      ms: 600
    }
  ],
  loops: [],
  titleAt: "top"
};

export const boxart = {
  shot: "the dwarf, moonlight palette, a tiny British spy facing a colossal silhouette of a Bavarian mastiff under a huge moonlit estate window, will he slip past the hounds with the naval blueprint?",
  titleAt: "top",
  draw: `rect sky_night 0,96,480,208 0
rect stone_wall 60,96,360,208 1
poly arch_window 140,260 140,140 180,102 240,96 300,102 340,140 340,260 mix:9,1@0.5
ellipse big_moon 240,165,48,48 15
rect win_sill 130,258,220,8 0
line win_mullion_v 240,96 240,258 c0
line win_transom_1 140,180 340,180 c0
line win_transom_2 148,140 332,140 c0
line win_mullion_l 190,120 190,258 c0
line win_mullion_r 290,120 290,258 c0
poly floor_band_3 0,264 480,264 480,278 0,278 1
poly floor_band_2 0,278 480,278 480,292 0,292 0
poly floor_band_1 0,292 480,292 480,304 0,304 1
line floor_joint_1 60,264 40,304 c0
line floor_joint_2 120,264 110,304 c0
line floor_joint_3 200,264 190,304 c0
line floor_joint_4 280,264 290,304 c0
line floor_joint_5 360,264 380,304 c0
line floor_joint_6 420,264 450,304 c0
rect kennel_bar_1 80,140,6,124 0
rect kennel_bar_2 105,140,6,124 0
rect kennel_bar_3 375,140,6,124 0
rect kennel_bar_4 400,140,6,124 0
line bar_rail_top 75,145 115,145 c0
line bar_rail_bot 75,255 115,255 c0
line bar_rail_top_r 370,145 410,145 c0
line bar_rail_bot_r 370,255 410,255 c0
ellipse dog_cast_shadow 295,296,70,8 0
ellipse dog_haunch 320,225,38,32 0
ellipse dog_chest 245,210,44,40 0
rect dog_body 245,188,75,56 0
poly dog_back 240,172 315,195 340,240 250,245 0
poly dog_neck 220,185 245,150 270,175 255,215 0
ellipse dog_head 210,155,26,22 0
rect dog_muzzle 182,152,26,20 0
poly dog_jaw 184,172 206,172 204,180 188,180 0
poly dog_ear_l 218,138 226,134 222,148 0
poly dog_ear_r 236,144 246,140 240,154 0
ellipse dog_nose 182,156,4,4 1
ellipse dog_eye 202,150,3,3 14
poly dog_front_leg_l 225,230 238,230 234,295 220,295 0
poly dog_front_paw_l 216,290 236,290 236,296 216,296 0
poly dog_front_leg_r 250,230 262,230 258,293 246,293 0
poly dog_front_paw_r 244,288 260,288 260,294 244,294 0
poly dog_back_leg 316,245 334,245 328,294 314,294 0
poly dog_back_paw 310,290 330,290 330,296 310,296 0
poly dog_back_leg_r 340,235 352,240 344,288 334,288 0
poly dog_tail 348,220 370,195 376,200 354,230 0
poly dog_collar 216,174 240,165 244,173 220,182 4
ellipse collar_tag 228,183,4,4 14
line dog_rim_light_1 245,148 270,174 c9
line dog_rim_light_2 270,174 340,196 c9
line dog_rim_light_3 340,196 358,225 c9
line dog_rim_head 200,136 218,136 c9
line dog_rim_nose 182,152 208,152 c9
ellipse spy_shadow 118,297,18,5 0
poly spy_legs 112,274 122,274 125,296 120,296 117,282 114,296 109,296 0
poly spy_coat 108,252 124,252 128,276 106,276 0
ellipse spy_head 116,242,5,6 0
poly spy_cap 108,241 124,239 126,242 108,243 0
line spy_cap_brim 122,242 128,243 c0
poly spy_arm_back 108,253 104,265 108,266 111,255 0
poly spy_arm_front 121,253 130,262 128,265 119,256 0
rect spy_rolled_blueprint 128,260,12,4 15
line blueprint_strap 134,260 134,264 c1
rect trophy_shelf_l 60,180,35,4 0
poly trophy_cup_1 68,168 82,168 80,180 70,180 14
rect ribbon_1 68,184,6,14 4
rect ribbon_2 78,184,6,10 9
rect trophy_shelf_r 385,180,35,4 0
poly trophy_cup_2 393,168 407,168 405,180 395,180 14
rect ribbon_3 394,184,6,12 14
rect ribbon_4 403,184,6,16 4`
};

// The colour the cover and the box art stand on, as the world states it (BRIEF.md §7); a world that states none has none: the game measures it from the rooms.
export const bg = 6;
