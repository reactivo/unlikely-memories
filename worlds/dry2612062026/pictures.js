// Pictures for "The Dry Basin" (shared by the world's languages): one per room (18) and one per ending (2), as the world's AI drew them in the short notation
// (BRIEF.md §7); the poster of its page (cover) and its box art. Written by tools/world.mjs add from the hand-in.

export default {
  cellar: {
    version: 1,
    shot: "cellar; stone cellar with wedged wooden door north; {cellar door}, {wooden beam}; moves: nothing",
    draw: `rect bg 0,0,320,136 0
rect wall_back 40,10,240,86 fade:8,0/160,10/160,96
rect wall_left 0,0,40,136 fade:8,0/0,68/40,68
rect wall_right 280,0,40,136 fade:8,0/320,68/280,68
line wall_joint_l 40,0 40,96 c0
line wall_joint_r 280,0 280,96 c0
line floor_joint 40,96 280,96 c0
rect floor 40,96,240,40 fade:6,0/160,136/160,96
rect brick_l1 10,20,22,8 mix:8,0@0.4 e0
rect brick_l2 2,42,26,10 mix:8,0@0.5 e0
rect brick_l3 12,70,24,9 mix:8,0@0.3 e0
rect brick_l4 4,102,28,12 mix:8,0@0.6 e0
rect brick_r1 288,24,24,8 mix:8,0@0.4 e0
rect brick_r2 294,52,22,9 mix:8,0@0.5 e0
rect brick_r3 284,78,30,10 mix:8,0@0.3 e0
rect brick_r4 290,108,24,11 mix:8,0@0.6 e0
rect brick_b1 54,18,28,8 mix:8,0@0.5 e0
rect brick_b2 90,26,24,7 mix:8,0@0.6 e0
rect brick_b3 204,20,30,8 mix:8,0@0.5 e0
rect brick_b4 242,34,26,9 mix:8,0@0.6 e0
rect brick_b5 60,60,22,8 mix:8,0@0.4 e0
rect brick_b6 238,68,28,8 mix:8,0@0.4 e0
rect arch_outer 118,14,84,82 0
rect arch_inner 124,18,72,78 8
poly arch_top_l 118,14 134,14 124,24 118,24 0
poly arch_top_r 202,14 186,14 196,24 202,24 0
rect cellar_door_frame 126,20,68,76 6
rect cellar_door 130,24,60,72 mix:6,0@0.3
line cellar_door_plank1 145,24 145,96 c0
line cellar_door_plank2 160,24 160,96 c0
line cellar_door_plank3 175,24 175,96 c0
rect cellar_door_hinge_t 128,32,10,4 8
rect cellar_door_hinge_b 128,80,10,4 8
ellipse cellar_door_knob 184,62,2,2 14
poly shadow_beam 112,68 208,48 208,54 112,74 mix:,0@0.7
rect bracket_l 120,54,8,14 8
rect bracket_r 192,44,8,14 8
poly wooden_beam 110,58 210,40 210,50 110,68 6 e0
poly wooden_beam_top 110,58 210,40 209,38 109,56 14
line wooden_beam_grain 116,62 204,44 c0
rect pipe_v 264,0,6,96 mix:8,0@0.2
line pipe_v_hl 265,0 265,96 c7
rect pipe_joint 263,40,8,6 0
rect pipe_h 264,41,56,4 mix:8,0@0.3
rect crate_shadow 56,108,38,20 mix:,0@0.6
rect crate 54,92,36,26 6 e0
line crate_x1 54,92 90,118 c0
line crate_x2 54,118 90,92 c0
rect crate_top 54,90,36,3 14
rect crate2_shadow 224,106,42,22 mix:,0@0.6
rect crate2 226,98,38,22 6 e0
line crate2_div 245,98 245,120 c0
rect crate2_top 226,96,38,3 mix:6,14@0.4
ellipse dust_glow 160,70,60,30 mix:,14@0.1
dots dust1 140,50 178,42 152,78 168,88 132,64 186,66 c14
dots dust2 148,36 162,56 174,72 138,82 c7`,
    cycles: [],
    loops: [],
    overlays: [{ object: "radio", at: [62, 76] }, { object: "crowbar", at: [236, 82] }]
  },
  boiler_room: {
    version: 1,
    shot: "cellar; cold boiler room with heavy iron pipes and a dormant furnace; {furnace}, {pipes}, {archway}; moves: nothing",
    draw: `rect bg_wall 0,0,320,136 fade:8,0/160,0/160,120
rect back_arch 130,20,60,85 0
poly arch_top 130,20 160,8 190,20 190,30 160,18 130,30 mix:8,0@0.5 e0
rect alley_glow 136,30,48,75 fade:1,8/160,30/160,105
line brick_1 140,45 180,45 c0
line brick_2 136,60 184,60 c0
line brick_3 142,75 178,75 c0
line brick_4 138,90 182,90 c0
rect floor 0,105,320,31 fade:8,0/160,105/160,136
rect floor_edge 0,104,320,2 mix:6,0@0.5
poly floor_perspective_l 0,105 120,105 90,136 0,136 mix:8,0@0.7
poly floor_perspective_r 200,105 320,105 320,136 230,136 mix:8,0@0.7
rect furnace_base 40,55,75,55 mix:8,0@0.6 e0
poly furnace_dome 40,55 77,35 115,55 mix:8,0@0.4 e0
rect furnace_door 58,72,38,30 0 e8
poly door_hinge_1 56,76 58,76 58,80 56,80 6
poly door_hinge_2 56,92 58,92 58,96 56,96 6
rect door_latch 92,84,8,6 6 e0
rect grate_1 66,80,6,16 mix:0,8@0.5
rect grate_2 74,80,6,16 mix:0,8@0.5
rect grate_3 82,80,6,16 mix:0,8@0.5
rect ash_pit 55,103,45,7 0
rect pipe_stack 70,10,15,25 mix:8,0@0.5 e0
rect pipe_collar 67,18,21,4 8 e0
poly pipe_elbow_1 70,10 85,10 110,0 95,0 8
rect main_pipe_h 0,16,320,10 mix:8,0@0.5 e0
line pipe_h_highlight 0,18 320,18 c7
rect flange_1 35,14,6,14 8 e0
rect flange_2 115,14,6,14 8 e0
rect flange_3 210,14,6,14 8 e0
rect flange_4 285,14,6,14 8 e0
rect pipe_v1 220,16,12,89 mix:8,0@0.6 e0
line pipe_v1_hl 222,16 222,105 c7
rect pipe_v1_joint 218,50,16,6 8 e0
rect pipe_v2 260,16,10,89 mix:8,0@0.6 e0
line pipe_v2_hl 262,16 262,105 c7
rect pipe_v2_valve_stem 250,58,10,4 8 e0
ellipse pipe_v2_valve_wheel 248,60,4,8 4 e0
rect coal_pile 20,110,50,18 mix:0,8@0.3 e0
poly coal_pile_hump 25,112 40,105 60,110 65,116 22,116 0
rect south_jamb_l 0,30,20,106 mix:8,0@0.8 e0
rect south_jamb_r 300,30,20,106 mix:8,0@0.8 e0
poly arch_shadow 130,20 190,20 190,40 130,40 mix:,0@0.7
rect furnace_shadow 30,110,90,12 mix:,0@0.7`,
    cycles: [],
    loops: [],
    overlays: [{ object: "coal_shovel", at: [105, 110] }]
  },
  back_alley: {
    version: 1,
    shot: "dusk; dusty brick alleyway between shop backs with boiler room door and night sky above; {lane}, {walls}, {door}; moves: nothing",
    draw: `rect sky 0,0,320,50 fade:1,5/160,0/160,50
poly sky_cut 0,0 70,0 50,45 0,48 0
poly sky_cut2 250,0 320,0 320,48 270,45 0
rect wall_l 0,15,65,121 0
poly wall_l_face 0,20 60,35 60,110 0,120 mix:6,0@0.5 e0
line brick_l1 0,40 60,50 c8
line brick_l2 0,60 60,68 c8
line brick_l3 0,80 60,86 c8
line brick_l4 0,100 60,104 c8
rect wall_r 255,15,65,121 0
poly wall_r_face 260,35 320,20 320,120 260,110 mix:6,0@0.5 e0
line brick_r1 260,50 320,40 c8
line brick_r2 260,68 320,60 c8
line brick_r3 260,86 320,80 c8
line brick_r4 260,104 320,100 c8
rect wall_back 60,30,200,60 fade:6,0/160,30/160,90 e0
line roof_line 58,30 262,30 c0
rect cornice 58,28,204,4 8 e0
rect ground 0,85,320,51 fade:6,0/160,85/160,135
poly alley_floor 40,88 280,88 320,135 0,135 mix:6,0@0.3 e0
line lane_groove1 80,88 20,135 c0
line lane_groove2 240,88 300,135 c0
rect window_l 85,42,24,32 0 e8
rect window_l_glass 87,44,20,28 mix:1,0@0.7
line win_l_bar_v 97,42 97,74 c0
line win_l_bar_h 85,58 109,58 c0
rect window_r 211,42,24,32 0 e8
rect window_r_glass 213,44,20,28 mix:1,0@0.7
line win_r_bar_v 223,42 223,74 c0
line win_r_bar_h 211,58 235,58 c0
rect door_frame 138,52,44,48 0
rect door_recess 141,55,38,45 0
rect door_wood 143,57,34,43 mix:6,0@0.6 e8
rect door_panel_top 147,61,26,14 0
rect door_panel_bot 147,80,26,16 0
rect doorknob 171,78,3,3 14
rect lamp_bracket 158,42,4,6 8
poly lamp_shade 154,46 166,46 163,49 157,49 0
ellipse lamp_glow 160,53,18,12 mix:,14@0.2
ellipse lamp_core 160,50,3,3 14
rect pipe_v 72,30,4,65 8 e0
rect pipe_joint 71,60,6,4 0
rect crate_l 64,82,18,16 6 e0
rect crate_l_shadow 62,97,22,4 mix:,0@0.6
line crate_x 64,82 82,98 c0
rect barrel_r 242,78,14,20 6 e0
ellipse barrel_top 249,78,7,2 8
line barrel_band1 242,84 256,84 c0
line barrel_band2 242,92 256,92 c0
rect barrel_shadow 240,97,18,4 mix:,0@0.6
poly path_w 0,105 50,95 50,115 0,135 mix:6,0@0.8
poly path_e 320,105 270,95 270,115 320,135 mix:6,0@0.8
dots dust_pave 100,102 124,115 182,108 205,122 145,95 178,128 c8
dots sky_stars 120,12 185,8 210,18 140,22 c15`,
    cycles: [],
    loops: [],
    overlays: []
  },
  barbershop: {
    version: 1,
    shot: "eerie; shuttered barbershop with dusty mirrors, barber chair, and ghostly chill; {barber ghost}, {cash register}, {mirrors}, {chair}; moves: nothing",
    draw: `rect bg 0,0,320,136 0
rect wall_back 0,10,320,80 fade:2,0/160,10/160,80
rect floor 0,80,320,56 mix:8,0@0.6
line baseboard 0,80 320,80 c0
rect doorway_w 10,24,32,66 0 e8
poly doorway_w_trim 8,22 44,22 44,90 42,90 42,24 10,24 10,90 8,90 8
rect doorway_e 278,24,32,66 0 e8
poly doorway_e_trim 276,22 312,22 312,90 310,90 310,24 278,24 278,90 276,90 8
rect arch_n 140,20,40,60 0 e8
poly arch_n_top 136,18 184,18 184,24 136,24 8
rect shutter_l 6,28,14,58 mix:6,0@0.5 e0
line slat_l1 8,36 18,36 c0
line slat_l2 8,46 18,46 c0
line slat_l3 8,56 18,56 c0
line slat_l4 8,66 18,66 c0
line slat_l5 8,76 18,76 c0
rect shutter_r 300,28,14,58 mix:6,0@0.5 e0
line slat_r1 302,36 312,36 c0
line slat_r2 302,46 312,46 c0
line slat_r3 302,56 312,56 c0
line slat_r4 302,66 312,66 c0
line slat_r5 302,76 312,76 c0
rect mirror_frame_l 58,18,44,52 6 e0
rect mirror_glass_l 62,22,36,44 mix:10,2@0.5 e0
line mirror_dust_l1 64,28 88,52 c2
line mirror_dust_l2 72,24 94,46 c2
rect mirror_frame_r 218,18,44,52 6 e0
rect mirror_glass_r 222,22,36,44 mix:10,2@0.5 e0
line mirror_dust_r1 224,28 248,52 c2
line mirror_dust_r2 232,24 254,46 c2
rect shelf_l 52,68,56,12 6 e0
rect shelf_l_top 50,68,60,3 8
rect shelf_r 212,68,56,12 6 e0
rect shelf_r_top 210,68,60,3 8
poly bottle1 56,58 60,58 60,68 56,68 10 e0
poly bottle2 64,55 67,55 67,68 64,68 2 e0
poly cup_l 74,62 80,62 78,68 76,68 7 e0
poly chair_base_shadow 132,122 188,122 196,128 124,128 mix:,0@0.7
ellipse chair_base 160,120,22,5 8 e0
rect chair_piston 157,104,6,16 7 e0
rect chair_footrest 150,112,20,4 8 e0
line chair_foot_bar 160,112 160,120 c8
rect chair_seat 142,94,36,12 4 e0
rect chair_seat_cushion 144,92,32,4 mix:12,4@0.5
rect chair_back 146,62,28,32 4 e0
rect chair_headrest 152,52,16,10 4 e0
rect chair_arm_l 138,82,6,18 8 e0
rect chair_arm_r 176,82,6,18 8 e0
poly chair_shadow_body 148,64 172,64 172,94 148,94 mix:4,0@0.5
poly barber_ghost_aura 90,32 122,32 130,56 122,86 86,86 80,56 mix:10,2@0.4
ellipse barber_ghost_head 104,40,6,8 10
poly barber_ghost_body 96,48 112,48 116,74 92,74 10
poly barber_ghost_arm_l 94,50 88,64 92,66 98,54 10
poly barber_ghost_arm_r 110,50 120,62 116,66 108,54 10
poly barber_ghost_apron 98,52 110,52 112,74 96,74 mix:10,15@0.5
poly barber_ghost_wisps 92,74 116,74 122,84 112,80 104,86 96,80 88,84 10
rect cash_register 218,52,22,16 14 e0
poly cash_register_top 220,44 238,44 240,52 218,52 14 e0
rect cash_register_drawer 220,62,18,5 6 e0
dots cash_register_keys 222,54 226,54 230,54 234,54 222,57 226,57 230,57 234,57 c0
rect cash_register_open 218,52,22,16 14 e0
poly cash_register_open_top 220,44 238,44 240,52 218,52 14 e0
rect cash_register_open_drawer 218,62,22,8 0 e6
poly cash_register_open_lip 216,69 242,69 242,71 216,71 6
dots cash_register_open_keys 222,54 226,54 230,54 234,54 222,57 226,57 230,57 234,57 c0
rect floor_tiles 0,80,320,56 mix:0,8@0.3
line tile_d1 0,94 320,94 c0
line tile_d2 0,110 320,110 c0
line tile_d3 0,126 320,126 c0
line tile_v1 40,80 20,136 c0
line tile_v2 100,80 80,136 c0
line tile_v3 160,80 160,136 c0
line tile_v4 220,80 240,136 c0
line tile_v5 280,80 300,136 c0`,
    cycles: [],
    loops: [],
    overlays: [{ object: "brass_coin", at: [248, 64] }]
  },
  shaving_parlor: {
    version: 1,
    shot: "eerie; a marble wash counter with porcelain basins and a glass wall cabinet; {glass cabinet}, {barber journal}; moves: glints on mirror",
    draw: `rect backwall 0,0,320,80 fade:2,0/160,0/160,80
rect wainscot 0,60,320,22 mix:2,0@0.6 e0
line wainscot_trim 0,60 320,60 c10
rect floor 0,82,320,54 fade:0,2/160,135/160,82
rect mirror_frame 100,10,120,44 0
rect mirror_glass 103,13,114,38 mix:2,10@0.3 e10
line mirror_glint1 110,15 130,15 c15
line mirror_glint2 106,20 120,20 c10
rect counter_back 50,72,220,10 0
rect counter_top 48,74,224,14 10 e15
rect counter_front 48,88,224,24 mix:2,0@0.5 e0
rect basin1_rim 70,72,36,12 15 e0
ellipse basin1_bowl 88,77,15,4 7
ellipse basin1_drain 88,78,3,1 0
rect basin1_faucet 86,64,4,9 10 e0
rect basin2_rim 194,72,36,12 15 e0
ellipse basin2_bowl 212,77,15,4 7
ellipse basin2_drain 212,78,3,1 0
rect basin2_faucet 210,64,4,9 10 e0
rect glass_cabinet 135,16,50,34 0
rect glass_cabinet_pane 137,18,46,30 mix:2,10@0.2 e10
line glass_cabinet_shelf 138,33 182,33 c10
rect glass_cabinet_bottle1 144,24,6,9 5 e0
rect glass_cabinet_bottle2 154,22,5,11 10 e0
rect glass_cabinet_jar 165,26,8,7 13 e0
rect glass_cabinet_latch 138,32,3,3 15
rect glass_cabinet_open 135,16,50,34 0
rect glass_cabinet_open_interior 137,18,46,30 mix:2,0@0.7
line glass_cabinet_open_shelf 138,33 182,33 c2
rect glass_cabinet_open_bottle1 144,24,6,9 5 e0
rect glass_cabinet_open_bottle2 154,22,5,11 10 e0
rect glass_cabinet_open_jar 165,26,8,7 13 e0
poly glass_cabinet_open_door 135,16 122,12 122,52 135,50 mix:2,10@0.2 e10
rect barber_journal 146,76,18,10 5 e0
rect barber_journal_page 148,77,14,8 15
line barber_journal_spine 155,76 155,86 c0
line counter_shadow 48,112 272,112 c0
rect c_shadow 48,112,224,6 mix:,0@0.7`,
    cycles: [
      {
        name: "mirror_glimmer",
        areas: ["mirror_glint1", "mirror_glint2"],
        colors: [15, 10, 2],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: [],
    overlays: [{ object: "tonic_bottle", at: [118, 68] }]
  },
  town_square: {
    version: 1,
    shot: "dusk; cracked town square looking north at town hall, east toward barbershop; {square}, {town hall}, {fountain}; moves: nothing",
    draw: `rect sky 0,0,320,60 fade:1,5/160,0/160,60
poly mtns 0,55 45,40 100,52 165,36 230,50 280,38 320,52 320,60 0,60 0
rect horizon_dusk 0,58,320,8 fade:5,12/160,58/160,66
poly hall_roof 110,32 160,14 210,32 0
rect hall_cupola 152,18,16,14 6 e0
poly hall_cupola_roof 148,18 160,8 172,18 0
rect hall_body 116,32,88,44 6 e0
rect hall_portico 132,44,56,32 8 e0
rect hall_col1 136,48,6,28 7 e0
rect hall_col2 150,48,6,28 7 e0
rect hall_col3 164,48,6,28 7 e0
rect hall_col4 178,48,6,28 7 e0
rect hall_door 152,56,16,20 0
rect barber_bldg 240,42,80,44 6 e0
rect barber_roof 235,38,85,6 0
rect barber_awning 244,52,50,8 4 e0
rect barber_pole 236,54,4,22 15 e0
line barber_stripe1 236,58 239,56 c4
line barber_stripe2 236,66 239,64 c1
rect barber_win 250,56,36,20 0
rect west_bldg 0,44,80,44 mix:6,0@0.5 e0
rect west_roof 0,40,85,5 0
rect square_ground 0,72,320,64 fade:6,0/160,72/160,136
poly fountain_base 30,86 85,86 95,108 20,108 8 e0
ellipse fountain_tier 58,86,24,6 7 e0
rect fountain_stem 54,72,8,14 8 e0
ellipse fountain_top 58,72,12,4 7 e0
line crack1 60,112 110,124 c0
line crack2 110,124 140,118 c0
line crack3 140,118 190,132 c0
line crack4 180,90 220,98 c0
line crack5 220,98 210,115 c0
line crack6 210,115 260,126 c0
line crack7 80,80 120,84 c0
line crack8 150,82 170,92 c0
line crack9 240,88 280,94 c0
line flag1 0,95 320,95 c0
line flag2 0,115 320,115 c0
line flag3 70,72 40,136 c0
line flag4 160,72 150,136 c0
line flag5 250,72 265,136 c0
dots dust 90,100 130,95 210,105 270,112 c12
dots stars 40,10 95,8 215,6 275,12 c15`,
    cycles: [],
    loops: [],
    overlays: []
  },
  dry_fountain: {
    version: 1,
    shot: "dusk; a large dried stone fountain under twilight with dead leaves and moss; {dry moss}; moves: nothing",
    draw: `rect sky 0,0,320,62 fade:1,5/160,0/160,62
poly mtn_back 0,48 50,38 110,44 190,32 260,42 320,35 320,62 0,62 0
poly bldgs 200,38 200,62 235,62 235,42 270,42 270,62 320,62 320,40 0
poly trees_l 0,30 20,25 35,32 50,26 65,36 80,30 95,45 95,62 0,62 0
rect ground 0,62,320,74 fade:5,0/160,62/160,136
poly square_pave 180,62 320,62 320,136 170,136 mix:5,0@0.5
line sq_div 200,80 320,80 c0
line sq_div2 180,105 320,105 c0
rect gate_col_l 10,60,8,60 0
rect gate_col_r 55,60,8,60 0
line gate_bar1 18,65 55,65 c0
line gate_bar2 18,110 55,110 c0
line gate_p1 24,60 24,115 c0
line gate_p2 32,58 32,115 c0
line gate_p3 40,58 40,115 c0
line gate_p4 48,60 48,115 c0
poly gravestones 0,64 10,64 10,75 0,75 0
poly gravestone2 25,62 32,62 32,70 25,70 0
ellipse ftn_shadow 150,118,68,16 mix:,0@0.7
ellipse ftn_base_b 150,110,65,20 0
ellipse ftn_base_t 150,107,63,18 5 e0
ellipse ftn_basin_inner 150,106,58,15 mix:5,0@0.6 e0
ellipse ftn_dust 150,107,54,12 mix:12,0@0.6
poly leaves_1 130,106 138,105 134,108 12
poly leaves_2 165,108 174,107 170,110 12
poly leaves_3 145,112 153,110 150,114 12
rect dry_moss 112,103,14,8 mix:12,0@0.4 e0
dots dry_moss_tex 114,104 117,105 120,104 123,106 c12
rect ftn_ped 144,72,12,35 0
rect ftn_ped_face 145,72,10,35 5 e0
line ftn_ped_hi 145,72 145,106 c12
ellipse ftn_bowl_b 150,75,28,10 0
ellipse ftn_bowl_t 150,73,27,9 5 e0
ellipse ftn_bowl_in 150,72,24,7 mix:5,0@0.7 e0
poly ftn_spire 147,48 153,48 152,72 148,72 0
poly ftn_spire_face 148,49 152,49 151,72 149,72 5 e0
line ftn_spire_hi 148,49 148,72 c12
ellipse ftn_finial 150,46,3,4 12 e0
line rim_hi1 92,107 150,115 c12
line rim_hi2 150,115 208,107 c5
line rim_top_hi 125,73 150,77 c12`,
    cycles: [],
    loops: [],
    overlays: []
  },
  general_store: {
    version: 1,
    shot: "lamplight; cluttered 1946 general store with counter, shelves, and shopkeeper; {shopkeeper}, {shelves}, {counter}; moves: nothing",
    draw: `rect back_wall 0,0,320,80 fade:6,0/160,0/160,80
rect floor 0,80,320,56 fade:6,0/160,135/160,80
rect door_n 136,18,48,62 0
poly door_n_frame 133,16 187,16 187,80 184,80 184,19 136,19 136,80 133,80 6 e0
rect window_n_glass 142,24,36,36 1
line window_bars 160,24 160,60 c0
line window_bar_h 142,42 178,42 c0
poly door_e_arch 286,22 312,22 312,86 286,86 0
poly door_e_trim 283,19 315,19 315,86 312,86 312,22 286,22 286,86 283,86 6 e0
rect shelf_l_back 10,12,80,68 0
rect shelf_l_frame 8,10,84,70 mix:6,0@0.4 e0
line shelf_l_1 8,24 92,24 c6
line shelf_l_2 8,38 92,38 c6
line shelf_l_3 8,52 92,52 c6
line shelf_l_4 8,66 92,66 c6
rect goods_l_1 12,14,16,10 14 e0
rect goods_l_2 32,16,20,8 4 e0
rect goods_l_3 56,13,14,11 6 e0
rect goods_l_4 74,15,14,9 7 e0
rect goods_l_5 12,28,22,10 8 e0
rect goods_l_6 38,26,14,12 14 e0
rect goods_l_7 56,29,18,9 4 e0
rect goods_l_8 78,27,10,11 6 e0
rect goods_l_9 14,42,16,10 7 e0
rect goods_l_10 34,40,18,12 14 e0
rect goods_l_11 56,43,12,9 6 e0
rect goods_l_12 72,41,16,11 8 e0
rect goods_l_13 12,56,24,10 4 e0
rect goods_l_14 40,54,18,12 14 e0
rect goods_l_15 62,55,24,11 6 e0
rect shelf_r_back 228,12,48,68 0
rect shelf_r_frame 226,10,52,70 mix:6,0@0.4 e0
line shelf_r_1 226,26 278,26 c6
line shelf_r_2 226,42 278,42 c6
line shelf_r_3 226,58 278,58 c6
rect goods_r_1 230,16,12,10 14 e0
rect goods_r_2 246,14,14,12 4 e0
rect goods_r_3 264,17,10,9 7 e0
rect goods_r_4 232,30,18,12 6 e0
rect goods_r_5 254,28,20,14 8 e0
rect goods_r_6 230,46,14,12 4 e0
rect goods_r_7 248,44,12,14 14 e0
rect goods_r_8 264,48,10,10 7 e0
line lamp_cord 160,0 160,18 c0
poly lamp_shade 152,18 168,18 174,25 146,25 6 e0
ellipse lamp_bulb 160,26,3,2 14
ellipse lamp_glow_1 160,30,14,8 mix:,14@0.3
ellipse lamp_glow_2 160,34,26,14 mix:,14@0.15
ellipse floor_pool 160,98,52,18 mix:,14@0.2
poly shopkeeper_body 198,46 214,46 218,84 194,84 6 e0
ellipse shopkeeper_head 206,40,5,6 14
poly shopkeeper_apron 200,52 212,52 214,84 198,84 7 e0
poly shopkeeper_arm_l 194,48 198,48 196,64 192,62 6 e0
poly shopkeeper_arm_r 214,48 218,48 222,64 218,64 6 e0
rect counter_shadow 96,84,136,36 mix:,0@0.6
poly counter_top 96,68 228,68 224,76 92,76 14 e0
rect counter_front 92,76,132,30 mix:6,0@0.3 e0
line counter_trim_1 92,76 224,76 c6
line counter_trim_2 92,106 224,106 c0
rect register 106,56,18,12 8 e0
rect register_top 109,52,12,4 7 e0
rect register_drawer 106,64,18,4 6 e0
rect scale_base 132,64,14,4 8 e0
line scale_pole 139,64 139,55 c8
line scale_bar 134,55 144,55 c7
ellipse scale_pan_l 134,58,3,1 7
ellipse scale_pan_r 144,58,3,1 7
rect jar_1 168,60,8,8 9 e0
rect jar_2 178,58,9,10 11 e0
rect jar_3 189,61,7,7 9 e0
rect crate_l1 18,92,36,24 6 e0
line crate_l1_x1 18,92 54,116 c0
line crate_l1_x2 54,92 18,116 c0
rect crate_l2 32,84,30,20 mix:6,0@0.3 e0
rect barrel_r 256,90,28,34 6 e0
ellipse barrel_r_top 270,90,14,4 14
line barrel_band1 257,98 283,98 c0
line barrel_band2 257,112 283,112 c0
rect sack_r 234,100,24,24 mix:14,6@0.4 e0
ellipse sack_top 246,100,8,3 6`,
    cycles: [],
    loops: [],
    overlays: [{ object: "rubber_gasket", at: [152, 68] }, { object: "brass_coin", at: [126, 68] }]
  },
  town_hall: {
    version: 1,
    shot: "lamplight; wood-paneled town hall lobby with tall windows and clerk at desk; {clerk}, {windows}, {desk}; moves: nothing",
    draw: `rect back_wall 0,0,320,88 fade:6,0/160,0/160,88
rect wpanel_l 0,38,80,50 6 e0
rect wpanel_r 240,38,80,50 6 e0
rect wpanel_mid 80,38,160,50 mix:6,0@0.3 e0
line wpanel_grooves_1 20,38 20,88 c0
line wpanel_grooves_2 40,38 40,88 c0
line wpanel_grooves_3 60,38 60,88 c0
line wpanel_grooves_4 100,38 100,88 c0
line wpanel_grooves_5 120,38 120,88 c0
line wpanel_grooves_6 200,38 200,88 c0
line wpanel_grooves_7 220,38 220,88 c0
line wpanel_grooves_8 260,38 260,88 c0
line wpanel_grooves_9 280,38 280,88 c0
line wpanel_grooves_10 300,38 300,88 c0
line wpanel_rail 0,38 320,38 c14
line wpanel_rail_bot 0,88 320,88 c0
rect floor 0,88,320,48 fade:0,6/160,88/160,136
rect arch_west_frame 10,24,44,64 0
rect arch_west_door 14,28,36,60 1 e0
line arch_w_transom 14,42 50,42 c0
rect win_l 72,12,36,58 1 e0
rect win_r 212,12,36,58 1 e0
line win_l_mull_v 90,12 90,70 c0
line win_l_mull_h1 72,26 108,26 c0
line win_l_mull_h2 72,40 108,40 c0
line win_l_mull_h3 72,54 108,54 c0
line win_r_mull_v 230,12 230,70 c0
line win_r_mull_h1 212,26 248,26 c0
line win_r_mull_h2 212,40 248,40 c0
line win_r_mull_h3 212,54 248,54 c0
poly win_l_light 72,70 108,70 130,110 50,110 mix:,1@0.2
poly win_r_light 212,70 248,70 270,110 190,110 mix:,1@0.2
ellipse lamp_glow_outer 160,54,50,30 mix:,14@0.15
ellipse lamp_glow_mid 160,54,32,20 mix:,14@0.3
ellipse lamp_glow_inner 160,54,16,11 mix:,14@0.5
poly desk_shadow 110,112 210,112 224,126 96,126 mix:0,0@0.7
poly desk_base 118,74 202,74 214,114 106,114 6 e0
rect desk_recess 130,80,60,34 0
poly desk_top 112,70 208,70 216,76 104,76 14 e0
line desk_edge 104,76 216,76 c6
line desk_pnl_l 124,78 124,112 c0
line desk_pnl_r 196,78 196,112 c0
poly clerk_body 148,52 172,52 176,72 144,72 4 e0
ellipse clerk_head 160,42,6,8 14 e0
rect clerk_hair 154,34,12,6 0
poly clerk_arm_l 144,54 148,52 138,70 134,68 4 e0
poly clerk_arm_r 172,52 176,54 186,68 182,70 4 e0
poly clerk_paper 146,71 164,71 162,75 144,75 15
rect lamp_base 188,68,8,3 0
line lamp_stem 192,68 192,60 c8
ellipse lamp_shade 192,58,7,4 2 e0
dots lamp_bulb 192,61 c14
rect blotter 138,71,44,4 8 e0
rect ledger 168,70,12,5 4 e0
poly seal_plaque 150,14 170,14 174,28 160,34 146,28 14 e0
ellipse seal_inner 160,23,7,7 6
line trim_top 0,0 320,0 c14
line trim_moulding 0,4 320,4 c6`,
    cycles: [],
    loops: [],
    overlays: []
  },
  archives: {
    version: 1,
    shot: "lamplight; narrow records room with shelves of municipal ledgers and a large water survey map on the desk; {survey map}, {shelves}, {ledgers}, {desk}, {doorway}; moves: dust motes",
    draw: `rect bg 0,0,320,136 0
rect wall_back 40,10,240,110 fade:6,0/160,10/160,120
rect floor 0,100,320,36 fade:6,0/160,100/160,136
poly arch_e 250,20 280,20 280,118 250,118 0
rect door_frame_e 248,18,34,102 mix:6,0@0.5 e0
rect door_inner_e 252,22,26,96 0
rect shelf_l_main 20,15,70,95 mix:6,0@0.7 e0
line shelf_div_1 20,35 90,35 c6
line shelf_div_2 20,55 90,55 c6
line shelf_div_3 20,75 90,75 c6
line shelf_div_4 20,95 90,95 c6
rect ledger_a1 24,18,8,17 4 e0
rect ledger_a2 33,20,6,15 14 e0
rect ledger_a3 40,19,10,16 6 e0
rect ledger_a4 51,21,7,14 4 e0
rect ledger_a5 59,18,12,17 mix:6,0@0.3 e0
rect ledger_a6 72,19,8,16 14 e0
rect ledger_a7 81,22,7,13 4 e0
rect ledger_b1 24,38,12,17 6 e0
rect ledger_b2 37,37,7,18 4 e0
rect ledger_b3 45,39,9,16 14 e0
rect ledger_b4 55,38,14,17 4 e0
rect ledger_b5 70,40,8,15 6 e0
rect ledger_b6 79,37,9,18 mix:14,6@0.5 e0
rect ledger_c1 24,58,9,17 14 e0
rect ledger_c2 34,60,11,15 4 e0
rect ledger_c3 46,57,8,18 6 e0
rect ledger_c4 55,59,10,16 4 e0
rect ledger_c5 66,58,12,17 14 e0
rect ledger_c6 79,61,9,14 6 e0
rect ledger_d1 24,78,14,17 4 e0
rect ledger_d2 39,77,10,18 6 e0
rect ledger_d3 50,79,8,16 14 e0
rect ledger_d4 59,78,12,17 4 e0
rect ledger_d5 72,80,15,15 6 e0
rect shelf_r_main 190,15,50,85 mix:6,0@0.7 e0
line shelf_r_div1 190,35 240,35 c6
line shelf_r_div2 190,55 240,55 c6
line shelf_r_div3 190,75 240,75 c6
rect ledger_r1 194,18,9,17 14 e0
rect ledger_r2 204,19,8,16 4 e0
rect ledger_r3 213,18,11,17 6 e0
rect ledger_r4 225,20,10,15 14 e0
rect ledger_r5 194,38,12,17 4 e0
rect ledger_r6 207,37,9,18 6 e0
rect ledger_r7 217,39,10,16 14 e0
rect ledger_r8 228,38,8,17 4 e0
rect ledger_r9 194,58,8,17 6 e0
rect ledger_r10 203,57,12,18 14 e0
rect ledger_r11 216,59,9,16 4 e0
rect ledger_r12 226,58,11,17 6 e0
rect desk_back 95,65,95,15 0
poly desk_top 90,78 195,78 205,108 80,108 6 e0
poly desk_shadow 80,108 205,108 205,128 80,128 mix:,0@0.7
rect desk_leg_l 85,108,12,24 mix:6,0@0.5 e0
rect desk_leg_r 188,108,12,24 mix:6,0@0.5 e0
rect desk_front 97,108,91,12 mix:6,0@0.3 e0
ellipse lamp_glow_outer 148,58,35,28 mix:,14@0.2
ellipse lamp_glow_mid 148,58,22,18 mix:,14@0.4
ellipse lamp_glow_inner 148,58,12,10 14
poly lamp_shade 141,52 155,52 160,62 136,62 2 e0
line lamp_stem 148,62 148,72 c8
rect lamp_base 143,72,10,3 8 e0
poly survey_map 102,82 178,81 184,104 96,105 14 e6
line survey_map_grid1 104,89 180,88 c6
line survey_map_grid2 100,97 182,96 c6
line survey_map_grid3 125,82 122,104 c6
line survey_map_grid4 150,81 148,104 c6
line survey_map_river 110,84 135,92 160,90 175,101 c1
rect survey_map_box 160,84,12,8 mix:14,6@0.5 e6
ellipse survey_map_stamp 112,98,4,3 4
rect inkwell 180,85,5,6 0 e8
line pen 183,83 189,88 c14
rect stack_left 92,72,16,6 14 e0
rect stack_left_b 91,68,18,4 6 e0
dots dust_static 132,45 140,40 156,48 162,38 144,52 152,54 c14`,
    cycles: [
      {
        name: "dust_twinkle",
        areas: ["dust_static"],
        colors: [14, 6, 0],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: [],
    overlays: []
  },
  drugstore: {
    version: 1,
    shot: "lamplight; a wooden apothecary counter with medicine shelves and {pharmacist}; {doorway} to west; moves: nothing",
    draw: `rect backwall 0,0,320,80 fade:8,0/160,0/160,80
rect floor 0,80,320,56 fade:6,0/160,80/160,136
rect west_arch 10,18,42,90 0
rect west_hall 14,22,34,86 fade:1,0/31,22/31,108
rect west_floor 14,94,34,14 mix:1,0@0.5
line west_frame_l 10,18 10,108 c6
line west_frame_t 10,18 52,18 c14
line west_frame_r 52,18 52,108 c6
rect shelf_unit 68,10,184,70 mix:6,0@0.4 e0
line shelf_div1 130,10 130,80 c0
line shelf_div2 192,10 192,80 c0
line shelf_plank1 68,26 252,26 c6
line shelf_plank2 68,44 252,44 c6
line shelf_plank3 68,62 252,62 c6
rect bottle_row1_a 72,16,52,10 6 e0
rect bottle_row1_b 134,16,52,10 6 e0
rect bottle_row1_c 196,16,52,10 6 e0
rect bottle_row2_a 72,34,52,10 6 e0
rect bottle_row2_b 134,34,52,10 4 e0
rect bottle_row2_c 196,34,52,10 6 e0
rect bottle_row3_a 72,52,52,10 6 e0
rect bottle_row3_b 134,52,52,10 6 e0
rect bottle_row3_c 196,52,52,10 4 e0
dots bottle_glints 74,18 80,18 86,18 92,18 98,18 104,18 110,18 116,18 136,18 142,18 148,18 154,18 160,18 166,18 172,18 178,18 198,18 204,18 210,18 216,18 222,18 228,18 234,18 240,18 74,36 80,36 86,36 92,36 98,36 104,36 110,36 116,36 136,36 142,36 148,36 154,36 160,36 166,36 172,36 178,36 198,36 204,36 210,36 216,36 222,36 228,36 234,36 240,36 74,54 80,54 86,54 92,54 98,54 104,54 110,54 116,54 136,54 142,54 148,54 154,54 160,54 166,54 172,54 178,54 198,54 204,54 210,54 216,54 222,54 228,54 234,54 240,54 c14
rect side_cabinet 264,14,46,90 mix:6,0@0.6 e0
line side_cab_div1 264,36 310,36 c0
line side_cab_div2 264,58 310,58 c0
line side_cab_div3 264,80 310,80 c0
rect side_jars1 268,24,38,12 6 e0
rect side_jars2 268,46,38,12 8 e0
rect side_jars3 268,68,38,12 6 e0
rect pharmacist_shadow 144,72,32,8 mix:,0@0.7
ellipse pharmacist_head 160,30,5,6 14
poly pharmacist_hair 155,25 165,25 165,29 155,29 8
poly pharmacist_body 151,36 169,36 171,76 149,76 15 e0
line pharmacist_collar 157,36 160,42 163,36 c4
poly pharmacist_arm_l 151,38 145,54 149,56 154,42 15
poly pharmacist_arm_r 169,38 175,54 171,56 166,42 15
rect counter_back 60,70,196,12 0
poly counter_top 54,74 258,74 266,82 46,82 6 e0
line counter_edge 46,82 266,82 c14
rect counter_front 46,82,220,38 mix:6,0@0.3 e0
rect counter_panel_l 56,88,44,26 mix:6,0@0.6 e0
rect counter_panel_m 134,88,52,26 mix:6,0@0.6 e0
rect counter_panel_r 212,88,44,26 mix:6,0@0.6 e0
poly scale_base 220,72 236,72 238,74 218,74 14 e0
line scale_pole 228,60 228,72 c14
line scale_beam 222,62 234,62 c14
line scale_str_l 222,62 220,67 c14
line scale_str_r 234,62 236,67 c14
poly scale_pan_l 218,67 224,67 222,69 220,69 14
poly scale_pan_r 234,67 240,67 238,69 236,69 14
poly mortar 84,72 94,72 92,76 86,76 7 e0
line pestle 87,69 93,74 c15
rect lamp_glow 114,64,12,12 mix:,14@0.2
ellipse lamp_base 120,74,4,2 14
poly lamp_glass 118,66 122,66 121,72 119,72 15
dots lamp_wick 120,69 c14`,
    cycles: [],
    loops: [],
    overlays: [{ object: "calming_salve", at: [100, 66] }, { object: "tonic_bottle", at: [180, 66] }]
  },
  pump_station: {
    version: 1,
    shot: "cellar; the brick pump station interior with massive iron machinery and overhead pipes; {broken pump}; moves: nothing",
    draw: `rect back_wall 0,0,320,95 fade:8,0/160,0/160,95
rect floor 0,95,320,41 mix:6,0@0.6 e0
line floor_line 0,95 320,95 c8
rect north_door 138,40,44,55 0 e8
poly arch_top 138,40 160,30 182,40 0 e8
rect alley_exit 0,45,28,50 0 e8
rect pipe_horiz_1 0,16,320,10 8 e0
rect pipe_horiz_2 0,18,320,6 7
rect pipe_drop_1 48,16,12,80 8 e0
rect pipe_drop_1_lit 50,16,4,80 7
rect pipe_drop_2 260,16,14,80 8 e0
rect pipe_drop_2_lit 262,16,5,80 7
rect flange_1 46,35,16,5 6 e0
rect flange_2 258,45,18,5 6 e0
poly valve_wheel 44,52 64,52 60,56 48,56 4 e0
line valve_spoke 54,40 54,52 c7
rect broken_pump 100,65,120,50 8 e0
rect broken_pump_base 92,105,136,12 6 e0
ellipse broken_pump_cylinder 160,78,30,22 8 e0
ellipse broken_pump_hub 160,78,16,12 7 e0
rect broken_pump_flange 195,72,14,24 6 e0
poly broken_pump_crack 155,70 159,77 154,84 163,88 0
rect broken_pump_pipe_conn 152,40,16,25 8 e0
rect broken_pump_pipe_conn_lit 156,40,6,25 7
poly shadow_pump 85,116 235,116 215,126 105,126 mix:0,6@0.4
rect brick_line_1 70,50,20,4 mix:6,0@0.5
rect brick_line_2 220,55,24,4 mix:6,0@0.5
rect brick_line_3 85,75,12,4 mix:6,0@0.5
rect brick_line_4 240,78,16,4 mix:6,0@0.5
rect lamp_bracket 120,38,6,4 0
ellipse lamp_glow 123,42,16,16 mix:,14@0.3
dots lamp_bulb 123,42 c14
ellipse lamp_halo 123,42,8,8 mix:,15@0.4
line ceiling_beam 0,8 320,8 c0`,
    cycles: [],
    loops: [],
    overlays: [{ object: "pipe_wrench", at: [80, 110] }]
  },
  water_tower: {
    version: 1,
    shot: "dusk; towering dry reservoir tank on timber struts over barren dirt; {passage}, {tank}, {struts}; moves: stars twinkle",
    draw: `rect sky 0,0,320,80 fade:1,5/160,0/160,80
rect glow 0,55,320,25 fade:5,12/160,55/160,80
dots stars_bg 48,12 85,8 112,22 175,10 205,18 240,9 285,15 c15
dots stars_twinkle 62,18 135,14 192,25 220,12 268,20 c15
poly mtn_l 0,65 50,55 110,68 0,80 0
poly mtn_r 210,68 270,52 320,62 320,80 210,80 0
rect ground 0,80,320,56 fade:0,6/160,135/160,80
poly ground_dust 0,80 320,80 320,136 0,136 mix:6,0@0.6
rect pump_station_bg 136,82,48,34 0
rect pump_arch 140,84,40,32 mix:8,0@0.4
rect passage 146,88,28,28 0
poly pump_roof 132,82 160,74 188,82 0
line passage_frame 146,88 174,88 c6
line passage_l 146,88 146,116 c6
line passage_r 174,88 174,116 c6
rect tank_bottom_shadow 100,28,120,8 mix:0,6@0.8
poly tank_body 100,0 220,0 212,32 108,32 fade:6,0/160,0/160,32
line tank_stave_1 120,0 118,32 c0
line tank_stave_2 140,0 139,32 c0
line tank_stave_3 160,0 160,32 c0
line tank_stave_4 180,0 181,32 c0
line tank_stave_5 200,0 202,32 c0
line tank_hoop_1 102,8 218,8 c8
line tank_hoop_2 105,18 215,18 c8
line tank_hoop_3 107,28 213,28 c8
poly leg_l_outer 108,32 116,32 80,124 70,124 6 e0
poly leg_l_inner 124,32 132,32 108,124 98,124 6 e0
poly leg_r_inner 188,32 196,32 222,124 212,124 6 e0
poly leg_r_outer 204,32 212,32 250,124 240,124 6 e0
poly strut_cross_1 112,45 120,45 208,110 200,110 mix:6,0@0.5 e0
poly strut_cross_2 208,45 200,45 112,110 120,110 mix:6,0@0.5 e0
rect beam_horiz_1 100,50,120,6 6 e0
rect beam_horiz_2 86,85,148,6 6 e0
rect beam_horiz_3 72,118,176,6 6 e0
poly foot_l1 66,122 84,122 86,128 64,128 8 e0
poly foot_l2 94,122 112,122 114,128 92,128 8 e0
poly foot_r1 208,122 226,122 228,128 206,128 8 e0
poly foot_r2 236,122 254,122 256,128 234,128 8 e0
line rung_1 156,40 164,40 c7
line rung_2 156,50 164,50 c7
line rung_3 156,60 164,60 c7
line rung_4 156,70 164,70 c7
line rung_5 156,80 164,80 c7
line rung_6 156,90 164,90 c7
line rung_7 156,100 164,100 c7
line rung_8 156,110 164,110 c7
line rung_9 156,120 164,120 c7
poly pipe_dry 142,32 148,32 148,82 142,82 8 e0
line pipe_joint 142,56 148,56 c7
ellipse dust_stone_1 125,126,5,2 8 e0
ellipse dust_stone_2 195,128,6,2 8 e0
ellipse dust_stone_3 160,131,4,1 8 e0
line ground_crack_1 80,130 95,133 c0
line ground_crack_2 215,128 235,132 c0`,
    cycles: [
      {
        name: "stars",
        areas: ["stars_twinkle"],
        colors: [15, 7, 9],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: [],
    overlays: []
  },
  cistern_yard: {
    version: 1,
    shot: "deepnight; walled gravel yard under night sky with iron cistern cover; {cistern lid}, {yard}, {wall}, {walkway}; moves: stars",
    draw: `rect sky 0,0,320,48 fade:0,1/160,0/160,48
dots stars_bg 30,8 75,14 110,6 185,12 220,5 265,15 295,9 140,18 c9
dots stars_twinkle 50,11 125,10 160,4 205,16 240,8 280,12 c11
poly mountains 0,48 40,38 90,44 150,34 210,42 270,36 320,44 320,48 0,48 0
rect wall_back 0,44,320,28 fade:8,0/160,44/160,72 e0
line wall_coping 0,44 320,44 c7
rect wall_pillar_l 24,42,16,32 8 e0
rect wall_pillar_r 280,42,16,32 8 e0
line pillar_top_l 22,42 42,42 c7
line pillar_top_r 278,42 298,42 c7
rect yard_ground 0,72,320,64 fade:8,0/160,72/160,136
poly gravel_texture 0,72 320,72 320,136 0,136 mix:8,0@0.5
dots gravel_specks 15,80 45,95 80,110 115,85 160,120 190,78 225,105 260,90 295,115 50,125 140,95 210,128 c7
dots gravel_dark 25,88 70,102 105,76 130,112 175,85 200,118 245,82 280,108 310,95 90,128 170,132 c0
poly walkway 240,72 320,80 320,100 250,82 mix:7,8@0.5 e0
line walkway_edge_top 240,72 320,80 c7
line walkway_edge_bot 250,82 320,100 c0
rect east_gate_frame 290,48,8,24 0
rect pump_station_wall_l 0,100,40,36 8 e0
rect pump_station_wall_r 280,100,40,36 8 e0
ellipse cistern_rim 160,104,46,18 0
ellipse cistern_base 160,103,44,16 mix:8,0@0.3 e0
ellipse cistern_lid 160,102,42,15 8 e0
ellipse cistern_lid_inner 160,102,34,11 mix:0,8@0.5 e0
line cistern_lid_cross_h 130,102 190,102 c0
line cistern_lid_cross_v 160,93 160,111 c0
ellipse cistern_lid_hub 160,102,6,3 0
dots cistern_lid_bolts 142,97 178,97 142,107 178,107 160,95 160,109 c7
line cistern_highlight 132,100 150,94 c7
ellipse cistern_shadow 160,112,40,8 mix:,0@0.7
rect pipe_stand 70,68,12,24 8 e0
line pipe_top 70,68 82,68 c7
poly pipe_elbow 70,74 60,74 60,86 70,86 0
rect gauge_box 72,72,8,8 7 e0
rect gauge_glass 74,74,4,4 11
rect wall_lamp 160,48,6,8 8 e0
ellipse lamp_bulb 163,54,2,2 14
ellipse lamp_glow_1 163,54,8,6 mix:,14@0.3
ellipse lamp_glow_2 163,54,18,12 mix:,14@0.15
poly lamp_light_cone 140,56 186,56 220,120 106,120 mix:,14@0.1`,
    cycles: [
      {
        name: "stars",
        areas: ["stars_twinkle"],
        colors: [11, 9, 15],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: [],
    overlays: []
  },
  reservoir_gate: {
    version: 1,
    shot: "dusk; a stone reservoir arch overlooking the dry valley basin with an iron wheel; {gate wheel}; moves: stars",
    draw: `rect sky 0,0,320,68 fade:1,5/160,0/160,68
dots stars_1 35,12 84,8 140,16 210,10 260,18 295,7 c14
dots stars_2 60,22 110,6 185,14 240,8 280,24 c12
ellipse sun_glow 160,68,45,25 mix:5,12@0.5
poly hills_far 0,62 50,56 110,60 170,52 230,58 290,51 320,55 320,72 0,72 5
poly hills_mid 0,68 40,64 95,67 155,61 215,66 280,60 320,66 320,80 0,80 mix:5,0@0.5
rect basin_floor 0,76,320,60 fade:12,0/160,76/160,136
poly dry_channel_1 140,76 150,76 135,110 120,110 mix:5,0@0.6
poly dry_channel_2 170,76 180,76 205,110 190,110 mix:5,0@0.6
poly dry_channel_mid 152,76 158,76 165,110 155,110 0
poly arch_left 0,70 90,70 105,136 0,136 mix:6,0@0.3 e0
poly arch_right 230,70 320,70 320,136 215,136 mix:6,0@0.3 e0
poly arch_span 75,82 245,82 260,106 60,106 mix:12,6@0.5 e0
rect walkway 40,88,240,14 mix:12,0@0.3 e0
line ledge_top 40,88 280,88 c14
poly arch_under 85,106 235,106 220,136 100,136 0
poly path_west 0,96 70,96 85,114 0,120 mix:6,0@0.6 e0
poly stairs_south 130,102 190,102 210,136 110,136 mix:6,0@0.5 e0
line step_1 133,108 187,108 c14
line step_2 128,114 192,114 c14
line step_3 123,120 197,120 c14
line step_4 118,126 202,126 c14
line step_5 113,132 207,132 c14
rect parapet_l 55,74,35,14 mix:6,0@0.4 e0
line parapet_l_hi 55,74 90,74 c14
rect parapet_r 230,74,35,14 mix:6,0@0.4 e0
line parapet_r_hi 230,74 265,74 c14
rect post_w 90,70,8,18 6 e0
rect post_e 222,70,8,18 6 e0
rect gate_wheel_base 154,82,12,12 mix:6,0@0.7 e0
rect gate_wheel_shaft 158,66,4,18 0
ellipse gate_wheel_rim 160,60,14,14 0
ellipse gate_wheel_hole 160,60,11,11 mix:5,12@0.5
line gate_wheel_spoke_v 160,47 160,73 c0
line gate_wheel_spoke_h 147,60 173,60 c0
ellipse gate_wheel_hub 160,60,3,3 0
dots gate_wheel_glint 154,51 155,50 166,51 c14`,
    cycles: [
      {
        name: "stars",
        areas: ["stars_1", "stars_2"],
        colors: [14, 12, 5],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: [],
    overlays: []
  },
  dry_canal: {
    version: 1,
    shot: "dusk; deep stone canal bed looking north toward the stone stairs leading up to the reservoir gate; {dry silt}, {stairs}, {channel}; moves: dust motes",
    draw: `rect sky 0,0,320,45 fade:1,5/160,0/160,45
poly ridge_l 0,35 70,30 110,42 0,45 0
poly ridge_r 210,42 260,28 320,33 320,45 0
rect wall_l_far 60,38,45,50 fade:5,0/60,38/60,88
rect wall_r_far 215,38,45,50 fade:5,0/260,38/260,88
rect gate_frame 130,32,60,30 0
poly stairs_far 136,54 184,54 192,68 128,68 mix:5,0@0.5 e0
line step1 134,57 186,57 c12
line step2 132,60 188,60 c12
line step3 130,64 190,64 c12
poly stairs_mid 128,68 192,68 206,90 114,90 mix:12,5@0.6 e0
line step4 125,73 195,73 c14
line step5 122,78 198,78 c14
line step6 118,84 202,84 c14
poly canal_wall_l 0,30 80,48 114,90 0,136 fade:5,0/114,90/0,90 e0
poly canal_wall_r 320,30 240,48 206,90 320,136 fade:5,0/206,90/320,90 e0
poly canal_bed 114,90 206,90 300,136 20,136 fade:12,0/160,90/160,136 e0
poly canal_bed_silt 60,110 260,110 290,136 30,136 mix:12,0@0.6
line silt_crack1 80,115 110,122 c0
line silt_crack2 110,122 130,120 c0
line silt_crack3 200,114 230,125 c0
line silt_crack4 230,125 250,121 c0
line silt_crack5 140,126 180,132 c0
line silt_crack6 180,132 195,129 c0
line wall_rim_l 0,30 80,48 c14
line wall_rim_r 320,30 240,48 c14
line wall_ledge_l 80,48 114,90 c12
line wall_ledge_r 240,48 206,90 c12
poly iron_sluice_arch 140,30 180,30 180,44 140,44 0
rect sluice_dark 144,35,32,20 0
line lintel_hilight 140,30 180,30 c14
dots stars 45,8 110,12 215,6 280,14 c14`,
    cycles: [],
    loops: [
      {
        name: "dust",
        at: [140, 95],
        style: "loop",
        ms: 350,
        frames: [
          [
            "................",
            "....e...........",
            ".........c......",
            "................",
            "...c........e...",
            "................"
          ],
          [
            "................",
            ".....e..........",
            "........c.......",
            "...c............",
            "............e...",
            "................"
          ],
          [
            "................",
            "......e.........",
            ".......c........",
            "....c...........",
            "...........e....",
            "................"
          ],
          [
            "................",
            ".......e........",
            "......c.........",
            ".....c..........",
            "..........e.....",
            "................"
          ]
        ]
      }
    ],
    overlays: []
  },
  spillway: {
    version: 1,
    shot: "moonlight; massive sloping concrete spillway leading down into the dark basin under distant hills; {spillway}, {hills}, {chute}; moves: stars",
    draw: `rect sky 0,0,320,70 fade:0,1/160,0/160,70
ellipse moon 245,18,7,7 15
dots moon_crater 243,17 246,20 244,21 c9
dots stars 35,12 85,22 130,8 180,25 210,14 285,30 295,15 15,28 c9
poly hills_far 0,55 45,46 110,50 175,42 230,48 280,41 320,46 320,70 0,70 mix:1,0@0.6
poly hills_near 0,62 60,54 135,58 200,50 270,57 320,52 320,80 0,80 0
rect horizon_fog 0,65,320,12 mix:1,9@0.2
poly spillway_chute 70,72 250,72 320,135 0,135 fade:1,0/160,72/160,135
poly wall_left 0,72 70,72 0,135 mix:1,0@0.4
poly wall_left_top 0,70 72,70 70,73 0,74 9
line wall_left_edge 70,72 0,135 c0
poly wall_right 250,72 320,72 320,135 mix:1,0@0.7
poly wall_right_top 248,70 320,70 320,74 250,73 9
line wall_right_edge 250,72 320,135 c0
line chute_groove_1 100,72 50,135 c0
line chute_groove_2 135,72 110,135 c0
line chute_groove_3 160,72 160,135 c0
line chute_groove_4 185,72 210,135 c0
line chute_groove_5 220,72 270,135 c0
line chute_lip 70,72 250,72 c9
poly dry_cracks_1 120,110 125,116 122,122 0
poly dry_cracks_2 195,105 190,112 196,118 0
poly debris_1 150,95 154,95 155,98 149,98 0
poly debris_2 168,125 174,124 175,128 167,128 0`,
    cycles: [{ name: "stars", areas: ["stars"], colors: [15, 7, 9], style: "pingpong", scatter: true, ms: 420 }],
    loops: [],
    overlays: []
  },
  old_cemetery: {
    version: 1,
    shot: "deepnight; weathered gravestones beneath dry pine trees; {carved headstone}, {pines}, {path}; moves: nothing",
    draw: `rect sky 0,0,320,68 0
rect sky_grad 0,10,320,58 fade:0,1/160,10/160,68
dots stars 34,12 82,8 140,16 210,11 285,15 48,26 182,24 250,22 298,28 c9
ellipse moon 238,20,8,8 11
ellipse moon_core 238,20,6,6 15
poly hills_far 0,64 45,55 110,60 180,52 260,58 320,50 320,70 0,70 mix:1,0@0.7
poly ground_base 0,65 320,65 320,136 0,136 fade:1,0/160,65/160,136
poly ground_dirt 0,82 120,78 160,72 200,78 320,84 320,136 0,136 mix:1,8@0.5
poly path 148,68 172,68 195,136 125,136 mix:8,0@0.6 e0
line path_edge_l 148,68 125,136 c0
line path_edge_r 172,68 195,136 c0
poly pines_bg_l 0,30 25,68 0,68 mix:0,1@0.5
poly pines_bg_r 290,25 320,68 280,68 mix:0,1@0.5
rect trunk_l1 20,40,6,45 0
poly foliage_l1_1 5,55 23,28 42,55 0
poly foliage_l1_2 8,68 23,45 38,68 0
rect trunk_l2 48,35,5,50 0
poly foliage_l2_1 32,50 50,22 68,50 0
poly foliage_l2_2 35,65 50,42 66,65 0
rect trunk_r1 270,36,6,50 0
poly foliage_r1_1 252,50 273,20 292,50 0
poly foliage_r1_2 255,66 273,40 290,66 0
rect trunk_r2 296,42,5,45 0
poly foliage_r2_1 282,56 298,30 315,56 0
poly foliage_r2_2 284,70 298,48 312,70 0
rect stone_bg1_body 88,62,8,14 mix:1,0@0.6 e0
ellipse stone_bg1_top 92,62,4,4 mix:1,0@0.6
rect stone_bg2_body 225,60,7,12 mix:1,0@0.6 e0
poly stone_bg2_top 225,60 228,56 232,60 mix:1,0@0.6
rect stone_bg3 108,66,10,8 mix:1,0@0.6 e0
rect stone_bg4 240,64,6,10 mix:1,0@0.6 e0
rect stone_l_base 68,92,20,5 0
rect stone_l_body 72,74,12,18 mix:1,8@0.4 e0
ellipse stone_l_top 78,74,6,6 mix:1,8@0.4
line stone_l_hilite 72,74 72,92 c3
line stone_l_hilite_top 73,70 78,68 c3
rect stone_r_base 230,95,24,6 0
rect stone_r_body 234,78,16,17 mix:8,0@0.5 e0
poly stone_r_top 234,78 242,70 250,78 mix:8,0@0.5
line stone_r_hilite 234,78 234,95 c3
line stone_r_hilite_top 234,78 242,70 c3
rect carved_headstone_shadow 145,116,38,8 mix:,0@0.7
rect carved_headstone_base 150,110,32,8 0
rect carved_headstone_base2 153,106,26,5 mix:8,0@0.5 e0
rect carved_headstone_body 156,80,20,27 mix:1,3@0.6 e0
ellipse carved_headstone_arch 166,80,10,12 mix:1,3@0.6
line carved_headstone_edge_l 156,80 156,106 c11
line carved_headstone_edge_top 157,75 166,68 c11
line carved_headstone_edge_r 166,68 174,74 c3
rect carved_headstone_carving 162,82,8,14 mix:0,1@0.5
line carved_headstone_cross_v 166,84 166,94 c0
line carved_headstone_cross_h 163,87 169,87 c0
line carved_headstone_text1 161,98 171,98 c0
line carved_headstone_text2 162,101 170,101 c0
line carved_headstone_text3 163,104 169,104 c0
poly mound_fg_l 0,118 60,110 110,128 130,136 0,136 mix:1,0@0.8 e0
poly mound_fg_r 210,136 230,122 280,114 320,124 320,136 mix:1,0@0.8 e0
dots tufts_l 55,108 58,106 72,112 102,122 c8
dots tufts_r 220,125 245,118 268,112 285,110 c8`,
    cycles: [],
    loops: [],
    overlays: []
  }
};

export const endings = {
  restore_water: {
    version: 1,
    shot: "moonlight; reservoir stone arch overlooking surging mountain water filling the dry basin; moves: water ripples and splash glints",
    draw: `rect sky 0,0,320,68 fade:0,1/160,0/160,68
ellipse moon 240,22,10,10 15
ellipse moon_glow 240,22,18,18 mix:,9@0.2
dots stars 30,12 65,8 102,18 145,10 190,25 285,15 310,28 c9
poly hills_far 0,48 50,38 120,44 190,32 260,42 320,35 320,68 0,68 mix:1,0@0.6
poly hills_mid 0,55 70,46 140,52 210,42 280,50 320,45 320,78 0,78 1 e0
poly basin_bed 0,70 320,70 320,136 0,136 mix:1,0@0.8
poly canal_water 120,60 200,60 240,136 80,136 fade:1,9/160,60/160,136 e0
line rip_1 140,68 180,68 c11
line rip_2 130,78 190,78 c3
line rip_3 120,90 200,90 c11
line rip_4 110,104 210,104 c3
line rip_5 100,118 220,118 c11
line rip_6 90,130 230,130 c3
poly surge_wave 95,110 160,98 225,110 215,124 160,112 105,124 15
dots spray 110,102 125,96 140,92 160,88 180,92 195,96 210,102 c15
poly arch_left 0,50 70,50 90,136 0,136 fade:8,0/0,50/90,136 e0
poly arch_right 250,50 320,50 320,136 230,136 fade:8,0/320,50/230,136 e0
rect parapet 0,112,320,24 mix:8,0@0.4 e0
rect parapet_top 0,110,320,4 8 e0
line ledge_highlight 0,110 320,110 c9
rect stand 152,82,16,30 0
rect gearbox 148,74,24,10 8 e0
ellipse wheel_outer 160,64,18,18 0
ellipse wheel_inner 160,64,14,14 mix:8,0@0.8
rect spoke_v 158,46,4,36 0
rect spoke_h 142,62,36,4 0
ellipse hub 160,64,5,5 8 e0
poly wrench 162,62 195,44 198,48 165,66 7 e0
poly wrench_jaw 158,60 166,56 168,64 160,68 0
poly hero_body 75,76 87,76 90,114 72,114 0
ellipse hero_head 81,68,5,6 0
poly hero_arm 85,78 102,88 98,92 83,82 0`,
    cycles: [
      {
        name: "water_flow",
        areas: ["rip_1", "rip_2", "rip_3", "rip_4"],
        colors: [1, 3, 11],
        style: "rotate",
        ms: 400
      },
      {
        name: "foam_glint",
        areas: ["spray", "surge_wave"],
        colors: [15, 11, 9],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ]
  },
  appease_ghost: {
    version: 1,
    shot: "moonlight; the glowing ghost of the barber dissolves into light inside the quiet barbershop; moves: barber shimmering glints",
    draw: `rect back_wall 0,0,320,86 fade:1,0/160,0/160,86
rect floor 0,86,320,50 fade:8,0/160,86/160,136
rect mirror_frame_l 30,12,50,60 0
rect mirror_glass_l 33,15,44,54 mix:1,9@0.3
rect mirror_frame_c 120,8,80,66 0
rect mirror_glass_c 123,11,74,60 mix:9,1@0.5
rect mirror_frame_r 240,12,50,60 0
rect mirror_glass_r 243,15,44,54 mix:1,9@0.3
rect counter 20,72,280,16 mix:8,0@0.7 e0
line counter_edge 20,72 300,72 c9
rect reg_base 70,58,24,14 0
rect reg_body 72,50,20,10 mix:8,0@0.5 e0
rect reg_top 75,44,14,6 9
rect chair_base_l 55,108,26,6 0
rect chair_pole_l 66,94,4,14 8
rect chair_seat_l 52,90,32,8 mix:1,0@0.6 e0
rect chair_back_l 56,76,24,14 mix:1,0@0.6 e0
rect chair_base_r 239,108,26,6 0
rect chair_pole_r 250,94,4,14 8
rect chair_seat_r 236,90,32,8 mix:1,0@0.6 e0
rect chair_back_r 240,76,24,14 mix:1,0@0.6 e0
ellipse floor_glow_out 160,110,55,18 mix:,1@0.4
ellipse floor_glow_mid 160,110,40,12 mix:,9@0.5
ellipse floor_glow_core 160,110,24,7 mix:,15@0.6
ellipse ghost_aura_outer 160,70,38,48 mix:,1@0.3
ellipse ghost_aura_mid 160,70,26,38 mix:,9@0.5
ellipse ghost_aura_core 160,68,16,28 mix:,15@0.6
poly ghost_robe 148,106 172,106 176,78 168,52 152,52 144,78 fade:15,9/160,52/160,106
ellipse ghost_head 160,42,9,11 15
poly ghost_arm_l 148,54 138,72 146,74 154,60 15
poly ghost_arm_r 172,54 182,72 174,74 166,60 15
poly shears 156,62 164,62 162,70 158,70 15 e9
line shears_blade1 158,56 160,62 c15
line shears_blade2 162,56 160,62 c15
dots sparkles_a 142,38 178,44 136,66 184,68 150,94 170,96 160,30 160,114 c15
dots sparkles_b 146,48 174,56 132,80 188,82 144,102 176,102 154,34 166,34 c9
dots sparkles_c 152,42 168,42 140,60 180,60 158,86 162,86 148,110 172,110 c7`,
    cycles: [
      {
        name: "ghost_shimmer",
        areas: ["sparkles_a", "sparkles_b", "sparkles_c"],
        colors: [15, 7, 9],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ]
  }
};

export const cover = {
  shot: "the icon; cellar palette; huge ornate barber chair and glowing reservoir pipe valve with ghostly spirit silhouette in the dry drought cellar; will the valley drink again?; moves: phantom glow flickers, valve wheel glint pulses",
  draw: `rect room_bg 0,120,480,350 0
rect back_wall 40,120,400,240 fade:8,0/240,120/240,360
poly floor_planks 0,360 480,360 480,470 0,470 mix:6,0@0.6
line plank_seam1 0,390 480,390 c0
line plank_seam2 0,425 480,425 c0
line plank_seam3 0,455 480,455 c0
rect stone_pillar_l 40,120,44,240 mix:8,0@0.4 e0
rect stone_pillar_r 396,120,44,240 mix:8,0@0.4 e0
line arch_beam 40,140 440,140 c6
rect arch_wood 40,120,400,20 mix:6,0@0.5 e0
rect pipe_main_v 100,120,28,240 8 e0
rect pipe_main_v_hi 104,120,6,240 7
rect pipe_main_h 100,220,280,24 8 e0
rect pipe_main_h_hi 100,224,280,6 7
rect pipe_elbow_r 352,220,28,140 8 e0
rect pipe_elbow_r_hi 356,220,6,140 7
rect valve_joint 210,214,60,36 6 e0
rect valve_stem 234,170,12,44 6 e0
ellipse valve_wheel_outer 240,165,38,38 4 e0
ellipse valve_wheel_inner 240,165,24,24 0
rect valve_spoke_v 236,127,8,76 4
rect valve_spoke_h 202,161,76,8 4
ellipse valve_center_hub 240,165,10,10 14 e0
rect shelf_l 48,190,44,8 6 e0
rect tonic_bottle1 56,166,10,24 1 e0
rect tonic_neck1 59,158,4,8 1
rect tonic_bottle2 72,170,12,20 4 e0
rect shelf_r 390,200,44,8 6 e0
rect shears_blade1 400,175,4,25 7
rect shears_blade2 408,175,4,25 7
ellipse shears_handle 406,192,10,8 6 e0
ellipse chair_shadow 240,430,70,22 mix:0,6@0.3
rect chair_base_plate 200,410,80,14 8 e0
rect chair_pedestal 232,360,16,50 7 e0
rect chair_pedestal_hi 234,360,4,50 15
rect chair_footrest_strut 210,380,60,8 8 e0
poly chair_footrest 190,395 290,395 280,405 200,405 6 e0
poly chair_seat_base 184,330 296,330 290,355 190,355 8 e0
rect chair_seat_cushion 180,314,120,20 4 e0
rect chair_seat_hi 184,316,112,4 12
rect chair_arm_l 170,280,14,45 6 e0
rect chair_arm_r 296,280,14,45 6 e0
rect chair_armtop_l 166,274,22,8 8 e0
rect chair_armtop_r 292,274,22,8 8 e0
poly chair_back_frame 190,195 290,195 284,314 196,314 8 e0
poly chair_back_cushion 198,202 282,202 278,306 202,306 4 e0
poly chair_back_tuft 204,210 276,210 272,298 208,298 12 e0
rect chair_headrest_stem 235,175,10,24 7 e0
ellipse chair_headrest 240,172,26,14 4 e0
poly ghost_body 210,280 270,280 285,340 195,340 mix:1,0@0.5
poly ghost_torso 216,190 264,190 272,280 208,280 mix:9,1@0.4
poly ghost_shoulder_l 216,190 190,240 208,250 224,205 mix:9,0@0.5
poly ghost_shoulder_r 264,190 290,240 272,250 256,205 mix:9,0@0.5
ellipse ghost_head 240,160,14,18 mix:11,9@0.4
ellipse ghost_glow_outer 240,165,48,58 mix:,9@0.2
ellipse ghost_eye_l 234,158,2,4 0
ellipse ghost_eye_r 246,158,2,4 0
rect ghost_apron_bib 228,210,24,30 15
rect ghost_apron_skirt 220,240,40,50 15
rect basin_stand 120,340,40,70 6 e0
ellipse basin_bowl 140,338,22,10 7 e0
ellipse basin_inner 140,338,18,7 8
rect water_meter 320,330,26,30 8 e0
ellipse water_meter_face 333,345,10,10 14 e0
line water_meter_needle 333,345 338,340 c0
rect bucket_dry 324,400,24,30 8 e0
ellipse bucket_rim 336,400,12,4 7 e0
ellipse bucket_hole 336,400,10,3 0
dots cobwebs 42,122 46,126 50,123 44,130 398,122 402,128 395,134 c7
dots dust_motes 160,210 210,140 290,150 320,240 170,290 280,310 c14
rect cleared_top_band 0,0,480,120 bg
rect cleared_bottom_band 0,470,480,90 bg`,
  cycles: [
    {
      name: "ghost_flicker",
      areas: ["ghost_apron_bib", "ghost_apron_skirt"],
      colors: [15, 11, 9],
      style: "flicker",
      ms: [400, 850]
    },
    {
      name: "valve_glint",
      areas: ["valve_center_hub", "water_meter_face"],
      colors: [14, 12, 6],
      style: "pingpong",
      ms: 420
    }
  ],
  loops: [
    {
      name: "sparks",
      at: [236, 135],
      frames: [
        ["....e...", "...e.e..", "....e...", "........"],
        ["...e....", "....e...", "..e...e.", "........"],
        ["........", "...e....", "....e...", "...e...."]
      ],
      style: "loop",
      ms: 300
    }
  ],
  titleAt: "top"
};

export const boxart = {
  shot: "the icon composition; cellar palette; the glowing reservoir valve wheel locked beneath a ghostly barbershop chair; will the dry town drink again?",
  draw: `rect bg_top 0,0,480,304 0
rect wall_back 0,0,480,240 fade:8,0/240,40/240,240
rect wainscot 0,160,480,80 fade:6,0/240,160/240,240 e0
line baseboard 0,238 480,238 c0
rect floor_tiles 0,240,480,64 fade:6,0/240,240/240,304
line tile_d1 40,240 0,304 c0
line tile_d2 100,240 40,304 c0
line tile_d3 160,240 100,304 c0
line tile_d4 220,240 180,304 c0
line tile_d5 280,240 260,304 c0
line tile_d6 340,240 340,304 c0
line tile_d7 400,240 420,304 c0
line tile_d8 460,240 480,280 c0
line tile_h1 0,256 480,256 c0
line tile_h2 0,276 480,276 c0
rect mirror_frame 160,18,160,132 6 e0
rect mirror_glass 166,24,148,120 fade:1,8/240,24/240,144
line mirror_shimmer1 180,24 170,144 c9
line mirror_shimmer2 186,24 176,144 c9
poly mirror_crack 280,30 264,68 274,90 256,128 0
rect shelf 130,148,220,10 6 e0
rect shelf_shadow 130,158,220,8 mix:0,6@0.3
rect bottle1 146,124,10,24 1 e0
rect bottle1_neck 149,118,4,6 1
rect bottle2 164,128,12,20 4 e0
rect bottle2_neck 168,122,4,6 4
rect jar1 310,130,16,18 7 e0
rect jar1_lid 308,126,20,4 0
rect tonic 334,120,14,28 14 e0
rect tonic_neck 338,114,6,6 14
rect glow_amb 140,40,200,220 mix:,14@0.15
ellipse glow_core 240,160,110,110 mix:,14@0.25
ellipse glow_bright 240,170,70,70 mix:,14@0.35
ellipse pipe_pit 240,252,82,34 0
ellipse pipe_rim 240,250,80,32 8 e0
ellipse pipe_inner 240,250,72,26 0
rect pipe_riser 228,212,24,42 8 e0
rect pipe_joint 222,228,36,10 0 e8
ellipse valve_shadow 240,212,58,22 0
ellipse valve_glow 240,202,62,26 mix:,14@0.4
ellipse valve_outer 240,200,56,22 4 e0
ellipse valve_inner 240,200,44,16 0 e4
rect valve_spoke_h 186,198,108,4 14 e0
rect valve_spoke_v 238,180,4,40 14 e0
poly valve_spoke_d1 200,188 280,212 278,214 198,190 12
poly valve_spoke_d2 200,212 280,188 282,190 202,214 12
ellipse valve_hub 240,200,12,8 14 e0
ellipse chair_base 240,234,38,14 8 e0
rect chair_stem 236,182,8,54 7 e0
rect chair_footrest_bar 214,196,52,4 0
rect chair_footrest 210,194,60,8 8 e0
rect chair_seat_base 208,172,64,12 0 e8
rect chair_cushion 210,162,60,12 4 e0
rect chair_arm_l 198,142,8,26 8 e0
rect chair_arm_r 274,142,8,26 8 e0
rect chair_armrest_l 194,140,16,4 6 e0
rect chair_armrest_r 270,140,16,4 6 e0
rect chair_back_bracket 234,120,12,44 0
rect chair_back 214,102,52,56 4 e0
rect chair_headrest 224,84,32,16 4 e0
rect chair_headrest_stem 236,98,8,6 8
poly ghost_aura 180,12 300,12 312,170 168,170 mix:,9@0.25
poly ghost_shroud 192,20 288,20 298,150 182,150 mix:,1@0.35
ellipse ghost_head 240,48,18,24 9
poly ghost_torso 214,72 266,72 276,144 204,144 9
poly ghost_apron 222,80 258,80 264,140 216,140 15
rect ghost_strap_l 226,72,4,12 15
rect ghost_strap_r 250,72,4,12 15
ellipse eye_l 232,46,3,5 0
ellipse eye_r 248,46,3,5 0
dots eye_tears 232,54 232,58 248,54 248,58 c9
poly shears_blade1 248,110 262,82 264,84 252,112 15
poly shears_blade2 244,110 230,82 228,84 240,112 15
ellipse shears_handle1 254,114,4,6 7 e0
ellipse shears_handle2 238,114,4,6 7 e0
rect pole_l 42,40,22,120 7 e0
rect pole_top_l 38,30,30,12 14 e0
rect pole_bot_l 38,158,30,12 14 e0
poly stripe_r1 42,48 64,62 64,74 42,60 4
poly stripe_r2 42,82 64,96 64,108 42,94 4
poly stripe_r3 42,116 64,130 64,142 42,128 4
poly stripe_b1 42,65 64,79 64,91 42,77 1
poly stripe_b2 42,99 64,113 64,125 42,111 1
poly stripe_b3 42,133 64,147 64,159 42,145 1
rect pole_r 416,40,22,120 7 e0
rect pole_top_r 412,30,30,12 14 e0
rect pole_bot_r 412,158,30,12 14 e0
poly stripe2_r1 416,48 438,62 438,74 416,60 4
poly stripe2_r2 416,82 438,96 438,108 416,94 4
poly stripe2_r3 416,116 438,130 438,142 416,128 4
poly stripe2_b1 416,65 438,79 438,91 416,77 1
poly stripe2_b2 416,99 438,113 438,125 416,111 1
poly stripe2_b3 416,133 438,147 438,159 416,145 1
rect cobweb_l 0,0,60,50 mix:0,7@0.25
line web_line1 0,0 52,38 c7
line web_line2 0,20 40,0 c7
rect cobweb_r 420,0,60,50 mix:0,7@0.25
line web_line3 480,0 428,38 c7
line web_line4 480,20 440,0 c7
dots dust_motes 210,80 270,95 190,130 290,140 220,190 260,210 180,220 300,225 c14
rect drop_shadow 0,298,480,6 fade:0,6/240,298/240,304`,
  titleAt: "bottom"
};

// The colour the cover and the box art stand on, as the world states it (BRIEF.md §7); a world that states none has none: the game measures it from the rooms.
export const bg = 6;
