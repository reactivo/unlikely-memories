// Pictures for "The Border at Night" (shared by the world's languages): one per room (11) and one per ending (2), as the world's AI drew them in the short notation
// (BRIEF.md §7); the poster of its page (cover) and its box art. Written by tools/world.mjs add from the hand-in.

export default {
  waiting_room: {
    version: 1,
    shot: "institution; bleak 1994 border waiting room with orange chairs bolted to the floor and a heavy {hall door} north; moves: fluorescent flicker",
    draw: `rect bg 0,0,320,136 8
rect ceiling 0,0,320,32 0
line ceil_seam1 0,16 320,16 c8
line ceil_seam2 0,32 320,32 c8
rect tube_base 110,8,100,5 8
rect fl_light 112,10,96,2 15
rect fl_glow 80,12,160,20 mix:15,8@0.5
rect wall_mid 0,33,320,47 7
rect wall_dark 0,80,320,12 8
line wall_trim 0,33 320,33 c0
line baseboard 0,91 320,91 c0
rect floor_band1 0,92,320,14 8
rect floor_band2 0,106,320,15 0
rect floor_band3 0,121,320,15 8
line floor_grid1 40,92 10,136 c0
line floor_grid2 100,92 80,136 c0
line floor_grid3 160,92 160,136 c0
line floor_grid4 220,92 240,136 c0
line floor_grid5 280,92 310,136 c0
line floor_h1 0,105 320,105 c0
line floor_h2 0,120 320,120 c0
rect hall_door_frame 126,26,68,66 0
rect hall_door 130,30,60,61 8 e0
rect hall_door_panel_top 136,36,48,22 7 e0
rect hall_door_panel_bot 136,63,48,24 7 e0
rect hall_door_window 148,40,24,14 mix:8,7@0.5
line hall_door_seam 160,30 160,91 c0
rect hall_door_knob 133,62,3,5 15
rect hall_door_plate 132,60,5,9 0
rect hall_door_open_dark 130,30,60,61 0
poly hall_door_open_slab 130,30 148,24 148,87 130,91 8 e0
rect hall_door_open_window 134,38,8,14 mix:8,0@0.5
rect ashtray_stand 276,68,8,24 0
rect ashtray_pole 279,72,2,20 8
rect ashtray_top 274,68,12,4 7 e0
rect ashtray_dish 276,69,8,2 0
rect ashtray_butt 279,69,2,1 15
rect chair_beam_l 34,98,76,4 0
rect chair_leg_l1 40,102,4,14 0
rect chair_leg_l2 102,102,4,14 0
rect chair_l1_back 32,74,16,18 6 e0
rect chair_l1_seat 32,92,18,6 14 e0
rect chair_l1_edge 32,96,18,3 6
rect chair_l2_back 54,74,16,18 6 e0
rect chair_l2_seat 54,92,18,6 14 e0
rect chair_l2_edge 54,96,18,3 6
rect chair_l3_back 76,74,16,18 6 e0
rect chair_l3_seat 76,92,18,6 14 e0
rect chair_l3_edge 76,96,18,3 6
rect chair_l4_back 98,74,16,18 6 e0
rect chair_l4_seat 98,92,18,6 14 e0
rect chair_l4_edge 98,96,18,3 6
rect chair_beam_r 210,98,76,4 0
rect chair_leg_r1 216,102,4,14 0
rect chair_leg_r2 278,102,4,14 0
rect chair_r1_back 208,74,16,18 6 e0
rect chair_r1_seat 208,92,18,6 14 e0
rect chair_r1_edge 208,96,18,3 6
rect chair_r2_back 230,74,16,18 6 e0
rect chair_r2_seat 230,92,18,6 14 e0
rect chair_r2_edge 230,96,18,3 6
rect chair_r3_back 252,74,16,18 6 e0
rect chair_r3_seat 252,92,18,6 14 e0
rect chair_r3_edge 252,96,18,3 6
rect vent_grill 28,42,28,12 8 e0
line vent_slot1 30,45 54,45 c0
line vent_slot2 30,48 54,48 c0
line vent_slot3 30,51 54,51 c0
rect notice_board 244,40,24,18 0
rect notice_paper 247,43,8,12 7
rect notice_photo 257,44,8,8 8
rect puddle 150,112,26,6 mix:0,8@0.5
line smear 154,114 168,114 c0`,
    cycles: [{ name: "tube_hum", areas: ["fl_light"], colors: [15, 7, 8], style: "flicker", ms: [450, 1800] }],
    overlays: [{ object: "radio", at: [78, 82] }, { object: "hairpin", at: [164, 118] }]
  },
  customs_hall: {
    version: 1,
    shot: "fog; cavernous hall under cracked skylights with deserted baggage counters; {skylights}, {counters}, {doors}; moves: nothing",
    draw: `rect sky_back 0,0,320,136 0
rect wall_far 20,16,280,68 8
rect wall_top 0,0,320,16 0
rect wall_left 0,16,34,120 0
rect wall_right 286,16,34,120 0
rect skylight_left 50,4,60,10 7 e0
rect skylight_mid 130,4,60,10 7 e0
rect skylight_right 210,4,60,10 7 e0
line sky_crack_1 65,4 72,13 c0
line sky_crack_2 155,4 162,11 170,8 c0
line sky_crack_3 235,5 240,12 c0
poly fog_beam_mid 130,14 190,14 210,84 110,84 mix:7,8@0.5
poly fog_beam_left 50,14 110,14 125,84 35,84 mix:7,8@0.5
poly fog_beam_right 210,14 270,14 285,84 195,84 mix:7,8@0.5
rect door_north_frame 138,36,44,48 0
rect door_north 141,39,38,45 7
poly north_plaza_fog 141,39 179,39 179,84 141,84 mix:7,15@0.5
line north_door_beam 141,39 141,84 c0
line north_door_beam_r 178,39 178,84 c0
line north_door_top 141,39 178,39 c0
rect door_west_frame 30,38,12,48 0
rect door_west 32,41,8,45 0
rect floor_band_3 34,84,252,14 8
rect floor_band_2 20,98,280,18 7
rect floor_band_1 0,116,320,20 8
line floor_seam_1 0,116 320,116 c0
line floor_seam_2 20,98 300,98 c0
line floor_seam_3 34,84 286,84 c0
line tile_grid_1 60,116 50,136 c0
line tile_grid_2 110,116 100,136 c0
line tile_grid_3 160,116 160,136 c0
line tile_grid_4 210,116 220,136 c0
line tile_grid_5 260,116 270,136 c0
rect pillar_far_l 88,16,12,68 0
rect pillar_far_r 220,16,12,68 0
rect beam_far 34,24,252,6 0
rect beam_vert_1 100,24,4,60 0
rect beam_vert_2 216,24,4,60 0
rect counter_back_l 58,74,46,12 0
rect counter_back_top_l 56,72,50,4 7
rect counter_back_r 216,74,46,12 0
rect counter_back_top_r 214,72,50,4 7
rect counter_mid_l 44,88,64,18 0
rect counter_mid_top_l 42,85,68,5 7
rect counter_mid_side_l 42,90,4,16 8
rect counter_mid_front_l 46,90,64,16 8
line counter_mid_edge_l 46,90 46,106 c0
rect counter_mid_r 212,88,64,18 0
rect counter_mid_top_r 210,85,68,5 7
rect counter_mid_side_r 274,90,4,16 8
rect counter_mid_front_r 210,90,64,16 8
line counter_mid_edge_r 274,90 274,106 c0
rect counter_front_l 20,104,88,28 0
rect counter_front_top_l 18,100,92,7 15
rect counter_front_side_l 18,107,8,25 7
rect counter_front_face_l 26,107,82,25 8
line front_panel_1 54,107 54,132 c0
line front_panel_2 82,107 82,132 c0
rect counter_front_r 212,104,88,28 0
rect counter_front_top_r 210,100,92,7 15
rect counter_front_side_r 294,107,8,25 7
rect counter_front_face_r 212,107,82,25 8
line front_panel_3 238,107 238,132 c0
line front_panel_4 266,107 266,132 c0
rect scale_stand 96,96,8,8 0
rect scale_tray 94,94,12,2 7
rect barrier_post_1 126,82,4,16 0
rect barrier_post_2 190,82,4,16 0
line barrier_tape 128,88 190,88 c7
rect lamp_bracket 160,20,2,8 0
rect lamp_shade 156,28,10,4 0
ellipse lamp_glow 161,33,4,2 14
rect drop_shadow_1 22,131,86,4 0
rect drop_shadow_2 212,131,88,4 0`,
    cycles: [],
    overlays: []
  },
  clerk_office: {
    version: 1,
    shot: "institution; a bleak 1994 border clerk office with metal desks, scattered papers, open doorway {guardhouse} north and {customs hall} east, with an open {logbook} on the wooden counter; moves: lamp_flicker",
    draw: `rect bg_wall 0,0,320,80 8
rect bg_wainscot 0,80,320,16 0
rect north_door_frame 128,16,64,80 0
rect north_doorway 132,20,56,76 8
rect north_corridor_floor 132,76,56,20 7
rect north_corridor_shadow 132,76,56,6 8
rect east_door_frame 272,20,48,96 0
rect east_doorway 276,24,44,92 8
rect east_corridor_floor 276,96,44,20 7
rect window_frame 40,20,48,44 0
rect window_pane 44,24,40,36 1
rect window_fog 44,40,40,20 mix:1,7@0.5
line window_mullion_v 64,24 64,60 c0
line window_mullion_h 44,42 84,42 c0
rect floor_base 0,96,320,40 7
line floor_seam_1 0,108 320,108 c8
line floor_seam_2 0,122 320,122 c8
line floor_line_1 70,96 60,136 c8
line floor_line_2 140,96 130,136 c8
line floor_line_3 210,96 200,136 c8
rect ceiling_fixture 144,4,32,4 0
rect fluorescent_tube 146,8,28,3 15
rect fixture_glow 136,8,48,2 7
rect desk_left 20,74,72,42 8
rect desk_left_top 18,72,76,4 7
rect desk_left_drawer1 24,80,30,12 0
rect desk_left_drawer1_f 25,81,28,10 8
rect desk_left_handle1 36,85,6,2 7
rect desk_left_drawer2 24,96,30,14 0
rect desk_left_drawer2_f 25,97,28,12 8
rect desk_left_handle2 36,102,6,2 7
rect desk_left_leg 86,76,4,38 0
rect papers_desk_1 30,70,14,3 15
rect papers_desk_2 48,69,16,4 7
rect stamp_pad 70,70,8,4 0
rect stamp_pad_inner 71,71,6,2 4
rect stamp_tool 66,66,4,6 8
rect cabinet_left 2,40,24,56 0
rect cabinet_left_body 3,41,22,54 8
line cabinet_split 14,41 14,95 c0
rect cabinet_h1 11,64,2,6 7
rect cabinet_h2 15,64,2,6 7
rect counter_front 88,86,160,50 0
rect counter_panel 90,88,156,48 8
rect counter_top 84,82,168,6 7
rect counter_edge 84,87,168,2 0
rect counter_wood_face 92,94,152,36 8
line wood_grain_1 96,104 240,104 c0
line wood_grain_2 96,118 240,118 c0
rect counter_shadow 88,132,160,4 0
rect logbook 140,78,36,10 0
poly logbook_pages_left 141,80 157,78 157,86 141,85 15
poly logbook_pages_right 158,78 174,80 174,85 158,86 15
line logbook_spine 157,78 157,87 c0
line logbook_line_l1 144,81 154,80 c8
line logbook_line_l2 144,83 154,82 c8
line logbook_line_r1 160,80 170,81 c8
line logbook_line_r2 160,82 170,83 c8
rect ledger_stack_1 100,77,22,6 0
rect ledger_stack_1_f 101,78,20,4 2
rect ledger_stack_2 102,74,18,4 0
rect ledger_stack_2_f 103,75,16,2 10
rect desk_lamp_base 220,80,12,3 0
line desk_lamp_neck 226,80 222,70 c0
rect desk_lamp_shade 216,66,12,6 2
ellipse desk_lamp_glow 222,73,8,4 15
poly counter_lamp_light 190,82 238,82 248,88 180,88 mix:15,7@0.5
rect calendar 214,32,18,22 0
rect calendar_sheet 216,34,14,18 15
rect calendar_red_top 216,34,14,5 4
rect calendar_grid 218,41,10,9 7`,
    cycles: [
      {
        name: "lamp_flicker",
        areas: ["fluorescent_tube", "fixture_glow"],
        colors: [15, 7],
        style: "flicker",
        ms: [600, 2400]
      }
    ],
    overlays: [{ object: "silver_coin", at: [184, 78] }]
  },
  gate_plaza: {
    version: 1,
    shot: "fog; the border barrier blocking the road north under towering searchlight towers; {striped barrier}, {switchbox}, {searchlights}, {woods}; moves: nothing",
    draw: `rect sky 0,0,320,50 8
rect fog_band_mid 0,38,320,16 7
rect fog_band_low 0,50,320,18 mix:7,8@0.5
poly woods_far_w 0,32 30,28 65,36 100,42 0,44 0
poly woods_far_e 220,40 260,30 295,26 320,33 320,44 220,44 0
poly woods_mid_w 0,36 18,30 42,34 68,46 0,46 8
poly woods_mid_e 250,44 280,32 304,36 320,40 320,48 250,48 8
line tower_l_leg1 32,15 20,80 c0
line tower_l_leg2 48,15 60,80 c0
line tower_l_brace1 29,28 51,28 c0
line tower_l_brace2 25,48 55,48 c0
line tower_l_brace3 22,68 58,68 c0
line tower_l_diag1 29,28 55,48 c8
line tower_l_diag2 51,28 25,48 c8
rect tower_l_top 30,10,20,6 0
rect searchlight_l 34,4,12,8 7 e0
ellipse light_face_l 40,8,4,3 15
line tower_r_leg1 272,15 260,80 c0
line tower_r_leg2 288,15 300,80 c0
line tower_r_brace1 269,28 291,28 c0
line tower_r_brace2 265,48 295,48 c0
line tower_r_brace3 262,68 298,68 c0
line tower_r_diag1 269,28 295,48 c8
line tower_r_diag2 291,28 265,48 c8
rect tower_r_top 270,10,20,6 0
rect searchlight_r 274,4,12,8 7 e0
ellipse light_face_r 280,8,4,3 15
rect ground_far 0,60,320,12 8
rect ground_mid 0,72,320,20 7
rect ground_fore 0,92,320,44 8
line asphalt_crack_1 80,105 110,112 c0
line asphalt_crack_2 105,110 120,118 c0
line asphalt_crack_3 210,98 235,106 c0
line road_border_l 70,60 40,136 c0
line road_border_r 250,60 280,136 c0
rect guardhouse_shil 0,55,35,45 0
rect customs_wall_r 285,55,35,45 0
rect striped_barrier_pivot 190,68,14,32 0
rect striped_barrier_pivot_top 188,64,18,5 7 e0
line striped_barrier_open 194,66 194,10 c15
rect striped_barrier_open_w1 193,12,4,8 15
rect striped_barrier_open_r1 193,20,4,8 4
rect striped_barrier_open_w2 193,28,4,8 15
rect striped_barrier_open_r2 193,36,4,8 4
rect striped_barrier_open_w3 193,44,4,8 15
rect striped_barrier_open_r3 193,52,4,8 4
rect striped_barrier_open_w4 193,60,4,6 15
rect striped_barrier_rest 78,75,8,24 0
rect striped_barrier 80,72,116,6 15 e0
rect striped_barrier_s1 90,72,10,6 4
rect striped_barrier_s2 110,72,10,6 4
rect striped_barrier_s3 130,72,10,6 4
rect striped_barrier_s4 150,72,10,6 4
rect striped_barrier_s5 170,72,10,6 4
line striped_barrier_weight 196,74 208,76 c0
rect switchbox_pole 146,84,4,32 0
rect switchbox 142,76,12,16 8 e0
rect switchbox_door 144,78,8,12 7
rect switchbox_lock 147,84,2,2 0
ellipse fog_cloud_1 70,88,28,6 mix:7,8@0.5
ellipse fog_cloud_2 220,110,36,8 mix:7,8@0.5
ellipse fog_cloud_3 150,66,22,4 mix:7,8@0.5
line curb_l 68,66 36,136 c7
line curb_r 252,66 284,136 c7`,
    cycles: [],
    overlays: [{ object: "fuse", at: [140, 108] }]
  },
  guardhouse: {
    version: 1,
    shot: "fog: interior of the tiny {guardhouse} booth with misty windows showing the dark woods and {gate plaza} outside, a cold {heater} under the shelf; moves: nothing",
    draw: `rect bg_fog 0,0,320,80 7
rect bg_woods_far 0,25,320,35 8
poly tree_1 20,60 28,20 36,60 0
poly tree_2 45,60 52,15 60,60 0
poly tree_3 90,60 100,10 110,60 0
poly tree_4 130,60 138,22 146,60 0
poly tree_5 170,60 180,18 190,60 0
poly tree_6 220,60 230,12 240,60 0
poly tree_7 270,60 282,25 292,60 0
rect ground_out 0,60,320,25 8
rect gate_barrier 210,50,110,4 15
rect gate_post 205,42,6,24 0
rect wall_top 0,0,320,18 8
line ceiling_edge 0,18 320,18 c0
rect wall_left 0,18,45,118 8
line wall_left_edge 45,18 45,136 c0
rect wall_right_door 265,18,55,118 8
line wall_right_edge 265,18 265,136 c0
rect doorway_east 275,25,45,111 0
rect win_mid_bg 46,19,218,63 mix:7,8@0.5
line mullion_1 115,19 115,82 c0
line mullion_2 185,19 185,82 c0
line win_sill_line 45,82 265,82 c0
rect shelf_top 45,82,220,6 7
rect shelf_face 45,88,220,4 8
line shelf_edge1 45,82 265,82 c15
line shelf_edge2 45,88 265,88 c0
line shelf_bottom 45,92 265,92 c0
rect wall_lower 45,92,220,44 8
line plank_1 45,102 265,102 c0
line plank_2 45,112 265,112 c0
line plank_3 45,122 265,122 c0
line plank_4 45,132 265,132 c0
rect floor_band_1 0,126,320,10 0
rect heater_shadow 125,122,56,4 0
rect heater_body 128,96,50,26 7 e0
rect heater_grille 133,101,40,16 8 e0
line heater_slit_1 136,104 170,104 c0
line heater_slit_2 136,107 170,107 c0
line heater_slit_3 136,110 170,110 c0
line heater_slit_4 136,113 170,113 c0
rect heater_knob 132,98,4,2 0
line heater_cord 178,118 195,124 c0
rect stool_seat 70,105,20,4 0
line stool_leg_1 72,109 70,128 c0
line stool_leg_2 88,109 90,128 c0
line stool_cross 71,118 89,118 c0
dots wall_rivets 48,22 48,40 48,60 262,22 262,40 262,60 c0
dots shelf_texture 60,84 95,85 140,84 175,85 220,84 c15`,
    cycles: [],
    overlays: [{ object: "fuse", at: [155, 72] }, { object: "bread_loaf", at: [80, 72] }]
  },
  locksmith_shop: {
    version: 1,
    shot: "lamplight: dim locksmith shop with hanging keys, an old {locksmith} behind a wooden counter, a doorway north into the workshop, and an exit west to the plaza; moves: lamp flicker",
    draw: `rect back_wall 0,0,320,80 0
rect floor_far 0,80,320,18 6
rect floor_mid 0,98,320,18 0
rect floor_near 0,116,320,20 6
line floor_planks 0,80 320,80 c8
line floor_planks_2 0,98 320,98 c8
line floor_planks_3 0,116 320,116 c8
poly exit_west 0,20 40,32 40,112 0,128 0
poly exit_west_jamb 40,32 44,34 44,110 40,112 8
rect doorway_north 210,24,46,72 0
rect door_frame_top 206,20,54,4 8
rect door_frame_l 206,24,4,72 8
rect door_frame_r 256,24,4,72 8
rect workshop_glow 214,40,38,56 1
rect workshop_bench 220,68,32,28 0
rect board_keys 70,24,116,42 6 e0
line shelf_rail_1 72,36 184,36 c0
line shelf_rail_2 72,50 184,50 c0
line shelf_rail_3 72,62 184,62 c0
dots keys_row_1 76,38 82,38 88,38 94,38 100,38 108,38 116,38 124,38 132,38 140,38 148,38 156,38 164,38 172,38 180,38 c14
dots keys_row_2 76,52 84,52 92,52 100,52 108,52 116,52 126,52 134,52 142,52 150,52 158,52 166,52 174,52 182,52 c14
dots keys_row_3 80,64 90,64 100,64 110,64 120,64 130,64 140,64 150,64 160,64 170,64 180,64 c14
rect lamp_bracket 126,10,4,14 8
rect lamp_housing 122,24,12,10 8
rect lamp_bulb 124,28,8,8 14
ellipse lamp_glow 128,40,48,22 mix:14,6@0.5
rect counter_top 60,84,130,8 14
rect counter_front 60,92,130,32 6 e0
line counter_plank_1 90,92 90,124 c0
line counter_plank_2 125,92 125,124 c0
line counter_plank_3 160,92 160,124 c0
rect counter_shadow 56,124,138,6 0
rect vise_base 68,76,12,8 8
rect vise_jaw 66,70,16,6 7
rect grinder_body 164,74,14,10 8
rect grinder_wheel 178,72,4,12 7
poly locksmith_body 118,52 142,52 146,84 114,84 4 e0
rect locksmith_apron 122,58,16,26 6 e0
ellipse locksmith_head 130,42,7,8 14 e0
rect locksmith_hair 124,36,12,6 7
rect locksmith_arm_l 112,56,6,24 4 e0
rect locksmith_arm_r 142,56,6,24 4 e0
rect locksmith_hands 124,80,12,4 14
rect mat 100,126,50,8 0`,
    cycles: [],
    overlays: [{ object: "silver_coin", at: [104, 82] }]
  },
  workshop: {
    version: 1,
    shot: "lamplight; rear locksmith workshop with heavy workbench; {cut file} on bench edge, vises, hanging key blanks, wooden shelves; moves: lamp_glow",
    draw: `rect wall_back 0,0,320,80 0
rect wall_mid 0,20,320,60 8
rect wall_lower 0,55,320,25 6
line wall_seam1 0,55 320,55 c0
rect pegboard 40,15,110,40 6 e0
line peg_grid1 42,23 148,23 c8
line peg_grid2 42,31 148,31 c8
line peg_grid3 42,39 148,39 c8
line peg_grid4 42,47 148,47 c8
dots pegs 48,23 60,23 72,23 84,23 96,23 108,23 120,23 132,23 144,23 48,31 60,31 72,31 84,31 96,31 108,31 120,31 132,31 144,31 48,39 60,39 72,39 84,39 96,39 108,39 120,39 132,39 144,39 c0
line blanks_row1 48,25 48,29 c14
line blanks_row2 60,25 60,30 c14
line blanks_row3 72,25 72,28 c7
line blanks_row4 84,25 84,30 c7
line blanks_row5 96,25 96,29 c14
line blanks_row6 108,25 108,28 c14
line blanks_row7 120,25 120,30 c7
line blanks_row8 132,25 132,28 c14
line blanks_row9 48,33 48,37 c7
line blanks_row10 60,33 60,38 c14
line blanks_row11 72,33 72,37 c14
line blanks_row12 84,33 84,36 c7
line blanks_row13 96,33 96,38 c14
line blanks_row14 108,33 108,37 c7
line blanks_row15 120,33 120,37 c14
rect shelf_r 170,18,105,6 6 e0
rect shelf_r_shad 170,24,105,3 0
rect shelf_r2 170,36,105,6 6 e0
rect shelf_r2_shad 170,42,105,3 0
rect can1 180,10,8,8 4 e0
rect can2 192,8,10,10 7 e0
rect can3 206,12,6,6 8 e0
rect box1 220,10,14,8 6 e0
rect jar1 240,9,8,9 9 e0
rect jar2 252,11,6,7 1 e0
rect box2 176,28,16,8 8 e0
rect box3 196,29,12,7 6 e0
rect machine_back 220,26,22,10 8 e0
rect machine_arm 226,22,4,4 7 e0
line wire_lamp 155,0 155,20 c0
rect lamp_hood 147,20,16,6 8 e0
poly lamp_cone 142,26 168,26 230,120 75,120 mix:14,6@0.5
ellipse lamp_bulb 155,26,4,2 14
rect floor_band1 0,80,320,15 0
rect floor_band2 0,95,320,15 8
rect floor_band3 0,110,320,26 6
line floor_seam1 0,95 320,95 c0
line floor_seam2 0,110 320,110 c0
rect bench_shad 48,112,216,14 0
rect bench_leg_fl 56,82,12,38 0
rect bench_leg_fr 236,82,12,38 0
rect bench_leg_bl 72,70,10,24 0
rect bench_leg_br 222,70,10,24 0
rect bench_shelf 64,102,176,4 6 e0
rect bench_body 50,66,204,18 6 e0
rect bench_top 44,60,216,8 14 e6
line bench_front 44,68 260,68 c0
line bench_top_edge 44,60 260,60 c15
rect bench_top_dark 44,61,30,7 6
rect bench_top_darkr 220,61,40,7 6
rect vise_base 68,54,14,6 8 e0
rect vise_jaw_l 66,46,6,10 7 e0
rect vise_jaw_r 74,48,5,8 8 e0
line vise_screw 64,52 82,52 c15
line vise_handle 63,49 63,56 c7
rect grinder_base 212,54,18,6 8 e0
rect grinder_motor 216,48,10,8 7 e0
ellipse grinder_wheel 214,51,3,7 8
ellipse grinder_wheel2 228,51,3,7 8
rect key_machine 140,54,28,6 7 e0
rect key_mach_arm 146,50,16,4 8 e0
rect cut_file 104,65,24,3 8 e0
rect cut_file_tang 100,66,4,1 0
rect cut_file_handle 88,65,12,3 6 e0
line cut_file_ridges 106,65 126,65 c7
line cut_file_highlight 104,65 127,65 c15
rect rag 174,62,14,5 4 e0
rect scrap_pile 128,63,8,4 7 e0
line junk_line 130,64 135,64 c15`,
    cycles: [{ name: "lamp_glow", areas: ["lamp_cone"], colors: [14, 6], style: "flicker", ms: [600, 2000] }],
    overlays: [{ object: "blank_key", at: [184, 58] }]
  },
  neutral_strip: {
    version: 1,
    shot: "fog; crushed gravel between tall chain-link and razor wire fences with a foreign guard booth in mist; the {booth}, the {fences}, the {gravel}, and a looming {shadow}; moves: fog glow",
    draw: `rect sky 0,0,320,50 8
rect fog_band 0,38,320,24 7
rect fog_glow 138,40,44,20 15
poly trees_w 0,10 40,18 70,38 0,44 0
poly trees_e 250,38 280,20 320,10 320,44 0
rect booth_body 142,34,36,28 8 e0
rect booth_roof 138,30,44,5 0
rect booth_win 148,38,24,12 mix:14,6@0.5 e0
line booth_win_div 160,38 160,50 c0
rect booth_door 144,50,10,12 0
rect booth_light 157,28,6,3 14
poly road_bg 128,52 192,52 230,135 90,135 8
poly road_mid 118,65 202,65 245,135 75,135 7
poly road_fg 100,88 220,88 270,135 50,135 8
dots gravel_fg 56,120 72,130 95,115 130,125 160,118 190,128 215,114 240,126 260,132 c15
dots gravel_mid 105,95 125,102 145,92 175,100 195,94 210,103 c7
dots gravel_far 132,70 148,74 165,68 182,72 c0
line fence_l_post1 40,24 40,135 c0
line fence_l_post2 68,34 68,135 c0
line fence_l_post3 92,44 92,135 c0
line fence_l_wire1 0,40 92,52 c8
line fence_l_wire2 0,65 92,72 c8
line fence_l_wire3 0,95 92,100 c0
line fence_l_wire4 0,125 92,128 c0
line fence_l_diag1 0,40 40,80 68,105 92,135 c8
line fence_l_diag2 40,45 68,80 92,105 c8
line fence_l_diag3 0,80 40,115 68,135 c8
line fence_l_top1 0,32 92,46 c0
line fence_l_barb 0,30 20,32 40,36 60,40 80,44 92,46 c7
line fence_r_post1 280,24 280,135 c0
line fence_r_post2 252,34 252,135 c0
line fence_r_post3 228,44 228,135 c0
line fence_r_wire1 320,40 228,52 c8
line fence_r_wire2 320,65 228,72 c8
line fence_r_wire3 320,95 228,100 c0
line fence_r_wire4 320,125 228,128 c0
line fence_r_diag1 320,40 280,80 252,105 228,135 c8
line fence_r_diag2 280,45 252,80 228,105 c8
line fence_r_diag3 320,80 280,115 252,135 c8
line fence_r_top1 320,32 228,46 c0
line fence_r_barb 320,30 300,32 280,36 260,40 240,44 228,46 c7
rect barrier_base 188,58,10,12 8 e0
line barrier_pole 136,62 190,62 c15
line barrier_stripe1 144,62 148,62 c4
line barrier_stripe2 158,62 162,62 c4
line barrier_stripe3 172,62 176,62 c4
poly mist_bank1 80,80 120,74 160,82 200,76 240,84 210,92 130,90 70,86 7
poly mist_bank2 110,105 160,98 210,106 180,112 130,110 8
poly gap_trees 0,44 32,46 40,85 0,90 0
poly shadow_body 24,42 34,42 38,72 32,84 18,84 20,68 0
ellipse shadow_head 28,34,5,7 0
poly shadow_arm 34,50 44,66 40,70 32,56 0`,
    cycles: [
      {
        name: "booth_flicker",
        areas: ["booth_light"],
        colors: [14, 6],
        style: "flicker",
        ms: [600, 1800]
      }
    ],
    overlays: [{ object: "bread_loaf", at: [120, 112] }]
  },
  wooded_verge: {
    version: 1,
    shot: "fog: birch trees and crushed perimeter fence at the edge of woods; {woods}, {birch}, {fence}, {trail}; moves: nothing",
    draw: `rect sky 0,0,320,50 8
rect fog_band 0,35,320,25 7
rect ground_far 0,60,320,20 8
rect ground_mid 0,80,320,28 0
rect ground_near 0,108,320,28 8
poly woods_far_l 0,25 35,10 70,30 90,15 120,40 140,20 150,60 0,60 0
poly woods_far_r 170,35 200,15 240,30 270,10 320,25 320,60 170,60 0
rect trail_path 140,55,35,81 7
poly trail_persp 152,55 165,55 190,136 120,136 8
line trail_groove 148,60 142,95 130,136 c0
line trail_groove_r 162,60 170,100 185,136 c0
poly birch_bg1 40,20 48,18 45,60 38,60 15
poly birch_bg2 85,15 91,15 90,65 83,65 15
poly birch_bg3 235,18 242,20 240,65 233,65 15
poly birch_bg4 275,12 282,12 280,60 274,60 15
rect birch_bark_bg1 42,32,5,2 0
rect birch_bark_bg2 86,40,4,2 0
rect birch_bark_bg3 237,35,4,2 0
rect birch_bark_bg4 276,28,5,2 0
poly birch_main_l 20,-5 34,-5 28,110 14,110 15 e0
poly birch_main_r 265,-5 280,-5 288,115 272,115 15 e0
poly birch_mid_l 75,5 87,5 82,95 70,95 15 e0
poly birch_mid_r 215,8 226,8 230,100 220,100 15 e0
rect mark_l1 22,20,8,3 0
rect mark_l2 19,45,10,4 0
rect mark_l3 25,65,7,3 0
rect mark_l4 18,85,11,3 0
rect mark_r1 270,18,9,3 0
rect mark_r2 273,42,11,4 0
rect mark_r3 268,70,8,3 0
rect mark_r4 275,92,10,3 0
rect mark_ml1 74,30,9,2 0
rect mark_ml2 73,58,7,3 0
rect mark_ml3 76,78,6,2 0
rect mark_mr1 218,25,7,3 0
rect mark_mr2 221,50,8,2 0
rect mark_mr3 223,75,7,3 0
poly fence_post_1 5,60 9,60 8,98 4,98 8 e0
poly fence_post_2 55,62 59,62 58,92 54,92 8 e0
poly fence_post_bent 105,75 125,92 122,95 102,78 8 e0
line wire_crush1 0,65 55,70 110,88 135,100 c7
line wire_crush2 0,75 55,78 108,92 135,105 c7
line wire_crush3 0,85 55,86 105,96 138,112 c7
poly fence_post_r1 200,82 225,94 223,97 198,85 8 e0
poly fence_post_r2 250,65 254,65 253,95 249,95 8 e0
poly fence_post_r3 300,60 304,60 304,95 300,95 8 e0
line wire_crush_r1 190,98 215,92 250,72 320,68 c7
line wire_crush_r2 192,106 218,98 250,80 320,78 c7
line wire_crush_r3 195,114 222,104 250,88 320,88 c7
poly fallen_limb_l 10,105 130,90 132,96 12,112 0
poly fallen_limb_branch 80,96 95,82 98,84 83,98 0
poly fallen_limb_r 175,98 245,86 247,91 177,103 0
poly fallen_limb_r2 210,92 230,80 233,82 213,94 0
poly undergrowth_l1 0,95 18,85 30,100 45,88 60,105 50,118 0,118 0
poly undergrowth_l2 40,105 55,95 75,110 90,92 110,112 95,125 35,125 0
poly undergrowth_r1 195,105 210,90 230,108 250,92 270,110 260,125 190,125 0
poly undergrowth_r2 250,100 270,85 290,102 310,88 320,105 320,125 245,125 0
poly fog_drift_1 10,70 50,65 85,72 120,68 100,78 40,80 7
poly fog_drift_2 200,66 240,62 280,70 315,65 290,75 225,76 7
rect gravel_edge 305,110,15,26 7
rect gravel_edge_mid 290,118,15,18 8
dots gravel_specks 295,122 302,116 312,126 316,112 308,130 c15
dots trail_stones 145,72 155,85 140,102 165,115 150,128 c7`,
    cycles: [],
    overlays: []
  },
  witch_clearing: {
    version: 1,
    shot: "fog; overgrown circular hollow in dead pine woods at night, mist clinging low; carved {stone altar} in center, weathered {bell cord} beside old iron well; moves: nothing",
    draw: `rect sky 0,0,320,48 8
poly pines_far_l 0,10 25,48 0,48 0
poly pines_far_1 20,4 38,48 10,48 0
poly pines_far_2 45,2 62,48 30,48 0
poly pines_far_3 70,8 88,48 55,48 0
poly pines_far_4 95,5 112,48 80,48 0
poly pines_far_r1 220,6 242,48 205,48 0
poly pines_far_r2 245,2 268,48 230,48 0
poly pines_far_r3 275,5 295,48 258,48 0
poly pines_far_r4 298,8 320,48 280,48 0
rect mist_back 0,44,320,12 7
rect ground_back 0,52,320,20 8
rect mist_mid 0,68,320,8 mix:7,8@0.5
rect ground_mid 0,74,320,26 8
rect mist_low 0,96,320,8 mix:7,0@0.5
rect ground_fore 0,102,320,34 0
poly elder_bush_l 0,38 35,32 50,48 55,75 30,90 0,92 0
poly elder_bush_r 265,34 300,30 320,38 320,95 285,90 260,70 0
poly elder_hi_l 10,42 28,38 42,50 35,68 12,65 8
poly elder_hi_r 275,40 295,36 312,45 305,68 280,62 8
line dead_branch_l 35,32 20,18 c0
line dead_branch_l2 45,40 55,22 c0
line dead_branch_r 280,34 295,16 c0
line dead_branch_r2 305,32 315,18 c0
line path_edge_l 120,135 142,102 c8
line path_edge_r 200,135 178,102 c8
poly grass_tuft_1 60,118 64,110 68,118 8
poly grass_tuft_2 85,125 88,116 93,125 8
poly grass_tuft_3 235,115 240,108 244,115 8
poly grass_tuft_4 255,122 258,114 262,122 8
ellipse well_base 82,90,22,8 0
ellipse well_rim_outer 82,82,20,7 8
ellipse well_rim_inner 82,82,17,5 0
rect well_body 62,82,40,8 8
line well_seam_1 72,82 72,90 c0
line well_seam_2 82,82 82,90 c0
line well_seam_3 92,82 92,90 c0
line well_post_l 66,82 66,54 c0
line well_post_r 98,82 98,54 c0
poly well_crossbeam 64,52 100,52 98,55 66,55 0
line well_roof_diag1 64,52 82,42 c8
line well_roof_diag2 100,52 82,42 c0
poly well_roof_fill 65,52 82,43 99,52 8
poly well_roof_cap 80,41 84,41 82,38 0
line well_axle 68,60 96,60 c8
rect well_spool 78,57,8,6 0
line well_rope 82,60 82,80 c7
rect bell_cord 105,52,2,36 7
rect bell_handle 104,88,4,5 15
rect bell_body 103,48,6,5 8
poly stone_altar_shadow 125,98 195,98 202,106 118,106 0
rect stone_altar_base 126,88,68,10 0
rect stone_altar_mid 130,76,60,12 8
rect stone_altar_top 122,68,76,8 7
rect stone_altar_top_hi 122,68,76,2 15
line stone_altar_crack 145,70 148,74 c0
line stone_altar_crack2 148,74 146,84 c0
poly stone_altar_carving1 155,78 160,84 150,84 0
poly stone_altar_carving2 165,78 170,84 160,84 0
line stone_altar_runeline 136,82 184,82 c0
line stone_altar_runeline2 136,86 184,86 c0
line stone_altar_vert1 138,80 138,88 c0
line stone_altar_vert2 172,80 172,88 c0
line stone_altar_vert3 182,80 182,88 c0
ellipse stone_altar_bowl 160,70,12,3 0
rect mist_curl_1 40,94,48,2 15
rect mist_curl_2 110,102,55,2 15
rect mist_curl_3 180,92,60,2 15
rect mist_curl_4 210,106,45,2 15`,
    cycles: [],
    overlays: [{ object: "salt_pouch", at: [152, 62] }]
  },
  far_checkpoint: {
    version: 1,
    shot: "fog: the wooden {booth} and lowered striped {barrier} on the foreign {road} slipping north into misty {woods}; moves: nothing",
    draw: `rect sky 0,0,320,48 8
rect fog_band 0,32,320,24 7
poly woods_back_l 0,48 30,12 60,40 80,18 110,48 110,56 0,56 0
poly woods_back_r 210,48 240,16 270,38 300,10 320,28 320,56 210,56 0
poly woods_mid_l 0,54 25,24 45,50 70,22 95,54 0,54 8
poly woods_mid_r 225,54 250,28 280,48 305,20 320,44 320,54 8
rect ground_far 0,54,320,12 8
rect ground_mid 0,66,320,22 0
rect ground_near 0,88,320,48 8
poly road_asphalt 130,54 180,54 220,136 90,136 0
poly road_shoulder_l 124,54 130,54 90,136 78,136 8
poly road_shoulder_r 180,54 186,54 232,136 220,136 8
line road_edge_l 130,54 90,136 c7
line road_edge_r 180,54 220,136 c7
line road_dash_1 155,56 155,62 c7
line road_dash_2 155,70 155,80 c7
line road_dash_3 155,92 155,108 c7
line road_dash_4 155,122 155,136 c7
rect forest_trunk_1 18,30,6,40 0
rect forest_trunk_2 42,26,8,46 0
rect forest_trunk_3 82,34,7,40 0
rect forest_trunk_4 235,32,6,42 0
rect forest_trunk_5 272,24,8,50 0
rect forest_trunk_6 304,30,7,44 0
poly mist_drift_1 20,62 140,58 110,68 10,70 mix:7,8@0.5
poly mist_drift_2 170,60 300,56 280,68 190,70 mix:7,8@0.5
rect booth_shadow 38,106,52,14 0
rect booth_base 42,98,44,10 8 e0
rect booth_wall 44,52,40,46 14 e0
rect booth_planks_shadow 44,52,4,46 6
line booth_p1 54,52 54,98 c6
line booth_p2 64,52 64,98 c6
line booth_p3 74,52 74,98 c6
rect booth_door 48,64,12,34 6 e0
rect booth_window 64,60,16,18 8 e0
rect booth_pane 66,62,12,14 mix:15,7@0.5
line booth_cross_h 66,69 77,69 c0
line booth_cross_v 72,62 72,75 c0
poly booth_roof 40,52 64,38 88,52 8 e0
poly booth_roof_rim 38,52 64,36 90,52 0
rect booth_eave 42,50,44,3 7
rect booth_lantern_base 70,52,4,4 0
rect booth_lantern_glass 70,56,4,4 14
rect booth_lantern_cap 69,55,6,2 0
rect gate_post_l 86,82,6,34 8 e0
rect gate_post_cap_l 85,80,8,3 7 e0
rect gate_post_r 214,84,6,32 8 e0
rect gate_post_cap_r 213,82,8,3 7 e0
rect gate_box 84,94,10,14 0 e8
poly gate_pivot 89,98 94,98 94,104 89,104 7
poly barrier_beam 90,98 216,92 216,97 90,103 15 e0
poly stripe_w1 98,98 106,97 104,102 96,103 4
poly stripe_w2 120,96 128,96 126,101 118,102 4
poly stripe_w3 142,95 150,95 148,100 140,101 4
poly stripe_w4 164,94 172,94 170,99 162,100 4
poly stripe_w5 186,93 194,93 192,98 184,99 4
poly stripe_w6 206,92 214,92 212,97 204,98 4
rect barrier_tip 214,92,2,5 0
rect sign_post 202,74,2,22 0
rect sign_plate 196,62,14,12 15 e0
rect sign_inner 198,64,10,8 4
rect verge_grass_l 74,112,14,18 0
rect verge_grass_r 224,116,16,14 0
dots weeds_l 76,110 82,114 86,111 c7
dots weeds_r 226,114 232,112 238,115 c7
line puddle_rim 106,122 134,122 c8
poly puddle_water 108,123 132,123 128,127 112,127 7
line puddle_refl 114,125 124,125 c15`,
    cycles: [],
    overlays: []
  }
};

