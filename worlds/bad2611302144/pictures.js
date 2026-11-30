// Pictures for "A Bad Hair Day in 1979" (shared by the world's languages): one per room (8) and one per ending (2), as the world's AI drew them in the short notation
// (BRIEF.md §7); the poster of its page (cover) and its box art. Written by tools/world.mjs add from the hand-in.

export default {
  hotel_room: {
    version: 1,
    shot: "lamplight: 1970s hotel room with mustard wallpaper and orange shag carpet; a crooked closet door and north {door}; moves: lamp flickers",
    draw: `rect wall_bg 0,0,320,80 fade:6,14/160,0/160,80
rect w_pattern1 0,10,320,4 mix:6,14@0.3
rect w_pattern2 0,25,320,4 mix:6,14@0.3
rect w_pattern3 0,40,320,4 mix:6,14@0.3
rect w_pattern4 0,55,320,4 mix:6,14@0.3
rect baseboard 0,76,320,4 6 e0
rect floor_shag 0,80,320,56 fade:6,4/160,80/160,135
dots shag_tufts 20,85 54,92 88,83 120,95 160,88 210,91 250,86 280,94 310,88 35,110 75,122 130,115 180,125 225,112 270,120 40,130 90,132 150,131 210,133 260,132 c14
rect door_frame 120,12,80,68 0
rect door_to_hallway 124,15,72,65 6 e0
rect door_to_hallway_p1 130,22,26,22 mix:6,0@0.4 e0
rect door_to_hallway_p2 164,22,26,22 mix:6,0@0.4 e0
rect door_to_hallway_p3 130,50,26,24 mix:6,0@0.4 e0
rect door_to_hallway_p4 164,50,26,24 mix:6,0@0.4 e0
ellipse door_to_hallway_knob 132,48,3,3 14 e0
rect door_to_hallway_open 124,15,72,65 0
poly door_to_hallway_open_leaf 124,15 140,20 140,78 124,80 6 e0
poly door_to_hallway_open_shadow 140,78 180,82 170,80 124,80 mix:,0@0.6
rect closet_recess 224,10,56,70 0
rect closet_inner 226,12,52,68 mix:6,0@0.7
poly closet_door_loose 220,12 268,16 262,80 214,75 6 e0
line closet_crack 222,14 266,18 c0
line closet_crack2 216,73 260,78 c0
ellipse closet_knob 224,46,2,2 14
poly closet_shadow 214,75 264,80 270,85 210,81 mix:,0@0.7
rect nightstand 40,62,44,32 6 e0
rect stand_shadow 38,92,48,8 mix:,0@0.6
rect stand_drawer 44,66,36,10 mix:6,0@0.3 e0
ellipse stand_pull 62,71,3,1 14
rect lamp_base 56,58,12,4 14 e0
line lamp_stem 62,58 62,44 c14
poly lamp_shade 50,44 74,44 78,28 46,28 14 e6
ellipse lamp_glow_outer 62,36,34,22 mix:,14@0.2
ellipse lamp_glow_inner 62,36,22,14 mix:,14@0.4
rect lamp_lit_top 54,28,16,3 15
rect bed_edge 0,84,36,52 4 e0
poly bed_spread 0,84 36,84 28,135 0,135 mix:4,12@0.4 e0
poly bed_pillow 4,78 24,78 22,84 2,84 15 e7
poly frame_shadow 120,80 200,80 204,83 116,83 mix:,0@0.5`,
    cycles: [
      {
        name: "lamp_flicker",
        areas: ["lamp_glow_inner", "lamp_lit_top"],
        colors: [14, 15],
        style: "flicker",
        ms: [600, 1800]
      }
    ],
    overlays: [{ object: "radio", at: [44, 52] }, { object: "coat_hanger", at: [240, 36] }]
  },
  hallway: {
    version: 1,
    shot: "pinklobby; long hallway with globe lights and gold-striped wallpaper, looking north toward the lobby; {towel cart} parked by the wall, hotel {doors}; moves: globe lights softly flicker",
    draw: `rect bg 0,0,320,136 0
rect ceiling 0,0,320,34 fade:8,0/160,0/160,34
poly ceil_persp 0,0 130,34 190,34 320,0 mix:8,0@0.6
rect north_wall 130,34,60,46 mix:6,0@0.5
rect north_door_arch 146,44,28,36 0
rect north_lobby_glow 148,46,24,34 fade:14,6/160,46/160,80
poly wall_left 0,0 130,34 130,80 0,118 mix:13,6@0.5
poly wall_right 320,0 190,34 190,80 320,118 mix:13,6@0.5
line str_l1 20,4 20,114 c14
line str_l2 44,12 44,107 c6
line str_l3 68,18 68,100 c14
line str_l4 90,24 90,93 c6
line str_l5 110,29 110,87 c14
line str_r1 300,4 300,114 c14
line str_r2 276,12 276,107 c6
line str_r3 252,18 252,100 c14
line str_r4 230,24 230,93 c6
line str_r5 210,29 210,87 c14
poly door_l1 10,24 34,30 34,104 10,110 6
rect door_l1_in 12,27,20,74 mix:6,0@0.6
line door_l1_trim 10,24 34,30 c8
line door_l1_post 34,30 34,104 c8
poly door_l2 82,38 98,42 98,87 82,90 6
rect door_l2_in 84,40,12,46 mix:6,0@0.6
poly door_r1 310,24 286,30 286,104 310,110 6
rect door_r1_in 288,27,20,74 mix:6,0@0.6
poly door_r2 238,38 222,42 222,87 238,90 6
rect door_r2_in 224,40,12,46 mix:6,0@0.6
poly floor 0,118 130,80 190,80 320,118 mix:6,0@0.7
poly carpet_runner 38,136 138,80 182,80 282,136 fade:6,4/160,80/160,136
line carpet_border_l 38,136 138,80 c14
line carpet_border_r 282,136 182,80 c14
line sk_l 0,118 130,80 c8
line sk_r 320,118 190,80 c8
line rod1 160,0 160,16 c8
ellipse glow1 160,20,18,10 mix:,14@0.3
ellipse globe1 160,20,6,6 15
line rod2 160,34 160,44 c8
ellipse glow2 160,46,10,6 mix:,14@0.3
ellipse globe2 160,46,3,3 15
rect towel_cart_shadow 184,86,44,8 mix:,0@0.7
rect towel_cart_base 186,72,40,18 7 e0
line towel_cart_rim 186,72 226,72 c15
rect towel_cart_shelf1 188,74,36,4 8
rect towel_cart_shelf2 188,80,36,8 8
rect towel_cart_stack1 189,64,10,8 15 e7
rect towel_cart_stack2 201,62,11,10 15 e7
rect towel_cart_stack3 214,66,9,6 15 e7
rect towel_cart_linen1 189,75,16,3 15
rect towel_cart_linen2 207,75,16,3 7
rect towel_cart_linen3 189,82,22,5 15
rect towel_cart_linen4 213,82,10,5 7
line towel_cart_handle 184,66 186,76 c8
line towel_cart_handle2 226,76 228,66 c8
ellipse towel_cart_wheel_l 192,90,3,3 0
ellipse towel_cart_wheel_r 220,90,3,3 0
dots towel_cart_wheel_hubs 192,90 220,90 c7`,
    cycles: [
      {
        name: "globe_flicker",
        areas: ["glow1", "glow2"],
        colors: [14, 6],
        style: "flicker",
        ms: [800, 2400]
      }
    ],
    overlays: [{ object: "quarter", at: [128, 114] }]
  },
  lobby: {
    version: 1,
    shot: "pinklobby: grand hotel lobby with {chandelier}, brass {stanchions} and red {carpet}; {clerk desk} with {ledger} to right, {bouncer} guarding west double doors to gala; moves: chandelier sparkles",
    draw: `rect bg 0,0,320,136 0
rect wall_upper 0,0,320,54 fade:13,6/160,0/160,54
rect wainscot 0,54,320,24 mix:6,0@0.5
line chair_rail 0,54 320,54 c6
line baseboard 0,78 320,78 c0
rect floor_base 0,78,320,58 mix:8,0@0.5
poly carpet_runner 110,78 210,78 260,136 60,136 4
poly carpet_shade_l 60,136 110,78 122,78 78,136 mix:4,0@0.4
poly carpet_shade_r 198,78 210,78 260,136 242,136 mix:4,0@0.4
line carpet_edge_l 110,78 60,136 c14
line carpet_edge_r 210,78 260,136 c14
rect east_doors_frame 272,24,48,68 0
rect east_doors_glass 276,28,44,64 8
line east_doors_mullion 298,28 298,92 c7
rect east_doors_glow 278,30,40,60 mix:7,15@0.3
rect west_doors_frame 0,22,46,72 0
rect west_doors_wood 0,24,44,70 6
line west_doors_trim 44,24 44,94 c14
rect west_panel_l 4,32,16,24 mix:6,0@0.4 e0
rect west_panel_r 24,32,16,24 mix:6,0@0.4 e0
rect west_panel_lb 4,62,16,26 mix:6,0@0.4 e0
rect west_panel_rb 24,62,16,26 mix:6,0@0.4 e0
dots west_door_handles 21,58 27,58 c14
rect arch_trim 106,12,108,66 mix:13,6@0.5 e0
poly arch_top 106,24 160,12 214,24 214,28 160,16 106,28 14
rect arch_opening 114,28,92,50 0
rect arch_depth 118,32,84,46 fade:8,0/160,32/160,78
poly arch_curtain_l 114,28 132,28 124,78 114,78 4
poly arch_curtain_r 188,28 206,28 206,78 196,78 4
line arch_gold_l 132,28 124,78 c14
line arch_gold_r 188,28 196,78 c14
ellipse chan_glow_outer 160,26,44,20 mix:,14@0.2
ellipse chan_glow_inner 160,24,28,12 mix:,15@0.3
line chan_chain 160,0 160,14 c14
poly chan_crown 154,14 166,14 164,18 156,18 14
poly chan_tier1 146,18 174,18 170,24 150,24 15
poly chan_tier2 140,24 180,24 176,30 144,30 7
poly chan_tier3 148,30 172,30 164,37 156,37 15
dots chan_drops 138,26 142,32 150,33 160,39 170,33 178,32 182,26 c14
dots chan_sparkles 148,22 156,20 164,21 172,23 154,28 166,27 c15
line stanchion_rope_l 52,86 78,89 104,86 c4
line stanchion_rope_r 216,86 242,89 268,86 c4
rect post_l1 50,74,4,20 14
ellipse post_ball_l1 52,73,3,3 14
rect post_base_l1 48,93,8,3 6
rect post_l2 102,74,4,20 14
ellipse post_ball_l2 104,73,3,3 14
rect post_base_l2 100,93,8,3 6
rect post_r1 214,74,4,20 14
ellipse post_ball_r1 216,73,3,3 14
rect post_base_r1 212,93,8,3 6
rect post_r2 266,74,4,20 14
ellipse post_ball_r2 268,73,3,3 14
rect post_base_r2 264,93,8,3 6
ellipse shadow_bouncer 72,104,14,4 mix:,0@0.7
poly bouncer_legs 64,88 69,103 74,103 72,88 77,103 82,103 78,88 0
rect bouncer_body 62,64,20,26 0
line bouncer_tux_lapel 70,64 71,76 c7
line bouncer_tux_lapel_r 74,64 73,76 c7
poly bouncer_chest 71,64 73,64 72,70 15
poly bouncer_arm_l 58,66 62,66 61,86 58,84 0
poly bouncer_arm_r 82,66 86,66 86,84 83,86 0
ellipse bouncer_fist_l 59,85,2,2 6
ellipse bouncer_fist_r 85,85,2,2 6
ellipse bouncer_neck 72,63,3,2 6
ellipse bouncer_head 72,57,5,6 6
rect bouncer_hair 67,52,10,4 0
ellipse shadow_desk 224,114,26,6 mix:,0@0.7
rect clerk_desk 196,86,56,26 6
rect clerk_desk_top 192,84,64,4 14
rect clerk_desk_panel 202,90,44,18 mix:6,0@0.5 e0
line clerk_desk_shadow 192,88 256,88 c0
rect clerk_bell 240,81,4,3 14
dots clerk_bell_top 241,80 242,80 c15
rect ledger 210,81,12,3 7
rect ledger_cover 209,82,14,2 0
line ledger_split 216,81 216,83 c0`,
    cycles: [
      {
        name: "sparkle",
        areas: ["chan_sparkles"],
        colors: [15, 14, 7],
        style: "pingpong",
        scatter: true,
        ms: 320
      }
    ],
    overlays: [{ object: "chocolate_bar", at: [224, 78] }]
  },
  front_street: {
    version: 1,
    shot: "goldenhour: street outside the hotel with glowing streetlamp, hotel lobby {entrance} west, {alley} north, barbershop east; moves: streetlamp glow flicker",
    draw: `rect sky 0,0,320,50 fade:5,12/160,0/160,50
rect clouds 0,20,320,15 mix:12,5@0.5
poly skyline_l 0,35 60,32 60,55 0,55 0
poly skyline_r 240,30 320,28 320,55 240,55 0
rect bldg_w 0,30,90,80 6
rect bldg_w_shade 0,30,90,80 mix:6,0@0.4
rect hotel_canopy 10,75,75,12 4
poly canopy_top 10,75 25,68 85,68 75,75 12
line canopy_edge 10,87 75,87 c14
line canopy_post1 20,87 20,110 c0
line canopy_post2 70,87 70,110 c0
rect hotel_door 30,82,30,28 0
rect hotel_glow 32,84,26,26 mix:14,6@0.3
rect bldg_e 230,25,90,85 6
rect bldg_e_shade 230,25,90,85 mix:6,0@0.2
rect barber_pole_mount 234,65,4,2 0
rect barber_pole 235,67,4,18 15
line pole_stripe1 235,69 238,72 c4
line pole_stripe2 235,75 238,78 c1
line pole_stripe3 235,81 238,84 c4
rect barber_door 250,75,26,35 0
rect barber_win 282,65,30,30 mix:14,6@0.4 e0
line barber_sill 280,95 314,95 c0
rect alley_gap 130,40,40,70 0
rect alley_deep 140,50,20,60 fade:8,0/150,50/150,110
rect alley_wall_l 90,35,40,75 fade:6,0/90,60/130,60
rect alley_wall_r 170,35,60,75 fade:6,0/230,60/170,60
rect road 0,105,320,31 fade:0,8/160,135/160,105
poly sidewalk 0,105 320,105 320,115 0,115 mix:8,7@0.5
line curb 0,115 320,115 c0
line curb_highlight 0,114 320,114 c7
rect drain 160,116,20,4 0
rect lamp_base 110,108,8,4 0
rect lamp_pole 113,52,2,56 0
poly lamp_arm 114,54 114,48 106,44 104,46 0
poly lamp_housing 100,44 110,44 108,40 102,40 0
rect lamp_glass 102,44,6,7 14
rect lamp_cap 103,38,4,2 0
ellipse glow_outer 105,47,28,24 mix:,14@0.2
ellipse glow_mid 105,47,18,15 mix:,14@0.4
ellipse glow_core 105,47,8,7 14
ellipse lamp_pool 105,112,36,8 mix:,14@0.4
ellipse lamp_pool_core 105,112,18,4 mix:,14@0.7
rect car_body 180,96,45,14 4
poly car_cabin 188,96 195,88 215,88 220,96 mix:4,0@0.3
rect car_win_f 196,89,9,6 mix:9,0@0.5
rect car_win_r 207,89,10,6 mix:9,0@0.5
ellipse car_wheel1 189,110,5,5 0
ellipse car_wheel2 216,110,5,5 0
dots wheel_caps 189,110 216,110 c7
rect car_bumper 178,105,3,4 7
rect car_taillight 179,99,2,3 12
rect trash_can 85,98,8,12 8 e0
line trash_rib1 85,102 92,102 c0
line trash_rib2 85,106 92,106 c0
line hotel_step 28,110 62,110 c7
line barber_step 248,110 278,110 c7`,
    cycles: [{ name: "lamp_flicker", areas: ["glow_core"], colors: [14, 6], style: "flicker", ms: [700, 2200] }],
    overlays: []
  },
  barbershop: {
    version: 1,
    shot: "lamplight; barber shop interior with large {mirror}, classic swivel chair, {barber} Gus holding shears, and wooden {wig stand}; moves: nothing",
    draw: `rect bg 0,0,320,136 0
rect wall_panel 0,0,320,88 fade:6,0/160,0/160,88
rect floor_base 0,88,320,48 4
rect floor_checker 0,88,320,48 mix:4,0@0.5
line skirting 0,88 320,88 c6
line skirting_hi 0,87 320,87 c14
rect door_frame 8,14,42,90 6
rect door_glass 12,18,34,82 1
rect door_light 14,20,30,78 mix:1,9@0.5
line door_mullion 29,18 29,100 c0
line door_rail 12,60 46,60 c0
rect mirror_frame 80,10,100,72 6
rect mirror_bevel 82,12,96,68 14
rect mirror_glass 84,14,92,64 7
rect mirror_refl_sky 84,14,92,30 mix:7,9@0.4
rect mirror_shelf 72,82,116,6 6
line mirror_shelf_top 72,82 188,82 c14
rect bottles_red 78,74,6,8 4
rect bottles_green 86,72,5,10 2
rect bottles_blue 93,75,5,7 1
rect bottles_tonic 100,73,7,9 mix:14,6@0.5
rect comb_tray 150,79,30,3 8
line combs_blue 152,80 178,80 c9
rect chair_shadow 110,124,50,10 mix:,0@0.7
rect chair_base 126,124,18,4 8
rect chair_post 133,108,4,16 7
rect chair_seat 120,100,30,8 4
line chair_seat_hi 120,100 150,100 c12
rect chair_back 124,78,22,22 4
rect chair_headrest 129,72,12,6 4
rect chair_arm_l 118,94,4,12 8
rect chair_arm_r 148,94,4,12 8
rect barber_shadow 180,126,36,8 mix:,0@0.7
rect barber_feet 192,124,8,4 0
rect barber_feet_r 204,124,8,4 0
poly barber_trousers 190,88 214,88 215,124 203,124 201,102 199,102 197,124 188,124 8
rect barber_smock 186,52,30,38 15
poly barber_smock_fold 186,52 201,88 216,52 7
line barber_collar 194,52 201,60 c0
line barber_collar_r 208,52 201,60 c0
poly barber_arm_l 186,54 176,68 174,76 180,78 184,70 190,60 15
poly barber_hand_l 172,74 178,74 177,80 171,80 14
line barber_shears1 166,74 176,78 c7
line barber_shears2 166,80 176,74 c7
poly barber_arm_r 216,54 224,68 222,76 216,74 218,66 212,60 15
rect barber_hand_r 220,74,5,5 14
ellipse barber_neck 201,50,4,4 14
ellipse barber_head 201,42,7,9 14
poly barber_hair 193,40 194,33 208,33 209,40 205,35 197,35 6
rect barber_mustache 199,44,5,2 6
rect wig_stand_shadow 240,122,32,8 mix:,0@0.7
ellipse wig_stand_base 256,122,14,4 6
rect wig_stand_pole 254,74,4,48 6
line wig_stand_pole_hi 254,74 254,122 c14
ellipse wig_stand_head 256,66,8,10 6
ellipse lamp_glow 200,8,30,8 mix:,14@0.3
rect lamp_fixture 195,0,10,8 8
ellipse lamp_shade 200,8,14,4 14`,
    cycles: [],
    overlays: [{ object: "powdered_wig", at: [248, 52] }]
  },
  side_alley: {
    version: 1,
    shot: "deepnight; narrow hotel service alley facing north; hotel back walls, metal fire escape overhead, glowing red candy {vending machine} on the right wall, steam wafting from street {grate}, basement stairs descending {west}; moves: steam",
    draw: `rect sky 0,0,320,50 0
rect wall_far 86,18,148,84 fade:1,0/160,18/160,102
line far_pipes 104,18 104,95 c8
line far_pipe_h 96,36 172,36 c8
line far_wire 86,40 234,48 c0
rect wall_l 0,0,86,118 fade:1,0/0,0/86,118
poly wall_l_face 0,0 86,18 86,118 0,136 mix:1,0@0.6
rect wall_r_bg 234,0,86,118 0
poly wall_r_face 234,18 320,0 320,136 234,118 mix:1,0@0.5
line wall_l_edge 86,18 86,118 c0
line wall_r_edge 234,18 234,118 c0
poly floor 0,136 86,118 234,118 320,136 fade:1,0/160,135/160,118
line floor_seam 86,118 0,136 c0
line floor_seam_r 234,118 320,136 c0
poly stairs_cut 24,112 70,106 70,123 18,133 0
poly stairs_drop 24,112 70,106 70,123 18,133 mix:0,1@0.2
line rail_post1 26,102 26,116 c8
line rail_post2 46,99 46,114 c8
line rail_post3 68,96 68,110 c8
line rail_top 22,102 70,95 c7
line rail_mid 23,108 70,102 c8
line fire_rail_1 90,44 140,44 c0
line fire_plat_1 90,52 140,52 c8
line fire_strut_1 90,52 140,44 c0
line fire_strut_2 102,52 102,44 c0
line fire_strut_3 118,52 118,44 c0
line fire_strut_4 134,52 134,44 c0
line fire_diag 140,52 165,72 c0
line fire_plat_2 140,72 195,72 c8
line fire_rail_2 140,64 195,64 c0
line fire_sup1 150,72 150,64 c0
line fire_sup2 170,72 170,64 c0
line fire_sup3 190,72 190,64 c0
rect grate_hole 136,119,46,11 0
poly grate_mesh 138,120 180,120 178,128 136,128 8
line grate_bar1 142,120 140,128 c0
line grate_bar2 150,120 148,128 c0
line grate_bar3 158,120 156,128 c0
line grate_bar4 166,120 164,128 c0
line grate_bar5 174,120 172,128 c0
rect steam_1 146,114,24,6 mix:7,0@0.5
rect steam_2 142,104,32,8 mix:7,0@0.7
rect steam_3 138,92,38,10 mix:7,0@0.8
rect steam_4 144,78,28,12 mix:7,0@0.85
rect puddle 106,124,22,6 mix:3,0@0.7
line puddle_glint 110,126 122,126 c3
rect puddler 192,123,26,7 mix:3,0@0.7
line puddler_glint 196,125 210,125 c3
rect vend_shadow 238,122,36,8 mix:,0@0.7
poly vending_machine 242,66 270,62 270,124 242,127 mix:4,0@0.3 e0
poly vending_machine_side 237,68 242,66 242,127 237,126 4 e0
poly vending_machine_top 237,68 265,64 270,62 242,66 mix:4,12@0.5
rect vending_machine_sign 244,70,23,8 14 e0
line vending_machine_sign_glow 245,71 265,71 c15
rect vending_machine_glass 244,82,23,26 0 e0
rect vending_machine_disp 245,83,21,24 mix:1,14@0.4
line vending_machine_shelf1 246,89 264,89 c8
line vending_machine_shelf2 246,96 264,96 c8
line vending_machine_shelf3 246,102 264,102 c8
dots vending_machine_items 248,88 252,88 258,88 262,88 248,95 254,95 260,95 250,101 256,101 262,101 c12
dots vending_machine_items2 250,88 256,88 260,88 251,95 257,95 248,101 253,101 259,101 c14
rect vending_machine_slot 246,112,18,7 0 e8
rect vending_machine_coin 266,109,2,5 7
ellipse vending_machine_glow 236,105,20,24 mix:,14@0.25
ellipse vending_machine_groundglow 244,126,18,6 mix:,14@0.3
rect bin 212,100,16,18 8 e0
poly bin_lid 210,98 230,97 228,100 210,101 7 e0
line brick_1 92,68 106,68 c0
line brick_2 114,80 126,80 c0
line brick_3 180,60 196,60 c0
line brick_4 200,90 216,90 c0
line brick_5 34,42 50,42 c0
line brick_6 12,74 28,74 c0`,
    cycles: [
      {
        name: "steam_rise",
        areas: ["steam_1", "steam_2", "steam_3", "steam_4"],
        style: "scroll",
        dir: "up",
        ms: 110
      }
    ],
    overlays: []
  },
  laundry_room: {
    version: 1,
    shot: "institution: basement laundry with rattling {pipes} overhead, doorway to the east, centred around a vibrating {washing machine}; moves: light flicker",
    draw: `rect bg 0,0,320,136 0
rect wall_back 0,0,320,88 fade:8,0/160,10/160,88
rect floor 0,88,320,48 mix:8,0@0.6
line floor_base 0,88 320,88 c0
rect door_recess 268,26,42,70 0
poly door_arch 268,26 310,26 304,32 274,32 mix:8,0@0.5
line door_frame_l 274,32 274,96 c7
line door_frame_r 304,32 304,96 c0
rect alley_glow 275,33,28,63 fade:1,0/289,33/289,96
line pipe_horiz_top 0,14 320,14 c8
line pipe_horiz_mid 0,15 320,15 c7
line pipe_horiz_bot 0,16 320,16 c0
rect pipe_bracket_1 50,12,6,6 mix:7,0@0.5
rect pipe_bracket_2 140,12,6,6 mix:7,0@0.5
rect pipe_bracket_3 230,12,6,6 mix:7,0@0.5
line pipe_vert_1 52,16 52,88 c8
line pipe_vert_1_hi 53,16 53,88 c7
line pipe_vert_1_sh 54,16 54,88 c0
line pipe_vert_2 232,16 232,88 c8
line pipe_vert_2_hi 233,16 233,88 c7
line pipe_vert_2_sh 234,16 234,88 c0
rect ceiling_fixture 148,0,24,6 8
rect ceiling_tube 150,6,20,2 15
ellipse glow_outer 160,10,65,30 mix:,15@0.15
ellipse glow_mid 160,8,35,14 mix:,15@0.3
rect detergent_box 80,74,12,14 2
rect detergent_box_top 80,72,12,2 10
rect machine_shadow 110,118,78,14 mix:,0@0.7
rect washing_machine 118,52,64,68 7
line washing_machine_top_edge 118,52 181,52 c15
line washing_machine_l_edge 118,52 118,120 c15
line washing_machine_r_edge 181,52 181,120 c0
line washing_machine_b_edge 118,120 181,120 c0
rect washing_machine_panel 121,55,58,15 8
line washing_machine_panel_hi 121,55 178,55 c7
rect washing_machine_slot 124,59,16,6 mix:7,0@0.4
ellipse washing_machine_dial 170,62,3,3 15
dots washing_machine_knob 170,62 c0
ellipse washing_machine_light 158,62,1,1 10
ellipse washing_machine_door_rim 150,92,21,21 8
ellipse washing_machine_door_outer 150,92,19,19 0
ellipse washing_machine_door_frame 150,92,17,17 7
ellipse washing_machine_glass 150,92,14,14 1
poly washing_machine_water 138,94 144,98 156,98 162,94 159,102 141,102 2
line washing_machine_glint 143,86 148,83 c15
dots washing_machine_suds 142,94 148,93 154,95 147,97 c15
rect washing_machine_kickplate 122,112,56,6 8
rect washing_machine_foot_l 122,120,6,2 0
rect washing_machine_foot_r 172,120,6,2 0
line lint_pipe 118,80 94,80 c8
line lint_pipe_down 94,80 94,92 c8`,
    cycles: [
      {
        name: "flourescent_buzz",
        areas: ["ceiling_tube"],
        colors: [15, 7],
        style: "flicker",
        ms: [600, 2400]
      }
    ],
    overlays: []
  },
  ballroom: {
    version: 1,
    shot: "lamplight; high-society ballroom glittering with chandeliers and tall mirrors; gilded double {doors} to the east, towering {floral} pedestals, and the {ball host} receiving guests; moves: nothing.",
    draw: `rect bg_wall 0,0,320,86 fade:6,0/160,0/160,86
rect parquet_floor 0,86,320,50 fade:6,0/160,86/160,136
line floor_base 0,86 320,86 c0
line diag_1 20,86 80,136 c0
line diag_2 100,86 160,136 c0
line diag_3 180,86 240,136 c0
line diag_4 260,86 320,136 c0
line diag_5 60,86 0,136 c0
line diag_6 140,86 80,136 c0
line diag_7 220,86 160,136 c0
line diag_8 300,86 240,136 c0
rect mirror_arch_l 24,14,44,66 mix:6,14@0.3 e14
rect mirror_glass_l 28,18,36,58 fade:9,1/46,18/46,76
line mirror_glint_l 32,22 56,70 c15
rect mirror_arch_r 120,14,44,66 mix:6,14@0.3 e14
rect mirror_glass_r 124,18,36,58 fade:9,1/142,18/142,76
line mirror_glint_r 128,22 152,70 c15
rect door_frame 250,22,62,64 mix:6,0@0.5 e14
rect doors 254,26,54,60 0
rect doors_l 256,28,24,56 6 e14
rect doors_r 282,28,24,56 6 e14
rect door_pan_l1 260,34,16,18 mix:6,0@0.6 e14
rect door_pan_l2 260,58,16,20 mix:6,0@0.6 e14
rect door_pan_r1 286,34,16,18 mix:6,0@0.6 e14
rect door_pan_r2 286,58,16,20 mix:6,0@0.6 e14
dots knobs 277,58 284,58 c14
rect ch_body 74,16,30,8 mix:14,6@0.4 e14
ellipse ch_glow 89,20,28,14 mix:,14@0.25
poly ch_candelabra 72,16 89,24 106,16 89,18 mix:14,15@0.5
dots ch_lights 76,14 82,13 89,12 96,13 102,14 c15
ellipse ch_drips 89,25,12,4 14
rect ch_body_r 186,16,30,8 mix:14,6@0.4 e14
ellipse ch_glow_r 201,20,28,14 mix:,14@0.25
poly ch_candelabra_r 184,16 201,24 218,16 201,18 mix:14,15@0.5
dots ch_lights_r 188,14 194,13 201,12 208,13 214,14 c15
ellipse ch_drips_r 201,25,12,4 14
rect ped_l_base 4,74,16,18 7 e8
rect ped_l_stem 7,54,10,20 15 e7
rect ped_l_top 3,50,18,4 7 e8
ellipse floral_urn_l 12,48,8,4 6
ellipse floral_l_foliage 12,36,14,12 2
ellipse floral_l_blooms 12,34,10,8 mix:4,12@0.5
dots floral_l_accents 8,32 14,30 16,35 10,38 c15
rect ped_r_base 226,74,16,18 7 e8
rect ped_r_stem 229,54,10,20 15 e7
rect ped_r_top 225,50,18,4 7 e8
ellipse floral_urn_r 234,48,8,4 6
ellipse floral_r_foliage 234,36,14,12 2
ellipse floral_r_blooms 234,34,10,8 mix:4,12@0.5
dots floral_r_accents 230,32 236,30 238,35 232,38 c15
ellipse shadow_host 180,118,14,5 mix:,0@0.7
poly ball_host_legs 176,100 184,100 186,118 182,118 180,107 178,118 174,118 0
poly ball_host_tails 173,88 187,88 188,104 172,104 0
rect ball_host_torso 174,74,12,16 0
rect ball_host_shirt 178,74,4,11 15
line ball_host_tie 179,76 181,76 c4
poly ball_host_arm_l 171,76 174,76 170,95 168,93 0
poly ball_host_arm_r 186,76 189,76 195,90 193,92 0
rect ball_host_glass 194,86,4,6 mix:11,15@0.5 e14
ellipse ball_host_head 180,67,5,6 12
poly ball_host_hair 175,64 185,63 185,67 175,67 6`,
    cycles: [],
    overlays: []
  }
};

