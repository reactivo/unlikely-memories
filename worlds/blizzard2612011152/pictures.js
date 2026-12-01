// Pictures for "Blizzard of Sixty-Nine" (shared by the world's languages): one per room (16) and one per ending (2), as the world's AI drew them in the short notation
// (BRIEF.md §7); the poster of its page (cover) and its box art. Written by tools/world.mjs add from the hand-in.

export default {
  dorm_room: {
    version: 1,
    shot: "storm: frosted window against a raging blizzard, casting cold light into a freezing 1969 dorm room with a {heavy door} leading north, a desk, and frost on the floor; moves: blowing snow outside the panes.",
    draw: `rect back_wall 0,0,320,86 fade:8,0/160,0/160,86
rect floor 0,86,320,50 mix:8,0@0.6
line baseboard 0,86 319,86 c8
rect window_frame 42,12,80,64 0 e8
rect window_pane_tl 45,15,35,27 1
rect window_pane_tr 83,15,36,27 1
rect window_pane_bl 45,45,35,28 1
rect window_pane_br 83,45,36,28 1
line window_mullion_v 81,12 81,75 c0
line window_mullion_h 42,43 121,43 c0
rect snow_bg 45,15,74,58 9
dots snow_drift 45,68 46,69 47,70 48,70 52,71 58,72 84,70 92,71 105,72 112,71 118,72 c15
rect snow_storm_a 46,16,72,54 mix:9,15@0.25
dots snow_flakes 48,18 55,22 62,35 70,20 78,40 85,25 92,38 100,19 108,30 114,24 52,48 65,58 75,50 88,60 98,52 105,62 c15
dots frost_corners 45,15 46,15 45,16 118,15 117,15 118,16 45,72 46,72 45,71 118,72 117,72 118,71 c15
rect window_sill 38,76,88,4 8 e0
line sill_highlight 39,76 125,76 c15
rect frozen_dorm_door 145,18,46,68 0 e8
rect door_panel_top 150,24,36,26 mix:8,0@0.5 e0
rect door_panel_bot 150,54,36,26 mix:8,0@0.5 e0
rect door_knob 180,51,3,4 7 e0
poly frost_door_bot 145,80 152,76 160,82 168,78 176,83 184,77 191,82 191,86 145,86 mix:15,8@0.4
line draft_frost 142,87 194,87 c15
dots floor_frost 138,89 146,88 155,90 162,88 174,91 182,89 190,92 198,88 150,93 168,94 185,95 c9
rect radiator 48,82,32,24 8 e0
line rad_fin1 52,83 52,105 c0
line rad_fin2 56,83 56,105 c0
line rad_fin3 60,83 60,105 c0
line rad_fin4 64,83 64,105 c0
line rad_fin5 68,83 68,105 c0
line rad_fin6 72,83 72,105 c0
line rad_fin7 76,83 76,105 c0
line rad_top 48,82 79,82 c7
rect desk_top 220,68,72,6 8 e0
line desk_highlight 220,68 291,68 c7
rect desk_leg_l 224,74,4,32 0
rect desk_leg_r 284,74,4,32 0
rect desk_drawers 262,74,24,28 8 e0
line drawer_seam1 262,83 285,83 c0
line drawer_seam2 262,92 285,92 c0
line drawer_handle1 271,78 277,78 c7
line drawer_handle2 271,87 277,87 c7
line drawer_handle3 271,96 277,96 c7
rect chair_seat 234,84,20,4 0
rect chair_back 234,68,20,16 8 e0
line chair_leg_l 236,88 236,108 c0
line chair_leg_r 250,88 250,108 c0
rect desk_lamp_base 228,66,8,2 0
line desk_lamp_neck 232,66 235,56 c0
poly desk_lamp_shade 232,56 242,54 240,58 0
rect floor_shadow 40,106,180,24 mix:,0@0.7
poly window_light_cast 44,86 118,86 142,126 30,126 mix:,9@0.25`,
    cycles: [
      {
        name: "blizzard_snow",
        areas: ["snow_flakes"],
        colors: [15, 9],
        style: "pingpong",
        scatter: true,
        ms: 320
      }
    ],
    overlays: [
      { object: "heavy_coat", at: [236, 70] },
      { object: "transistor_radio", at: [244, 52] },
      { object: "exam_sheet", at: [232, 64] }
    ]
  },
  dorm_hallway: {
    version: 1,
    shot: "institution: long draughty corridor with {doors} leading north to the frosted campus exit {doorway}, moves: flicker of the ceiling fixture",
    draw: `rect bg 0,0,320,136 0
rect ceil 0,0,320,38 fade:8,0/160,0/160,38
poly ceil_persp 0,0 320,0 200,32 120,32 fade:8,0/160,0/160,32
poly floor 0,102 320,102 200,76 120,76 fade:7,8/160,136/160,76
poly wall_l 0,0 120,32 120,76 0,102 fade:8,0/0,50/120,50
poly wall_r 320,0 200,32 200,76 320,102 fade:8,0/320,50/200,50
rect end_wall 120,32,80,44 8
rect north_frame 144,40,32,36 0
rect north_glass 146,42,28,34 mix:9,15@0.6
rect north_transom 146,42,28,8 mix:1,9@0.4
line north_mullion_v 160,42 160,76 c0
line north_mullion_h 146,58 174,58 c0
rect snow_drift_out 146,66,28,10 15
poly snow_corner_l 146,72 154,76 146,76 15
poly snow_corner_r 174,72 166,76 174,76 15
rect end_trim 120,74,80,2 0
line end_base 120,76 200,76 c0
line base_l 0,102 120,76 c0
line base_r 320,102 200,76 c0
line corn_l 0,0 120,32 c0
line corn_r 320,0 200,32 c0
rect door_l1 18,36,28,60 mix:8,0@0.7 e0
line door_l1_top 18,36 46,39 c0
line door_l1_bot 18,96 46,92 c0
line door_l1_right 46,39 46,92 c0
rect door_l1_num 30,50,4,2 7
rect door_l2 76,34,20,44 mix:8,0@0.6 e0
line door_l2_top 76,34 96,33 c0
line door_l2_bot 76,78 96,77 c0
line door_l2_right 96,33 96,77 c0
rect door_r1 274,36,28,60 mix:8,0@0.7 e0
line door_r1_top 274,39 302,36 c0
line door_r1_bot 274,92 302,96 c0
line door_r1_left 274,39 274,92 c0
rect door_r1_num 286,50,4,2 7
rect door_r2 224,34,20,44 mix:8,0@0.6 e0
line door_r2_top 224,33 244,34 c0
line door_r2_bot 224,77 244,78 c0
line door_r2_left 224,33 224,77 c0
poly arch_west 0,12 28,20 28,110 0,136 0
line arch_w_edge 28,20 28,110 c8
rect lounge_shadow 22,22,6,86 mix:0,8@0.3
rect lamp_box 152,14,16,4 0
rect fixture 153,16,14,2 15
ellipse glow_halo_3 160,18,28,10 mix:,15@0.15
ellipse glow_halo_2 160,18,18,6 mix:,15@0.3
ellipse glow_halo_1 160,17,9,3 15
ellipse floor_pool_2 160,88,36,12 mix:,15@0.25
ellipse floor_pool_1 160,88,18,6 mix:,15@0.4
line cold_draft_1 148,77 156,79 c15
line cold_draft_2 164,78 172,77 c15
line cold_draft_3 140,82 150,85 c9
line cold_draft_4 170,84 182,86 c9
line cold_draft_5 132,90 148,93 c15
line cold_draft_6 172,92 188,94 c15
line frost_door_l1 18,95 46,91 c15
line frost_door_l2 76,77 96,76 c15
line frost_door_r1 274,91 302,95 c15
line frost_door_r2 224,76 244,77 c15
line seam_floor_l 64,112 136,80 c8
line seam_floor_r 256,112 184,80 c8
line seam_floor_m 160,136 160,88 c8
rect skirting_shadow 120,76,80,1 0
rect trim_post_l 143,40,1,36 8
rect trim_post_r 176,40,1,36 8`,
    cycles: [
      { name: "fixture_buzz", areas: ["glow_halo_1"], colors: [15, 7], style: "flicker", ms: [500, 2400] }
    ],
    overlays: []
  },
  common_lounge: {
    version: 1,
    shot: "lamplight: dim college lounge with an empty brick {hearth} on the north wall, tall window showing the blizzard, central coffee table, sofa cushions, doorway east; moves: snow outside window",
    draw: `rect back_wall 0,0,320,86 fade:6,0/160,0/160,86
rect floor 0,86,320,50 fade:0,6/160,86/160,136
rect baseboard 0,83,320,4 0
rect win_recess 30,12,60,68 0
rect win_sky 34,16,52,60 1
rect win_snow_drift 34,64,52,12 mix:9,15@0.4
line win_mullion_v 60,16 60,76 c0
line win_mullion_h 34,44 86,44 c0
rect win_sill 28,76,64,4 mix:8,0@0.5 e0
dots blizzard_snow 38,20 45,35 52,22 70,30 80,25 42,50 65,58 75,48 55,62 82,65 c15
dots blizzard_dots2 36,28 48,18 63,26 78,38 40,42 58,40 72,52 46,65 c9
rect door_recess 270,22,42,64 0
rect door_opening 272,24,38,62 1
poly door_hall_floor 272,78 310,78 310,86 272,86 mix:8,0@0.5
line door_frame_top 269,21 313,21 c6
line door_frame_l 269,21 269,86 c6
rect fire_place_base 118,28,84,58 mix:6,4@0.3 e0
rect fire_place_mantel 112,24,96,6 6 e0
line fire_place_mantel_top 113,24 207,24 c14
rect fire_place_lip 116,30,88,2 0
line fire_place_mortar1 118,40 202,40 c0
line fire_place_mortar2 118,52 202,52 c0
line fire_place_mortar3 118,64 202,64 c0
line fire_place_mortar4 118,76 202,76 c0
rect fire_place_chimney 126,0,68,24 mix:6,0@0.4 e0
rect fire_place 134,42,52,44 0
rect fire_place_open 134,42,52,44 0
rect fire_place_hearth 122,84,76,8 mix:8,0@0.6 e0
line fire_place_inner_arch 136,42 184,42 c8
rect fire_place_grate 144,76,32,8 0
line fire_place_grate_bar1 148,74 148,84 c8
line fire_place_grate_bar2 154,74 154,84 c8
line fire_place_grate_bar3 160,74 160,84 c8
line fire_place_grate_bar4 166,74 166,84 c8
line fire_place_grate_bar5 172,74 172,84 c8
rect sofa_shadow 226,88,44,14 mix:,0@0.7
poly sofa_back 232,60 266,60 266,78 232,78 mix:4,0@0.4 e0
poly sofa_seat 228,74 266,74 262,90 224,90 4 e0
line sofa_edge 224,74 228,90 c12
rect table_shadow 130,102,60,18 mix:,0@0.7
poly table_top 132,96 188,96 182,108 126,108 6 e0
line table_lit 132,96 188,96 c14
rect table_leg_l 128,108,4,14 0
rect table_leg_r 180,108,4,14 0
rect table_leg_bl 134,106,3,12 mix:6,0@0.5
rect table_leg_br 184,106,3,12 mix:6,0@0.5
poly cushion_shadow1 96,106 122,106 118,118 92,118 mix:,0@0.7
poly cushion1 98,102 120,102 116,114 94,114 12 e0
line cushion1_crease 100,108 114,108 c4
poly cushion_shadow2 196,112 222,112 218,124 192,124 mix:,0@0.7
poly cushion2 198,108 220,108 216,120 194,120 mix:14,6@0.4 e0
line cushion2_crease 200,114 214,114 c6
poly lamp_cone 160,0 120,96 200,96 mix:,14@0.1
rect cord 160,0,1,18 0
poly shade 154,18 166,18 170,24 150,24 6 e0
ellipse bulb 160,25,3,2 14
line baseboard_right 220,83 270,83 c0
line baseboard_left 0,83 118,83 c0`,
    cycles: [
      {
        name: "blizzard",
        areas: ["blizzard_snow", "blizzard_dots2"],
        style: "scroll",
        dir: "down",
        ms: 70
      }
    ],
    overlays: [{ object: "snow_shovel", at: [104, 58] }, { object: "rubber_ball", at: [148, 100] }]
  },
  quad_walkway: {
    version: 1,
    shot: "storm: bare snowbound quad walkway with a buried {pipe} under a frozen building ledge, twisted {trees}, deep drifts; moves: driving snow.",
    draw: `rect sky 0,0,320,70 fade:8,1/160,0/160,70
rect horizon 0,60,320,20 mix:8,1@0.5
poly bldg_west 0,25 0,85 70,75 70,25 8
poly bldg_west_roof 0,22 72,22 70,25 0,25 15
rect win_w1 12,35,10,18 mix:14,6@0.4
rect win_w2 34,35,10,18 mix:14,6@0.4
rect win_w3 54,35,8,18 0
poly bldg_east 250,20 320,20 320,90 250,80 8
poly bldg_east_roof 248,18 320,18 320,20 250,20 15
rect win_e1 262,32,12,20 mix:14,6@0.3
rect win_e2 288,32,12,20 1
poly far_drifts 0,68 60,65 120,68 180,64 240,68 320,63 320,80 0,80 mix:9,8@0.5
poly mid_drifts 0,78 45,74 110,79 170,73 235,78 320,75 320,105 0,105 9
poly path_cut 90,135 120,78 145,78 190,135 mix:8,9@0.5
poly drift_left 0,95 65,90 125,108 80,135 0,135 15
poly drift_left_shade 0,102 60,98 115,115 70,135 0,135 mix:9,8@0.4
poly drift_right 175,105 240,88 320,92 320,135 160,135 15
poly drift_right_shade 185,112 250,96 320,100 320,135 170,135 mix:9,8@0.4
poly tree_trunk_l 55,42 61,42 64,88 52,88 0
line tree_b1 57,55 35,42 c0
line tree_b2 58,50 40,32 c0
line tree_b3 60,46 75,30 c0
line tree_b4 59,58 78,50 c0
line tree_b5 40,32 30,28 c0
line tree_snow_1 36,41 57,54 c15
line tree_snow_2 42,31 58,49 c15
line tree_snow_3 61,46 74,31 c15
poly tree_trunk_r 225,38 231,38 234,85 222,85 0
line tree_rb1 228,52 208,40 c0
line tree_rb2 229,48 214,28 c0
line tree_rb3 230,44 245,28 c0
line tree_rb4 230,56 248,46 c0
line tree_rsnow_1 209,39 228,51 c15
line tree_rsnow_2 215,27 229,47 c15
line tree_rsnow_3 231,44 244,29 c15
poly wall_corner 0,80 38,76 38,135 0,135 8
line wall_edge 38,76 38,135 c0
poly wall_coping 0,78 40,74 40,77 0,81 15
rect pipe_opening_bracket1 26,88,8,3 0
rect pipe_opening_bracket2 26,114,8,3 0
rect pipe_opening 27,82,6,42 mix:8,0@0.5 e0
line pipe_opening_lip 26,124 34,124 c0
ellipse pipe_opening_mouth 30,125,3,2 0
poly pipe_opening_snow 25,123 35,123 38,132 22,132 15
poly drift_pipe_base 15,126 44,126 50,135 10,135 mix:15,9@0.3
rect lamp_pole 146,62,3,24 0
rect lamp_head 144,58,7,4 0
rect lamp_glow 145,59,5,3 14
ellipse lamp_halo 147,60,14,8 mix:,14@0.2
line ridge_1 100,118 140,112 c15
line ridge_2 165,122 210,116 c15
line ridge_3 75,98 105,94 c15
dots flurries_a 20,15 45,28 88,12 115,35 152,18 190,40 230,15 275,32 305,10 60,55 130,68 210,60 280,72 15,85 95,92 170,88 245,95 40,120 120,128 200,122 290,118 c15
dots flurries_b 22,18 47,31 90,15 117,38 154,21 192,43 232,18 277,35 307,13 62,58 132,71 212,63 282,75 17,88 97,95 172,91 247,98 42,123 122,131 202,125 292,121 c9`,
    cycles: [{ name: "snowfall", areas: ["flurries_a", "flurries_b"], style: "scroll", dir: "down", ms: 60 }],
    overlays: [{ object: "janitor_key", at: [32, 126] }]
  },
  science_lobby: {
    version: 1,
    shot: "institution: cold dim university foyer with locked glass {cases}, passages leading {north}, {east}, {west}, and a stairwell going {down}; moves: nothing",
    draw: `rect back_wall 0,0,320,80 fade:8,0/160,0/160,80
rect ceiling 0,0,320,24 mix:8,0@0.7
line ceil_crease 0,24 320,24 c8
poly floor 0,80 320,80 320,136 0,136 fade:7,8/160,80/160,136
rect north_frame 126,22,68,59 0
rect north_hall 130,26,60,55 fade:8,0/160,26/160,81
line north_sill 126,81 194,81 c7
rect west_passage 0,16,46,90 0
poly west_arch 46,16 46,106 38,100 38,24 mix:8,0@0.5 e0
line west_floor 0,106 46,106 c8
rect east_passage 274,16,46,90 0
poly east_arch 274,16 274,106 282,100 282,24 mix:8,0@0.5 e0
line east_floor 274,106 320,106 c8
poly stair_well 212,82 258,82 270,126 216,126 0
line stair_edge 212,82 258,82 c8
line stair_front 216,126 270,126 c0
line stair_step1 218,92 259,92 c8
line stair_step2 217,100 262,100 c8
line stair_step3 216,108 265,108 c8
line stair_step4 216,116 268,116 c8
line rail_post1 216,126 216,102 c7
line rail_post2 270,126 270,102 c7
line rail_top 216,102 270,102 c7
rect fixture 148,22,24,3 15
ellipse glow 160,23,20,4 mix:,15@0.3
rect case_left 56,38,34,44 mix:8,0@0.5 e0
rect case_l_glass 58,41,30,28 mix:7,0@0.7 e8
rect case_l_base 56,70,34,12 8 e0
line case_l_shelf 59,54 87,54 c7
poly case_specimen_l 70,50 74,48 76,54 68,54 2 e0
rect case_right 88,38,28,44 mix:8,0@0.5 e0
rect case_r_glass 90,41,24,28 mix:7,0@0.7 e8
rect case_r_base 88,70,28,12 8 e0
line case_r_shelf 91,54 111,54 c7
poly case_specimen_r 98,65 101,62 104,65 103,70 97,70 10 e0
rect case_far_r 200,42,10,38 mix:8,0@0.5 e0
rect case_fr_glass 201,44,8,24 mix:7,0@0.7 e8
rect case_fr_base 200,68,10,12 8 e0
line floor_seam1 50,96 270,96 c8
line floor_seam2 30,114 290,114 c8
poly wax_glint1 90,92 110,92 116,94 96,94 mix:15,7@0.7
poly wax_glint2 140,100 174,100 180,102 146,102 mix:15,7@0.6
poly wax_glint3 120,118 160,118 166,120 126,120 mix:15,7@0.7
line shadow_l 56,82 90,82 c0
line shadow_r 88,82 116,82 c0
line shadow_fr 200,80 210,80 c0
rect baseboard_l 46,78,80,3 0
rect baseboard_r 194,78,80,3 0`,
    cycles: [],
    overlays: []
  },
  lecture_hall: {
    version: 1,
    shot: "storm; the freezing dark lecture hall tiered with curved wooden desks facing a demonstration table and {chalkboard}; exits west and south; moves: nothing",
    draw: `rect bg 0,0,320,136 0
rect back_wall 0,0,320,80 fade:8,0/160,0/160,80
rect chalkboard_frame 76,8,168,54 0
rect chalkboard 78,10,164,50 8 e0
line chalkboard_inner 79,11 241,11 c0
line chalkboard_ledge 75,60 245,60 c8
rect chalkboard_tray 76,61,168,2 0
dots chalk_scrawls 88,24 89,24 90,25 91,24 93,26 94,27 100,20 101,21 101,22 102,20 105,22 106,22 130,30 131,30 132,31 135,28 136,29 180,22 181,22 182,23 184,21 185,21 210,35 211,35 212,36 215,34 c7
dots chalk_tray_bits 110,60 114,60 160,60 200,60 c15
rect door_w_frame 8,24,38,68 0
rect door_w 10,26,34,66 fade:1,0/10,26/44,92
line door_w_edge 44,24 44,92 c8
rect stage_floor 0,72,320,24 mix:8,0@0.6
rect demo_table_shadow 110,88,100,8 mix:,0@0.7
poly demo_table_leg_l 118,74 122,74 122,90 118,90 0
poly demo_table_leg_r 198,74 202,74 202,90 198,90 0
rect demo_table_base 116,70,88,6 0
poly demo_table_top 112,66 208,66 214,71 106,71 8 e0
line demo_table_highlight 107,67 213,67 c7
rect tier_1_riser 0,90,320,8 0
poly tier_1_desk 0,84 320,84 320,90 0,90 mix:8,1@0.5 e0
line tier_1_edge 0,84 320,84 c9
poly desk_1_leg_1 40,86 44,86 44,98 40,98 0
poly desk_1_leg_2 100,86 104,86 104,98 100,98 0
poly desk_1_leg_3 160,86 164,86 164,98 160,98 0
poly desk_1_leg_4 220,86 224,86 224,98 220,98 0
poly desk_1_leg_5 280,86 284,86 284,98 280,98 0
rect tier_2_riser 0,102,320,10 0
poly tier_2_desk 0,96 320,96 320,103 0,103 mix:8,1@0.6 e0
line tier_2_edge 0,96 320,96 c9
rect tier_2_seat_1 50,100,24,6 8 e0
rect tier_2_seat_2 110,100,24,6 8 e0
rect tier_2_seat_3 170,100,24,6 8 e0
rect tier_2_seat_4 230,100,24,6 8 e0
rect tier_3_riser 0,116,320,12 0
poly tier_3_desk 0,110 320,110 320,118 0,118 mix:8,0@0.5 e0
line tier_3_edge 0,110 320,110 c8
rect tier_3_seat_1 40,114,30,8 mix:8,0@0.4 e0
rect tier_3_seat_2 100,114,30,8 mix:8,0@0.4 e0
rect tier_3_seat_3 160,114,30,8 mix:8,0@0.4 e0
rect tier_3_seat_4 220,114,30,8 mix:8,0@0.4 e0
rect tier_3_seat_5 280,114,30,8 mix:8,0@0.4 e0
poly foreground_shadow 0,128 320,128 320,136 0,136 0
line aisle_l 60,84 30,136 c0
line aisle_r 260,84 290,136 c0
rect frost_patch_1 12,28,6,18 mix:9,15@0.3
rect frost_patch_2 130,68,14,2 mix:9,15@0.4
rect frost_patch_3 216,97,22,2 mix:9,15@0.3`,
    cycles: [],
    overlays: []
  },
  chemistry_lab: {
    version: 1,
    shot: "institution: long stone {bench} under snowy window, laboratory {glassware} racks; moves: nothing",
    draw: `rect back_wall 0,0,320,86 fade:8,0/160,0/160,86
rect window_frame 100,10,120,48 mix:8,0@0.5 e0
rect window_glass 104,14,112,40 1
poly snow_pane_l 104,36 104,54 130,54 118,36 15
poly snow_pane_r 186,30 216,42 216,54 170,54 15
line window_mullion_v 160,14 160,54 c0
line window_mullion_h 104,34 216,34 c0
dots snow_drift 106,32 108,31 162,32 165,33 210,38 c15
rect floor 0,86,320,50 mix:8,0@0.75
line floor_seam 0,86 320,86 c0
rect west_exit 0,28,36,66 0
line west_frame 36,28 36,94 c8
rect shelf_upright_l 72,12,4,74 0
rect shelf_upright_r 244,12,4,74 0
rect shelf_board_1 68,36,184,3 8
line shelf_edge_1 68,39 252,39 c0
rect shelf_board_2 68,58,184,3 8
line shelf_edge_2 68,61 252,61 c0
rect shelf_board_3 68,76,184,3 8
line shelf_edge_3 68,79 252,79 c0
rect beaker_1 80,48,8,10 7 e0
rect beaker_1_rim 79,48,10,2 15
rect flask_neck_1 144,46,4,6 7
poly flask_body_1 140,58 152,58 148,52 144,52 7
line flask_rim_1 143,46 149,46 c15
rect beaker_2 220,68,10,11 7 e0
line beaker_2_rim 219,68 231,68 c15
line beaker_2_liquid 221,75 229,75 c8
poly tubing_curve 166,54 172,44 182,44 188,54 186,55 181,46 173,46 167,55 7
rect rack_tube_1 198,62,3,14 7 e0
rect rack_tube_2 203,62,3,14 7 e0
rect rack_tube_3 208,62,3,14 7 e0
poly stone_bench_top 40,84 280,84 300,102 20,102 0
rect bench_lip 20,102,280,3 8
rect bench_face 20,105,280,31 fade:8,0/160,105/160,136
rect bench_cabinet_l 34,108,70,24 mix:8,0@0.5 e0
rect bench_cabinet_r 216,108,70,24 mix:8,0@0.5 e0
line cabinet_split_l 69,108 69,132 c0
line cabinet_split_r 251,108 251,132 c0
rect faucet_stem 158,74,4,10 8
poly faucet_neck 158,74 162,74 164,68 156,68 7
line faucet_nozzle 156,68 156,72 c15
rect sink_cutout 150,86,20,10 0
line sink_edge 149,86 171,86 c7
rect stool_top 150,114,20,4 mix:8,0@0.6 e0
line stool_leg_1 153,118 150,135 c0
line stool_leg_2 167,118 170,135 c0
line stool_crossbar 152,128 168,128 c8
line bench_highlight 40,84 280,84 c7
line lip_highlight 20,102 300,102 c15
dots glassware_glints 81,49 145,47 221,69 204,63 c15`,
    cycles: [],
    overlays: [{ object: "matchbook", at: [74, 88] }, { object: "solvent_bottle", at: [228, 86] }]
  },
  boiler_room: {
    version: 1,
    shot: "cellar; cold subterranean chamber with an enormous iron {furnace} and stairs leading up; moves: nothing",
    draw: `rect back_wall 0,0,320,136 fade:8,0/160,0/160,110
rect concrete_floor 0,104,320,32 mix:8,0@0.6 e0
line floor_crease 0,104 320,104 c0
rect pipe_horiz_top 0,12,320,8 mix:7,8@0.5 e0
line pipe_shine_top 0,14 320,14 c7
rect pipe_horiz_mid 0,26,320,6 mix:8,0@0.5 e0
line pipe_shine_mid 0,28 320,28 c7
rect pipe_down_l 34,0,8,104 mix:7,8@0.4 e0
line pipe_down_l_hi 36,0 36,104 c7
rect pipe_down_r 288,0,10,104 mix:7,8@0.4 e0
line pipe_down_r_hi 290,0 290,104 c7
poly stair_beam_1 220,104 220,54 260,20 274,20 274,104 mix:8,0@0.7 e0
rect stair_step_1 216,96,46,8 8 e0
line stair_tread_1 216,96 262,96 c7
rect stair_step_2 224,84,42,8 8 e0
line stair_tread_2 224,84 266,84 c7
rect stair_step_3 232,72,38,8 8 e0
line stair_tread_3 232,72 270,72 c7
rect stair_step_4 240,60,34,8 8 e0
line stair_tread_4 240,60 274,60 c7
rect stair_step_5 248,48,30,8 8 e0
line stair_tread_5 248,48 278,48 c7
rect stair_step_6 256,36,26,8 8 e0
line stair_tread_6 256,36 282,36 c7
rect stair_step_7 264,24,22,8 8 e0
line stair_tread_7 264,24 286,24 c7
rect stair_exit_dark 266,0,30,24 0
line stair_rail_post1 218,96 218,72 c0
line stair_rail_post2 234,72 234,48 c0
line stair_rail_post3 250,48 250,24 c0
line stair_rail_post4 266,24 266,0 c0
line stair_handrail 218,72 266,0 c7
rect vent_shaft 12,50,18,34 mix:8,0@0.8 e0
line vent_slot1 15,58 27,58 c0
line vent_slot2 15,66 27,66 c0
line vent_slot3 15,74 27,74 c0
ellipse furnace_shadow 142,122,62,14 mix:0,@0.7
rect furnace_base 88,102,108,18 0
rect furnace_base_lip 86,100,112,4 mix:8,0@0.6 e0
rect furnace_main 90,44,104,58 mix:8,0@0.7 e0
rect furnace_top 96,32,92,14 mix:8,0@0.5 e0
rect furnace_stack 128,12,28,22 mix:8,0@0.8 e0
line furnace_stack_rim 126,12 158,12 c7
line furnace_pipe_top 132,12 132,0 c8
line furnace_pipe_top2 152,12 152,0 c8
line furnace_rim_top 90,44 194,44 c7
line furnace_rim_mid 90,72 194,72 c0
line furnace_side_hi 92,45 92,100 c7
line furnace_side_sh 192,45 192,100 c0
ellipse gauge_body 110,54,7,7 mix:7,8@0.4 e0
ellipse gauge_dial 110,54,5,5 15
line gauge_needle 110,54 112,51 c4
ellipse gauge_body2 174,54,7,7 mix:7,8@0.4 e0
ellipse gauge_dial2 174,54,5,5 15
line gauge_needle2 174,54 172,52 c4
rect boiler_furnace 112,68,60,34 mix:8,0@0.9 e0
rect boiler_furnace_rim 110,66,64,38 mix:7,8@0.5 e0
line boiler_furnace_crease 142,68 142,102 c0
rect boiler_furnace_hinge1 110,72,3,6 7 e0
rect boiler_furnace_hinge2 110,92,3,6 7 e0
rect boiler_furnace_latch 168,82,5,6 7 e0
line boiler_furnace_grate1 122,84 136,84 c0
line boiler_furnace_grate2 122,88 136,88 c0
line boiler_furnace_grate3 148,84 162,84 c0
line boiler_furnace_grate4 148,88 162,88 c0
rect boiler_furnace_open_cavity 112,68,60,34 0 e0
rect boiler_furnace_open_floor 114,94,56,8 mix:8,0@0.8
poly boiler_furnace_open_door 112,68 94,62 94,106 112,102 mix:8,0@0.6 e0
line boiler_furnace_open_hinge 112,68 112,102 c7
rect coal_bucket 64,106,18,14 mix:8,0@0.8 e0
line bucket_handle 64,108 72,98 c7
line bucket_handle2 72,98 82,108 c7
rect drip_puddle 48,118,20,4 mix:1,0@0.6
dots floor_grit 28,112 39,122 72,126 102,128 205,116 220,124 280,118 c8`,
    cycles: [],
    overlays: []
  },
  library_foyer: {
    version: 1,
    shot: "eerie: green slate foyer looking north into {reading room}, flanked by doorways to {archives} west and {doors} east; moves: nothing",
    draw: `rect sky_back 0,0,320,136 0
rect wall_back 0,0,320,80 fade:2,0/160,0/160,80
rect floor 0,80,320,56 fade:2,0/160,135/160,80
line baseboard 0,80 320,80 c10
poly arch_north_shadow 118,16 202,16 202,80 118,80 0
rect arch_north 120,18,80,62 0
poly read_room_floor 120,68 200,68 200,80 120,80 mix:2,0@0.7
rect north_door_frame 116,14,88,66 mix:10,2@0.5 e0
rect north_opening 122,20,76,60 0
rect north_warm_light 124,30,72,40 mix:14,2@0.8
line north_mullion 160,20 160,80 c0
rect west_door_shadow 20,24,40,60 0
poly west_arch 24,20 56,24 56,80 24,80 mix:2,0@0.6 e0
rect west_opening 26,26,28,54 0
poly east_arch 264,24 296,20 296,80 264,80 mix:2,0@0.6 e0
rect east_doors 266,24,28,56 0
rect east_glass_l 268,28,10,24 mix:1,11@0.5 e0
rect east_glass_r 280,28,10,24 mix:1,11@0.5 e0
rect east_panel_l 268,56,10,22 mix:2,0@0.8 e0
rect east_panel_r 280,56,10,22 mix:2,0@0.8 e0
line east_snow_drift 266,78 294,76 c15
line east_drift_mid 270,79 290,78 c11
line east_frost_1 269,30 274,38 c15
line east_frost_2 282,32 287,42 c15
rect pillar_l 88,10,16,70 mix:10,2@0.4 e0
rect pillar_r 216,10,16,70 mix:10,2@0.4 e0
rect pil_cap_l 86,10,20,4 10
rect pil_cap_r 214,10,20,4 10
rect pil_base_l 86,76,20,4 2
rect pil_base_r 214,76,20,4 2
line slate_grid_h1 0,86 320,86 c2
line slate_grid_h2 0,94 320,94 c2
line slate_grid_h3 0,104 320,104 c10
line slate_grid_h4 0,116 320,116 c10
line slate_grid_h5 0,130 320,130 c10
line slate_v1 40,80 30,135 c2
line slate_v2 80,80 72,135 c2
line slate_v3 120,80 114,135 c2
line slate_v4 160,80 160,135 c2
line slate_v5 200,80 206,135 c2
line slate_v6 240,80 248,135 c2
line slate_v7 280,80 290,135 c2
rect slate_tile_highlight1 126,95,32,8 mix:10,2@0.3
rect slate_tile_highlight2 164,105,34,10 mix:10,2@0.3
rect slate_tile_highlight3 76,105,36,10 mix:10,2@0.4
rect mat_melt 254,82,24,14 mix:0,2@0.8 e0
line mat_slush 256,84 274,84 c11
dots mat_drops 258,86 262,88 270,87 c15
ellipse ceiling_lamp 160,12,14,3 mix:14,10@0.2
rect lamp_chain 159,0,2,12 8
ellipse lamp_glow 160,14,36,8 mix:,14@0.2
ellipse lamp_pool 160,98,48,16 mix:,10@0.2
poly left_bench 4,94 36,86 36,92 4,102 mix:2,0@0.5 e0
poly left_bench_top 4,94 36,86 42,88 8,96 10
poly left_bench_leg1 8,96 8,108 12,108 12,96 0
poly left_bench_leg2 32,90 32,100 36,100 36,90 0
line west_moulding 22,20 22,80 c10
line east_moulding 298,20 298,80 c10`,
    cycles: [],
    overlays: []
  },
  reading_room: {
    version: 1,
    shot: "storm; driving snow through tall arched {windows} over dark oak {tables} and towering {bookcases}; an archway east toward campus gate; moves: driving snow.",
    draw: `rect back_wall 0,0,320,136 fade:8,0/160,0/160,110
rect floor 0,102,320,34 fade:0,8/160,135/160,102
poly win_arch_1 62,12 74,4 102,4 114,12 114,76 62,76 1
poly win_arch_2 134,12 146,4 174,4 186,12 186,76 134,76 1
poly win_arch_3 206,12 218,4 246,4 258,12 258,76 206,76 1
rect win_bg_1 64,14,48,62 9
rect win_bg_2 136,14,48,62 9
rect win_bg_3 208,14,48,62 9
rect snow_bg_1 64,14,48,62 mix:9,15@0.4
rect snow_bg_2 136,14,48,62 mix:9,15@0.4
rect snow_bg_3 208,14,48,62 mix:9,15@0.4
dots storm_drift_1 66,18 72,24 84,31 92,20 101,36 108,22 70,44 79,52 88,41 97,58 104,49 68,66 75,70 86,63 99,71 c15
dots storm_drift_2 138,21 144,17 153,28 162,19 171,33 179,25 142,42 151,50 160,39 169,55 178,46 140,68 149,61 158,72 172,64 c15
dots storm_drift_3 210,19 216,26 225,16 234,31 243,22 251,35 214,45 221,53 232,41 241,57 250,48 212,67 223,63 236,70 248,62 c15
line mullion_1a 88,4 88,76 c0
line mullion_1b 64,42 112,42 c0
line mullion_1c 64,60 112,60 c0
line mullion_2a 160,4 160,76 c0
line mullion_2b 136,42 184,42 c0
line mullion_2c 136,60 184,60 c0
line mullion_3a 232,4 232,76 c0
line mullion_3b 208,42 256,42 c0
line mullion_3c 208,60 256,60 c0
rect sill_1 60,76,56,4 8 e0
rect sill_2 132,76,56,4 8 e0
rect sill_3 204,76,56,4 8 e0
rect snow_drift_sill1 62,74,52,3 15
rect snow_drift_sill2 134,74,52,3 15
rect snow_drift_sill3 206,74,52,3 15
poly east_arch 282,34 294,22 319,22 319,114 282,114 0
line east_trim 281,35 293,21 319,21 c8
rect east_dark 286,28,34,86 0
poly case_left_back 0,16 42,28 42,120 0,132 8
poly case_left_front 0,16 38,27 38,121 0,132 0
rect shelf_l1 4,38,34,4 8
rect shelf_l2 4,58,34,4 8
rect shelf_l3 4,78,34,4 8
rect shelf_l4 4,98,34,4 8
rect books_l1 6,30,30,8 mix:1,8@0.5
rect books_l2 6,50,30,8 mix:0,8@0.3
rect books_l3 6,70,30,8 mix:1,8@0.4
rect books_l4 6,90,30,8 mix:0,8@0.5
rect case_bay1 116,32,16,80 0 e8
rect case_bay2 188,32,16,80 0 e8
rect bay1_books1 118,40,12,6 mix:8,9@0.4
rect bay1_books2 118,54,12,6 mix:8,1@0.5
rect bay1_books3 118,68,12,6 mix:8,0@0.5
rect bay1_books4 118,82,12,6 mix:8,1@0.4
rect bay1_books5 118,96,12,6 mix:8,0@0.5
rect bay2_books1 190,40,12,6 mix:8,9@0.4
rect bay2_books2 190,54,12,6 mix:8,1@0.5
rect bay2_books3 190,68,12,6 mix:8,0@0.5
rect bay2_books4 190,82,12,6 mix:8,1@0.4
rect bay2_books5 190,96,12,6 mix:8,0@0.5
poly table_mid_top 130,94 190,94 204,106 116,106 8 e0
line table_mid_edge 116,106 204,106 c9
rect table_mid_apron 120,106,80,4 0
rect table_mid_leg1 120,110,4,18 0
rect table_mid_leg2 196,110,4,18 0
rect table_mid_leg3 132,107,3,14 8
rect table_mid_leg4 185,107,3,14 8
poly table_mid_glow 134,95 186,95 196,105 124,105 mix:,9@0.25
poly table_left_top 52,98 102,98 114,112 40,112 8 e0
line table_left_edge 40,112 114,112 c9
rect table_left_apron 44,112,66,4 0
rect table_left_leg1 44,116,4,18 0
rect table_left_leg2 106,116,4,18 0
poly table_left_glow 54,99 100,99 108,111 46,111 mix:,9@0.25
poly table_right_top 218,98 268,98 280,112 206,112 8 e0
line table_right_edge 206,112 280,112 c9
rect table_right_apron 210,112,66,4 0
rect table_right_leg1 210,116,4,18 0
rect table_right_leg2 272,116,4,18 0
poly table_right_glow 220,99 266,99 274,111 212,111 mix:,9@0.25
rect lamp_base_mid 158,90,4,4 0
line lamp_stem_mid 160,86 160,90 c0
rect lamp_shade_mid 154,82,12,4 1
line lamp_rim_mid 154,86 166,86 c9
rect lamp_base_left 76,94,4,4 0
line lamp_stem_left 78,90 78,94 c0
rect lamp_shade_left 72,86,12,4 1
line lamp_rim_left 72,90 84,90 c9
rect lamp_base_right 244,94,4,4 0
line lamp_stem_right 246,90 246,94 c0
rect lamp_shade_right 240,86,12,4 1
line lamp_rim_right 240,90 252,90 c9
rect chair_mid 154,104,12,18 0
line chair_crest_mid 154,104 166,104 c8
rect chair_left 72,110,14,20 0
line chair_crest_left 72,110 86,110 c8
rect chair_right 240,110,14,20 0
line chair_crest_right 240,110 254,110 c8
rect snow_floor_l 42,126,78,6 mix:0,9@0.2
rect snow_floor_m 122,122,80,6 mix:0,9@0.2
rect snow_floor_r 208,126,76,6 mix:0,9@0.2`,
    cycles: [
      {
        name: "blizzard_drift",
        areas: ["storm_drift_1", "storm_drift_2", "storm_drift_3"],
        style: "scroll",
        dir: "down",
        ms: 70
      }
    ],
    overlays: []
  },
  archives: {
    version: 1,
    shot: "institution: heavy olive filing cabinets and metal desk under humming basement neon, {desk drawer} beneath table, east exit to {library foyer}, moves: nothing",
    draw: `rect back_wall 0,0,320,86 fade:8,0/160,0/160,86
rect ceiling 0,0,320,20 0
rect ceil_fixture 120,6,80,4 7
rect ceil_tube 126,8,68,2 15
ellipse tube_glow 160,9,50,8 mix:,15@0.15
rect floor 0,86,320,50 fade:8,0/160,135/160,86
line floor_seam 0,86 320,86 c0
rect shelf_unit_l 12,24,46,74 mix:8,0@0.5 e0
line sh_l1 12,42 58,42 c7
line sh_l2 12,60 58,60 c7
line sh_l3 12,78 58,78 c7
rect books_l1 15,30,38,12 2
rect books_l2 14,48,40,12 mix:2,8@0.5
rect books_l3 16,66,36,12 8
rect cabs_left 64,28,42,72 mix:2,8@0.5 e0
rect cab_l_f1 66,31,38,14 2 e8
rect cab_l_f2 66,48,38,14 2 e8
rect cab_l_f3 66,65,38,14 2 e8
rect cab_l_f4 66,82,38,14 mix:2,0@0.5 e0
line hndl_l1 81,38 89,38 c15
line hndl_l2 81,55 89,55 c15
line hndl_l3 81,72 89,72 c15
line hndl_l4 81,89 89,89 c7
rect arch_doorway 266,22,46,78 0
rect arch_door_frame 264,20,50,80 mix:8,0@0.5 e0
rect table_shadow 104,106,142,22 mix:,0@0.7
rect desk_top 108,68,134,7 7 e15
rect desk_face 110,75,130,5 8
rect desk_leg_l 112,75,6,36 8 e0
rect desk_leg_r 234,75,6,36 mix:8,0@0.5 e0
rect desk_cabinet 136,75,48,32 mix:2,8@0.4 e0
rect ledger_stack1 192,54,28,14 2 e0
rect ledger_stack2 195,46,22,8 8 e0
line ledger_rib 192,58 220,58 c15
rect desk_drawer 140,80,40,22 2 e7
line desk_drawer_handle 154,91 166,91 c15
rect desk_drawer_label 155,83,8,4 15
rect desk_drawer_open 140,80,40,8 2 e0
rect desk_drawer_open_cavity 140,88,40,18 0 e7
line desk_drawer_open_lip 138,106 182,106 c15
rect desk_drawer_open_front 138,100,44,14 2 e7
line desk_drawer_open_hndl 154,107 166,107 c15
ellipse lamp_pool 160,118,70,14 mix:,15@0.1`,
    cycles: [],
    overlays: [{ object: "flare_gun", at: [152, 91] }]
  },
  campus_gate: {
    version: 1,
    shot: "storm; howling blizzard across frozen campus gates; towering brick pillars framing the padlocked {iron gate}; snowdrifts burying the ground; moves: windblown snow flurries",
    draw: `rect sky 0,0,320,80 fade:0,8/160,0/160,80
rect horizon_snow 0,70,320,30 mix:8,9@0.4
poly distant_woods_l 0,72 30,68 70,72 100,75 0,78 0
poly distant_woods_r 220,74 260,69 300,73 320,71 320,78 220,78 0
rect wall_l 0,42,98,40 mix:8,0@0.5 e0
line wall_coping_l 0,42 98,42 c7
rect wall_r 222,42,98,40 mix:8,0@0.5 e0
line wall_coping_r 222,42 320,42 c7
rect pillar_l 98,24,24,72 mix:8,0@0.3 e0
rect pillar_cap_l 96,21,28,4 7 e0
poly pillar_peak_l 96,21 110,14 124,21 8 e0
rect pillar_r 198,24,24,72 mix:8,0@0.3 e0
rect pillar_cap_r 196,21,28,4 7 e0
poly pillar_peak_r 196,21 210,14 224,21 8 e0
line pillar_accent_l1 100,34 120,34 c0
line pillar_accent_l2 100,50 120,50 c0
line pillar_accent_l3 100,68 120,68 c0
line pillar_accent_r1 200,34 220,34 c0
line pillar_accent_r2 200,50 220,50 c0
line pillar_accent_r3 200,68 220,68 c0
rect lamp_l 128,34,6,10 8 e0
rect lamp_r 186,34,6,10 8 e0
poly drift_back 0,82 60,80 122,86 198,86 260,81 320,84 320,136 0,136 mix:9,8@0.5
poly drift_mid_l 0,94 80,90 130,105 0,116 mix:9,15@0.3
poly drift_mid_r 190,104 250,91 320,95 320,118 mix:9,15@0.3
poly drift_fore 0,118 90,108 160,112 230,106 320,120 320,136 0,136 mix:15,9@0.6
rect iron_gate 122,36,76,56 mix:0,8@0.2 e0
line iron_gate_top 122,36 198,36 c0
line iron_gate_mid 122,64 198,64 c0
line iron_gate_bot 122,90 198,90 c0
line iron_gate_bar1 128,30 128,91 c0
line iron_gate_bar2 136,32 136,91 c0
line iron_gate_bar3 144,30 144,91 c0
line iron_gate_bar4 152,32 152,91 c0
line iron_gate_bar5 160,28 160,91 c0
line iron_gate_bar6 168,32 168,91 c0
line iron_gate_bar7 176,30 176,91 c0
line iron_gate_bar8 184,32 184,91 c0
line iron_gate_bar9 192,30 192,91 c0
line iron_gate_spike1 127,29 129,29 c7
line iron_gate_spike2 135,31 137,31 c7
line iron_gate_spike3 143,29 145,29 c7
line iron_gate_spike4 151,31 153,31 c7
line iron_gate_spike5 159,27 161,27 c7
line iron_gate_spike6 167,31 169,31 c7
line iron_gate_spike7 175,29 177,29 c7
line iron_gate_spike8 183,31 185,31 c7
line iron_gate_spike9 191,29 193,29 c7
rect iron_gate_chain 156,60,8,8 7 e0
rect iron_gate_open 122,36,76,56 0
poly iron_gate_open_l 122,36 130,42 130,94 122,90 mix:0,8@0.3 e0
poly iron_gate_open_r 198,36 190,42 190,94 198,90 mix:0,8@0.3 e0
line snow_pile_pl 95,21 112,14 c15
line snow_pile_pr 195,21 212,14 c15
line snow_pile_wl 0,41 98,41 c15
line snow_pile_wr 222,41 320,41 c15
poly drift_pillar_l 94,88 108,82 124,88 116,94 92,92 mix:15,9@0.5
poly drift_pillar_r 194,88 210,82 226,88 222,93 192,92 mix:15,9@0.5
line snow_gate_ridge 124,91 196,91 c15
dots flurries_a 20,12 55,28 84,15 110,45 142,22 175,38 205,18 240,48 270,25 295,14 312,35 35,52 68,68 125,72 155,58 190,75 228,62 262,78 285,60 15,90 48,105 82,98 135,115 168,102 215,118 252,108 288,122 310,95 c15
dots flurries_b 12,24 42,16 75,34 98,20 130,30 162,12 188,28 220,15 255,32 280,18 305,42 25,62 50,78 92,60 118,85 148,65 178,82 208,68 245,85 275,69 318,74 38,98 72,112 105,102 145,125 182,110 225,128 268,115 298,128 c9`,
    cycles: [
      {
        name: "blizzard_drift",
        areas: ["flurries_a", "flurries_b"],
        style: "scroll",
        dir: "left",
        ms: 70
      }
    ],
    overlays: []
  },
  service_road: {
    version: 1,
    shot: "storm; a frozen mountain {road} winding through heavy snowdrifts and windblown {pines}; moves: blowing snow",
    draw: `rect sky 0,0,320,45 fade:0,8/160,0/160,45
poly ridge_far 0,28 45,22 100,26 160,18 220,24 280,19 320,25 320,45 0,45 mix:8,0@0.5
poly ridge_mid 0,40 50,34 95,38 140,30 205,36 265,31 320,38 320,55 0,55 8
poly mountain_snow 0,44 48,37 92,41 142,32 210,38 270,33 320,42 320,55 0,55 mix:8,15@0.2
poly pine_mass_l 0,32 25,38 12,48 35,46 18,58 42,54 28,68 0,72 0,32 0
poly pine_mass_r 320,28 290,36 308,44 280,48 300,56 272,62 295,70 320,74 320,28 0
rect ground_base 0,50,320,86 1
poly road_plane 0,136 0,105 130,58 175,58 240,82 320,136 0,136 mix:1,8@0.4
poly drift_left_back 0,52 65,52 110,64 0,78 mix:9,15@0.3
poly drift_right_back 220,58 320,52 320,76 250,70 mix:9,15@0.3
poly road_surface 45,136 128,62 165,62 215,82 310,136 45,136 mix:8,0@0.6
poly ruts_left 80,136 138,64 142,64 92,136 mix:1,0@0.6
poly ruts_right 220,136 152,64 156,64 240,136 mix:1,0@0.6
poly drift_bank_w 0,74 85,62 118,72 70,105 0,120 mix:9,1@0.5
poly drift_crest_w 0,72 80,60 115,70 65,102 0,116 15
poly drift_bank_e 235,72 320,68 320,112 255,100 210,84 mix:9,1@0.5
poly drift_crest_e 238,70 320,66 320,70 258,98 212,82 15
poly fore_drift_l 0,102 60,94 95,114 40,136 0,136 mix:9,15@0.4
poly fore_crest_l 0,100 58,92 92,112 36,136 0,136 15
poly fore_drift_r 240,118 290,98 320,104 320,136 210,136 mix:9,15@0.4
poly fore_crest_r 238,116 288,96 320,102 320,106 206,136 15
poly pine_trunk_1 22,60 26,60 25,82 21,82 0
poly pine_tree_1 24,35 10,50 18,49 8,62 18,61 6,75 42,75 30,61 40,62 30,49 38,50 0
poly pine_snow_1 24,36 12,49 18,48 10,60 20,59 8,73 22,72 24,36 15
poly pine_trunk_2 285,55 289,55 288,78 284,78 0
poly pine_tree_2 287,32 274,47 282,46 270,58 280,57 268,70 306,70 294,57 304,58 292,46 300,47 0
poly pine_snow_2 287,33 276,46 282,45 272,56 282,55 270,68 286,67 287,33 15
poly post_w 82,75 85,74 85,88 82,89 0
poly post_w_top 82,74 85,73 85,76 82,77 15
poly post_e 208,82 211,81 211,96 208,97 0
poly post_e_top 208,81 211,80 211,83 208,84 15
line wire_fence 0,84 82,76 208,83 320,78 c0
line road_ice_patch 130,95 180,92 195,102 120,108 c9
line snow_streak_1 60,122 140,118 c15
line snow_streak_2 185,128 270,120 c15
dots flurries_a 20,15 45,30 80,12 110,42 145,22 190,18 230,35 275,14 310,28 35,65 95,80 160,70 220,95 285,85 50,110 130,125 210,115 295,130 c15
dots flurries_b 10,22 55,18 92,34 130,15 175,38 215,22 250,12 290,40 15,85 70,72 140,88 185,78 245,62 270,105 85,120 170,110 240,128 315,118 c9`,
    cycles: [
      {
        name: "blizzard_drift",
        areas: ["flurries_a", "flurries_b"],
        colors: [15, 9, 1],
        style: "pingpong",
        scatter: true,
        ms: 320
      }
    ],
    overlays: []
  },
  ranger_station: {
    version: 1,
    shot: "storm; log ranger cabin under blowing blizzard pines; {station door}, {chimney}, {smoke}, {trees}; moves: falling snow",
    draw: `rect sky 0,0,320,80 fade:0,8/0,0/0,80
rect ground 0,70,320,66 fade:8,9/0,70/0,135
poly pine_l1 0,15 45,65 0,75 8
poly pine_l2 20,5 65,70 10,75 0
poly pine_l3 40,20 80,72 30,75 8
poly pine_r1 250,10 300,75 240,78 0
poly pine_r2 275,18 320,74 265,78 8
poly pine_r3 295,5 320,68 280,75 0
rect snow_bg 0,65,320,30 mix:9,15@0.3
rect cabin_body 90,52,140,55 0
poly cabin_wall 92,54 228,54 228,105 92,105 mix:8,0@0.5
poly roof 80,54 160,25 240,54 8
poly roof_snow 76,52 160,21 244,52 mix:15,9@0.4
rect chimney 195,15,8,24 8 e0
line chimney_lip 193,15 204,15 c15
ellipse smoke_1 199,10,4,3 mix:7,15@0.5
ellipse smoke_2 204,5,6,4 mix:8,7@0.5
ellipse smoke_3 214,1,8,3 mix:0,8@0.5
rect win_l 105,65,22,22 0
rect win_l_gl 107,67,18,18 14
line win_l_f1 116,67 116,84 c0
line win_l_f2 107,76 124,76 c0
rect win_r 193,65,22,22 0
rect win_r_gl 195,67,18,18 14
line win_r_f1 204,67 204,84 c0
line win_r_f2 195,76 212,76 c0
rect glow_win_l 102,62,28,28 mix:,14@0.2
rect glow_win_r 190,62,28,28 mix:,14@0.2
rect door_frame 145,60,30,46 0
rect door_opening 147,62,26,44 0
rect station_door 147,62,26,44 8
rect station_door_plank1 149,64,10,18 mix:8,0@0.4
rect station_door_plank2 161,64,10,18 mix:8,0@0.4
rect station_door_plank3 149,85,10,18 mix:8,0@0.4
rect station_door_plank4 161,85,10,18 mix:8,0@0.4
dots station_door_knob 170,84 c15
rect station_door_open 147,62,7,44 8
line station_door_open_edge 154,62 154,105 c0
poly porch_roof 138,58 160,50 182,58 8
poly porch_snow 136,57 160,48 184,57 15
line porch_post_l 141,58 141,106 c0
line porch_post_r 179,58 179,106 c0
rect steps 135,106,50,8 mix:8,0@0.6
rect step_top 138,106,44,2 15
poly snowdrift_l 0,90 95,115 0,135 15
poly snowdrift_r 225,110 320,95 320,135 15
poly snowdrift_c 80,115 160,110 240,115 160,135 mix:9,15@0.5
poly path_east 160,114 260,118 320,126 320,135 150,135 mix:8,9@0.6
rect park_ranger 152,68,16,36 0
ellipse ranger_hat 160,67,5,2 8
rect ranger_body 155,73,10,18 8
rect ranger_legs 156,91,8,15 0
rect snow_layer 0,0,320,136 mix:,15@0.0
dots snow_flakes 20,12 55,34 88,18 124,42 160,8 210,32 245,15 280,48 15,62 48,82 92,98 135,74 182,90 222,66 265,88 305,72 32,112 75,128 115,118 152,130 198,114 238,124 285,108 312,128 c15
rect snow_anim 0,0,320,136 mix:15,0@0.1`,
    cycles: [{ name: "snow", areas: ["snow_anim"], style: "scroll", dir: "down", ms: 70 }],
    overlays: []
  },
  bus_shelter: {
    version: 1,
    shot: "deepnight; {shelter} with glass panels, snow drifted against {bench} inside; blizzard wind outside; moves: snow drifting",
    draw: `rect sky 0,0,320,60 fade:0,1/160,0/160,60
rect ground_base 0,60,320,76 1
poly distant_drift 0,55 80,50 170,54 260,48 320,53 320,65 0,65 mix:1,3@0.3
rect road_layer 0,64,320,72 fade:1,0/160,64/160,136
poly snow_road 0,80 120,74 200,82 320,86 320,136 0,136 mix:1,3@0.4
line road_edge 0,78 110,72 210,80 320,84 c3
ellipse shelter_glow 175,70,65,35 mix:,14@0.15
rect post_fl 118,34,3,68 0
rect post_fr 232,34,3,68 0
rect post_bl 132,38,3,60 0
rect post_br 218,38,3,60 0
poly roof_top 112,30 238,30 224,34 126,34 8
poly roof_side 112,30 126,34 118,36 104,32 0
rect roof_face 118,34,116,4 7 e0
poly roof_snow 110,30 170,27 240,29 238,31 112,31 15
rect back_frame 132,38,88,3 0
line back_div1 161,40 161,98 c0
line back_div2 190,40 190,98 c0
rect pane_b1 135,41,26,56 mix:1,3@0.25
rect pane_b2 162,41,27,56 mix:1,3@0.2
rect pane_b3 191,41,26,56 mix:1,3@0.15
rect glass_frost_b1 135,78,26,19 mix:3,15@0.4
rect glass_frost_b2 162,82,27,15 mix:3,15@0.3
rect glass_frost_b3 191,74,26,23 mix:3,15@0.5
poly side_pane_r 218,40 232,36 232,96 218,98 mix:1,3@0.3
line side_frame_r 218,40 232,36 c0
line side_frame_rb 218,98 232,96 c0
poly side_pane_l 118,36 132,40 132,98 118,102 mix:1,3@0.15
line side_frame_l 118,36 132,40 c0
line side_frame_lb 118,102 132,98 c0
rect bench_leg1 144,82,3,18 0
rect bench_leg2 205,82,3,18 0
poly bench_seat 140,78 212,78 214,83 142,83 6 e0
poly bench_back 140,68 212,68 212,73 140,73 6 e0
line bench_slat 141,70 211,70 c14
poly snow_bench_drift 138,82 175,76 215,80 220,102 134,102 mix:3,15@0.6 e15
poly snow_drift_interior 130,90 170,82 222,86 226,104 124,104 15
rect front_rail_l 118,65,14,2 0
rect front_rail_r 218,65,14,2 0
poly snow_drift_exterior_r 210,88 250,80 320,84 320,136 195,136 mix:3,15@0.75
poly snow_drift_exterior_l 0,92 70,86 122,94 135,136 0,136 mix:1,15@0.5
line drift_ridge 70,86 122,94 c15
line drift_ridge2 210,88 250,80 c15
poly snow_foreground 0,105 140,102 180,108 320,104 320,136 0,136 mix:3,15@0.9 e15
rect pole_lamp 68,20,3,85 0
poly lamp_bracket 68,22 84,18 84,24 68,26 0
rect lamp_head 80,24,10,6 0
rect lamp_bulb 82,30,6,4 14
ellipse lamp_cast 85,34,18,10 mix:,14@0.3
ellipse lamp_glow 85,32,35,18 mix:,14@0.15
poly pole_snow 67,20 70,20 70,95 67,95 mix:0,15@0.3
rect glass_glint1 138,44,2,12 15
rect glass_glint2 144,48,1,8 11
rect glass_glint3 194,44,2,16 15
rect glass_glint4 222,42,2,18 11
line shelter_floor_front 122,102 228,100 c0
dots flakes_close 25,24 55,42 92,16 130,22 178,14 214,28 262,18 295,36 40,68 85,82 150,58 205,62 270,72 310,95 18,112 75,120 162,115 240,118 288,124 c15
dots flakes_wind 12,30 48,15 105,35 142,10 188,25 230,12 280,26 312,45 32,84 98,90 120,68 174,48 226,54 260,88 298,108 60,128 110,116 185,126 220,122 c11`,
    cycles: [],
    overlays: []
  },
  highway_overpass: {
    version: 1,
    shot: "storm; snowbound concrete highway overpass overlooking the dark interstate cutting through the blizzard below, with an orange {rescue truck} below; moves: falling snow",
    draw: `rect sky 0,0,320,60 fade:0,1/160,0/160,60
poly far_hill_l 0,35 70,30 140,42 0,50 8
poly far_hill_r 180,45 250,28 320,38 320,55 180,55 8
poly cut_l 0,48 110,48 140,82 0,82 0
poly cut_r 180,82 210,48 320,48 320,82 0
poly cut_snow_l 0,48 110,48 135,76 0,76 mix:8,1@0.5
poly cut_snow_r 185,76 210,48 320,48 320,76 mix:8,1@0.5
rect highway 120,50,80,32 0
poly highway_snow 122,50 142,82 178,82 198,50 mix:1,0@0.5
line highway_tracks_l 146,82 132,50 c1
line highway_tracks_r 174,82 188,50 c1
poly rescue_truck_plow 145,63 175,63 170,67 150,67 7 e0
poly rescue_truck_body 151,57 169,57 172,64 148,64 12 e0
rect rescue_truck_cab 154,54,12,5 6 e0
rect rescue_truck_windshield 156,55,8,2 9
rect rescue_truck_bed 153,59,14,4 4
ellipse rescue_truck_light_pool 160,67,22,7 mix:,14@0.2
ellipse rescue_truck_light_core 160,65,12,4 mix:,14@0.4
dots rescue_truck_beacons 156,53 163,53 c14
poly rescue_truck_beam_l 150,64 134,74 146,74 152,64 mix:,14@0.3
poly rescue_truck_beam_r 168,64 174,74 186,74 170,64 mix:,14@0.3
rect bridge_deck 0,80,320,56 0
poly bridge_parapet_far 0,80 320,80 320,86 0,86 8
line bridge_parapet_edge 0,80 320,80 c7
rect bridge_roadway 0,86,320,50 fade:8,0/160,86/160,136
poly snowdrift_l 0,90 90,86 120,105 0,115 mix:9,8@0.5
poly snowdrift_r 200,110 240,86 320,88 320,120 mix:9,8@0.5
poly snowdrift_edge_l 0,92 80,88 110,104 0,112 9
poly snowdrift_edge_r 210,108 245,88 320,90 320,115 9
rect bridge_curb 0,118,320,6 8
line bridge_curb_top 0,118 320,118 c7
rect bridge_walkway 0,124,320,12 mix:8,0@0.5
rect railing_post_1 30,70,4,16 0
rect railing_post_2 80,70,4,16 0
rect railing_post_3 130,70,4,16 0
rect railing_post_4 186,70,4,16 0
rect railing_post_5 236,70,4,16 0
rect railing_post_6 286,70,4,16 0
line railing_top 0,70 320,70 c8
line railing_mid 0,75 320,75 c8
line railing_rim 0,69 320,69 c7
rect flurries_bg 0,0,320,136 mix:,15@0.1
dots snow_a 20,12 45,35 88,22 130,10 175,40 215,18 260,32 300,15 15,62 55,78 105,95 160,85 205,65 245,92 285,74 312,102 32,112 74,128 122,120 182,130 228,118 270,125 c15
dots snow_b 10,25 35,48 72,15 115,30 155,18 195,45 235,28 275,12 310,38 25,85 68,65 118,72 145,98 185,110 220,80 258,105 295,88 42,122 92,115 138,132 172,124 212,132 252,122 292,130 c9`,
    cycles: [
      {
        name: "beacon_flicker",
        areas: ["rescue_truck_beacons"],
        colors: [14, 12],
        style: "flicker",
        ms: [400, 900]
      },
      { name: "blizzard_drift", areas: ["snow_a", "snow_b"], style: "scroll", dir: "down", ms: 70 }
    ],
    overlays: []
  }
};

