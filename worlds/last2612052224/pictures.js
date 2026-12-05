// Pictures for "The Last Waltz of 1946" (shared by the world's languages): one per room (11) and one per ending (2), as the world's AI drew them in the short notation
// (BRIEF.md §7); the poster of its page (cover) and its box art. Written by tools/world.mjs add from the hand-in.

export default {
  linen_closet: {
    version: 1,
    shot: "lamplight; a cedar linen closet with neat stacks of folded sheets under a warm bare bulb; {closet door}; moves: bulb flicker",
    draw: `rect back_wall 0,0,320,136 fade:6,0/160,20/160,136
rect floor 0,110,320,26 mix:6,0@0.75 e0
ellipse floor_glow 160,118,70,16 mix:,14@0.25
ellipse floor_glow_inner 160,118,36,8 mix:,14@0.4
rect baseboard 0,107,320,3 0
rect shelf_unit_l 10,8,100,102 mix:6,0@0.4 e0
rect shelf_unit_r 210,8,100,102 mix:6,0@0.4 e0
line shelf_div_l 108,8 108,110 c0
line shelf_div_r 212,8 212,110 c0
rect shelf_l1 10,28,98,4 6 e0
rect shelf_l2 10,54,98,4 6 e0
rect shelf_l3 10,80,98,4 6 e0
rect shelf_r1 212,28,98,4 6 e0
rect shelf_r2 212,54,98,4 6 e0
rect shelf_r3 212,80,98,4 6 e0
line edge_l1 10,28 108,28 c14
line edge_l2 10,54 108,54 c14
line edge_l3 10,80 108,80 c14
line edge_r1 212,28 310,28 c14
line edge_r2 212,54 310,54 c14
line edge_r3 212,80 310,80 c14
rect stack_l1a 24,14,40,14 7 e0
rect stack_l1a_t 25,15,38,3 15
line stack_l1a_f1 24,18 64,18 c0
line stack_l1a_f2 24,22 64,22 c0
rect stack_l1b 68,10,32,18 7 e0
rect stack_l1b_t 69,11,30,3 15
line stack_l1b_f1 68,15 100,15 c0
line stack_l1b_f2 68,20 100,20 c0
line stack_l1b_f3 68,24 100,24 c0
rect stack_l2a 18,36,46,18 7 e0
rect stack_l2a_t 19,37,44,3 15
line stack_l2a_f1 18,42 64,42 c0
line stack_l2a_f2 18,47 64,47 c0
line stack_l2a_f3 18,51 64,51 c0
rect stack_l2b 68,40,34,14 mix:7,6@0.3 e0
rect stack_l2b_t 69,41,32,2 7
line stack_l2b_f1 68,46 102,46 c0
line stack_l2b_f2 68,50 102,50 c0
rect stack_l3a 16,62,38,18 7 e0
rect stack_l3a_t 17,63,36,3 15
line stack_l3a_f1 16,68 54,68 c0
line stack_l3a_f2 16,73 54,73 c0
rect stack_l3b 58,66,44,14 7 e0
rect stack_l3b_t 59,67,42,3 15
line stack_l3b_f1 58,72 102,72 c0
line stack_l3b_f2 58,76 102,76 c0
rect stack_r1a 220,12,36,16 7 e0
rect stack_r1a_t 221,13,34,3 15
line stack_r1a_f1 220,17 256,17 c0
line stack_r1a_f2 220,22 256,22 c0
rect stack_r1b 262,16,42,12 mix:7,6@0.4 e0
rect stack_r1b_t 263,17,40,2 7
line stack_r1b_f1 262,21 304,21 c0
rect stack_r2a 222,38,48,16 7 e0
rect stack_r2a_t 223,39,46,3 15
line stack_r2a_f1 222,44 270,44 c0
line stack_r2a_f2 222,49 270,49 c0
rect stack_r2b 274,34,30,20 7 e0
rect stack_r2b_t 275,35,28,3 15
line stack_r2b_f1 274,40 304,40 c0
line stack_r2b_f2 274,46 304,46 c0
rect stack_r3a 218,60,52,20 7 e0
rect stack_r3a_t 219,61,50,4 15
line stack_r3a_f1 218,67 270,67 c0
line stack_r3a_f2 218,73 270,73 c0
rect stack_r3b 274,64,32,16 7 e0
rect stack_r3b_t 275,65,30,3 15
line stack_r3b_f1 274,70 306,70 c0
rect cedar_chest_l 16,88,86,20 mix:6,0@0.4 e0
rect cedar_chest_l_lid 14,86,90,4 6 e0
line cedar_chest_l_hi 15,86 103,86 c14
rect cedar_chest_r 218,88,86,20 mix:6,0@0.4 e0
rect cedar_chest_r_lid 216,86,90,4 6 e0
line cedar_chest_r_hi 217,86 305,86 c14
line cord 160,0 160,22 c0
rect socket 158,22,4,4 8 e0
ellipse halo_3 160,28,32,32 mix:,14@0.15
ellipse halo_2 160,28,20,20 mix:,14@0.3
ellipse halo_1 160,28,10,10 mix:,14@0.6
ellipse bulb 160,28,4,5 14
dots bulb_core 160,28 160,27 159,28 161,28 c15
rect clos_door_frame_l 124,40,6,96 6 e0
rect clos_door_frame_r 190,40,6,96 6 e0
rect clos_door_frame_t 124,35,72,6 6 e0
rect closet_door 130,41,60,94 6 e0
rect closet_door_p1 135,46,22,38 mix:6,0@0.5 e0
rect closet_door_p2 163,46,22,38 mix:6,0@0.5 e0
rect closet_door_p3 135,90,22,40 mix:6,0@0.5 e0
rect closet_door_p4 163,90,22,40 mix:6,0@0.5 e0
line closet_door_hi 130,41 130,135 c14
ellipse closet_door_knob 184,88,2,3 14 e0
rect closet_door_open_dark 130,41,60,94 0
poly closet_door_open 130,41 144,38 144,132 130,135 mix:6,0@0.3 e0
line closet_door_open_edge 144,38 144,132 c14
ellipse closet_door_open_knob 142,86,1,2 14`,
    cycles: [
      {
        name: "bulb_glow",
        areas: ["bulb", "bulb_core"],
        colors: [14, 15],
        style: "flicker",
        ms: [800, 2400]
      }
    ],
    overlays: [{ object: "radio", at: [72, 64] }, { object: "butter_knife", at: [232, 70] }]
  },
  service_hall: {
    version: 1,
    shot: "lamplight; long service corridor with bare floorboards and ceiling pipes; {doors}, {pipes}, {floorboards}; moves: lamp glow flicker",
    draw: `rect bg 0,0,320,136 0
rect back_wall 124,38,72,50 fade:6,0/160,38/160,88
poly ceiling 0,0 320,0 196,38 124,38 fade:8,0/160,38/160,0
poly floor 0,136 320,136 196,88 124,88 fade:6,0/160,88/160,136
poly wall_left 0,0 124,38 124,88 0,136 fade:6,0/124,60/0,60
poly wall_right 320,0 196,38 196,88 320,136 fade:6,0/196,60/320,60
line plank_1 138,88 40,136 c0
line plank_2 152,88 100,136 c0
line plank_3 168,88 220,136 c0
line plank_4 182,88 280,136 c0
line plank_h1 120,94 200,94 c0
line plank_h2 100,104 220,104 c0
line plank_h3 60,118 260,118 c0
rect door_n 148,46,24,42 0 e6
rect door_n_inner 151,49,18,39 mix:1,0@0.8
poly door_w 18,48 58,40 58,110 18,126 0 e6
poly door_w_panel 24,54 52,47 52,103 24,118 mix:6,0@0.6
line pipe_1 0,14 128,34 c8
line pipe_1b 0,15 128,35 c7
line pipe_1c 0,16 128,36 c0
line pipe_2 320,12 192,34 c8
line pipe_2b 320,13 192,35 c7
line pipe_2c 320,14 192,36 c0
line pipe_back 128,35 192,35 c7
line pipe_back_sh 128,36 192,36 c0
line pipe_joint1 40,19 40,24 c8
line pipe_joint2 280,17 280,22 c8
rect lamp_bracket 158,26,4,6 8
rect lamp_hood 154,32,12,3 6 e0
rect lamp_bulb 157,35,6,5 14
ellipse glow_outer 160,42,46,24 mix:,14@0.2
ellipse glow_mid 160,40,28,15 mix:,14@0.35
ellipse glow_core 160,38,14,8 14
poly wall_lamp_patch 140,38 180,38 186,64 134,64 mix:14,6@0.5
poly floor_light 144,88 176,88 190,112 130,112 mix:14,6@0.6
ellipse floor_pool 160,100,24,10 mix:,14@0.4
rect baseboard_l 0,133,124,3 0
rect baseboard_r 196,88,124,3 0
poly skirting_l 0,132 124,88 124,90 0,135 6
poly skirting_r 320,132 196,88 196,90 320,135 6
dots dither_f1 150,96 170,96 155,102 165,102 c14
dots dither_f2 142,91 178,91 148,107 172,107 c6
dots dither_w1 146,52 174,52 150,60 170,60 c14
dots dust 156,44 164,46 158,50 162,42 c15`,
    cycles: [{ name: "lamp_glow", areas: ["glow_core"], colors: [14, 6], style: "flicker", ms: [600, 1800] }],
    overlays: []
  },
  kitchen: {
    version: 1,
    shot: "lamplight; quiet hotel kitchen with cold cast-iron {stove} and zinc counters; {stove}, {pots}, {door}; moves: nothing",
    draw: `rect bg 0,0,320,136 0
rect wall 0,0,320,82 fade:6,0/160,0/160,82
line tile_grid_h0 0,16 320,16 c8
line tile_grid_h1 0,32 320,32 c8
line tile_grid_h2 0,48 320,48 c8
line tile_grid_h3 0,64 320,64 c8
rect floor 0,80,320,56 fade:0,6/160,80/160,136
line floor_t1 0,94 320,94 c8
line floor_t2 0,112 320,112 c8
line floor_t3 0,130 320,130 c8
rect door_frame 274,20,38,76 8 e0
rect door 278,24,30,72 6 e0
line door_seam 292,24 292,96 c0
ellipse door_window 285,42,4,6 1
ellipse door_window_glint 284,40,2,2 9
rect door_kickplate 278,82,30,12 8 e0
poly stove_hood 50,12 180,12 195,38 35,38 8 e0
line stove_hood_lip 35,38 195,38 c7
rect stove_pipe 105,0,20,12 8 e0
rect stove_body 40,38,150,48 8 e0
rect stove_top 38,38,154,6 7 e0
rect stove_grate_1 48,46,24,18 0 e8
rect stove_grate_2 78,46,24,18 0 e8
rect stove_grate_3 128,46,24,18 0 e8
rect stove_grate_4 158,46,24,18 0 e8
rect stove_door_1 48,68,40,16 0 e8
rect stove_door_2 94,68,40,16 0 e8
rect stove_door_3 140,68,40,16 0 e8
line stove_bar 42,42 188,42 c15
rect stove_base 42,84,146,4 0
rect rack_bar 80,18,160,3 8 e0
line rack_chain_l 100,0 100,18 c8
line rack_chain_r 220,0 220,18 c8
poly pot1 92,21 106,21 104,33 94,33 4 e6
line pot1_handle 99,18 99,21 c8
ellipse pot2 125,27,6,6 4 e6
line pot2_handle 125,18 125,21 c8
poly pot3 148,21 166,21 163,35 151,35 4 e6
line pot3_handle 157,18 157,21 c8
ellipse pot4 186,28,7,7 4 e6
line pot4_handle 186,18 186,21 c8
poly pot5 210,21 228,21 225,32 213,32 4 e6
line pot5_handle 219,18 219,21 c8
rect shadow_counter 30,122,230,12 mix:,0@0.7
poly counter_top 24,84 226,84 240,94 10,94 7 e15
line counter_edge 10,94 240,94 c15
rect counter_front 10,94,230,28 8 e0
rect counter_leg_l 14,122,8,8 0
rect counter_leg_m 120,122,8,8 0
rect counter_leg_r 226,122,8,8 0
rect shelf_board 20,112,210,3 7 e8
poly bowl1 40,80 54,80 50,86 44,86 7 e8
ellipse plate1 80,82,12,2 15
ellipse plate2 80,80,12,2 15
poly kettle 145,74 161,74 163,84 143,84 4 e6
line kettle_spout 143,78 138,72 c4
line kettle_handle 148,74 153,68 158,74 c8
ellipse cutting_board 185,82,14,4 6 e0
rect lamp_bracket 156,0,8,8 8
poly lamp_shade 150,8 170,8 176,14 144,14 6 e0
ellipse lamp_glow_outer 160,24,40,18 mix:,14@0.2
ellipse lamp_glow_inner 160,20,20,10 mix:,14@0.4
dots lamp_glints 158,15 162,15 160,16 c14
dots pot_glints 95,25 123,26 153,26 184,27 215,25 c14
dots zinc_glints 60,88 110,87 170,89 205,88 c15`,
    cycles: [],
    overlays: []
  },
  pantry: {
    version: 1,
    shot: "lamplight; quiet hotel pantry lined with {shelves} of tea {canisters} and glass {jars}, a doorway leading north to the {kitchen}; moves: lamp_flicker",
    draw: `rect back_wall 0,0,320,136 fade:6,0/160,20/160,136
rect door_frame 126,24,68,82 0
poly door_arch 126,24 160,14 194,24 0
rect door_light 130,28,60,78 fade:14,6/160,30/160,106
rect kitchen_floor 130,90,60,16 mix:14,6@0.4
rect kitchen_bench 142,66,36,12 mix:6,0@0.5 e0
rect kitchen_pot 152,58,12,8 mix:7,0@0.5 e0
line kitchen_pot_handle 149,61 152,61 c0
line kitchen_pot_handle2 164,61 167,61 c0
poly door_jamb_l 126,24 130,28 130,106 126,106 mix:6,0@0.7 e0
poly door_jamb_r 190,28 194,24 194,106 190,106 mix:6,0@0.3 e0
poly floor 0,104 320,104 320,136 0,136 fade:6,0/160,104/160,136
line plank_1 40,104 10,136 c0
line plank_2 90,104 70,136 c0
line plank_3 130,104 125,136 c0
line plank_4 190,104 195,136 c0
line plank_5 230,104 250,136 c0
line plank_6 280,104 310,136 c0
poly wall_l 0,0 110,0 110,104 0,104 fade:6,0/55,0/55,104
poly wall_r 210,0 320,0 320,104 210,104 fade:6,0/265,0/265,104
poly shelf_l1 0,34 110,40 110,44 0,38 6 e0
poly shelf_l1_top 0,34 110,40 110,42 0,36 mix:14,6@0.5
poly shelf_l2 0,58 110,62 110,66 0,62 6 e0
poly shelf_l2_top 0,58 110,62 110,64 0,60 mix:14,6@0.5
poly shelf_l3 0,82 110,84 110,88 0,86 6 e0
poly shelf_l3_top 0,82 110,84 110,86 0,84 mix:14,6@0.4
poly shelf_r1 210,40 320,34 320,38 210,44 6 e0
poly shelf_r1_top 210,40 320,34 320,36 210,42 mix:14,6@0.5
poly shelf_r2 210,62 320,58 320,62 210,66 6 e0
poly shelf_r2_top 210,62 320,58 320,60 210,64 mix:14,6@0.5
poly shelf_r3 210,84 320,82 320,86 210,88 6 e0
poly shelf_r3_top 210,84 320,82 320,84 210,86 mix:14,6@0.4
rect jar_l1_1 22,23,9,12 mix:9,0@0.4 e0
line jar_l1_1_glint 24,24 24,32 c15
rect jar_l1_2 38,24,10,12 1 e0
line jar_l1_2_glint 40,25 40,33 c9
rect can_l1_1 58,22,12,16 mix:4,0@0.4 e0
rect can_l1_1_lid 59,20,10,3 14 e0
rect can_l1_2 76,25,11,14 mix:6,0@0.3 e0
rect can_l1_2_lid 77,23,9,3 6 e0
rect jar_l1_3 94,28,10,11 mix:9,0@0.6 e0
line jar_l1_3_glint 96,29 96,36 c15
rect can_l2_1 14,46,14,14 4 e0
rect can_l2_1_lid 15,44,12,3 14 e0
rect jar_l2_1 35,47,11,13 mix:9,0@0.5 e0
line jar_l2_1_glint 37,48 37,57 c15
rect jar_l2_2 52,48,10,12 1 e0
line jar_l2_2_glint 54,49 54,57 c9
rect can_l2_2 70,49,13,13 mix:6,0@0.5 e0
rect can_l2_2_lid 71,47,11,3 mix:14,6@0.5 e0
rect jar_l2_3 90,51,10,12 mix:9,0@0.4 e0
line jar_l2_3_glint 92,52 92,60 c15
rect box_l3_1 10,68,20,15 mix:6,0@0.6 e0
rect box_l3_2 34,70,16,13 mix:6,0@0.5 e0
rect jar_l3_1 56,72,10,11 mix:9,0@0.6 e0
line jar_l3_1_glint 58,73 58,81 c15
rect can_l3_1 72,71,14,14 4 e0
rect can_l3_1_lid 73,69,12,3 14 e0
rect can_r1_1 220,28,12,14 4 e0
rect can_r1_1_lid 221,26,10,3 14 e0
rect jar_r1_1 240,25,10,12 mix:9,0@0.5 e0
line jar_r1_1_glint 242,26 242,34 c15
rect jar_r1_2 258,23,11,13 1 e0
line jar_r1_2_glint 260,24 260,33 c9
rect can_r1_2 278,21,14,16 mix:6,0@0.4 e0
rect can_r1_2_lid 279,19,12,3 14 e0
rect jar_r2_1 222,50,11,13 mix:9,0@0.5 e0
line jar_r2_1_glint 224,51 224,60 c15
rect can_r2_1 240,48,13,15 mix:4,0@0.5 e0
rect can_r2_1_lid 241,46,11,3 14 e0
rect jar_r2_2 260,46,10,13 1 e0
line jar_r2_2_glint 262,47 262,56 c9
rect can_r2_2 278,44,14,16 mix:6,0@0.6 e0
rect can_r2_2_lid 279,42,12,3 mix:14,6@0.5 e0
rect box_r3_1 224,70,18,15 mix:6,0@0.6 e0
rect can_r3_1 248,69,14,16 4 e0
rect can_r3_1_lid 249,67,12,3 14 e0
rect jar_r3_1 270,68,11,14 mix:9,0@0.5 e0
line jar_r3_1_glint 272,69 272,79 c15
line cord 160,0 160,18 c0
poly lamp_shade 152,18 168,18 164,15 156,15 0
ellipse lamp_glow_outer 160,24,40,24 mix:,14@0.1
ellipse lamp_glow_mid 160,23,24,15 mix:,14@0.25
ellipse lamp_bulb 160,20,4,4 14
dots lamp_bright 160,20 161,20 c15
ellipse floor_pool 160,108,50,14 mix:,14@0.25
poly floor_cast_l 0,104 110,104 80,136 0,136 mix:,0@0.6
poly floor_cast_r 210,104 320,104 320,136 240,136 mix:,0@0.6`,
    cycles: [
      {
        name: "lamp_flicker",
        areas: ["lamp_bulb", "door_light"],
        colors: [14, 6],
        style: "flicker",
        ms: [800, 2400]
      }
    ],
    overlays: [{ object: "gramophone_spring", at: [88, 72] }]
  },
  ballroom: {
    version: 1,
    shot: "pinklobby; grand dim ballroom with a crystal chandelier and polished parquet; {chandelier}, {dancer}, {door service}, {arch bandstand}; moves: chandelier glints",
    draw: `rect back_wall 0,0,320,80 fade:13,6/160,0/160,80
rect wainscot 0,60,320,20 mix:6,0@0.4 e0
line wainscot_trim 0,60 320,60 c14
poly floor 0,78 320,78 320,136 0,136 fade:6,0/160,78/160,136
line floor_p1 30,78 0,136 c8
line floor_p2 80,78 30,136 c8
line floor_p3 130,78 100,136 c8
line floor_p4 180,78 200,136 c8
line floor_p5 230,78 280,136 c8
line floor_p6 280,78 320,110 c8
poly arch_bandstand 270,30 320,30 320,78 270,78 0
poly arch_bandstand_top 270,30 295,15 320,30 0
rect arch_bandstand_trim 268,28,4,50 14
poly door_service 142,42 178,42 178,78 142,78 0
poly door_service_arch 142,42 160,30 178,42 0
line door_frame_l 140,40 140,78 c8
line door_frame_r 180,40 180,78 c8
line door_frame_t 140,40 160,28 c8
line door_frame_tr 160,28 180,40 c8
ellipse ch_glow_3 160,24,64,24 mix:,14@0.15
ellipse ch_glow_2 160,24,40,16 mix:,14@0.25
ellipse ch_glow_1 160,24,20,10 mix:,14@0.4
line ch_chain 160,0 160,10 c8
poly ch_base 148,12 172,12 166,16 154,16 14
poly ch_body 144,16 176,16 168,26 152,26 7
line ch_arm1 144,16 136,22 c14
line ch_arm2 176,16 184,22 c14
poly ch_pendant 156,26 164,26 160,34 15
dots ch_lights 136,20 184,20 148,15 172,15 160,14 c14
dots ch_crystals 146,20 154,22 166,22 174,20 150,25 170,25 160,28 c15
ellipse floor_glow 160,106,60,16 mix:,14@0.2
ellipse floor_glow_core 160,106,28,7 mix:,14@0.3
poly pilaster_l 40,10 52,10 52,78 40,78 mix:13,8@0.3
line pilaster_l_e 40,10 40,78 c14
line pilaster_l_r 52,10 52,78 c0
poly pilaster_r 220,10 232,10 232,78 220,78 mix:13,8@0.3
line pilaster_r_e 220,10 220,78 c14
line pilaster_r_r 232,10 232,78 c0
ellipse dancer_shadow 88,114,14,4 mix:,0@0.7
poly dancer_skirt 82,90 94,90 98,112 78,112 5
poly dancer_bodice 85,78 91,78 93,90 83,90 5
ellipse dancer_head 88,72,3,4 0
line dancer_arm_l 85,80 79,88 c0
line dancer_arm_r 91,80 97,85 92,90 c0
line dancer_trim 82,90 94,90 c13
line dancer_hem 78,112 98,112 c13
line dancer_edge 78,112 82,90 c14
poly dancer_veil 87,70 89,70 92,76 88,75 7
rect window_frame 2,16,24,54 0
rect window_glass 4,18,20,50 1
line window_bar_v 14,18 14,68 c0
line window_bar_h1 4,34 24,34 c0
line window_bar_h2 4,50 24,50 c0`,
    cycles: [
      {
        name: "crystals",
        areas: ["ch_crystals"],
        colors: [15, 14, 7],
        style: "pingpong",
        scatter: true,
        ms: 400
      }
    ],
    overlays: [{ object: "silk_dress", at: [188, 98] }]
  },
  bandstand: {
    version: 1,
    shot: "pinklobby; raised wooden bandstand overlooking ballroom with sheet music stands, {gramophone}, and sleeping {bandleader}; {steps}; moves: nothing",
    draw: `rect bg 0,0,320,136 0
rect wall_back 0,0,320,70 fade:13,6/160,0/160,70
rect ballroom_floor 0,70,110,66 mix:8,0@0.5
poly bandstand_side 110,70 110,136 122,136 122,70 6 e0
poly bandstand_top 110,70 320,70 320,136 122,136 mix:6,14@0.25
line bandstand_edge 110,70 122,136 c14
line bandstand_topedge 110,70 320,70 c14
line planks_1 122,86 320,86 c6
line planks_2 122,102 320,102 c6
line planks_3 122,118 320,118 c6
poly curtain_l 0,0 45,0 30,70 0,70 5
poly curtain_r 275,0 320,0 320,70 290,70 5
line curtain_fold_l 20,0 12,70 c0
line curtain_fold_r 300,0 308,70 c0
poly steps 75,90 110,70 122,136 85,136 6 e0
line steps_rungs_1 82,98 113,80 c14
line steps_rungs_2 85,110 116,92 c14
line steps_rungs_3 88,122 119,104 c14
rect palm_pot_l 280,60,25,30 8 e0
line stand_pole1 145,55 145,95 c8
poly stand_desk1 135,50 155,50 152,60 138,60 8
poly sheet_music1 137,51 153,51 151,58 139,58 15
line stand_pole2 185,55 185,95 c8
poly stand_desk2 175,50 195,50 192,60 178,60 8
poly sheet_music2 177,51 193,51 191,58 13
rect table_gramophone 230,80,32,24 6 e0
line table_leg_l 232,104 232,120 c0
line table_leg_r 260,104 260,120 c0
rect gramophone_box 234,70,24,12 8 e0
poly gramophone_horn 244,68 220,40 210,52 240,70 14 e0
ellipse gramophone_mouth 215,46,6,9 14 e6
ellipse gramophone_hole 215,46,3,5 6
rect bandleader_chair 155,68,18,36 8 e0
line chair_leg_1 156,104 156,118 c0
line chair_leg_2 171,104 171,118 c0
ellipse bandleader_head 164,62,5,6 14
poly bandleader_tux 158,68 170,68 172,92 156,92 0
poly bandleader_shirt 162,68 166,68 165,78 163,78 15
poly bandleader_arm 156,72 150,82 154,84 160,76 0
poly bandleader_legs 158,92 170,92 168,110 158,110 0
poly sheet_scatter_1 190,100 198,98 200,104 192,106 15
poly sheet_scatter_2 170,112 178,114 176,120 168,118 15
poly sheet_scatter_3 210,110 217,108 219,115 212,117 15`,
    cycles: [],
    overlays: []
  },
  lobby: {
    version: 1,
    shot: "pinklobby; grand marble lobby with tall fluted pillars leading north to the ballroom; {pillar}; moves: chandelier glint",
    draw: `rect bg 0,0,320,136 0
rect wall_back 0,0,320,72 fade:13,6/160,0/160,72
poly arch_ballroom 112,72 112,28 124,14 160,8 196,14 208,28 208,72 0
rect arch_depth 114,29,92,43 fade:6,0/160,29/160,72
poly arch_inner 120,72 120,34 130,22 160,18 190,22 200,34 200,72 0
rect arch_trim 110,12,100,3 14
poly arch_cornice 106,12 214,12 208,8 112,8 6
rect arch_glow 130,28,60,44 mix:,14@0.25
poly chandelier_body 152,0 168,0 164,12 156,12 6
line chandelier_chain 160,0 160,8 c14
poly chandelier_arms 146,12 174,12 170,18 150,18 14
ellipse chandelier_glow 160,16,26,10 mix:,14@0.35
dots chandelier_sparkle 148,14 154,17 160,13 166,17 172,14 c15
rect hall_arch_w 0,16,48,56 0
poly hall_trim_w 0,16 48,16 40,22 0,22 6
rect hall_arch_e 272,16,48,56 0
poly hall_trim_e 272,16 320,16 320,22 280,22 6
rect wainscot_l 0,54,112,18 6 e0
line wainscot_l_top 0,54 112,54 c13
rect wainscot_r 208,54,112,18 6 e0
line wainscot_r_top 208,54 320,54 c13
poly floor_base 0,72 320,72 320,136 0,136 fade:7,8/160,72/160,136
poly tile_d1 0,74 24,72 38,72 0,79 0
poly tile_d2 0,84 62,72 82,72 0,93 0
poly tile_d3 0,102 110,72 134,72 0,118 0
poly tile_d4 0,128 160,72 186,72 24,136 0,136 0
poly tile_d5 58,136 210,72 234,72 116,136 0
poly tile_d6 150,136 258,72 280,72 206,136 0
poly tile_d7 240,136 304,72 320,72 292,136 0
poly tile_w1 38,72 62,72 0,84 0,79 15
poly tile_w2 82,72 110,72 0,102 0,93 15
poly tile_w3 134,72 160,72 0,128 0,118 15
poly tile_w4 186,72 210,72 58,136 24,136 15
poly tile_w5 234,72 258,72 150,136 116,136 15
poly tile_w6 280,72 304,72 240,136 206,136 15
poly tile_w7 320,74 320,86 292,136 320,136 15
ellipse pillar_shadow_l 76,116,32,8 mix:,0@0.6
ellipse pillar_shadow_r 244,116,32,8 mix:,0@0.6
rect pillar_base_l 58,110,36,8 6 e0
line pillar_base_l_hl 59,111 93,111 c13
rect pillar_base_l_upper 62,106,28,4 7 e0
poly pillar_shaft_l 64,10 88,10 86,106 66,106 fade:13,6/64,58/88,58 e0
line pillar_flute_l1 69,12 69,104 c7
line pillar_flute_l2 74,12 74,104 c8
line pillar_flute_l3 78,12 78,104 c13
line pillar_flute_l4 83,12 83,104 c6
rect pillar_cap_l 60,6,32,4 7 e0
rect pillar_abacus_l 56,0,40,6 6 e0
line pillar_abacus_l_hl 57,5 95,5 c13
rect pillar_base_r 226,110,36,8 6 e0
line pillar_base_r_hl 227,111 261,111 c13
rect pillar_base_r_upper 230,106,28,4 7 e0
poly pillar_shaft_r 232,10 256,10 254,106 234,106 fade:13,6/232,58/256,58 e0
line pillar_flute_r1 237,12 237,104 c7
line pillar_flute_r2 242,12 242,104 c8
line pillar_flute_r3 246,12 246,104 c13
line pillar_flute_r4 251,12 251,104 c6
rect pillar_cap_r 228,6,32,4 7 e0
rect pillar_abacus_r 224,0,40,6 6 e0
line pillar_abacus_r_hl 225,5 263,5 c13
poly pot_l 12,96 28,96 25,114 15,114 6 e0
poly palm_leaf_l1 20,96 4,82 1,70 12,78 20,96 2
poly palm_leaf_l2 20,96 16,74 22,60 26,74 20,96 10
poly palm_leaf_l3 20,96 34,78 44,72 38,86 20,96 2
poly pot_r 292,96 308,96 305,114 295,114 6 e0
poly palm_leaf_r1 300,96 284,82 281,70 292,78 300,96 2
poly palm_leaf_r2 300,96 296,74 302,60 306,74 300,96 10
poly palm_leaf_r3 300,96 314,78 320,72 318,86 300,96 2
ellipse entry_glow 160,134,50,4 mix:,14@0.2`,
    cycles: [
      {
        name: "chandelier_sparkle",
        areas: ["chandelier_sparkle"],
        colors: [15, 14, 13],
        style: "pingpong",
        scatter: true,
        ms: 320
      }
    ],
    overlays: []
  },
  cloakroom: {
    version: 1,
    shot: "lamplight; a quiet hotel cloakroom with dark wooden coat racks beneath a hanging frosted globe lamp; {coat peg}; moves: the lamp light",
    draw: `rect backwall 0,0,320,86 fade:6,0/160,20/160,86
rect floor 0,86,320,50 fade:6,0/160,86/160,136
line baseboard 0,86 320,86 c0
rect lobby_arch 248,16,64,80 0
rect lobby_inner 252,20,56,76 fade:14,6/280,20/280,96
poly lobby_floor 248,86 320,86 320,96 248,96 mix:6,0@0.5
line arch_frame 248,16 312,16 312,86 c6
line arch_inner 251,19 309,19 309,86 c14
ellipse globe_glow_3 140,32,50,34 mix:,14@0.15
ellipse globe_glow_2 140,32,32,22 mix:,14@0.3
ellipse globe_glow_1 140,32,18,14 mix:,15@0.4
line lamp_cord 140,0 140,24 c0
line lamp_cap 137,24 143,24 c6
ellipse lamp_globe 140,32,9,9 15 e14
ellipse lamp_core 140,32,4,4 15
ellipse floor_glow 140,110,54,18 mix:,14@0.25
ellipse floor_glow_inner 140,110,28,9 mix:,14@0.4
rect rack_back_bar 40,48,180,4 0
line rack_back_top 40,48 220,48 c6
line rack_leg_l1 50,48 50,112 c0
line rack_leg_l2 51,48 51,112 c6
line rack_leg_r1 210,48 210,112 c0
line rack_leg_r2 211,48 211,112 c6
poly coat_1 62,52 74,52 78,88 58,88 0
poly coat_1_hilite 63,53 72,53 74,86 62,86 mix:6,0@0.6
poly coat_2 82,52 92,52 96,82 78,82 0
poly coat_2_hilite 83,53 90,53 92,80 80,80 mix:8,0@0.7
poly coat_3 170,52 182,52 186,90 166,90 0
poly coat_3_hilite 172,53 180,53 183,88 168,88 mix:6,0@0.5
rect bench_top 30,102,200,6 0
rect bench_face 32,104,196,4 6
line bench_hi 30,102 230,102 c14
poly bench_leg_1 42,108 46,108 46,126 42,126 0
poly bench_leg_2 118,108 122,108 122,126 118,126 0
poly bench_leg_3 214,108 218,108 218,126 214,126 0
line bench_leg_1_hi 43,108 43,126 c6
line bench_leg_2_hi 119,108 119,126 c14
line bench_leg_3_hi 215,108 215,126 c6
rect rack_front_bar 24,42,212,5 0
rect rack_front_rail 25,43,210,3 6
line rack_front_edge 24,42 236,42 c14
poly front_post_l 28,38 34,38 34,122 28,122 0
poly front_post_l_hi 30,38 32,38 32,120 30,120 6
poly front_post_r 226,38 232,38 232,122 226,122 0
poly front_post_r_hi 228,38 230,38 230,120 228,120 6
poly coat_peg 120,40 123,38 126,40 124,45 120,45 14 e0
poly coat_peg_2 102,40 105,38 108,40 106,45 102,45 14 e0
poly coat_peg_3 138,40 141,38 144,40 142,45 138,45 14 e0
poly coat_peg_4 156,40 159,38 162,40 160,45 156,45 14 e0
poly coat_peg_5 84,40 87,38 90,40 88,45 84,45 6 e0
poly coat_peg_6 174,40 177,38 180,40 178,45 174,45 6 e0
poly front_coat_1 112,46 128,46 134,96 104,96 0
poly front_coat_1_body 114,48 126,48 131,94 107,94 mix:6,0@0.4
line front_coat_1_crease 121,50 120,92 c0
line front_coat_1_hi 114,48 114,92 c14
poly front_coat_2 148,46 162,46 166,92 142,92 0
poly front_coat_2_body 150,48 160,48 163,90 145,90 mix:8,0@0.6
line front_coat_2_crease 155,50 156,88 c0
line front_coat_2_hi 150,48 150,88 c14
rect rack_shadow 20,122,216,6 mix:,0@0.7`,
    cycles: [
      {
        name: "lamp_flicker",
        areas: ["globe_glow_1", "floor_glow_inner"],
        colors: [14, 6],
        style: "flicker",
        ms: [800, 2400]
      }
    ],
    overlays: []
  },
  front_desk: {
    version: 1,
    shot: "lamplight; mahogany front desk with brass pigeonholes and a desk lamp; {counter}, {pigeonholes}, {ledger}, {archway}, {clerk}; moves: nothing",
    draw: `rect back_wall 0,0,320,136 fade:6,0/160,20/160,110
rect back_wainscot 0,60,320,40 mix:6,0@0.6
poly archway 0,0 72,0 72,136 0,136 mix:1,0@0.75 e0
poly arch_curve 0,0 72,0 72,30 50,15 20,8 0,8 0 e0
rect lobby_floor 0,90,72,46 mix:1,0@0.6
rect lobby_glow 10,40,50,50 mix:,9@0.15
rect floor 72,84,248,52 mix:4,0@0.5
line baseboard 72,84 320,84 c0
rect mail_shadow 118,14,140,50 mix:0,@0.8
rect pigeonholes 120,12,136,48 6 e0
rect pigeon_grid_bg 122,14,132,44 0
rect pighole_r1 124,16,28,8 6 e14
rect pighole_r2 156,16,28,8 6 e14
rect pighole_r3 188,16,28,8 6 e14
rect pighole_r4 220,16,28,8 6 e14
rect pighole_r5 124,26,28,8 6 e14
rect pighole_r6 156,26,28,8 6 e14
rect pighole_r7 188,26,28,8 6 e14
rect pighole_r8 220,26,28,8 6 e14
rect pighole_r9 124,36,28,8 6 e14
rect pighole_r10 156,36,28,8 6 e14
rect pighole_r11 188,36,28,8 6 e14
rect pighole_r12 220,36,28,8 6 e14
rect letter1 128,21,16,3 15
rect letter2 192,31,18,3 15
rect letter3 160,41,12,3 15
rect letter4 224,21,14,3 15
rect key_rack 122,50,132,4 mix:14,6@0.5 e0
dots brass_keys 130,52 142,52 162,52 174,52 194,52 206,52 226,52 238,52 c14
poly clerk_body 176,36 198,36 204,74 170,74 0
ellipse clerk_head 187,28,7,9 6
rect clerk_collar 184,36,6,5 15
rect clerk_tie 186,41,2,8 4
ellipse clerk_hair 187,25,7,6 0
rect desk_shadow 88,110,216,22 mix:0,@0.7
poly counter 92,68 296,68 286,118 84,118 6 e0
poly counter_top 92,68 296,68 304,78 80,78 14 e6
poly counter_trim 80,78 304,78 304,82 80,82 6 e0
rect panel1 98,86,42,26 mix:6,0@0.4 e0
rect panel2 148,86,42,26 mix:6,0@0.4 e0
rect panel3 198,86,42,26 mix:6,0@0.4 e0
rect panel4 248,86,32,26 mix:6,0@0.4 e0
ellipse lamp_pool 258,82,34,14 mix:,14@0.4
ellipse lamp_glow_outer 258,60,48,32 mix:,14@0.2
ellipse lamp_glow_mid 258,60,28,18 mix:,14@0.4
rect lamp_base 252,74,12,4 14 e6
line lamp_stem 258,74 258,62 c14
poly lamp_shade 246,62 270,62 264,54 252,54 10 e2
rect lamp_bulb 255,62,6,3 15
poly ledger_shadow 116,74 162,74 164,84 114,84 mix:0,@0.6
poly ledger 118,72 160,72 162,81 116,81 4 e0
poly ledger_pages 120,73 158,73 160,80 118,80 15 e0
line ledger_spine 139,73 139,80 c0
line ledger_rule1 122,75 137,75 c8
line ledger_rule2 122,77 137,77 c8
line ledger_rule3 141,75 156,75 c8
line ledger_rule4 141,77 156,77 c8
rect bell_base 210,75,8,3 14 e6
ellipse bell_dome 214,74,3,3 14 e6
dots bell_pin 214,71 c15
rect blotter 170,72,32,9 0
rect blotter_pad 172,73,28,7 mix:2,0@0.5
line pen_stand 204,74 207,68 c14`,
    cycles: [],
    overlays: [{ object: "guest_list", at: [124, 68] }]
  },
  hotel_porch: {
    version: 1,
    shot: "fog; Grand Palm Hotel porch at night under iron awning with stone steps and {watchman}; {hotel porch}; moves: streetlamp glow flicker",
    draw: `rect sky 0,0,320,80 8
rect fog_ground 0,50,320,86 fade:8,7/160,50/160,135
rect hotel_wall 0,0,320,60 0
rect hotel_facade 20,0,280,55 mix:8,0@0.5
rect entrance_recess 110,10,100,50 0
rect lobby_glow 120,15,80,45 mix:14,0@0.4
rect lobby_door_l 122,18,36,42 mix:6,0@0.3 e0
rect lobby_door_r 162,18,36,42 mix:6,0@0.3 e0
line door_trim_l 122,18 122,60 c14
line door_trim_r 198,18 198,60 c14
line door_center 159,18 159,60 c0
line door_cross_l 122,38 158,38 c0
line door_cross_r 162,38 198,38 c0
poly awning 50,22 270,22 290,36 30,36 0
line awning_trim 30,36 290,36 c7
line awning_scallop_1 30,38 290,38 c8
line post_l 55,36 55,95 c0
line post_r 265,36 265,95 c0
poly steps_top 90,58 230,58 240,68 80,68 mix:7,0@0.3
poly steps_mid 80,68 240,68 250,80 70,80 mix:7,0@0.4
poly steps_bot 70,80 250,80 264,95 56,95 mix:7,0@0.5
line step_edge_1 80,68 240,68 c15
line step_edge_2 70,80 250,80 c15
line step_edge_3 56,95 264,95 c15
poly pavement 0,95 320,95 320,136 0,136 mix:8,0@0.6
line curb 0,118 320,118 c7
rect street 0,119,320,17 0
line lamp_post_far 285,30 285,100 c0
ellipse lamp_halo 285,30,18,18 mix:,14@0.3
ellipse lamp_halo_inner 285,30,8,8 14
dots lamp_glow_flicker 284,30 286,30 285,29 285,31 c15
ellipse porch_lamp_halo 160,20,25,12 mix:,14@0.2
rect watchman_shadow 200,82,25,6 mix:,0@0.7
poly watchman_coat 206,45 220,45 224,78 202,78 0
rect watchman_head 209,36,8,9 0
rect watchman_cap 207,34,12,3 0
line watchman_cap_visor 206,37 210,37 c8
line watchman_leg_l 206,78 208,86 c0
line watchman_leg_r 218,78 220,86 c0
line watchman_arm 205,48 202,62 c0
line watchman_lantern_pole 202,62 202,68 c7
rect watchman_lantern 200,68,5,7 0
rect watchman_lantern_glass 201,69,3,5 14
ellipse watchman_lantern_glow 202,71,10,8 mix:,14@0.25
poly palm_pot_l 40,84 48,84 46,96 42,96 0
poly palm_frond_l1 44,84 32,70 20,72 35,76 0
poly palm_frond_l2 44,84 46,65 58,68 48,74 0
poly palm_frond_l3 44,84 38,62 30,64 40,70 0`,
    cycles: [
      {
        name: "lamp_flicker",
        areas: ["lamp_glow_flicker"],
        colors: [15, 14, 7],
        style: "flicker",
        ms: [400, 1200]
      }
    ],
    overlays: [{ object: "curfew_pass", at: [100, 90] }]
  },
  foggy_avenue: {
    version: 1,
    shot: "gaslight; foggy night street leading to hotel porch stairs with glowing amber streetlamps; {lamps}, {stairs}, {cobblestones}; moves: lamp glow flicker",
    draw: `rect sky 0,0,320,65 fade:0,1/160,0/160,65
rect mist_backdrop 0,35,320,40 mix:8,1@0.4
poly hotel_facade 40,0 280,0 280,62 40,62 mix:8,0@0.6 e0
rect hotel_upper_cornice 35,12,250,4 8 e0
rect hotel_window_1 60,22,18,28 mix:14,6@0.4 e0
rect hotel_window_2 95,22,18,28 mix:14,6@0.2 e0
rect hotel_window_3 207,22,18,28 mix:14,6@0.2 e0
rect hotel_window_4 242,22,18,28 mix:14,6@0.4 e0
rect hotel_arch_frame 125,18,70,44 8 e0
poly hotel_pediment 120,18 160,4 200,18 8 e0
rect hotel_door_recess 135,28,50,34 0
rect hotel_door_glow 138,32,44,30 mix:14,6@0.3
rect porch_base 110,60,100,8 8 e0
poly stairs 110,68 210,68 225,84 95,84 fade:8,0/160,68/160,84 e0
line step_edge_1 106,72 214,72 c7
line step_edge_2 102,76 218,76 c7
line step_edge_3 98,80 222,80 c7
line step_edge_4 95,84 225,84 c8
rect balustrade_l 92,62,8,22 8 e0
rect balustrade_r 220,62,8,22 8 e0
rect ground 0,80,320,56 fade:8,0/160,80/160,136
poly street_pavement 0,84 320,84 320,136 0,136 fade:6,0/160,84/160,136
poly sidewalk_l 0,82 85,82 60,136 0,136 mix:8,0@0.5 e0
poly sidewalk_r 235,82 320,82 320,136 260,136 mix:8,0@0.5 e0
line curb_l 85,82 60,136 c7
line curb_r 235,82 260,136 c7
rect fog_band_1 0,60,320,20 mix:,7@0.2
rect fog_band_2 0,72,320,16 mix:,8@0.3
ellipse lamp_glow_outer_l 72,42,42,42 mix:,14@0.15
ellipse lamp_glow_mid_l 72,42,24,24 mix:,14@0.25
ellipse lamp_glow_core_l 72,42,10,10 mix:,14@0.4
ellipse lamp_glow_outer_r 248,42,42,42 mix:,14@0.15
ellipse lamp_glow_mid_r 248,42,24,24 mix:,14@0.25
ellipse lamp_glow_core_r 248,42,10,10 mix:,14@0.4
rect lamp_post_base_l 70,102,6,10 0
line lamp_post_pole_l 73,46 73,102 c0
poly lamp_post_bracket_l 66,42 73,34 80,42 0
poly lamp_head_l 68,36 76,36 78,46 66,46 0 e0
rect lamp_glass_l 69,38,6,6 14
rect lamp_glass_flicker_l 70,39,4,4 15
rect lamp_cap_l 67,34,10,3 0
rect lamp_post_base_r 246,102,6,10 0
line lamp_post_pole_r 249,46 249,102 c0
poly lamp_post_bracket_r 242,42 249,34 256,42 0
poly lamp_head_r 244,36 252,36 254,46 242,46 0 e0
rect lamp_glass_r 245,38,6,6 14
rect lamp_glass_flicker_r 246,39,4,4 15
rect lamp_cap_r 243,34,10,3 0
ellipse street_pool_l 72,112,36,12 mix:,14@0.15
ellipse street_pool_r 248,112,36,12 mix:,14@0.15
ellipse porch_glow 160,82,48,16 mix:,14@0.15
line cobble_row_1 80,88 240,88 c8
line cobble_row_2 75,93 245,93 c8
line cobble_row_3 70,99 250,99 c0
line cobble_row_4 64,106 256,106 c0
line cobble_row_5 58,114 262,114 c0
line cobble_row_6 52,123 268,123 c0
line cobble_row_7 46,133 274,133 c0
dots cobble_glints 82,87 96,87 140,87 162,87 178,87 220,87 234,87 78,92 110,92 135,92 165,92 188,92 215,92 238,92 74,98 92,98 122,98 152,98 174,98 198,98 226,98 244,98 68,105 88,105 116,105 146,105 168,105 204,105 232,105 250,105 62,113 84,113 108,113 138,113 164,113 186,113 218,113 242,113 258,113 56,122 76,122 102,122 130,122 158,122 192,122 224,122 252,122 264,122 50,132 72,132 98,132 124,132 154,132 182,132 212,132 240,132 268,132 c14
dots cobble_shines 84,87 142,87 176,87 232,87 112,92 163,92 217,92 76,98 154,98 228,98 86,105 148,105 234,105 82,113 162,113 220,113 78,122 156,122 222,122 74,132 152,132 242,132 c15
rect ground_fog_overlay 0,84,320,52 mix:,7@0.15`,
    cycles: [
      {
        name: "gaslight_flicker",
        areas: ["lamp_glass_flicker_l", "lamp_glass_flicker_r"],
        colors: [15, 14, 6],
        style: "flicker",
        ms: [600, 1800]
      },
      {
        name: "cobble_twinkle",
        areas: ["cobble_shines"],
        colors: [15, 14, 6],
        style: "pingpong",
        scatter: true,
        ms: 450
      }
    ],
    overlays: []
  }
};