export const endings = {
  enter_ball_proper: {
    version: 1,
    shot: "lamplight: ballroom host toasts the player under a grand chandelier, moves: chandelier glints",
    draw: `rect back 0,0,320,136 0
rect wall 0,0,320,80 fade:6,0/160,0/160,80
rect floor 0,80,320,56 fade:6,0/160,80/160,136
line baseboard 0,80 320,80 c6
line mould_top 0,16 320,16 c14
line mould_mid 0,22 320,22 c6
rect arch_l 20,20,40,60 mix:6,0@0.5
line arch_l_t 20,20 60,20 c14
line arch_l_l 20,20 20,80 c14
line arch_l_r 60,20 60,80 c14
rect arch_r 260,20,40,60 mix:6,0@0.5
line arch_r_t 260,20 300,20 c14
line arch_r_l 260,20 260,80 c14
line arch_r_r 300,20 300,80 c14
rect mirror 130,24,60,50 mix:1,0@0.6 e14
ellipse mirror_glow 160,49,24,18 mix:,14@0.2
line chair_rail 0,55 320,55 c6
ellipse floor_glow 160,105,70,22 mix:,14@0.3
ellipse floor_shadow_p 120,126,18,5 mix:,0@0.7
ellipse floor_shadow_h 188,126,16,5 mix:,0@0.7
rect urn_l 74,68,12,12 6 e14
poly bush_l 70,68 80,45 90,68 mix:6,0@0.5
rect urn_r 234,68,12,12 6 e14
poly bush_r 230,68 240,45 250,68 mix:6,0@0.5
line c_rod 160,0 160,12 c14
poly c_top 154,12 166,12 160,16 14
poly c_tier1 144,18 176,18 168,24 152,24 14
poly c_tier2 136,25 184,25 174,33 146,33 14
poly c_bot 150,34 170,34 160,40 14
ellipse p_glow 160,25,36,18 mix:,14@0.3
ellipse p_glow_wide 160,25,55,26 mix:,14@0.15
dots c_sparkles 140,26 148,22 156,29 164,28 172,21 180,27 160,37 152,32 168,32 c15
rect p_leg_l 113,104,5,22 0
rect p_leg_r 121,104,5,22 0
poly p_trousers 110,88 128,88 126,108 112,108 0
poly p_tux 109,72 130,72 127,95 111,95 0
poly p_lapel 116,72 120,86 123,72 15
poly p_bowtie 118,74 122,74 120,76 4
poly p_arm_l 109,74 103,88 107,90 112,77 0
poly p_arm_r 128,74 135,84 132,86 125,76 0
poly p_glass 134,81 138,81 136,87 14
ellipse p_head 119,65,5,6 6
poly p_pompadour 114,64 116,57 123,55 125,62 121,65 0
line p_edge 124,57 124,72 c14
rect h_leg_l 182,104,5,22 0
rect h_leg_r 190,104,5,22 0
poly h_trousers 180,88 198,88 195,107 182,107 4
poly h_coat 178,72 201,72 198,96 180,96 4
poly h_shirt 187,72 191,85 194,72 15
line h_sash 183,75 196,93 c14
poly h_arm_l 179,74 172,82 175,85 181,77 4
poly h_arm_r 199,74 207,60 211,62 202,78 4
poly h_flute 208,54 213,54 210,61 15
rect h_f_stem 210,61,1,5 15
dots h_champagne 209,56 211,56 210,57 c14
ellipse h_head 189,65,5,6 6
poly h_hair 185,63 188,59 194,59 194,64 6`,
    cycles: [
      {
        name: "glints",
        areas: ["c_sparkles"],
        colors: [15, 14],
        style: "pingpong",
        scatter: true,
        ms: 320
      }
    ]
  },
  crash_ball_wig: {
    version: 1,
    shot: "lamplight: a high-society ballroom where the host jovially claps the shoulder of the guest whose enormous 1979 powdered afro wig towers absurdly; moves: chandelier glints",
    draw: `rect back_wall 0,0,320,80 fade:6,0/160,0/160,80
rect ballroom_floor 0,80,320,56 fade:6,0/160,80/160,136
line floor_seam 0,80 320,80 c0
rect mirror_l_frame 20,12,34,60 14 e0
rect mirror_l_glass 24,16,26,52 mix:1,9@0.4
rect mirror_r_frame 266,12,34,60 14 e0
rect mirror_r_glass 270,16,26,52 mix:1,9@0.4
rect table_l 10,74,46,26 6 e0
poly urn_l 25,60 41,60 38,74 28,74 14 e0
ellipse bouquet_l 33,52,14,12 4
ellipse bouquet_l_hi 33,50,9,7 12
rect table_r 264,74,46,26 6 e0
poly urn_r 279,60 295,60 292,74 282,74 14 e0
ellipse bouquet_r 287,52,14,12 4
ellipse bouquet_r_hi 287,50,9,7 12
ellipse host_shadow 125,126,20,6 mix:,0@0.7
ellipse guest_shadow 185,128,24,7 mix:,0@0.7
rect pillar_l 64,0,12,80 mix:6,0@0.4 e0
rect pillar_r 244,0,12,80 mix:6,0@0.4 e0
line arch_c 64,10 256,10 c14
poly host_legs 118,104 134,104 136,126 131,126 128,112 125,126 119,126 0
poly host_tux 115,74 138,74 140,105 113,105 0
poly host_shirt 123,74 130,74 128,92 125,92 15
poly host_bowtie 124,76 129,76 128,79 125,79 4
ellipse host_head 126,62,6,8 6
poly host_arm_l 115,76 109,88 114,94 118,84 0
poly host_arm_r 137,76 148,74 163,73 162,77 145,82 136,83 0
poly host_hand_r 162,72 168,71 169,76 163,77 6
poly guest_legs 174,106 195,106 198,127 192,127 186,114 182,127 176,127 0
poly guest_tux 170,75 197,75 199,107 169,107 4 e0
poly guest_lapel_l 171,75 178,75 179,96 172,94 0
poly guest_lapel_r 196,75 189,75 188,96 195,94 0
poly guest_shirt 179,75 188,75 186,97 181,97 15
poly guest_tie 183,78 185,78 186,92 184,93 182,92 14
ellipse guest_head 183,61,7,8 6
poly guest_arm_l 171,78 165,92 168,98 174,86 4 e0
poly guest_arm_r 197,78 206,90 203,96 195,84 4 e0
ellipse hair_main 183,40,28,26 15 e0
ellipse hair_puff_l 160,42,15,16 mix:15,7@0.3
ellipse hair_puff_r 206,42,15,16 mix:15,7@0.3
ellipse hair_puff_top 183,23,20,13 15
ellipse hair_shade 183,48,24,14 mix:15,8@0.3
poly ch_chain 159,0 161,0 161,16 159,16 14
poly ch_body 144,16 176,16 170,24 150,24 14 e0
ellipse ch_glow 160,22,36,12 mix:,14@0.3
dots ch_glints 148,20 154,23 160,19 166,23 172,20 c15`,
    cycles: [{ name: "chandelier_twinkle", areas: ["ch_glints"], colors: [15, 14], style: "pingpong", ms: 400 }]
  }
};