export const endings = {
  signal_rescuer: {
    version: 1,
    shot: "storm; rescue flare and highway snowplow through blizzard; moves: flare and beacon",
    draw: `rect sky 0,0,320,136 fade:0,8/160,0/160,100
poly mtn_l 0,70 90,30 180,80 0,90 8
poly mtn_r 140,80 240,25 320,65 320,90 8
rect cut_far 0,80,320,30 mix:8,1@0.5
poly hwy_base 0,92 320,92 320,136 0,136 0
rect hwy_snow 0,95,320,41 mix:8,9@0.4
poly drift_l 0,100 80,108 0,125 7
poly drift_r 240,110 320,98 320,130 7
poly plow_body 180,95 245,95 248,112 176,112 6
rect plow_cab 205,86,35,16 6
rect plow_win 212,88,12,8 9
rect plow_blade 166,97,18,17 7
poly plow_edge 163,110 170,96 173,96 166,114 8
ellipse plow_w1 188,113,5,5 0
ellipse plow_w2 235,113,5,5 0
rect beacon_base 220,83,5,3 8
ellipse beacon_glow 222,82,8,8 mix:,14@0.3
rect beacon_light 221,83,3,2 14
poly spotlight 166,94 0,70 0,130 172,100 mix:,15@0.25
poly overpass_span 0,55 320,55 320,74 0,74 0
rect overpass_deck 0,58,320,12 8
line overpass_rail_top 0,55 320,55 c7
line overpass_rail_mid 0,57 320,57 c8
rect overpass_snow 0,57,320,3 15
poly pier_l 45,70 55,70 58,110 42,110 0
poly pier_r 270,70 280,70 283,110 267,110 0
rect stud_coat 112,42,8,16 0
ellipse stud_head 116,38,3,3 8
rect stud_arm_l 109,44,3,10 0
line stud_arm_r 118,44 126,34 c0
line stud_flare_stick 126,34 130,30 c6
rect flare_core 146,14,4,4 15
ellipse flare_halo_1 148,16,16,16 mix:,12@0.4
ellipse flare_halo_2 148,16,32,32 mix:,4@0.2
ellipse flare_glow 148,16,7,7 12
rect flare_tip 147,13,2,2 14
line smoke_trail 130,30 138,24 c8
line smoke_trail2 138,24 146,16 c7
dots snow_fg 20,25 45,10 78,35 110,8 135,28 165,12 195,30 220,15 255,22 285,10 305,28 15,65 35,80 70,60 95,75 130,50 160,68 185,55 210,70 240,62 275,78 300,58 10,105 40,120 75,98 105,115 140,102 175,125 205,110 230,128 260,105 290,120 315,100 c15
dots snow_flurry 28,18 62,42 92,15 125,5 152,38 182,18 212,45 248,12 270,35 298,18 18,72 52,88 88,68 118,82 145,58 172,78 225,85 258,68 288,82 312,68 c9`,
    cycles: [
      { name: "flare", areas: ["flare_tip"], colors: [15, 14, 12], style: "flicker", ms: [400, 800] },
      {
        name: "beacon",
        areas: ["beacon_light", "beacon_glow"],
        colors: [14, 6],
        style: "flicker",
        ms: [500, 1000]
      }
    ]
  },
  enter_ranger_station: {
    version: 1,
    shot: "lamplight; ranger station interior with wood stove, ranger draping wool blanket over survivor; moves: stove flame and lantern flicker",
    draw: `rect bg 0,0,320,136 0
rect wall_back 30,10,260,100 fade:6,0/160,20/160,110
rect log_gap_1 30,28,260,2 0
rect log_gap_2 30,46,260,2 0
rect log_gap_3 30,64,260,2 0
rect log_gap_4 30,82,260,2 0
rect log_gap_5 30,100,260,2 0
rect win_frame 45,25,36,45 6 e0
rect win_glass 48,28,30,39 1
poly win_frost 48,28 78,28 78,40 68,34 60,42 48,32 9
rect win_bars_h 48,46,30,2 0
rect win_bars_v 62,28,2,39 0
rect door_frame 240,20,45,95 6 e0
poly door_open 244,24 278,24 268,110 244,110 0
poly door_leaf 278,24 284,20 284,115 268,110 mix:6,0@0.5 e0
rect blizzard 245,25,32,84 1
dots snow_gust 248,30 255,42 262,35 250,58 268,62 254,75 265,88 251,98 270,102 258,48 c9
rect floor 0,105,320,31 fade:6,0/160,105/160,135
line floor_plank_1 0,118 320,118 c0
line floor_plank_2 0,128 320,128 c0
ellipse rug 140,122,55,10 4 e0
ellipse rug_inner 140,122,42,7 mix:4,14@0.4
rect stove_pipe 100,0,12,65 8 e0
rect stove_body 92,65,28,40 0
rect stove_top 90,62,32,4 8
rect stove_door 98,75,16,18 8 e0
rect stove_fire_glow 100,77,12,14 4
rect stove_fire_core 102,79,8,10 14
poly stove_leg_l 94,105 92,112 96,112 98,105 0
poly stove_leg_r 114,105 116,112 120,112 118,105 0
ellipse stove_glow_floor 106,115,25,6 mix:,14@0.4
ellipse lantern_pool 190,125,45,8 mix:,14@0.3
rect lantern_hood 171,34,12,4 6 e0
rect lantern_glass 173,38,8,10 14 e0
rect lantern_glow 174,40,6,6 14
rect lantern_base 171,48,12,3 6 e0
poly chair_back 125,75 130,75 128,105 123,105 6
poly chair_seat 125,92 145,92 143,96 123,96 6
line chair_leg_1 124,96 122,115 c0
line chair_leg_2 142,96 144,115 c0
ellipse survivor_head 135,70,5,6 6
poly survivor_hair 131,67 138,65 141,69 133,72 0
poly blanket_body 126,76 146,74 150,105 122,105 4 e0
poly blanket_fold 132,76 144,74 140,102 128,103 mix:4,14@0.3
poly survivor_legs 126,104 146,104 142,116 126,116 8
poly ranger_hat 161,52 176,51 174,48 163,48 6 e0
poly ranger_hat_brim 159,52 178,51 176,54 158,54 0
poly ranger_torso 161,60 176,60 180,92 158,92 6 e0
poly ranger_badge 164,68 166,68 165,71 14
poly ranger_arm_r 176,62 186,75 178,79 172,67 6
poly ranger_arm_l 161,64 146,72 143,76 158,72 6
poly ranger_hand_l 143,72 138,74 141,77 145,75 6
poly ranger_leg_l 162,92 169,92 168,118 161,118 0
poly ranger_leg_r 172,92 179,92 178,118 171,118 0
rect shadow_survivor 122,115,26,4 mix:,0@0.6
rect shadow_ranger 158,117,24,4 mix:,0@0.6
rect mug_table 80,82,12,2 14
rect mug_body 84,76,4,6 7 e0
line mug_steam 86,74 85,70 87,67 c7`,
    cycles: [
      {
        name: "stove_flicker",
        areas: ["stove_fire_core", "stove_glow_floor"],
        colors: [14, 6],
        style: "flicker",
        ms: [500, 1600]
      },
      {
        name: "lantern_flicker",
        areas: ["lantern_glow", "lantern_pool"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2100]
      }
    ]
  }
};

