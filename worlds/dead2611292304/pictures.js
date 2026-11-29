// Pictures for "The Dead Captain's Straw" (shared by the world's languages): one per room (11) and one per ending (2), as the world's AI drew them in the short notation
// (BRIEF.md §7); the poster of its page (cover) and its box art. Written by tools/world.mjs add from the hand-in.

export default {
  ship_hold: {
    version: 1,
    shot: "eerie; flooded hold of a ruined wooden ship with sloshing bilge water and moldy curved timber ribs; {hold hatch} at north, sloshing {water}; moves: water glints",
    draw: `rect bg 0,0,320,136 0
rect ceiling 0,0,320,20 0
poly rib_l1 0,0 28,0 36,90 12,96 0,90 2
poly rib_l1_inner 4,0 24,0 30,86 16,90 2
poly rib_l2 44,0 68,0 72,85 54,88 40,0 0
poly rib_l2_hi 48,0 64,0 68,82 56,84 2
poly rib_l3 88,0 108,0 106,80 94,82 82,0 0
poly rib_l3_hi 92,0 104,0 102,78 96,80 2
poly rib_r3 212,0 232,0 224,80 214,82 208,0 0
poly rib_r3_hi 216,0 228,0 222,78 216,80 2
poly rib_r2 252,0 276,0 266,85 248,88 244,0 0
poly rib_r2_hi 256,0 272,0 262,82 252,84 2
poly rib_r1 292,0 320,0 320,90 308,96 284,90 2
poly rib_r1_inner 296,0 316,0 304,86 290,90 2
rect wall_back 108,20,104,64 0
rect plank1 108,24,104,8 2
rect plank2 108,34,104,8 0
rect plank3 108,44,104,9 2
rect plank4 108,55,104,9 0
rect plank5 108,66,104,9 2
rect plank6 108,77,104,7 0
rect mold_patch1 108,40,18,32 10
rect mold_patch2 196,52,16,24 10
poly hold_hatch 138,28 182,28 182,82 138,82 0 e10
rect hatch_wood 140,30,40,50 2
rect hatch_band1 140,38,40,4 0
rect hatch_band2 140,66,40,4 0
rect hatch_ring_mount 157,48,6,8 0
rect hatch_ring 158,52,4,6 10
rect hatch_mold_l 140,50,6,24 10
rect hatch_mold_r 174,60,6,18 10
rect beam_l 102,18,8,66 0
rect beam_r 210,18,8,66 0
rect water_base 0,84,320,52 0
rect water_band1 0,84,320,12 2
rect water_band2 0,96,320,14 0
rect water_band3 0,110,320,14 2
rect water_band4 0,124,320,12 0
poly flotsam1 50,102 68,100 70,106 48,108 0
poly flotsam2 230,114 252,112 254,118 228,120 0
poly mold_scum_l 0,84 46,84 38,98 0,94 10
poly mold_scum_r 274,84 320,84 320,96 280,92 10
line glint_a 132,92 136,92 c10
line glint_b 178,90 183,90 c10
line glint_c 110,104 115,104 c10
line glint_d 195,102 201,102 c10
line glint_e 148,114 156,114 c10
line glint_f 84,118 90,118 c10
line glint_g 222,122 229,122 c10
line glint_h 130,128 138,128 c10
line glint_i 170,126 177,126 c10
line rib_seam_l1 18,20 22,80 c0
line rib_seam_l2 54,20 60,78 c0
line rib_seam_l3 96,20 98,72 c0
line rib_seam_r3 222,20 220,72 c0
line rib_seam_r2 264,20 258,78 c0
line rib_seam_r1 302,20 298,80 c0
dots mold_specks 30,50 32,54 62,60 100,45 104,49 214,40 216,46 256,64 260,70 c10`,
    cycles: [
      {
        name: "water_shimmer",
        areas: ["glint_a", "glint_b", "glint_c", "glint_d", "glint_e", "glint_f", "glint_g", "glint_h", "glint_i"],
        colors: [10, 2],
        style: "pingpong",
        scatter: true,
        ms: 450
      }
    ],
    overlays: [{ object: "parrot_cage", at: [76, 88] }]
  },
  dinghy_landing: {
    version: 1,
    shot: "sea; muddy stone slipway sloping down into harbour water with a wooden rowboat tied alongside; {slipway}, {water}, {rowboat}, {seaweed}, {wall}; moves: water glints",
    draw: `rect sky 0,0,320,38 9
rect sky_haze 0,32,320,6 11
poly far_breakwater 0,35 120,35 110,40 0,40 8
poly far_quay 180,36 320,36 320,42 170,42 8
rect water_deep 0,40,320,22 1
rect water_mid 0,62,320,24 3
rect water_front 0,86,320,50 1
poly slip_ramp 0,135 240,135 160,42 120,42 0,60 8
poly slip_face 120,42 160,42 160,46 118,46 0
poly slip_stone1 30,135 110,135 80,95 20,95 7 e8
poly slip_stone2 110,135 180,135 140,95 80,95 8 e0
poly slip_stone3 180,135 240,135 190,95 140,95 7 e8
poly slip_stone4 20,95 75,95 65,70 15,70 8 e0
poly slip_stone5 75,95 135,95 115,70 65,70 7 e8
poly slip_stone6 135,95 190,95 160,70 115,70 8 e0
poly slip_stone7 15,70 60,70 55,52 12,52 7 e8
poly slip_stone8 60,70 110,70 100,52 55,52 8 e0
poly slip_stone9 110,70 155,70 135,52 100,52 7 e8
poly slip_mud_band1 40,120 160,120 150,110 30,110 6
poly slip_mud_band2 80,85 170,85 160,78 70,78 6
poly slip_mud_lower 140,105 210,105 185,80 120,80 6
poly wall_top 0,55 70,55 68,58 0,58 7
poly wall_side 0,58 68,58 65,82 0,82 8
poly seaweed_wall 0,72 15,72 12,82 0,82 2
poly seaweed_patch1 10,75 25,75 22,82 8,82 10
poly seaweed_patch2 35,74 52,74 48,82 32,82 2
poly seaweed_slip1 130,112 165,112 155,122 120,122 2
poly seaweed_slip2 145,114 160,114 152,120 138,120 10
poly seaweed_slip3 85,82 115,82 108,90 78,90 2
line slip_cracks 50,110 65,125 60,135 c0
line slip_cracks2 110,75 125,88 120,95 c0
line slip_cracks3 140,55 148,65 c0
rect bollard_base 165,48,8,4 0
rect bollard_post 167,40,4,9 8
ellipse bollard_head 169,40,3,2 7
line moor_rope 169,45 190,62 c6
poly rowboat_shadow 175,92 275,92 260,100 190,100 0
poly rowboat_keel 180,82 265,82 258,92 188,92 6 e0
poly rowboat_hull 170,64 278,64 268,84 178,84 6
poly rowboat_gunwale 168,62 280,62 278,65 170,65 8 e0
poly rowboat_inside 174,65 274,65 264,74 182,74 0
poly rowboat_seat1 190,67 202,67 200,72 188,72 6
poly rowboat_seat2 225,67 242,67 240,72 223,72 6
poly rowboat_seat3 258,67 268,67 266,71 256,71 6
line rowboat_oar1 192,58 242,78 c12
line rowboat_oar2 195,60 245,80 c6
line rope_to_boat 190,62 180,65 c6
rect dinghy_prow 168,62,4,8 0
line glint_a 270,50 274,50 c15
line glint_b 290,56 295,56 c11
line glint_c 220,52 224,52 c15
line glint_d 130,48 134,48 c11
line glint_e 285,75 291,75 c15
line glint_f 300,82 305,82 c11
line glint_g 240,98 246,98 c15
line glint_h 260,105 265,105 c11
line glint_i 220,112 225,112 c15
line glint_j 280,120 286,120 c11
line glint_k 245,126 250,126 c15
line glint_l 195,128 200,128 c11`,
    cycles: [
      {
        name: "water_shimmer",
        areas: [
          "glint_a",
          "glint_b",
          "glint_c",
          "glint_d",
          "glint_e",
          "glint_f",
          "glint_g",
          "glint_h",
          "glint_i",
          "glint_j",
          "glint_k",
          "glint_l"
        ],
        colors: [15, 11, 9],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    overlays: []
  },
  harbor_quay: {
    version: 1,
    shot: "noon; granite harbor quay with salt {barrels}, coiled {ropes}, bollards, fish market awnings west, customs post east, and sea opening behind; moves: water glints",
    draw: `rect sky_top 0,0,320,24 9
rect sky_mid 0,24,320,16 11
rect sky_low 0,40,320,8 15
rect water_deep 0,48,320,10 1
rect water_mid 0,58,320,8 3
line water_glint_1 22,51 28,51 c15
line water_glint_2 85,55 93,55 c11
line water_glint_3 160,50 172,50 c15
line water_glint_4 235,53 245,53 c11
line water_glint_5 280,56 292,56 c15
line water_glint_6 110,61 124,61 c15
line water_glint_7 190,62 206,62 c11
line water_glint_8 40,63 52,63 c15
rect quay_cap 0,66,320,4 8
rect quay_wall 0,70,320,6 0
rect market_bg 0,20,60,46 6 e0
poly roof_market 0,16 64,28 64,36 0,26 4
rect awning_1 0,38,32,8 14
rect awning_2 32,40,28,8 12
line post_market 58,40 58,70 c0
rect customs_wall 260,18,60,48 14 e6
poly customs_roof 255,18 290,6 320,18 6 e0
rect customs_door 278,38,18,28 6 e0
rect customs_window 264,26,10,12 1 e0
rect customs_window_lit 265,27,8,10 9
rect quay_floor_far 0,76,320,14 7
rect quay_floor_mid 0,90,320,20 8
rect quay_floor_near 0,110,320,26 7
line flagstone_row_1 0,76 320,76 c0
line flagstone_row_2 0,90 320,90 c0
line flagstone_row_3 0,110 320,110 c0
line stone_cut_1 40,76 40,90 c0
line stone_cut_2 95,76 95,90 c0
line stone_cut_3 150,76 150,90 c0
line stone_cut_4 210,76 210,90 c0
line stone_cut_5 270,76 270,90 c0
line stone_cut_6 65,90 65,110 c0
line stone_cut_7 125,90 125,110 c0
line stone_cut_8 185,90 185,110 c0
line stone_cut_9 245,90 245,110 c0
line stone_cut_10 305,90 305,110 c0
line stone_cut_11 30,110 30,136 c0
line stone_cut_12 100,110 100,136 c0
line stone_cut_13 170,110 170,136 c0
line stone_cut_14 235,110 235,136 c0
line stone_cut_15 295,110 295,136 c0
rect bollard_shadow 72,84,14,4 0
rect bollard_base 74,74,8,10 0
rect bollard_top 73,71,10,4 8
rect bollard2_shadow 222,86,14,4 0
rect bollard2_base 224,76,8,10 0
rect bollard2_top 223,73,10,4 8
ellipse barrel1_shadow 136,97,14,5 0
rect barrel1_body 126,76,18,20 6 e0
line barrel1_band_1 126,80 144,80 c8
line barrel1_band_2 126,90 144,90 c8
line barrel1_lit 128,77 128,95 c14
ellipse barrel2_shadow 152,99,15,5 0
rect barrel2_body 142,78,20,20 6 e0
line barrel2_band_1 142,83 162,83 c0
line barrel2_band_2 142,93 162,93 c0
line barrel2_lit 144,79 144,97 c14
ellipse barrel3_shadow 138,82,12,4 0
rect barrel3_body 131,64,16,16 6 e0
line barrel3_band_1 131,68 147,68 c8
line barrel3_band_2 131,76 147,76 c8
ellipse rope_shadow 176,104,16,6 0
ellipse rope_coil_outer 176,103,14,5 6 e0
ellipse rope_coil_mid 176,103,10,3 0
ellipse rope_coil_inner 176,103,7,2 6
line rope_tail 166,105 156,112 c6
ellipse rope2_shadow 96,115,12,4 0
ellipse rope2_coil 96,114,10,3 6 e0
line rope2_tail 105,115 116,120 c6
rect crate_shadow 200,98,22,6 0
rect crate_side 200,82,20,16 6 e0
rect crate_lit 202,83,16,14 14 e6
line crate_cross1 202,83 218,97 c6
line crate_cross2 202,97 218,83 c6`,
    cycles: [
      {
        name: "water_glints",
        areas: ["water_glint_2", "water_glint_3", "water_glint_4", "water_glint_6", "water_glint_7"],
        colors: [15, 11, 9],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    overlays: []
  },
  fish_market: {
    version: 1,
    shot: "noon; fish stalls under canvas awnings on wet cobbles; {stalls}, {canvas}, {steps}, {fish}, {barrel}; moves: nothing",
    draw: `rect sky 0,0,320,54 9
rect sky_low 0,40,320,14 11
poly distant_tavern 120,18 200,18 200,54 120,54 6
rect tavern_roof 115,14,90,6 0
rect tavern_door 152,30,18,24 0
rect tavern_win_l 130,28,12,12 14
rect tavern_win_r 178,28,12,12 14
poly porch_roof 140,24 180,24 185,28 135,28 6
poly steps 144,48 176,48 182,56 138,56 7 e0
poly step_2 140,54 180,54 184,60 136,60 8 e0
rect ground_far 0,54,320,18 8
rect ground_mid 0,72,320,24 7
rect ground_near 0,96,320,40 8
line cobble_1 20,60 50,60 c0
line cobble_2 80,64 120,64 c0
line cobble_3 210,62 260,62 c0
line cobble_4 40,78 90,78 c0
line cobble_5 140,82 190,82 c0
line cobble_6 230,80 290,80 c0
line cobble_7 10,105 70,105 c0
line cobble_8 110,112 180,112 c0
line cobble_9 210,108 280,108 c0
rect shadow_stall_l 20,90,100,14 0
rect shadow_stall_r 190,92,110,14 0
rect stall_l_leg1 30,56,4,40 6
rect stall_l_leg2 108,56,4,40 6
rect stall_l_board 24,74,92,10 6 e0
rect stall_l_top 20,70,100,6 14
poly canvas_l 16,36 116,36 122,50 10,50 15 e0
poly canvas_l_sag 10,50 122,50 116,56 16,56 7
rect canvas_l_post 18,50,4,24 6
rect canvas_l_post2 114,50,4,24 6
rect stall_r_leg1 200,58,4,40 6
rect stall_r_leg2 284,58,4,40 6
rect stall_r_board 196,76,96,10 6 e0
rect stall_r_top 192,72,104,6 14
poly canvas_r 188,38 296,38 304,52 182,52 15 e0
poly canvas_r_sag 182,52 304,52 296,58 188,58 7
rect canvas_r_post 190,52,4,24 6
rect canvas_r_post2 294,52,4,24 6
ellipse fish_pile_l 60,70,18,4 11
ellipse fish_pile_r 240,72,22,5 11
poly fish_1 48,69 56,67 58,70 50,71 15
poly fish_2 62,68 72,69 68,72 60,70 11
poly fish_3 226,70 236,69 238,73 228,73 15
poly fish_4 242,71 254,70 250,74 240,73 11
ellipse fish_scale_glint1 54,69,2,1 15
ellipse fish_scale_glint2 246,71,2,1 15
ellipse fish_scale_glint3 232,72,2,1 15
rect barrel_body 118,80,16,24 6 e0
ellipse barrel_top 126,80,8,3 14
ellipse barrel_bot 126,104,8,3 0
line barrel_hoop1 118,86 134,86 c0
line barrel_hoop2 118,98 134,98 c0
rect crate_r 184,86,18,18 6 e0
rect crate_r_face 186,88,14,14 14 e6
poly brine_puddle1 138,100 170,98 178,106 134,104 11
poly brine_puddle2 74,110 112,108 116,116 70,114 11
poly brine_puddle3 194,114 238,112 244,120 190,118 11
line east_quay_edge 304,60 320,60 c0
poly east_sea 304,61 320,61 320,76 304,76 3
line quay_bollard 312,56 316,56 c0
rect bollard_body 313,57,3,6 8`,
    cycles: [],
    overlays: [{ object: "gutting_knife", at: [82, 65] }]
  },
  customs_post: {
    version: 1,
    shot: "noon; a barred customs {booth} between tall granite warehouses with an iron {lantern} hanging overhead; moves: lantern_flame",
    draw: `rect sky 0,0,320,38 9
rect sky_bright 0,26,320,12 11
rect ground_far 0,38,320,24 8
rect ground_mid 0,62,320,36 7
rect ground_near 0,98,320,38 8
line ground_paving1 0,62 320,62 c0
line ground_paving2 0,98 320,98 c0
line paving_diag1 60,62 30,136 c0
line paving_diag2 120,62 90,136 c0
line paving_diag3 200,62 230,136 c0
line paving_diag4 260,62 290,136 c0
line paving_h1 20,78 300,78 c0
line paving_h2 10,116 310,116 c0
rect wall_left_base 0,0,68,136 8
rect wall_left_shade 56,0,12,136 0
rect wall_left_b1 4,12,50,14 7 e0
rect wall_left_b2 8,32,46,12 7 e0
rect wall_left_b3 2,50,52,16 7 e0
rect wall_left_b4 10,72,44,14 7 e0
rect wall_left_b5 4,92,50,16 7 e0
rect wall_left_b6 8,114,46,14 7 e0
rect wall_right_base 252,0,68,136 8
rect wall_right_shade 252,0,12,136 0
rect wall_right_b1 266,10,50,14 7 e0
rect wall_right_b2 268,30,48,14 7 e0
rect wall_right_b3 264,50,52,16 7 e0
rect wall_right_b4 268,72,48,14 7 e0
rect wall_right_b5 264,94,52,14 7 e0
rect wall_right_b6 268,114,48,16 7 e0
rect arch_gate 100,28,120,40 0
rect yard_opening 104,32,112,36 14
rect yard_wall 104,32,112,12 6
rect yard_ground 104,44,112,24 14
line yard_roof 100,28 220,28 c0
rect booth_shadow 110,112,100,10 0
rect booth_body 118,52,84,62 6 e0
rect booth_body_mid 122,54,76,58 14
rect booth_roof_base 112,42,96,12 6 e0
rect booth_roof_top 116,36,88,8 4 e0
poly booth_roof_rim 110,48 210,48 214,54 106,54 6
rect booth_window_recess 128,58,64,30 0
rect booth_window_back 130,60,60,26 8
line bar_v1 138,60 138,86 c0
line bar_v2 148,60 148,86 c0
line bar_v3 160,60 160,86 c0
line bar_v4 172,60 172,86 c0
line bar_v5 182,60 182,86 c0
line bar_h1 130,68 190,68 c0
line bar_h2 130,78 190,78 c0
rect booth_panel_l 126,94,30,16 6 e0
rect booth_panel_r 164,94,30,16 6 e0
rect booth_plinth 114,110,92,6 8 e0
line beam_overhead 60,16 260,16 c0
line lantern_chain 160,16 160,26 c0
rect lantern_cap 152,26,16,3 0
rect lantern_body 154,29,12,12 8 e0
rect lantern_glass 156,31,8,8 14
rect lantern_flame 159,34,2,4 12
rect lantern_base 153,41,14,3 0
ellipse light_cast 160,54,18,6 14`,
    cycles: [
      {
        name: "lantern_flicker",
        areas: ["lantern_flame"],
        colors: [12, 14],
        style: "flicker",
        ms: [500, 1400]
      }
    ],
    overlays: []
  },
  cobbled_square: {
    version: 1,
    shot: "noon; wide market square paved in rough cobbles; {square}, gabled brick {buildings}, north iron {gates} leading to cemetery, muttering {crowd}; moves: nothing",
    draw: `rect sky 0,0,320,54 9
rect sky_bright 0,44,320,10 11
poly cloud_1 100,12 120,6 150,6 162,12 154,18 108,18 15
poly cloud_2 210,16 230,10 255,10 268,16 260,22 218,22 15
poly roof_w1 0,16 28,0 48,16 6
poly roof_w2 46,22 74,8 96,22 6
poly roof_e1 224,20 248,6 272,20 6
poly roof_e2 270,14 294,2 320,14 6
rect bldg_w1 0,16,48,46 6
rect bldg_w2 46,22,52,40 14
rect bldg_e1 222,20,50,42 14
rect bldg_e2 270,14,50,48 6
rect bldg_w1_side 38,16,10,46 0
rect bldg_e2_side 270,14,8,48 0
rect win_w1 12,28,10,14 0
rect win_w2 64,32,10,14 0
rect win_e1 240,30,10,14 0
rect win_e2 290,26,10,14 0
rect door_w 12,50,12,12 0
rect door_e 290,48,12,14 0
poly arch_bg 96,32 120,24 200,24 224,32 224,62 96,62 8
poly cemetery_trees 100,48 116,36 130,48 150,38 170,50 190,36 210,50 220,62 96,62 2
rect cemetery_wall 96,56,128,8 7
rect north_opening 136,46,48,22 0
line gate_spikes 136,44 184,44 c0
line gate_bars_1 140,46 140,68 c7
line gate_bars_2 148,46 148,68 c7
line gate_bars_3 156,46 156,68 c7
line gate_bars_4 164,46 164,68 c7
line gate_bars_5 172,46 172,68 c7
line gate_bars_6 180,46 180,68 c7
rect wall_l 96,54,40,14 8
rect wall_r 184,54,40,14 8
rect wall_top_l 94,52,44,2 7
rect wall_top_r 182,52,44,2 7
rect square_band_1 0,62,320,16 8
rect square_band_2 0,78,320,20 7
rect square_band_3 0,98,320,22 8
rect square_band_4 0,120,320,16 7
line cobble_h1 0,68 320,68 c0
line cobble_h2 0,78 320,78 c0
line cobble_h3 0,88 320,88 c0
line cobble_h4 0,98 320,98 c0
line cobble_h5 0,110 320,110 c0
line cobble_h6 0,122 320,122 c0
line c_v1 24,62 24,68 c0
line c_v2 58,62 58,68 c0
line c_v3 112,62 112,68 c0
line c_v4 204,62 204,68 c0
line c_v5 256,62 256,68 c0
line c_v6 40,68 40,78 c0
line c_v7 82,68 82,78 c0
line c_v8 140,68 140,78 c0
line c_v9 180,68 180,78 c0
line c_v10 230,68 230,78 c0
line c_v11 280,68 280,78 c0
line c_v12 18,78 18,88 c0
line c_v13 64,78 64,88 c0
line c_v14 122,78 122,88 c0
line c_v15 160,78 160,88 c0
line c_v16 210,78 210,88 c0
line c_v17 262,78 262,88 c0
line c_v18 300,78 300,88 c0
line c_v19 44,88 44,98 c0
line c_v20 92,88 92,98 c0
line c_v21 146,88 146,98 c0
line c_v22 194,88 194,98 c0
line c_v23 240,88 240,98 c0
line c_v24 288,88 288,98 c0
line c_v25 28,98 28,110 c0
line c_v26 76,98 76,110 c0
line c_v27 132,98 132,110 c0
line c_v28 178,98 178,110 c0
line c_v29 226,98 226,110 c0
line c_v30 274,98 274,110 c0
line c_v31 52,110 52,122 c0
line c_v32 108,110 108,122 c0
line c_v33 162,110 162,122 c0
line c_v34 214,110 214,122 c0
line c_v35 268,110 268,122 c0
line c_v36 34,122 34,136 c0
line c_v37 90,122 90,136 c0
line c_v38 144,122 144,136 c0
line c_v39 198,122 198,136 c0
line c_v40 252,122 252,136 c0
line c_v41 306,122 306,136 c0
rect shadow_w 0,62,36,74 0
rect shadow_bldg_e 254,62,66,20 0
ellipse cr_sh1 64,82,10,3 0
ellipse cr_sh2 76,84,10,3 0
ellipse cr_sh3 88,83,10,3 0
ellipse cr_sh4 200,94,12,4 0
ellipse cr_sh5 214,95,12,4 0
ellipse cr_sh6 230,93,11,3 0
ellipse cr1_head 64,68,3,3 6
rect cr1_body 61,71,6,8 1
rect cr1_legs 62,79,4,4 0
ellipse cr2_head 76,69,3,3 6
poly cr2_coat 72,72 80,72 82,82 70,82 4
rect cr2_legs 74,82,4,3 0
ellipse cr3_head 88,67,3,3 6
rect cr3_body 85,70,6,9 6
rect cr3_legs 86,79,4,4 0
ellipse cr4_head 200,76,4,4 6
rect cr4_body 196,80,8,11 1
rect cr4_legs 198,91,4,4 0
ellipse cr5_head 214,77,4,4 6
poly cr5_coat 208,81 220,81 222,93 206,93 6
rect cr5_legs 212,93,4,3 0
ellipse cr6_head 230,75,4,4 6
rect cr6_body 226,79,8,10 4
rect cr6_legs 228,89,4,5 0`,
    cycles: [],
    overlays: []
  },
  tavern_porch: {
    version: 1,
    shot: "noon; sagging timber porch outside a seaside tavern with a slumped {drunk sailor} by beer barrels and an alley east to the {square}; moves: nothing",
    draw: `rect sky 0,0,320,50 9
rect sky_horizon 0,38,320,14 11
poly distant_roofs 200,42 225,32 250,42 250,52 200,52 6
poly distant_church 255,48 265,22 275,48 275,52 255,52 8
rect square_ground 195,48,125,40 7
line square_pave_1 195,60 320,60 c8
line square_pave_2 195,72 320,72 c8
line square_pave_3 195,84 320,84 c8
rect tavern_wall 0,0,195,96 6
rect timber_beam_vert1 40,0,10,96 0
rect timber_beam_vert2 110,0,10,96 0
rect timber_beam_vert3 185,0,10,96 0
rect timber_beam_horiz1 0,16,195,8 0
rect timber_beam_horiz2 0,60,195,8 0
rect plaster_panel1 0,24,40,36 14
rect plaster_panel2 50,24,60,36 14
rect plaster_panel3 120,24,65,36 14
rect window_frame 60,28,40,28 0
rect window_glass 62,30,36,24 1
line window_pane_v 80,30 80,54 c0
line window_pane_h 62,42 98,42 c0
poly roof_overhang 0,0 200,0 190,18 0,18 0
poly roof_shade 0,18 190,18 185,24 0,24 6
rect tavern_doorway 128,26,46,70 0
rect tavern_door_ajar 130,28,20,68 6
rect sign_post 20,18,6,24 0
poly sign 10,26 44,28 42,48 8,46 6 e0
line sign_groove 12,37 40,39 c0
rect porch_deck 0,92,200,32 6
line deck_plank_1 0,100 200,100 c0
line deck_plank_2 0,108 200,108 c0
line deck_plank_3 0,116 200,116 c0
line deck_plank_4 0,124 200,124 c0
rect porch_shadow 0,92,200,6 0
poly post_front_left 8,14 16,14 14,124 6,124 6 e0
poly post_front_mid 90,14 98,14 96,124 88,124 6 e0
poly post_front_right 182,14 190,14 188,124 180,124 6 e0
rect deck_edge 0,124,200,4 0
rect steps_riser1 0,128,175,4 8
rect steps_tread1 0,132,175,4 7
rect square_wall_right 280,45,40,91 6
rect square_wall_roof 275,40,45,8 0
line square_wall_lines 280,70 320,70 c0
line square_wall_lines2 280,95 320,95 c0
rect barrel1 22,76,18,24 6 e0
line barrel1_band1 22,81 40,81 c8
line barrel1_band2 22,94 40,94 c8
rect barrel2 36,78,16,22 6 e0
line barrel2_band1 36,83 52,83 c8
line barrel2_band2 36,94 52,94 c8
rect barrel_shadow 20,98,34,4 0
rect mug_base 118,94,6,7 7 e0
rect mug_handle 124,95,2,4 7
poly drunk_sailor_shadow 42,106 88,106 84,112 46,112 0
poly drunk_sailor_body 48,82 66,78 68,96 50,98 1
poly drunk_sailor_legs 56,92 78,94 84,106 66,106 6
poly drunk_sailor_boots 78,102 88,102 88,107 76,107 0
poly drunk_sailor_arm 52,84 60,94 54,98 48,90 1
ellipse drunk_sailor_head 60,76,6,6 12
poly drunk_sailor_hat 54,73 68,71 67,76 53,77 0
line drunk_pipe 65,77 71,78 c7
rect drunk_pipe_bowl 70,75,3,4 6`,
    cycles: [],
    overlays: [{ object: "copper_tokens", at: [106, 100] }]
  },
  auction_yard: {
    version: 1,
    shot: "noon; bright sun over a muddy auction yard fenced in split cedar stakes with stacked {crates} under canvas, the north {door} of the manor, and a pompous {auctioneer} upon a platform; moves: nothing",
    draw: `rect sky 0,0,320,44 9
rect sky_horizon 0,36,320,8 11
rect manor_wall 90,16,140,54 6
rect manor_roof 84,10,152,8 0
rect manor_eaves 86,18,148,2 8
rect manor_door_frame 146,38,28,32 0
rect manor_door 148,40,24,30 4
line door_seam 160,40 160,70 c0
rect door_step 144,68,32,4 8
rect manor_win_l 104,28,16,20 11 e0
line manor_win_l_cross 112,28 112,48 c0
line manor_win_l_bar 104,38 120,38 c0
rect manor_win_r 200,28,16,20 11 e0
line manor_win_r_cross 208,28 208,48 c0
line manor_win_r_bar 200,38 216,38 c0
rect fence_post_0 0,44,6,36 6 e0
rect fence_post_1 14,46,6,34 6 e0
rect fence_post_2 28,44,6,36 6 e0
rect fence_post_3 42,48,6,32 6 e0
rect fence_post_4 56,45,6,35 6 e0
rect fence_post_5 70,47,6,33 6 e0
rect fence_rail_w1 0,54,80,4 0
rect fence_rail_w2 0,66,80,4 0
rect fence_post_6 244,46,6,34 6 e0
rect fence_post_7 258,44,6,36 6 e0
rect fence_post_8 272,48,6,32 6 e0
rect fence_post_9 286,45,6,35 6 e0
rect fence_post_10 300,47,6,33 6 e0
rect fence_post_11 314,44,6,36 6 e0
rect fence_rail_e1 240,54,80,4 0
rect fence_rail_e2 240,66,80,4 0
rect yard_mud_far 0,70,320,18 6
rect yard_mud_mid 0,88,320,24 6
line mud_step_1 0,88 320,88 c0
rect yard_mud_fore 0,112,320,24 6
line mud_step_2 0,112 320,112 c0
ellipse puddle_1 78,82,18,5 9 e0
ellipse puddle_2 242,102,24,6 9 e0
ellipse puddle_3 130,120,30,7 9 e0
line puddle_glint_1 72,82 84,82 c15
line puddle_glint_2 232,102 250,102 c15
line puddle_glint_3 118,120 140,120 c15
rect grass_tuft_1 36,92,8,6 2
rect grass_tuft_2 278,86,10,6 2
rect grass_tuft_3 54,122,12,8 2
rect grass_tuft_4 260,124,14,8 2
rect crate_shade 22,96,74,32 0
rect crate_l1 20,88,28,24 6 e0
rect crate_l1_top 20,88,28,6 14
line crate_l1_plank 20,100 48,100 c0
rect crate_l2 48,82,32,28 6 e0
rect crate_l2_top 48,82,32,6 14
line crate_l2_plank 48,96 80,96 c0
rect crate_l3 32,68,30,22 6 e0
rect crate_l3_top 32,68,30,5 14
line crate_l3_plank 32,79 62,79 c0
poly tarp_stack 18,66 46,58 76,64 68,92 16,84 14 e0
poly tarp_shade 16,84 68,92 72,98 16,92 6
line tarp_crease 34,62 42,88 c0
rect auctioneer_stand_shade 180,94,48,22 0
rect auctioneer_stand 182,78,44,20 6 e0
rect auctioneer_stand_top 180,74,48,5 14 e0
rect auctioneer_podium 206,62,16,22 6 e0
rect auctioneer_podium_top 204,60,20,3 14 e0
rect auctioneer_shoes 190,74,12,3 0
rect auctioneer_legs 191,62,10,12 8
line auctioneer_leg_div 196,64 196,74 c0
poly auctioneer_coat 188,46 204,46 206,65 186,65 4 e0
rect auctioneer_waistcoat 194,48,4,12 14
rect auctioneer_arm_l 184,48,5,14 4 e0
poly auctioneer_arm_r 202,48 214,40 216,43 204,54 4 e0
rect auctioneer_cuff 214,40,3,3 15
rect auctioneer_gavel_handle 213,32,2,12 6
rect auctioneer_gavel_head 211,31,6,3 14 e0
ellipse auctioneer_head 196,39,4,5 14
rect auctioneer_hat_brim 190,36,14,2 0
rect auctioneer_hat_crown 192,29,10,7 0
line fence_crack_1 16,50 16,58 c0
line fence_crack_2 58,52 58,62 c0
line fence_crack_3 274,52 274,60 c0`,
    cycles: [],
    overlays: [{ object: "copper_tokens", at: [188, 70] }]
  },
  manor_hall: {
    version: 1,
    shot: "noon; a drafty stripped manor hall with {rectangles} on the faded walls and an open doorway east to the stripped {bedroom}; moves: nothing.",
    draw: `rect sky_view 140,24,40,50 9
rect sky_cloud 150,30,20,15 15
rect hall_ceiling 0,0,320,24 6
line ceiling_beam0 0,6 320,6 c0
line ceiling_beam1 0,16 320,16 c0
rect wall_back 0,24,320,60 14
rect wall_shade_top 0,24,320,6 6
rect patch_port1 24,36,34,42 6
rect patch_port1_in 26,38,30,38 14
rect patch_port2 80,34,26,36 6
rect patch_port2_in 82,36,22,32 14
rect patch_port3 206,34,30,40 6
rect patch_port3_in 208,36,26,36 14
rect win_frame 136,20,48,58 6
rect win_pane 140,24,40,50 11
line win_mullion_v 160,24 160,74 c6
line win_mullion_h 140,49 180,49 c6
line win_bar0 140,36 180,36 c8
line win_bar1 140,62 180,62 c8
rect arch_east_back 260,24,60,76 0
poly arch_curve 260,34 270,26 295,24 320,24 320,34 260,34 6
rect arch_east_inner 266,34,54,66 6
rect arch_east_dark 272,38,48,62 0
rect bed_strip_back 280,56,40,44 6
rect bed_strip_post 284,48,4,40 0
rect bed_strip_rail 284,72,36,4 8
rect wall_baseboard 0,80,260,4 6
line wall_base_line 0,84 260,84 c0
poly floor_band0 0,84 320,84 320,96 0,96 6
line floor_line0 0,96 320,96 c0
poly floor_band1 0,96 320,96 320,112 0,112 14
line floor_line1 0,112 320,112 c6
poly floor_band2 0,112 320,136 0,136 6
line plank_a 40,84 30,136 c0
line plank_b 85,84 75,136 c0
line plank_c 135,84 130,136 c0
line plank_d 185,84 190,136 c0
line plank_e 235,84 250,136 c0
line plank_f 290,84 315,136 c0
poly sun_patch 138,84 182,84 210,136 145,136 14
line nail_hole1 41,35 41,36 c0
line nail_hole2 93,33 93,34 c0
line nail_hole3 221,33 221,34 c0
line crack_wall1 118,44 122,52 c6
line crack_wall2 122,52 120,60 c6
rect skirting_shadow 0,83,260,1 0
rect dust_heap 14,81,12,3 7
rect cobweb_corner 0,24,8,8 7`,
    cycles: [],
    overlays: []
  },
  manor_bedroom: {
    version: 1,
    shot: "noon; afternoon sun angling through tall arched windows across a derelict bedroom with an iron {bedstead} holding a tattered {horsehair mattress}, a doorway west to the {hall}; moves: nothing",
    draw: `rect back_wall 0,0,320,80 6
rect back_wall_lower 0,40,320,40 6
line wall_crack1 60,10 66,28 c0
line wall_crack2 66,28 64,42 c0
line wall_crack3 220,15 228,30 c0
line wall_crack4 228,30 224,55 c0
rect wtrim1 120,8,36,52 8
rect wpan1 124,12,28,44 11
rect wtrim2 190,8,36,52 8
rect wpan2 194,12,28,44 11
line wcross1_v 138,12 138,56 c8
line wcross1_h 124,32 152,32 c8
line wcross2_v 208,12 208,56 c8
line wcross2_h 194,32 222,32 c8
poly west_arch 0,20 40,20 40,80 0,80 0
rect west_doorway 0,26,34,54 0
line door_frame 34,26 34,80 c8
line door_top 0,26 34,26 c8
poly sunbeam1 124,12 152,12 190,135 110,135 14
poly sunbeam2 194,12 222,12 270,135 180,135 14
rect floor_band1 0,80,320,14 6
rect floor_band2 0,94,320,18 6
rect floor_band3 0,112,320,24 6
line plank1 0,80 320,80 c0
line plank2 0,94 320,94 c0
line plank3 0,112 320,112 c0
line plank_seam1 80,80 80,94 c0
line plank_seam2 210,80 210,94 c0
line plank_seam3 140,94 140,112 c0
line plank_seam4 40,94 40,112 c0
line plank_seam5 260,94 260,112 c0
line plank_seam6 90,112 90,135 c0
line plank_seam7 220,112 220,135 c0
poly floor_sun1 104,80 148,80 186,135 118,135 14
poly floor_sun2 174,80 218,80 262,135 190,135 14
rect baseboard 34,76,286,4 8
poly bed_shadow 85,95 240,95 248,118 80,118 0
rect bed_post_fl 84,62,4,50 8
rect bed_post_fr 232,62,4,50 8
rect bed_post_bl 94,44,4,54 0
rect bed_post_br 222,44,4,54 0
line bed_rail_back 98,64 222,64 c0
line bed_spoke_b1 120,48 120,64 c0
line bed_spoke_b2 145,48 145,64 c0
line bed_spoke_b3 170,48 170,64 c0
line bed_spoke_b4 195,48 195,64 c0
rect horsehair_mattress 90,70,140,20 7 e0
poly horsehair_mattress_top 90,70 230,70 224,65 96,65 7 e0
line horsehair_mattress_tear1 110,74 125,78 c0
line horsehair_mattress_tear2 112,75 120,82 c0
rect horsehair_mattress_stuffing1 114,76,8,4 6
line horsehair_mattress_tear3 180,72 198,75 c0
line horsehair_mattress_tear4 182,75 192,80 c0
rect horsehair_mattress_stuffing2 184,74,10,4 6
line horsehair_mattress_tuft1 102,73 104,73 c8
line horsehair_mattress_tuft2 140,74 142,74 c8
line horsehair_mattress_tuft3 165,73 167,73 c8
line horsehair_mattress_tuft4 212,74 214,74 c8
line bed_rail_front 88,88 232,88 c8
line bed_spoke_f1 110,74 110,88 c8
line bed_spoke_f2 135,74 135,88 c8
line bed_spoke_f3 160,74 160,88 c8
line bed_spoke_f4 185,74 185,88 c8
line bed_spoke_f5 210,74 210,88 c8
rect bed_knob_fl 83,59,6,4 8
rect bed_knob_fr 231,59,6,4 8
rect bed_knob_bl 93,41,6,4 0
rect bed_knob_br 221,41,6,4 0
rect nightstand 52,86,22,26 6 e0
rect nightstand_top 50,84,26,3 6 e0
rect nightstand_leg_l 53,111,3,9 0
rect nightstand_leg_r 69,111,3,9 0
line nightstand_drawer 55,94 71,94 c0
rect nightstand_knob 62,97,2,2 8
rect dried_lavender_pot 264,98,14,16 6 e0
poly lavender_sprigs 265,98 271,82 277,98 2
line lavender_stem1 267,90 268,80 c10
line lavender_stem2 271,90 272,78 c10
line lavender_stem3 275,90 274,81 c10
dots lavender_blooms 268,79 269,82 272,77 273,80 275,81 c5`,
    cycles: [],
    overlays: [{ object: "gold_chalice", at: [55, 68] }]
  },
  town_cemetery: {
    version: 1,
    shot: "fog: damp overgrown cemetery with weeping willow and {headstones}, leading south, featuring the freshly dug muddy mound of the {grave}; moves: nothing",
    draw: `rect sky 0,0,320,50 7
rect fog_band 0,38,320,16 15
rect ground_far 0,50,320,20 8
rect ground_mid 0,70,320,30 8
rect ground_near 0,100,320,36 0
poly path_s 130,135 190,135 170,70 150,70 8
poly willow_trunk 10,20 40,20 50,100 15,100 0
poly willow_branch_r 35,35 110,25 210,40 180,45 80,40 25,45 0
poly willow_foliage_1 40,20 120,15 110,75 70,80 30,60 8
poly willow_foliage_2 100,25 180,20 200,65 150,75 90,60 8
line frond_1 60,40 55,90 c7
line frond_2 85,35 80,95 c7
line frond_3 120,40 125,85 c7
line frond_4 150,30 155,90 c7
line frond_5 175,35 170,80 c7
line frond_6 195,45 200,75 c7
poly stone_bg_1 50,56 62,54 64,72 52,73 7 e0
poly stone_bg_2 75,58 85,55 87,70 77,72 7 e0
poly stone_bg_3 220,55 232,53 234,70 222,72 7 e0
poly stone_bg_4 245,58 255,56 257,74 247,75 7 e0
poly stone_mid_1 35,68 47,64 50,92 38,94 7 e0
rect stone_mid_1_shade 35,68,4,26 8
poly stone_mid_2 80,72 94,68 98,96 84,100 7 e0
rect stone_mid_2_shade 80,72,5,28 8
poly stone_cross_v 235,64 243,62 245,95 237,97 7 e0
poly stone_cross_h 228,72 250,68 251,74 229,78 7 e0
poly stone_mid_3 260,70 274,68 277,96 263,98 7 e0
rect stone_mid_3_shade 260,70,5,28 8
poly captain_grave 105,102 120,95 200,95 215,102 210,122 110,122 8 e0
poly captain_grave_mound 112,100 130,94 185,94 205,100 200,118 118,118 0
poly captain_grave_mud1 125,97 145,96 150,105 128,106 8
poly captain_grave_mud2 165,98 185,97 190,106 170,107 8
poly captain_grave_mud3 135,108 175,108 170,116 130,116 8
poly straw_marker 157,84 161,84 160,102 158,102 7
line straw_cross 154,89 164,88 c7
poly weed_l1 95,120 100,108 103,121 0
poly weed_l2 88,125 92,112 96,126 8
poly weed_r1 218,122 222,110 226,124 0
poly weed_r2 225,126 230,115 233,127 8
line puddle_rim 145,126 175,126 c7
poly puddle 147,127 173,127 168,131 152,131 8
line mud_track_1 138,120 142,128 c0
line mud_track_2 178,119 175,129 c0`,
    cycles: [],
    overlays: []
  }
};

export const endings = {
  bury_the_loot: {
    version: 1,
    shot: "fog: an aging pirate buries a golden chalice beside the captain's raw grave under willow boughs; moves: nothing",
    draw: `rect sky_top 0,0,320,38 7
rect sky_mid 0,38,320,24 8
poly distant_fog 0,55 80,48 180,53 250,47 320,54 320,62 0,62 8
rect ground_back 0,62,320,18 8
rect ground_mid 0,80,320,26 8 e0
rect ground_front 0,106,320,30 0
poly mud_patch_0 20,84 90,82 120,89 40,92 0
poly mud_patch_1 180,86 260,84 290,91 210,93 0
poly mud_fore 0,118 110,112 180,124 320,116 320,135 0,135 8
rect grave_stone_dist_0 34,56,10,16 7 e8
rect grave_stone_dist_1 82,54,12,18 7 e8
poly grave_stone_dist_2 268,52 280,56 277,70 265,68 7 e8
poly grave_stone_mid_0 54,68 68,64 68,88 52,88 7 e0
poly grave_stone_mid_1 228,68 244,72 240,96 225,92 7 e0
poly headstone_shadow 224,93 254,95 242,99 220,95 0
poly willow_trunk_r 300,30 320,20 320,110 295,108 288,70 8 e0
poly willow_branch_r 290,50 240,32 200,28 200,34 238,40 286,58 8 e0
poly willow_trunk_l 0,10 32,24 24,78 0,84 8 e0
poly willow_branch_l 28,34 90,26 140,24 140,29 88,34 26,42 8 e0
line vine_l0 60,32 58,66 54,84 c7
line vine_l1 78,30 76,72 74,96 c7
line vine_l2 102,28 106,64 104,80 c7
line vine_l3 124,26 120,52 122,74 c8
line vine_r0 198,32 196,62 198,82 c8
line vine_r1 220,34 224,68 222,94 c7
line vine_r2 250,38 248,76 252,98 c7
line vine_r3 274,44 270,80 272,106 c7
line vine_leaves_0 57,50 59,52 c0
line vine_leaves_1 77,58 75,60 c0
line vine_leaves_2 105,48 103,50 c0
line vine_leaves_3 221,54 223,56 c0
line vine_leaves_4 249,60 251,62 c0
line vine_leaves_5 271,68 269,70 c0
poly captain_mound 116,98 136,88 174,88 198,99 188,108 124,108 0
poly dirt_shadow 112,104 140,101 190,101 204,106 186,112 118,110 8
poly raw_dirt_pit 132,94 154,92 168,95 162,102 136,101 8 e0
poly dirt_pile 166,90 186,84 196,94 178,98 8 e0
dots raw_stones 128,96 172,92 184,97 142,105 160,106 c7
poly chalice_base 146,99 154,99 152,101 148,101 14
rect chalice_stem 149,96,2,3 14
poly chalice_cup 145,92 155,92 153,96 147,96 14 e0
line chalice_rim 145,92 155,92 c15
poly shovel_blade 184,106 194,102 198,112 188,116 7 e0
line shovel_shaft 191,109 214,84 c8
line shovel_handle 212,82 217,86 c0
poly pirate_shadow 90,126 136,126 128,131 84,131 0
poly coat_tail 86,102 96,96 102,118 84,121 8 e0
poly leg_left 90,112 96,112 92,126 86,126 0
poly boot_left 84,124 93,124 94,128 82,128 8 e0
poly leg_right 100,108 108,108 108,122 101,122 0
poly boot_right 101,120 112,120 113,125 99,125 8 e0
poly torso 92,86 108,84 114,108 94,110 8 e0
poly coat_lapel 100,85 106,85 103,106 98,106 7
poly arm_right 106,87 118,91 136,98 132,102 116,97 106,94 8 e0
rect hand_right 134,97,4,4 7
poly arm_left 92,88 88,96 90,106 86,104 86,92 90,86 8 e0
rect neck 99,80,5,6 7
ellipse head 102,76,5,6 7 e0
poly tricorn 93,73 112,71 114,75 105,74 98,77 91,75 0
dots mud_spatter 84,126 95,123 103,121 114,124 c0
line puddle_line 140,118 164,118 c7
line grass_tuft_0 40,88 38,82 c0
line grass_tuft_1 42,88 44,83 c0
line grass_tuft_2 258,90 256,84 c0
line grass_tuft_3 260,90 263,85 c0`,
    cycles: []
  },
  flee_with_treasure: {
    version: 1,
    shot: "sea: aging pirate in rowboat on green harbour water shoving off with golden chalice; moves: water glints",
    draw: `rect sky 0,0,320,44 9
rect sky_horizon 0,38,320,10 11
poly town_far 0,34 32,32 48,36 90,30 115,36 130,28 140,36 140,48 0,48 8
poly town_roofs 4,34 18,26 30,34 50,34 60,24 72,34 88,32 102,22 118,34 6
rect sea_back 0,48,320,22 1
rect sea_mid 0,70,320,32 3
rect sea_fore 0,102,320,34 1
poly slip_stone 0,38 90,38 60,136 0,136 8
poly slip_face 90,38 100,48 70,136 60,136 0
poly slip_slope 0,48 85,48 55,136 0,136 7
line joint_1 0,65 78,65 c8
line joint_2 0,85 70,85 c8
line joint_3 0,108 62,108 c8
poly weed_1 50,110 56,112 52,126 44,124 2
poly weed_2 58,90 64,92 62,102 54,100 2
poly weed_3 68,70 74,72 71,82 65,80 10
poly boat_shadow 110,114 260,114 280,126 140,126 0
poly boat_hull_dark 120,84 250,84 268,106 142,112 0
poly boat_hull 122,86 248,86 264,104 144,110 6
poly boat_interior 136,86 242,86 236,94 142,94 0
rect boat_bench_back 145,88,12,6 6
rect boat_bench_mid 182,88,16,6 6
rect boat_bench_fore 222,88,10,6 6
poly chalice_base 154,92 162,92 160,94 156,94 6
rect chalice_stem 157,88,2,4 14
poly chalice_cup 154,82 162,82 160,88 156,88 14
poly chalice_rim 153,81 163,81 162,82 154,82 15
line oar_left 160,118 190,88 c6
line oar_blade 154,122 162,116 c8
poly pirate_torso 184,68 198,66 202,90 182,90 4
poly pirate_coat 180,72 186,68 184,92 178,92 0
poly pirate_head 188,54 196,54 198,64 186,64 12
poly pirate_hat 182,56 202,52 198,48 184,50 0
poly pirate_arm 194,72 208,76 216,86 210,88 4
poly oar_push 212,82 228,68 238,110 0
line push_pole 224,64 242,114 c6
line water_wake1 114,96 80,98 c11
line water_wake2 120,104 88,107 c11
line water_wake3 252,98 290,101 c11
line water_wake4 260,106 304,110 c11
line water_line1 130,62 160,62 c11
line water_line2 210,58 245,58 c11
line water_line3 170,74 200,74 c11
line water_line4 260,72 295,72 c11
line glints_a 100,82 108,82 c15
line glints_b 112,85 122,85 c11
line glints_c 268,80 278,80 c15
line glints_d 282,83 290,83 c11
line glints_e 132,122 144,122 c15
line glints_f 150,126 162,126 c11
line glints_g 270,118 282,118 c15
line glints_h 286,122 296,122 c11`,
    cycles: [
      {
        name: "water_glints",
        areas: ["glints_a", "glints_b", "glints_c", "glints_d", "glints_e", "glints_f", "glints_g", "glints_h"],
        colors: [15, 11, 9],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ]
  }
};

export const cover = {
  shot: "the icon, noon palette, the dead captain's ironbound sea chest chained on the auction block under blazing sun, will an old pirate reclaim the plunder or lose it to the town gavel?, moves: water sparkle and gull loop",
  draw: `rect sky 0,120,480,90 9
rect sky_horizon 0,200,480,18 11
rect sea_far 0,218,480,24 3
rect sea_mid 0,242,480,26 1
poly distant_town 60,218 80,195 105,195 120,205 150,190 170,218 8
poly distant_town_r 330,218 360,192 385,200 420,185 440,218 8
poly distant_masts 130,175 132,175 132,218 130,218 0
poly distant_masts_2 370,170 372,170 372,218 370,218 0
poly distant_yard 120,185 142,185 142,187 120,187 0
rect stone_quay 0,268,480,202 7
rect quay_shadow 0,268,480,14 8
line quay_edge 0,268 480,268 c0
rect block_base 150,330,180,120 6 e0
poly block_top 130,330 150,300 330,300 350,330 14 e0
rect block_front 130,330,220,130 6 e0
line block_shadow 130,460 350,460 c0
line plank_1 130,365 350,365 c0
line plank_2 130,400 350,400 c0
line plank_3 130,435 350,435 c0
rect block_side_shadow 130,330,25,130 0
rect chest_shadow 180,290,120,15 0
poly chest_lid_top 190,200 230,180 290,180 250,200 14 e0
poly chest_lid_side 250,200 290,180 300,210 260,230 6 e0
rect chest_lid_front 190,200,70,30 14 e0
rect chest_body_front 190,230,70,60 6 e0
poly chest_body_side 260,230 300,210 300,270 260,290 0 e0
rect chest_band_1 202,200,6,90 0
rect chest_band_2 242,200,6,90 0
rect lockplate 218,225,14,20 0
rect lock_hasp 222,230,6,10 14
rect chest_shadow_front 160,330,160,20 0
poly chain_link_1 180,285 200,275 204,280 184,290 0
poly chain_link_2 200,280 220,270 224,275 204,285 7
poly chain_link_3 220,275 250,265 254,270 224,280 0
poly chain_link_4 250,270 270,265 274,270 254,275 7
poly chain_link_5 270,265 305,285 301,290 266,270 0
line chain_dangle 305,285 320,340 c0
rect gavel_block 140,310,24,14 0
poly gavel_head 142,305 160,298 163,305 145,312 4 e0
line gavel_handle 153,303 175,288 c14
poly straw_1 210,195 240,165 243,166 213,196 14
poly straw_2 235,190 270,170 272,172 237,192 14
poly straw_3 220,198 215,160 218,160 223,198 14
poly auctioneer_coat 90,290 115,280 125,370 70,370 0
ellipse auctioneer_head 102,268,7,9 0
poly auctioneer_hat 92,265 114,261 106,252 90,256 0
poly auctioneer_arm 115,295 135,320 128,325 110,305 0
rect auctioneer_ledger 126,315,16,12 15 e0
poly pirate_body 365,340 395,330 415,440 350,440 0
ellipse pirate_head 382,315,9,11 0
poly pirate_hat 360,312 410,305 390,290 370,295 0
rect pirate_peg 400,440,6,25 6 e0
line pirate_hook 355,360 348,375 c7
rect glint_1 204,222,2,2 15
rect glint_2 244,222,2,2 15
rect glint_3 224,232,2,2 15
rect water_sparkle_a 210,230,6,2 15
rect water_sparkle_b 290,248,8,2 15
rect water_sparkle_c 160,255,10,2 11
rect water_sparkle_d 350,238,6,2 15
line flag_rope 40,150 40,320 c0
poly town_roof_1 0,250 50,220 70,268 0,268 4
rect warehouse 0,268,60,100 8 e0
poly warehouse_shadow 60,268 90,300 60,370 60,268 0`,
  cycles: [
    {
      name: "water_sparkle",
      areas: ["water_sparkle_a", "water_sparkle_b"],
      colors: [15, 11, 3],
      style: "pingpong",
      ms: 360
    },
    {
      name: "water_shimmer",
      areas: ["water_sparkle_c", "water_sparkle_d"],
      colors: [11, 3, 1],
      style: "pingpong",
      ms: 420
    }
  ],
  loops: [
    {
      name: "gull",
      at: [280, 140],
      frames: [
        [".0.....0.", "0.0...0.0", ".0.0.0.0.", "...000..."],
        [".........", ".000000..", "00.....00", "........."]
      ],
      style: "pingpong",
      ms: 320
    }
  ],
  titleAt: "top"
};

export const boxart = {
  shot: "the dwarf, noon, an aging peg-legged pirate looks up from the quay at a towering iron auction cage holding the captain's golden chest, will he reclaim it in time",
  titleAt: "top",
  draw: `rect sky 0,96,480,120 9
rect sky_horizon 0,190,480,26 11
rect sea_back 0,216,480,24 3
rect sea_mid 0,240,480,20 1
poly hill_l 0,185 85,185 70,216 0,216 8
poly hill_r 390,175 480,175 480,216 380,216 8
rect town_wall 80,180,320,36 7
rect town_roof_1 90,165,40,15 4
rect town_roof_2 140,160,50,20 6
rect town_roof_3 200,168,60,12 4
rect town_roof_4 270,162,45,18 6
rect town_roof_5 325,166,50,14 4
rect pier_base 0,260,480,45 6
rect pier_deck 0,250,480,15 14
line plank_1 0,255 480,255 c6
line plank_2 0,260 480,260 c0
line plank_gap_1 60,250 60,265 c0
line plank_gap_2 130,250 130,265 c0
line plank_gap_3 210,250 210,265 c0
line plank_gap_4 290,250 290,265 c0
line plank_gap_5 370,250 370,265 c0
line plank_gap_6 430,250 430,265 c0
rect bollard_1 70,242,12,16 8 e0
rect bollard_2 400,242,12,16 8 e0
poly gallows_beam_l 180,96 200,96 200,250 180,250 6 e0
poly gallows_beam_r 300,96 320,96 320,250 300,250 6 e0
rect gallows_cross 160,105,180,16 6 e0
poly brace_l 200,135 230,105 240,105 200,145 6
poly brace_r 300,135 270,105 260,105 300,145 6
line crane_rope 250,121 250,160 c0
rect hoist_block 245,140,10,12 8 e0
rect cage_top 220,160,60,6 0
rect cage_bot 220,225,60,8 0
line bar_1 224,166 224,225 c0
line bar_2 232,166 232,225 c0
line bar_3 240,166 240,225 c0
line bar_4 248,166 248,225 c0
line bar_5 256,166 256,225 c0
line bar_6 264,166 264,225 c0
line bar_7 272,166 272,225 c0
line bar_8 276,166 276,225 c0
rect chest_body 230,195,40,26 6 e0
poly chest_lid 230,195 235,185 265,185 270,195 14 e0
rect chest_lock 247,203,6,8 14 e0
line chest_band_1 238,195 238,221 c0
line chest_band_2 262,195 262,221 c0
rect shadow_pirate 110,296,46,8 0
ellipse pirate_hat 128,212,18,5 0
poly pirate_hat_crown 120,210 128,198 138,202 136,212 0
rect hat_feather 134,194,3,9 4
ellipse pirate_head 128,218,6,7 6
poly pirate_coat 118,225 138,225 144,272 112,272 0
rect coat_slit 128,255,2,17 8
poly pirate_arm_l 118,228 112,248 116,250 122,232 0
line pirate_cane 112,250 110,298 c6
poly pirate_arm_r 136,230 148,245 144,248 134,235 0
rect pirate_leg_l 120,272,6,24 8 e0
line pirate_peg 132,272 132,298 c6
rect town_customs 345,210,50,40 7 e0
rect customs_roof 340,200,60,10 4
rect customs_door 362,225,14,25 0
rect lantern_post 335,220,4,30 0
rect lantern_box 332,214,10,10 14 e0
line gallows_post_shade_l 182,96 182,250 c8
line gallows_post_shade_r 302,96 302,250 c8
dots water_glint 50,230 120,235 340,228 420,232 c15`
};

// The colour the cover and the box art stand on, as the world states it (BRIEF.md §7); a world that states none has none: the game measures it from the rooms.
export const bg = 6;
