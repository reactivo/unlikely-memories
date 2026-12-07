// Pictures for "The Last Dry Waltz" (shared by the world's languages): one per room (11) and one per ending (2), as the world's AI drew them in the short notation
// (BRIEF.md §7); the poster of its page (cover) and its box art. Written by tools/world.mjs add from the hand-in.

export default {
  boiler_room: {
    version: 1,
    shot: "lamplight; a stifling municipal boiler room with hot pipes, brick walls and an {iron grate} leading north; moves: nothing",
    draw: `rect back_wall 0,0,320,100 fade:6,0/160,20/160,100
rect brick_pattern_1 0,0,320,80 mix:6,0@0.5
line brick_l1 0,16 320,16 c0
line brick_l2 0,32 320,32 c0
line brick_l3 0,48 320,48 c0
line brick_l4 0,64 320,64 c0
line brick_l5 0,80 320,80 c0
rect floor 0,96,320,40 mix:8,0@0.7
line floor_line 0,96 320,96 c0
rect pipe_horiz_top 0,10,320,8 8 e0
line pipe_horiz_top_hl 0,11 320,11 c7
rect pipe_horiz_mid 0,26,320,6 6 e0
line pipe_horiz_mid_hl 0,27 320,27 c14
rect pipe_vert_l 36,0,12,96 8 e0
line pipe_vert_l_hl 38,0 38,96 c7
rect pipe_vert_r 272,0,14,96 6 e0
line pipe_vert_r_hl 274,0 274,96 c14
poly arch_shadow 110,20 210,20 210,96 110,96 0
poly arch_frame 112,22 208,22 208,96 112,96 8 e0
rect passage_dark 116,26,88,70 0
rect kept-iron_grate 116,26,88,70 mix:8,0@0.4
line iron_grate_b1 126,26 126,96 c8
line kept-iron_grate_b2 138,26 138,96 c8
line kept-iron_grate_b3 150,26 150,96 c8
line kept-iron_grate_b4 162,26 162,96 c8
line kept-iron_grate_b5 174,26 174,96 c8
line kept-iron_grate_b6 186,26 186,96 c8
line kept-iron_grate_b7 198,26 198,96 c8
line kept-iron_grate_h1 116,40 204,40 c8
line kept-iron_grate_h2 116,62 204,62 c8
line kept-iron_grate_h3 116,84 204,84 c8
rect iron_grate_open_frame 116,26,12,70 mix:8,0@0.5 e0
line iron_grate_open_b1 120,26 120,96 c8
line iron_grate_open_b2 124,26 124,96 c8
rect boiler_body 54,42,48,58 6 e0
rect boiler_highlight 56,44,44,4 14
rect boiler_shadow 54,80,48,20 mix:6,0@0.6
rect boiler_base 50,98,56,8 8 e0
rect boiler_gauge 72,54,12,12 7 e0
line boiler_needle 78,60 81,56 c4
poly boiler_pipe_c 70,42 70,30 82,30 82,42 8 e0
rect duct_right 224,36,38,62 8 e0
line duct_right_hl 226,38 226,96 c7
rect duct_valve 238,58,10,10 4 e0
rect bench_top 218,102,48,6 6 e0
rect bench_leg_l 222,108,4,16 8 e0
rect bench_leg_r 258,108,4,16 8 e0
ellipse work_lamp_glow 160,18,28,14 mix:,14@0.2
ellipse work_lamp_core 160,18,10,6 14
poly work_lamp_shade 154,12 166,12 168,16 152,16 8 e0
line work_lamp_wire 160,0 160,12 c0
rect floor_stain 80,110,32,8 mix:0,8@0.3`,
    cycles: [],
    loops: [],
    overlays: [{ object: "pipe_wrench", at: [228, 94] }, { object: "transistor_radio", at: [244, 92] }]
  },
  locker_hall: {
    version: 1,
    shot: "institution; muggy tiled locker hall with green lockers, streamers, janitor locker and fuse box; {janitor locker}, {fuse box}; moves: nothing",
    draw: `rect bg 0,0,320,136 0
rect ceiling 0,0,320,32 fade:8,0/160,0/160,32
poly floor 0,84 320,84 320,136 0,136 fade:7,8/160,136/160,84
line tile_grid_h1 0,94 320,94 c8
line tile_grid_h2 0,106 320,106 c8
line tile_grid_h3 0,120 320,120 c8
line tile_grid_v1 30,84 10,136 c8
line tile_grid_v2 80,84 65,136 c8
line tile_grid_v3 130,84 125,136 c8
line tile_grid_v4 180,84 185,136 c8
line tile_grid_v5 235,84 250,136 c8
line tile_grid_v6 285,84 310,136 c8
rect back_wall 110,28,100,56 8
poly arch_north 128,34 192,34 192,84 128,84 0
rect wall_left 0,20,110,64 fade:8,7/0,50/110,50
rect wall_right 210,20,110,64 fade:7,8/210,50/320,50
poly arch_west 0,26 44,32 44,84 0,84 0
poly arch_east 276,32 320,26 320,84 276,84 0
rect lamp_center 150,24,20,4 15
ellipse glow_center 160,26,28,10 mix:,15@0.3
line streamer_1 12,30 50,42 c13
line streamer_2 50,42 120,32 c13
line streamer_3 120,32 160,40 c11
line streamer_4 160,40 200,32 c11
line streamer_5 200,32 270,42 c13
line streamer_6 270,42 310,30 c13
poly lockers_left 48,34 106,34 106,84 48,84 2 e0
line l_div1 62,34 62,84 c0
line l_div2 76,34 76,84 c0
line l_div3 90,34 90,84 c0
line l_slit1 55,38 55,44 c0
line l_slit2 69,38 69,44 c0
line l_slit3 83,38 83,44 c0
line l_slit4 97,38 97,44 c0
line l_slit1b 55,48 55,54 c0
line l_slit2b 69,48 69,54 c0
line l_slit3b 83,48 83,54 c0
line l_slit4b 97,48 97,54 c0
poly lockers_right 214,34 272,34 272,84 214,84 2 e0
line r_div1 228,34 228,84 c0
line r_div2 242,34 242,84 c0
line r_div3 256,34 256,84 c0
line r_slit1 221,38 221,44 c0
line r_slit2 235,38 235,44 c0
line r_slit3 249,38 249,44 c0
line r_slit4 263,38 263,44 c0
rect fuse_box 216,42,18,24 7 e0
rect fuse_box_door 218,44,14,20 mix:8,7@0.5 e0
dots fuse_box_latch 230,54 c0
rect fuse_box_open 216,42,18,24 0 e0
rect fuse_box_open_in 217,43,16,22 8
rect fuse_box_open_panel 219,45,12,18 7
rect fuse_box_open_door 202,42,14,24 mix:8,7@0.5 e0
line fuse_box_open_wire 223,50 223,60 c4
rect janitor_locker 112,32,14,52 8 e0
rect janitor_locker_door 113,33,12,50 mix:2,8@0.5 e0
line janitor_locker_vent1 116,36 122,36 c0
line janitor_locker_vent2 116,39 122,39 c0
line janitor_locker_vent3 116,42 122,42 c0
dots janitor_locker_handle 123,58 c15
rect janitor_locker_open 112,32,14,52 0 e0
rect janitor_locker_open_inside 113,33,12,50 mix:0,8@0.3
rect janitor_locker_open_shelf 113,48,12,2 7
poly janitor_locker_open_door 102,30 112,32 112,84 102,82 mix:2,8@0.5 e0
line janitor_locker_open_mop 118,40 120,78 c6
rect baseboard_l 0,83,110,2 8
rect baseboard_r 210,83,110,2 8`,
    cycles: [],
    loops: [],
    overlays: [{ object: "heavy_fuse", at: [220, 92] }]
  },
  towel_room: {
    version: 1,
    shot: "institution; a tiled laundry alcove with metal shelves and a wire {linen cart}; moves: nothing",
    draw: `rect bg 0,0,320,136 0
rect wall_back 30,10,230,86 fade:8,0/145,10/145,96
rect wall_left 0,0,30,136 mix:8,0@0.7
rect wall_right 260,0,60,136 mix:8,0@0.5
line tile_grid_h1 30,24 260,24 c8
line tile_grid_h2 30,38 260,38 c8
line tile_grid_h3 30,52 260,52 c8
line tile_grid_h4 30,66 260,66 c8
line tile_grid_h5 30,80 260,80 c8
line tile_grid_v1 60,10 60,96 c8
line tile_grid_v2 90,10 90,96 c8
line tile_grid_v3 120,10 120,96 c8
line tile_grid_v4 150,10 150,96 c8
line tile_grid_v5 180,10 180,96 c8
line tile_grid_v6 210,10 210,96 c8
line tile_grid_v7 240,10 240,96 c8
poly floor 0,96 320,96 320,136 0,136 fade:8,0/160,96/160,136
line baseboard 0,96 320,96 c0
rect arch_east 250,20,40,86 0
poly doorway_inner 250,20 270,28 270,104 250,106 mix:8,0@0.8
rect light_fixture 120,6,80,4 7 e0
rect tube 124,10,72,2 15
ellipse glow 160,14,60,12 mix:,15@0.15
rect shelf_unit_l 36,22,44,74 mix:8,0@0.4 e0
line shelf_l1 36,38 80,38 c7
line shelf_l2 36,54 80,54 c7
line shelf_l3 36,70 80,70 c7
line shelf_l4 36,86 80,86 c7
rect stack_l1 40,28,32,10 7 e8
rect stack_l2 42,44,28,10 mix:7,8@0.3 e8
rect stack_l3 38,60,36,10 7 e8
rect stack_l4 40,76,30,10 mix:7,8@0.5 e8
rect shelf_unit_r 196,22,44,74 mix:8,0@0.4 e0
line shelf_r1 196,38 240,38 c7
line shelf_r2 196,54 240,54 c7
line shelf_r3 196,70 240,70 c7
line shelf_r4 196,86 240,86 c7
rect stack_r1 200,28,30,10 7 e8
rect stack_r2 198,44,34,10 mix:7,8@0.3 e8
rect stack_r3 202,60,28,10 7 e8
rect stack_r4 200,76,32,10 mix:7,8@0.4 e8
rect hamper 92,62,16,34 2 e0
rect hamper_rim 90,60,20,3 10 e0
ellipse shadow_cart 142,122,40,10 mix:,0@0.7
poly linen_cart_body 118,74 168,74 164,112 114,112 mix:7,8@0.5 e0
line linen_cart_wire1 124,74 120,112 c8
line linen_cart_wire2 132,74 128,112 c8
line linen_cart_wire3 140,74 136,112 c8
line linen_cart_wire4 148,74 144,112 c8
line linen_cart_wire5 156,74 152,112 c8
line linen_cart_wire6 164,74 160,112 c8
line linen_cart_h1 117,84 167,84 c8
line linen_cart_h2 116,94 166,94 c8
line linen_cart_h3 115,104 165,104 c8
poly linen_cart_rim 116,72 170,72 168,76 114,76 7 e0
poly linen_cart_top 117,68 169,68 167,73 115,73 15 e8
rect linen_cart_wheel_fl 118,112,4,6 8 e0
rect linen_cart_wheel_fr 158,112,4,6 8 e0
rect linen_cart_wheel_bl 126,110,3,5 0
rect linen_cart_wheel_br 150,110,3,5 0
poly linen_cart_open_body 118,74 168,74 164,112 114,112 mix:7,8@0.5 e0
line linen_cart_open_wire1 124,74 120,112 c8
line linen_cart_open_wire2 132,74 128,112 c8
line linen_cart_open_wire3 140,74 136,112 c8
line linen_cart_open_wire4 148,74 144,112 c8
line linen_cart_open_wire5 156,74 152,112 c8
line linen_cart_open_wire6 164,74 160,112 c8
line linen_cart_open_h1 117,84 167,84 c8
line linen_cart_open_h2 116,94 166,94 c8
line linen_cart_open_h3 115,104 165,104 c8
poly linen_cart_open_rim 116,72 170,72 168,76 114,76 7 e0
poly linen_cart_open_lid 104,50 114,74 118,74 108,50 15 e8
poly linen_cart_open_inside 118,76 166,76 162,100 120,100 0
poly linen_cart_open_sheets 122,86 160,86 158,98 124,98 7
rect linen_cart_open_wheel_fl 118,112,4,6 8 e0
rect linen_cart_open_wheel_fr 158,112,4,6 8 e0
rect linen_cart_open_wheel_bl 126,110,3,5 0
rect linen_cart_open_wheel_br 150,110,3,5 0`,
    cycles: [],
    loops: [],
    overlays: [{ object: "cassette_tape", at: [144, 60] }, { object: "crowbar", at: [88, 106] }]
  },
  snack_bar: {
    version: 1,
    shot: "pinklobby; a shuttered concession stand with dead soda fountains; {soda cooler}, {punch bowl}; moves: nothing",
    draw: `rect bg 0,0,320,136 0
rect wall_back 0,0,320,86 fade:6,0/160,0/160,86
rect tile_band 0,38,320,16 mix:13,6@0.4
line tile_grid_h1 0,46 320,46 c6
line tile_grid_h2 0,54 320,54 c6
rect menu_board 110,8,100,24 0 e6
rect menu_panel_l 114,11,44,18 8
rect menu_panel_r 162,11,44,18 8
line menu_stripe_1 118,15 150,15 c7
line menu_stripe_2 118,19 146,19 c7
line menu_stripe_3 118,23 140,23 c7
line menu_stripe_4 166,15 198,15 c7
line menu_stripe_5 166,19 194,19 c7
line menu_stripe_6 166,23 188,23 c7
poly arch_w 0,0 52,0 52,136 0,136 0
rect door_hall 0,16,44,120 fade:0,8/0,136/44,16
line arch_frame 44,0 44,136 c6
line arch_inner 52,0 52,136 c0
rect floor 44,86,276,50 fade:8,0/160,86/160,136
line floor_seam1 44,104 320,104 c0
line floor_seam2 44,120 320,120 c0
rect shelf_back 224,32,76,4 6
rect syrup_jug1 230,22,10,10 5 e0
rect syrup_jug2 244,20,12,12 8 e0
rect syrup_jug3 260,24,8,8 13 e0
rect syrup_jug4 272,22,10,10 6 e0
rect syrup_jug5 286,25,8,7 8 e0
rect fountain_base 118,48,40,26 8 e0
rect fountain_top 116,42,44,6 7 e0
rect fountain_nozzle1 122,58,4,8 0
rect fountain_nozzle2 130,58,4,8 0
rect fountain_nozzle3 138,58,4,8 0
rect fountain_nozzle4 146,58,4,8 0
rect fountain_lever1 123,66,2,4 14
rect fountain_lever2 131,66,2,4 14
rect fountain_lever3 139,66,2,4 14
rect fountain_lever4 147,66,2,4 14
rect fountain_drain 120,70,36,4 0
rect counter_back 76,74,244,12 6 e0
rect counter_front 76,86,244,50 fade:13,6/200,86/200,136 e0
rect counter_shadow 76,86,244,4 mix:,0@0.6
rect counter_trim 74,72,246,4 7 e0
rect counter_side 70,72,6,64 8 e0
rect cooler_bay 90,88,72,44 0
rect soda_cooler 92,94,68,36 8 e0
rect soda_cooler_lid 90,90,72,6 7 e0
rect soda_cooler_handle 120,96,12,3 14
line soda_cooler_seam 92,110 160,110 c0
rect soda_cooler_open 92,98,68,32 8 e0
poly soda_cooler_open_lid 90,74 162,74 160,94 92,94 7 e0
rect soda_cooler_open_dark 94,98,64,10 0
rect soda_cooler_open_inner 96,108,60,20 mix:8,0@0.5
line soda_cooler_open_lip 92,96 160,96 c14
rect punch_bowl_shadow 200,72,38,4 mix:,0@0.7
ellipse punch_bowl 218,62,16,11 mix:7,13@0.3 e15
ellipse punch_bowl_rim 218,54,15,4 15
ellipse punch_bowl_inner 218,55,13,3 5
ellipse punch_bowl_liquid 218,63,12,6 5
poly punch_bowl_base 212,72 224,72 222,74 214,74 7 e0
line punch_bowl_glint 208,58 212,66 c15
dots punch_bowl_sparkle 226,60 216,56 c14
rect wire_rack 176,50,36,22 mix:8,0@0.5 e0
line rack_bar1 176,57 212,57 c8
line rack_bar2 176,64 212,64 c8
line rack_leg1 180,50 180,72 c8
line rack_leg2 208,50 208,72 c8
rect cup_stack1 182,52,8,18 7
rect cup_stack2 192,54,8,16 7
rect cup_stack3 202,58,8,12 7
rect straw_box 264,60,10,12 13 e0
line straw_b1 266,54 266,60 c14
line straw_b2 268,53 268,60 c14
line straw_b3 270,55 270,60 c14
rect napk_disp 280,62,14,10 7 e0
rect napk_slot 284,65,6,3 15`,
    cycles: [],
    loops: [],
    overlays: [{ object: "block_of_ice", at: [118, 102] }]
  },
  poolside: {
    version: 1,
    shot: "neon; the wide concrete deck of a dry municipal pool at night, lit by strings of fairy lights; {padlocked door}, {drain gate}, {dj booth}, {prom king}; moves: fairy lights",
    draw: `rect sky 0,0,320,50 1
rect wall_back 0,20,320,38 fade:1,0/160,20/160,58
poly shed_wall 110,12 186,12 186,58 110,58 8 e0
poly shed_roof 106,12 148,4 190,12 8 e0
rect padlocked_door 136,24,24,34 6 e0
line padlocked_door_frame 135,24 135,58 c0
line padlocked_door_frame_r 160,24 160,58 c0
line padlocked_door_top 135,24 160,24 c0
rect padlocked_door_hasp 146,38,4,6 8
dots padlocked_door_lock 147,42 148,42 c14
rect padlocked_door_open 136,24,24,34 0
poly padlocked_door_open_leaf 136,24 126,20 126,54 136,58 6 e0
rect apron 0,58,320,78 fade:8,0/160,58/160,136
poly basin 30,76 290,76 320,136 0,136 0
poly basin_wall_l 0,136 30,76 46,76 30,136 8
poly basin_floor 30,136 46,76 274,76 290,136 mix:1,0@0.5
poly basin_wall_r 274,76 290,76 320,136 290,136 8
line pool_edge 0,76 320,76 c7
line pool_tile 0,78 320,78 c3
poly drain_gate 54,82 82,82 86,104 50,104 mix:8,0@0.5 e0
line drain_gate_b1 58,82 56,104 c0
line drain_gate_b2 66,82 66,104 c0
line drain_gate_b3 74,82 76,104 c0
line drain_gate_cross 52,92 84,92 c0
poly drain_gate_open 54,82 82,82 86,104 50,104 0
poly drain_gate_open_bars 54,82 82,82 86,66 58,66 mix:8,0@0.5 e0
rect dj_booth_table 210,64,42,18 8 e0
poly dj_booth_skirt 210,68 252,68 254,88 208,88 5 e0
rect dj_booth_deck 214,60,14,4 7 e0
rect dj_booth_deck_r 234,60,14,4 7 e0
line dj_booth_pole_l 206,42 206,88 c0
line dj_booth_pole_r 256,42 256,88 c0
line dj_booth_truss 206,42 256,42 c0
ellipse dj_booth_head 228,52,3,4 12
poly dj_booth_body 224,56 232,56 234,68 222,68 13
line fairy_wire_1 0,30 110,40 c0
line fairy_wire_2 186,40 320,28 c0
line fairy_wire_basin 46,72 274,72 c0
dots fairy_lights_a 20,33 60,37 100,39 200,38 240,35 280,31 80,72 160,72 240,72 c15
dots fairy_lights_b 40,35 80,38 220,37 260,33 300,29 120,72 200,72 c11
dots fairy_lights_c 10,31 50,36 90,39 210,38 250,34 290,30 100,72 180,72 260,72 c13
ellipse prom_king_head 178,74,3,4 12
poly prom_king_crown 176,71 180,71 181,69 179,70 178,69 177,70 175,69 14
poly prom_king_body 174,78 182,78 184,98 172,98 11 e0
poly prom_king_legs 174,98 178,98 177,112 173,112 0
poly prom_king_legs_r 178,98 182,98 183,112 179,112 0
poly prom_king_sash 175,79 178,78 183,95 180,96 13
ellipse prom_king_shadow 178,112,10,3 mix:,0@0.7`,
    cycles: [
      {
        name: "twinkle_fairy_lights",
        areas: ["fairy_lights_a", "fairy_lights_b", "fairy_lights_c"],
        colors: [15, 11, 13],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: [],
    overlays: []
  },
  deep_end: {
    version: 1,
    shot: "neon; the deep end of an empty concrete pool with dancing silhouettes and a boombox on the ladder ledge; {tape deck}; moves: rotating spotlight beams",
    draw: `rect sky 0,0,320,40 fade:1,0/160,0/160,40
poly back_wall 0,20 320,20 320,85 0,85 fade:8,0/160,20/160,85
poly pool_slope_l 0,20 60,65 0,135 mix:1,0@0.6 e0
poly pool_slope_r 320,20 260,65 320,135 mix:1,0@0.6 e0
poly floor 0,85 320,85 320,135 0,135 fade:1,0/160,85/160,135
line tile_grid_1 0,95 320,95 c8
line tile_grid_2 0,110 320,110 c8
line tile_grid_3 0,125 320,125 c0
line depth_line 20,45 300,45 c1
rect drain 150,115,20,10 0 e8
line drain_bars 152,118 168,118 c8
line drain_bars_2 152,122 168,122 c8
poly beam_c 160,0 120,135 200,135 mix:,13@0.3
poly beam_l 40,0 80,135 150,135 mix:,11@0.2
poly beam_r 280,0 170,135 240,135 mix:,5@0.3
ellipse pool_light 160,120,45,12 mix:,13@0.4
rect ladder_rail_l 275,15,2,75 7
rect ladder_rail_r 287,15,2,75 7
rect rung_1 275,30,14,2 15
rect rung_2 275,45,14,2 15
rect rung_3 275,60,14,2 15
rect rung_4 275,75,14,2 15
poly dancer_1_body 95,82 105,82 108,112 92,112 0
ellipse dancer_1_head 100,75,4,5 0
poly dancer_1_arm_l 94,83 85,72 88,71 96,82 0
poly dancer_1_arm_r 106,83 115,75 118,78 108,86 0
poly dancer_2_body 118,85 128,85 132,114 115,114 0
ellipse dancer_2_head 124,78,4,5 0
poly dancer_2_arm 126,86 138,90 136,93 124,89 0
poly dancer_3_body 195,84 206,84 210,115 192,115 0
ellipse dancer_3_head 200,77,4,5 0
poly dancer_3_arm_l 194,85 184,74 187,72 197,84 0
poly dancer_3_arm_r 205,85 214,70 217,72 208,85 0
poly dancer_4_body 218,87 228,87 232,116 215,116 0
ellipse dancer_4_head 222,80,4,5 0
rect tape_deck 255,22,18,12 8 e0
rect tape_deck_handle 258,19,12,3 7 e0
ellipse tape_deck_spk_l 259,28,3,3 0
ellipse tape_deck_spk_r 269,28,3,3 0
rect tape_deck_door 263,26,4,5 7
dots tape_deck_led 264,23 c14
ellipse spot_glint_1 130,122,8,2 13
ellipse spot_glint_2 160,126,12,3 11
ellipse spot_glint_3 190,122,8,2 5`,
    cycles: [
      {
        name: "disco_lights",
        areas: ["spot_glint_1", "spot_glint_2", "spot_glint_3"],
        colors: [13, 11, 5],
        style: "rotate",
        sweep: true,
        ms: 400
      }
    ],
    loops: [],
    overlays: []
  },
  bleachers: {
    version: 1,
    shot: "arcade; high tiered metal bleachers overlooking the dim party basin with a {paper banner} tied to the front rail; {paper banner}; moves: glimmer on party streamers",
    draw: `rect bg 0,0,320,136 0
rect roof_glow 0,0,320,40 fade:1,0/160,0/160,40
poly hall_glow 30,30 290,30 320,90 0,90 fade:5,1/160,30/160,90
rect distant_floor 0,60,320,40 mix:1,0@0.6
line rafter_1 0,10 320,10 c0
line rafter_2 0,22 320,22 c0
line truss_1 20,0 40,22 c0
line truss_2 60,0 40,22 c0
line truss_3 80,0 100,22 c0
line truss_4 120,0 100,22 c0
line truss_5 140,0 160,22 c0
line truss_6 180,0 160,22 c0
line truss_7 200,0 220,22 c0
line truss_8 240,0 220,22 c0
line truss_9 260,0 280,22 c0
line truss_10 300,0 280,22 c0
ellipse mirror_ball 160,18,4,4 15
dots disco_dots 152,35 178,28 120,45 210,40 90,32 230,48 c11
rect bench_tier_4 0,38,320,10 mix:1,0@0.5 e0
line bench_lip_4 0,38 320,38 c9
rect bench_tier_3 0,48,320,14 mix:1,0@0.4 e0
line bench_lip_3 0,48 320,48 c9
rect bench_step_3 0,60,320,4 0
rect bench_tier_2 0,62,320,18 mix:1,8@0.3 e0
line bench_lip_2 0,62 320,62 c11
rect bench_riser_2 0,78,320,6 mix:1,0@0.7 e0
rect bench_tier_1 0,82,320,22 mix:1,8@0.5 e0
line bench_lip_1 0,82 320,82 c11
rect bench_riser_1 0,102,320,8 0
rect walkway 0,108,320,28 mix:1,0@0.8
line aisle_w 60,38 40,136 c0
line aisle_w_edge 61,38 41,136 c9
line post_l1 70,55 70,125 c0
line post_l2 120,55 120,125 c0
line post_l3 170,55 170,125 c0
line post_l4 220,55 220,125 c0
line post_l5 270,55 270,125 c0
line rail_top 40,78 320,78 c11
line rail_mid 40,94 320,94 c9
line rail_bot 40,110 320,110 c1
line streamer_1 72,78 80,95 76,114 c14
line streamer_2 118,78 125,92 122,118 c13
line streamer_3 172,78 166,96 170,120 c11
line streamer_4 218,78 226,98 222,122 c14
line streamer_5 268,78 274,96 270,116 c13
poly paper_banner 84,80 256,80 252,108 88,108 15 e0
poly paper_banner_shade 88,96 252,96 250,108 86,108 mix:15,9@0.4
line paper_banner_crease1 126,80 124,108 c9
line paper_banner_crease2 168,80 170,108 c9
line paper_banner_crease3 214,80 212,108 c9
line paper_banner_tie_l1 84,80 78,74 c14
line paper_banner_tie_l2 84,82 76,86 c14
line paper_banner_tie_r1 256,80 262,74 c14
line paper_banner_tie_r2 256,82 264,86 c14
line rail_front_highlight 40,77 320,77 c15
line exit_rail_w 40,78 10,136 c11
line exit_post_w 10,100 10,136 c0
dots sparkles 78,86 122,88 170,88 224,88 272,86 c11`,
    cycles: [
      {
        name: "streamer_glint",
        areas: ["sparkles"],
        colors: [15, 11, 9],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: [],
    overlays: []
  },
  chlorine_shed: {
    version: 1,
    shot: "eerie; interior of a corrugated chlorine shed with rusted shelving and toxic drums; {shed}, {shelf}, {drums}; moves: nothing",
    draw: `rect bg 0,0,320,136 0
rect back_wall 30,15,260,85 fade:2,0/160,15/160,100
line corrugate_1 50,15 50,100 c0
line corrugate_2 70,15 70,100 c0
line corrugate_3 90,15 90,100 c0
line corrugate_4 110,15 110,100 c0
line corrugate_5 130,15 130,100 c0
line corrugate_6 150,15 150,100 c0
line corrugate_7 170,15 170,100 c0
line corrugate_8 190,15 190,100 c0
line corrugate_9 210,15 210,100 c0
line corrugate_10 230,15 230,100 c0
line corrugate_11 250,15 250,100 c0
line corrugate_12 270,15 270,100 c0
rect floor 0,100,320,36 fade:8,0/160,135/160,100
poly left_wall 0,0 30,15 30,100 0,136 mix:2,0@0.7 e0
poly right_wall 320,0 290,15 290,100 320,136 mix:2,0@0.7 e0
line roof_beam 0,0 320,0 c8
line shed_beam_l 0,0 30,15 c8
line shed_beam_r 320,0 290,15 c8
line corner_l 30,15 30,100 c0
line corner_r 290,15 290,100 c0
line base_l 0,136 30,100 c0
line base_r 320,136 290,100 c0
line back_base 30,100 290,100 c0
poly beam_top 30,15 290,15 290,20 30,20 8 e0
rect skylight 135,16,50,10 5 e0
line skylight_glint 136,17 184,17 c13
rect drum1_shadow 50,96,28,8 mix:,0@0.7
poly drum1 52,70 76,70 76,102 52,102 10 e0
ellipse drum1_top 64,70,12,4 10 e0
ellipse drum1_rim 64,70,11,3 2
line drum1_rib1 52,80 76,80 c2
line drum1_rib2 52,90 76,90 c2
line drum1_hi 53,72 53,100 c13
rect drum2_shadow 76,102,24,7 mix:,0@0.7
poly drum2 78,82 98,82 98,107 78,107 2 e0
ellipse drum2_top 88,82,10,3 2 e0
line drum2_hi 79,83 79,105 c10
rect shelf_shadow 180,108,85,10 mix:,0@0.7
line shelf_post1 185,35 185,114 c8
line shelf_post2 260,35 260,114 c8
line shelf_post3 195,40 195,110 c0
line shelf_post4 250,40 250,110 c0
poly shelf_plank1 180,50 265,50 260,54 185,54 8 e0
poly shelf_plank2 180,72 265,72 260,76 185,76 8 e0
poly shelf_plank3 180,94 265,94 260,98 185,98 8 e0
poly shelf_plank4 180,112 265,112 260,116 185,116 8 e0
rect tub1 190,43,14,7 13 e0
rect tub2 208,41,18,9 5 e0
rect jug1 240,40,12,10 7 e0
rect box1 192,62,20,10 6 e0
rect jar1 220,64,8,8 10 e0
rect tub3 235,63,16,9 13 e0
rect crate1 190,83,26,11 6 e0
rect box2 222,85,15,9 6 e0
rect puddle 90,112,45,12 mix:10,0@0.5 e0
ellipse puddle_core 112,118,16,4 10
line puddle_shine 102,117 122,117 c13
rect pipe_v 38,15,6,85 8 e0
line pipe_hi 39,15 39,100 c7
rect pipe_joint 37,45,8,6 0
rect pipe_valve 45,46,7,4 5 e0
line pipe_h 38,47 20,41 c8
line stain1 140,26 142,50 c0
line stain2 200,20 198,35 c0
line stain3 80,22 81,40 c0
dots grit 45,110 70,120 160,125 240,128 270,118 150,108 c0`,
    cycles: [],
    loops: [],
    overlays: [{ object: "heavy_fuse", at: [238, 82] }]
  },
  pump_cellar: {
    version: 1,
    shot: "cellar; massive intake valves and conduits in a damp underground pump chamber; {valves}, {conduits}, {steps}; moves: water drips",
    draw: `rect bg 0,0,320,136 0
rect wall_back 30,20,260,75 fade:8,0/160,20/160,95
poly floor 0,90 320,90 320,136 0,136 fade:6,0/160,90/160,136
rect arch_w 0,35,45,65 0
poly arch_w_top 0,35 45,35 40,25 0,25 mix:8,0@0.5
rect arch_e 275,35,45,65 0
poly arch_e_top 275,35 320,35 320,25 280,25 mix:8,0@0.5
poly steps_up 130,20 190,20 200,90 120,90 0
rect step_1 130,22,60,8 8
rect step_2 128,30,64,8 mix:8,6@0.5
rect step_3 126,38,68,8 6
rect step_4 124,46,72,8 mix:6,0@0.3
rect step_5 122,54,76,8 6
rect step_6 120,62,80,8 mix:6,0@0.5
rect step_7 118,70,84,8 8
line step_edges 130,22 190,22 128,30 192,30 126,38 194,38 124,46 196,46 122,54 198,54 120,62 200,62 c14
rect lamp_glow 150,5,20,12 mix:,14@0.4
ellipse lamp_bulb 160,10,4,4 14
rect conduit_top1 0,10,320,8 8
rect conduit_top2 0,18,320,6 mix:8,0@0.5
line conduit_line1 0,10 320,10 c7
line conduit_line2 0,24 320,24 c0
rect conduit_drop_l 60,18,14,80 8
rect conduit_drop_r 246,18,14,80 8
line conduit_dl_edge 60,18 60,98 c7
line conduit_dr_edge 246,18 246,98 c7
rect valve_base_l 70,70,40,45 8 e0
poly valve_body_l 75,50 105,50 115,70 65,70 mix:8,6@0.4 e0
rect valve_pipe_l 85,30,10,20 8 e0
ellipse valve_wheel_l 90,28,16,5 4 e14
ellipse valve_hub_l 90,28,4,2 14
rect valve_flange_l1 72,68,36,4 7
rect valve_flange_l2 72,112,36,4 7
rect valve_base_r 210,70,40,45 8 e0
poly valve_body_r 215,50 245,50 255,70 205,70 mix:8,6@0.4 e0
rect valve_pipe_r 225,30,10,20 8 e0
ellipse valve_wheel_r 230,28,16,5 4 e14
ellipse valve_hub_r 230,28,4,2 14
rect valve_flange_r1 212,68,36,4 7
rect valve_flange_r2 212,112,36,4 7
ellipse puddle_l 80,122,28,8 mix:1,0@0.5
ellipse puddle_r 235,124,24,6 mix:1,0@0.5
ellipse puddle_m 160,115,18,5 mix:1,0@0.6
dots drip_glints 80,122 88,121 232,124 240,123 160,115 c9
line shadow_l 65,115 115,115 c0
line shadow_r 205,115 255,115 c0
line shadow_steps 116,90 204,90 c0`,
    cycles: [
      {
        name: "drips",
        areas: ["drip_glints"],
        colors: [9, 1, 0],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: [],
    overlays: []
  },
  filter_vault: {
    version: 1,
    shot: "cellar; rows of tall sand filtration tanks with round pressure dials under overhead pipes; {tanks}, {dials}, {pipes}; moves: gauge glints",
    draw: `rect back_wall 0,0,320,136 0
rect stone_wall 0,16,320,68 fade:8,0/160,16/160,84
rect floor 0,84,320,52 fade:6,0/160,84/160,136
line floor_seam_1 0,102 320,102 c0
line floor_seam_2 0,118 320,118 c0
line floor_vert_1 60,84 40,136 c0
line floor_vert_2 140,84 120,136 c0
line floor_vert_3 220,84 200,136 c0
line floor_vert_4 290,84 270,136 c0
poly east_exit 280,32 312,24 312,96 280,92 0
poly east_door_frame 278,30 314,22 314,98 278,94 mix:8,0@0.5 e0
poly east_shadow 272,88 320,84 320,108 260,104 mix:0,6@0.3
rect pipe_main 0,12,320,8 8 e0
line pipe_highlight 0,13 320,13 c7
line pipe_lowlight 0,18 320,18 c0
rect pipe_sub 0,24,320,4 mix:8,0@0.5 e0
line pipe_drop_1 76,20 76,46 c8
line pipe_drop_2 160,20 160,46 c8
line pipe_drop_3 236,20 236,46 c8
line pipe_cross_1 76,44 110,44 c8
line pipe_cross_2 160,44 194,44 c8
line pipe_cross_3 236,44 260,44 c8
rect tank_1_shadow 32,100,48,16 mix:0,6@0.3
rect tank_2_shadow 116,100,48,16 mix:0,6@0.3
rect tank_3_shadow 192,100,48,16 mix:0,6@0.3
rect tank_base_1 36,96,40,10 6 e0
rect tank_base_2 120,96,40,10 6 e0
rect tank_base_3 196,96,40,10 6 e0
rect tank_body_1 38,36,36,60 fade:6,8/38,66/74,66 e0
rect tank_body_2 122,36,36,60 fade:6,8/122,66/158,66 e0
rect tank_body_3 198,36,36,60 fade:6,8/198,66/234,66 e0
ellipse tank_top_1 56,36,18,8 6 e0
ellipse tank_top_2 140,36,18,8 6 e0
ellipse tank_top_3 216,36,18,8 6 e0
line tank_rib_1a 38,52 74,52 c0
line tank_rib_1b 38,78 74,78 c0
line tank_rib_2a 122,52 158,52 c0
line tank_rib_2b 122,78 158,78 c0
line tank_rib_3a 198,52 234,52 c0
line tank_rib_3b 198,78 234,78 c0
line tank_shine_1 42,38 42,94 c14
line tank_shine_2 126,38 126,94 c14
line tank_shine_3 202,38 202,94 c14
rect valve_stem_1 54,26,4,10 8 e0
rect valve_stem_2 138,26,4,10 8 e0
rect valve_stem_3 214,26,4,10 8 e0
ellipse valve_wheel_1 56,24,8,3 4 e0
ellipse valve_wheel_2 140,24,8,3 4 e0
ellipse valve_wheel_3 216,24,8,3 4 e0
rect dial_pipe_1 68,58,10,4 8 e0
rect dial_pipe_2 152,58,10,4 8 e0
rect dial_pipe_3 228,58,10,4 8 e0
ellipse dial_case_1 82,60,7,7 8 e0
ellipse dial_face_1 82,60,5,5 14 e0
ellipse dial_case_2 166,60,7,7 8 e0
ellipse dial_face_2 166,60,5,5 14 e0
ellipse dial_case_3 242,60,7,7 8 e0
ellipse dial_face_3 242,60,5,5 14 e0
line dial_needle_1 82,60 84,58 c4
line dial_needle_2 166,60 167,58 c4
line dial_needle_3 242,60 241,58 c4
dots dial_glint_1 81,59 c15
dots dial_glint_2 165,59 c15
dots dial_glint_3 241,59 c15
rect drip_tray 98,110,24,8 mix:8,0@0.5 e0
ellipse puddle 104,116,12,4 mix:1,0@0.5`,
    cycles: [
      {
        name: "glints",
        areas: ["dial_glint_1", "dial_glint_2", "dial_glint_3"],
        colors: [15, 14, 7],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: [],
    overlays: [{ object: "pump_handle", at: [102, 106] }]
  },
  control_pit: {
    version: 1,
    shot: "cellar; cramped municipal sub-level with intake pipes; {diversion wheel}, {municipal switch}; moves: nothing",
    draw: `rect bg 0,0,320,136 0
rect wall_back 32,16,256,92 fade:8,0/160,16/160,108
poly arch_w 12,28 48,28 48,116 12,116 0
rect arch_w_jamb 48,28,6,88 8 e0
poly floor 0,108 320,108 320,136 0,136 mix:8,0@0.6
rect floor_lip 0,108,320,3 8
line pipe_top_a 0,12 320,12 c8
line pipe_top_a_hi 0,11 320,11 c7
line pipe_top_b 0,22 320,22 c6
line pipe_top_b_hi 0,21 320,21 c14
poly pipe_vert_left 70,0 82,0 82,108 70,108 8 e0
line pipe_vert_left_hi 73,0 73,108 c7
poly pipe_elbow_l 68,44 84,44 84,52 68,52 6 e0
ellipse bulb_glow_outer 160,34,52,32 mix:,14@0.15
ellipse bulb_glow_mid 160,34,28,18 mix:,14@0.3
ellipse bulb_glow_core 160,34,10,8 14
poly bulb_fixture 154,20 166,20 164,28 156,28 8 e0
line bulb_wire 160,12 160,20 c0
rect bulb_cage 156,28,8,10 mix:14,0@0.4 e0
rect intake_flange_wall 124,56,16,52 8 e0
poly intake_pipe_horiz 140,64 240,64 240,104 140,104 6 e0
rect intake_pipe_hi 140,66,100,5 14
rect intake_pipe_sh 140,94,100,10 mix:6,0@0.6
rect intake_flange_mid 186,58,14,52 8 e0
line intake_flange_bolts 193,62 193,106 c0
poly intake_pipe_bend 240,64 268,64 268,116 240,116 6 e0
line intake_pipe_bend_hi 240,66 264,66 c14
poly intake_pedestal 132,102 248,102 254,120 126,120 8 e0
line intake_pedestal_hi 130,103 250,103 c7
rect municipal_switch 96,48,24,38 8 e0
rect municipal_switch_face 98,50,20,34 mix:6,0@0.3
rect municipal_switch_plate 102,54,12,12 0
rect municipal_switch_light 106,58,4,4 4
poly municipal_switch_handle 118,60 128,52 130,55 120,63 14 e0
line municipal_switch_conduit 108,22 108,48 c8
line municipal_switch_conduit_hi 109,22 109,48 c7
ellipse diversion_wheel_shadow 192,86,28,18 mix:,0@0.7
ellipse diversion_wheel_rim_outer 192,80,26,26 6 e0
ellipse diversion_wheel_rim_inner 192,80,20,20 8 e0
ellipse diversion_wheel_hub 192,80,7,7 14 e0
rect diversion_wheel_spoke_h 168,78,48,4 6
rect diversion_wheel_spoke_v 190,56,4,48 6
line diversion_wheel_spoke_d1 176,64 208,96 c14
line diversion_wheel_spoke_d2 176,96 208,64 c6
ellipse diversion_wheel_rim_hi 192,79,25,25 mix:,14@0.4
rect floor_puddle 150,118,42,8 mix:1,0@0.5
ellipse floor_puddle_glint 164,121,12,3 mix:14,1@0.4
dots moisture_drips 76,54 148,42 220,38 254,78 c7`,
    cycles: [],
    loops: [],
    overlays: []
  }
};

export const endings = {
  divert_to_pool: {
    version: 1,
    shot: "cellar; silhouette leaning into the massive diversion wheel as water bursts through ruptured pipe joints; moves: spray leaks and water rush",
    draw: `rect bg 0,0,320,136 0
rect wall_back 20,10,280,116 fade:8,0/160,10/160,126
rect ceiling_pipe_top 0,0,320,18 mix:8,0@0.4 e0
line pipe_seam_1 0,18 320,18 c0
rect main_pipe_h 0,38,320,24 mix:8,6@0.4 e0
line pipe_h_glint 0,40 320,40 c7
line pipe_h_shadow 0,61 320,61 c0
rect pipe_v_left 40,0,26,136 mix:8,0@0.5 e0
rect pipe_v_mid 190,18,34,118 mix:6,8@0.3 e0
line pipe_v_mid_hi 192,18 192,136 c7
rect pipe_flange_1 186,48,42,6 8 e0
rect pipe_flange_2 186,88,42,6 8 e0
ellipse light_glow_outer 110,65,55,45 mix:,14@0.2
ellipse light_glow_mid 110,65,35,30 mix:,14@0.4
ellipse light_glow_core 110,65,18,14 14
rect bulb_cage 104,58,12,14 mix:0,14@0.5 e0
rect control_box 240,45,32,50 mix:6,0@0.5 e0
rect switch_lever 248,60,16,6 4 e0
line switch_handle 262,55 262,70 c14
poly shadow_wheel 130,50 170,50 185,125 115,125 mix:,0@0.7
poly shadow_person 70,85 140,85 160,136 60,136 mix:,0@0.7
rect floor 0,118,320,18 mix:8,0@0.7 e0
line floor_line 0,118 320,118 c8
rect water_floor 0,124,320,12 mix:1,9@0.4
line water_shimmer_1 30,126 100,126 c11
line water_shimmer_2 140,129 220,129 c9
line water_shimmer_3 240,127 300,127 c11
ellipse valve_back 158,68,26,26 0
ellipse valve_ring_outer 158,68,24,24 6 e0
ellipse valve_ring_inner 158,68,18,18 0
rect valve_hub 154,64,8,8 8 e0
line valve_spoke_1 158,44 158,92 c6
line valve_spoke_2 134,68 182,68 c6
line valve_spoke_3 141,51 175,85 c6
line valve_spoke_4 141,85 175,51 c6
line valve_rim_light 142,48 168,48 c14
line valve_rim_light_l 135,56 135,78 c14
poly body_torso 100,74 122,66 134,88 112,96 0
poly leg_left 108,94 120,92 104,130 94,128 0
poly leg_right 114,94 124,92 142,126 132,128 0
poly arm_left 118,68 142,56 146,62 122,76 0
poly arm_right 110,72 136,68 138,74 114,80 0
ellipse head 110,60,6,8 0
line suit_cuff_l 141,56 145,61 c7
line suit_cuff_r 135,68 138,73 c7
line person_edge_light 108,54 114,56 c14
line person_back_light 98,72 110,94 c14
line leg_light 102,118 106,128 c14
line spray_a 186,51 160,35 c11
line spray_b 228,51 250,38 c15
line spray_c 186,88 155,102 c9
line spray_d 228,88 265,108 c11
line spray_e 188,52 145,45 c15
line spray_f 226,90 270,115 c9
dots spray_drops 150,38 155,42 255,42 260,36 150,105 272,112 280,120 c11`,
    cycles: [
      {
        name: "water_rush",
        areas: ["water_shimmer_1", "water_shimmer_2", "water_shimmer_3"],
        colors: [1, 9, 11],
        style: "rotate",
        ms: 300
      },
      {
        name: "spray_burst",
        areas: ["spray_a", "spray_b", "spray_c", "spray_d", "spray_e", "spray_f"],
        colors: [15, 11, 9],
        style: "pingpong",
        scatter: true,
        ms: 320
      }
    ]
  },
  divert_to_town: {
    version: 1,
    shot: "cellar; silhouette pulling the giant water municipal switch in the damp control pit; moves: valve indicator lamp flickering",
    draw: `rect back_wall 0,0,320,136 fade:8,0/160,10/160,136
rect ceiling_pipe_top 0,8,320,12 8 e0
line pipe_highlight_1 0,10 320,10 c7
rect ceiling_pipe_2 0,22,320,8 mix:8,0@0.5 e0
rect vert_pipe_left 28,0,16,136 8 e0
line vert_pipe_hi 32,0 32,136 c7
rect vert_pipe_right 282,0,14,136 8 e0
line vert_pipe_r_hi 286,0 286,136 c7
rect floor 0,112,320,24 mix:8,0@0.7 e0
line floor_line 0,112 320,112 c8
rect concrete_base 100,50,120,68 8 e0
rect concrete_face 104,54,112,60 mix:6,0@0.5
ellipse lamp_glow_outer 160,34,38,24 mix:,14@0.2
ellipse lamp_glow_inner 160,34,18,12 mix:,14@0.4
rect lamp_housing 154,28,12,8 6 e0
rect lamp_bulb 157,32,6,5 14
poly switch_box 116,58 152,58 152,106 116,106 6 e0
rect switch_face 120,62,28,40 0
line switch_groove 134,66 134,98 c8
poly wheel_hub 184,72 208,72 208,96 184,96 8 e0
ellipse wheel_outer 196,84,22,22 0 e4
ellipse wheel_inner 196,84,14,14 8 e4
line spoke_v 196,62 196,106 c4
line spoke_h 174,84 218,84 c4
poly switch_lever 134,70 120,96 124,98 138,72 14 e0
rect switch_handle 116,94,10,7 4 e0
rect pressure_gauge 122,42,16,16 7 e0
ellipse gauge_glass 130,50,6,6 15 e0
line gauge_needle 130,50 133,47 c4
poly person_legs 150,126 158,98 166,98 174,126 166,126 162,104 158,126 0
poly person_torso 142,76 162,72 164,100 148,102 0
poly person_arm_pull 122,94 144,78 148,82 126,98 0
poly person_arm_brace 158,80 184,82 184,86 158,86 0
ellipse person_head 150,66,6,7 0
poly person_hair 148,60 156,62 154,68 146,67 0
line water_trickle_1 38,30 38,112 c1
line water_trickle_2 280,45 280,112 c1
line puddle_1 20,124 54,124 c1
line puddle_2 110,128 170,128 c1
line puddle_3 260,122 300,122 c1
dots indicator_light 124,34 c12`,
    cycles: [
      {
        name: "warning_flicker",
        areas: ["indicator_light"],
        colors: [12, 14, 4],
        style: "flicker",
        ms: [400, 1200]
      }
    ]
  }
};

export const cover = {
  shot: "the dwarf composition; arcade palette; a silhouetted prom couple waltzing in the deep end of an empty municipal pool beneath towering diving boards and disco party lights; will they open the valve?; moves: disco party lights sparkle, mirrored glints pulse",
  draw: `rect frame_top 0,0,480,120 bg
rect frame_bottom 0,470,480,90 bg
rect bg_hall 0,120,480,350 fade:0,1/240,120/240,300
poly pool_back 40,240 440,240 400,320 80,320 mix:1,0@0.5 e0
poly pool_left 0,240 40,240 80,320 0,440 mix:1,8@0.7 e0
poly pool_right 480,240 440,240 400,320 480,440 mix:1,8@0.7 e0
rect pool_floor 80,320,320,140 fade:1,0/240,320/240,460 e0
line lane_1 140,320 120,460 c0
line lane_2 200,320 180,460 c0
line lane_3 240,320 240,460 c0
line lane_4 280,320 300,460 c0
line lane_5 340,320 360,460 c0
rect drain_grate 220,410,40,20 0 e1
line drain_bars 224,410 224,430 c8
line drain_bars2 232,410 232,430 c8
line drain_bars3 240,410 240,430 c8
line drain_bars4 248,410 248,430 c8
line drain_bars5 256,410 256,430 c8
rect tower_leg_l 120,130,8,110 0
rect tower_leg_r 140,130,8,110 0
rect tower_plat_low 100,180,60,6 0
poly tower_board_low 120,180 200,180 196,184 120,184 9 e0
rect tower_plat_high 110,130,50,6 0
poly tower_board_high 130,130 230,130 226,135 130,135 11 e0
line tower_rail 110,120 150,120 c0
line tower_rail_post 110,120 110,130 c0
line tower_rail_post2 150,120 150,130 c0
rect bleachers_r 380,180,100,60 mix:8,0@0.5 e0
rect bleachers_step1 390,200,90,10 0
rect bleachers_step2 410,220,70,10 0
rect banner_string 60,160,360,2 0
poly banner_flag1 100,162 115,185 130,162 5
poly banner_flag2 150,162 165,185 180,162 9
poly banner_flag3 200,162 215,185 230,162 14
poly banner_flag4 250,162 265,185 280,162 13
poly banner_flag5 300,162 315,185 330,162 11
poly banner_flag6 350,162 365,185 380,162 5
line disco_wire 240,120 240,150 c0
ellipse disco_ball 240,155,12,12 15 e0
ellipse disco_beam1 210,230,60,12 mix:,14@0.2
ellipse disco_beam2 270,280,80,16 mix:,11@0.2
ellipse disco_beam3 230,360,100,22 mix:,13@0.2
poly cast_shadow 210,380 270,380 280,390 200,390 mix:,0@0.7
poly dancer_dress 225,325 210,380 242,380 232,325 13 e0
ellipse dancer_torso 228,320,5,8 5 e0
ellipse dancer_head 228,308,4,5 0
poly dancer_arm_l 225,316 215,310 220,305 0
poly dancer_arm_r 232,316 244,320 246,326 0
poly partner_legs 240,340 236,380 244,380 248,340 0
poly partner_leg_r 248,340 252,380 260,380 252,340 0
poly partner_coat 238,315 258,315 254,346 236,346 0
ellipse partner_head 248,304,4,5 0
poly partner_crown 245,299 252,298 253,302 244,302 14
poly partner_arm_l 240,318 230,322 232,326 0
poly partner_arm_r 254,318 244,320 242,314 0
rect boombox 330,340,24,14 0 e8
ellipse speaker_l 335,347,4,4 8
ellipse speaker_r 349,347,4,4 8
rect cooler 120,350,26,16 9 e0
rect cooler_lid 118,347,30,4 15 e0
line pipe_h 0,140 100,140 c8
line pipe_v 80,140 80,240 c8
ellipse valve_wheel 80,190,10,10 4 e0
line valve_spoke1 72,190 88,190 c12
line valve_spoke2 80,182 80,198 c12
dots glint_floor 160,335 300,345 190,400 280,390 c11
dots glint_ball 238,153 242,156 241,152 c14
dots sparkles 180,210 290,200 150,270 320,290 210,310 c15`,
  cycles: [
    {
      name: "disco_lights",
      areas: ["disco_ball", "glint_ball"],
      colors: [15, 14, 11, 13],
      style: "pingpong",
      ms: 350
    },
    {
      name: "banner_pulse",
      areas: ["banner_flag3", "partner_crown"],
      colors: [14, 12, 14],
      style: "flicker",
      ms: [400, 800]
    }
  ],
  loops: [
    {
      name: "sparkle_orbit",
      at: [220, 140],
      style: "loop",
      ms: 250,
      frames: [
        ["....e...", "...e.e..", "....e...", "........"],
        ["........", "....f...", "...f.f..", "....f..."],
        ["........", "..b.....", ".b.b....", "..b....."],
        ["...d....", "..d.d...", "...d....", "........"]
      ]
    }
  ],
  titleAt: "top"
};

export const boxart = {
  shot: "the dwarf composition; neon palette; a silhouetted prom couple slow dancing inside the vast empty municipal pool basin under a glaring party spotlight; will they fill the pool or let the town thirst?",
  draw: `rect back_wall 0,0,480,130 fade:1,0/240,0/240,130
rect glass_roof 40,0,400,45 mix:5,1@0.6
line mullion_1 100,0 100,45 c0
line mullion_2 180,0 180,45 c0
line mullion_3 240,0 240,45 c0
line mullion_4 300,0 300,45 c0
line mullion_5 380,0 380,45 c0
line skylight_beam 0,45 480,45 c0
poly banner_strung 80,48 240,70 400,48 240,64 mix:13,5@0.5
line banner_wire 70,46 240,68 410,46 c0
rect bleachers_l 0,60,110,65 mix:8,0@0.5 e0
line bench_1 0,80 110,80 c13
line bench_2 0,100 110,100 c13
line bench_3 0,120 110,120 c13
rect bleachers_r 370,60,110,65 mix:8,0@0.5 e0
line bench_4 370,80 480,80 c13
line bench_5 370,100 480,100 c13
line bench_6 370,120 480,120 c13
rect pool_deck 0,125,480,20 1
line tile_edge 0,145 480,145 c11
poly deep_wall_l 0,145 90,195 90,304 0,304 mix:1,0@0.7 e0
poly deep_wall_r 480,145 390,195 390,304 480,304 mix:1,0@0.7 e0
poly basin_back 90,145 390,145 390,195 90,195 mix:3,1@0.5 e0
poly basin_floor 90,195 390,195 440,304 40,304 fade:1,0/240,195/240,304
line tile_grid_1 140,195 110,304 c0
line tile_grid_2 200,195 190,304 c0
line tile_grid_3 240,195 240,304 c0
line tile_grid_4 280,195 290,304 c0
line tile_grid_5 340,195 370,304 c0
line lane_1 190,195 180,304 c11
line lane_2 290,195 300,304 c11
poly ladder_l 94,140 102,140 102,210 94,210 0
line rung_1 94,155 102,155 c11
line rung_2 94,170 102,170 c11
line rung_3 94,185 102,185 c11
line rung_4 94,200 102,200 c11
poly spot_beam 240,40 160,304 320,304 mix:,13@0.25
ellipse spot_pool 240,260,70,26 mix:13,11@0.5
ellipse spot_core 240,260,48,16 mix:11,15@0.4
ellipse drain_grate 240,285,24,8 0 e1
line drain_bar_1 232,283 232,287 c8
line drain_bar_2 240,282 240,288 c8
line drain_bar_3 248,283 248,287 c8
ellipse couple_shadow 240,265,30,8 mix:,0@0.75
poly girl_dress 242,230 230,264 256,264 248,230 0
line dress_edge 230,264 256,264 c13
poly girl_torso 241,220 248,220 246,234 241,234 0
ellipse girl_head 244,213,4,5 0
line girl_arm 242,223 234,228 238,232 c0
poly boy_legs 230,242 242,242 240,265 233,265 0
poly boy_coat 228,218 239,218 241,244 227,244 0
ellipse boy_head 234,211,4,5 0
poly boy_crown 231,207 237,207 236,204 234,206 232,204 14
line boy_arm 237,222 245,226 243,235 c0
line boy_rim_l 228,218 227,244 233,265 c11
line girl_rim_r 248,220 256,264 c13
rect dj_booth 385,112,35,25 0
rect speaker_l 378,105,8,25 0 e1
ellipse speaker_cone 382,118,3,4 11
rect disco_ball_motor 239,45,2,12 0
ellipse disco_ball 240,60,7,7 15 e11
dots sparkles 180,90 300,105 210,140 280,150 150,220 330,210 c15`,
  titleAt: "bottom"
};

// The colour the cover and the box art stand on, as the world states it (BRIEF.md §7); a world that states none has none: the game measures it from the rooms.
export const bg = 8;