export const endings = {
  escape_across_border: {
    version: 1,
    shot: "fog; traveler walks into the foggy northern road past the open yellow border booth towards distant village lights; moves: village lights flicker",
    draw: `rect sky 0,0,320,50 8
rect fog_band1 0,35,320,25 7
rect fog_band2 0,55,320,30 mix:7,8@0.5
poly hill_far 0,45 80,38 180,42 260,36 320,44 320,65 0,65 8
poly woods_l1 0,25 25,18 45,35 70,22 95,45 110,65 0,65 0
poly woods_l2 15,30 35,20 50,40 75,28 100,55 0,65 8
poly woods_r1 220,50 245,28 270,40 295,20 320,30 320,65 210,65 0
poly woods_r2 235,42 260,24 285,34 310,18 320,25 320,65 230,65 8
poly road 125,60 160,60 210,135 70,135 8
poly road_side_l 0,65 125,60 70,135 0,135 0
poly road_side_r 160,60 320,65 320,135 210,135 0
poly road_core 130,60 155,60 195,135 85,135 7
line road_edge_l 125,60 70,135 c8
line road_edge_r 160,60 210,135 c8
line road_center 142,65 142,75 c15
line road_center2 141,85 141,100 c15
line road_center3 140,112 140,132 c15
dots village_dim 138,52 144,53 149,51 152,54 c8
dots village_glow 140,52 142,53 147,52 150,53 c7
dots village_lights 141,52 143,53 148,52 151,53 c14
poly mist_drift1 110,58 175,56 160,62 120,63 15
poly mist_drift2 80,72 150,70 140,75 90,77 mix:7,15@0.5
poly mist_drift3 150,85 220,83 205,89 160,90 mix:7,8@0.5
poly mist_drift4 60,105 130,103 115,108 75,109 mix:7,15@0.5
rect booth_shadow 30,85,45,15 0
rect booth_body 35,45,34,48 14 e0
rect booth_side 25,48,10,45 6 e0
poly booth_roof 20,45 42,32 74,43 18,45 8 e0
poly booth_roof_rim 18,45 74,43 75,46 19,48 0
rect booth_window 43,53,18,16 7 e0
line booth_win_cross1 52,53 52,69 c0
line booth_win_cross2 43,61 61,61 c0
rect booth_door 42,72,20,21 6 e0
rect gate_post 75,70,6,32 8 e0
rect gate_pivot 73,73,10,8 0
line gate_open_arm 77,75 88,28 c15
line gate_open_stripe1 79,66 81,58 c4
line gate_open_stripe2 83,50 85,42 c4
line gate_open_stripe3 86,34 88,28 c4
rect post_far 185,62,4,14 8 e0
poly traveler_shadow 142,108 160,108 165,112 138,112 0
rect trav_leg_l 143,94,4,14 0
rect trav_leg_r 151,93,4,15 0
poly trav_coat 141,75 157,75 161,96 137,96 8 e0
poly trav_pack 143,72 155,72 156,84 142,84 0
ellipse trav_head 149,68,4,5 0
poly trav_hat 143,67 155,67 151,62 147,62 0
line trav_arm_r 157,78 161,88 c0
line trav_arm_l 141,78 138,88 c0
line wood_trunk1 10,25 10,65 c0
line wood_trunk2 230,35 230,65 c0
line wood_trunk3 290,20 290,65 c0
line wood_trunk4 312,28 312,65 c0`,
    cycles: [
      {
        name: "distant_lights",
        areas: ["village_lights"],
        colors: [14, 7],
        style: "flicker",
        ms: [400, 1800]
      }
    ]
  },
  banish_and_rule: {
    version: 1,
    shot: "fog; towering shadow disintegrates in blinding white fire on the gravel strip before the gate; moves: disintegrating flare",
    draw: `rect sky 0,0,320,45 8
rect fog_band_1 0,35,320,18 7
rect fog_band_2 0,50,320,15 15
rect ground_far 0,62,320,16 8
rect ground_mid 0,78,320,24 7
rect ground_near 0,102,320,34 8
line horizon_line 0,62 320,62 c0
poly wire_l_posts 20,40 24,40 24,115 20,115 0
poly wire_r_posts 296,40 300,40 300,115 296,115 0
line fence_wire_1 0,55 320,55 c8
line fence_wire_2 0,68 320,68 c8
line fence_wire_3 0,80 320,80 c0
line fence_wire_4 0,95 320,95 c0
line fence_wire_5 0,110 320,110 c0
poly coil_l1 15,50 30,52 15,65 0
poly coil_l2 15,65 30,68 15,82 0
poly coil_l3 15,82 30,85 15,102 0
poly coil_r1 290,50 305,52 290,65 0
poly coil_r2 290,65 305,68 290,82 0
poly coil_r3 290,82 305,85 290,102 0
rect barrier_post_l 85,58,6,48 0
rect barrier_post_r 235,58,6,48 0
poly gate_boom 86,72 236,70 236,74 86,76 15 e0
line boom_stripe_1 106,72 114,75 c0
line boom_stripe_2 136,71 144,74 c0
line boom_stripe_3 166,71 174,74 c0
line boom_stripe_4 196,70 204,73 c0
line boom_stripe_5 220,70 228,73 c0
rect bread_shadow 110,121,16,5 0
poly bread_loaf 111,118 123,117 125,121 110,122 7 e0
line bread_slash 114,119 120,119 c8
ellipse creature_cast_shadow 160,118,42,8 0
poly traveler_shadow 75,125 105,127 100,132 70,129 0
poly traveler_body 68,96 76,96 79,126 66,126 0
ellipse traveler_head 72,90,4,5 0
line traveler_arm 74,101 82,108 c0
poly shadow_base 142,106 178,106 172,118 148,118 0
poly shadow_torso 146,38 174,38 182,106 138,106 0
ellipse shadow_head 160,26,9,14 0
poly shadow_arm_l 146,42 128,68 134,70 148,52 0
poly shadow_arm_r 174,42 192,68 186,70 172,52 0
poly shadow_tendril_1 128,68 120,84 125,84 132,71 0
poly shadow_tendril_2 192,68 200,84 195,84 188,71 0
line shadow_wisp_1 154,16 150,8 c0
line shadow_wisp_2 165,16 170,9 c0
line shadow_wisp_3 160,14 160,6 c0
ellipse blast_core 160,68,18,32 15
ellipse blast_outer 160,68,28,44 mix:15,7@0.5
poly blast_spike_up 156,38 164,38 160,12 15
poly blast_spike_dn 154,98 166,98 160,122 15
poly blast_spike_l 134,64 134,72 108,68 15
poly blast_spike_r 186,64 186,72 212,68 15
dots fire_flares 152,48 168,52 144,78 176,82 160,94 c15
line gravel_crack_1 130,116 142,120 c0
line gravel_crack_2 178,119 192,116 c0
line gravel_crack_3 90,105 102,108 c8
line gravel_crack_4 216,106 230,108 c8
line gravel_crack_5 146,126 168,128 c7
dots gravel_stones 54,84 82,92 118,88 202,90 248,86 132,104 188,102 78,114 238,116 160,130 c0
dots ash_dust_1 146,60 172,62 140,88 180,90 152,108 168,110 c0
dots ash_dust_2 136,50 184,54 130,76 190,78 144,98 176,100 c8
dots ember_salt 150,66 170,68 158,54 162,82 155,92 c15`,
    cycles: [
      {
        name: "white_fire",
        areas: ["blast_spike_up", "blast_spike_dn", "blast_spike_l", "blast_spike_r", "fire_flares", "ember_salt"],
        colors: [15, 7],
        style: "flicker",
        ms: [400, 900]
      }
    ]
  }
};

