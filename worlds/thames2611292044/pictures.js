// Pictures for "The Thames Ledger" (shared by the world's languages): one per room (12) and one per ending (2), as the world's AI drew them in the short notation
// (BRIEF.md §7); the poster of its page (cover) and its box art. Written by tools/world.mjs add from the hand-in.

export default {
  lockup: {
    version: 1,
    shot: "cellar; cold vaulted damp lockup looking toward high grate and wet flagstones; {cell door} south wall frame; moves: drips and glints",
    draw: `rect bg 0,0,320,136 0
rect wall_back 40,10,240,80 fade:8,0/160,10/160,80
poly arch_ceil 20,0 300,0 280,30 40,30 mix:8,0@0.5
poly arch_left 0,0 40,0 40,95 0,110 8
poly arch_right 280,0 320,0 320,110 280,95 8
rect wall_seam 40,40,240,1 0
rect wall_seam2 40,65,240,1 0
line stone_j1 80,10 80,40 c0
line stone_j2 130,40 130,65 c0
line stone_j3 190,40 190,65 c0
line stone_j4 240,10 240,40 c0
line stone_j5 100,65 100,90 c0
line stone_j6 210,65 210,90 c0
poly floor 0,90 320,90 320,136 0,136 fade:8,0/160,90/160,136
line flag_h1 10,102 310,102 c0
line flag_h2 0,118 320,118 c0
line flag_v1 70,90 60,102 c0
line flag_v2 160,90 155,102 c0
line flag_v3 250,90 255,102 c0
line flag_v4 110,102 100,118 c0
line flag_v5 210,102 220,118 c0
line flag_v6 150,118 145,136 c0
line flag_v7 50,118 40,136 c0
line flag_v8 260,118 270,136 c0
rect high_win_recess 130,16,60,32 0
poly high_win_arch 130,16 160,6 190,16 0
rect high_win_bars 134,18,52,28 mix:1,0@0.4
line bar_1 144,14 144,46 c0
line bar_2 160,8 160,46 c0
line bar_3 176,14 176,46 c0
line bar_h1 134,26 186,26 c0
line bar_h2 134,38 186,38 c0
poly light_beam 130,46 190,46 240,136 80,136 mix:,1@0.2
poly puddle_puddle 120,106 190,104 210,114 140,116 1
ellipse puddle_core 165,110,30,4 mix:1,9@0.4
rect cell_door_recess 0,12,36,124 0
poly cell_door_arch 0,12 18,2 36,12 0
rect cell_door_frame 2,14,32,122 6
line cell_door_timber1 10,14 10,136 c0
line cell_door_timber2 18,14 18,136 c0
line cell_door_timber3 26,14 26,136 c0
rect cell_door_iron1 2,30,32,5 8 e0
rect cell_door_iron2 2,75,32,5 8 e0
rect cell_door_iron3 2,115,32,5 8 e0
dots cell_door_studs 6,32 14,32 22,32 30,32 6,77 14,77 22,77 30,77 6,117 14,117 22,117 30,117 c0
rect cell_door_grille 12,46,12,14 0
line cell_door_gb1 16,46 16,60 c8
line cell_door_gb2 20,46 20,60 c8
line cell_door_gb3 12,53 24,53 c8
rect cell_door_bolt 28,68,6,8 8 e0
rect bench 240,92,70,24 mix:6,0@0.3
rect bench_top 236,90,78,5 6 e0
rect bench_leg1 246,95,6,24 6 e0
rect bench_leg2 296,95,6,24 6 e0
poly bench_shad 240,119 314,119 320,126 234,126 mix:,0@0.6
poly damp_patch1 150,2 170,2 166,18 152,14 mix:0,1@0.5
poly damp_patch2 85,25 105,25 102,60 88,55 mix:0,1@0.5
poly damp_patch3 210,35 224,35 220,70 212,65 mix:0,1@0.5
line drip_streak 160,20 160,80 c1
dots drip_drop 160,92 c9
dots puddle_glint 154,110 162,109 174,111 c15
line wall_base_trim 40,89 280,89 c0
line wall_angle_l 40,0 40,90 c0
line wall_angle_r 280,0 280,90 c0`,
    cycles: [
      { name: "drip_fall", areas: ["drip_drop"], colors: [9, 1, 0], style: "pingpong", ms: 400 },
      {
        name: "puddle_shimmer",
        areas: ["puddle_glint"],
        colors: [15, 9, 1],
        style: "pingpong",
        scatter: true,
        ms: 320
      }
    ],
    overlays: [{ object: "iron_pry", at: [250, 82] }, { object: "lockup_grate", at: [180, 118] }]
  },
  wharf_lane: {
    version: 1,
    shot: "fog: a murky cobbled alleyway {wharf lane} with wet stone walls, cabbage refuse on the stones, an iron-studded lockup {door} north, fog rolls down the passage; moves: nothing",
    draw: `rect bg 0,0,320,136 0
rect sky_fog 0,0,320,50 fade:8,7/160,0/160,50
poly wall_left 0,0 72,18 72,96 0,114 mix:8,0@0.5 e0
poly wall_right 320,0 248,18 248,96 320,114 mix:8,0@0.5 e0
rect lockup_arch 116,36,88,64 8 e0
rect lockup_lintel 112,32,96,6 mix:7,8@0.4 e0
rect lockup_jamb_l 112,38,8,62 mix:7,8@0.5 e0
rect lockup_jamb_r 200,38,8,62 mix:7,8@0.5 e0
poly lockup_door_recess 124,40 196,40 196,98 124,98 0
rect lockup_door 126,42,68,56 mix:8,0@0.7 e0
line lockup_iron_1 126,52 194,52 c8
line lockup_iron_2 126,72 194,72 c8
line lockup_iron_3 126,88 194,88 c8
dots lockup_studs 130,52 145,52 160,52 175,52 190,52 130,72 145,72 160,72 175,72 190,72 130,88 145,88 160,88 175,88 190,88 c7
rect lockup_grate 150,56,20,12 0 e8
line lockup_bar_1 154,56 154,67 c7
line lockup_bar_2 158,56 158,67 c7
line lockup_bar_3 162,56 162,67 c7
line lockup_bar_4 166,56 166,67 c7
poly wall_mid_l 72,18 116,36 116,98 72,96 mix:8,7@0.6 e0
poly wall_mid_r 204,36 248,18 248,96 204,98 mix:8,7@0.6 e0
line ledge_l 72,50 116,60 c7
line ledge_r 204,60 248,50 c7
poly ground 0,114 72,96 248,96 320,114 320,136 0,136 fade:8,0/160,96/160,136
line curb_l 0,114 72,96 c7
line curb_r 320,114 248,96 c7
poly cobbles_mid 72,96 248,96 260,136 60,136 mix:8,0@0.4
line cobble_row_1 90,100 230,100 c8
line cobble_row_2 82,106 238,106 c8
line cobble_row_3 74,113 246,113 c8
line cobble_row_4 66,122 254,122 c8
line cobble_row_5 58,132 262,132 c8
dots cobble_accents_1 100,103 120,102 144,104 170,102 195,103 218,102 c7
dots cobble_accents_2 88,109 110,110 135,108 162,110 185,109 210,108 232,110 c7
dots cobble_accents_3 80,117 105,116 130,118 158,115 188,117 215,116 240,118 c7
dots cobble_accents_4 75,127 102,126 128,128 155,125 182,128 212,126 245,127 c7
poly slime_patch_1 104,112 118,110 126,115 110,118 mix:8,0@0.8
poly slime_patch_2 186,120 206,118 214,124 192,126 mix:8,0@0.8
poly cabbage_leaf_1 138,122 144,120 148,124 142,126 8 e0
line cabbage_rib_1 140,123 146,122 c7
poly cabbage_leaf_2 146,124 153,122 156,127 149,128 8 e0
line cabbage_rib_2 148,125 154,124 c7
poly cabbage_leaf_3 172,114 178,112 180,116 174,117 8 e0
poly fog_drift_top 30,24 100,16 180,22 270,15 310,26 230,34 140,28 60,36 mix:7,15@0.3
poly fog_drift_mid 60,60 130,52 210,58 290,50 250,70 180,64 100,72 mix:7,8@0.3
poly fog_drift_low 40,94 120,86 190,92 270,88 240,104 160,98 80,106 mix:7,8@0.2
line wall_seam_l1 36,40 36,90 c0
line wall_seam_l2 18,20 18,80 c0
line wall_seam_r1 284,40 284,90 c0
line wall_seam_r2 302,20 302,80 c0
line wet_drip_1 85,45 85,65 c7
line wet_drip_2 232,48 232,70 c7`,
    cycles: [],
    overlays: [{ object: "tin_lantern", at: [152, 112] }]
  },
  fish_market: {
    version: 1,
    shot: "gaslight: fish market stalls under yellow gas flare, wooden {shed} north, fish {heads} and crates in mud, {fishmonger} silhouette; moves: gas flare flickers",
    draw: `rect bg 0,0,320,136 0
rect sky 0,0,320,50 fade:0,8/0,0/0,50
poly shed 110,20 210,20 210,90 110,90 8 e0
poly shed_roof 100,20 220,20 160,0 6 e0
rect shed_door 145,45,30,45 0
poly awning_left 0,25 110,35 100,55 0,42 mix:6,0@0.5 e0
poly awning_right 210,35 320,25 320,42 220,55 mix:6,0@0.5 e0
rect post_l1 30,40,6,70 6 e0
rect post_l2 95,45,6,65 6 e0
rect post_r1 220,45,6,65 6 e0
rect post_r2 285,40,6,70 6 e0
rect ground 0,85,320,51 fade:8,6/0,85/0,135
rect ground_mud 0,105,320,31 mix:6,0@0.6
rect stall_l 10,75,80,25 6 e0
rect stall_l_top 8,72,84,4 8 e0
rect stall_r 230,75,80,25 6 e0
rect stall_r_top 228,72,84,4 8 e0
rect cellar_arch 295,65,25,45 0
poly crate_1 70,95 88,95 88,110 70,110 6 e0
poly crate_1_lid 68,93 86,91 88,95 70,97 8
poly crate_2 100,102 118,102 115,115 97,115 mix:6,0@0.4 e0
rect lamp_bracket 155,20,10,3 8
rect lamp_post 158,23,4,12 8
ellipse lamp_halo3 160,38,28,24 mix:,14@0.15
ellipse lamp_halo2 160,38,18,16 mix:,14@0.3
ellipse lamp_halo1 160,38,9,8 mix:,14@0.6
ellipse lamp_core 160,38,4,4 14
dots lamp_flare 160,36 159,37 161,37 c14
dots lamp_flicker 160,35 160,39 c12
ellipse light_shed 160,52,24,10 mix:,14@0.25
ellipse light_ground 160,95,55,18 mix:,14@0.2
poly fishmonger 182,58 188,58 191,66 193,88 178,88 179,66 0
ellipse fishmonger_head 185,54,4,5 0
line puddle_1 125,110 155,110 c8
line puddle_2 170,118 205,118 c8
line puddle_3 135,124 160,124 c8
ellipse head_1 120,116,3,2 7 e0
ellipse head_2 142,108,4,2 7 e0
ellipse head_3 205,112,3,2 7 e0
ellipse head_4 185,122,4,2 7 e0
ellipse head_5 90,120,3,2 7 e0
dots heads_eyes 121,116 143,108 206,112 186,122 c0`,
    cycles: [
      { name: "gas_flare", areas: ["lamp_flicker"], colors: [12, 14], style: "flicker", ms: [400, 1200] }
    ],
    overlays: [{ object: "account_book", at: [74, 88] }]
  },
  salt_cellar: {
    version: 1,
    shot: "cellar; stone cellar piled with {salt} barrels under lantern light, an archway west to the market; {barrels}, {crust}, {arch}; moves: lantern light",
    draw: `rect back_wall 0,0,320,136 0
rect wall_base 0,0,320,95 fade:8,0/160,0/160,95
poly arch_shadow 0,22 45,22 58,50 58,136 0,136 0
poly arch_rim 42,24 55,48 55,136 50,136 50,52 38,28 mix:8,0@0.5
poly market_glow 0,30 38,30 50,54 50,136 0,136 mix:1,0@0.6
rect floor 0,95,320,41 fade:6,0/160,135/160,95
line wall_joint_1 60,35 320,35 c8
line wall_joint_2 60,65 320,65 c8
line wall_joint_v1 120,0 120,35 c8
line wall_joint_v2 200,0 200,35 c8
line wall_joint_v3 275,0 275,35 c8
line wall_joint_v4 85,35 85,65 c8
line wall_joint_v5 160,35 160,65 c8
line wall_joint_v6 240,35 240,65 c8
line wall_joint_v7 125,65 125,95 c8
line wall_joint_v8 210,65 210,95 c8
line wall_joint_v9 285,65 285,95 c8
ellipse lantern_pool 175,70,95,50 mix:,14@0.25
ellipse lantern_core 175,55,55,30 mix:,14@0.45
line hook 175,10 175,28 c0
rect lantern_cap 171,28,9,3 8 e0
rect lantern_glass 172,31,7,10 14 e0
rect lantern_base 171,41,9,3 8 e0
dots lantern_wick 175,36 c15
poly crust_crack1 95,20 102,28 115,29 110,34 95,35 15
poly crust_crack2 180,50 195,52 188,60 205,64 15
poly crust_crack3 230,22 245,28 238,34 15
poly crust_crack4 140,75 155,73 162,79 150,81 15
rect crust_ledge1 100,64,35,3 15
rect crust_ledge2 220,64,45,2 15
rect b1_body 180,68,34,42 6 e0
ellipse b1_top 197,68,17,5 6 e0
line b1_hoop1 180,78 214,78 c8
line b1_hoop2 180,98 214,98 c8
ellipse b1_salt 197,68,15,4 15
rect b2_body 216,72,36,44 6 e0
ellipse b2_top 234,72,18,5 6 e0
line b2_hoop1 216,83 252,83 c8
line b2_hoop2 216,104 252,104 c8
ellipse b2_salt 234,72,16,4 15
rect b3_body 254,62,32,40 6 e0
ellipse b3_top 270,62,16,4 mix:6,0@0.5 e0
line b3_hoop1 254,72 286,72 c0
line b3_hoop2 254,92 286,92 c0
rect b4_body 198,40,30,32 6 e0
ellipse b4_top 213,40,15,4 15 e0
line b4_hoop1 198,48 228,48 c8
line b4_hoop2 198,62 228,62 c8
rect b5_body 130,80,36,45 6 e0
ellipse b5_top 148,80,18,5 6 e0
line b5_hoop1 130,92 166,92 c8
line b5_hoop2 130,114 166,114 c8
ellipse b5_salt 148,80,16,4 15
poly spill1 150,110 135,124 175,126 160,112 15
poly spill2 190,105 178,128 220,130 205,108 15
poly spill3 222,112 215,122 248,125 240,114 15
dots salt_grains 128,122 132,126 170,129 182,132 226,128 238,131 245,122 c7
ellipse b1_shadow 197,112,20,6 mix:0,6@0.5
ellipse b2_shadow 234,118,20,6 mix:0,6@0.5
ellipse b5_shadow 148,126,22,6 mix:0,6@0.5
line b1_highlight 181,72 181,108 c14
line b5_highlight 165,84 165,122 c14
line rim_highlight 175,41 180,41 c14`,
    cycles: [
      {
        name: "lamp_glow",
        areas: ["lantern_wick", "rim_highlight"],
        colors: [14, 15],
        style: "flicker",
        ms: [500, 1600]
      }
    ],
    overlays: [{ object: "salt_shovel", at: [112, 106] }]
  },
  gutting_shed: {
    version: 1,
    shot: "lamplight; gutting shed stone {tables} with overhead iron {hooks}; north archway to smokehouse, east doorway to monger office; moves: lamp flicker",
    draw: `rect back_wall 0,0,320,80 fade:8,0/160,0/160,80
rect floor 0,80,320,56 fade:0,6/160,80/160,135
poly floor_dither 0,80 320,80 320,105 0,105 mix:0,8@0.5
poly arch_north 128,20 128,80 184,80 184,20 156,12 0
rect arch_depth 130,22,52,58 8
poly arch_inner 134,26 134,80 178,80 178,26 156,18 0
line north_jamb 128,20 128,80 c6
line north_jamb_r 184,20 184,80 c6
poly door_east 268,26 294,32 294,84 268,80 0
line east_frame 268,26 294,32 c6
line east_post 268,26 268,80 c6
rect beam_top 0,12,320,10 6 e0
line beam_shade 0,22 320,22 c0
line beam_high 0,12 320,12 c14
rect post_l 24,12,12,68 6 e0
line post_l_high 24,12 24,80 c14
line post_l_dark 36,12 36,80 c0
rect post_r 240,12,10,68 6 e0
line post_r_dark 250,12 250,80 c0
ellipse lamp_glow_outer 90,44,48,32 mix:,14@0.2
ellipse lamp_glow_mid 90,44,28,20 mix:,14@0.35
ellipse lamp_glow_inner 90,44,14,10 mix:,14@0.6
line chain 90,22 90,36 c0
poly lamp_body 86,36 94,36 96,44 84,44 6
rect lamp_glass 87,41,6,7 14
line lamp_flicker 89,43 91,45 c15
poly lamp_bottom 85,48 95,48 90,52 0
line hook_rod_1 60,22 60,38 c0
poly hook_1 60,38 58,44 62,45 64,41 64,39 0
line hook_rod_2 115,22 115,34 c0
poly hook_2 115,34 113,40 117,41 119,37 119,35 0
line hook_rod_3 205,22 205,35 c0
poly hook_3 205,35 203,41 207,42 209,38 209,36 0
line hook_rod_4 225,22 225,32 c0
poly hook_4 225,32 223,38 227,39 229,35 229,33 0
line hook_glint 58,43 59,44 c7
poly table_l_leg1 50,96 56,96 56,126 50,126 6 e0
poly table_l_leg2 114,96 120,96 120,122 114,122 6 e0
poly table_l_top 40,78 126,78 132,96 34,96 7 e0
poly table_l_edge 34,96 132,96 132,100 34,100 8 e0
poly table_l_stain1 54,82 78,81 82,90 56,92 mix:7,0@0.5
poly table_l_stain2 94,84 118,83 112,94 92,91 mix:7,6@0.5
poly table_l_stain3 68,85 76,86 74,89 67,88 0
line table_l_light 42,78 124,78 c14
poly table_r_leg1 190,88 195,88 195,116 190,116 6 e0
poly table_r_leg2 246,88 251,88 251,112 246,112 6 e0
poly table_r_top 182,72 258,72 264,88 176,88 8 e0
poly table_r_edge 176,88 264,88 264,92 176,92 0 e0
poly table_r_stain 196,75 220,74 216,84 192,82 mix:8,0@0.6
line table_r_light 184,72 256,72 c6
poly pool_table_l 30,102 136,102 138,106 28,106 mix:,0@0.7
poly pool_table_r 172,94 266,94 268,98 170,98 mix:,0@0.7
dots scales_l 62,88 88,86 102,89 108,85 c15
dots scales_floor 140,110 152,118 165,112 180,122 c7
rect barrel 6,90,20,32 6 e0
poly barrel_top 6,90 26,90 24,84 8,84 8 e0
line barrel_band1 6,98 26,98 c0
line barrel_band2 6,114 26,114 c0
poly drain 150,114 168,114 166,120 152,120 0 e8
line drain_bars 154,114 154,120 c8
line drain_bars2 158,114 158,120 c8
line drain_bars3 162,114 162,120 c8
poly gutter 146,100 172,100 170,103 148,103 mix:6,0@0.5`,
    cycles: [
      {
        name: "lamp_flicker",
        areas: ["lamp_flicker"],
        colors: [15, 14],
        style: "flicker",
        ms: [400, 1200]
      }
    ],
    overlays: [{ object: "cleaver", at: [78, 74] }]
  },
  smokehouse: {
    version: 1,
    shot: "lamplight; the towering soot-blackened brick chimney of the smokehouse with fish-racks overhead; the {cold furnace} iron hearth at the center, a {ladder} leaning to the west, hanging cured {herring} on oak rails; moves: nothing.",
    draw: `rect back_wall 0,0,320,136 0
rect flue_left 40,0,30,96 mix:8,0@0.7
rect flue_right 250,0,30,96 mix:8,0@0.7
line chimney_edge_l 70,0 70,96 c0
line chimney_edge_r 250,0 250,96 c0
rect beam_high 30,16,260,5 6 e0
rect beam_mid 30,38,260,5 6 e0
line rail_1 60,22 260,22 c0
line rail_2 60,44 260,44 c0
poly fish_1 76,23 78,33 75,34 74,23 6
line fish_tail_1 78,33 76,37 c6
poly fish_2 88,23 90,32 87,33 86,23 6
line fish_tail_2 90,32 88,36 c6
poly fish_3 100,23 102,34 99,35 98,23 6
line fish_tail_3 102,34 100,37 c6
poly fish_4 114,23 116,33 113,34 112,23 6
poly fish_5 130,23 132,34 129,35 128,23 6
poly fish_6 142,23 144,32 141,33 140,23 6
poly fish_7 170,23 172,33 169,34 168,23 6
poly fish_8 184,23 186,34 183,35 182,23 6
poly fish_9 200,23 202,32 199,33 198,23 6
poly fish_10 216,23 218,34 215,35 214,23 6
poly fish_11 230,23 232,33 229,34 228,23 6
poly fish_12 82,45 84,55 81,56 80,45 6
poly fish_13 96,45 98,56 95,57 94,45 6
poly fish_14 110,45 112,55 109,56 108,45 6
poly fish_15 150,45 152,56 149,57 148,45 6
poly fish_16 166,45 168,55 165,56 164,45 6
poly fish_17 180,45 182,56 179,57 178,45 6
poly fish_18 206,45 208,55 205,56 204,45 6
poly fish_19 222,45 224,56 221,57 220,45 6
rect wall_lower 0,84,320,18 8 e0
line brick_course_1 0,90 320,90 c0
line brick_course_2 0,96 320,96 c0
rect flagstones 0,102,320,34 mix:6,0@0.6
line flag_h1 20,112 300,112 c0
line flag_h2 0,124 320,124 c0
line flag_v1 80,102 75,112 c0
line flag_v2 170,102 165,112 c0
line flag_v3 240,102 235,112 c0
line flag_v4 120,112 110,124 c0
line flag_v5 210,112 200,124 c0
line flag_v6 60,124 50,136 c0
line flag_v7 160,124 150,136 c0
line flag_v8 260,124 250,136 c0
rect ladder_exit 12,30,24,76 0
poly ladder_stile_l 22,26 25,26 15,108 12,108 6 e0
poly ladder_stile_r 30,26 33,26 23,108 20,108 6 e0
line rung_1 24,34 32,34 c6
line rung_2 22,46 30,46 c6
line rung_3 21,58 29,58 c6
line rung_4 19,70 27,70 c6
line rung_5 17,82 25,82 c6
line rung_6 16,94 24,94 c6
line rung_7 14,104 22,104 c6
rect cold_furnace 112,68,96,44 8 e0
rect cold_furnace_arch 116,66,88,4 6
rect cold_furnace_hood 118,62,84,4 0
rect cold_furnace_base 110,111,100,3 0
rect cold_furnace_mouth 128,78,64,32 0
poly cold_furnace_archtop 128,78 160,73 192,78 0
rect cold_furnace_grate 136,96,48,12 8 e0
line cold_furnace_bar_1 140,96 140,108 c0
line cold_furnace_bar_2 146,96 146,108 c0
line cold_furnace_bar_3 152,96 152,108 c0
line cold_furnace_bar_4 158,96 158,108 c0
line cold_furnace_bar_5 164,96 164,108 c0
line cold_furnace_bar_6 170,96 170,108 c0
line cold_furnace_bar_7 176,96 176,108 c0
poly cold_furnace_ash 134,108 148,105 164,107 178,108 7
dots cold_furnace_cinders 142,106 155,106 168,106 172,107 c8
rect barrel_e 254,92,26,32 6 e0
line b_hoop_1 254,97 279,97 c8
line b_hoop_2 254,117 279,117 c8
line b_plank 267,92 267,124 c0
ellipse lantern_light 234,80,18,14 mix:,14@0.3
rect lantern_body 231,76,7,10 6 e0
rect lantern_glass 233,78,3,6 14
rect lantern_cap 232,74,5,2 0
line lantern_wire 234,68 234,74 c0
rect soot_drip_1 122,50,3,12 0
rect soot_drip_2 188,48,4,16 0
rect soot_drip_3 214,54,2,10 0`,
    cycles: [],
    overlays: []
  },
  drying_loft: {
    version: 1,
    shot: "fog; a dark timber loft with mist seeping through slats; {slats}, hanging {rushes}, dark rafters, hatch with {ladder} east; moves: drifting fog",
    draw: `rect bg 0,0,320,136 0
rect roof_fade 0,0,320,80 fade:0,8/0,0/0,80
rect wall_back 30,20,260,70 mix:8,0@0.6
rect slat_1 48,24,6,32 7
rect slat_2 60,24,6,32 7
rect slat_3 72,24,6,32 7
rect slat_4 84,24,6,32 7
rect slat_5 96,24,6,32 7
rect slat_6 108,24,6,32 7
rect slat_7 120,24,6,32 7
rect slat_8 192,24,6,32 7
rect slat_9 204,24,6,32 7
rect slat_10 216,24,6,32 7
rect slat_11 228,24,6,32 7
rect slat_12 240,24,6,32 7
rect slat_13 252,24,6,32 7
rect fog_band_1 40,28,100,18 mix:7,15@0.3
rect fog_band_2 185,28,85,18 mix:7,15@0.3
poly beam_top 0,0 320,0 320,14 0,14 8
poly rafter_l1 0,0 20,0 90,80 70,80 0
poly rafter_l2 60,0 80,0 150,80 130,80 8
poly rafter_r1 320,0 300,0 230,80 250,80 0
poly rafter_r2 260,0 240,0 170,80 190,80 8
rect tie_beam 20,44,280,10 8 e0
line tie_highlight 20,44 300,44 c7
rect floor 0,86,320,50 fade:8,0/0,86/0,136
line floor_seam1 0,98 320,98 c0
line floor_seam2 0,112 320,112 c0
line floor_seam3 0,126 320,126 c0
rect hatch 232,88,56,38 0
poly hatch_rim 230,87 290,87 289,127 229,127 mix:8,7@0.4 e0
rect hatch_hole 234,89,52,36 0
line ladder_rail_l 246,78 260,134 c8
line ladder_rail_r 262,78 276,134 c8
line ladder_rung1 249,88 265,88 c7
line ladder_rung2 252,98 268,98 c7
line ladder_rung3 255,108 271,108 c7
line ladder_rung4 258,118 274,118 c7
line ladder_rung5 261,128 277,128 c7
poly rushes_b1 44,54 52,54 56,76 40,76 8
poly rushes_b2 58,54 66,54 70,78 54,78 0
poly rushes_b3 100,54 110,54 114,80 96,80 8
poly rushes_b4 112,54 122,54 125,78 108,78 0
poly rushes_b5 180,54 188,54 192,75 176,75 8
poly rushes_b6 190,54 198,54 202,77 186,77 0
line hanging_rope 148,44 148,102 c7
line hanging_rope_core 149,44 149,102 c8
poly hanging_rope_noose 144,102 153,102 151,114 146,114 0 e7
ellipse hanging_rope_loop 148,118,5,8 0 e7
rect mist_drift1 50,48,70,8 mix:,7@0.2
rect mist_drift2 130,62,80,10 mix:,15@0.2
rect mist_drift3 80,78,120,8 mix:,7@0.2
rect post_l 12,14,16,112 0 e8
rect post_r 292,14,16,112 0 e8`,
    cycles: [
      {
        name: "mist",
        areas: ["mist_drift1", "mist_drift2", "mist_drift3"],
        style: "scroll",
        dir: "right",
        ms: 120
      }
    ],
    overlays: []
  },
  monger_office: {
    version: 1,
    shot: "lamplight; roll-top {desk} littered with papers under brass lamp; ironbound {heavy chest} in corner, {shelves} on wall, door west to shed; moves: lamp flicker",
    draw: `rect back_wall 0,0,320,95 fade:6,0/160,20/160,95
rect floor 0,95,320,41 fade:6,0/160,95/160,135
line plank_1 0,105 320,105 c0
line plank_2 0,118 320,118 c0
line plank_3 0,130 320,130 c0
poly west_door_frame 12,20 38,15 38,102 12,106 mix:6,0@0.5 e0
poly west_door_dark 16,22 34,18 34,98 16,102 0
rect shelf_high 70,25,180,5 6 e0
rect shelf_low 70,45,180,5 6 e0
rect ledger_1 80,18,4,7 4
rect ledger_2 85,16,5,9 1
rect ledger_3 91,17,4,8 8
rect ledger_4 96,19,6,6 6
rect jar_1 140,15,7,10 8 e0
rect jar_2 150,18,5,7 1 e0
rect paper_stack_1 180,20,14,5 7
rect paper_stack_2 200,22,12,3 7
rect receipts_1 85,41,16,4 7
rect inkwell_1 110,40,5,5 0
rect ledger_5 130,35,6,10 4
rect ledger_6 137,34,5,11 6
rect ledger_7 143,36,4,9 8
rect receipts_2 180,41,20,4 7
rect office_desk_shadow 85,110,120,20 mix:,0@0.7
poly office_desk 95,50 195,50 200,112 90,112 6 e0
rect office_desk_top 98,52,94,15 mix:6,14@0.3 e0
poly office_desk_curve 95,55 98,52 98,78 95,78 mix:6,0@0.5
poly office_desk_curve_r 195,55 192,52 192,78 195,78 mix:6,0@0.5
rect office_desk_cubbies 99,67,92,11 0
rect office_desk_paper1 102,69,8,7 7
rect office_desk_paper2 113,71,10,5 7
rect office_desk_paper3 160,68,12,8 7
rect office_desk_writing_surface 92,78,106,12 6 e0
rect office_desk_blotter 125,80,40,8 1 e0
rect office_desk_leaf1 130,81,12,6 7
rect office_desk_leaf2 146,82,10,5 7
rect office_desk_ink 172,80,4,4 0
rect office_desk_leg_l 94,90,14,22 mix:6,0@0.4 e0
rect office_desk_leg_r 182,90,14,22 mix:6,0@0.4 e0
rect office_desk_drawers 95,92,12,18 6 e0
rect office_desk_drawers_r 183,92,12,18 6 e0
line office_desk_dline1 95,98 107,98 c0
line office_desk_dline2 95,104 107,104 c0
line office_desk_dline3 183,98 195,98 c0
line office_desk_dline4 183,104 195,104 c0
rect office_desk_kneehole 108,90,74,22 0
rect lamp_base 112,74,8,3 6 e0
line lamp_stem 116,74 116,63 c14
poly lamp_shade 110,63 122,63 126,69 106,69 14 e6
ellipse lamp_glow_outer 116,68,45,30 mix:,14@0.2
ellipse lamp_glow_mid 116,67,25,18 mix:,14@0.4
ellipse lamp_glow_inner 116,66,10,7 14
dots lamp_flicker 115,66 116,66 117,66 c14
rect heavy_chest_shadow 225,116,55,14 mix:,0@0.7
poly heavy_chest 230,88 275,88 277,118 228,118 6 e0
poly heavy_chest_lid 228,82 277,82 275,89 230,89 mix:6,14@0.2 e0
rect heavy_chest_band_l 238,82,4,36 8
rect heavy_chest_band_r 265,82,4,36 8
rect heavy_chest_lock 250,91,6,7 8 e0
dots heavy_chest_studs 239,84 239,94 239,106 239,114 266,84 266,94 266,106 266,114 c7
poly heavy_chest_open 230,88 275,88 277,118 228,118 6 e0
rect heavy_chest_open_interior 232,89,42,12 0
poly heavy_chest_open_lid 228,60 277,60 275,82 230,82 6 e0
rect heavy_chest_open_band_l 238,89,4,29 8
rect heavy_chest_open_band_r 265,89,4,29 8
rect heavy_chest_open_lock 250,93,6,5 8 e0
dots heavy_chest_open_studs 239,95 239,106 239,114 266,95 266,106 266,114 c7`,
    cycles: [
      {
        name: "lamp_light",
        areas: ["lamp_flicker", "lamp_glow_inner"],
        colors: [14, 6],
        style: "flicker",
        ms: [600, 1800]
      }
    ],
    overlays: []
  },
  river_stairs: {
    version: 1,
    shot: "eerie; stone water-stairs descending into murky water; the {stairs}, dark {tide}, slippery slimy {timbers}, and distant wet {mudflats}; moves: river tide glints",
    draw: `rect sky 0,0,320,50 fade:0,2/0,0/0,50
rect horizon_mist 0,38,320,18 mix:2,0@0.6
poly far_shore 0,42 90,44 180,43 270,45 320,44 320,48 0,48 0
rect water_base 0,48,320,88 fade:2,0/0,48/0,135
poly mudflats_west 0,55 85,62 105,80 60,110 0,120 0
poly mud_layer 0,60 70,66 90,82 45,108 0,115 mix:2,0@0.4
line mud_ridge1 5,68 60,74 c2
line mud_ridge2 20,85 80,88 c2
line mud_ridge3 10,98 50,105 c0
poly east_wall 235,10 320,0 320,136 215,136 210,65 mix:0,2@0.2
poly east_quay 210,50 320,38 320,70 230,75 0
line quay_edge 210,50 320,38 c2
poly wharf_lane_rise 250,30 320,18 320,50 240,60 mix:2,0@0.5
line wharf_railing 250,26 320,14 c0
line wharf_post1 265,24 265,34 c0
line wharf_post2 290,20 290,30 c0
rect stairs_block 100,56,125,80 mix:0,2@0.3
poly step1_top 130,56 215,54 215,60 130,62 2
rect step1_face 130,62,85,4 0
poly step2_top 125,66 215,64 215,70 125,72 mix:2,10@0.3
rect step2_face 125,72,90,4 0
poly step3_top 120,76 215,74 215,81 120,83 2
rect step3_face 120,83,95,5 mix:0,2@0.3
poly step4_top 115,88 215,86 215,93 115,95 mix:2,10@0.5
rect step4_face 115,95,100,5 0
poly step5_top 110,100 215,98 215,106 110,108 10
rect step5_face 110,108,105,6 mix:2,0@0.5
poly step6_top 105,114 215,112 215,121 105,123 2
rect step6_face 105,123,110,6 0
poly step7_submerged 100,129 215,127 215,136 100,136 mix:0,2@0.7
poly slime_drip1 135,62 138,68 136,72 134,66 10
poly slime_drip2 170,72 173,80 171,84 168,76 10
poly slime_drip3 145,83 148,93 146,96 143,87 10
poly slime_drip4 185,95 188,104 186,109 183,100 10
poly slime_drip5 125,108 128,118 126,124 123,114 10
rect timber_post 100,48,8,76 0 e2
rect timber_iron_band 100,68,8,3 8
rect timber_iron_band2 100,98,8,3 8
poly weed_hang 99,85 96,102 101,105 102,90 2
poly stairs_cast_shadow 85,122 105,122 105,136 70,136 mix:,0@0.7
line tide_lapping 98,124 225,122 c10
line tide_lapping2 90,128 235,126 c2
line tide_lapping3 85,133 245,131 c0
line water_glint1 130,126 138,126 c10
line water_glint2 165,124 175,124 c13
line water_glint3 190,125 197,125 c10
line water_glint4 110,130 120,130 c10
line water_glint5 145,129 156,129 c13
line water_glint6 178,131 188,131 c10
line water_glint7 205,128 214,128 c13
line water_glint8 70,118 82,118 c2
line water_glint9 50,125 62,125 c2
line water_glint10 125,134 140,134 c10
line water_glint11 160,134 172,134 c13
dots scum 115,122 140,125 155,123 182,127 200,124 c10`,
    cycles: [
      {
        name: "water_shimmer",
        areas: [
          "water_glint1",
          "water_glint2",
          "water_glint3",
          "water_glint4",
          "water_glint5",
          "water_glint6",
          "water_glint7",
          "water_glint10",
          "water_glint11"
        ],
        colors: [10, 13, 2],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    overlays: []
  },
  mudflats: {
    version: 1,
    shot: "moonlight; low-tide mudflats beneath a moonlit London sky; rotten {pilings} jutting from the silt, a heap of dredged ooze ({mud mound}), the distant river Thames with river stairs rising east; moves: river glints.",
    draw: `rect sky 0,0,320,44 fade:0,1/0,0/0,44
ellipse moon 210,14,7,7 15
ellipse moon_halo 210,14,14,14 mix:,9@0.2
dots stars 32,8 64,18 108,6 142,20 180,11 254,9 285,19 c9
poly wharves_far 0,34 38,31 82,35 125,32 165,36 195,30 220,34 260,28 320,32 320,45 0,45 0
rect river_surface 0,44,320,24 fade:1,0/0,44/0,68
line river_glint_1 190,48 198,48 c9
line river_glint_2 205,51 216,51 c15
line river_glint_3 182,53 194,53 c9
line river_glint_4 212,56 226,56 c15
line river_glint_5 170,58 184,58 c9
line river_glint_6 200,61 215,61 c15
line river_glint_7 220,63 234,63 c9
line river_glint_8 188,66 204,66 c9
poly mud_bank 0,66 0,136 320,136 320,64 240,68 180,66 110,68 60,65 fade:1,0/160,64/160,136
poly silt_slick_1 30,76 80,74 120,78 70,82 mix:1,0@0.5
poly silt_slick_2 140,84 210,81 250,86 180,90 mix:1,0@0.4
poly silt_slick_3 60,102 150,98 220,105 130,112 mix:1,0@0.5
poly silt_slick_4 180,118 270,114 310,121 230,126 mix:1,0@0.3
poly stairs_far 280,64 320,52 320,70 280,78 0
poly stairs_edge 280,64 282,65 320,53 320,52 mix:9,0@0.5
poly stairs_risers 286,66 292,64 292,72 286,74 0
poly stairs_step2 296,62 302,60 302,68 296,70 0
poly stairs_step3 306,58 312,56 312,64 306,66 0
line stairs_rail 282,61 320,49 c9
line stairs_post 282,61 282,69 c0
poly pilings_1 72,58 76,57 78,82 72,83 0
line pilings_1_edge 72,58 72,83 c9
poly pilings_2 85,63 88,62 90,80 85,81 0
line pilings_2_edge 85,63 85,81 c1
poly pilings_3 100,56 103,55 105,74 100,75 0
line pilings_3_edge 100,56 100,75 c9
poly pilings_4 52,68 56,67 58,92 52,93 0
line pilings_4_edge 52,68 52,93 c1
poly pilings_5 235,72 239,71 242,94 236,95 0
line pilings_5_edge 235,72 235,95 c9
poly pilings_6 248,76 251,75 253,91 248,92 0
line pilings_6_edge 248,76 248,92 c1
poly pilings_7 162,60 165,59 166,73 162,74 0
line pilings_7_edge 162,60 162,74 c1
poly pool_foreground 40,116 110,112 140,122 80,128 mix:1,0@0.3
line pool_sheen 60,116 100,114 c9
line pool_sheen_2 75,120 120,118 c1
poly mud_mound 120,94 145,84 175,82 205,89 215,100 195,108 150,110 115,103 0
poly mud_mound_top 138,87 165,83 188,86 170,92 145,91 mix:1,0@0.4
line mud_mound_rim 142,85 178,83 c9
dots mud_mound_specks 152,88 164,86 172,89 184,88 c15
poly mud_mound_shadow 110,102 120,94 150,110 195,108 220,112 185,116 130,114 mix:0,1@0.1`,
    cycles: [
      {
        name: "river_shimmer",
        areas: [
          "river_glint_1",
          "river_glint_2",
          "river_glint_3",
          "river_glint_4",
          "river_glint_5",
          "river_glint_6",
          "river_glint_7",
          "river_glint_8"
        ],
        colors: [15, 7, 9],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    overlays: []
  },
  wrecked_barge: {
    version: 1,
    shot: "fog; the rotting {hull} of a wrecked Thames barge sunk in river mud; jagged oak {ribs} pointing into mist; {door} hatch shut in the sloping deck; churning river water beyond; moves: water glints",
    draw: `rect sky 0,0,320,54 fade:8,7/0,0/0,54
poly distant_shore 0,44 120,42 220,44 320,43 320,52 0,53 mix:8,7@0.4
rect water_base 0,50,320,38 fade:8,0/0,50/0,88
poly mud_bank 0,72 110,68 190,75 320,70 320,136 0,136 fade:8,0/0,72/0,136
line water_ripple_1 14,56 42,56 c7
line water_ripple_2 78,59 115,59 c7
line water_ripple_3 160,55 210,55 c8
line water_ripple_4 245,58 290,58 c7
line water_ripple_5 40,64 95,64 c8
line water_ripple_6 185,63 230,63 c7
line glints_1 22,54 36,54 c15
line glints_2 90,57 104,57 c15
line glints_3 175,53 192,53 c7
line glints_4 252,56 268,56 c15
poly mud_rim 40,82 120,78 240,83 310,88 320,136 0,136 mix:8,0@0.7
poly hull 45,74 135,66 245,76 270,105 240,118 70,116 35,96 0 e0
poly hull_deck 60,78 135,71 235,80 250,98 62,98 mix:8,0@0.5 e0
line plank_1 68,82 238,84 c0
line plank_2 65,88 244,90 c0
line plank_3 63,94 248,96 c0
poly hull_side 62,98 250,98 238,116 70,114 mix:8,0@0.85 e0
line hull_timber_1 76,98 80,114 c0
line hull_timber_2 112,98 116,115 c0
line hull_timber_3 154,98 156,115 c0
line hull_timber_4 196,98 194,115 c0
line hull_timber_5 232,98 226,115 c0
poly rib_1 52,94 48,60 54,61 60,94 0 e8
poly rib_2 72,88 68,48 73,49 80,88 0 e8
poly rib_3 96,82 93,42 98,43 103,82 0 e8
poly rib_4 122,79 120,38 125,39 129,79 0 e8
poly rib_5 152,78 153,35 157,36 158,78 0 e8
poly rib_6 182,80 184,39 188,41 187,80 0 e8
poly rib_7 210,83 214,46 218,48 215,83 0 e8
poly rib_8 236,88 242,54 246,56 240,88 0 e8
poly rib_9 254,96 262,65 266,67 258,96 0 e8
line rib_edge_1 49,60 53,92 c7
line rib_edge_2 69,48 72,86 c7
line rib_edge_3 94,42 97,80 c7
line rib_edge_4 121,38 124,77 c7
line rib_edge_5 154,35 156,76 c7
line rib_edge_6 185,39 186,78 c7
line rib_edge_7 215,46 216,81 c7
poly barge_cabin_door 132,83 172,84 170,95 130,94 0 e7
rect barge_cabin_door_frame 134,85,36,9 mix:8,0@0.4
line barge_cabin_door_seam 152,85 152,94 c0
line barge_cabin_door_iron 138,89 166,89 c8
dots barge_cabin_door_rivets 140,87 140,91 164,87 164,91 c7
poly mud_pool 85,116 150,113 210,117 265,124 230,133 95,131 0
line mud_glint_1 102,122 135,122 c8
line mud_glint_2 165,126 195,126 c8
poly fog_wisp_low 0,66 90,62 180,68 280,63 320,67 320,75 0,77 mix:7,0@0.5
line mud_ooze_1 48,110 58,126 c0
line mud_ooze_2 258,112 248,128 c0
dots fog_drift 35,46 68,40 142,48 215,43 285,49 c15`,
    cycles: [
      {
        name: "water_shimmer",
        areas: ["glints_1", "glints_2", "glints_3", "glints_4"],
        colors: [15, 7, 8],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    overlays: []
  },
  deep_sluice: {
    version: 1,
    shot: "harbournight; churning foul river water beneath heavy iron bars of a deep sluice arch, the {drowned clerk} trapped against the grate; {churning pool} churning, muddy banks north; moves: water glints pingpong.",
    draw: `rect sky 0,0,320,44 0
poly arch_outer 0,0 320,0 320,86 0,86 0
poly arch_stone 24,0 296,0 306,86 14,86 mix:8,0@0.6
poly vault_inner 38,12 282,12 290,84 30,84 mix:1,0@0.75
rect mud_far 40,50,240,36 mix:6,0@0.6
poly mud_bank_l 0,72 80,72 100,135 0,135 mix:6,0@0.4
poly mud_bank_r 220,72 320,72 320,135 240,135 mix:6,0@0.4
line mud_ridge_l 10,88 78,80 95,130 c6
line mud_ridge_r 225,82 280,88 315,102 c6
poly churning_pool 70,68 250,68 280,135 40,135 fade:1,0/160,68/160,135
ellipse churning_pool_foam1 160,94,48,16 mix:3,1@0.5
ellipse churning_pool_foam2 140,112,56,12 mix:3,0@0.6
ellipse churning_pool_weed1 110,102,24,8 mix:2,0@0.5
ellipse churning_pool_weed2 195,115,30,7 mix:2,0@0.5
line churning_pool_eddyl1 95,84 125,86 c3
line churning_pool_eddyl2 85,96 115,97 c1
line churning_pool_eddyl3 100,110 135,114 c3
line churning_pool_eddyr1 185,86 215,85 c3
line churning_pool_eddyr2 195,98 230,100 c1
line churning_pool_eddyr3 170,122 210,120 c3
line grate_frame_t 44,24 276,24 c8
line grate_frame_m 44,56 276,56 c8
line grate_frame_b 44,88 276,88 c0
line grate_bar1 60,18 60,105 c8
line grate_bar2 80,18 80,116 c8
line grate_bar3 100,18 100,122 c8
line grate_bar4 120,18 120,128 c8
line grate_bar5 140,18 140,132 c8
line grate_bar6 160,18 160,134 c8
line grate_bar7 180,18 180,132 c8
line grate_bar8 200,18 200,128 c8
line grate_bar9 220,18 220,122 c8
line grate_bar10 240,18 240,116 c8
line grate_bar11 260,18 260,105 c8
poly drowned_clerk_body 148,84 174,84 178,110 144,110 mix:8,0@0.5 e0
ellipse drowned_clerk_head 160,78,6,7 mix:7,8@0.5 e0
poly drowned_clerk_arm_l 140,86 148,86 146,104 138,98 mix:8,0@0.7 e0
poly drowned_clerk_arm_r 174,86 182,88 186,102 178,102 mix:8,0@0.7 e0
line drowned_clerk_cuff 138,98 140,100 c7
line drowned_clerk_collar 156,84 164,84 c7
line drowned_clerk_hair 155,73 165,74 c0
line water_glint1 130,92 136,92 c15
line water_glint2 172,96 178,96 c15
line water_glint3 150,118 158,118 c15
line water_glint4 190,108 196,108 c15
line water_glint5 118,104 124,104 c15
line water_glint6 208,124 214,124 c15`,
    cycles: [
      {
        name: "scum_churn",
        areas: ["water_glint1", "water_glint2", "water_glint3", "water_glint4", "water_glint5", "water_glint6"],
        colors: [15, 3, 1],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    overlays: [{ object: "account_book", at: [168, 94] }]
  }
};

export const endings = {
  expose_monger: {
    version: 1,
    shot: "gaslight: fishmonger collapsing by open ledger on wet fish stall, watchmen lanterns rounding corner; moves: lantern flicker",
    draw: `rect bg 0,0,320,136 0
rect sky_fog 0,0,320,55 mix:8,0@0.6
poly wharf_wall 0,30 320,25 320,70 0,75 8 e0
line river_edge 0,72 320,68 c0
poly ground 0,70 320,65 320,136 0,136 6
rect cobbles_fade 0,70,320,66 mix:6,0@0.55
rect stall_roof 30,10,260,18 0
poly stall_tarp 25,24 295,20 290,32 20,38 mix:6,0@0.4 e0
line tarp_drips 45,36 45,42 c7
line tarp_drips2 110,34 110,40 c7
line tarp_drips3 195,30 195,37 c7
line tarp_drips4 260,28 260,35 c7
rect stall_beam_l 55,25,6,85 0
rect stall_beam_r 245,25,6,85 0
poly watch_arch 260,40 320,35 320,105 260,110 0
ellipse watch_glow 275,65,30,25 mix:,14@0.25
ellipse watch_core 275,65,14,12 mix:,14@0.6
poly watchman_1 262,56 270,54 272,75 260,78 0
poly watchman_2 280,50 290,48 294,82 279,84 0
rect watch_lantern 273,62,5,7 14 e0
line watch_iron 288,68 294,62 c7
rect wood_bench 70,82,140,16 6 e0
rect bench_top 68,80,144,4 6 e8
rect bench_leg1 74,98,8,24 0
rect bench_leg2 196,98,8,24 0
ellipse lamp_halo 130,55,50,38 mix:,14@0.15
ellipse lamp_mid 130,55,24,18 mix:,14@0.35
rect lamp_bracket 128,30,4,20 0
rect lamp_box 126,50,8,11 14 e0
rect fish_crate_l 40,95,24,18 6 e0
line crate_slat 40,101 64,101 c0
line crate_slat2 40,107 64,107 c0
poly smashed_crate 215,108 238,104 245,116 220,122 6 e0
ellipse dead_fish1 52,118,7,3 7 e0
ellipse dead_fish2 225,123,6,3 7 e0
dots fish_scales 50,118 53,117 224,123 c15
rect shadow_monger 145,118,45,10 mix:,0@0.7
poly monger_knees 150,96 166,94 172,118 144,118 8 e0
poly monger_torso 152,72 168,70 170,98 148,97 6 e0
ellipse monger_head 160,63,5,6 6 e0
poly monger_arm_back 142,76 150,74 140,92 135,89 6 e0
poly monger_arm_up 168,74 178,80 184,72 176,68 6 e0
line monger_hand 183,71 187,67 c6
line dropped_knife1 176,112 186,117 c7
line dropped_knife2 184,119 191,123 c7
dots knife_glint 181,114 188,121 c15
rect shadow_ledger 94,84,38,8 mix:,0@0.7
poly book_cover_l 94,79 112,82 110,87 92,84 4 e0
poly book_cover_r 114,82 132,79 134,84 116,87 4 e0
poly book_pages_l 95,80 112,82 111,85 94,83 15 e0
poly book_pages_r 113,82 130,80 131,83 114,85 15 e0
line silt_lines_l1 98,81 108,82 c8
line silt_lines_l2 97,83 109,84 c0
line silt_lines_r1 116,82 126,81 c8
line silt_lines_r2 115,84 127,83 c0
rect shadow_bailiff 80,126,30,8 mix:,0@0.7
poly bailiff_legs 88,96 102,96 106,132 82,132 0
poly bailiff_coat 82,62 108,60 112,106 78,108 0
ellipse bailiff_hat 95,48,11,3 0
rect bailiff_crown 89,40,12,8 0
poly bailiff_arm 104,68 118,74 116,79 104,74 0
dots puddle_shine 85,122 135,128 170,126 210,120 c7`,
    cycles: [
      {
        name: "lamp_flicker",
        areas: ["lamp_box", "watch_lantern"],
        colors: [14, 6],
        style: "flicker",
        ms: [500, 1500]
      }
    ]
  },
  settle_account: {
    version: 1,
    shot: "eerie; pale drowned clerk taking the open account book at the churning iron grating; moves: water glints pingpong.",
    draw: `rect bg 0,0,320,136 0
rect stone_top 0,0,320,24 mix:0,2@0.7
line arch_top 0,24 320,24 c0
line grate_h1 20,38 300,38 c8
line grate_h2 20,54 300,54 c8
line grate_h3 20,70 300,70 c0
line grate_v1 40,24 40,82 c0
line grate_v2 64,24 64,82 c8
line grate_v3 88,24 88,82 c0
line grate_v4 112,24 112,82 c8
line grate_v5 136,24 136,82 c0
line grate_v6 160,24 160,82 c8
line grate_v7 184,24 184,82 c0
line grate_v8 208,24 208,82 c8
line grate_v9 232,24 232,82 c0
line grate_v10 256,24 256,82 c8
line grate_v11 280,24 280,82 c0
rect water_base 0,72,320,64 2
ellipse churn_outer 160,108,80,24 mix:2,10@0.4
ellipse churn_mid 160,108,55,16 mix:10,2@0.6
ellipse churn_hole 160,110,32,9 0
poly weed1 100,82 108,94 104,110 98,102 2
poly weed2 220,80 228,98 222,114 216,96 2
poly clerk_torso 164,52 192,54 198,90 158,88 mix:2,10@0.5 e0
poly clerk_shoulders 160,56 178,48 196,56 190,66 162,66 10
ellipse clerk_head 178,38,9,12 10 e0
poly clerk_hair 170,30 186,30 188,44 184,40 174,42 168,38 2
poly clerk_left_arm 188,58 204,70 198,78 184,66 mix:2,10@0.6
poly clerk_quill_hand 198,74 206,72 208,78 198,80 10
line eel_quill 204,74 216,60 c15
poly clerk_arm 162,60 146,74 140,78 136,72 150,58 10 e0
poly clerk_fingers 136,72 128,75 132,80 140,78 10
poly bailiff_sleeve 50,112 108,96 114,106 58,128 8 e0
line sleeve_crease 70,112 106,100 c0
poly bailiff_cuff 108,96 114,94 118,102 112,104 7
poly bailiff_hand 114,94 126,90 128,96 116,102 mix:6,14@0.4 e0
poly book_cover_back 118,74 168,68 172,100 122,106 6 e0
poly book_pages_left 122,76 144,74 144,98 124,101 14 e0
poly book_pages_right 144,74 166,70 168,95 144,98 14 e0
line book_spine 144,74 144,98 c6
line ink_stroke 146,80 162,88 c0
line page_lines1 126,80 140,79 c6
line page_lines2 126,84 140,83 c6
line page_lines3 126,88 140,87 c6
line page_lines4 148,76 162,73 c6
line page_lines5 148,84 164,80 c6
poly ripple_foam1 130,104 150,102 166,106 148,107 mix:10,15@0.4
poly ripple_foam2 168,108 190,107 182,112 160,111 mix:10,15@0.4
poly churn_spray 142,94 148,90 152,94 2
line glint_a 80,88 88,88 c10
line glint_b 110,120 118,120 c10
line glint_c 200,100 208,100 c10
line glint_d 230,114 240,114 c10
line glint_e 150,124 162,124 c10
line glint_f 174,120 184,120 c10
line glint_g 132,114 142,114 c10
line glint_h 212,86 220,86 c10
rect left_vignette 0,0,36,136 mix:0,2@0.8
rect right_vignette 284,0,36,136 mix:0,2@0.8`,
    cycles: [
      {
        name: "water_shimmer",
        areas: ["glint_a", "glint_b", "glint_c", "glint_d", "glint_e", "glint_f", "glint_g", "glint_h"],
        colors: [10, 2, 0],
        style: "pingpong",
        scatter: true,
        ms: 380
      }
    ]
  }
};

export const cover = {
  shot: "the icon, harbournight, an ironbound ledger dripping river water over a dark wharf stairs and swirling Thames tide, question: who trades with the drowned? moves: water ripples and lantern glow flicker",
  draw: `rect sky_bg 0,120,480,350 0
rect wharf_bg 0,120,480,110 mix:0,1@0.4
rect river_deep 0,230,480,240 0
line river_line_0 20,250 460,250 c1
line river_line_1 40,275 440,275 c1
line river_line_2 10,310 470,310 c1
line river_line_3 30,350 450,350 c0
poly wharf_wall_l 0,120 140,120 110,240 0,240 6 e0
poly wharf_wall_r 340,120 480,120 480,240 370,240 6 e0
poly wharf_shade_l 0,120 140,120 110,240 0,240 mix:6,0@0.6
poly wharf_shade_r 340,120 480,120 480,240 370,240 mix:6,0@0.6
poly stairs_1 130,210 350,210 360,225 120,225 8 e0
poly stairs_2 120,225 360,225 370,242 110,242 0 e8
poly stairs_3 110,242 370,242 378,260 102,260 8 e0
poly stairs_4 102,260 378,260 384,280 96,280 0 e8
poly stairs_slime 102,260 378,260 384,280 96,280 mix:8,1@0.5
line wharf_post_l 140,120 135,210 c0
line wharf_post_r 340,120 345,210 c0
rect post_beam_l 130,130,14,80 6 e0
rect post_beam_r 336,130,14,80 6 e0
line rope_hang 135,140 170,200 c0
rect lantern_box 334,150,18,26 0 e8
rect lantern_glass 336,155,14,16 14
ellipse glow_core 343,163,12,12 mix:,14@0.4
ellipse glow_outer 343,163,28,28 mix:,14@0.2
poly boat_prow 0,200 70,205 60,260 0,250 0
poly bailiff_body 80,150 105,150 115,220 70,220 0
ellipse bailiff_hat 92,148,14,4 0
rect bailiff_crown 86,140,12,8 0
line bailiff_rim 85,152 88,180 c8
dots badge 90,165 91,165 c15
poly drowned_arm 220,380 236,310 248,310 238,380 0
poly drowned_hand 232,312 248,300 254,305 240,320 1 e0
line claw_1 248,300 252,292 c7
line claw_2 251,302 258,295 c7
line claw_3 254,305 261,300 c7
ellipse book_shadow 240,242,75,18 mix:0,1@0.7
poly ledger_back 170,178 300,160 320,225 188,245 0
poly ledger_cover_b 172,180 302,162 318,223 186,243 6 e0
poly ledger_pages 176,177 304,159 314,215 184,235 7 e0
poly ledger_pages_inner 179,178 301,161 311,213 187,232 15
line page_crease 240,170 248,224 c8
poly page_shade 240,170 301,161 311,213 248,224 mix:15,7@0.5
poly ledger_strap_1 195,174 207,172 221,230 209,232 8 e0
poly ledger_strap_2 265,165 277,163 289,220 277,222 8 e0
rect clasp_1 200,195,10,12 14 e0
rect clasp_2 270,186,10,12 14 e0
line corner_brass_1 174,180 188,178 c14
line corner_brass_2 174,180 178,195 c14
line corner_brass_3 316,213 318,223 c14
line corner_brass_4 306,220 318,223 c14
line drip_1 188,245 188,270 c9
line drip_2 210,234 210,285 c11
line drip_3 248,225 248,260 c9
line drip_4 278,223 278,290 c11
line drip_5 318,224 318,265 c9
dots drip_drops 188,274 210,290 248,266 278,295 318,271 c15
ellipse splash_1 210,292,6,2 mix:,11@0.5
ellipse splash_2 278,297,8,3 mix:,11@0.5
poly water_eddy_1 210,320 280,320 270,330 220,330 1
poly water_eddy_2 170,350 310,350 295,362 185,362 1
poly water_eddy_3 130,390 350,390 330,405 150,405 1
line eddy_edge_1 210,320 280,320 c9
line eddy_edge_2 170,350 310,350 c9
line eddy_edge_3 130,390 350,390 c9
rect fog_rim_bot 0,455,480,15 mix:0,8@0.5`,
  cycles: [
    {
      name: "lantern_shimmer",
      areas: ["lantern_glass"],
      colors: [14, 6, 12, 14],
      style: "flicker",
      ms: [400, 750]
    },
    {
      name: "eddy_flow",
      areas: ["water_eddy_1", "water_eddy_2", "water_eddy_3"],
      colors: [1, 0, 1],
      style: "pingpong",
      ms: 500
    }
  ],
  loops: [
    {
      name: "drip_fall",
      at: [276, 290],
      frames: [
        ["b.", "b.", "..", ".."],
        ["..", "b.", "b.", ".."],
        ["..", "..", ".f", ".."],
        ["3b3", ".3.", "...", "..."]
      ],
      style: "loop",
      ms: 160
    }
  ],
  titleAt: "top"
};

export const boxart = {
  shot: "the icon, fog palette, a drowned clerk's waterlogged arm thrusting the dripping ledger up from Thames mud, who seals the dead bargain?",
  titleAt: "top",
  draw: `rect bg_top 0,0,480,96 8
rect river_sky 0,96,480,120 fade:8,7/240,96/240,216
rect water_base 0,216,480,88 fade:7,0/240,216/240,304
rect title_fill_bot 0,304,480,96 8
poly wharf_pilings_l 60,130 90,130 85,240 55,240 mix:8,0@0.5
line pil_edge_l 60,130 55,240 c0
poly wharf_pilings_r 390,120 420,120 425,250 395,250 mix:8,0@0.5
line pil_edge_r 420,120 425,250 c0
poly wharf_cross 40,150 440,140 440,155 40,165 0
poly stairs_l 70,200 130,220 120,240 60,220 8
line stairs_step1 70,205 130,225 c0
line stairs_step2 75,212 125,229 c0
line stairs_step3 80,220 120,234 c0
poly river_stairs_edge 130,220 160,250 140,260 110,230 0
rect barge_silhouette 300,170,120,40 mix:8,0@0.7
poly barge_bow 420,170 450,195 420,210 0
line mast_barge 340,130 340,185 c0
line rope_barge 340,135 375,185 c8
ellipse lantern_halo 165,175,42,42 mix:,14@0.15
ellipse lantern_core 165,175,18,18 mix:,14@0.45
rect bailiff_lantern 162,170,6,10 14 e0
poly bailiff_head 180,155 188,155 189,165 181,165 0
poly bailiff_hat 177,155 192,154 189,148 180,148 0
poly bailiff_coat 175,166 195,166 200,215 170,215 0
line bailiff_arm 180,172 165,172 c0
line bailiff_staff 196,170 205,230 c0
ellipse bailiff_badge 185,178,2,2 15
ellipse fog_cloud_l 110,130,70,20 mix:7,15@0.25
ellipse fog_cloud_r 360,140,85,25 mix:7,15@0.25
ellipse fog_cloud_c 240,160,110,30 mix:8,7@0.5
poly mud_ridge_far 100,245 240,230 380,245 480,255 480,280 0,280 0,255 0
poly mud_mid 120,260 240,245 360,260 480,270 480,304 0,304 0,270 mix:8,0@0.6
poly churn_water 190,265 290,265 310,290 170,290 mix:7,0@0.4
ellipse churn_ripple1 240,275,55,10 7 e0
ellipse churn_ripple2 240,278,40,6 8 e0
ellipse churn_ripple3 240,280,25,3 0
poly drowned_arm_forearm 232,295 244,295 242,225 230,225 mix:7,8@0.5 e0
poly drowned_sleeve 228,290 248,290 252,304 224,304 0
line sleeve_tatter1 228,290 225,280 c0
line sleeve_tatter2 248,290 251,282 c0
poly drowned_hand 228,225 244,225 246,208 226,208 7 e0
poly thumb 224,218 228,218 230,210 224,212 15 e0
poly fingers 228,208 246,208 244,198 229,198 15 e0
line finger_split1 233,208 233,198 c0
line finger_split2 237,208 237,198 c0
line finger_split3 241,208 241,198 c0
poly ledger_back 205,170 275,155 278,212 208,227 0
poly ledger_pages 208,168 274,153 274,208 208,223 7
poly ledger_cover_front 200,175 270,160 274,218 204,233 0
poly ledger_ribbon 236,163 242,162 244,240 238,241 4
poly ledger_binding 200,175 208,173 208,231 200,233 6 e0
poly ledger_clasp 265,183 273,181 274,193 266,195 14 e0
line ledger_ribbon_drip 241,241 241,255 c4
line drip_finger1 230,215 229,235 c7
line drip_finger2 245,212 246,238 c7
line drip_book1 204,233 203,248 c7
line drip_book2 274,218 275,236 c7
poly book_highlight 203,176 268,162 268,165 203,179 15
poly desk_debris_l 150,270 170,265 175,275 152,278 mix:6,0@0.5 e0
poly iron_cleaver 320,272 342,268 340,276 322,280 8 e0
line cleaver_handle 340,272 352,270 c6
ellipse mud_spatter1 215,268,8,3 0
ellipse mud_spatter2 268,272,10,4 0
dots spray_dots 220,260 258,258 234,248 249,245 228,272 250,274 c15
dots mud_dots 180,270 195,285 285,280 305,275 320,290 c0
line river_horizon 0,216 480,216 c0
rect title_cut_top 0,0,480,96 8
rect title_cut_bot 0,305,480,95 8`
};

// The colour the cover and the box art stand on, as the world states it (BRIEF.md §7); a world that states none has none: the game measures it from the rooms.
export const bg = 8;