export const cover = {
  shot: "the dwarf, palette storm: a lone student with a flashlight trudges through massive snowdrifts toward the looming darkened campus tower as gale-force snow sweeps across; moves: flickering flashlight beam and drifting blizzard flakes.",
  draw: `rect sky_backdrop 0,120,480,349 0
rect storm_sky 0,120,480,210 fade:0,1/240,120/240,330
poly far_hall 40,250 40,180 130,165 170,180 170,260 0
poly quad_tower 190,260 190,140 220,130 250,140 250,260 0
poly tower_spire 210,140 220,122 230,140 0
rect tower_win1 205,160,8,14 1
rect tower_win2 227,160,8,14 1
rect tower_win3 216,190,8,16 1
poly east_wing 280,260 280,185 360,175 420,195 420,265 0
rect win_lit_east 310,210,10,14 14
poly pine_left1 20,280 45,210 70,280 0
poly pine_left2 75,285 95,225 115,285 0
poly pine_right1 380,285 405,220 430,285 0
poly pine_right2 425,290 445,235 465,290 0
poly snow_ridge_back 0,270 120,255 240,268 370,250 480,272 480,320 0,320 mix:1,8@0.5
poly snow_ridge_mid 0,310 100,295 210,315 340,290 480,312 480,380 0,380 fade:8,9/240,295/240,380
rect snow_ground_base 0,370,480,99 9
poly snow_foreground_drift 0,420 160,390 280,430 400,395 480,425 480,469 0,469 15
poly lamp_post 135,340 137,235 141,235 143,340 0
line lamp_arm 139,245 155,242 c0
rect lamp_head 152,240,8,5 0
ellipse lamp_glow_outer 156,246,36,36 mix:,14@0.2
ellipse lamp_glow_inner 156,246,16,16 mix:,14@0.4
dots lamp_bulb 156,245 156,246 155,246 c14
poly student_shadow 220,442 270,445 285,450 230,448 mix:0,9@0.7
poly student_legs 232,430 228,443 234,444 238,432 244,444 250,443 243,430 0
poly student_body 230,396 244,396 248,432 228,432 0
poly student_hood 231,382 243,382 246,398 229,398 0
rect student_face 239,388,3,4 mix:8,0@0.5
line student_scarf 231,397 225,410 c4
poly student_arm 240,402 254,414 252,418 238,406 0
rect flashlight 253,413,5,3 8
poly beam_glow 258,414 410,375 425,435 mix:,15@0.3
poly beam_core 258,414 390,385 400,425 mix:,14@0.4
poly beam_bright 258,414 320,400 325,415 15
rect flash_tip 258,414,2,2 14
poly drift_swirl1 0,440 90,430 160,455 0,465 15
poly drift_swirl2 310,445 420,430 480,450 480,469 290,469 mix:15,9@0.5
line wind_line1 60,180 140,205 c9
line wind_line2 20,240 180,280 c9
line wind_line3 290,160 380,185 c9
line wind_line4 160,320 290,355 c15
line wind_line5 80,380 230,418 c15
line wind_line6 280,380 440,415 c15
dots flakes_bg 50,140 110,130 180,150 270,135 340,145 400,130 460,150 90,170 230,175 310,170 440,185 c9
dots flakes_mid 30,220 85,250 165,225 240,210 325,235 390,215 450,240 15,310 105,330 205,310 365,315 435,330 c7
dots flakes_fg 40,360 95,410 175,370 260,350 330,375 415,360 470,390 120,440 210,460 350,445 430,460 c15`,
  cycles: [
    {
      name: "flashlight_flicker",
      areas: ["flash_tip", "tower_win3"],
      colors: [14, 15, 9, 14],
      style: "flicker",
      ms: [400, 950]
    },
    {
      name: "distant_window",
      areas: ["win_lit_east"],
      colors: [14, 6, 14, 14],
      style: "flicker",
      ms: [600, 1400]
    }
  ],
  loops: [
    {
      name: "snow_gust",
      at: [280, 360],
      frames: [
        ["...f......f.....", "..f.f....f......", ".....f....f.f...", "f.....f......f..", ".f.f...f...f...."],
        ["....f......f.f..", ".....f....f.....", "..f...f....f....", "...f.f....f.f...", ".f.....f.....f.."],
        ["..f.f....f......", ".....f....f.f...", ".f....f......f..", "....f...f..f....", "f.f......f....f."],
        [".....f....f.f...", "..f...f......f..", ".f.f...f...f....", "....f....f...f..", "f.....f....f...."]
      ],
      style: "loop",
      ms: 140
    }
  ],
  titleAt: "top"
};