export const cover = {
  shot: "the dwarf, fog palette: a small stranded traveler facing the locked striped border barrier and a looming forest shadow in 1994; moves: flickering guardhouse beacon and shadow eyes",
  draw: `rect mist_sky 0,120,480,80 7
rect mist_mid 0,200,480,70 8
rect ground_far 0,270,480,60 0
rect ground_near 0,330,480,139 8
poly woods_back_1 0,160 50,135 90,165 140,130 180,170 230,138 270,175 320,130 360,168 410,132 450,165 480,140 480,250 0,250 0
poly woods_back_2 20,180 70,150 110,185 170,145 220,190 280,150 340,192 400,155 460,190 480,170 480,265 0,265 0
rect guardhouse_body 90,210,70,80 0
poly guardhouse_roof 80,210 125,185 170,210 0
rect guard_win 105,225,24,20 mix:15,7@0.5 e0
line win_cross_v 117,225 117,245 c0
line win_cross_h 105,235 129,235 c0
rect guard_beacon_base 120,180,10,6 0
rect guard_beacon 122,174,6,6 14
rect pole_left 158,230,8,110 0
rect pole_right 370,245,8,95 0
poly gate_boom 140,265 390,270 390,278 140,273 15 e0
poly stripe_1 170,266 182,266 177,274 165,274 4
poly stripe_2 210,267 222,267 217,275 205,275 4
poly stripe_3 250,267 262,267 257,276 245,276 4
poly stripe_4 290,268 302,268 297,276 285,276 4
poly stripe_5 330,269 342,269 337,277 325,277 4
poly stripe_6 370,269 382,269 377,277 365,277 4
rect lock_box 154,265,14,18 0
rect lock_shackle 158,258,6,8 7 e0
line lock_keyhole 160,274 160,278 c8
rect road_mid 160,330,160,139 0
line road_edge_l 160,330 130,469 c7
line road_edge_r 320,330 350,469 c7
line road_line_1 238,340 242,340 243,365 237,365 c7
line road_line_2 237,385 243,385 244,415 236,415 c7
line road_line_3 236,435 244,435 245,468 235,468 c7
poly traveler_shadow 220,445 280,448 270,455 210,452 0
rect traveler_leg_l 226,420,5,28 0
rect traveler_leg_r 235,420,5,28 0
poly traveler_coat 220,370 246,370 250,422 218,422 0
rect traveler_arm_l 217,372,4,24 0
rect traveler_arm_r 246,372,5,22 0
ellipse traveler_head 233,360,6,7 0
ellipse traveler_hat 233,355,8,3 0
rect suitcase 250,394,10,14 0
line suitcase_handle 253,391 257,391 c7
poly shadow_body 310,130 325,124 336,134 330,265 306,265 0
poly shadow_arm_l 308,145 288,185 292,188 312,150 0
poly shadow_arm_r 332,145 350,195 345,198 328,152 0
dots shadow_eye_l 318,136 c15
dots shadow_eye_r 326,137 c15
rect ground_crack_1 170,360,20,1 7
rect ground_crack_2 280,390,25,1 7
rect ground_crack_3 185,425,30,1 7
rect verge_grass_1 140,335,12,4 0
rect verge_grass_2 335,342,15,4 0
rect verge_grass_3 120,380,18,5 0
rect verge_grass_4 350,395,16,5 0`,
  cycles: [{ name: "beacon_pulse", areas: ["guard_beacon"], colors: [14, 12, 4], style: "pingpong", ms: 400 }],
  loops: [
    {
      name: "eye_gleam",
      at: [317, 135],
      frames: [
        ["f.......f", "........."],
        ["7.......7", "........."],
        [".........", "........."],
        ["f.......f", "........."]
      ],
      style: "random",
      ms: 350
    }
  ],
  titleAt: "top"
};