export const cover = {
  shot: "the icon, lamplight, a monstrous 1979 disco afro silhouette framed in a vanity mirror facing a menacing comb and scissors, moves: barber sign bulb glow and snip glint",
  draw: `rect back_wall 0,120,480,348 6
rect wall_fade 0,120,480,180 fade:6,0/240,120/240,300
rect mirror_glow 130,128,220,230 mix:,14@0.25
rect mirror_glow_in 145,138,190,210 mix:,14@0.4
rect mirror_frame 150,140,180,200 0
rect mirror_inner 154,144,172,192 fade:14,6/240,144/240,336
rect mirror_rim 156,146,168,188 14
poly mirror_dither 156,146 324,146 324,240 156,280 mix:14,6@0.3
rect afro_base 176,170,128,110 0
ellipse afro_top 240,210,74,55 0
ellipse afro_bump_l 182,216,32,32 0
ellipse afro_bump_r 298,216,32,32 0
ellipse afro_bump_tl 200,175,36,34 0
ellipse afro_bump_tr 280,175,36,34 0
ellipse afro_bump_top 240,165,40,30 0
poly neck_head 224,250 256,250 262,298 218,298 0
poly collar_l 218,284 190,320 224,320 0
poly collar_r 262,284 290,320 256,320 0
rect body_block 180,314,120,36 0
rect shelf_base 110,344,260,18 0
rect shelf_top 112,346,256,8 6
rect shelf_rim 112,354,256,4 mix:6,0@0.5
line shelf_edge 110,344 370,344 c14
rect pole_backing 88,160,30,170 0
rect pole_inner 92,164,22,162 15
poly stripe_r1 92,170 114,190 114,204 92,184 4
poly stripe_b1 92,204 114,224 114,238 92,218 1
poly stripe_r2 92,238 114,258 114,272 92,252 4
poly stripe_b2 92,272 114,292 114,306 92,286 1
rect pole_cap_t 86,152,34,10 14
rect pole_cap_b 86,324,34,10 14
ellipse cap_glow 103,148,6,6 14
rect bottle_t 332,300,12,14 4
rect bottle_b 328,314,20,32 4
line bottle_neck 336,294 338,300 c14
rect jar_b 354,308,24,38 mix:9,0@0.5
rect jar_cap 352,304,28,6 14
poly shear_blade1 340,250 270,195 264,198 334,256 15
poly shear_blade2 340,256 266,230 262,224 336,248 15
ellipse shear_eye1 352,260,8,12 0
ellipse shear_eye1_in 352,260,5,8 14
ellipse shear_eye2 344,272,12,8 0
ellipse shear_eye2_in 344,272,8,5 14
line shear_rivet 336,252 338,252 c0
rect comb_spine 142,280,6,62 0
line comb_t1 148,284 168,284 c0
line comb_t2 148,290 168,290 c0
line comb_t3 148,296 168,296 c0
line comb_t4 148,302 168,302 c0
line comb_t5 148,308 168,308 c0
line comb_t6 148,314 168,314 c0
line comb_t7 148,320 168,320 c0
line comb_t8 148,326 168,326 c0
line comb_t9 148,332 168,332 c0
line comb_t10 148,338 168,338 c0
rect wall_shadow 0,362,480,106 fade:0,6/240,468/240,362
rect chair_post 232,350,16,60 0
rect chair_base 190,410,100,14 0
rect chair_foot 200,424,80,6 mix:0,6@0.5
rect frame_bottom 0,468,480,2 6`,
  cycles: [{ name: "bulb_glow", areas: ["cap_glow"], colors: [14, 15, 6], style: "pingpong", ms: 420 }],
  loops: [
    {
      name: "shear_glint",
      at: [262, 194],
      frames: [
        ["...f...", "..fff..", ".ffeff.", "...f...", "......."],
        [".......", "...f...", "..fef..", "...f...", "......."],
        [".......", ".......", "...e...", ".......", "......."]
      ],
      style: "pingpong",
      ms: 300
    }
  ],
  titleAt: "top"
};