export const endings = {
  walk_home: {
    version: 1,
    shot: "gaslight; tailor's apprentice walking away along a foggy cobbled street under amber lamps; moves: streetlamp flame flicker",
    draw: `rect sky 0,0,320,80 fade:0,8/160,0/160,80
poly roof_left 0,55 0,20 45,35 90,25 110,65 0,70 0
poly roof_right 210,65 240,28 280,38 320,18 320,70 0
rect hotel_far 130,42,60,35 mix:8,0@0.7
poly tower 152,24 168,24 164,42 156,42 0
line spire 160,12 160,24 c0
dots hotel_lights 142,50 148,50 172,50 178,50 145,62 175,62 c14
rect fog_band 0,55,320,35 mix:7,0@0.7
rect ground 0,75,320,61 fade:8,0/160,75/160,135
poly street_perspective 40,135 120,75 200,75 280,135 mix:6,8@0.5
line curb_l 40,135 120,75 c0
line curb_r 280,135 200,75 c0
ellipse glow_far 160,65,24,14 mix:,14@0.25
ellipse glow_lamp_l 85,62,48,32 mix:,14@0.2
ellipse glow_lamp_l_mid 85,62,26,18 mix:,14@0.4
ellipse glow_lamp_l_core 85,62,10,8 14
ellipse glow_lamp_r 235,62,48,32 mix:,14@0.2
ellipse glow_lamp_r_mid 235,62,26,18 mix:,14@0.4
ellipse glow_lamp_r_core 235,62,10,8 14
poly lamp_post_l 83,62 87,62 86,110 84,110 0
poly lamp_head_l 80,52 90,52 87,64 83,64 0
poly lamp_post_r 233,62 237,62 236,110 234,110 0
poly lamp_head_r 230,52 240,52 237,64 233,64 0
rect flame_l 84,56,2,4 14
rect flame_r 234,56,2,4 14
rect flame_tip_l 84,55,2,2 12
rect flame_tip_r 234,55,2,2 12
dots cobbles_far 130,80 145,82 160,79 175,81 190,80 c14
dots cobbles_mid1 110,92 135,90 155,94 180,91 210,93 c14
dots cobbles_mid2 95,105 125,103 165,107 195,104 225,106 c14
dots cobbles_near 70,120 115,118 150,122 205,119 250,121 c14
dots cobbles_dark 85,112 140,110 178,114 230,112 100,128 215,127 c0
ellipse p_shadow 158,124,16,5 mix:,0@0.7
poly p_leg_l 152,108 156,108 154,124 150,124 0
poly p_leg_r 160,108 164,108 166,124 162,124 0
poly p_coat 148,84 168,84 172,112 144,112 0
poly p_arm_l 144,86 148,86 146,102 142,98 0
poly p_arm_r 168,86 172,86 174,98 170,102 0
ellipse p_head 158,78,4,5 0
poly p_cap 153,75 163,75 165,77 152,77 0
line p_edge_l 148,84 144,112 c6
line p_edge_r 168,84 172,112 c6
dots p_boot_glint 152,123 164,123 c14`,
    cycles: [
      {
        name: "gaslight_flicker",
        areas: ["flame_tip_l", "flame_tip_r"],
        colors: [12, 14],
        style: "flicker",
        ms: [500, 1600]
      }
    ]
  },
  stay_and_dance: {
    version: 1,
    shot: "lamplight; tailor apprentice and lady in silk dress waltzing under the ballroom chandelier; moves: chandelier crystals twinkling",
    draw: `rect back_wall 0,0,320,74 fade:6,0/160,40/160,0
rect night_win_l 32,8,36,54 1
poly arch_l 32,18 50,4 68,18 68,8 32,8 0
rect night_win_r 252,8,36,54 1
poly arch_r 252,18 270,4 288,18 288,8 252,8 0
line win_mull_l1 50,6 50,62 c0
line win_mull_l2 32,32 68,32 c0
line win_mull_r1 270,6 270,62 c0
line win_mull_r2 252,32 288,32 c0
poly drape_l1 18,0 36,0 28,68 14,68 4
poly drape_l2 64,0 82,0 72,68 58,68 4
poly drape_r1 238,0 256,0 246,68 232,68 4
poly drape_r2 284,0 302,0 292,68 278,68 4
rect wainscot 0,60,320,14 mix:6,0@0.5 e0
line wainscot_trim 0,60 320,60 c6
rect floor 0,74,320,62 fade:6,0/160,80/160,135
line plank1 0,86 320,86 c0
line plank2 0,100 320,100 c0
line plank3 0,116 320,116 c0
ellipse floor_glow_outer 160,106,68,24 mix:,14@0.2
ellipse floor_glow_mid 160,106,48,16 mix:,14@0.3
ellipse floor_glow_core 160,106,28,9 mix:,14@0.4
ellipse cast_shadow 160,114,26,6 mix:,0@0.7
line stem 160,0 160,14 c0
poly chan_tier1 150,14 170,14 165,22 155,22 14 e0
poly chan_tier2 142,22 178,22 172,30 148,30 14 e0
poly chan_tier3 134,30 186,30 178,38 142,38 14 e0
poly chan_finial 157,38 163,38 160,44 14 e0
line cand_arm_l1 152,22 136,24 136,18 c14
line cand_arm_r1 168,22 184,24 184,18 c14
line cand_arm_l2 146,30 128,32 128,26 c14
line cand_arm_r2 174,30 192,32 192,26 c14
dots cand_flames 136,16 184,16 128,24 192,24 160,12 c14
dots chan_beads 145,26 155,26 165,26 175,26 140,34 150,34 160,34 170,34 180,34 c15
poly lady_gown_back 152,78 178,82 186,112 144,112 4
poly lady_gown_front 154,78 176,80 182,112 148,112 12 e0
poly lady_bodice 157,64 169,63 172,78 155,78 4 e0
ellipse lady_head 163,54,4,5 6
poly lady_hair 160,50 167,49 169,56 160,56 0
dots lady_comb 167,52 c15
poly lady_arm_r 169,66 182,70 178,74 168,70 12
poly lady_arm_l 157,66 148,68 142,66 144,63 12
poly app_legs 140,94 152,94 154,114 138,114 0
poly app_coat 136,66 152,64 156,92 138,94 6 e0
poly app_vest 144,66 150,66 148,80 142,80 14
poly app_collar 144,64 148,64 147,68 143,68 15
ellipse app_head 144,55,4,5 6
poly app_hair 141,51 148,50 148,55 140,55 0
poly app_arm_r 152,66 164,68 162,72 150,71 6
poly app_arm_l 136,66 130,72 142,65 144,63 6
dots clasp_hands 142,65 178,71 c14
poly lady_hem_turn 174,104 188,106 184,112 170,111 14
poly app_shoe_l 136,112 142,112 142,115 135,115 0
poly app_shoe_r 150,112 156,112 157,115 149,115 0
dots gown_glints 156,88 166,94 174,90 162,104 c14`,
    cycles: [
      {
        name: "crystals",
        areas: ["chan_beads", "lady_comb"],
        colors: [15, 14, 7],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ]
  }
};

export const cover = {
  shot: "the dwarf composition; pinklobby palette; the apprentice carries the glowing dress box into the grand ballroom before midnight; will the final dance begin?; moves: the chandelier crystals twinkle, the wall sconces flicker",
  draw: `rect bg_top 0,0,480,120 bg
rect bg_bot 0,470,480,90 bg
rect hall_wall 0,120,480,190 fade:13,6/240,120/240,310
rect ballroom_floor 0,310,480,160 fade:6,0/240,310/240,470
rect pillar_l 40,120,44,220 8 e0
rect pillar_l_flute 54,120,16,220 7
rect pillar_r 396,120,44,220 8 e0
rect pillar_r_flute 410,120,16,220 7
poly arch_top 40,130 240,165 440,130 440,120 40,120 8
poly arch_rim 40,136 240,171 440,136 440,130 240,165 40,130 6
ellipse hall_glow 240,240,180,90 mix:,14@0.2
ellipse floor_reflection 240,340,140,50 mix:13,0@0.5
poly french_door_l 110,160 170,160 170,300 110,300 1 e0
poly french_door_r 310,160 370,160 370,300 310,300 1 e0
rect door_pane_l1 116,168,20,40 mix:9,1@0.5
rect door_pane_l2 142,168,20,40 mix:9,1@0.5
rect door_pane_l3 116,216,20,40 mix:9,1@0.5
rect door_pane_l4 142,216,20,40 mix:9,1@0.5
rect door_pane_r1 316,168,20,40 mix:9,1@0.5
rect door_pane_r2 342,168,20,40 mix:9,1@0.5
rect door_pane_r3 316,216,20,40 mix:9,1@0.5
rect door_pane_r4 342,216,20,40 mix:9,1@0.5
rect clock_frame 222,142,36,36 6 e0
ellipse clock_face 240,160,14,14 15 e0
line clock_hand_m 240,160 240,149 c0
line clock_hand_h 240,160 246,160 c0
ellipse sconce_glow_l 90,195,24,24 mix:,14@0.25
rect sconce_bracket_l 88,198,4,12 6
rect sconce_bulb_l 87,192,6,8 14
ellipse sconce_glow_r 390,195,24,24 mix:,14@0.25
rect sconce_bracket_r 388,198,4,12 6
rect sconce_bulb_r 387,192,6,8 14
line chandelier_cord 240,120 240,188 c8
poly chandelier_body 210,190 270,190 255,210 225,210 6 e0
ellipse ch_glow 240,205,60,35 mix:,14@0.3
rect ch_light1 216,192,6,8 14
rect ch_light2 237,192,6,8 14
rect ch_light3 258,192,6,8 14
dots ch_sparkles 222,204 230,212 248,206 252,214 240,218 c15
poly palm_left_trunk 20,290 26,290 24,370 18,370 6 e0
poly palm_left_leaf1 24,290 0,250 60,265 24,290 2
poly palm_left_leaf2 24,290 50,240 80,280 24,290 10
poly palm_right_trunk 456,290 462,290 460,370 454,370 6 e0
poly palm_right_leaf1 458,290 480,250 420,265 458,290 2
poly palm_right_leaf2 458,290 430,240 400,280 458,290 10
poly velvet_lady_body 296,252 308,252 316,330 288,330 mix:5,0@0.6 e0
ellipse velvet_lady_head 302,242,5,6 0
poly velvet_shawl 292,252 312,252 316,275 288,275 5 e0
poly shadow_lady 284,328 322,328 340,345 280,345 mix:,0@0.6
poly shadow_band 140,300 200,300 210,314 135,314 mix:,0@0.5
poly band_figure1 150,240 162,240 166,298 146,298 0
ellipse band_head1 156,233,4,5 0
poly band_figure2 176,238 188,238 192,298 172,298 0
ellipse band_head2 182,231,4,5 0
line band_baton 188,245 198,235 c15
poly apprentice_shadow 190,420 270,420 300,455 170,455 mix:,0@0.7
poly apprentice_legs 218,390 238,390 242,430 214,430 0
poly apprentice_coat 210,340 244,340 250,395 204,395 8 e0
ellipse apprentice_cap 227,318,8,6 0
line apprentice_cap_visor 224,322 236,320 c0
poly apprentice_arm_l 206,346 216,346 220,370 208,370 8
poly apprentice_arm_r 238,346 248,346 244,370 234,370 8
rect dress_box 212,352,34,22 13 e0
rect dress_box_rim 210,350,38,5 15
line dress_ribbon_v 228,350 228,374 c14
line dress_ribbon_h 212,360 246,360 c14
ellipse box_glow 229,361,24,14 mix:,13@0.35
dots box_glints 214,354 242,356 c15`,
  cycles: [
    {
      name: "sconces",
      areas: ["sconce_bulb_l", "sconce_bulb_r"],
      colors: [14, 6],
      style: "flicker",
      ms: [420, 980]
    },
    {
      name: "chandelier_lights",
      areas: ["ch_light1", "ch_light2", "ch_light3"],
      colors: [14, 15, 13],
      style: "pingpong",
      ms: 360
    }
  ],
  loops: [
    {
      name: "sparkle",
      at: [225, 348],
      frames: [
        ["...e...", "..efe..", ".efffe.", "..efe..", "...e..."],
        [".......", "...f...", "..fff..", "...f...", "......."],
        [".......", ".......", "...e...", ".......", "......."],
        [".......", ".......", ".......", ".......", "......."]
      ],
      style: "loop",
      ms: 280
    }
  ],
  titleAt: "top"
};

export const boxart = {
  shot: "the dwarf composition; pinklobby palette; the tailor apprentice clutching the dress box stands in the cavernous art-deco ballroom before the towering arched windows and palm trees; will the dress arrive before the midnight curfew?",
  titleAt: "top",
  draw: `rect sky 0,96,480,208 0
rect wall_back 0,96,480,208 fade:6,0/240,110/240,250
poly grand_arch 140,304 140,140 180,104 300,104 340,140 340,304 1
poly arch_glow 150,304 150,146 185,114 295,114 330,146 330,304 fade:9,1/240,120/240,280
line window_mullion_v1 210,110 210,304 c0
line window_mullion_v2 270,110 270,304 c0
line window_mullion_c 240,105 240,304 c0
line window_mullion_h1 150,170 330,170 c0
line window_mullion_h2 144,230 336,230 c0
ellipse moon_light 240,140,25,25 15
ellipse moon_halo 240,140,45,45 mix:,11@0.3
rect side_win_l 80,140,40,164 fade:1,0/100,140/100,280
rect side_win_r 360,140,40,164 fade:1,0/380,140/380,280
line side_mull_l 100,140 100,304 c0
line side_mull_r 380,140 380,304 c0
poly pillar_l 60,96 90,96 85,304 55,304 mix:6,0@0.4 e0
poly pillar_r 390,96 420,96 425,304 395,304 mix:6,0@0.4 e0
poly palm_pot_l 100,260 125,260 120,304 105,304 6 e0
poly palm_leaf_l1 112,260 80,210 70,225 mix:2,0@0.3
poly palm_leaf_l2 112,260 100,185 115,190 mix:2,0@0.2
poly palm_leaf_l3 112,260 145,200 135,215 0
poly palm_pot_r 355,260 380,260 375,304 360,304 6 e0
poly palm_leaf_r1 368,260 400,210 410,225 mix:2,0@0.3
poly palm_leaf_r2 368,260 380,185 365,190 mix:2,0@0.2
poly palm_leaf_r3 368,260 335,200 345,215 0
rect ballroom_floor 0,260,480,44 fade:13,6/240,260/240,304
line tile_diag_1 0,270 200,304 c0
line tile_diag_2 100,260 320,304 c0
line tile_diag_3 240,260 440,304 c0
line tile_diag_4 480,270 280,304 c0
line tile_diag_5 380,260 160,304 c0
line tile_diag_6 240,260 40,304 c0
ellipse floor_reflection 240,275,60,12 mix:11,0@0.6
ellipse chandelier_glow 240,110,35,20 mix:,14@0.4
poly chandelier 232,96 248,96 244,115 236,115 14 e0
line chand_pendant1 235,115 235,122 c14
line chand_pendant2 240,115 240,125 c15
line chand_pendant3 245,115 245,122 c14
ellipse couple_shadow 190,266,18,5 mix:0,0@0.7
poly dancer_man 180,218 190,218 192,265 178,265 0
poly dancer_woman 188,222 198,222 204,265 186,265 mix:13,0@0.5 e0
ellipse dancer_heads 188,214,6,5 0
ellipse apprentice_shadow 240,296,24,6 mix:0,0@0.8
poly app_legs 234,272 246,272 248,296 232,296 0
poly app_coat 230,240 250,240 252,276 228,276 6 e0
ellipse app_head 240,232,5,6 0
poly app_cap 234,228 246,228 248,231 234,232 0
rect dress_box 233,246,14,11 13 e15
line box_ribbon_v 240,246 240,257 c14
line box_ribbon_h 233,251 247,251 c14
line rim_light_app 230,240 228,276 c11
line rim_light_box 233,246 233,257 c15
ellipse watchman_shadow 320,272,16,5 mix:0,0@0.7
poly watchman_body 312,224 326,224 328,270 310,270 8 e0
ellipse watchman_head 319,218,5,5 0
rect lantern 304,238,5,8 14 e0
ellipse lantern_glow 306,242,12,12 mix:,14@0.3
rect cleared_top_band 0,0,480,96 bg`
};

// The colour the cover and the box art stand on, as the world states it (BRIEF.md §7); a world that states none has none: the game measures it from the rooms.
export const bg = 6;