export const boxart = {
  shot: "the dwarf, palette storm: a lone hunched student in an oversized winter coat battles blinding snow drifts before the towering dark gothic brick arch of the campus gate, seeking escape.",
  titleAt: "top",
  draw: `rect bg_top 0,0,480,96 bg
rect sky 0,96,480,208 fade:8,1/240,96/240,304
rect ground_base 0,240,480,64 fade:9,15/240,240/240,304
poly quad_left 0,110 140,110 160,250 0,270 mix:0,8@0.4
poly quad_right 340,110 480,110 480,270 320,250 mix:0,8@0.4
poly hall_tower_left 80,96 150,96 150,220 80,220 0
poly hall_tower_right 330,96 400,96 400,220 330,220 0
rect arch_base_left 150,110,40,140 0
rect arch_base_right 290,110,40,140 0
poly arch_top 150,110 240,96 330,110 310,125 240,115 170,125 0
poly gate_spikes 190,118 200,105 210,118 220,105 230,118 240,105 250,118 260,105 270,118 280,105 290,118 0
line gate_cross 170,130 310,130 c0
line gate_v1 190,130 190,210 c0
line gate_v2 215,130 215,210 c0
line gate_v3 240,130 240,210 c0
line gate_v4 265,130 265,210 c0
line gate_v5 290,130 290,210 c0
rect lamp_bracket 142,145,8,4 0
poly lamp_housing 134,142 144,142 142,156 136,156 0
ellipse lamp_glow_3 139,152,46,46 mix:,14@0.15
ellipse lamp_glow_2 139,152,26,26 mix:,14@0.35
ellipse lamp_glow_1 139,152,10,10 14
ellipse lamp_bulb 139,150,4,4 15
rect snow_ledge_l 148,110,44,4 15
rect snow_ledge_r 288,110,44,4 15
poly drift_back_l 0,220 180,220 150,245 0,240 mix:9,8@0.5
poly drift_back_r 300,225 480,215 480,240 330,245 mix:9,8@0.5
poly drift_mid_l 0,235 210,235 170,265 0,260 9
poly drift_mid_r 270,235 480,230 480,260 290,265 9
poly drift_front_l 0,260 220,260 180,295 0,290 15
poly drift_front_r 260,260 480,250 480,295 280,295 15
poly drift_center 170,240 310,240 330,270 150,270 15
ellipse student_shadow 242,282,22,6 mix:0,9@0.6
poly leg_left 228,260 236,260 232,282 224,282 0
poly leg_right 238,260 246,260 248,280 240,280 0
poly coat_body 220,226 244,222 250,264 216,265 0
poly backpack 212,230 222,228 220,250 210,248 0
poly coat_rim 244,223 250,224 251,263 246,264 15
ellipse student_head 234,216,7,8 0
poly student_hood 227,212 242,210 243,222 227,224 0
line hood_rim 241,210 244,217 c15
poly scarf_flutter 240,222 256,225 258,228 241,226 15
poly arm_forward 234,232 248,240 246,245 232,238 0
poly hand_mitt 247,240 252,243 250,247 245,244 0
line storm_slash_1 60,105 30,135 c15
line storm_slash_2 110,115 80,145 c9
line storm_slash_3 200,100 170,130 c15
line storm_slash_4 280,105 250,135 c9
line storm_slash_5 380,100 350,130 c15
line storm_slash_6 450,110 420,140 c9
line storm_slash_7 40,160 0,200 c15
line storm_slash_8 130,170 90,210 c9
line storm_slash_9 220,165 180,205 c15
line storm_slash_10 320,160 280,200 c15
line storm_slash_11 410,170 370,210 c9
line storm_slash_12 470,165 430,205 c15
line storm_slash_13 80,225 40,265 c15
line storm_slash_14 170,230 130,270 c9
line storm_slash_15 280,220 230,270 c15
line storm_slash_16 360,230 310,280 c15
line storm_slash_17 440,225 390,275 c9
line storm_slash_18 100,260 50,300 c15
line storm_slash_19 210,265 160,304 c15
line storm_slash_20 330,260 270,304 c9
line storm_slash_21 420,265 370,304 c15
dots flakes_sparse 120,130 180,145 260,125 340,140 400,120 70,180 160,195 240,175 310,190 390,175 460,190 90,240 150,255 270,245 350,250 420,240 130,285 200,290 320,295 c15
rect snow_ground_cover 0,296,480,8 15
rect bg_bottom 0,305,480,95 bg`
};

// The colour the cover and the box art stand on, as the world states it (BRIEF.md §7); a world that states none has none: the game measures it from the rooms.
export const bg = 8;
