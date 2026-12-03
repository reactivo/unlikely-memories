// Pictures for "The Orchard Whistle" (shared by the world's languages): one per room (24) and one per ending (2), as the world's AI drew them in the short notation
// (BRIEF.md §7); the poster of its page (cover) and its box art. Written by tools/world.mjs add from the hand-in.

export default {
  roadside: {
    version: 1,
    shot: "noon palette: a bright 1979 morning on the dirt road; low sun at the right over a light-blue sky, a long wire fence with a wooden five-bar gate in the middle, apple trees and a far tree-line beyond it, dust patches and wheel ruts on the brown road; {gate}, {old radio}, {gate key}; moves: the two clouds drift right, leaf glints twinkle among the far boughs.",
    draw: `rect sky 0,0,320,30 9
rect sky_band 0,30,320,18 11
ellipse sun 240,22,9,9 14
poly cloud_a 96,12 116,7 138,10 156,7 170,12 170,19 96,19 15
poly cloud_b 178,26 196,22 214,26 214,32 178,32 15
poly treeline 0,50 0,42 12,38 26,44 38,36 54,44 68,38 82,44 98,36 114,44 128,38 142,44 158,36 174,44 188,38 204,44 218,36 234,44 248,38 262,44 276,36 292,44 306,40 320,44 320,50 10
poly treeline_d1 18,45 30,39 42,45 2
poly treeline_d2 94,45 106,38 118,45 2
poly treeline_d3 172,45 184,38 196,45 2
poly treeline_d4 260,45 272,38 284,45 2
rect field_far 0,50,320,8 10
rect field_mid 0,58,320,10 10
rect field_near 0,68,320,14 2
line field_mark_1 20,62 24,58 c2
line field_mark_2 60,64 64,60 c2
line field_mark_3 150,62 154,58 c2
line field_mark_4 210,64 214,60 c2
line field_mark_5 280,62 284,58 c2
line field_mark_6 40,74 44,70 c10
line field_mark_7 110,76 114,72 c10
line field_mark_8 250,74 254,70 c10
line field_mark_9 300,76 304,72 c10
rect tree_a_trunk 60,56,6,20 6 e0
poly tree_a_crown 40,52 62,40 86,48 84,62 44,64 2
poly tree_a_lit 46,50 62,43 78,48 76,55 50,55 10
rect tree_b_trunk 246,54,6,22 6 e0
poly tree_b_crown 226,50 248,38 272,46 270,60 230,62 2
poly tree_b_lit 232,48 248,41 264,46 262,53 236,53 10
line wire_top 0,66 320,66 c0
line wire_mid 0,72 320,72 c0
line wire_low 0,78 320,78 c0
rect post_1 6,58,5,24 6 e0
rect post_2 38,59,4,23 6 e0
rect post_3 70,58,5,24 6 e0
rect post_4 102,59,4,23 6 e0
rect post_7 226,59,4,23 6 e0
rect post_8 258,58,5,24 6 e0
rect post_9 290,59,4,23 6 e0
rect post_10 314,58,5,24 6 e0
line post_lit_1 10,59 10,80 c14
line post_lit_2 74,59 74,80 c14
line post_lit_3 262,59 262,80 c14
rect gate_post_l 126,54,6,28 6 e0
rect gate_post_r 194,54,6,28 6 e0
rect gate_rail_top 128,56,68,5 6 e0
rect gate_rail_2 128,65,68,4 6 e0
rect gate_rail_3 128,73,68,4 6 e0
rect gate_rail_bot 128,80,68,5 6 e0
poly gate_brace 132,83 192,60 192,67 138,84 6 e0
line gate_lit_top 128,56 196,56 c14
rect gate_hinge 124,58,4,3 0
rect gate_hinge_2 124,74,4,3 0
rect gate_open_post_l 126,54,6,28 6 e0
rect gate_open_post_r 194,54,6,28 6 e0
poly gate_open_leaf 132,58 154,50 162,76 140,84 6 e0
line gate_open_brace 136,60 158,53 c0
line gate_open_brace2 138,78 160,71 c0
rect gate_open_shade 130,84,66,6 0
rect road_1 0,82,320,14 6
rect road_2 0,96,320,18 6
rect road_3 0,114,320,22 6
poly dust_1 30,88 62,86 78,92 40,96 14
poly dust_2 180,104 216,102 232,110 190,114 14
poly dust_3 70,122 122,118 142,128 84,134 14
poly dust_4 228,126 282,122 300,132 240,136 14
poly shadow_fence 4,84 316,84 308,90 14,90 0
poly shadow_gate 126,88 200,86 194,98 134,100 0
line rut_1 96,136 100,120 110,106 122,96 c0
line rut_1b 108,136 112,120 122,106 134,98 c0
line rut_2 150,136 148,120 146,106 144,98 c0
dots stones 12,100 44,110 96,98 150,108 206,96 268,112 300,104 60,130 130,132 250,130 c15
dots specks 20,92 80,112 118,104 170,118 232,98 288,126 50,122 200,134 c0
dots leaf_glint_1 30,40 34,44 26,44 c14
dots leaf_glint_2 100,40 104,44 96,44 c14
dots leaf_glint_3 180,40 184,44 176,44 c14`,
    cycles: [
      { name: "clouds", areas: ["cloud_a", "cloud_b"], style: "scroll", dir: "right", ms: 180 },
      {
        name: "leaf_glints",
        areas: ["leaf_glint_1", "leaf_glint_2", "leaf_glint_3"],
        colors: [14, 10],
        style: "pingpong",
        scatter: true,
        ms: 600
      }
    ],
    overlays: [{ object: "old_radio", at: [70, 96] }, { object: "gate_key", at: [220, 104] }]
  },
  orchard_gate: {
    version: 1,
    shot: "Palette noon: a young woman looking north through the open orchard gate at 8am; {gate sign} nailed on the post, {gate} swung back, {fence} and {wire} running both ways, {path} going north through the gap, {orchard} apple trees beyond, {grass} and trodden {earth} at her feet, {sun} low and bright. moves: dew glints on the ground and two leaves on the trees.",
    draw: `rect sky 0,0,320,34 9
rect sky_low 0,26,320,8 11
ellipse sun 258,14,9,9 14
rect ground_far 0,34,320,20 10
ellipse tree_a 18,42,26,13 2
ellipse tree_a_lit 30,38,17,8 10
ellipse tree_b 74,40,24,13 2
ellipse tree_b_lit 86,36,15,8 10
poly leaf_a 62,34 68,32 66,38 10
poly leaf_b 88,30 94,28 92,34 10
ellipse tree_c 126,42,22,12 2
ellipse tree_c_lit 136,38,14,7 10
ellipse tree_d 196,40,24,13 2
ellipse tree_d_lit 208,36,15,8 10
ellipse tree_e 250,42,26,13 2
ellipse tree_e_lit 262,38,17,8 10
ellipse tree_f 304,41,24,12 2
ellipse tree_f_lit 312,37,15,7 10
rect ground_mid 0,54,320,26 2
poly path 136,80 182,80 168,54 150,54 6
rect ground_near 0,80,320,56 6
poly grass_corner_l 0,80 46,80 22,136 0,136 2
poly grass_corner_r 274,80 320,80 320,136 298,136 2
poly tuft_1 24,88 32,88 28,81 2
poly tuft_2 40,92 48,92 44,84 10
poly tuft_3 62,86 70,86 66,79 2
poly tuft_4 96,94 104,94 100,86 10
poly tuft_5 208,90 216,90 212,83 2
poly tuft_6 236,96 244,96 240,88 10
poly tuft_7 262,86 270,86 266,79 2
poly tuft_8 150,132 158,132 154,124 2
poly tuft_9 176,126 184,126 180,118 10
ellipse stone_1 60,112,4,3 7 e0
ellipse stone_2 250,116,4,3 7 e0
ellipse stone_3 118,126,3,2 7 e0
ellipse stone_4 196,104,3,2 7 e0
line dirt_crack_1 30,104 52,108 c0
line dirt_crack_2 84,124 110,128 c0
line dirt_crack_3 150,100 172,96 c0
line dirt_crack_4 220,132 248,128 c0
line dirt_crack_5 282,104 302,108 c0
line corner_blades_1 8,96 12,92 c10
line corner_blades_2 16,108 20,104 c10
line corner_blades_3 306,100 310,96 c10
line corner_blades_4 296,116 300,112 c10
line wire_l1 0,60 128,60 c0
line wire_l2 0,66 128,66 c0
line wire_r1 188,60 320,60 c0
line wire_r2 188,66 320,66 c0
rect fence_post_1 4,52,6,20 6 e0
rect fence_post_1_lit 8,52,2,20 14
rect fence_post_2 44,50,6,22 6 e0
rect fence_post_2_lit 48,50,2,22 14
rect fence_post_3 84,53,5,19 6 e0
rect fence_post_3_lit 87,53,2,19 14
rect fence_post_4 116,51,6,21 6 e0
rect fence_post_4_lit 120,51,2,21 14
rect fence_post_5 214,51,6,21 6 e0
rect fence_post_5_lit 218,51,2,21 14
rect fence_post_6 254,53,5,19 6 e0
rect fence_post_6_lit 257,53,2,19 14
rect fence_post_7 296,50,6,22 6 e0
rect fence_post_7_lit 300,50,2,22 14
poly fence_shadow_2 44,72 50,72 34,80 26,80 0
poly fence_shadow_3 84,72 89,72 74,80 68,80 0
poly fence_shadow_5 214,72 220,72 204,80 196,80 0
poly fence_shadow_6 254,72 259,72 244,80 238,80 0
poly gate_post_l_shadow 126,78 136,78 108,88 94,88 0
poly gate_shadow 178,78 244,78 212,90 148,90 0
rect gate_post_l 126,46,10,32 6 e0
rect gate_post_l_lit 132,46,4,32 14
rect gate_post_r 178,44,12,34 6 e0
rect gate_post_r_lit 186,44,4,34 14
rect gate_sign 162,52,26,14 6 e0
rect gate_sign_top 162,52,26,2 14
line gate_sign_grain 165,59 185,59 c0
line gate_sign_grain_2 172,62 186,62 c0
poly gate_leaf 190,50 244,56 244,76 190,70 6 e0
line gate_leaf_rail_1 191,55 243,61 c14
line gate_leaf_rail_2 191,62 243,68 c14
line gate_leaf_rail_3 191,69 243,75 c14
line gate_leaf_board_1 214,53 214,73 c0
line gate_leaf_board_2 230,55 230,75 c0
line gate_leaf_brace 194,69 240,58 c0
line dew_glint_1 52,96 56,96 c15
line dew_glint_2 58,100 62,100 c15
line dew_glint_3 104,88 108,88 c15
line dew_glint_4 112,92 115,92 c15
line dew_glint_5 224,94 228,94 c15
line dew_glint_6 232,98 235,98 c15
line dew_glint_7 138,110 142,110 c15
line dew_glint_8 268,108 272,108 c15`,
    cycles: [
      {
        name: "dew",
        areas: [
          "dew_glint_1",
          "dew_glint_2",
          "dew_glint_3",
          "dew_glint_4",
          "dew_glint_5",
          "dew_glint_6",
          "dew_glint_7",
          "dew_glint_8"
        ],
        colors: [15, 11, 9],
        style: "pingpong",
        scatter: true,
        ms: 420
      },
      { name: "leaves", areas: ["leaf_a", "leaf_b"], colors: [10, 2], style: "flicker", ms: [500, 1500] }
    ],
    overlays: []
  },
  orchard_path: {
    version: 1,
    shot: "forest palette; the path running north between two rows of apple trees to the big old tree at the end of the row, red apples in its canopy, dappled black shadows across green sunlit ground; {path}, {tree}, {canopy}, {branches}, {apples}, {grass}, {shadow}; moves: sunlight flickering through the leaves.",
    draw: `rect sky 0,0,320,56 10
rect sky_band 0,56,320,6 14
rect grass_far 0,62,320,16 10
rect grass_mid 0,78,320,20 2
rect grass_near 0,98,320,38 2
poly path 106,136 214,136 172,94 148,94 14 e0
dots tuft_1 24,112 28,114 22,116 c10
dots tuft_2 42,124 46,122 50,126 c10
dots tuft_3 70,110 74,113 68,116 c10
dots tuft_4 92,130 96,127 100,132 c10
dots tuft_5 232,116 236,114 240,118 c10
dots tuft_6 256,126 260,123 264,128 c10
dots tuft_7 286,110 290,113 294,110 c10
dots tuft_8 300,128 304,125 c10
dots tuft_9 12,132 16,129 c10
dots tuft_10 198,118 202,121 c10
dots far_mark_1 30,70 34,68 38,71 c2
dots far_mark_2 84,66 88,69 c2
dots far_mark_3 230,68 234,66 238,69 c2
dots far_mark_4 280,70 284,68 c2
dots path_gravel_1 124,128 130,124 136,130 142,126 c12
dots path_gravel_2 160,120 166,124 172,118 178,124 c12
dots path_gravel_3 186,130 192,126 198,130 c12
dots path_gravel_4 154,110 160,106 166,110 c12
dots path_gravel_5 158,102 164,100 c12
dots path_moss_1 118,132 122,130 c10
dots path_moss_2 196,120 200,122 c10
dots path_moss_3 148,114 152,112 c10
poly shadow_1 0,100 320,88 320,96 0,108 0
poly shadow_2 0,126 320,116 320,124 0,134 0
poly shadow_3 0,74 320,68 320,72 0,80 0
poly tree_l_far_trunk 128,96 136,96 134,80 130,80 12 e0
ellipse tree_l_far_canopy 132,76,14,10 2
poly tree_r_far_trunk 184,96 192,96 190,80 186,80 12 e0
ellipse tree_r_far_canopy 188,76,14,10 2
poly old_trunk 146,102 176,102 170,54 152,54 12 e0
poly old_root_l 136,102 148,102 148,96 132,94 12 e0
poly old_root_r 174,102 186,102 190,94 174,96 12 e0
ellipse old_canopy_1 160,34,64,32 2
ellipse old_canopy_2 118,44,34,22 2
ellipse old_canopy_3 202,44,34,22 2
ellipse old_canopy_4 138,18,34,20 2
ellipse old_canopy_5 184,18,34,20 2
ellipse old_canopy_6 160,56,46,18 2
ellipse old_lit_1 112,34,18,12 10
ellipse old_lit_2 150,16,20,12 10
ellipse old_lit_3 192,28,18,12 10
ellipse old_lit_4 134,52,16,10 10
ellipse old_lit_5 176,46,16,10 10
ellipse old_lit_6 210,50,12,9 10
ellipse old_hole_1 130,12,7,5 14
ellipse old_hole_2 176,8,6,4 14
ellipse old_hole_3 200,54,5,4 14
ellipse old_hole_4 108,52,5,4 14
ellipse old_apple_1 122,42,3,3 12
ellipse old_apple_2 140,30,3,3 12
ellipse old_apple_3 156,48,3,3 12
ellipse old_apple_4 172,24,3,3 12
ellipse old_apple_5 190,44,3,3 12
ellipse old_apple_6 148,60,3,3 12
ellipse old_apple_7 206,34,3,3 12
ellipse old_apple_8 130,60,3,3 12
ellipse old_apple_9 178,58,3,3 12
ellipse old_apple_10 164,12,3,3 12
poly tree_l_mid_trunk 96,112 112,112 108,72 100,72 12 e0
ellipse tree_l_mid_canopy 104,62,26,18 2
ellipse tree_l_mid_lit 98,56,12,8 10
ellipse tree_l_mid_apple_1 94,64,2,2 12
ellipse tree_l_mid_apple_2 114,68,2,2 12
poly tree_r_mid_trunk 208,112 224,112 220,72 212,72 12 e0
ellipse tree_r_mid_canopy 216,62,26,18 2
ellipse tree_r_mid_lit 222,56,12,8 10
ellipse tree_r_mid_apple_1 226,64,2,2 12
ellipse tree_r_mid_apple_2 206,68,2,2 12
poly tree_l_trunk 46,136 78,136 72,52 54,52 12 e0
ellipse tree_l_canopy_1 30,26,64,32 2
ellipse tree_l_canopy_2 74,10,48,24 2
ellipse tree_l_lit_1 18,14,22,13 10
ellipse tree_l_lit_2 70,2,18,11 10
ellipse tree_l_hole_1 66,4,6,4 14
ellipse tree_l_apple_1 30,44,3,3 12
ellipse tree_l_apple_2 58,28,3,3 12
ellipse tree_l_apple_3 76,50,3,3 12
poly tree_r_trunk 242,136 274,136 266,52 248,52 12 e0
ellipse tree_r_canopy_1 290,26,64,32 2
ellipse tree_r_canopy_2 246,10,48,24 2
ellipse tree_r_lit_1 302,14,22,13 10
ellipse tree_r_lit_2 250,2,18,11 10
ellipse tree_r_hole_1 254,6,6,4 14
ellipse tree_r_apple_1 290,44,3,3 12
ellipse tree_r_apple_2 262,28,3,3 12
ellipse tree_r_apple_3 244,50,3,3 12`,
    cycles: [
      {
        name: "leaf_light",
        areas: ["old_hole_1", "old_hole_2", "tree_l_hole_1", "tree_r_hole_1"],
        colors: [14, 10],
        style: "flicker",
        ms: [700, 2000]
      }
    ],
    overlays: []
  },
  old_tree: {
    version: 1,
    shot: "noon palette; the wide old apple tree at the end of the row, its low heavy canopy lit from the right and its solid black shadow thrown left; the south path leaving the bottom of the frame and the west path running off to the stone well; a plank shed door east; {tree} stands over the grass at the head of the row; moves: nothing",
    draw: `rect sky 0,0,320,44 9
rect sky_band 0,35,320,10 11
ellipse sun 250,20,12,12 14
ellipse sun_core 250,20,6,6 15
rect hedge 0,44,320,10 2 e0
dots hedge_top 4,44 18,43 32,44 46,43 60,44 74,43 88,44 102,43 116,44 130,43 144,44 158,43 172,44 186,43 200,44 214,43 228,44 242,43 256,44 270,43 284,44 298,43 312,44 c10
dots hedge_dark 12,50 44,51 76,50 108,51 140,50 172,51 204,50 236,51 268,50 300,51 c0
rect grass_far 0,54,320,18 10
dots grass_far_marks 10,58 26,63 42,57 58,61 74,66 92,58 108,64 124,59 142,65 158,58 176,63 194,58 210,66 228,60 246,64 264,57 282,62 300,58 314,64 c2
rect grass_mid 0,72,320,30 2
dots grass_mid_marks 6,76 22,82 40,78 56,86 72,80 90,88 106,78 124,84 140,90 158,80 174,86 190,92 208,82 226,88 244,78 262,86 280,82 298,90 314,80 c10
rect grass_near 0,102,320,34 10
dots grass_near_marks 4,106 20,112 38,108 54,118 70,110 88,120 104,108 120,118 136,112 152,124 168,110 184,118 200,112 216,122 232,108 248,118 264,112 280,124 296,116 312,108 c2
rect apple_far_trunk 30,74,6,16 6 e0
ellipse apple_far_canopy 33,68,18,13 2 e0
ellipse apple_far_lit 40,62,10,7 10
ellipse apple_far_shadow 14,90,16,4 0
rect apple_near_trunk 74,80,8,18 6 e0
ellipse apple_near_canopy 78,70,24,16 2 e0
ellipse apple_near_lit 90,62,12,9 10
ellipse apple_near_shadow 48,100,22,5 0
rect apple_r_trunk 232,78,7,18 6 e0
ellipse apple_r_canopy 235,70,20,14 2 e0
ellipse apple_r_lit 244,62,11,8 10
ellipse apple_r_shadow 206,98,20,5 0
rect shed_wall 254,52,66,52 6 e0
rect shed_roof 248,44,76,9 6 e0
rect shed_roof_lit 248,44,76,2 14
line shed_plank_a 262,52 262,104 c0
line shed_plank_b 270,52 270,104 c0
line shed_plank_c 310,52 310,104 c0
rect shed_door 280,62,26,42 6 e0
line shed_door_plank 288,62 288,104 c0
line shed_door_plank2 298,62 298,104 c0
dots shed_knob 302,86 c14
rect shed_shadow 254,103,66,6 0
poly path_south 122,136 200,136 174,114 154,114 6
line path_rut_l 138,136 158,116 c0
line path_rut_r 186,136 168,116 c0
dots path_south_grit 130,132 150,122 166,130 178,118 143,127 c14
poly path_west 0,104 154,112 154,118 0,126 6
dots path_west_grit 12,110 34,115 58,107 80,117 104,111 126,118 144,113 c14
ellipse tree_shadow 92,118,48,9 0
poly tree_root_l 132,108 118,112 119,115 133,110 6 e0
poly tree_root_r 156,108 170,112 169,115 155,110 6 e0
poly tree 132,108 156,108 150,70 140,68 6 e0
line tree_bark 137,104 141,72 c0
line tree_bark_b 148,105 146,74 c0
poly tree_branch_l 139,78 98,56 92,52 97,50 142,72 6 e0
poly tree_branch_r 149,76 192,60 198,56 192,54 147,70 6 e0
poly tree_branch_mid 144,74 139,50 143,48 148,68 6 e0
ellipse tree_canopy_main 140,58,62,30 2 e0
ellipse tree_canopy_l 104,62,30,20 2 e0
ellipse tree_canopy_r 180,60,28,19 2 e0
ellipse tree_canopy_top 146,40,34,15 2 e0
ellipse tree_lit_r 174,46,24,13 10
ellipse tree_lit_top 132,38,20,9 10
line tree_edge 84,76 108,84 138,88 170,84 196,74 c0
dots tree_marks 96,52 112,64 126,50 140,66 158,58 172,68 118,74 150,80 186,54 c10
dots tree_marks_b 104,58 132,72 164,50 148,62 178,66 92,68 c0
dots foreground_tufts 6,132 26,128 46,134 66,130 86,134 106,128 126,134 146,130 166,134 186,128 206,134 226,130 246,134 266,128 286,134 306,130 c2`,
    cycles: [],
    overlays: []
  },
  tool_shed: {
    version: 1,
    shot: "In the lamplight palette, the tool shed at 8am: the wide east doorway blazing with sun and throwing a yellow wedge across the floor, the west door open on the pale blue dawn and the old tree, rusty {tools} on nails, a dewy {web} in the top-left corner, the {shovel} leaning at the wall (its sprite, not drawn); moves: the dew on the web and the dust in the sunbeam.",
    draw: `rect roof 0,0,320,22 0
line roof_rafter_1 40,0 40,22 c6
line roof_rafter_2 120,0 120,22 c6
line roof_rafter_3 200,0 200,22 c6
line roof_rafter_4 280,0 280,22 c6
rect beam 0,22,320,7 6
line beam_shadow 0,22 320,22 c0
line beam_lip 0,28 320,28 c0
rect wall 0,29,320,71 6
line plank_1 40,29 40,100 c0
line plank_2 84,29 84,100 c0
line plank_3 128,29 128,100 c0
line plank_4 172,29 172,100 c0
line plank_5 216,29 216,100 c0
line plank_6 260,29 260,100 c0
line plank_7 300,29 300,100 c0
rect wdoor_frame 0,30,62,74 0
rect wdoor 6,38,50,60 9
rect wground 6,84,50,14 1
poly wtree 28,44 40,44 42,98 26,98 0
poly wtree_branch 38,52 20,40 24,36 40,48 0
rect edoor_frame 246,26,74,78 0
rect edoor 250,30,66,66 14
rect edoor_glow 252,32,62,36 mix:14,15@0.5
rect edoor_ground 250,84,66,12 6
poly barn_roof 262,84 278,72 294,84 6
rect barn_body 266,84,24,12 6
rect rake_handle 98,40,4,46 0
rect rake_head 82,86,36,5 0
rect rake_t1 84,91,2,6 0
rect rake_t2 92,91,2,6 0
rect rake_t3 100,91,2,6 0
rect rake_t4 108,91,2,6 0
rect hoe_handle 146,38,4,48 0
poly hoe_blade 134,86 162,86 158,98 138,98 0
line hoe_glint 138,88 158,88 c9
rect saw_handle 174,56,10,16 4 e0
poly saw_blade 184,58 214,44 218,52 188,66 0 e0
line saw_glint 186,58 214,46 c9
ellipse rope_coil 228,72,9,12 6 e0
ellipse rope_hole 228,72,4,6 0
dots nails 100,38 146,36 176,54 228,58 c9
rect floor 0,100,320,36 6
poly lit 250,100 250,114 216,136 58,136 mix:14,6@0.5
poly lit_core 250,102 250,112 196,136 128,136 14
line floor_join 0,100 320,100 c0
line floor_h1 0,112 320,112 c0
line floor_h2 0,126 320,126 c0
line floor_v1 80,100 52,136 c0
line floor_v2 120,100 100,136 c0
line floor_v3 160,100 160,136 c0
line floor_v4 200,100 212,136 c0
line floor_v5 240,100 268,136 c0
line web_r1 0,30 44,30 c9
line web_r2 0,30 38,58 c9
line web_r3 0,30 12,78 c9
line web_a1 16,30 11,41 0,46 c9
line web_a2 30,30 21,51 0,60 c9
line web_a3 42,30 30,66 0,74 c9
dots web_dew 16,30 30,30 42,30 11,41 6,54 c9
dots web_dew2 19,44 0,60 28,51 9,66 c14
dots dust_motes 140,130 170,120 215,128 170,110 100,135 c14
dots dust_motes2 225,124 120,133 150,112 190,116 c9`,
    cycles: [
      {
        name: "dew",
        areas: ["web_dew", "web_dew2"],
        colors: [9, 14],
        style: "pingpong",
        ms: 900,
        scatter: true
      },
      {
        name: "dust",
        areas: ["dust_motes", "dust_motes2"],
        colors: [14, 9],
        style: "pingpong",
        ms: 1400,
        scatter: true
      }
    ],
    overlays: [{ object: "shovel", at: [64, 74] }]
  },
  barn: {
    version: 1,
    shot: "palette lamplight; inside a dim red barn at morning, a wide open door on the right lets in bright light, a ladder climbs to a hayloft, a west doorway leads to the tool shed; {door} {ladder} {hay} {hayloft} {beam} {floor} {wall} {west door}; moves: nothing",
    draw: `rect wall_bg 0,0,320,136 6 e0
line wall_plank_1 16,0 16,136 c0
line wall_plank_2 32,0 32,136 c0
line wall_plank_3 48,0 48,136 c0
line wall_plank_4 64,0 64,136 c0
line wall_plank_5 80,0 80,136 c0
line wall_plank_6 96,0 96,136 c0
line wall_plank_7 112,0 112,136 c0
line wall_plank_8 128,0 128,136 c0
line wall_plank_9 144,0 144,136 c0
line wall_plank_10 160,0 160,136 c0
line wall_plank_11 176,0 176,136 c0
line wall_plank_12 192,0 192,136 c0
line wall_plank_13 208,0 208,136 c0
line wall_plank_14 224,0 224,136 c0
line wall_plank_15 240,0 240,136 c0
line wall_plank_16 256,0 256,136 c0
line wall_plank_17 272,0 272,136 c0
line wall_plank_18 288,0 288,136 c0
line wall_plank_19 304,0 304,136 c0
dots wall_knots 24,40 72,88 120,30 168,70 216,20 264,96 312,60 c0
rect outside_sky 168,16,104,40 9 e0
rect outside_ground 168,56,104,56 14 e0
line outside_horizon 168,56 272,56 c6
poly outside_hill 168,56 192,48 222,54 252,44 272,50 272,56 168,56 6 e0
rect floor_back 0,96,320,16 6 e0
rect floor_mid 0,112,320,12 6 e0
rect floor_front 0,124,320,12 6 e0
line floor_line1 0,100 320,100 c0
line floor_line2 0,116 320,116 c0
line floor_line3 0,128 320,128 c0
dots floor_marks 20,104 80,108 140,120 200,112 260,124 300,104 c0
poly light_floor 168,100 272,100 232,130 132,130 14 e6
rect door_frame_left 164,12,4,108 4 e0
rect door_frame_right 272,12,4,108 4 e0
rect door_frame_top 164,12,112,4 4 e0
rect door_frame_bottom 164,116,112,4 4 e0
poly door_panel 142,20 168,28 168,108 142,116 4 e0
line door_plank1 148,24 148,112 c0
line door_plank2 156,26 156,110 c0
line door_plank3 164,28 164,108 c0
rect door_handle 160,68,4,4 14 e0
rect west_opening 0,44,36,68 1 e0
rect west_frame_left 0,40,4,76 6 e0
rect west_frame_right 32,40,4,76 6 e0
rect west_frame_top 0,40,36,4 6 e0
poly west_door_panel 36,44 60,50 60,102 36,108 6 e0
line west_door_plank1 44,48 44,104 c0
line west_door_plank2 52,50 52,102 c0
poly door_shadow 168,108 272,108 252,130 142,130 0
poly west_shadow 36,108 60,108 80,120 20,120 0
ellipse hay_shadow1 230,118,32,6 0
ellipse hay_shadow2 200,124,24,5 0
ellipse hay_shadow3 150,126,20,4 0
poly ladder_shadow 70,110 92,110 102,120 60,120 0
ellipse hay_pile1 230,108,30,12 14 e6
ellipse hay_pile2 200,116,24,10 14 e6
ellipse hay_pile3 150,118,20,8 14 e6
dots hay_marks1 220,104 240,108 230,112 250,104 210,112 c6
dots hay_marks2 190,114 210,118 170,118 160,120 c6
line hay_stroke1 220,104 230,108 c6
line hay_stroke2 240,108 250,104 c6
line hay_stroke3 200,116 210,112 c6
rect ladder_left 70,18,6,92 6 e0
rect ladder_right 86,18,6,92 6 e0
rect rung1 70,30,22,4 14 e0
rect rung2 70,42,22,4 14 e0
rect rung3 70,54,22,4 14 e0
rect rung4 70,66,22,4 14 e0
rect rung5 70,78,22,4 14 e0
rect rung6 70,90,22,4 14 e0
rect rung7 70,102,22,4 14 e0
line ladder_grain1 74,22 74,106 c0
line ladder_grain2 82,22 82,106 c0
rect loft_opening 50,0,140,24 0 e6
rect loft_floor 50,20,140,8 6 e0
rect loft_rail 50,16,140,4 4 e0
poly loft_hay 60,2 170,2 170,18 60,18 14 e6
dots hay_loft_marks 70,6 90,10 110,4 130,12 150,8 160,14 c6
line loft_beam 50,24 190,24 c0
rect beam_main 0,0,320,10 6 e0
rect beam_main_dark 0,8,320,2 0
rect beam_side 0,70,320,6 6 e0
line beam_side_grain 0,72 320,72 c0`,
    cycles: [],
    overlays: []
  },
  hayloft: {
    version: 1,
    shot: "noon palette; a hayloft under a barn roof: two stacks of yellow hay bales flank a pale shaft of morning light rising from the open {hatch} in the plank floor, with dust turning in it and the {ladder} going down into the dark below; moves: the dust motes in the light (dust).",
    draw: `rect wall 0,0,320,136 6
line plank_1 16,4 16,112 c0
line plank_2 48,4 48,112 c0
line plank_3 80,4 80,112 c0
line plank_4 112,4 112,112 c0
line plank_5 144,4 144,112 c0
line plank_6 176,4 176,112 c0
line plank_7 208,4 208,112 c0
line plank_8 240,4 240,112 c0
line plank_9 272,4 272,112 c0
line plank_10 304,4 304,112 c0
poly roof_l 0,0 160,0 0,56 6
poly roof_r 160,0 320,0 320,56 6
line rafter_l1 0,48 137,0 c0
line rafter_l2 0,36 103,0 c0
line rafter_l3 0,24 69,0 c0
line rafter_l4 0,12 34,0 c0
line rafter_r1 160,8 297,56 c0
line rafter_r2 160,20 263,56 c0
line rafter_r3 160,32 229,56 c0
line rafter_r4 160,44 194,56 c0
line eave_l 0,56 160,0 c0
line eave_r 160,0 320,56 c0
rect bale_a1 -2,92,39,20 14 e0
rect bale_a2 37,92,39,20 14 e0
rect bale_a3 76,92,39,20 14 e0
rect bale_a4 18,72,39,20 14 e0
rect bale_a5 57,72,39,20 14 e0
rect bale_a6 37,52,39,20 14 e0
rect bale_b1 204,92,39,20 14 e0
rect bale_b2 243,92,39,20 14 e0
rect bale_b3 282,92,39,20 14 e0
rect bale_b4 220,72,39,20 14 e0
rect bale_b5 259,72,39,20 14 e0
rect bale_b6 239,52,39,20 14 e0
line twine_a1a 10,92 10,112 c6
line twine_a1b 25,92 25,112 c6
line twine_a2a 49,92 49,112 c6
line twine_a2b 64,92 64,112 c6
line twine_a3a 88,92 88,112 c6
line twine_a3b 103,92 103,112 c6
line twine_a4a 30,72 30,92 c6
line twine_a4b 45,72 45,92 c6
line twine_a5a 69,72 69,92 c6
line twine_a5b 84,72 84,92 c6
line twine_a6a 49,52 49,72 c6
line twine_a6b 64,52 64,72 c6
line twine_b1a 216,92 216,112 c6
line twine_b1b 231,92 231,112 c6
line twine_b2a 255,92 255,112 c6
line twine_b2b 270,92 270,112 c6
line twine_b3a 294,92 294,112 c6
line twine_b3b 309,92 309,112 c6
line twine_b4a 232,72 232,92 c6
line twine_b4b 247,72 247,92 c6
line twine_b5a 271,72 271,92 c6
line twine_b5b 286,72 286,92 c6
line twine_b6a 251,52 251,72 c6
line twine_b6b 266,52 266,72 c6
dots straw_dark 8,100 30,96 52,104 70,98 90,106 24,80 44,76 66,86 46,60 58,66 212,100 240,104 262,98 290,104 230,80 252,86 276,80 248,60 262,64 c6
dots straw_light 14,96 44,100 84,102 34,86 62,78 54,58 220,96 250,100 288,98 236,86 268,76 252,58 c15
rect hay_shadow_l 0,112,118,4 0
rect hay_shadow_r 204,112,116,4 0
rect floor 0,112,320,24 6
line floor_line1 0,120 320,120 c0
line floor_line2 0,128 320,128 c0
line floor_seam1 34,112 34,136 c0
line floor_seam2 78,112 78,136 c0
line floor_seam3 236,112 236,136 c0
line floor_seam4 280,112 280,136 c0
rect hatch 118,112,84,24 0
rect ladder_rail_l 136,112,4,24 6 e0
rect ladder_rail_r 178,112,4,24 6 e0
rect ladder_rung1 136,116,46,3 6 e0
rect ladder_rung2 136,121,46,3 6 e0
rect ladder_rung3 136,125,46,3 6 e0
rect ladder_rung4 136,128,46,3 6 e0
rect ladder_rung5 136,131,46,3 6 e0
poly shaft 118,112 202,112 232,26 160,2 88,26 14
dots dust 140,104 170,100 152,96 184,92 126,88 160,86 196,82 144,80 172,76 132,72 190,66 158,62 120,84 204,58 148,54 178,50 130,46 166,42 142,34 178,30 160,22 150,28 172,18 c15`,
    cycles: [{ name: "dust", areas: ["dust"], colors: [15, 14], style: "pingpong", scatter: true, ms: 900 }],
    overlays: []
  },
  well: {
    version: 1,
    shot: "noon palette; a low stone well with a wooden post, rope and bucket; {well}, {water}, {bucket}, {rope}, {tree}, {path}, {sun}; moves: water glints twinkle.",
    draw: `rect sky 0,0,320,44 9
rect sky_band 0,32,320,12 11
ellipse sun 268,18,11,11 14
rect ground_far 0,44,320,18 10
rect ground_mid 0,62,320,30 2
rect ground_near 0,92,320,44 10
poly path 0,120 70,102 105,96 120,104 50,136 0,136 6 e0
poly path_lit 0,124 60,108 90,102 100,106 40,136 0,136 14 e0
poly path_stone1 30,118 38,116 36,122 28,124 11 e0
poly path_stone2 65,110 72,108 70,114 62,116 15 e0
poly path_stone3 90,104 98,102 96,108 88,110 11 e0
dots path_marks 10,128 22,122 48,114 78,106 96,102 c6
poly tree_trunk 236,122 246,72 254,56 262,72 272,122 6 e0
poly tree_trunk_lit 246,72 252,60 256,72 250,122 14 e0
line branch1 250,70 230,54 c6
line branch2 254,66 278,50 c6
line branch3 248,80 220,70 c6
line branch4 258,80 286,70 c6
ellipse leaf1 220,44,22,16 2 e0
ellipse leaf2 260,38,24,18 2 e0
ellipse leaf3 240,26,20,14 10 e0
ellipse leaf4 285,44,18,14 2 e0
ellipse leaf5 205,56,16,12 2 e0
ellipse leaf6 270,58,18,12 10 e0
ellipse leaf7 230,60,14,10 2 e0
ellipse leaf_lit1 225,40,8,5 10 e0
ellipse leaf_lit2 260,34,9,6 14 e0
ellipse leaf_lit3 245,24,7,5 10 e0
ellipse leaf_lit4 288,42,6,4 14 e0
line leaf_vein1 220,44 232,40 c6
line leaf_vein2 260,38 272,34 c6
line leaf_vein3 240,26 250,22 c6
ellipse well_shadow 150,120,52,12 0
rect post 148,38,6,46 6 e0
rect post_lit 148,38,2,46 14 e0
rect beam 126,34,48,6 6 e0
rect beam_lit 126,34,48,2 14 e0
poly well_body 102,82 198,82 192,118 108,118 11 e0
rect stone1 110,86,18,8 15 e0
rect stone2 132,86,20,8 11 e0
rect stone3 156,86,18,8 15 e0
rect stone4 178,86,12,8 11 e0
rect stone5 112,96,16,8 11 e0
rect stone6 132,96,18,8 15 e0
rect stone7 154,96,20,8 11 e0
rect stone8 176,96,14,8 15 e0
rect stone9 114,106,18,8 15 e0
rect stone10 136,106,16,8 11 e0
rect stone11 156,106,18,8 15 e0
rect stone12 178,106,12,8 11 e0
line crack1 128,84 128,118 c0
line crack2 168,84 168,118 c0
ellipse well_rim_outer 150,80,50,14 15 e0
ellipse well_rim_mid 150,82,50,12 11 e0
ellipse well_hole 150,82,40,10 0 e0
ellipse well_water 150,82,36,8 9 e0
line glint1 134,80 140,80 c15
line glint2 146,82 152,82 c11
line glint3 158,80 164,80 c15
line glint4 150,84 156,84 c11
line glint5 140,84 144,84 c15
line glint6 162,84 168,84 c11
line rope 150,40 150,66 c6
line rope_lit 151,40 151,66 c14
poly bucket 142,66 158,66 155,80 145,80 6 e0
poly bucket_lit 144,67 150,67 149,79 145,79 14 e0
line handle 142,66 150,60 158,66 c6
line tuft1 40,110 40,102 c2
line tuft2 42,110 44,103 c2
line tuft3 80,120 78,112 c2
line tuft4 200,118 202,110 c2
line tuft5 220,126 218,118 c2
line tuft6 280,118 282,110 c2
ellipse ground_stone1 60,126,8,4 11 e0
ellipse ground_stone2 100,118,6,3 15 e0
ellipse ground_stone3 210,128,10,4 11 e0
ellipse ground_stone4 270,124,8,4 15 e0`,
    cycles: [
      {
        name: "water_glint",
        areas: ["glint1", "glint2", "glint3", "glint4", "glint5", "glint6"],
        colors: [15, 11, 9],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    overlays: []
  },
  creek: {
    version: 1,
    shot: "noon palette; a shallow creek over smooth stones between orchard banks, with a stone well east and a low stone wall south; {creek}, {water}, {stones}, {well}, {wall}, {trees}, {orchard}, {glints}; moves: water glints.",
    draw: `rect sky 0,0,320,34 9
rect sky_horizon 0,28,320,8 11
ellipse sun 268,16,10,10 14 e15
ellipse sun_core 268,16,6,6 15
poly distant_left 0,34 120,34 120,48 90,56 50,52 0,46 2 e0
poly distant_right 200,34 320,34 320,48 280,54 240,50 200,44 2 e0
poly distant_mid 120,34 200,34 200,44 160,48 120,44 2 e0
poly distant_light_left 0,38 80,38 70,46 30,50 0,44 10 e0
poly distant_light_right 240,38 320,38 320,44 280,48 250,44 10 e0
poly bank_left_far 0,44 120,44 100,136 0,136 2 e0
poly bank_right_far 200,44 320,44 320,136 220,136 2 e0
poly bank_left_mid 0,70 110,70 85,136 0,136 10 e0
poly bank_right_mid 210,70 320,70 320,136 235,136 10 e0
poly bank_left_near 0,100 90,100 65,136 0,136 2 e0
poly bank_right_near 230,100 320,100 320,136 250,136 2 e0
poly creek_far 125,38 195,38 205,55 115,55 15 e0
poly creek_mid 115,55 205,55 220,85 100,85 11 e0
poly creek_near 100,85 220,85 245,136 65,136 9 e0
line water_row1 130,46 190,46 c15
line water_row2 125,54 195,54 c11
line water_row3 120,64 200,64 c15
line water_row4 115,74 205,74 c11
line water_row5 110,84 210,84 c15
line water_row6 105,96 215,96 c11
line water_row7 100,108 220,108 c15
line water_row8 95,120 225,120 c11
poly tree_left_shadow 0,70 40,70 25,136 0,136 0 e0
rect tree_left_trunk 35,40,12,70 6 e0
rect tree_left_trunk_light 37,40,4,70 14
line tree_left_bark 40,50 40,90 c0
poly tree_left_canopy 0,0 80,0 80,50 50,70 10,60 0,40 2 e0
poly tree_left_canopy_light 10,5 70,5 65,35 40,50 15,45 5,25 10 e0
line tree_left_branch1 40,40 20,20 c0
line tree_left_branch2 42,45 60,30 c0
dots tree_left_apples 20,20 40,30 60,25 30,15 50,10 c14
rect tree_right_trunk 275,35,12,60 6 e0
rect tree_right_trunk_light 277,35,4,60 14
poly tree_right_canopy 230,0 320,0 320,60 280,75 245,55 2 e0
poly tree_right_canopy_light 245,5 310,5 305,40 280,55 255,45 10 e0
dots tree_right_apples 250,20 270,30 290,25 300,15 260,10 c14
dots grass_left 10,80 14,84 20,78 28,86 34,82 c10
dots grass_left2 6,96 12,100 18,94 24,102 c2
dots grass_right 270,80 276,84 282,78 290,86 296,82 c10
dots grass_right2 264,96 270,100 276,94 282,102 c2
ellipse stone1_shadow 134,72,14,5 0
ellipse stone1 140,68,14,7 6 e0
ellipse stone1_lit 140,66,9,3 14
ellipse stone2_shadow 175,82,12,5 0
ellipse stone2 180,78,12,6 6 e0
ellipse stone2_lit 180,76,8,3 14
ellipse stone3_shadow 116,93,10,4 0
ellipse stone3 120,90,10,5 6 e0
ellipse stone3_lit 120,88,6,2 14
ellipse stone4_shadow 194,105,14,5 0
ellipse stone4 200,100,14,7 6 e0
ellipse stone4_lit 200,98,9,3 14
ellipse stone5_shadow 143,118,16,6 0
ellipse stone5 150,112,16,8 6 e0
ellipse stone5_lit 150,110,10,4 14
ellipse stone6_shadow 175,131,12,5 0
ellipse stone6 180,126,12,6 6 e0
ellipse stone6_lit 180,124,8,3 14
ellipse well_shadow 248,108,32,10 0
ellipse well_base 248,100,30,14 6 e0
ellipse well_base_lit 248,98,22,8 14
rect well_stone1 230,95,8,6 6 e0
rect well_stone2 240,92,8,6 14 e0
rect well_stone3 250,95,8,6 6 e0
rect well_stone4 260,92,8,6 14 e0
rect well_stone5 235,104,8,6 14 e0
rect well_stone6 245,106,8,6 6 e0
rect well_stone7 255,104,8,6 14 e0
ellipse well_rim 248,86,30,12 14 e0
ellipse well_rim_dark 248,88,22,9 6
ellipse well_opening 248,86,16,6 0
rect well_post_left 222,52,6,34 6 e0
rect well_post_right 268,52,6,34 6 e0
poly well_roof 216,52 278,52 270,38 224,38 6 e0
poly well_roof_light 224,40 270,40 266,48 228,48 14
rect well_bucket 240,62,16,12 6 e0
rect well_bucket_band 240,66,16,3 14
line well_rope 248,52 248,62 c0
ellipse well_glint 248,82,18,5 15 e14
line water_glint1 140,60 146,60 c15
line water_glint2 180,70 184,70 c11
line water_glint3 120,82 126,82 c15
line water_glint4 200,92 206,92 c11
line water_glint5 110,100 116,100 c15
line water_glint6 170,108 176,108 c11
line water_glint7 130,72 134,72 c15
line water_glint8 190,86 196,86 c11
rect wall_base 50,116,220,20 6 e0
rect wall_top 50,112,220,6 14 e0
rect wall_stone1 52,118,24,8 6 e0
rect wall_stone2 76,118,24,8 14 e0
rect wall_stone3 100,118,24,8 6 e0
rect wall_stone4 124,118,24,8 14 e0
rect wall_stone5 148,118,24,8 6 e0
rect wall_stone6 172,118,24,8 14 e0
rect wall_stone7 196,118,24,8 6 e0
rect wall_stone8 220,118,24,8 14 e0
rect wall_stone9 244,118,24,8 6 e0
rect wall_stone10 52,126,24,8 14 e0
rect wall_stone11 76,126,24,8 6 e0
rect wall_stone12 100,126,24,8 14 e0
rect wall_stone13 124,126,24,8 6 e0
rect wall_stone14 148,126,24,8 14 e0
rect wall_stone15 172,126,24,8 6 e0
rect wall_stone16 196,126,24,8 14 e0
rect wall_stone17 220,126,24,8 6 e0
rect wall_stone18 244,126,24,8 14 e0
line wall_mortar1 50,124 270,124 c0
line wall_mortar2 50,132 270,132 c0
line wall_mortar3 74,116 74,136 c0
line wall_mortar4 98,116 98,136 c0
line wall_mortar5 122,116 122,136 c0`,
    cycles: [
      {
        name: "water_glints",
        areas: [
          "water_glint1",
          "water_glint2",
          "water_glint3",
          "water_glint4",
          "water_glint5",
          "water_glint6",
          "water_glint7",
          "water_glint8"
        ],
        colors: [15, 11, 9],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    overlays: []
  },
  stone_wall: {
    version: 1,
    shot: "noon palette; a low mossy stone wall across an orchard field with a creek beyond; {wall}, {moss}, {creek}, {field}; moves: creek glints.",
    draw: `rect sky 0,0,320,30 9
rect sky_horizon 0,24,320,6 11
ellipse sun 248,16,9,9 14 e0
rect far_ground 0,30,320,10 2
poly far_hill_left 0,30 40,22 80,30 10
poly far_hill_right 240,30 280,22 320,30 10
dots far_tufts 12,32 48,35 96,33 160,34 224,32 280,35 c10
rect creek 0,40,320,18 9
rect creek_mid 0,44,320,10 11
rect creek_deep 0,52,320,6 9
line creek_bank_top 0,40 320,40 c0
line creek_bank_bottom 0,58 320,58 c0
line creek_glint_1 20,44 24,44 c15
line creek_glint_2 40,48 43,48 c15
line creek_glint_3 70,42 74,42 c15
line creek_glint_4 100,50 104,50 c15
line creek_glint_5 130,46 134,46 c15
line creek_glint_6 160,43 163,43 c15
line creek_glint_7 190,49 194,49 c15
line creek_glint_8 220,45 223,45 c15
line creek_glint_9 250,52 254,52 c15
line creek_glint_10 280,47 284,47 c15
line creek_glint_11 300,44 303,44 c15
line creek_reeds_1 10,58 8,50 c2
line creek_reeds_2 310,58 312,50 c2
rect far_bank 0,58,320,8 2
rect far_bank_light 0,58,320,3 10
dots far_bank_moss 30,60 90,62 150,60 210,62 270,60 c10
ellipse far_tree_1 60,56,8,6 2 e0
ellipse far_tree_1_light 60,54,5,3 10
ellipse far_tree_2 180,56,7,6 2 e0
ellipse far_tree_2_light 180,54,4,3 10
ellipse far_tree_3 260,56,8,6 2 e0
ellipse far_tree_3_light 260,54,5,3 10
rect wall_stone_1 0,66,44,8 11 e0
rect wall_stone_2 44,66,44,8 11 e0
rect wall_stone_3 88,66,44,8 11 e0
rect wall_stone_4 132,66,44,8 11 e0
rect wall_stone_5 176,66,44,8 11 e0
rect wall_stone_6 220,66,44,8 11 e0
rect wall_stone_7 264,66,56,8 11 e0
rect wall_stone_8 0,74,38,8 11 e0
rect wall_stone_9 38,74,38,8 11 e0
rect wall_stone_10 76,74,38,8 11 e0
rect wall_stone_11 114,74,38,8 11 e0
rect wall_stone_12 152,74,38,8 11 e0
rect wall_stone_13 190,74,38,8 11 e0
rect wall_stone_14 228,74,38,8 11 e0
rect wall_stone_15 266,74,54,8 11 e0
rect wall_stone_16 0,82,48,8 11 e0
rect wall_stone_17 48,82,48,8 11 e0
rect wall_stone_18 96,82,48,8 11 e0
rect wall_stone_19 144,82,48,8 11 e0
rect wall_stone_20 192,82,48,8 11 e0
rect wall_stone_21 240,82,48,8 11 e0
rect wall_stone_22 288,82,32,8 11 e0
rect wall_top_1 0,66,44,2 15
rect wall_top_2 44,66,44,2 15
rect wall_top_3 88,66,44,2 15
rect wall_top_4 132,66,44,2 15
rect wall_top_5 176,66,44,2 15
rect wall_top_6 220,66,44,2 15
rect wall_top_7 264,66,56,2 15
rect wall_shade_1 0,72,44,2 9
rect wall_shade_2 88,72,44,2 9
rect wall_shade_3 176,72,44,2 9
rect wall_shade_4 266,72,54,2 9
line wall_crack_1 22,66 22,74 c0
line wall_crack_2 120,74 120,82 c0
line wall_crack_3 210,82 210,90 c0
line wall_crack_4 50,66 54,74 c0
line wall_crack_5 160,74 156,82 c0
line wall_crack_6 280,82 276,90 c0
ellipse moss_1 10,78,7,3 2 e0
ellipse moss_2 62,84,9,3 2 e0
ellipse moss_3 112,70,8,3 2 e0
ellipse moss_4 170,86,7,2 2 e0
ellipse moss_5 250,74,9,3 2 e0
ellipse moss_6 300,88,8,2 2 e0
ellipse moss_light_1 10,77,4,1 10
ellipse moss_light_2 62,83,5,1 10
ellipse moss_light_3 112,69,4,1 10
ellipse moss_light_4 170,85,4,1 10
ellipse moss_light_5 250,73,5,1 10
ellipse moss_light_6 300,87,4,1 10
rect wall_shadow 0,90,320,6 0
rect field_back 0,96,320,14 10
rect field_mid 0,110,320,14 2
rect field_front 0,124,320,12 10
rect field_sun 210,98,70,8 14
rect field_sun_2 40,116,50,6 14
line grass_1 20,104 18,100 c2
line grass_2 40,108 42,104 c2
line grass_3 80,102 78,98 c2
line grass_4 120,112 122,108 c2
line grass_5 160,104 158,100 c2
line grass_6 200,114 202,110 c2
line grass_7 240,106 238,102 c2
line grass_8 280,112 282,108 c2
line grass_9 60,122 58,118 c2
line grass_10 220,124 222,120 c2
dots flowers 30,110 100,106 150,118 260,104 c14
rect tree_left_trunk 52,56,8,44 6 e0
ellipse tree_left_canopy 56,44,26,18 2 e0
ellipse tree_left_light 56,40,18,12 10
dots tree_left_apples 46,38 60,34 70,46 c14
rect tree_right_trunk 260,56,8,44 6 e0
ellipse tree_right_canopy 264,44,26,18 2 e0
ellipse tree_right_light 264,40,18,12 10
dots tree_right_apples 254,38 268,34 278,46 c14`,
    cycles: [
      {
        name: "creek_glints",
        areas: [
          "creek_glint_1",
          "creek_glint_4",
          "creek_glint_5",
          "creek_glint_6",
          "creek_glint_7",
          "creek_glint_8",
          "creek_glint_11"
        ],
        colors: [15, 11, 9],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    overlays: []
  },
  cider_press: {
    version: 1,
    shot: "noon palette: the old cider press in the orchard grass at eight in the morning, a stone wall running north behind it and a row of wooden beehives east; a player might look at {press}, {screw}, {wall}, {grass}, {hives}, {bees}, {tree}, {apples}, {bucket}, {dew}; moves: the dew, glinting and shifting on the grass.",
    draw: `rect sky 0,0,320,44 9
rect sky_band 0,28,320,16 11
ellipse sun 264,14,10,10 14
ellipse far_tree_a 36,42,30,13 10
ellipse far_tree_b 96,44,24,11 10
ellipse far_tree_c 206,43,26,11 10
ellipse far_tree_d 262,45,24,10 10
ellipse far_tree_e 306,44,22,10 10
rect wall 0,44,320,22 6
rect wall_lit 0,44,320,3 14
rect stone_1 0,47,30,8 14
rect stone_2 32,47,26,8 14
rect stone_3 60,47,32,8 14
rect stone_4 94,47,24,8 14
rect stone_5 120,47,30,8 14
rect stone_6 152,47,26,8 14
rect stone_7 180,47,30,8 14
rect stone_8 212,47,24,8 14
rect stone_9 238,47,32,8 6
rect stone_10 272,47,26,8 14
rect stone_11 300,47,20,8 14
rect stone_12 0,57,28,8 14
rect stone_13 30,57,26,8 14
rect stone_14 58,57,30,8 14
rect stone_15 90,57,24,8 14
rect stone_16 116,57,30,8 14
rect stone_17 148,57,26,8 6
rect stone_18 176,57,32,8 14
rect stone_19 210,57,26,8 14
rect stone_20 238,57,30,8 14
rect stone_21 270,57,26,8 14
rect stone_22 298,57,22,8 14
rect grass_far 0,66,320,12 10
rect grass_mid 0,78,320,26 2
rect grass_near 0,104,320,32 2
dots grass_edge 10,104 46,104 82,104 118,104 154,104 190,104 226,104 262,104 298,104 c10
poly tuft_1 20,120 24,110 28,120 10
poly tuft_2 56,126 60,116 64,126 10
poly tuft_3 234,128 238,118 242,128 10
poly tuft_4 288,124 292,114 296,124 10
poly tuft_5 296,130 300,120 304,130 10
poly tuft_6 98,112 101,104 104,112 10
poly tuft_7 210,100 213,94 216,100 10
poly tuft_8 34,92 37,86 40,92 10
poly tuft_9 190,94 193,88 196,94 10
poly tuft_10 300,90 303,84 306,90 10
poly tuft_11 120,88 123,82 126,88 10
dots flowers 66,72 118,74 200,72 262,74 c15
line dew_1 90,116 95,115 c15
line dew_2 74,128 80,127 c11
line dew_3 26,108 31,107 c15
line dew_4 176,112 182,111 c11
line dew_5 224,132 230,131 c15
line dew_6 156,114 162,113 c11
line dew_7 244,126 250,125 c15
line dew_8 36,100 41,99 c11
line dew_9 300,116 306,115 c15
poly tree_trunk 50,134 66,134 60,96 54,96 6
poly tree_branch 58,106 70,102 72,106 60,112 6
ellipse tree_canopy 62,76,44,26 2
ellipse tree_lit_a 74,64,22,13 10
ellipse tree_lit_b 40,70,16,10 10
ellipse tree_lit_c 84,86,16,10 10
ellipse tree_apple_1 34,80,3,3 12
ellipse tree_apple_2 58,62,3,3 12
ellipse tree_apple_3 92,74,3,3 12
ellipse tree_apple_4 70,92,3,3 12
ellipse tree_apple_5 46,94,3,3 12
ellipse tree_apple_6 84,58,3,3 12
ellipse apple_fallen_1 22,122,4,3 12 e0
ellipse apple_fallen_2 38,130,4,3 12 e0
dots apple_stems 22,118 38,126 c0
poly press_shadow 88,128 120,118 206,118 214,126 190,134 104,134 0
rect press_post_l 128,58,10,52 6
rect press_post_l_lit 134,58,4,52 14
rect press_post_r 188,58,10,52 6
rect press_post_r_lit 194,58,4,52 14
rect press_beam 118,46,92,14 6
rect press_beam_lit 118,46,92,4 14
line press_grain 132,53 196,53 c0
rect press_bar 122,32,76,6 6
rect press_bar_lit 122,32,76,2 14
rect press_cap 150,36,18,10 0
rect press_screw 154,60,10,28 0
dots press_rust 158,62 160,70 156,78 162,84 c12
rect press_plate 142,88,34,8 6
rect press_plate_lit 142,88,34,2 14
rect press_bed 134,96,50,12 6
rect press_bed_lit 134,96,50,3 14
line press_bed_lines 138,104 180,104 c0
rect press_leg_l 132,108,10,16 6
rect press_leg_r 176,108,10,16 6
rect press_sill 130,116,58,7 6
poly bucket 200,116 216,116 213,130 203,130 6
rect bucket_lit 200,116,16,3 14
rect hive_a_box1 214,102,28,10 6
rect hive_a_box2 214,92,28,10 6
rect hive_a_box3 214,82,28,10 6
rect hive_a_lit 238,82,4,30 14
rect hive_a_lid 210,77,36,6 14
rect hive_a_lid_lit 210,77,36,2 15
rect hive_a_hole 224,105,6,4 0
rect hive_b_box1 246,110,30,10 6
rect hive_b_box2 246,100,30,10 6
rect hive_b_box3 246,90,30,10 6
rect hive_b_lit 272,90,4,30 14
rect hive_b_lid 242,85,38,6 14
rect hive_b_lid_lit 242,85,38,2 15
rect hive_b_hole 258,113,6,4 0
dots bee_a 234,74 240,70 230,80 c14
dots bee_b 238,78 232,72 242,82 c0`,
    cycles: [
      {
        name: "dew",
        areas: ["dew_1", "dew_2", "dew_3", "dew_5", "dew_6", "dew_7", "dew_8", "dew_9"],
        colors: [15, 11, 9],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    overlays: []
  },
  beehives: {
    version: 1,
    shot: "forest palette; a row of three pale weathered beehives on the orchard grass at eight in the morning, low yellow sun east, dark trees behind, tall grass in the near foreground; {hives}, {bees}, {sun}, {grass}, {orchard trees}, {cider press}; moves: the bees come and go around the hives, and a glint runs along one roof.",
    draw: `rect sky 0,0,320,36 14
rect sky_band 0,34,320,18 12
ellipse sun 244,42,11,9 14 e0
line sun_ray_a 262,42 276,42 c14
line sun_ray_b 226,42 214,42 c14
ellipse cloud_a1 74,16,18,6 12
ellipse cloud_a2 92,12,13,5 12
ellipse cloud_b1 186,20,15,5 12
rect grass_far 0,52,320,16 10
dots grass_far_marks 10,58 26,63 44,56 60,62 78,58 94,63 112,56 128,62 146,57 162,63 180,58 196,63 214,56 230,62 248,57 264,63 282,58 298,62 312,57 c2
rect tree_a_trunk 56,52,4,9 2 e0
ellipse tree_a_canopy 58,47,13,10 2 e0
rect tree_b_trunk 146,52,4,9 2 e0
ellipse tree_b_canopy 148,46,14,11 2 e0
rect tree_c_trunk 276,52,4,9 2 e0
ellipse tree_c_canopy 278,47,13,10 2 e0
rect grass_mid 0,68,320,68 2
ellipse grass_light_a 244,86,30,7 10
ellipse grass_light_b 66,92,24,6 10
ellipse grass_light_c 150,122,34,8 10
ellipse hive_a_shadow 78,96,24,5 0
ellipse hive_b_shadow 132,96,24,5 0
ellipse hive_c_shadow 186,96,24,5 0
rect press_beam 28,60,46,6 2 e0
line press_beam_lit 30,60 72,60 c10
rect press_post_a 30,66,5,24 2 e0
rect press_post_b 64,66,5,24 2 e0
line press_screw 51,66 51,84 c0
line press_handle 43,72 59,72 c0
rect press_base 26,88,50,6 2 e0
poly hive_a_roof 92,74 134,74 126,61 98,61 12 e0
poly hive_a_roof_lit 99,61 125,61 125,65 99,65 14
rect hive_a_body 96,74,34,24 14 e0
rect hive_a_shade 96,74,8,24 12 e0
line hive_a_seam_a 96,82 130,82 c12
line hive_a_seam_b 96,90 130,90 c12
ellipse hive_a_hole 110,88,5,4 0
rect hive_a_board 102,95,16,3 12 e0
poly hive_b_roof 146,74 188,74 180,61 152,61 12 e0
poly hive_b_roof_lit 153,61 179,61 179,65 153,65 14
rect hive_b_body 150,74,34,24 14 e0
rect hive_b_shade 150,74,8,24 12 e0
line hive_b_seam_a 150,82 184,82 c12
line hive_b_seam_b 150,90 184,90 c12
ellipse hive_b_hole 164,88,5,4 0
rect hive_b_board 156,95,16,3 12 e0
line hive_b_glint 154,68 178,68 c14
poly hive_c_roof 200,74 242,74 234,61 206,61 12 e0
poly hive_c_roof_lit 207,61 233,61 233,65 207,65 14
rect hive_c_body 204,74,34,24 14 e0
rect hive_c_shade 204,74,8,24 12 e0
line hive_c_seam_a 204,82 238,82 c12
line hive_c_seam_b 204,90 238,90 c12
ellipse hive_c_hole 218,88,5,4 0
rect hive_c_board 210,95,16,3 12 e0
dots bee_a 134,68 148,74 162,66 176,72 190,68 204,72 218,64 232,70 246,66 c14
dots bee_b 122,80 152,84 180,78 210,82 236,76 c14
poly tuft_1 4,136 10,116 16,128 21,108 26,136 2 e0
poly tuft_2 38,136 44,112 50,124 55,104 60,136 2 e0
poly tuft_3 76,136 82,118 88,130 93,110 98,136 2 e0
poly tuft_4 116,136 122,114 128,126 133,106 138,136 2 e0
poly tuft_5 156,136 162,118 168,130 173,110 178,136 2 e0
poly tuft_6 196,136 202,114 208,126 213,106 218,136 2 e0
poly tuft_7 238,136 244,118 250,130 255,110 260,136 2 e0
poly tuft_8 278,136 284,114 290,126 295,106 300,136 2 e0
poly tuft_9 310,136 314,118 318,132 319,124 319,136 2 e0
line blade_a 68,136 72,102 c2
line blade_b 148,136 145,100 c2
line blade_c 228,136 232,104 c2
line tuft_lit_a 21,108 24,120 c10
line tuft_lit_b 133,106 136,118 c10
line tuft_lit_c 213,106 216,118 c10`,
    cycles: [
      {
        name: "bees",
        areas: ["bee_a", "bee_b"],
        colors: [14, 12, 2],
        style: "pingpong",
        ms: 520,
        scatter: true
      },
      { name: "glint", areas: ["hive_b_glint"], colors: [14, 12], style: "pingpong", ms: 1100 }
    ],
    overlays: []
  },
  north_field: {
    version: 1,
    shot: "goldenhour; a wide dry field of tall grass at eight in the morning, a big grasshopper standing in the middle and small ones springing, the beehives tiny on the north horizon under a low sun; {grass}, {grasshoppers}, {beehives}, {sun}, {hedge}; moves: the tall grass sways in the wind and a grasshopper's wing flashes.",
    draw: `rect sky 0,0,320,58 9
rect sky_glow 0,38,320,20 14
ellipse sun 250,20,11,11 14 e12
rect cloud_a 18,14,54,5 15
rect cloud_a_shade 18,19,54,2 12
rect cloud_b 176,11,44,4 15
rect cloud_b_shade 176,15,44,2 12
rect field_a 0,58,320,12 14
rect field_b 0,70,320,18 12
rect field_c 0,88,320,22 4
rect field_d 0,110,320,26 6
poly hedge 0,54 16,49 34,53 53,48 72,52 90,47 110,52 130,48 150,52 170,47 190,51 210,47 230,51 250,48 270,52 290,47 310,51 320,49 320,58 0,58 6
dots hedge_marks 14,52 46,50 82,51 118,49 156,51 186,49 222,51 258,49 296,51 c4
rect hive_1 104,46,13,12 14 e6
ellipse hive_1_top 110,46,7,4 14 e6
rect hive_1_door 108,53,5,4 6
rect hive_2 122,49,10,9 14 e6
ellipse hive_2_top 127,49,5,3 14 e6
rect hive_2_door 124,54,4,3 6
rect hive_3 92,50,9,8 14 e6
ellipse hive_3_top 96,50,5,3 14 e6
rect hive_3_door 94,54,3,3 6
poly hive_shadow 86,58 132,58 124,61 82,61 6
poly light_a 40,62 120,60 132,64 50,66 12
poly light_b 180,62 260,60 272,64 190,66 12
poly light_c 30,78 120,74 134,80 40,84 14
poly light_d 200,80 300,76 314,82 210,86 14
poly light_e 10,96 130,90 150,98 20,104 14
poly light_f 190,100 310,94 320,102 200,108 14
dots field_a_marks 20,64 60,62 100,66 150,63 200,65 250,62 290,64 c12
dots field_a_marks2 36,68 84,69 130,67 180,69 230,67 280,68 c4
line grass_b1 20,88 18,82 21,76 c4
line grass_b2 34,86 33,80 36,75 c6
line grass_b3 50,88 48,81 51,75 c4
line grass_b4 66,86 65,80 68,74 c6
line grass_b5 96,87 94,80 97,74 c4
line grass_b6 118,86 117,79 120,73 c6
line grass_b7 150,88 148,81 151,75 c4
line grass_b8 176,86 175,79 178,73 c6
line grass_b9 208,87 206,80 209,74 c4
line grass_b10 238,86 237,79 240,73 c6
line grass_b11 266,88 264,81 267,75 c4
line grass_b12 296,86 295,79 298,73 c6
line grass_c1 12,110 10,100 13,92 c6
line grass_c2 40,108 38,99 41,91 c12
line grass_c3 70,110 68,100 71,92 c6
line grass_c4 100,108 98,99 101,91 c12
line grass_c5 132,110 130,100 133,92 c6
line grass_c6 162,108 160,99 163,91 c12
line grass_c7 196,110 194,100 197,92 c6
line grass_c8 228,108 226,99 229,91 c12
line grass_c9 258,110 256,100 259,92 c6
line grass_c10 290,108 288,99 291,91 c12
line grass_c1b 16,110 19,101 18,94 c6
line grass_c3b 74,110 77,101 76,94 c6
line grass_c5b 136,110 139,101 138,94 c6
line grass_c9b 262,110 265,101 264,94 c6
line grass_d1 24,136 20,122 26,110 c4
line grass_d2 30,136 36,124 34,112 c14
line grass_d3 58,136 54,124 60,112 c4
line grass_d4 64,136 70,126 68,114 c4
line grass_d5 98,136 94,124 100,112 c14
line grass_d6 106,136 112,126 110,114 c4
line grass_d7 142,136 138,124 144,112 c4
line grass_d8 148,136 154,126 152,114 c14
line grass_d9 186,136 182,124 188,112 c4
line grass_d10 192,136 198,126 196,114 c4
line grass_d11 228,136 224,124 230,112 c14
line grass_d12 236,136 242,126 240,114 c4
line grass_d13 274,136 270,124 276,112 c4
line grass_d14 282,136 288,126 286,114 c14
line grass_d15 308,136 304,124 310,112 c4
poly corner_l 0,136 34,136 0,112 5
poly corner_r 320,136 286,136 320,112 5
ellipse hopper_shadow 208,98,26,5 0
poly hopper_abdomen 214,76 198,80 194,86 210,88 222,82 6 e0
poly hopper_wing 216,74 200,78 196,84 210,86 222,80 12 e6
poly hopper_thorax 218,72 230,70 234,80 224,86 214,82 6 e0
poly hopper_head 232,64 244,64 246,72 238,78 230,74 6 e0
dots hopper_eye 241,69 c14
line hopper_antennae 242,64 250,56 256,52 c0
line hopper_leg_front 232,80 238,88 236,96 c0
line hopper_leg_mid 222,82 228,90 228,96 c0
poly hopper_hind_femur 218,80 206,82 198,90 204,94 214,90 222,86 6 e0
line hopper_hind_tibia 202,92 194,97 202,97 c0
poly hopper_small_a 60,74 74,72 78,78 66,82 58,80 6 e0
line hopper_small_a_leg 64,80 60,86 c0
line hopper_small_a_leg2 72,80 76,86 c0
line hopper_small_a_ant 76,72 82,68 c0
poly hopper_small_b 150,66 164,64 168,70 156,74 148,72 6 e0
line hopper_small_b_leg 154,72 150,78 c0
line hopper_small_b_leg2 162,72 166,78 c0`,
    cycles: [
      {
        name: "wind",
        areas: [
          "grass_b1",
          "grass_b2",
          "grass_b3",
          "grass_b4",
          "grass_b5",
          "grass_b6",
          "grass_b7",
          "grass_b8",
          "grass_b9",
          "grass_b10",
          "grass_b11",
          "grass_b12"
        ],
        colors: [4, 6],
        style: "flicker",
        ms: [700, 2000]
      },
      {
        name: "hopper_wings",
        areas: ["hopper_wing"],
        colors: [12, 14],
        style: "flicker",
        ms: [500, 1200]
      }
    ],
    overlays: []
  },
  south_field: {
    version: 1,
    shot: "lowsun palette; a young woman's morning view of South Field at eight: a big apple tree close on the left with sunlit leaves and red apples, a second apple tree right of middle, a low green hedge and a hazy yellow far field under a blue sky with a yellow band at the horizon and a low sun in the east, and to the east beyond a dirt path a small brown building with one bright window; no things here to type, only the ways east (the building) and north behind; moves: the sunlit leaf clumps rustle and the dew on the short grass twinkles.",
    draw: `rect sky 0,0,320,42 9
rect sky_haze 0,42,320,16 14
ellipse sun 250,24,11,11 14
ellipse cloud_a 84,14,26,4 15
ellipse cloud_b 156,26,18,3 12
rect hedge 0,54,320,8 2
ellipse hedge_b1 30,53,14,5 2
ellipse hedge_b2 88,51,18,6 2
ellipse hedge_b3 148,53,12,4 2
ellipse hedge_b4 200,52,16,6 2
ellipse hedge_b5 262,53,14,5 2
ellipse hedge_b6 312,52,12,5 2
ellipse hedge_hi 92,48,9,3 10
rect grass_far 0,62,320,16 14
line ftuft_a 40,70 43,66 c2
line ftuft_b 96,72 99,68 c2
line ftuft_c 150,68 153,64 c2
line ftuft_d 210,72 213,68 c2
line ftuft_e 268,70 271,66 c2
line ftuft_f 24,74 27,70 c2
line ftuft_g 130,74 133,71 c2
rect grass_mid 0,78,320,26 10
line mtuft_a 60,88 63,83 c2
line mtuft_b 100,94 103,88 c2
line mtuft_c 150,86 153,81 c2
line mtuft_d 200,92 203,86 c2
line mtuft_e 250,88 253,83 c2
line mtuft_f 290,94 293,88 c2
line mtuft_g 30,90 33,85 c2
line mtuft_h 170,100 173,94 c2
line mtuft_i 230,100 233,94 c2
rect grass_near 0,104,320,32 2
line ntuft_a 30,118 34,110 c10
line ntuft_b 60,126 64,118 c10
line ntuft_c 100,116 104,108 c10
line ntuft_d 130,128 134,120 c10
line ntuft_e 160,114 164,106 c10
line ntuft_f 200,124 204,116 c10
line ntuft_g 240,116 244,108 c10
line ntuft_h 280,126 284,118 c10
line ntuft_i 308,112 312,104 c10
line ntuft_j 12,130 16,122 c10
line ntuft_k 220,110 223,105 c10
line ntuft_l 170,134 174,126 c10
poly shadow_big 0,114 46,110 94,124 94,134 56,136 0,136 0
poly shadow_mid 108,122 152,116 210,116 210,132 150,136 108,136 0
poly path 252,96 268,96 302,136 242,136 6
poly path_lit 262,96 268,96 302,136 294,136 14
rect office_wall 246,72,56,24 6
rect office_wall_lit 288,72,14,24 14
poly office_roof 240,74 274,58 308,74 6
poly office_roof_lit 274,58 308,74 274,74 14
rect office_win_frame 254,78,18,16 0
rect office_win 257,81,12,10 14
line office_win_v 263,81 263,91 c0
line office_win_h 257,86 269,86 c0
poly trunk_big 72,130 94,130 92,86 74,86 6
poly trunk_big_lit 88,130 94,130 92,86 87,86 14
line trunk_big_grain 80,124 79,96 c0
ellipse can_big_a 104,58,44,32 2
ellipse can_big_b 76,74,24,16 2
ellipse can_big_c 134,72,22,16 2
ellipse can_big_d 104,32,24,12 2
ellipse can_big_e 128,44,16,10 2
ellipse can_big_lit_a 126,52,20,18 10
ellipse can_big_lit_b 142,68,12,10 10
ellipse can_big_lit_c 116,30,12,8 10
ellipse can_big_hi_a 138,40,8,6 14
ellipse can_big_hi_b 148,58,6,5 14
ellipse apple_a1 88,62,3,3 4
ellipse apple_a2 112,74,3,3 4
ellipse apple_a3 98,46,3,3 12
ellipse apple_a4 130,62,3,3 12
ellipse apple_a5 76,80,3,3 4
ellipse apple_a6 140,74,3,3 12
ellipse apple_a7 118,40,3,3 12
ellipse apple_a8 92,84,3,3 4
ellipse apple_a9 150,60,3,3 12
ellipse apple_a10 108,26,3,3 4
poly trunk_mid 196,114 210,114 208,92 198,92 6
poly trunk_mid_lit 205,114 210,114 208,92 206,92 14
ellipse can_mid_a 202,70,30,24 2
ellipse can_mid_b 184,80,16,12 2
ellipse can_mid_c 220,78,14,11 2
ellipse can_mid_lit_a 214,62,16,13 10
ellipse can_mid_lit_b 226,74,6,6 10
ellipse can_mid_hi 218,50,6,6 14
ellipse apple_b1 190,68,3,3 4
ellipse apple_b2 210,80,3,3 4
ellipse apple_b3 224,66,3,3 12
ellipse apple_b4 200,58,3,3 12
ellipse apple_b5 228,80,2,2 12
line glint_a 218,112 220,108 c15
line glint_b 228,120 230,116 c15
line glint_c 238,110 240,107 c15
line glint_d 222,128 224,124 c15
line glint_e 234,134 236,130 c15
line glint_f 244,120 246,116 c15`,
    cycles: [
      {
        name: "breeze",
        areas: ["can_big_lit_a", "can_big_lit_b", "can_big_lit_c", "can_mid_lit_a", "can_mid_lit_b"],
        colors: [10, 2],
        style: "flicker",
        ms: [700, 1800]
      },
      {
        name: "dew",
        areas: ["glint_a", "glint_b", "glint_c", "glint_d", "glint_e", "glint_f"],
        colors: [15, 10],
        style: "pingpong",
        scatter: true,
        ms: 500
      }
    ],
    overlays: []
  },
  orchard_office: {
    version: 1,
    shot: "noon palette; a small orchard office — a sunlit window over the green orchard {window}, a brown desk with a bright top {desk}, its drawer {drawer} and the deed inside it, papers pinned on the yellow wall {papers}, a brown chair {chair} at the desk, the door east {door}; moves: the pinned papers shimmer.",
    draw: `rect ceiling 0,0,320,16 6
line ceiling_edge 0,16 319,16 c0
rect wall 0,16,320,56 14
line wall_seam_1 48,16 48,72 c6
line wall_seam_2 196,16 196,72 c6
line wall_seam_3 260,16 260,72 c6
rect wainscot 0,72,320,20 6
line wainscot_edge 0,72 319,72 c0
line wains_seam_1 40,72 40,92 c0
line wains_seam_2 80,72 80,92 c0
line wains_seam_3 120,72 120,92 c0
line wains_seam_4 160,72 160,92 c0
line wains_seam_5 200,72 200,92 c0
line wains_seam_6 240,72 240,92 c0
line wains_seam_7 280,72 280,92 c0
rect window_frame 78,24,78,48 6 e0
rect window_sky 84,30,66,18 9
rect window_field 84,48,66,18 2
rect window_trunk_1 100,52,3,14 6
rect window_trunk_2 130,50,3,16 6
ellipse window_tree_1 104,46,13,8 10
ellipse window_tree_2 134,44,11,7 10
line window_bar_v 117,30 117,66 c0
line window_bar_h 84,48 150,48 c6
line window_sill_edge 76,72 158,72 c0
rect window_sill 72,72,90,4 14 e0
rect door_frame 234,24,44,68 6 e0
rect door 240,30,32,62 6 e0
rect door_panel_1 246,36,20,20 6 e0
rect door_panel_2 246,62,20,24 6 e0
rect door_knob 262,60,4,4 14 e0
poly paper_1 166,30 190,28 192,44 168,46 15 e0
poly paper_2 198,28 224,30 222,46 196,44 15 e0
poly paper_3 168,52 192,50 194,66 170,68 15 e0
poly paper_4 200,52 226,54 224,68 198,66 15 e0
dots paper_pins 179,32 211,31 181,54 213,55 c0
rect floor 0,92,320,44 6
line floor_seam_1 0,96 319,96 c0
line floor_seam_2 0,101 319,101 c0
line floor_seam_3 0,107 319,107 c0
line floor_seam_4 0,114 319,114 c0
line floor_seam_5 0,122 319,122 c0
line floor_seam_6 0,131 319,131 c0
line floor_joint_1 52,114 52,122 c0
line floor_joint_2 210,122 210,131 c0
line floor_joint_3 130,107 130,114 c0
line floor_joint_4 268,114 268,122 c0
line floor_grain_1 30,126 44,127 c0
line floor_grain_2 96,118 110,119 c0
line floor_grain_3 236,110 252,111 c0
poly sunbeam 84,66 150,66 56,136 0,136 15
poly desk_top 142,72 232,72 244,84 130,84 14 e0
poly desk_front 130,84 244,84 244,106 130,106 6 e0
line desk_seam 130,96 244,96 c0
poly desk_shadow 130,106 244,106 252,112 136,112 0
rect drawer 158,88,48,14 6 e0
rect drawer_handle 172,93,20,3 14 e0
rect drawer_open_hole 158,88,48,14 0 e0
rect drawer_open_box 154,102,56,14 6 e0
rect drawer_open_inner 158,102,48,6 0
rect drawer_open_handle 174,109,20,3 14 e0
rect chair_back 88,98,30,24 6 e0
line chair_slat_1 96,104 96,118 c0
line chair_slat_2 106,104 106,118 c0
rect chair_seat 80,120,46,8 14 e0
rect chair_leg_1 84,128,6,8 6 e0
rect chair_leg_2 116,128,6,8 6 e0
poly chair_shadow 82,134 124,134 128,136 78,136 0
poly desk_papers 158,74 188,74 194,80 152,80 15 e0`,
    cycles: [
      {
        name: "wall papers shiver",
        areas: ["paper_1", "paper_2", "paper_3", "paper_4"],
        colors: [15, 11],
        style: "flicker",
        ms: [1800, 4200]
      }
    ],
    overlays: [{ object: "deed", at: [166, 86] }]
  },
  referee_house: {
    version: 1,
    shot: "Palette: lowsun. The porch of the referee's tidy house at eight in the morning: two plain wooden chairs {chairs} on swept boards {floor}, a closed kitchen door {door} north, a dark open office doorway {office} west, a clean window {window}, the referee {referee} standing in the low sun on the right; moves: dappled leaf-light on the boards and a shimmer on the window glass.",
    draw: `rect sky 0,0,320,22 9
rect sky_horizon 0,14,320,8 14
ellipse sun 276,14,11,11 14
rect eave 0,22,320,10 6 e0
rect eave_under 0,32,320,4 0
line eave_mark_1 30,25 74,25 c0
line eave_mark_2 178,27 224,27 c0
rect wall 0,36,320,68 1
line wall_base 0,104 320,104 c0
line wall_seam_1 20,36 20,104 c0
line wall_seam_2 60,36 60,104 c0
line wall_seam_3 100,36 100,104 c0
line wall_seam_4 140,36 140,104 c0
line wall_seam_5 180,36 180,104 c0
line wall_seam_6 220,36 220,104 c0
line wall_seam_7 260,36 260,104 c0
line wall_seam_8 300,36 300,104 c0
line wall_grain_1 24,54 46,54 c0
line wall_grain_2 64,80 86,80 c0
line wall_grain_3 104,92 126,92 c0
line wall_grain_4 154,44 176,44 c0
poly sunpatch_wall 226,44 320,38 320,104 226,104 14
line sunpatch_mark_1 240,62 268,62 c6
line sunpatch_mark_2 252,82 284,82 c6
rect office_jamb_l 44,40,5,64 6 e0
rect office_jamb_r 91,40,5,64 6 e0
rect office_head 44,40,52,6 6 e0
rect office_gap 49,46,42,58 0
rect office_deep 55,54,30,44 1
rect window_frame 108,50,52,38 6 e0
rect window_glass 113,55,42,28 9
line window_mullion_v 134,55 134,83 c6
line window_mullion_h 113,69 155,69 c6
poly window_glint 116,57 126,57 118,83 113,83 14
rect door_jamb_l 174,40,5,64 6 e0
rect door_jamb_r 213,40,5,64 6 e0
rect door_head 174,40,44,6 6 e0
rect kitchen_door 179,46,34,58 6 e0
line kitchen_door_panel_1 185,56 207,56 c0
line kitchen_door_panel_2 185,78 207,78 c0
rect kitchen_door_lit 207,46,6,58 14
rect floor_far 0,104,320,8 1
rect floor_mid 0,112,320,12 6
rect floor_near 0,124,320,12 6
poly sunpatch_floor 168,104 268,104 300,136 176,136 14
line floor_seam_1 0,112 320,112 c0
line floor_seam_2 0,124 320,124 c0
line floor_grain_1 12,117 52,117 c0
line floor_grain_2 70,120 104,120 c0
line floor_grain_3 30,131 76,131 c0
line floor_grain_4 220,128 268,128 c0
line floor_grain_5 180,109 214,109 c0
ellipse dapple_one 192,112,6,2 14
ellipse dapple_two 210,120,5,2 14
ellipse dapple_three 182,126,5,2 6
ellipse dapple_four 200,132,6,3 14
ellipse dapple_five 176,110,4,2 6
ellipse dapple_six 220,114,4,2 6
rect chair_one_shadow 44,130,56,6 0
rect chair_two_shadow 120,128,52,8 0
rect referee_shadow 224,132,40,4 0
rect chair_one_post_l 60,94,6,32 6 e0
rect chair_one_post_r 98,94,6,32 6 e0
rect chair_one_slat_top 60,96,44,6 6 e0
rect chair_one_slat_mid 60,108,44,6 6 e0
rect chair_one_post_lit 98,94,4,32 14
rect chair_one_seat 56,124,52,7 6 e0
rect chair_one_seat_lit 56,124,52,3 14
rect chair_one_leg_l 58,131,6,5 6 e0
rect chair_one_leg_r 100,131,6,5 6 e0
rect chair_two_post_l 128,92,6,32 6 e0
rect chair_two_post_r 166,92,6,32 6 e0
rect chair_two_slat_top 128,94,44,6 6 e0
rect chair_two_slat_mid 128,106,44,6 6 e0
rect chair_two_post_lit 164,92,4,32 14
rect chair_two_seat 124,122,52,7 6 e0
rect chair_two_seat_lit 124,122,52,3 14
rect chair_two_leg_l 126,129,6,7 6 e0
rect chair_two_leg_r 168,129,6,7 6 e0
ellipse referee_head 244,72,5,5 6 e0
poly referee_body 234,104 238,80 250,80 254,104 1 e0
rect referee_arm_l 230,82,5,24 1 e0
rect referee_arm_r 257,82,5,24 1 e0
rect referee_leg_l 238,104,7,30 1 e0
rect referee_leg_r 246,104,7,30 1 e0
rect referee_lit 250,80,4,24 14
rect referee_leg_lit 249,104,4,30 14`,
    cycles: [
      {
        name: "leaf_dapple",
        areas: ["dapple_one", "dapple_two", "dapple_three", "dapple_four", "dapple_five", "dapple_six"],
        colors: [14, 6],
        style: "flicker",
        ms: [900, 2200]
      },
      { name: "window_glint", areas: ["window_glint"], colors: [14, 9], style: "pingpong", ms: 900 }
    ],
    overlays: []
  },
  kitchen: {
    version: 1,
    shot: "lamplight palette; a warm 1979 farmhouse kitchen — a black stove with a lit fire {stove} under a black kettle {kettle}, a wooden table {table} with a bowl and a jar, a blue window {window}, a shut door north to the parlor {door}, a red plank floor {floor}; light spills from the stove fire across wall and floor; moves: the fire tips and its glow flicker.",
    draw: `rect ceiling 0,0,320,18 0
rect wall 0,18,320,80 6 e0
line wall_crack_a 28,22 33,36 29,50 c0
line wall_crack_b 300,26 295,42 301,58 c0
line wall_crack_c 8,74 18,80 14,92 c0
rect win_frame 50,26,50,46 0 e0
rect win_glass 54,30,42,38 1
rect win_lit 54,30,42,14 9
rect win_mull_v 72,30,4,38 0
rect win_mull_h 54,48,42,4 0
rect win_sill 46,72,58,6 0
rect door_frame 216,22,52,76 0 e0
rect door 222,26,40,72 6 e0
rect door_panel_a 229,34,26,22 0
rect door_panel_b 229,62,26,28 0
rect door_knob 256,58,4,4 14
rect floor 0,98,320,38 4 e0
line floor_plank_a 0,113 320,113 c0
line floor_plank_b 0,127 320,127 c0
line floor_joint_a 48,98 48,113 c0
line floor_joint_b 144,98 144,113 c0
line floor_joint_c 240,98 240,113 c0
line floor_joint_d 96,113 96,127 c0
line floor_joint_e 200,113 200,127 c0
line floor_joint_f 296,113 296,127 c0
line floor_joint_g 60,127 60,136 c0
line floor_joint_h 172,127 172,136 c0
line floor_joint_i 268,127 268,136 c0
poly stove_glow_wall 104,58 184,58 210,18 78,18 14
poly stove_glow_floor 96,98 192,98 228,134 60,134 14
rect stove_pipe 128,18,20,38 0 e0
rect stove_top 104,54,80,8 0 e14
rect stove_body 108,62,72,36 0 e0
rect stove_door 128,70,32,22 12 e0
rect stove_inner 134,76,20,12 14
rect fire_tip_a 138,73,3,3 12
rect fire_tip_b 144,74,3,3 14
line kettle_handle 132,44 136,32 160,32 164,44 c0
ellipse kettle_body 148,46,16,11 0
rect kettle_lid 143,34,10,4 0
rect kettle_knob 146,31,4,3 0
poly kettle_spout 162,44 175,38 176,43 162,50 0
poly table_shadow 52,126 188,126 196,136 44,136 0
rect table_top 46,104,148,8 6 e0
rect table_lit 46,104,148,3 14
rect table_leg_l 54,112,9,24 6 e0
rect table_leg_r 176,112,9,24 6 e0
ellipse bowl 92,98,16,7 4 e0
rect jar 140,86,14,18 4 e0
rect jar_lid 139,82,16,4 14`,
    cycles: [
      {
        name: "flame",
        areas: ["fire_tip_a", "fire_tip_b"],
        colors: [12, 14],
        style: "flicker",
        ms: [500, 1600]
      },
      {
        name: "firelight",
        areas: ["stove_glow_wall", "stove_glow_floor"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      }
    ],
    overlays: []
  },
  parlor: {
    version: 1,
    shot: "cafe palette; a young woman's grandfather's parlor at eight in the morning: the shut north door to the bedroom {door}, two old chairs {chairs}, a red rug worn thin at the door {rug}, a framed photograph on the yellow wall {photograph}, a tall window with the morning sun {window}; moves: nothing.",
    draw: `rect ceiling 0,0,320,16 6
line ceiling_beam_l 62,0 62,16 c0
line ceiling_beam_r 214,0 214,16 c0
line ceiling_edge 0,16 320,16 c0
rect wall 0,16,320,56 14
dots wall_sprigs 24,25 21,28 27,28 24,31 76,25 73,28 79,28 76,31 128,25 125,28 131,28 128,31 180,25 177,28 183,28 180,31 232,25 229,28 235,28 232,31 284,25 281,28 287,28 284,31 50,51 47,54 53,54 50,57 102,51 99,54 105,54 102,57 154,51 151,54 157,54 154,57 206,51 203,54 209,54 206,57 258,51 255,54 261,54 258,57 308,51 305,54 311,54 308,57 c6
rect base 0,72,320,8 6
line base_line 0,72 320,72 c0
rect floor_far 0,80,320,16 6
rect floor_mid 0,96,320,18 6
rect floor_near 0,114,320,22 6
line floor_seam_a 0,90 320,90 c0
line floor_seam_b 0,104 320,104 c0
line floor_seam_c 0,126 320,126 c0
line floor_v1 64,80 64,90 c0
line floor_v2 200,80 200,90 c0
line floor_v3 24,90 24,104 c0
line floor_v4 130,90 130,104 c0
line floor_v5 246,90 246,104 c0
line floor_v6 60,104 60,126 c0
line floor_v7 170,104 170,126 c0
line floor_v8 280,104 280,126 c0
line floor_v9 100,126 100,136 c0
line floor_v10 220,126 220,136 c0
rect win_frame 232,24,60,46 6 e0
rect win_glass 238,30,48,34 15
line win_bar_v 262,30 262,64 c0
line win_bar_h 238,47 286,47 c0
rect win_sill 228,68,68,6 6 e0
poly floor_light 236,80 292,80 304,102 246,102 14
rect photo_frame 50,28,32,26 6 e0
rect photo_mount 54,32,24,18 7
ellipse photo_head_a 61,38,3,3 6
poly photo_body_a 57,42 65,42 66,49 56,49 6
ellipse photo_head_b 71,40,2,2 6
poly photo_body_b 68,43 74,43 75,49 67,49 6
rect door_case_l 131,24,6,56 6 e0
rect door_case_r 170,24,6,56 6 e0
rect door_case_t 131,20,45,6 6 e0
rect door 137,26,33,54 6 e0
rect door_panel_top 143,32,21,18 6 e0
rect door_panel_bot 143,56,21,20 6 e0
ellipse door_knob 165,54,2,2 14
rect rug 100,92,128,42 4 e0
rect rug_inner 106,98,116,30 4 e7
poly rug_dia_a 130,112 136,106 142,112 136,118 7
poly rug_dia_b 156,112 162,106 168,112 162,118 7
poly rug_dia_c 182,112 188,106 194,112 188,118 7
poly rug_worn 142,92 172,92 166,102 156,104 148,100 6
dots rug_fringe 99,96 99,104 99,112 99,120 99,128 229,96 229,104 229,112 229,120 229,128 c7
poly wchair_shadow 198,118 234,118 230,124 202,124 0
rect wchair_back 216,64,8,40 6 e0
rect wchair_top 212,62,16,4 6 e0
rect wchair_seat 198,92,34,8 6 e0
rect wchair_leg_l 202,100,6,18 6 e0
rect wchair_leg_r 222,100,6,18 6 e0
poly achair_shadow 48,116 112,116 108,122 52,122 0
rect achair_back 50,58,56,42 7 e0
rect achair_back_top 50,58,56,6 15
rect achair_seat 52,96,52,12 7 e0
rect achair_seat_top 52,96,52,4 15
rect achair_arm_l 44,88,14,26 6 e0
rect achair_arm_r 96,88,14,26 6 e0
rect achair_leg_l 52,108,8,12 6 e0
rect achair_leg_r 92,108,8,12 6 e0`,
    cycles: [],
    overlays: []
  },
  bedroom: {
    version: 1,
    shot: "lamplight palette; a small 1979 bedroom at morning: the {bed} with its {quilt} folded at the foot, the {drawers} against the wall, the {window} pouring a pale sun-pool on the {floor}, and the {door} east toward the train tracks; dust turns slowly in the light; moves: nothing.",
    draw: `rect ceiling 0,0,320,14 6
line cornice 0,14 319,14 c0
rect wall 0,14,320,86 6
line wall_plank_1 20,16 20,98 c0
line wall_plank_2 68,16 68,98 c0
line wall_plank_3 116,16 116,98 c0
line wall_plank_4 164,16 164,98 c0
line wall_plank_5 212,16 212,98 c0
line wall_plank_6 260,16 260,98 c0
line wall_plank_7 308,16 308,98 c0
dots wall_knots 40,52 92,80 236,44 286,72 c0
rect window_frame 132,24,60,44 6 e0
rect window_glass 136,28,52,36 9 e0
rect window_glass_low 136,50,52,14 1
line window_mullion_v 160,28 160,64 c0
line window_mullion_h 136,46 188,46 c0
rect window_sill 128,68,68,5 14 e0
rect floor_far 0,100,320,10 6
rect floor_mid 0,110,320,12 6
rect floor_near 0,122,320,14 6
line floor_edge_1 0,100 319,100 c0
line floor_edge_2 0,110 319,110 c0
line floor_edge_3 0,122 319,122 c0
line floor_seam_f1 30,100 30,110 c0
line floor_seam_f2 70,100 70,110 c0
line floor_seam_f3 110,100 110,110 c0
line floor_seam_f4 150,100 150,110 c0
line floor_seam_f5 190,100 190,110 c0
line floor_seam_f6 230,100 230,110 c0
line floor_seam_f7 270,100 270,110 c0
line floor_seam_m1 50,110 50,122 c0
line floor_seam_m2 100,110 100,122 c0
line floor_seam_m3 150,110 150,122 c0
line floor_seam_m4 200,110 200,122 c0
line floor_seam_m5 250,110 250,122 c0
line floor_seam_n1 20,122 20,136 c0
line floor_seam_n2 80,122 80,136 c0
line floor_seam_n3 140,122 140,136 c0
line floor_seam_n4 200,122 200,136 c0
line floor_seam_n5 260,122 260,136 c0
line floor_grain_1 34,128 50,128 c0
line floor_grain_2 96,132 116,132 c0
line floor_grain_3 176,130 194,130 c0
poly light_pool 150,100 198,100 238,136 154,136 14
ellipse rug 76,126,38,9 4 e0
line rug_ring_1 50,126 102,126 c0
line rug_ring_2 62,130 90,130 c0
rect bed_base 34,80,96,24 6 e0
rect bed_mattress 34,70,96,10 14 e0
rect bed_pillow 40,60,30,10 14 e0
rect quilt 96,58,34,12 4 e0
line quilt_fold 96,64 130,64 c0
dots quilt_ties 104,61 118,61 104,67 118,67 c0
line bed_fold 40,75 128,75 c0
rect bed_leg_l 38,104,6,7 6 e0
rect bed_leg_r 120,104,6,7 6 e0
rect chest_body 196,58,46,46 6 e0
rect chest_top 194,54,50,5 14 e0
rect drawer_1 200,64,38,10 6 e0
rect drawer_2 200,78,38,10 6 e0
rect drawer_3 200,92,38,10 6 e0
dots knobs 218,69 218,83 218,97 c14
line chest_grain 240,60 240,100 c0
rect door_gap 248,30,4,74 0
rect door 252,30,44,74 6 e0
rect door_panel_a 262,40,26,24 6 e0
rect door_panel_b 262,72,26,22 6 e0
dots door_handle 258,68 c14
dots dust_a 146,74 162,86 178,78 190,92 c14
dots dust_b 152,90 170,72 186,84 192,96 c6`,
    cycles: [
      {
        name: "dust in the sunbeam",
        areas: ["dust_a", "dust_b"],
        colors: [14, 6],
        style: "pingpong",
        ms: 900,
        scatter: true
      }
    ],
    overlays: []
  },
  train_station: {
    version: 1,
    shot: "lowsun palette; a wooden platform at 08:00 with a bench facing shining rails; {platform}, {rails}, {bench}, {west}; moves: rail glints twinkle.",
    draw: `rect sky 0,0,320,48 9
rect sky_horizon 0,34,320,14 14
ellipse sun 252,28,10,8 14 e6
rect cloud_1 40,10,34,5 14 e6
rect cloud_2 180,18,46,5 14 e6
rect far_ground 0,48,320,16 1
poly hill_left 0,48 50,38 110,48 1 e0
poly hill_right 210,48 260,40 320,48 1 e0
dots far_tufts 20,52 80,56 140,54 200,58 260,52 300,56 c0
line far_grass_1 10,60 30,60 c9
line far_grass_2 90,60 110,60 c9
line far_grass_3 170,60 190,60 c9
line far_grass_4 250,60 270,60 c9
rect trunk_1 30,46,4,14 6 e0
ellipse canopy_1 32,42,15,10 1 e0
ellipse canopy_1_lit 38,40,6,4 9
rect trunk_2 52,48,4,12 6 e0
ellipse canopy_2 54,44,13,9 1 e0
ellipse canopy_2_lit 58,42,5,3 9
rect trunk_3 12,50,3,10 6 e0
ellipse canopy_3 13,46,10,7 1 e0
rect track_bed 0,64,320,28 1
line track_bed_top 0,64 320,64 c0
line track_bed_bottom 0,92 320,92 c0
dots ballast_1 30,76 80,78 120,74 170,80 220,76 270,78 c9
rect sleeper_1 10,66,6,24 6 e0
rect sleeper_2 40,66,6,24 6 e0
rect sleeper_3 70,66,6,24 6 e0
rect sleeper_4 100,66,6,24 6 e0
rect sleeper_5 130,66,6,24 6 e0
rect sleeper_6 160,66,6,24 6 e0
rect sleeper_7 190,66,6,24 6 e0
rect sleeper_8 220,66,6,24 6 e0
rect sleeper_9 250,66,6,24 6 e0
rect sleeper_10 280,66,6,24 6 e0
rect sleeper_11 310,66,6,24 6 e0
line sleeper_lit_1 10,66 16,66 c14
line sleeper_lit_2 70,66 76,66 c14
line sleeper_lit_3 130,66 136,66 c14
line sleeper_lit_4 190,66 196,66 c14
line sleeper_lit_5 250,66 256,66 c14
rect rail_far 0,70,320,3 9 e0
rect rail_near 0,82,320,3 14 e0
line rail_far_shadow 0,73 320,73 c0
line rail_near_shadow 0,85 320,85 c0
line rail_glint_1 20,70 24,70 c14
line rail_glint_2 60,71 65,71 c9
line rail_glint_3 110,70 114,70 c14
line rail_glint_4 150,71 155,71 c9
line rail_glint_5 200,70 204,70 c14
line rail_glint_6 240,71 245,71 c9
line rail_glint_7 280,70 284,70 c14
line rail_glint_8 40,82 45,82 c14
line rail_glint_9 90,83 95,83 c9
line rail_glint_10 140,82 145,82 c14
line rail_glint_11 190,83 195,83 c9
line rail_glint_12 230,82 235,82 c14
rect platform 0,92,320,44 6
rect platform_edge 0,92,320,4 14 e0
rect plank_1 0,96,320,8 6 e0
rect plank_2 0,104,320,8 6 e0
rect plank_3 0,112,320,8 6 e0
rect plank_4 0,120,320,8 6 e0
rect plank_5 0,128,320,8 6 e0
line plank_gap_1 0,104 320,104 c0
line plank_gap_2 0,112 320,112 c0
line plank_gap_3 0,120 320,120 c0
line plank_gap_4 0,128 320,128 c0
line plank_gap_5 0,136 320,136 c0
line grain_1 20,100 70,100 c0
line grain_2 120,100 180,100 c14
line grain_3 240,100 300,100 c0
line grain_4 40,108 100,108 c14
line grain_5 160,108 220,108 c0
line grain_6 260,108 310,108 c14
line grain_7 10,116 60,116 c0
line grain_8 130,116 190,116 c14
line grain_9 230,116 290,116 c0
line grain_10 80,124 140,124 c14
line grain_11 200,124 260,124 c0
dots knots 50,102 150,110 250,118 c0
poly west_path 0,88 48,88 64,96 0,96 6 e0
line west_path_lit 0,88 48,88 c14
rect fence_post_1 52,84,4,12 6 e0
rect fence_post_2 0,84,4,12 6 e0
poly bench_shadow 100,126 210,126 210,132 100,132 0
rect bench_seat 134,108,82,6 6 e0
rect bench_seat_lit 134,108,82,2 14
rect bench_back 140,116,70,10 6 e0
rect bench_back_lit 140,116,70,2 14
line bench_back_gap 140,121 210,121 c0
rect bench_leg_l 142,126,6,10 6 e0
rect bench_leg_r 202,126,6,10 6 e0
rect bench_arm_l 134,110,6,12 6 e0
rect bench_arm_r 210,110,6,12 6 e0
line bench_arm_l_lit 134,110 140,110 c14
line bench_arm_r_lit 210,110 216,110 c14`,
    cycles: [
      {
        name: "rail_glints",
        areas: [
          "rail_glint_1",
          "rail_glint_2",
          "rail_glint_3",
          "rail_glint_4",
          "rail_glint_5",
          "rail_glint_6",
          "rail_glint_7",
          "rail_glint_8",
          "rail_glint_9",
          "rail_glint_10",
          "rail_glint_11",
          "rail_glint_12"
        ],
        colors: [14, 9, 6],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    overlays: []
  },
  general_store: {
    version: 1,
    shot: "cafe palette; a warm general store in 1979 — brown shelves stacked with bright cans, a wooden door with a bell above it, and a hanging lamp pooling light on the swept floor; {buyer} stands in a white shirt between the door and the shelves; moves: the lamp flickers and the can lids glint.",
    draw: `rect ceiling 0,0,320,16 6
rect wall 0,16,320,82 14
rect wainscot 0,80,320,18 6
rect floor_far 0,98,320,14 4
rect floor_mid 0,112,320,12 4
rect floor_near 0,124,320,12 4
line floor_seam1 0,112 319,112 c0
line floor_seam2 0,124 319,124 c0
line plank_f1 40,99 40,111 c6
line plank_f2 120,99 120,111 c6
line plank_f3 200,99 200,111 c6
line plank_f4 280,99 280,111 c6
line plank_m1 20,113 20,123 c6
line plank_m2 100,113 100,123 c6
line plank_m3 180,113 180,123 c6
line plank_m4 260,113 260,123 c6
line plank_n1 60,125 60,135 c6
line plank_n2 140,125 140,135 c6
line plank_n3 220,125 220,135 c6
line plank_n4 300,125 300,135 c6
line wall_seam1 24,16 24,80 c6
line wall_seam2 96,16 96,80 c6
line wall_seam3 190,16 190,80 c6
line wall_seam4 290,16 290,80 c6
rect shelf_l 44,46,78,52 6 e0
rect shelf_l_in 47,49,72,46 6
rect shelf_l_b1 47,60,72,4 6
line shelf_l_b1_edge 47,60 119,60 c0
rect shelf_l_b2 47,72,72,4 6
line shelf_l_b2_edge 47,72 119,72 c0
rect shelf_l_b3 47,84,72,4 6
line shelf_l_b3_edge 47,84 119,84 c0
rect can_l1 52,52,8,8 4 e0
rect can_l2 74,52,8,8 14 e0
rect can_l3 96,52,8,8 15 e0
rect can_l4 52,64,8,8 7 e0
rect can_l5 74,64,8,8 4 e0
rect can_l6 96,64,8,8 14 e0
rect can_l7 52,76,8,8 15 e0
rect can_l8 74,76,8,8 6 e0
rect can_l9 96,76,8,8 4 e0
rect can_l10 52,90,8,8 14 e0
rect can_l11 74,90,8,8 7 e0
rect can_l12 96,90,8,8 15 e0
rect shelf_r 198,46,78,52 6 e0
rect shelf_r_in 201,49,72,46 6
rect shelf_r_b1 201,60,72,4 6
line shelf_r_b1_edge 201,60 273,60 c0
rect shelf_r_b2 201,72,72,4 6
line shelf_r_b2_edge 201,72 273,72 c0
rect shelf_r_b3 201,84,72,4 6
line shelf_r_b3_edge 201,84 273,84 c0
rect can_r1 206,52,8,8 14 e0
rect can_r2 228,52,8,8 4 e0
rect can_r3 250,52,8,8 7 e0
rect can_r4 206,64,8,8 15 e0
rect can_r5 228,64,8,8 6 e0
rect can_r6 250,64,8,8 4 e0
rect can_r7 206,76,8,8 4 e0
rect can_r8 228,76,8,8 14 e0
rect can_r9 250,76,8,8 15 e0
rect can_r10 206,90,8,8 6 e0
rect can_r11 228,90,8,8 15 e0
rect can_r12 250,90,8,8 7 e0
rect door_frame 134,28,44,70 6 e0
rect door 138,32,36,66 6 e0
rect door_panel_t 142,38,28,22 6 e0
rect door_panel_b 142,66,28,24 6 e0
line door_seam 156,32 156,98 c0
rect door_knob 166,60,4,4 14 e0
line bell_hook 156,16 156,20 c0
ellipse bell 156,22,6,6 14 e0
line bell_clapper 156,27 156,30 c0
line lamp_cord 250,16 250,26 c0
poly lamp_shade 240,26 260,26 256,38 244,38 6 e0
ellipse lamp_bulb 250,40,4,5 14 e0
poly lamp_light 214,98 286,98 300,136 200,136 14
ellipse buyer_head 190,52,6,7 6 e0
poly buyer_body 180,59 200,59 199,102 181,102 15 e0
poly buyer_arm_l 180,63 174,65 172,88 178,90 15 e0
poly buyer_arm_r 200,63 206,65 208,88 202,90 15 e0
rect buyer_leg_l 182,102,6,26 6 e0
rect buyer_leg_r 192,102,6,26 6 e0
rect buyer_shoe_l 180,128,9,5 0
rect buyer_shoe_r 191,128,9,5 0
dots glint_1 54,53 55,53 c15
dots glint_2 208,53 209,53 c15
dots glint_3 252,77 253,77 c15`,
    cycles: [
      {
        name: "lamp_flicker",
        areas: ["lamp_bulb", "lamp_light"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      },
      {
        name: "can_glint",
        areas: ["glint_1", "glint_2", "glint_3"],
        colors: [15, 7],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    overlays: []
  },
  schoolyard: {
    version: 1,
    shot: "lowsun palette; a schoolyard at eight in the morning, the wooden {swing} set big in the middle with its long black shadows, the bare {flagpole} at the right against a low yellow sun, the worn {grass} circle under the swing, and the small {store} far off to the north; moves: the glint on the flagpole's ball.",
    draw: `rect sky 0,0,320,56 9
rect sky_band 0,52,320,16 14
ellipse sun 266,30,10,10 14
rect ground_far 0,66,320,14 6
rect ground_mid 0,80,320,24 14
rect ground_near 0,104,320,32 6
poly trees 0,80 0,64 16,58 32,66 50,60 68,68 86,62 104,70 122,64 140,72 158,66 176,74 194,68 212,76 230,70 248,78 266,72 284,80 320,76 320,80 1
rect store_body 52,50,64,28 14 e0
line store_plank1 52,58 116,58 c6
line store_plank2 52,66 116,66 c6
line store_plank3 52,74 116,74 c6
poly store_roof 46,50 84,32 122,50 6 e0
rect store_door 74,62,14,18 1 e0
rect store_window 58,58,12,10 9 e0
line store_window_glint 60,60 68,60 c15
ellipse worn_circle 158,94,68,12 6
dots worn_grass 130,92 150,98 180,90 200,96 c14
dots tuft_a 30,90 32,88 34,90 c6
dots tuft_b 56,98 58,96 60,98 c6
dots tuft_c 76,86 78,84 80,86 c6
dots tuft_d 240,92 242,90 244,92 c6
dots tuft_e 262,86 264,84 266,86 c6
dots tuft_f 292,96 294,94 296,96 c6
dots tuft_g 12,84 14,82 16,84 c6
dots tuft_h 20,120 22,117 24,120 c14
dots tuft_i 48,130 50,127 52,130 c14
dots tuft_j 76,122 78,119 80,122 c14
dots tuft_k 120,132 122,129 124,132 c14
dots tuft_l 240,126 242,123 244,126 c14
dots tuft_m 268,132 270,129 272,132 c14
dots tuft_n 296,122 298,119 300,122 c14
dots tuft_o 302,134 304,131 306,134 c14
dots tuft_p 40,112 42,109 44,112 c14
dots tuft_q 20,72 22,70 24,72 c14
dots tuft_r 130,74 132,72 134,74 c14
dots tuft_s 200,70 202,68 204,70 c14
dots tuft_t 290,74 292,72 294,74 c14
dots tuft_u 8,132 10,129 12,132 c14
dots tuft_v 168,130 170,127 172,130 c14
dots tuft_w 210,116 212,113 214,116 c14
dots tuft_x 306,112 308,109 310,112 c14
poly shadow_l1 94,103 104,103 72,113 64,113 0
poly shadow_l2 131,103 141,103 109,113 101,113 0
poly shadow_r1 182,103 192,103 160,113 152,113 0
poly shadow_r2 219,103 229,103 197,113 189,113 0
rect swing_bar 112,36,92,5 6 e0
line swing_bar_lit 112,36 204,36 c14
poly swing_leg_l1 111,36 115,36 101,104 96,104 6 e0
poly swing_leg_l2 114,36 118,36 138,104 133,104 6 e0
poly swing_leg_r1 199,36 203,36 189,104 184,104 6 e0
poly swing_leg_r2 202,36 206,36 226,104 221,104 6 e0
line swing_leg_l2_lit 118,36 138,104 c14
line swing_leg_r2_lit 206,36 226,104 c14
line swing_rope1 146,41 146,86 c0
line swing_rope2 170,41 170,86 c0
rect swing_seat 142,86,32,4 14 e0
line swing_seat_lit 142,90 174,90 c6
rect flagpole 250,22,4,84 6 e0
rect flagpole_lit 253,22,1,84 14
ellipse flagpole_ball 252,20,4,4 14 e0
ellipse flagpole_glint 250,18,2,2 9
rect flagpole_base 242,106,20,5 6 e0`,
    cycles: [{ name: "finial glint", areas: ["flagpole_glint"], colors: [9, 14], style: "pingpong", ms: 900 }],
    overlays: []
  },
  church: {
    version: 1,
    shot: "fog palette; a white church with a steeple and a plain door in morning mist; {church}, {steeple}, {door}, {sun}, {trees}, {fence}; moves: nothing",
    draw: `rect sky 0,0,320,50 7
rect sky_band 0,42,320,8 15
ellipse sun 250,18,8,8 14 e0
ellipse cloud1 60,20,20,6 15
ellipse cloud2 100,22,15,5 15
ellipse cloud3 200,28,25,7 15
rect mist_far 0,48,320,4 15
rect trunk_left 30,30,6,25 8 e0
ellipse canopy_left 33,22,18,12 7 e0
dots leaves_left 20,18 25,15 40,20 45,25 30,30 15,28 c8
rect trunk_right 280,35,6,20 8 e0
ellipse canopy_right 283,28,15,10 7 e0
dots leaves_right 270,25 280,20 290,25 300,30 285,35 c8
rect fence_rail 0,45,320,3 8 e0
rect post1 40,38,4,12 8 e0
rect post2 70,38,4,12 8 e0
rect post3 100,38,4,12 8 e0
rect post4 220,38,4,12 8 e0
rect post5 250,38,4,12 8 e0
rect post6 280,38,4,12 8 e0
line fence_wire 0,44 320,44 c0
rect ground_far 0,50,320,20 15
rect ground_mid 0,70,320,30 7
rect ground_near 0,100,320,36 8
dots grass1 10,60 20,55 30,65 40,58 50,62 60,57 70,64 80,59 90,63 100,56 110,61 120,65 130,58 140,62 150,57 160,64 170,59 180,63 190,56 200,61 210,65 220,58 230,62 240,57 250,64 260,59 270,63 280,56 290,61 300,65 310,58 c8
dots grass2 5,75 15,80 25,72 35,78 45,74 55,79 65,73 75,77 85,71 95,76 105,80 115,74 125,79 135,73 145,77 155,71 165,76 175,80 185,74 195,79 205,73 215,77 225,71 235,76 245,80 255,74 265,79 275,73 285,77 295,71 305,76 c7
dots grass3 10,110 20,120 30,105 40,115 50,125 60,108 70,118 80,112 90,122 100,106 110,116 120,126 130,109 140,119 150,113 160,123 170,107 180,117 190,127 200,110 210,120 220,114 230,124 240,108 250,118 260,128 270,111 280,121 290,115 300,125 310,109 c7
ellipse church_shadow 160,112,70,10 0
rect church_body 100,60,120,50 15 e0
rect church_left_shade 100,60,18,50 7 e0
poly church_roof 95,60 160,30 225,60 8 e0
line roof_eave 95,60 225,60 c0
line roof_line1 110,55 155,38 c0
line roof_line2 130,50 165,35 c0
line roof_line3 150,45 175,33 c0
line roof_line4 170,50 195,38 c0
line roof_line5 190,55 215,43 c0
rect steeple_tower 110,30,24,30 15 e0
rect steeple_shade 110,30,6,30 7 e0
poly steeple_roof 106,30 122,10 138,30 8 e0
line steeple_roof_line1 112,26 122,14 c0
line steeple_roof_line2 122,14 132,26 c0
rect steeple_band 110,28,24,2 8 e0
ellipse steeple_finial 122,8,2,2 8 e0
line steeple_block1 116,35 134,35 c7
line steeple_block2 116,45 134,45 c7
rect door_frame 148,84,24,26 15 e0
rect door 150,86,20,24 8 e0
line door_plank1 155,86 155,110 c0
line door_plank2 160,86 160,110 c0
line door_plank3 165,86 165,110 c0
dots door_handle 168,98 c15
rect window1_frame 122,70,12,16 15 e0
rect window1 124,72,8,12 7 e0
line window1_mullion 128,72 128,84 c0
line window1_cross 124,78 132,78 c0
rect window2_frame 184,70,12,16 15 e0
rect window2 186,72,8,12 7 e0
line window2_mullion 190,72 190,84 c0
line window2_cross 186,78 194,78 c0
line church_block1 118,65 220,65 c7
line church_block2 118,75 220,75 c7
line church_block3 118,85 220,85 c7
line church_block4 118,95 220,95 c7
line church_block5 118,105 220,105 c7
dots church_cracks 130,70 140,80 150,90 160,100 170,70 180,80 190,90 200,100 c8
rect mist1 0,58,320,2 15
rect mist2 0,78,320,2 15
rect mist3 0,98,320,2 15
rect mist4 0,118,320,2 15`,
    cycles: [],
    overlays: []
  },
  graveyard: {
    version: 1,
    shot: "fog palette; a quiet morning graveyard with a distant {church} north, leaning {stones} in the {grass}, a low {sun} right; moves: nothing.",
    draw: `rect sky 0,0,320,58 7
rect sky_band 0,48,320,10 15
ellipse sun_glow 252,22,16,16 15
ellipse sun 252,22,8,8 14
rect ground_far 0,58,320,18 15
rect ground_mid 0,76,320,20 7
rect ground_near 0,96,320,40 8
poly path 148,58 172,58 182,136 138,136 7
line path_edge_l 148,58 138,136 c0
line path_edge_r 172,58 182,136 c0
dots path_stones 150,80 160,90 155,110 170,120 c8
poly church_body 132,32 188,32 188,58 132,58 7 e8
poly church_roof 126,32 160,16 194,32 8 e0
rect church_tower 140,18,20,42 7 e8
poly church_tower_roof 136,18 150,8 164,18 8 e0
rect church_door 154,42,12,16 8 e0
poly church_window 146,38 150,34 154,38 154,44 146,44 8 e0
line church_line 132,40 188,40 c8
line church_line2 132,48 188,48 c8
poly tree_trunk 50,70 56,70 58,100 48,100 8 e0
ellipse tree_top 52,60,22,18 8 e0
ellipse tree_top2 40,66,16,14 8 e0
ellipse tree_top3 64,64,18,16 8 e0
ellipse shadow_far1 78,78,8,3 0
rect stone_far1 72,64,10,14 7 e0
line stone_far1_top 72,64 82,64 c0
rect stone_far1_side 80,64,2,14 8 e0
ellipse shadow_far2 108,76,8,3 0
rect stone_far2 102,62,12,14 15 e0
line stone_far2_top 102,62 114,62 c0
rect stone_far2_side 112,62,2,14 8 e0
ellipse shadow_far3 198,76,8,3 0
rect stone_far3 192,63,10,13 7 e0
line stone_far3_top 192,63 202,63 c0
rect stone_far3_side 200,63,2,13 8 e0
ellipse shadow_far4 228,78,7,3 0
rect stone_far4 222,65,9,13 15 e0
line stone_far4_top 222,65 231,65 c0
rect stone_far4_side 229,65,2,13 8 e0
ellipse shadow_mid1 68,100,10,4 0
poly stone_mid1 60,82 76,82 78,102 58,102 7 e0
line stone_mid1_top 60,82 76,82 c0
poly stone_mid1_side 74,82 78,102 76,102 72,82 8 e0
ellipse shadow_mid2 98,104,10,4 0
poly stone_mid2 90,80 106,78 108,104 88,104 15 e0
line stone_mid2_top 90,80 106,78 c0
poly stone_mid2_side 104,78 108,104 106,104 102,80 8 e0
ellipse shadow_mid3 188,102,10,4 0
poly stone_mid3 180,84 196,84 198,102 178,102 7 e0
line stone_mid3_top 180,84 196,84 c0
poly stone_mid3_side 194,84 198,102 196,102 192,84 8 e0
ellipse shadow_mid4 218,106,9,4 0
poly stone_mid4 210,86 226,86 228,106 208,106 15 e0
line stone_mid4_top 210,86 226,86 c0
poly stone_mid4_side 224,86 228,106 226,106 222,86 8 e0
ellipse shadow_near1 78,132,14,5 0
poly stone_near1 68,108 88,108 90,132 66,132 7 e0
line stone_near1_top 68,108 88,108 c0
poly stone_near1_side 86,108 90,132 88,132 84,108 8 e0
ellipse shadow_near2 118,132,14,5 0
poly stone_near2 108,110 128,110 130,132 106,132 15 e0
line stone_near2_top 108,110 128,110 c0
poly stone_near2_side 126,110 130,132 128,132 124,110 8 e0
ellipse shadow_main 168,134,20,6 0
poly main_stone 168,100 194,96 204,132 178,136 7 e0
line main_stone_top 168,100 194,96 c0
poly main_stone_side 194,96 204,132 200,134 190,98 8 e0
poly main_stone_light 194,96 204,132 202,134 192,98 15 e0
line main_stone_crack 178,106 182,116 176,124 c0
line main_stone_crack2 186,108 190,118 c0
ellipse shadow_near3 228,132,12,5 0
poly stone_near3 220,110 236,110 238,132 218,132 15 e0
line stone_near3_top 220,110 236,110 c0
poly stone_near3_side 234,110 238,132 236,132 232,110 8 e0
line grass_tuft1 60,100 62,96 64,100 c0
line grass_tuft2 140,90 142,86 144,90 c0
line grass_tuft3 200,112 202,108 204,112 c0
line grass_tuft4 250,96 252,92 254,96 c0
line grass_tuft5 100,120 102,116 104,120 c0
line grass_tuft6 160,124 162,120 164,124 c0
line grass_tuft7 40,130 42,126 44,130 c0
line grass_tuft8 280,110 282,106 284,110 c0
line grass_tuft9 210,80 212,76 214,80 c0
line grass_tuft10 120,70 122,66 124,70 c0`,
    cycles: [],
    overlays: []
  }
};

export const endings = {
  ending_save: {
    version: 1,
    shot: "forest palette; a young woman in yellow blows a small whistle under her grandfather's old apple tree as neighbours come up the path with baskets and a ladder and the referee waits at the gate; moves: the whistle glints and the note ripples out.",
    draw: `rect sky 0,0,320,52 14
rect ground_far 0,52,320,16 10
rect ground_mid 0,68,320,28 2
rect ground_near 0,96,320,40 2
dots far_flowers 24,58 56,60 88,56 120,62 152,58 184,60 216,56 248,62 280,58 c14
line tufts_a 18,110 24,104 30,112 38,106 46,114 c10
line tufts_b 60,124 66,118 72,126 80,120 88,128 c10
line tufts_c 150,116 156,110 162,118 170,112 178,120 c10
line tufts_d 210,130 216,124 222,132 230,126 238,134 c10
line tufts_e 264,112 270,106 276,114 284,108 c10
dots ground_flowers 34,118 78,110 128,124 172,132 232,116 288,120 c14
ellipse ft1c 22,47,5,5 2
rect ft1t 21,50,2,8 2
ellipse ft2c 70,45,5,5 2
rect ft2t 69,48,2,9 2
ellipse ft3c 118,47,5,5 2
rect ft3t 117,50,2,8 2
ellipse ft4c 166,45,5,5 2
rect ft4t 165,48,2,9 2
ellipse ft5c 214,47,5,5 2
rect ft5t 213,50,2,8 2
ellipse ft6c 262,45,5,5 2
rect ft6t 261,48,2,9 2
ellipse ft7c 306,47,5,5 2
rect ft7t 305,50,2,8 2
ellipse mt1c 24,66,13,10 10 e0
ellipse mt1s 28,71,9,6 2
ellipse mt2c 72,64,13,10 10 e0
ellipse mt2s 76,69,9,6 2
ellipse mt3c 120,66,13,10 10 e0
ellipse mt3s 124,71,9,6 2
ellipse mt4c 168,64,13,10 10 e0
ellipse mt4s 172,69,9,6 2
ellipse mt5c 216,66,13,10 10 e0
ellipse mt5s 220,71,9,6 2
ellipse mt6c 300,64,13,10 10 e0
ellipse mt6s 304,69,9,6 2
poly path 238,70 272,70 200,136 58,136 14 e0
dots path_stones 224,84 214,96 200,108 186,120 172,130 236,90 226,104 c12
line path_rut_a 244,78 214,116 c2
line path_rut_b 258,80 232,110 c2
rect gate_post_l 240,56,4,24 2 e0
rect gate_post_r 268,56,4,24 2 e0
rect gate_rail 240,60,32,3 2 e0
line fence 272,64 319,58 c0
ellipse ref_head 232,63,2,2 12
poly ref_body 228,66 236,66 237,78 227,78 2 e0
ellipse ref_hat 232,72,4,2 14 e0
ellipse ref_shadow 232,79,5,2 0
ellipse p1_head 60,88,2,2 12
poly p1_body 57,91 63,91 64,104 56,104 2 e0
ellipse p1_basket 66,98,3,2 14 e0
ellipse p1_shadow 60,105,5,2 0
ellipse p2_head 34,86,2,2 12
poly p2_body 31,89 37,89 38,100 30,100 2 e0
ellipse p2_basket 28,94,3,2 12 e0
ellipse p2_shadow 34,101,4,2 0
ellipse p3_head 150,108,3,3 12
poly p3_body 146,112 154,112 156,130 144,130 2 e0
ellipse p3_basket 160,120,4,3 14 e0
ellipse p3_shadow 150,131,7,2 0
ellipse p4_head 190,97,3,3 12
poly p4_body 186,101 194,101 195,116 185,116 2 e0
ellipse p4_basket 199,108,4,3 12 e0
ellipse p4_shadow 190,117,6,2 0
ellipse p5_head 218,88,2,2 12
poly p5_body 215,91 221,91 222,104 214,104 2 e0
ellipse p5_shadow 218,105,5,2 0
line ladder_rail_a 202,92 222,72 c14
line ladder_rail_b 208,96 228,76 c14
line ladder_rungs 205,90 211,94 208,87 214,91 211,84 217,88 214,81 220,85 c14
ellipse p6_head 238,81,2,2 12
poly p6_body 235,84 241,84 242,94 234,94 2 e0
ellipse p6_shadow 238,95,4,2 0
poly old_canopy 110,6 148,12 174,28 184,48 176,66 156,78 118,82 84,80 58,68 44,48 50,28 74,12 10 e0
ellipse canopy_lit 128,20,32,9 14
ellipse canopy_shade1 158,66,16,9 2
ellipse canopy_shade2 96,74,20,7 2
ellipse canopy_shade3 132,64,14,6 2
dots apples_a 66,30 74,26 62,40 80,34 88,44 72,48 c12
dots apples_b 108,20 118,26 126,36 116,46 128,52 c12
dots apples_c 140,24 150,32 158,44 146,52 136,58 c12
dots apples_d 92,56 104,60 120,66 136,68 84,66 c12
poly old_trunk 100,112 103,80 109,74 120,78 122,112 2 e0
poly trunk_lit 116,112 114,80 110,76 108,80 110,112 12
poly old_shadow 98,110 76,114 36,130 74,134 112,130 120,114 0
line sound_a 146,90 154,86 158,80 c14
line sound_b 190,72 202,64 206,52 c12
line sound_c 212,78 228,68 234,52 c12
ellipse w_hair 134,87,5,6 2
ellipse w_head 134,89,3,3 12
poly w_dress 126,93 142,93 146,118 122,118 14 e0
poly w_arm_up 137,96 133,92 136,90 140,94 12 e0
rect w_whistle 137,89,6,3 10 e0
poly w_arm_dn 126,95 120,108 123,110 129,98 12 e0`,
    cycles: [
      { name: "whistle_glint", areas: ["w_whistle"], colors: [10, 14], style: "pingpong", ms: 500 },
      {
        name: "note_shimmer",
        areas: ["sound_a", "sound_b", "sound_c"],
        colors: [14, 12, 10],
        style: "pingpong",
        ms: 700
      }
    ]
  },
  ending_sell: {
    version: 1,
    shot: "lowsun palette; a young woman in a dark dress stands at the fence of her grandfather's bare orchard at sundown, rows of stumps and long shadows behind her, a low sun at the right; moves: a few flecks of the last light twinkle on the ground.",
    draw: `rect sky 0,0,320,48 9
rect glow 0,38,320,10 14
ellipse sun 250,24,15,13 14
rect ground 0,48,320,88 6
rect far_lit 0,48,320,8 14
line crack_a 8,62 44,64 c0
line crack_b 100,58 132,61 c0
line crack_c 200,60 236,58 c0
line crack_d 268,64 306,66 c0
line crack_e 12,88 40,92 c0
line crack_f 190,96 224,94 c0
line crack_g 250,84 286,88 c0
line tuft_a 56,74 58,70 60,74 c0
line tuft_b 150,84 152,80 154,84 c0
line tuft_c 246,100 248,96 250,100 c0
rect clod_a 118,66,5,2 0
rect clod_b 206,88,4,2 0
rect clod_c 66,96,5,2 0
rect lit_a 34,66,10,3 14
rect lit_b 160,92,14,3 14
rect lit_c 244,76,12,3 14
rect stump_1a 56,58,4,5 1 e0
rect sh_1a 46,62,14,2 0
rect stump_1b 92,58,4,5 1 e0
rect sh_1b 82,62,14,2 0
rect stump_1c 128,58,4,5 1 e0
rect sh_1c 118,62,14,2 0
rect stump_1d 164,58,4,5 1 e0
rect sh_1d 154,62,14,2 0
rect stump_1e 200,58,4,5 1 e0
rect sh_1e 190,62,14,2 0
rect stump_1f 236,58,4,5 1 e0
rect sh_1f 226,62,14,2 0
rect stump_1g 272,58,4,5 1 e0
rect sh_1g 262,62,14,2 0
rect stump_1h 308,58,4,5 1 e0
rect sh_1h 298,62,14,2 0
rect stump_2a 36,70,6,8 1 e0
rect top_2a 36,70,6,2 14
poly sh_2a 36,78 42,78 30,84 24,84 0
rect stump_2b 78,70,6,8 1 e0
rect top_2b 78,70,6,2 14
poly sh_2b 78,78 84,78 72,84 66,84 0
rect stump_2c 120,70,6,8 1 e0
rect top_2c 120,70,6,2 14
poly sh_2c 120,78 126,78 114,84 108,84 0
rect stump_2d 162,70,6,8 1 e0
rect top_2d 162,70,6,2 14
poly sh_2d 162,78 168,78 156,84 150,84 0
rect stump_2e 204,70,6,8 1 e0
rect top_2e 204,70,6,2 14
poly sh_2e 204,78 210,78 198,84 192,84 0
rect stump_2f 246,70,6,8 1 e0
rect top_2f 246,70,6,2 14
poly sh_2f 246,78 252,78 240,84 234,84 0
rect stump_2g 288,70,6,8 1 e0
rect top_2g 288,70,6,2 14
poly sh_2g 288,78 294,78 282,84 276,84 0
rect log 218,80,26,5 1 e0
line log_lit 218,80 244,80 c14
rect stump_3a 26,88,9,12 1 e0
rect top_3a 26,88,9,3 14
poly sh_3a 26,100 35,100 22,106 13,106 0
rect stump_3b 76,88,9,12 1 e0
rect top_3b 76,88,9,3 14
poly sh_3b 76,100 85,100 72,106 63,106 0
rect stump_3c 126,88,9,12 1 e0
rect top_3c 126,88,9,3 14
poly sh_3c 126,100 135,100 122,106 113,106 0
rect stump_3d 176,88,9,12 1 e0
rect top_3d 176,88,9,3 14
poly sh_3d 176,100 185,100 172,106 163,106 0
rect stump_3e 226,88,9,12 1 e0
rect top_3e 226,88,9,3 14
poly sh_3e 226,100 235,100 222,106 213,106 0
rect stump_3f 276,88,9,12 1 e0
rect top_3f 276,88,9,3 14
poly sh_3f 276,100 285,100 272,106 263,106 0
ellipse hair 100,52,6,6 0
poly dress 92,57 108,57 114,66 112,106 88,106 86,66 1 e0
line rim 114,66 112,104 c14
dots flecks 60,66 132,80 196,68 72,94 238,96 160,100 44,84 280,74 c14
rect rail 0,106,320,9 1 e0
line rail_lit 0,106 320,106 c14
rect rail2 0,124,320,8 1 e0
line rail2_lit 0,124 320,124 c14
rect post_1 20,98,7,38 1 e0
rect postlit_1 25,98,2,38 14
rect post_2 68,98,7,38 1 e0
rect postlit_2 73,98,2,38 14
rect post_3 116,98,7,38 1 e0
rect postlit_3 121,98,2,38 14
rect post_4 164,98,7,38 1 e0
rect postlit_4 169,98,2,38 14
rect post_5 212,98,7,38 1 e0
rect postlit_5 217,98,2,38 14
rect post_6 260,98,7,38 1 e0
rect postlit_6 265,98,2,38 14
rect post_7 308,98,7,38 1 e0
rect postlit_7 313,98,2,38 14
rect fshadow 0,134,320,2 0`,
    cycles: [
      {
        name: "last_light",
        areas: ["flecks"],
        colors: [14, 6],
        style: "pingpong",
        scatter: true,
        ms: 900
      }
    ]
  }
};

export const boxart = {
  shot: "The dwarf: a small black-dressed woman before the vast old tree, goldenhour palette, sun low behind the orchard — will she find the whistle before the buyer comes?",
  titleAt: "bottom",
  draw: `rect sky_base 0,0,480,232 12
poly sky_tl 0,0 190,0 0,90 5
poly sky_tr 480,0 300,0 480,80 5
rect sky_low 0,236,480,10 14
ellipse sun 108,192,30,30 14
rect ground_far 0,246,480,14 12
rect ground_mid 0,260,480,18 4
rect ground_near 0,278,480,27 6
dots gd 100,252 180,254 260,251 340,253 420,252 c14
dots gm 140,268 240,272 320,266 440,270 c5
line g1 120,292 122,284 c12
line g2 200,296 202,288 c5
line g3 300,290 302,283 c5
line g4 400,294 402,286 c12
line g5 80,286 82,280 c5
rect st1_tr 58,236,5,14 6
ellipse st1_rim 58,228,17,15 14
ellipse st1_can 61,229,17,15 4
rect st2_tr 98,240,5,10 6
ellipse st2_rim 98,232,14,12 14
ellipse st2_can 101,233,14,12 4
rect st3_tr 139,242,4,8 6
ellipse st3_rim 138,236,12,10 14
ellipse st3_can 140,237,12,10 4
rect st4_tr 398,239,5,11 6
ellipse st4_rim 398,230,15,13 14
ellipse st4_can 401,231,15,13 4
rect st5_tr 439,241,4,9 6
ellipse st5_rim 438,234,13,11 14
ellipse st5_can 441,235,13,11 4
rect st6_tr 468,236,5,12 6
ellipse st6_rim 468,228,16,14 14
ellipse st6_can 471,229,16,14 4
ellipse can_rim1 288,96,158,84 14
ellipse can_rim2 178,132,66,50 14
ellipse can_rim3 426,136,60,48 14
ellipse can1 300,100,158,84 4
ellipse can2 190,136,66,50 4
ellipse can3 438,140,60,48 4
ellipse can_sh1 410,150,80,46 5
ellipse can_sh2 240,164,70,26 5
ellipse can_dk1 330,44,70,30 5
dots can_marks 180,110 220,90 260,60 350,80 420,120 380,160 300,150 240,140 c5
dots can_lit 150,120 200,100 250,70 330,60 400,110 440,140 c14
poly trunk 272,278 262,152 288,114 322,112 342,148 336,278 6 e0
poly trunk_lit 272,274 262,152 288,114 294,118 270,156 281,274 14
poly trunk_dark 336,278 342,148 322,112 331,116 348,152 344,278 4
line bark_a 288,150 290,272 c0
line bark_b 302,124 304,276 c0
line bark_c 318,136 316,274 c0
line bark_d 292,180 300,180 c0
line bark_e 308,200 316,200 c0
poly root_l 272,278 246,262 230,270 248,282 266,288 6 e0
poly root_r 336,278 362,260 378,268 360,282 342,288 6 e0
ellipse tree_shadow 420,284,78,11 0
ellipse fig_shadow 192,298,24,5 0
poly arm_l 159,241 154,268 159,270 164,243 0
poly arm_r 177,241 183,268 178,270 172,243 0
poly dress 162,239 174,239 180,300 156,300 0
rect neck 166,234,4,6 0
ellipse head 168,229,5,6 0
line fig_rim 162,243 156,299 c14
line fig_rim2 164,224 163,233 c14`
};

// The colour the cover and the box art stand on, as the world states it (BRIEF.md §7); a world that states none has none: the game measures it from the rooms.
export const bg = 6;