export const boxart = {
  shot: "the dwarf, palette fog, stranded traveler facing the locked barrier and the towering woods shadow, will the gate open in time?",
  titleAt: "top",
  draw: `rect fog_bg 0,96,480,304 7
rect mist_mid 0,140,480,260 8
rect ground_far 0,220,480,180 0
rect ground_mid 0,260,480,140 8
rect road_band 160,260,160,140 7
rect road_near 140,320,200,80 8
poly woods_l1 0,110 90,110 130,240 0,240 8
poly woods_r1 350,110 480,110 480,240 370,240 8
poly tree_l1 30,98 50,160 10,240 0,240 0
poly tree_l2 80,105 105,170 70,250 50,250 0
poly tree_l3 120,115 135,175 110,250 95,250 0
poly tree_r1 430,98 410,160 450,240 480,240 0
poly tree_r2 380,105 355,170 390,250 410,250 0
poly tree_r3 340,115 325,175 350,250 365,250 0
poly bough_l1 45,130 90,120 48,135 0
poly bough_l2 75,145 120,135 78,150 0
poly bough_r1 415,130 370,120 412,135 0
poly bough_r2 385,145 340,135 382,150 0
rect shadow_torso 232,120,16,90 0
ellipse shadow_head 240,112,9,13 0
poly shadow_arm_l 232,130 210,175 214,177 234,136 0
poly shadow_arm_r 248,130 270,175 266,177 246,136 0
poly shadow_leg_l 234,205 228,260 234,260 238,205 0
poly shadow_leg_r 246,205 252,260 246,260 242,205 0
dots shadow_eyes 237,112 243,112 c15
rect booth_body 310,210,70,80 0
rect booth_roof 305,202,80,8 7
rect booth_win 322,222,30,26 mix:14,6@0.5
line booth_frame_v 337,222 337,247 c0
line booth_frame_h 322,235 351,235 c0
rect booth_door 360,230,16,60 8
ellipse booth_knob 362,260,2,2 15
rect post_l 140,245,14,55 0
rect post_r 290,250,12,50 0
rect lamp_pole 144,160,6,85 0
poly lamp_arm 144,165 175,155 175,160 148,170 0
rect lamp_head 170,157,14,6 7
poly lamp_cone 168,163 110,290 230,290 186,163 mix:15,7@0.5
poly barrier_arm 130,260 300,250 300,257 130,267 15
poly bar_red1 150,259 162,258 158,265 146,266 4
poly bar_red2 180,257 192,256 188,263 176,264 4
poly bar_red3 210,255 222,254 218,261 206,262 4
poly bar_red4 240,253 252,252 248,259 236,260 4
poly bar_red5 270,251 282,250 278,257 266,258 4
rect lock_box 195,255,16,14 0
ellipse lock_dial 203,262,3,3 15
rect curb_l 110,270,20,130 8
rect curb_r 330,270,20,130 8
line road_mark1 238,290 238,315 c15
line road_mark2 237,340 237,375 c15
ellipse trav_shadow 210,380,22,7 0
ellipse trav_head 206,312,6,7 0
poly trav_coat 198,322 216,322 222,365 192,365 0
line trav_rim 198,322 206,312 c7
rect trav_leg_l 198,365,6,15 0
rect trav_leg_r 210,365,6,15 0
rect trav_bag 218,334,8,14 6
line trav_strap 204,324 220,338 c0
line mist_line1 60,180 180,180 c7
line mist_line2 280,195 420,195 c7
line mist_line3 110,215 270,215 c7
line mist_line4 20,235 150,235 c7`
};

// The colour the cover and the box art stand on, as the world states it (BRIEF.md §7); a world that states none has none: the game measures it from the rooms.
export const bg = 8;
