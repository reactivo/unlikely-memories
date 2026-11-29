// Pictures for "A Ledger of the Salt Reach" (shared by the world's languages): one per room (8) and one per ending (2), as the world's AI drew them in the short notation
// (BRIEF.md §7); the poster of its page (cover) and its box art. Written by tools/world.mjs add from the hand-in.

export default {
  cabin: {
    version: 1,
    shot: "eye level, interior view facing north leaning fifteen degrees into the coral reef; lowsun; hard sun shafts through the open companionway hatch cutting across wet canted timbers; the companionway {hatch} framed north on the left third at column 102, a tilted navigation desk on the right third, sloshing bilge water across the canted floor; dressing includes wall ribs, timber knees, a shattered {transom}, and hanging {tackle}; moves: brine sloshing across the canted floor (the shimmer recipe: a pingpong)",
    draw: `vp 102,52
rect ceiling 0,0,320,38 0
poly aft_bulkhead 0,28 320,18 320,86 0,98 8
poly deck_floor 0,98 320,86 320,136 0,136 6
poly rib_l1 0,10 24,12 20,102 0,102 0
poly rib_l2 44,14 62,16 54,98 38,98 0
poly rib_r1 268,14 288,12 284,90 262,90 0
poly rib_r2 300,10 320,8 320,90 298,90 0
poly beam_top 0,18 320,10 320,28 0,38 6
poly timber_knee1 24,28 42,28 24,54 0
poly timber_knee2 268,26 288,26 288,50 0
poly hatch_frame 82,24 126,20 126,88 82,92 0
poly hatch_recess 86,28 122,24 122,84 86,88 1
poly hatch_view_sand 86,52 122,48 122,84 86,88 14
poly hatch_view_sky 86,28 122,24 122,52 86,52 9
rect hatch_sun_disc 102,32,10,10 14
poly cabin_hatch 88,30 118,27 121,83 89,86 6 e0
poly hatch_plank1 88,44 119,41 119,42 88,45 0
poly hatch_plank2 88,58 120,55 120,56 88,59 0
poly hatch_plank3 89,72 121,69 121,70 89,73 0
poly transom 12,34 38,32 38,58 12,60 1
line transom_frame1 12,34 38,32 c0
line transom_frame2 38,32 38,58 c0
line transom_frame3 38,58 12,60 c0
line transom_frame4 12,60 12,34 c0
line transom_crack1 16,36 28,48 c14
line transom_crack2 28,48 34,44 c14
line transom_crack3 28,48 24,56 c14
poly sun_shaft 96,28 122,24 186,136 68,136 14
poly floor_band1 0,98 320,86 320,102 0,114 8
poly floor_band2 0,114 320,102 320,122 0,126 6
poly floor_band3 0,126 320,122 320,136 0,136 0
line seam1 0,104 320,92 c0
line seam2 0,112 320,100 c0
line seam3 0,120 320,108 c0
line seam4 0,128 320,118 c0
poly desk_top 188,72 248,66 242,84 182,90 6 e0
poly desk_front 182,90 242,84 242,106 182,112 0 e6
poly desk_leg_l 182,112 188,111 188,124 182,125 0
poly desk_leg_r 236,107 242,106 242,118 236,119 0
poly chart_paper 196,75 220,72 218,81 194,84 14
line chart_grid1 200,75 198,83 c6
line chart_grid2 208,74 206,82 c6
line chart_grid3 195,79 219,76 c6
poly bilge_water 0,118 160,128 320,132 320,136 0,136 1
poly water_deep 0,126 120,132 240,134 320,135 320,136 0,136 0
line tackle 164,18 166,48 c0
ellipse tackle_block 166,49,3,4 6
line tackle_fall 166,53 168,70 c0
line tackle_hook 168,70 166,73 c7
line sh1 24,124 38,123 c14
line sh2 42,125 54,124 c14
line sh3 60,126 78,125 c14
line sh4 18,128 32,127 c14
line sh5 36,130 50,129 c14
line sh6 58,131 72,130 c14
line sh7 82,128 98,127 c14
line sh8 102,129 116,128 c14
line sh9 124,131 138,130 c14
line sh10 144,133 158,132 c14
line wsh1 28,122 34,122 c9
line wsh2 48,123 56,123 c9
line wsh3 70,124 76,124 c9
line wsh4 90,126 96,126 c9
line wsh5 110,128 118,128 c9
line wsh6 130,130 138,130 c9`,
    cycles: [
      {
        name: "the shimmer",
        areas: ["sh1", "sh2", "sh3", "sh4", "sh5", "sh6", "sh7", "sh8", "sh9", "sh10"],
        colors: [14, 6, 1],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    overlays: [{ object: "chronometer", at: [222, 72] }, { object: "iron_prybar", at: [146, 112] }]
  },
  sand_spit: {
    version: 1,
    shot: "eye-level facing north, looking across the sand tongue to the drowned mangroves; sea; harsh tropical sun from the east, bright blinding coral glare; the low sand spit crossing the middle columns with the mangrove channel beyond, stagnant water filling the left and right wings; dried {kelp} stranded on the coral ridges, gnarled roots of dead {mangrove} standing in the tidal shallows, clumps of broad-leaved {grape} bushes along the high tide line, and cart tracks worn through {sand}; moves: lagoon water glints (the shimmer recipe: a pingpong)",
    draw: `rect sky 0,0,320,44 11
rect haze_band 0,40,320,10 15
poly far_mangroves 0,43 35,38 78,41 122,37 165,40 215,36 260,39 295,37 320,41 320,52 0,52 0
poly lagoon_deep 0,48 320,48 320,78 0,78 1
poly lagoon_mid 0,66 320,66 320,88 0,88 3
poly spit_base 0,76 80,74 150,71 220,73 320,77 320,136 0,136 15
poly spit_shade 0,82 75,79 148,77 218,80 320,84 320,136 0,136 11
poly spit_top 0,85 70,82 145,80 220,83 320,87 320,136 0,136 15
poly lagoon_pool_l 0,78 62,81 55,95 0,92 3
poly lagoon_pool_r 255,83 320,80 320,102 268,98 3
poly water_shallows_l 0,80 48,82 35,90 0,88 11
poly water_shallows_r 275,84 320,82 320,95 285,94 11
poly grape_bush_l 8,72 26,67 42,73 38,82 12,83 0
poly grape_bush_lit_l 12,70 24,68 34,71 30,76 16,77 12
poly grape_bush_r 274,74 292,69 314,73 310,84 278,84 0
poly grape_bush_lit_r 280,71 296,70 306,73 302,78 284,79 12
poly grape_bush_mid 104,74 118,70 132,73 128,80 108,80 0
poly grape_bush_mid_lit 108,72 118,71 126,73 122,77 112,77 12
poly mangrove_roots_l 45,58 52,50 56,58 64,68 58,74 52,65 48,73 44,64 0
poly mangrove_roots_r 235,56 242,48 248,56 256,66 250,72 244,63 240,71 236,62 0
line rut_l1 128,136 142,105 c0
line rut_l2 126,136 140,105 c11
line rut_r1 182,136 166,105 c0
line rut_r2 184,136 168,105 c11
line rut_mid1 143,105 152,86 c0
line rut_mid2 165,105 158,86 c0
poly kelp_patch_1 72,112 88,110 94,116 80,119 0
poly kelp_patch_2 195,118 212,115 218,122 201,124 0
poly kelp_patch_3 150,94 162,93 165,97 152,98 0
poly kelp_patch_4 238,104 249,102 252,107 241,108 0
poly kelp_patch_5 48,126 62,124 66,130 51,131 0
line kelp_frond_1 68,114 74,110 c12
line kelp_frond_2 92,113 99,117 c12
line kelp_frond_3 192,120 197,116 c12
line kelp_frond_4 216,117 222,121 c12
line kelp_frond_5 147,96 153,93 c12
line sand_ridge_1 54,102 110,100 c11
line sand_ridge_2 178,102 232,101 c11
line sand_ridge_3 82,122 144,120 c11
line sand_ridge_4 204,128 270,126 c11
line sand_ridge_5 130,90 172,89 c11
line sand_edge_1 35,91 62,94 c0
line sand_edge_2 260,96 285,93 c0
dots sand_coarse_1 85,116 112,118 135,125 174,122 c0
dots sand_coarse_2 96,108 122,112 210,110 228,114 c0
dots sand_coarse_3 158,101 166,114 180,118 190,108 c0
line g1 70,55 74,55 c15
line g2 82,59 87,59 c11
line g3 95,64 101,64 c15
line g4 110,58 116,58 c11
line g5 125,62 131,62 c15
line g6 142,56 147,56 c11
line g7 160,60 166,60 c15
line g8 178,65 183,65 c11
line g9 195,57 201,57 c15
line g10 210,63 216,63 c11
line g11 228,58 233,58 c15
line g12 245,64 250,64 c11
line g13 25,84 31,84 c15
line g14 38,87 43,87 c11
line g15 282,88 288,88 c15
line g16 298,86 304,86 c11
line g17 308,91 313,91 c15
line g18 12,85 17,85 c11
line g19 148,68 153,68 c15
line g20 172,70 177,70 c11`,
    cycles: [
      {
        name: "lagoon water glints",
        areas: [
          "g1",
          "g2",
          "g3",
          "g4",
          "g5",
          "g6",
          "g7",
          "g8",
          "g9",
          "g10",
          "g11",
          "g12",
          "g13",
          "g14",
          "g15",
          "g16",
          "g17",
          "g18",
          "g19",
          "g20"
        ],
        colors: [15, 11, 3],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    overlays: [{ object: "driftwood_spar", at: [168, 92] }]
  },
  salt_sheds: {
    version: 1,
    shot: "eye-level looking north from under a low timber awning toward the reach, vanishing point x 107 y 62; sea; morning light bright from the east, sea clear cyan and light cyan, sand warm grey and stone; low timber {sheds} on posts framing the pans at left around column 107, east way opening to the sand track on the right, iron {pans} over cold hearths at center-left, with an open ledger on a rough bench beside them; {ledger} on a timber trestle bench, iron boiling pans, cedar shingles, ash pits, wheel tracks; moves: distant water (the shimmer recipe: a pingpong)",
    draw: `rect sky 0,0,320,54 9
rect sea_far 0,54,320,12 3
rect sea_mid 0,66,320,10 11
rect ground_far 0,76,320,14 7
rect ground_mid 0,90,320,24 8
rect ground_near 0,114,320,22 6
line horiz 0,54 320,54 c1
line coast 0,76 320,76 c0
poly spit_far 230,76 320,76 320,84 260,82 7
line track_s1 170,92 320,106 c0
line track_s2 174,96 320,112 c0
line track_w1 190,98 320,103 c7
line track_w2 195,103 320,109 c7
rect shed_post1 22,28,6,90 0
rect shed_post2 152,28,6,74 0
rect shed_post3 204,36,5,62 0
poly roof_shade 0,0 230,0 216,28 0,28 8
poly roof_face 0,0 240,0 220,32 0,32 7
line shingle1 0,8 235,8 c8
line shingle2 0,16 228,16 c0
line shingle3 0,24 222,24 c8
line beam1 0,32 220,32 c0
line beam2 0,35 220,35 c6
rect tie_beam 22,38,136,4 0
rect tie_beam2 152,42,56,3 0
rect pan_base 54,84,88,24 0
rect pan_brick1 56,86,84,20 8
rect pit_dark1 64,96,26,10 0
rect pit_dark2 104,96,26,10 0
dots ash1 68,102 72,101 76,103 80,102 c7
dots ash2 108,102 112,101 118,103 122,102 c7
poly pan_rim 50,78 146,78 142,86 54,86 0
rect pan_iron 52,80,90,5 8
rect salt_crust 55,81,84,3 15
line pan_hi 53,80 143,80 c7
rect bench_top 156,92,38,5 6
line bench_hi 156,92 194,92 c7
rect bench_leg1 160,97,4,22 0
rect bench_leg2 186,97,4,22 0
line bench_brace 164,106 186,106 c0
poly salt_boilers 164,88 174,87 184,89 174,90 15 e0
line ledger_spine 174,87 174,90 c0
line ledger_rule1 166,88 172,88 c8
line ledger_rule2 176,89 182,89 c8
rect tub_body 28,94,20,24 6
line tub_band1 28,98 48,98 c0
line tub_band2 28,110 48,110 c0
line tub_hi 29,95 29,117 c7
line shim1 10,60 14,60 c15
line shim2 18,61 24,61 c11
line shim3 30,58 35,58 c15
line shim4 80,62 85,62 c11
line shim5 92,64 98,64 c15
line shim6 104,63 109,63 c11
line shim7 170,59 174,59 c15
line shim8 180,60 186,60 c11
line shim9 240,62 246,62 c15
line shim10 252,63 258,63 c11
line shim11 280,59 285,59 c15
line shim12 292,60 297,60 c11
dots g_pebbles 40,122 88,128 140,124 210,126 270,122 c0
dots s_grains 52,118 130,120 182,116 244,124 c7
line plank_edge1 2,126 44,126 c0
line plank_edge2 220,132 290,132 c0`,
    cycles: [
      {
        name: "the water shimmer",
        areas: [
          "shim1",
          "shim2",
          "shim3",
          "shim4",
          "shim5",
          "shim6",
          "shim7",
          "shim8",
          "shim9",
          "shim10",
          "shim11",
          "shim12"
        ],
        colors: [15, 11, 9],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    overlays: [{ object: "salt_cake", at: [178, 80] }],
    loops: []
  },
  pilot_quay: {
    version: 1,
    shot: "eye-level view facing north along the granite jetty towards the harbour channel, vanishing point at x 107 y 64; sea; daylight under timber shed rafters, sky light cyan and white through open piers; {marta} seated on an oak locker in columns 195-225, {quay} jetty stretching north with wet flags, timber walk to the left; dressed with stone {bollards}, tarred {rope} coils, and moored {painter}; moves: water glints (the shimmer recipe: a pingpong)",
    draw: `rect sky 0,0,320,68 11
rect sea_far 0,60,320,18 3
rect sea_mid 0,74,320,18 1
poly sea_near 0,88 320,88 320,136 0,136 1
vp 107,64
rect roof_beam 0,0,320,12 0
rect rafter_1 40,0,12,38 8
rect rafter_2 110,0,10,34 8
rect rafter_3 180,0,10,34 8
rect rafter_4 250,0,12,38 8
poly shed_eave 0,10 320,10 320,18 0,18 8
poly walk_deck 0,136 100,136 107,64 68,64 6
poly walk_plank_1 10,136 28,136 80,64 74,64 8
poly walk_plank_2 45,136 62,136 92,64 86,64 8
line walk_edge 100,136 107,64 c0
poly jetty_top 100,136 260,136 142,64 107,64 7
poly jetty_face 260,136 285,136 156,64 142,64 8
line jetty_crease 260,136 142,64 c0
poly stone_1 110,132 145,132 138,122 106,122 8
poly stone_2 150,132 195,132 186,120 142,120 7
poly stone_3 200,132 255,132 240,118 190,118 8
poly stone_4 112,120 148,120 142,110 110,110 7
poly stone_5 152,118 198,118 190,108 146,108 8
poly stone_6 202,116 244,116 232,106 194,106 7
poly stone_7 115,108 148,108 144,100 114,100 8
poly stone_8 150,106 192,106 186,98 146,98 7
poly stone_9 194,104 230,104 222,96 188,96 8
poly stone_10 118,98 146,98 143,90 118,90 7
poly stone_11 148,96 184,96 178,88 145,88 8
poly stone_12 186,94 218,94 212,86 182,86 7
poly stone_13 120,88 144,88 142,80 120,80 8
poly stone_14 146,86 176,86 172,78 144,78 7
poly stone_15 178,84 204,84 198,76 174,76 8
poly stone_16 122,78 142,78 140,70 122,70 7
poly stone_17 144,76 168,76 165,70 142,70 8
poly stone_18 170,74 192,74 188,68 168,68 7
poly pier_post_w 24,14 36,14 36,108 24,108 8
rect pier_base_w 20,108,20,14 0
poly pier_post_e 280,14 294,14 294,116 280,116 8
rect pier_base_e 276,116,22,16 0
rect bollard_1 124,96,10,18 0
ellipse bollard_top_1 129,96,5,3 8
rect bollard_2 238,112,12,22 0
ellipse bollard_top_2 244,112,6,3 8
rect locker_body 196,86,30,22 6
rect locker_lid 194,84,34,4 8
line locker_seam 196,96 226,96 c0
poly marta_skirt 204,92 220,92 222,118 200,118 1
poly marta_torso 206,74 218,74 220,94 204,94 8
poly marta_arm 214,76 222,86 218,90 210,80 1
ellipse marta_head 212,68,5,6 7
rect marta_hat 204,63,16,3 0
rect marta_crown 207,58,10,5 0
outline marta e0
line yawl_moorings 244,118 274,136 c6
line moor_slack 242,120 270,136 c0
ellipse rope_coil_outer 144,124,14,7 0
ellipse rope_coil_inner 144,124,10,4 6
ellipse rope_coil_core 144,124,5,2 0
ellipse rope_2_outer 134,128,10,5 0
ellipse rope_2_inner 134,128,6,3 6
rect water_shadow 260,134,60,2 0
line shm1 40,78 44,78 c15
line shm2 52,80 55,80 c11
line shm3 48,82 51,82 c15
line shm4 80,72 83,72 c11
line shm5 86,74 89,74 c15
line shm6 288,82 291,82 c15
line shm7 296,84 299,84 c11
line shm8 292,86 295,86 c15
line shm9 270,96 274,96 c15
line shm10 278,98 281,98 c11
line shm11 272,100 275,100 c15`,
    cycles: [
      {
        name: "water glints",
        areas: ["shm1", "shm2", "shm3", "shm4", "shm5", "shm6", "shm7", "shm8", "shm9", "shm10", "shm11"],
        colors: [15, 11, 9],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    overlays: [{ object: "gold_bullion", at: [168, 122] }, { object: "salt_cake", at: [182, 114] }]
  },
  mangrove_sluice: {
    version: 1,
    shot: "Eye-level facing north toward the creek channel, vanishing point at (110, 68); goldenhour; warm murky backlight through dense canopy with low amber glints on stagnant water; {gate} at center-left in the stone wall spanning columns 80 to 142, stilted red mangrove roots framing the right wing, rock-cut masonry wing left; dressed with silted bank, tangled {mangrove} roots, {limestone} ashlar, iron braces on {gate}, floating scum; moves: stagnant water glints (the shimmer recipe: a pingpong)",
    draw: `rect sky 0,0,320,55 0
poly canopy_far 0,0 320,0 320,42 260,35 210,46 150,38 90,44 0,32 6
poly canopy_mid 0,0 180,0 160,28 110,24 60,30 0,18 2
poly canopy_top 170,0 320,0 320,38 270,30 220,34 180,22 2
rect far_wall 60,38,180,32 6
rect wall_top 60,36,180,4 0
poly rock_ledge_w 0,30 84,38 82,78 0,82 6
poly rock_face_w 0,30 46,34 44,80 0,82 0
poly bank_e 210,50 320,44 320,86 198,78 6
poly bank_e_shadow 224,54 320,48 320,86 210,78 0
poly creek_bed 70,64 230,64 260,136 40,136 6
poly creek_water_mid 74,68 224,68 248,110 56,110 6
poly creek_water_near 56,110 248,110 262,136 38,136 0
poly mud_shelf_w 0,78 72,76 86,136 0,136 6
poly mud_bank_w_edge 60,78 72,76 86,136 74,136 0
poly mud_shelf_e 216,74 320,70 320,136 244,136 6
poly mud_shelf_e_top 220,74 320,70 320,92 232,94 4
rect sluice_recess 92,44,48,46 0
rect sluice_jamb_l 86,40,8,52 6
rect sluice_jamb_r 138,40,8,52 6
rect sluice_lintel 86,38,60,6 0
rect sluice_sill 88,88,58,6 6
rect sluice_gate 96,44,40,42 6
rect sluice_gate_bar1 96,48,40,4 0
rect sluice_gate_bar2 96,62,40,4 0
rect sluice_gate_bar3 96,76,40,4 0
line sluice_plank1 106,44 106,86 c0
line sluice_plank2 116,44 116,86 c0
line sluice_plank3 126,44 126,86 c0
rect gate_stem 113,24,6,24 0
rect gate_cross 109,24,14,3 6
poly arch_stone1 82,34 92,34 90,40 82,40 6
poly arch_stone2 136,34 148,34 148,40 138,40 6
poly silt_drift 94,84 140,84 146,94 88,94 6
poly silt_face 88,94 146,94 150,98 84,98 4
poly water_wash 78,92 180,90 200,102 70,102 12
poly water_wash_sub 86,96 168,94 176,100 82,100 14
poly silt_bar_mid 120,98 184,96 196,112 110,110 6
poly silt_bar_dark 110,110 196,112 190,116 104,114 0
poly root_arch1 230,42 236,42 222,96 216,96 6
poly root_arch1_shadow 216,92 222,92 220,104 214,104 0
poly root_arch2 248,38 254,38 244,116 238,116 4
poly root_arch2_b 238,112 244,112 240,126 234,126 0
poly root_arch3 270,36 278,36 286,110 280,110 6
poly root_arch4 286,40 294,40 310,124 304,124 4
poly root_stilt_e1 210,60 214,60 204,90 200,90 0
poly root_stilt_e2 258,66 264,66 268,102 262,102 6
poly root_stilt_w1 34,48 40,48 50,92 44,92 6
poly root_stilt_w2 18,54 24,54 28,106 22,106 4
poly foliage_cluster1 190,16 240,10 250,32 196,30 2
poly foliage_cluster2 240,14 290,8 300,32 246,30 10
poly foliage_cluster3 280,16 320,12 320,40 274,38 2
poly foliage_w1 0,10 60,6 64,28 0,30 2
poly foliage_w2 40,8 100,6 94,30 36,28 10
poly rock_ashlar1 0,42 36,44 34,56 0,54 6
poly rock_ashlar2 0,56 42,58 40,70 0,68 4
poly rock_ashlar3 42,44 76,46 74,58 40,56 6
poly rock_ashlar4 40,58 82,60 80,72 38,70 4
line masonry_joint1 0,55 76,57 c0
line masonry_joint2 0,69 80,71 c0
line masonry_joint3 38,44 36,70 c0
poly mud_ridge_fg 140,118 210,116 230,136 128,136 6
poly mud_ridge_edge 128,136 230,136 226,134 132,134 4
poly debris_drift 156,86 172,84 176,90 154,90 0
line snag_branch1 164,84 170,76 c6
line snag_branch2 168,82 176,80 c0
line root_spur1 234,70 244,84 c0
line root_spur2 252,80 262,94 c6
line root_spur3 28,74 38,90 c0
line root_spur4 268,90 274,106 c0
line root_spur5 218,80 210,100 c0
line bank_rim 216,74 320,70 c0
line sluice_edge_e 146,40 146,92 c0
line sluice_edge_w 86,40 86,92 c0
poly gate_iron_strap 96,60 136,60 136,63 96,63 0
poly gate_iron_ring 114,64 118,64 118,70 114,70 0
line water_ripple1 80,104 104,104 c14
line water_ripple2 142,106 174,106 c12
line water_ripple3 108,114 136,114 c12
line water_ripple4 184,116 212,116 c14
line water_ripple5 64,122 96,122 c6
line water_ripple6 160,126 196,126 c12
line water_ripple7 90,130 124,130 c4
line water_ripple8 214,128 238,128 c6
line shm1 100,94 105,94 c14
line shm2 112,96 116,96 c15
line shm3 124,94 130,94 c14
line shm4 138,96 143,96 c15
line shm5 148,94 153,94 c14
line shm6 104,102 110,102 c14
line shm7 122,100 128,100 c15
line shm8 134,102 140,102 c14
line shm9 152,100 157,100 c15
line scum_rim1 78,90 92,90 c4
line scum_rim2 170,92 188,92 c4
line mud_crack1 16,114 28,120 c0
line mud_crack2 24,120 22,128 c0
line mud_crack3 270,124 284,130 c0
line mud_crack4 290,118 304,122 c0
dots canopy_drips 192,34 214,36 238,34 274,38 c6
dots silt_flecks 132,104 146,108 162,104 c14`,
    cycles: [
      {
        name: "the water shimmer",
        areas: ["shm1", "shm2", "shm3", "shm4", "shm5", "shm6", "shm7", "shm8", "shm9"],
        colors: [15, 14, 6],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    overlays: [{ object: "driftwood_spar", at: [66, 112] }]
  },
  cavern_mouth: {
    version: 1,
    shot: "eye-level view facing north, vanishing point in upper middle; cellar; cool dim coastal daylight filtering from the east into subterranean gloom; the limestone arch framing the low-tide pool with {ledge} spanning the middle ground, coral bluff walls framing both wings; dressing of exposed {limestone} strata, ribbed coral ledges, dark tide {mud}, damp stalactites, and sea {kelp} stranded on wet stone; moves: the drip (the drip recipe: a loop)",
    draw: `rect sky_black 0,0,320,136 0
poly cave_back 0,0 320,0 320,90 0,90 8
poly arch_shadow 40,20 120,8 210,12 280,26 320,40 320,0 0,0 0,36 0
poly east_light 240,40 320,30 320,95 230,95 1
poly water_deep 120,78 280,78 300,98 90,98 1
poly water_mid 80,95 310,95 320,112 50,112 1
line water_line1 140,84 190,84 c3
line water_line2 100,102 160,102 c3
line water_line3 210,105 270,105 c3
poly mud_bank_e 220,82 320,70 320,120 200,120 6
poly mud_bank_w 0,72 110,80 80,125 0,125 6
poly mud_strata_e1 240,88 320,78 320,86 230,94 8
poly mud_strata_e2 210,104 320,96 320,108 200,114 0
poly mud_strata_w1 0,82 95,88 85,96 0,92 0
poly mud_strata_w2 0,102 70,106 60,116 0,112 8
poly mud_shelf 70,100 230,100 250,124 50,124 6
poly shelf_top 72,102 228,102 242,112 58,112 14
poly shelf_face 58,112 242,112 248,122 52,122 6
poly shelf_lip 52,122 248,122 244,124 56,124 0
line shelf_crack1 110,104 125,110 c6
line shelf_crack2 170,103 162,111 c6
line shelf_crack3 195,106 208,111 c8
poly floor_near 0,122 320,122 320,136 0,136 6
poly floor_damp 30,128 140,128 160,136 10,136 0
poly floor_damp2 180,126 290,126 310,135 170,135 0
poly wall_w_base 0,20 60,35 70,125 0,125 8
poly wall_w_layer 0,35 45,45 52,120 0,120 0
poly wall_w_face 0,50 35,58 40,115 0,115 6
poly wall_e_base 260,30 320,15 320,125 250,125 8
poly wall_e_layer 275,42 320,28 320,120 268,120 1
poly wall_e_face 290,55 320,40 320,115 285,115 6
poly roof_main 0,0 320,0 320,38 270,30 210,22 150,18 90,24 0,34 0
poly roof_shade 30,0 290,0 280,24 220,18 160,14 100,18 40,24 8
poly stalactite_1 102,18 112,18 107,44 0
poly stalactite_1_lit 102,18 107,18 107,44 8
poly stalactite_2 142,14 150,14 146,38 0
poly stalactite_2_lit 142,14 146,14 146,38 8
poly stalactite_3 188,16 198,16 193,42 0
poly stalactite_3_lit 188,16 193,16 193,42 6
poly stalactite_4 235,22 243,22 239,40 1
poly stalactite_4_lit 235,22 239,22 239,40 14
poly drip_puddle 104,107 114,107 112,110 102,110 1
line drip_ring 100,108 116,108 c3
poly kelp_patch1 65,118 80,114 92,122 75,124 0
poly kelp_patch2 210,116 230,114 238,122 218,123 0
line kelp_frond1 72,116 85,121 c8
line kelp_frond2 215,115 228,120 c8
poly coral_ledge_w 0,68 32,64 36,74 0,78 6
poly coral_ledge_w_top 0,68 32,64 28,68 0,72 14
poly coral_ledge_e 288,62 320,52 320,60 282,70 1
poly coral_ledge_e_top 288,62 320,52 320,55 284,65 3
poly arch_rib1 45,30 85,22 92,26 50,35 6
poly arch_rib2 225,20 265,26 260,31 220,24 8
poly arch_rib3 130,16 175,15 174,18 131,20 8
poly arch_fringe 80,24 240,20 235,26 85,30 0
poly grotto_shadow_w 0,70 40,78 30,105 0,102 0
poly channel_light_e 290,65 320,55 320,88 280,92 1
poly ledge_stone1 88,103 104,103 102,108 86,108 6
poly ledge_stone2 128,104 148,104 145,110 126,110 14
poly ledge_stone3 175,103 190,103 188,109 174,109 6
poly mud_ridge1 12,124 45,124 52,130 18,130 8
poly mud_ridge2 265,124 305,124 298,132 258,132 8
dots mud_specks_w 8,126 22,132 40,128 55,134 c0
dots mud_specks_e 250,128 274,130 292,127 312,133 c0
dots water_glints 125,86 160,82 220,88 245,84 c11
dots shelf_pebbles 140,107 155,105 182,108 205,106 c0
line stone_joint1 104,103 102,108 c0
line stone_joint2 148,104 145,110 c0
line stone_joint3 175,103 174,109 c0
line shelf_highlight 60,112 240,112 c14
line pool_edge 82,95 240,95 c0
line water_refl 140,96 180,96 c3`,
    cycles: [
      {
        name: "water glints",
        areas: ["water_glints"],
        colors: [11, 3, 1],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    overlays: [{ object: "sounding_lead", at: [148, 101] }],
    loops: [
      {
        name: "the drip",
        at: [103, 44],
        ms: 380,
        style: "loop",
        frames: [
          [
            "....9....",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            "........."
          ],
          [
            "....b....",
            "....9....",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            "........."
          ],
          [
            "....f....",
            "....b....",
            "....9....",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            "........."
          ],
          [
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            "....f....",
            "....b....",
            "....9....",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            "........."
          ],
          [
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            "..b.f.b..",
            ".9..f..9.",
            "........."
          ],
          [
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".b.....b.",
            "9.......9"
          ]
        ]
      }
    ]
  },
  grotto_vault: {
    version: 1,
    shot: "eye level facing north, looking into the domed limestone vault; cellar; cool cyan-tinted daylight spills from the eastern arch onto the floor, lamp-glow absent; the {chest} sits low in the middle ground at column 108, stalactites hanging from the ceiling vault above; limestone ledges on the west wall, an opening to the east; dressing includes coral {stalactites}, bat {guano} crusts, rock {ledges}, and scattered {sawdust} around the chest; moves: dust in the daylight spill (dust in a sunbeam recipe: pingpong)",
    draw: `rect bg 0,0,320,136 0
rect wall_back 30,16,260,84 8
poly vault_dome 20,24 70,8 160,4 250,8 300,24 320,50 320,0 0,0 0,50 0
poly floor_far 0,86 320,86 320,104 0,104 8
poly floor_mid 0,104 320,104 320,122 0,122 1
poly floor_near 0,122 320,122 320,136 0,136 6
poly east_arch 248,32 292,30 310,48 310,102 248,102 1
poly east_light 258,40 290,38 306,52 306,96 258,96 3
poly arch_rim 244,28 252,32 252,102 244,102 8
poly light_shaft 248,36 306,48 240,116 110,116 3
poly light_floor 120,110 240,110 270,122 100,122 11
poly light_pool 130,112 220,112 250,120 110,120 15
poly stal_c1 150,4 158,4 155,38 152,38 8
poly stal_c1_edge 150,4 153,4 153,38 152,38 1
poly stal_c2 166,6 172,6 170,30 168,30 8
poly stal_w1 54,12 62,12 59,42 57,42 8
poly stal_w2 36,16 42,16 40,34 38,34 0
poly stal_w3 78,10 84,10 82,28 80,28 8
poly stal_e1 214,8 222,8 219,40 216,40 1
poly stal_e2 230,10 236,10 234,32 232,32 8
poly ledge_w1 0,60 48,58 56,66 0,72 8
poly ledge_w1_top 0,58 48,56 46,60 0,62 1
poly ledge_w2 0,84 64,82 72,92 0,98 8
poly ledge_w2_top 0,82 64,80 62,84 0,86 1
poly rock_mass_e 296,80 320,74 320,126 290,126 0
poly rock_mass_w 0,110 38,106 32,136 0,136 0
poly guano_crust1 42,88 56,86 60,91 40,92 0
poly guano_crust2 78,102 96,100 92,106 76,107 0
poly guano_crust3 170,103 188,103 184,106 168,106 0
poly sawdust_patch 90,110 148,108 154,122 84,121 6
poly sawdust_spill 96,112 142,110 146,120 90,119 14
poly sawdust_specks 98,114 136,113 140,118 94,118 6
rect kidd_chest 96,98,38,20 6
rect chest_shade 96,108,38,10 0
line chest_edge 96,98 134,98 c14
rect strap_w 102,98,3,20 8
rect strap_e 127,98,3,20 8
rect strap_w_stud 103,106,1,2 7
rect strap_e_stud 128,106,1,2 7
rect chest_latch 113,104,4,6 8
rect chest_keyhole 114,106,2,3 0
line chest_rim 96,106 134,106 c0
poly chest_shadow 96,118 134,118 142,123 90,123 0
line plank_line1 96,102 134,102 c0
line plank_line2 96,112 134,112 c0
line fl_crack1 38,112 72,118 c0
line fl_crack2 180,114 212,122 c0
line fl_crack3 228,124 260,132 c0
line wall_joint1 68,36 68,64 c0
line wall_joint2 120,44 120,78 c0
line wall_joint3 186,34 186,68 c0
dots wall_stipple 94,40 108,52 142,48 164,36 178,58 202,44 220,54 c0
dots bat_guano 112,88 116,90 128,87 148,92 160,89 c0
dots stal_drops 153,42 169,34 218,44 c11
dots dust_specks 140,80 156,72 172,86 188,78 204,66 218,84 230,70 162,94 180,100 196,92 210,102 c1
poly arch_shadow 248,32 254,36 254,102 248,102 0
line arch_sill 248,102 310,102 c8
line dome_line 40,24 160,12 c8
line dome_line2 160,12 280,24 c8`,
    cycles: [
      {
        name: "dust in sunlight",
        areas: ["dust_specks"],
        colors: [1, 1, 1, 3, 11],
        style: "pingpong",
        scatter: true,
        ms: 380
      }
    ],
    overlays: []
  },
  custom_house_wharf: {
    version: 1,
    shot: "eye-level view facing north over the cedar pier towards open water and the customs station, vanishing point at 160,75; sea; crisp morning sunlight under the timber veranda; the cedar {wharf} and Aaron Vane {aaron} at left third, the Royal Customs office {customs_office} and {flagstaff} with the {ensign} at right third; dressing of timber pilings, iron moorings, and turquoise harbour {shoals}; moves: the ensign (the flag recipe: a loop), the water (the shimmer recipe: a pingpong)",
    draw: `vp 160,75
rect sky 0,0,320,68 11
rect sky_horizon 0,52,320,18 15
rect water_base 0,66,320,38 3
poly shoal_far 20,68 110,68 95,78 30,77 1
poly shoal_mid 140,70 210,70 230,82 130,80 1
poly shoal_sand 35,71 85,71 75,76 42,75 11
line water_line1 10,72 65,72 c15
line water_line2 120,74 185,74 c11
line water_line3 70,80 140,80 c15
line water_line4 5,84 90,84 c1
line water_line5 150,86 215,86 c11
line sh1 55,75 58,75 c15
line sh2 64,76 68,76 c11
line sh3 72,74 75,74 c15
line sh4 158,78 162,78 c15
line sh5 166,79 170,79 c11
line sh6 175,77 178,77 c15
line sh7 182,80 185,80 c11
line sh8 98,82 102,82 c15
line sh9 106,83 110,83 c11
line sh10 114,81 118,81 c15
line sh11 40,81 44,81 c11
line sh12 48,82 51,82 c15
rect dist_strip 0,66,320,2 1
rect wharf_under 0,86,320,12 0
poly pile_1 18,84 26,84 26,110 18,110 6
poly pile_2 48,84 56,84 56,108 48,108 6
poly pile_3 92,84 100,84 100,106 92,106 6
poly pile_4 136,84 144,84 144,105 136,105 6
poly pile_5 178,84 186,84 186,105 178,105 6
line pile_sh1 24,84 24,110 c0
line pile_sh2 54,84 54,108 c0
line pile_sh3 98,84 98,106 c0
line pile_sh4 142,84 142,105 c0
line pile_sh5 184,84 184,105 c0
poly office_wall 232,32 319,32 319,102 232,102 6
poly office_front 232,32 248,26 248,102 232,102 8
poly office_roof 228,26 319,26 319,34 228,34 0
rect office_eave 226,33,94,3 7
rect office_door 258,54,26,48 0
rect office_door_leaf 260,56,22,46 6
line office_door_frame 258,54 284,54 c7
rect office_win 292,50,22,26 0
rect office_win_pane 294,52,18,22 11
line office_win_bar1 303,52 303,74 c0
line office_win_bar2 294,63 312,63 c0
line office_board1 248,44 319,44 c0
line office_board2 248,58 319,58 c0
line office_board3 248,72 319,72 c0
line office_board4 248,86 319,86 c0
poly wharf_deck 0,92 320,92 320,136 0,136 6
poly plank_b1 0,96 320,96 320,102 0,102 7
poly plank_b2 0,106 320,106 320,114 0,114 6
poly plank_b3 0,118 320,118 320,128 0,128 7
poly plank_b4 0,130 320,130 320,136 0,136 6
line plank_sep1 0,96 320,96 c0
line plank_sep2 0,102 320,102 c0
line plank_sep3 0,106 320,106 c0
line plank_sep4 0,114 320,114 c0
line plank_sep5 0,118 320,118 c0
line plank_sep6 0,128 320,128 c0
line plank_sep7 0,130 320,130 c0
line seam_v1 42,96 42,102 c0
line seam_v2 115,96 115,102 c0
line seam_v3 192,96 192,102 c0
line seam_v4 76,106 76,114 c0
line seam_v5 160,106 160,114 c0
line seam_v6 244,106 244,114 c0
line seam_v7 32,118 32,128 c0
line seam_v8 128,118 128,128 c0
line seam_v9 220,118 220,128 c0
line seam_v10 88,130 88,136 c0
line seam_v11 180,130 180,136 c0
rect bollard_base 168,98,14,5 0
rect bollard_post 171,90,8,10 8
rect bollard_top 170,88,10,3 7
rect roof_beam 0,0,320,16 6
rect roof_trim 0,16,320,4 0
line beam_plank1 0,5 320,5 c0
line beam_plank2 0,11 320,11 c0
poly post_left 6,16 16,16 16,136 6,136 6
line post_edge 14,16 14,136 c0
poly staff_base 216,84 220,84 221,94 215,94 8
rect staff_pole 217,26,2,62 15
line staff_finial 216,25 219,25 c14
poly aaron_vane_lleg 97,94 102,94 102,112 97,112 0
poly aaron_vane_rleg 104,94 109,94 109,112 104,112 0
poly aaron_vane_coat 94,68 112,68 116,97 92,97 1
poly aaron_vane_chest 99,68 107,68 106,86 100,86 7
ellipse aaron_vane_head 103,60,5,6 7
rect aaron_vane_brim 95,54,16,2 0
rect aaron_vane_crown 97,48,12,6 0
line aaron_vane_arm 93,70 95,88 c1
rect aaron_vane_cuff 94,88,3,3 7
outline aaron_vane e0`,
    cycles: [
      {
        name: "shoal_shimmer",
        areas: ["sh1", "sh2", "sh3", "sh4", "sh5", "sh6", "sh7", "sh8", "sh9", "sh10", "sh11", "sh12"],
        colors: [15, 11, 9],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    overlays: [{ object: "gold_bullion", at: [140, 110] }],
    loops: [
      {
        name: "ensign_flutter",
        at: [219, 27],
        frames: [
          [
            "11111111111111..",
            "1f1111111111111.",
            "111111111111111.",
            "111199991199911.",
            "11199999999999..",
            "11119999119991..",
            ".111111111111...",
            "................",
            "................"
          ],
          [
            "1111111111111...",
            ".1f111111111111.",
            "..11111111111111",
            "..11199991199911",
            "..1199999999999.",
            "...119999119991.",
            "....1111111111..",
            "................",
            "................"
          ],
          [
            "111111111111....",
            ".1f11111111111..",
            "111111111111111.",
            "1111999911999111",
            ".11999999999999.",
            "..1199991199911.",
            "...11111111111..",
            "................",
            "................"
          ],
          [
            "11111111111111..",
            "1f1111111111111.",
            "1111111111111111",
            ".11199991199911.",
            ".1199999999999..",
            "..119999119991..",
            "...1111111111...",
            "................",
            "................"
          ]
        ],
        ms: 300,
        style: "loop"
      }
    ]
  }
};

export const endings = {
  end_sail_away: {
    version: 1,
    shot: "Eye level, facing south towards the passage; dusk; low magenta sunset sky over dark water; the {yawl} sailing south on columns 140 to 220, Pilot {Marta} at the tiller, the receding {wharf} and Aaron in the east wing, granite {jetty} in the near west wing; dressing includes the wet {bollard}, {coils} of hemp, and open water; moves: the water shimmer (the shimmer recipe: a pingpong).",
    draw: `rect sky 0,0,320,68 1
rect sunset_glow 0,38,320,30 5
rect horizon_band 0,60,320,8 12
ellipse sun 180,62,14,14 14
poly far_flat 0,64 120,64 140,68 0,68 0
poly far_flat_r 240,65 320,64 320,68 220,68 0
rect sea_far 0,68,320,18 1
rect sea_mid 0,86,320,22 1
rect sea_near 0,108,320,28 0
line path1 172,69 188,69 c12
line path2 168,72 192,72 c14
line path3 162,76 198,76 c14
line path4 154,81 206,81 c12
line path5 146,88 214,88 c5
line path6 138,96 222,96 c1
poly jetty_top 0,102 74,102 58,136 0,136 6
poly jetty_face 58,136 74,102 88,102 70,136 0
rect stone1 6,104,22,8 8
rect stone2 30,104,24,8 7
rect stone3 56,104,16,8 8
rect stone4 2,114,26,10 7
rect stone5 30,114,24,10 8
rect stone6 2,126,22,10 8
rect stone7 26,126,26,10 7
rect bollard_base 42,98,14,6 8
rect bollard_stem 45,86,8,14 0
rect bollard_top 43,84,12,4 8
ellipse coil_outer 18,118,12,6 0
ellipse coil_mid 18,118,9,4 6
ellipse coil_hole 18,118,5,2 0
poly wharf_wood 250,92 320,88 320,136 242,136 6
poly wharf_piles 246,92 254,92 250,136 242,136 0
poly wharf_plank1 254,96 320,92 320,98 254,102 0
poly wharf_plank2 252,108 320,104 320,110 252,114 0
poly wharf_plank3 248,122 320,118 320,124 248,128 0
poly aaron_legs 276,82 284,82 286,96 274,96 0
poly aaron_coat 273,70 287,70 289,84 271,84 0
ellipse aaron_head 280,66,4,4 7
poly aaron_arm 285,72 294,62 292,60 283,70 0
rect charter_paper 293,58,4,5 15
poly hull 138,98 214,98 202,112 148,112 0
poly hull_lit 140,99 212,99 210,102 142,102 5
rect hull_rub 144,103,62,2 0
rect mast_main 176,32,3,66 0
poly sail_main 179,36 218,88 179,90 12
poly sail_main_shade 179,42 196,88 179,88 5
rect mast_mizzen 148,50,2,48 0
poly sail_mizzen 148,54 126,88 148,90 12
poly sail_mizzen_shade 148,60 136,88 148,88 5
line stay_fwd 178,34 222,98 c0
line stay_aft 176,34 142,98 c0
poly marta_body 156,92 166,92 168,102 154,102 0
ellipse marta_head 160,88,3,4 7
poly marta_arm 162,94 150,96 150,98 162,97 0
line tiller 146,98 156,97 c0
poly wake1 130,108 144,108 140,111 126,111 12
poly wake2 136,112 148,112 144,114 132,114 5
line shm1 96,78 100,78 c14
line shm2 108,82 112,82 c12
line shm3 118,79 122,79 c14
line shm4 124,84 130,84 c12
line shm5 224,80 228,80 c14
line shm6 232,83 238,83 c12
line shm7 218,86 224,86 c14
line shm8 102,94 108,94 c5
line shm9 114,92 120,92 c12
line shm10 226,93 234,93 c12
line shm11 238,95 244,95 c5
line shm12 88,112 94,112 c12
line shm13 104,116 112,116 c5
line shm14 212,114 220,114 c12
line shm15 224,118 230,118 c5`,
    cycles: [
      {
        name: "water shimmer",
        areas: [
          "shm1",
          "shm2",
          "shm3",
          "shm4",
          "shm5",
          "shm6",
          "shm7",
          "shm8",
          "shm9",
          "shm10",
          "shm11",
          "shm12",
          "shm13",
          "shm14",
          "shm15"
        ],
        colors: [14, 12, 5],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: []
  },
  end_joint_claim: {
    version: 1,
    shot: "Eye level, looking north across the counter; lowsun; hard morning light falling across the customs desk; the gold {bullion} and open {ledger} on the counter in the middle columns, the clerk's red wax {seal} beside them, timber partition in the wings; dressing: brass inkwell, bone {knife}, coastal chart on wall; moves: the sparkle (a sparkle recipe: a rotate).",
    draw: `rect bg_wall 0,0,320,80 1
rect wall_panel 0,0,320,68 8
poly chart_paper 10,12 55,10 57,48 8,50 7
line - 15,18 25,24 40,20 50,30 c8
line - 18,36 32,32 44,42 c8
dots - 20,22 42,28 35,40 c0
rect trim_rail 0,68,320,6 6
line - 0,68 320,68 c14
line - 0,74 320,74 c0
rect counter_top 0,74,320,24 6
poly sun_strike 80,74 235,74 250,98 60,98 14
line - 0,86 320,86 c0
line - 0,74 320,74 c14
rect counter_front 0,98,320,38 6
rect counter_front_shade 0,98,320,10 0
line - 40,98 40,136 c0
line - 110,98 110,136 c0
line - 180,98 180,136 c0
line - 250,98 250,136 c0
rect counter_base 0,132,320,4 0
rect ledger_cover 88,80,72,16 6
poly ledger_pages_l 90,81 123,81 121,94 92,94 15
poly ledger_pages_r 125,81 158,81 156,94 127,94 7
line - 94,84 118,84 c8
line - 94,87 119,87 c8
line - 94,90 117,90 c8
line - 129,84 153,84 c8
line - 129,87 154,87 c8
line - 129,90 152,90 c8
line - 124,80 124,95 c6
poly warrant_paper 148,76 182,75 184,86 150,87 15
line knife_cut 166,75 167,87 c0
poly bone_knife 172,84 196,78 198,80 174,86 7
rect knife_handle 194,78,8,3 6
line - 172,84 196,78 c15
poly wax_seal 154,80 162,79 163,85 155,86 4
rect wax_ribbon 157,85,3,5 12
poly gold_base 174,88 226,88 222,96 170,96 6
poly gold_top 176,82 222,82 226,88 174,88 14
poly gold_face 170,88 222,88 220,95 168,95 14
poly gold_end 168,88 174,82 174,88 168,95 6
line gold_edge 174,82 222,82 c15
line gold_lip 174,88 222,88 c15
line gold_corner 168,88 174,88 c15
poly gold_stamp 188,84 204,84 202,87 186,87 6
rect inkwell_base 68,76,12,8 8
rect inkwell_top 71,73,6,3 7
rect ledger_ribbon 123,94,2,4 4
poly shadow_ledger 86,96 160,96 158,98 84,98 0
poly shadow_gold 166,96 226,96 222,98 162,98 0
rect wing_l_post 0,0,20,74 6
line - 20,0 20,74 c0
rect wing_r_post 300,0,20,74 6
line - 300,0 300,74 c0
line - 6,0 6,74 c14
line - 306,0 306,74 c14
dots core 174,82 175,82 173,82 174,81 174,83 c14
dots middle 173,81 175,81 173,83 175,83 172,82 176,82 174,80 174,84 c14
dots tips 170,82 171,82 177,82 178,82 174,79 174,85 c14`,
    cycles: [
      {
        name: "the sparkle",
        areas: ["core", "middle", "tips"],
        colors: [15, 15, 11, 14],
        rest: 46,
        style: "rotate",
        sweep: true,
        ms: 110
      }
    ],
    loops: []
  }
};

export const cover = {
  shot: "archetype: the split; yes: the story turns on two opposed domains and claims—the surveyor's dry legal ledger on the blinding coral salt spit above, and the dark sunken mangrove cavern with Kidd's ironbound chest below, split cleanly at the tide line, beating the dwarf; above, twin silhouettes face off across a surveyor's brass chain and navigation slate, with the wrecked brigantine's ribs breaking the horizon; below, black mangrove stilt roots descend into murky turquoise brine around the half-submerged ironbound chest; question: which brother's claim holds the reach before the custom-house files it?; bg: 1 (blue); light: harsh morning tropical low sun cutting horizontal glare across the salt pans above, cold deep cyan light filtering through root shadows below; moves: salt pan glare shimmer (pingpong), cavern water glints (pingpong), distant pelican in flight (loop).",
  titleAt: "top",
  draw: `poly sky_noon 0,120 480,120 480,248 0,248 9
poly horizon_glow 0,225 480,225 480,248 0,248 11
rect sun_disc 220,130,40,40 15
poly reef_wreck_ribs 18,220 32,185 36,220 54,192 58,220 74,180 78,220 92,198 96,220 12,224 0
poly far_mangrove_ridge 0,228 110,218 210,224 290,216 380,222 480,215 480,242 0,242 2
poly spit_upper_bank 0,240 480,238 480,292 0,296 14
poly salt_crust_shelf 0,250 480,246 480,286 0,290 15
rect salt_pan_1 30,256,80,18 7
rect salt_pan_2 130,254,90,20 11
rect salt_pan_3 260,254,90,20 11
rect salt_pan_4 370,256,80,18 7
line pan_rim_1 28,255 112,255 c6
line pan_rim_2 28,275 112,275 c6
line pan_rim_3 128,253 222,253 c6
line pan_rim_4 128,275 222,275 c6
line pan_rim_5 258,253 352,253 c6
line pan_rim_6 258,275 352,275 c6
line pan_rim_7 368,255 452,255 c6
line pan_rim_8 368,275 452,275 c6
line glint_pan_a 145,262 165,262 c15
line glint_pan_b 180,268 205,268 c15
line glint_pan_c 275,261 305,261 c15
line glint_pan_d 315,269 335,269 c15
poly timber_revetment 0,282 480,280 480,298 0,302 6
line revetment_shadow 0,298 480,296 c0
poly calum_legs 132,298 142,242 152,242 160,298 152,298 147,256 141,298 0
poly calum_torso 136,252 138,206 156,206 158,252 0
poly calum_head 141,206 141,188 153,188 153,206 0
poly calum_hat 132,189 162,189 157,175 137,175 0
poly calum_larm 137,212 122,238 128,241 140,216 0
poly calum_rarm 156,212 182,232 178,236 154,218 0
rect calum_slate 180,228,16,22 8
line calum_slate_rim 180,228 196,228 c7
poly aaron_legs 318,298 326,242 338,242 346,298 338,298 332,256 325,298 0
poly aaron_torso 322,252 324,204 344,204 342,252 0
poly aaron_head 328,204 328,186 340,186 340,204 0
poly aaron_beaver_hat 320,187 348,187 346,168 322,168 0
poly aaron_larm 323,212 298,232 302,236 325,218 0
poly aaron_rarm 343,212 358,238 352,241 340,216 0
line survey_chain_a 182,234 240,248 c14
line survey_chain_b 240,248 298,234 c14
ellipse chain_weight 240,249,3,3 14
poly shadow_calum 142,298 190,296 210,300 156,301 0
poly shadow_aaron 334,298 385,296 405,300 348,301 0
poly tidal_shelf_div 0,298 480,296 480,314 0,318 8
poly tidal_shelf_shade 0,314 480,312 480,324 0,328 0
poly water_subsurface 0,324 480,322 480,469 0,469 3
poly deep_water_zone 0,380 480,375 480,469 0,469 1
poly cavern_back_limestone 0,324 480,322 480,360 0,364 8
poly mangrove_pillar_l1 15,310 32,310 48,469 22,469 0
poly mangrove_arch_l2 40,312 62,312 95,430 75,430 0
poly mangrove_root_l3 78,410 120,469 105,469 68,415 0
poly mangrove_pillar_r1 430,310 448,310 460,469 442,469 0
poly mangrove_arch_r2 390,312 412,312 375,440 358,440 0
poly mangrove_root_r3 365,420 330,469 315,469 355,425 0
poly stilt_root_mid_l 130,320 145,320 172,410 160,410 0
poly stilt_root_mid_r 305,320 320,320 288,410 276,410 0
poly cave_shelf_mound 170,410 310,410 330,469 150,469 8
poly chest_shadow 190,416 290,416 300,432 180,432 0
rect chest_body 198,370,84,46 6
poly chest_lid 194,370 202,348 278,348 286,370 6
line chest_rim_top 202,348 278,348 c14
line chest_rim_mid 194,370 286,370 c14
rect chest_band_1 214,349,6,67 0
rect chest_band_2 238,349,6,67 0
rect chest_band_3 262,349,6,67 0
rect chest_hasp 236,368,10,14 14
ellipse chest_padlock 241,385,4,5 0
poly barnacles_chest 196,402 210,416 202,416 195,406 7
line brine_reflection_1 170,332 210,332 c11
line brine_reflection_2 270,332 315,332 c11
line brine_reflection_3 140,344 185,344 c11
line brine_reflection_4 290,344 340,344 c11
line brine_reflection_5 180,438 215,438 c3
line brine_reflection_6 265,438 300,438 c3
line deep_glint_1 220,448 235,448 c11
line deep_glint_2 245,454 260,454 c11
line deep_glint_3 210,460 228,460 c11
line deep_glint_4 252,462 270,462 c11
poly silt_drift_1 0,455 120,442 160,469 0,469 0
poly silt_drift_2 480,455 360,442 320,469 480,469 0`,
  cycles: [
    {
      name: "salt pan glare",
      areas: ["glint_pan_a", "glint_pan_b", "glint_pan_c", "glint_pan_d"],
      colors: [15, 11, 9],
      style: "pingpong",
      scatter: true,
      ms: 420
    },
    {
      name: "submerged vault sheen",
      areas: ["deep_glint_1", "deep_glint_2", "deep_glint_3", "deep_glint_4"],
      colors: [11, 3, 1],
      style: "pingpong",
      scatter: true,
      ms: 550
    }
  ],
  loops: [
    {
      name: "gull over the spit",
      path: [[-20, 145], [500, 160]],
      travel: 14000,
      pause: 8000,
      ms: 280,
      style: "loop",
      frames: [
        ["0...0", ".000.", "....."],
        [".....", "00000", "....."],
        [".....", ".000.", "0...0"],
        [".....", "00000", "....."]
      ]
    }
  ]
};

export const boxart = {
  shot: "archetype: the split; two worlds and two identical men meeting across maritime law and mangrove mud; beat the dwarf because the core conflict is the duplicate claim and surveyor's division across the salt inlet; north; lowsun; light is a glaring morning sun off white coral flats; the wrecked timber hull and dark mangrove roots in the lower reach, the sunlit custom-house spit and surveyor's line above; moves: nothing.",
  titleAt: "top",
  draw: `poly sky 0,96 479,96 479,210 0,210 9
poly horizon_sun 180,210 240,150 300,210 14
poly spit_far 0,195 180,195 240,192 340,196 479,195 479,222 0,222 14
poly custom_house_roof 320,165 375,145 430,165 6
rect custom_house_body 326,165,98,32 14
rect custom_door 365,178,18,19 0
rect custom_win1 336,173,14,14 1
rect custom_win2 400,173,14,14 1
poly flagstaff 445,130 448,130 448,198 445,198 8
poly ensign 448,132 472,132 468,144 448,144 1
rect spit_sand 0,220,480,30 15
line spit_line 0,220 480,220 c14
poly water_mid 0,248 480,248 480,290 0,290 3
line water_shimmer1 40,256 120,256 c11
line water_shimmer2 220,262 310,262 c11
line water_shimmer3 360,254 440,254 c15
line water_shimmer4 80,274 190,274 c15
line water_shimmer5 260,280 390,280 c11
poly mud_foreground 0,290 480,290 480,400 0,400 6
poly reef_rock1 0,330 90,295 140,340 80,400 0,400 0
poly reef_rock2 370,350 420,300 480,320 480,400 350,400 0
poly wreck_stern 15,385 70,305 130,315 110,400 0,400 0
line wreck_spar1 45,340 140,270 c0
line wreck_spar2 65,310 80,240 c0
poly mangrove_roots_l 90,360 140,290 155,300 120,380 0
poly mangrove_roots_r 330,370 365,300 380,305 355,385 0
poly calum_legs 125,380 135,315 145,315 155,380 142,380 140,335 135,380 0
poly calum_torso 128,318 132,265 152,265 150,318 0
poly calum_arm_l 128,272 118,305 125,308 132,278 0
poly calum_arm_r 148,272 165,300 172,295 152,270 0
ellipse calum_head 141,250,8,10 0
rect calum_slate 165,290,14,18 8
line calum_slate_rim 165,290 179,290 c15
poly aaron_legs 230,300 236,245 244,245 250,300 243,300 240,260 237,300 0
poly aaron_coat 232,246 234,208 248,208 250,246 8
poly aaron_arm_l 232,214 220,240 226,244 235,220 8
poly aaron_arm_r 248,214 262,238 256,242 245,218 8
ellipse aaron_head 241,198,6,8 0
poly aaron_hat_brim 231,194 251,194 251,192 231,192 0
rect aaron_hat_top 234,180,14,12 0
line surveyor_chain 220,242 179,298 c14
poly chest_lid 180,350 215,340 225,352 190,362 6
poly chest_base 180,360 215,350 215,385 180,395 0
line chest_iron1 190,347 190,392 c8
line chest_iron2 205,343 205,388 c8
poly shadow_calum 125,380 90,395 150,395 0
poly shadow_chest 180,395 240,398 220,385 0`
};

// The colour the cover and the box art stand on, as the world states it (BRIEF.md §7); a world that states none has none: the game measures it from the rooms.
export const bg = 1;