export const boxart = {
  shot: "the icon, lamplight palette: a massive disco afro silhouette framed in an illuminated vanity mirror with looming barber scissors poised above it, asking if the disaster can be groomed in time.",
  titleAt: "top",
  draw: `rect bg_fill 0,0,480,400 6
rect wall_backdrop 0,96,480,304 fade:6,0/240,96/240,380
ellipse lamp_halo_3 240,210,160,110 mix:,14@0.15
ellipse lamp_halo_2 240,210,130,85 mix:,14@0.25
ellipse lamp_halo_1 240,210,100,65 mix:,14@0.4
rect mirror_frame 140,110,200,210 0
rect mirror_glow 146,116,188,198 14
rect mirror_glass 152,122,176,186 fade:14,6/240,122/240,308
rect mirror_inset 156,126,168,178 mix:14,9@0.25
ellipse bulb_top_1 160,113,4,4 15
ellipse bulb_top_2 192,113,4,4 15
ellipse bulb_top_3 224,113,4,4 15
ellipse bulb_top_4 256,113,4,4 15
ellipse bulb_top_5 288,113,4,4 15
ellipse bulb_top_6 320,113,4,4 15
ellipse bulb_l_1 143,145,4,4 15
ellipse bulb_l_2 143,180,4,4 15
ellipse bulb_l_3 143,215,4,4 15
ellipse bulb_l_4 143,250,4,4 15
ellipse bulb_l_5 143,285,4,4 15
ellipse bulb_r_1 337,145,4,4 15
ellipse bulb_r_2 337,180,4,4 15
ellipse bulb_r_3 337,215,4,4 15
ellipse bulb_r_4 337,250,4,4 15
ellipse bulb_r_5 337,285,4,4 15
rect dresser_shadow 100,320,280,20 mix:0,6@0.75
rect dresser_top 90,312,300,16 0
rect dresser_surface 92,314,296,12 6 e0
line dresser_highlight 94,314 386,314 c14
rect dresser_body 110,326,260,74 mix:6,0@0.5 e0
line dresser_drawer_split 110,360 370,360 c0
rect drawer_pull_l 170,342,20,4 14
rect drawer_pull_r 290,342,20,4 14
rect drawer_pull_bl 170,378,20,4 14
rect drawer_pull_br 290,378,20,4 14
rect radio_body 116,290,32,22 4 e0
rect radio_dial 134,293,10,8 14 e0
line radio_aerial 118,290 108,265 c7
ellipse radio_knob 124,304,3,3 0
line hanger_bar 328,308 364,308 c7
ellipse afro_shadow 240,240,68,60 mix:0,6@0.6
ellipse afro_main 240,224,64,56 0
ellipse afro_bump_1 188,206,24,24 0
ellipse afro_bump_2 216,178,26,26 0
ellipse afro_bump_3 252,174,25,25 0
ellipse afro_bump_4 286,196,26,26 0
ellipse afro_bump_5 296,230,22,22 0
ellipse afro_bump_6 182,234,22,22 0
ellipse afro_bump_7 240,168,28,24 0
ellipse afro_edge_glint_1 190,178,16,10 mix:14,0@0.6
ellipse afro_edge_glint_2 278,172,14,10 mix:14,0@0.6
poly torso_base 174,328 306,328 320,380 160,380 0
poly collar_l 210,312 240,326 218,338 0
poly collar_r 270,312 240,326 262,338 0
poly chest_v 230,314 250,314 240,332 6
ellipse head_neck 240,282,18,22 0
ellipse ear_l 182,260,6,10 0
ellipse ear_r 298,260,6,10 0
line rim_shoulder_l 170,336 160,380 c14
line rim_shoulder_r 310,336 320,380 c14
poly shears_pivot 295,142 301,138 305,144 299,148 0
poly blade_upper 300,140 240,154 246,151 7
line blade_edge_u 240,154 300,140 c15
poly blade_lower 298,146 248,168 252,163 8
line blade_edge_l 248,168 298,146 c7
poly handle_top 300,139 316,128 326,134 318,144 0
ellipse handle_hole_u 318,134,4,4 14
poly handle_bot 298,147 312,162 324,158 316,146 0
ellipse handle_hole_d 316,158,4,4 14
poly comb_spine 164,158 194,142 198,148 168,164 4
line comb_t1 168,162 174,174 c4
line comb_t2 172,160 178,172 c4
line comb_t3 176,158 182,170 c4
line comb_t4 180,156 186,168 c4
line comb_t5 184,154 190,166 c4
line comb_t6 188,152 194,164 c4
line comb_t7 192,150 198,162 c4
rect floor_stripe 0,380,480,20 mix:6,0@0.85
line mirror_specular 162,132 172,132 c15
line mirror_specular_2 162,134 168,134 c15
dots stray_hairs 174,195 170,215 168,238 308,198 312,220 310,242 c0`
};

// The colour the cover and the box art stand on, as the world states it (BRIEF.md §7); a world that states none has none: the game measures it from the rooms.
export const bg = 6;
