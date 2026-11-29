// Pictures for "The Hour of Suds and Iron" (shared by the world's languages): one per room (18) and one per ending (2), as the world's AI drew them in the short notation
// (BRIEF.md §7); the poster of its page (cover) and its box art. Written by tools/world.mjs add from the hand-in.

export default {
  wash_cellar: {
    version: 1,
    shot: "Eye-level facing north, VP 112,50; cellar; dim overhead lantern glow falling on damp vault arches and murky water; {ladder} at left climbing into a ceiling shadow, flooded masonry trench in center; dressing {cock} fitted to mossy stone, weeping lime cracks, slimy floor flagstones; moves: condensation drops into trench (the shimmer recipe: a pingpong)",
    draw: `vp 112,50
rect bg 0,0,320,136 0
poly vault_back 40,10 200,10 240,64 0,64 8
poly arch_l 0,0 60,0 70,64 0,72 1
poly arch_r 190,0 320,0 320,80 180,64 1
poly ceiling 50,0 200,0 180,24 60,24 8
rect hatch_frame 96,6,36,18 0
rect hatch_lip 98,8,32,14 6
rect hatch_dark 100,10,28,10 0
poly trench_l 0,72 100,64 88,136 0,136 8
poly trench_r 180,64 320,76 320,136 210,136 8
poly canal_water 100,64 180,64 210,136 88,136 6
poly canal_far 102,64 178,64 184,72 98,72 0
poly canal_mid 98,72 184,72 192,92 94,92 8
poly canal_fore 94,92 192,92 202,118 90,118 6
poly flag_l1 0,82 82,72 78,88 0,102 6
poly flag_l2 0,102 78,88 74,106 0,122 8
poly flag_l3 0,122 74,106 70,136 0,136 6
poly flag_r1 195,72 320,84 320,102 188,88 6
poly flag_r2 188,88 320,102 320,120 182,108 8
poly flag_r3 182,108 320,120 320,136 174,136 6
line joint_l1 0,102 78,88 c0
line joint_l2 0,122 74,106 c0
line joint_r1 188,88 320,102 c0
line joint_r2 182,108 320,120 c0
poly arch_face_l 20,0 48,0 42,68 12,70 6
poly arch_face_r 240,0 270,0 260,74 230,70 6
line brick_1 22,14 46,14 c0
line brick_2 20,28 44,28 c0
line brick_3 18,42 43,42 c0
line brick_4 16,56 42,56 c0
line brick_5 242,16 268,16 c0
line brick_6 238,32 265,32 c0
line brick_7 235,48 263,48 c0
line brick_8 232,62 261,62 c0
poly lime_stain1 138,20 144,18 142,42 136,40 14
poly lime_stain2 160,24 164,22 163,38 159,36 14
poly stone_patch 118,28 132,26 130,36 116,38 6
poly slime_bank 88,64 104,64 96,128 84,128 8
line rim_edge_l 100,64 88,136 c14
line rim_edge_r 180,64 210,136 c0
rect cock_base 68,90,8,10 0
rect cellar_cock 70,92,10,6 7
rect cock_spout 74,98,4,5 8
line cock_key 72,88 78,88 c7
line cock_stem 75,88 75,92 c7
line drip_line 76,103 76,106 c14
rect ladder_strut_l 102,12,3,100 0
rect ladder_strut_r 118,12,3,100 0
rect ladder_rung1 105,18,13,2 0
rect ladder_rung2 105,28,13,2 0
rect ladder_rung3 105,38,13,2 0
rect ladder_rung4 105,48,13,2 0
rect ladder_rung5 105,58,13,2 0
rect ladder_rung6 105,68,13,2 0
rect ladder_rung7 105,78,13,2 0
rect ladder_rung8 105,88,13,2 6
rect cistern_ladder 102,12,19,86 none e0
line ladder_lit_l 102,14 102,82 c14
line ladder_lit_r 118,14 118,82 c14
line rung_lit1 105,18 118,18 c14
line rung_lit2 105,28 118,28 c14
line rung_lit3 105,38 118,38 c14
line rung_lit4 105,48 118,48 c14
line rung_lit5 105,58 118,58 c14
line rung_lit6 105,68 118,68 c14
line rung_lit7 105,78 118,78 c14
line water_submerge 101,92 122,92 c6
line water_cut_l 89,122 105,122 c0
line water_cut_r 170,126 195,126 c0
line water_line1 110,80 134,80 c6
line water_line2 140,86 168,86 c6
line water_line3 118,104 152,104 c6
line water_line4 130,116 172,116 c6
line g1 120,74 123,74 c14
line g2 126,75 128,75 c14
line g3 138,82 141,82 c14
line g4 146,84 148,84 c6
line g5 112,96 115,96 c14
line g6 122,98 125,98 c6
line g7 150,102 153,102 c14
line g8 158,103 160,103 c14
line g9 128,112 132,112 c14
line g10 138,114 141,114 c6
line g11 144,122 148,122 c14
line g12 160,124 163,124 c14
poly shadow_l 0,0 24,0 0,64 0
poly shadow_r 296,0 320,0 320,64 0
poly shadow_crn_l 0,116 36,136 0,136 0
poly shadow_crn_r 284,136 320,116 320,136 0
line trench_dark 88,136 100,64 c0`,
    cycles: [
      {
        name: "the water shimmer",
        areas: ["g1", "g2", "g3", "g4", "g5", "g6", "g7", "g8", "g9", "g10", "g11", "g12"],
        colors: [14, 6, 8],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    overlays: [{ object: "drain_pipe", at: [220, 94] }]
  },
  cistern_landing: {
    version: 1,
    shot: "Eye-level facing north toward the brick archway, vanishing point x=160 y=68; cellar; cold lamp and damp soot on flagstones and masonry; {arch} north leading outward, low vault west, stone platform above sunken {drain}; dressing includes {ladder} rails south, stone flags, iron {grate}, lime wash stains, damp wall course; moves: the drain pool (the shimmer recipe: a pingpong)",
    draw: `vp 160,68
rect bg 0,0,320,136 0
rect back_wall 0,0,320,80 8
poly arch_outer 118,12 202,12 216,80 104,80 6
poly arch_inner 126,20 194,20 206,80 114,80 0
poly tunnel_far 132,32 188,32 196,80 124,80 8
line tunnel_seam 160,32 160,80 c0
poly west_arch 0,26 48,34 52,90 0,96 6
poly west_hole 0,36 38,42 42,90 0,96 0
poly floor_far 0,80 320,80 320,98 0,98 6
poly floor_mid 0,98 320,98 320,118 0,118 8
poly floor_near 0,118 320,118 320,136 0,136 0
rect drain_pit 110,88,100,28 0
rect drain_water 114,92,92,20 1
line grate_frame_t 110,88 210,88 c8
line grate_frame_b 110,116 210,116 c8
line grate_frame_l 110,88 110,116 c8
line grate_frame_r 210,88 210,116 c8
line grate_b1 126,88 126,116 c8
line grate_b2 142,88 142,116 c8
line grate_b3 158,88 158,116 c8
line grate_b4 174,88 174,116 c8
line grate_b5 190,88 190,116 c8
line grate_b6 206,88 206,116 c8
line drain_lip 104,86 216,86 c6
rect wall_panel_l 52,10,66,70 8
rect wall_panel_r 216,10,104,70 8
rect brick_l1 56,18,24,8 6
rect brick_l2 86,22,28,7 6
rect brick_l3 60,34,32,8 6
rect brick_l4 74,48,26,7 6
rect brick_l5 54,60,30,8 6
rect brick_r1 222,16,26,8 6
rect brick_r2 256,22,34,7 6
rect brick_r3 234,32,30,8 6
rect brick_r4 270,44,28,8 6
rect brick_r5 228,56,36,7 6
rect brick_r6 268,62,30,8 6
line mortar_h1 52,26 118,26 c0
line mortar_h2 52,42 118,42 c0
line mortar_h3 52,56 118,56 c0
line mortar_h4 52,68 118,68 c0
line mortar_rh1 216,24 320,24 c0
line mortar_rh2 216,40 320,40 c0
line mortar_rh3 216,52 320,52 c0
line mortar_rh4 216,68 320,68 c0
poly lime_stain1 92,20 108,22 104,44 94,40 7
poly lime_stain2 244,14 256,16 252,36 242,32 7
poly lime_stain3 78,54 88,56 86,72 76,70 7
line flag_j1 0,104 110,104 c0
line flag_j2 210,104 320,104 c0
line flag_j3 45,98 45,118 c0
line flag_j4 90,80 90,98 c0
line flag_j5 240,98 240,118 c0
line flag_j6 280,80 280,98 c0
line flag_j7 150,118 150,136 c0
line flag_j8 60,118 60,136 c0
line flag_j9 250,118 250,136 c0
line ladder_l 140,124 140,136 c8
line ladder_r 180,124 180,136 c8
line ladder_r1 140,128 180,128 c8
line ladder_r2 140,134 180,134 c8
rect lamp_bracket 120,40,4,8 0
rect lamp_body 118,48,8,10 6
ellipse lamp_glow 122,53,14,8 6
ellipse lamp_core 122,53,5,4 14
poly lamp_spill 112,58 132,58 138,80 106,80 14
poly floor_light 108,80 136,80 132,94 100,94 14
rect shelf_board 240,74,44,4 6
line shelf_bracket_l 246,78 246,84 c0
line shelf_bracket_r 278,78 278,84 c0
line shm1 130,96 133,96 c15
line shm2 145,100 148,100 c14
line shm3 162,95 166,95 c15
line shm4 178,102 181,102 c14
line shm5 152,108 156,108 c15
line shm6 168,111 171,111 c6
line shm7 138,105 141,105 c14
line shm8 184,98 187,98 c15`,
    cycles: [
      {
        name: "the shimmer",
        areas: ["shm1", "shm2", "shm3", "shm4", "shm5", "shm6", "shm7", "shm8"],
        colors: [15, 14, 6],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    overlays: [{ object: "bar_of_soap", at: [252, 66] }]
  },
  coal_vault: {
    version: 1,
    shot: "eye-level facing north, vanishing point slightly right; cellar; dim lantern light hanging from ceiling arch, casting harsh amber on brick voussoirs and mounds; the towering {heap} of slack-coal dominating columns 80 to 220, flanking brick vaulting in the wings; dressing includes arched {ceiling}, brick {archway} east, iron {chute} on west wall, and timber {baffle}; moves: the swinging lantern flame (the candle recipe: a flicker), its amber cast (the candlelight recipe: a flicker)",
    draw: `rect bg 0,0,320,136 0
poly ceil_far 40,0 280,0 260,38 60,38 8
poly ceil_rib_back 56,36 264,36 256,44 64,44 0
poly ceil_near 0,0 320,0 290,26 30,26 8
poly wall_back 60,38 260,38 250,90 70,90 8
poly arch_e_opening 234,48 274,48 278,98 230,98 0
poly arch_e_jamb 230,46 236,44 236,98 230,98 6
poly arch_e_head 230,46 254,38 278,46 274,50 254,43 234,50 6
poly arch_e_recess 238,48 270,48 274,98 234,98 1
poly arch_e_floor 234,92 274,92 284,106 226,106 8
line arch_e_brick1 232,54 236,54 c0
line arch_e_brick2 232,64 236,64 c0
line arch_e_brick3 232,74 236,74 c0
line arch_e_brick4 232,84 236,84 c0
poly chute_body 14,32 46,38 42,88 10,84 8
poly chute_lip 10,84 42,88 40,94 8,90 0
line chute_edge 14,32 10,84 c7
line chute_rivets 16,36 12,82 c0
poly floor_far 0,86 320,86 320,108 0,108 8
poly floor_mid 0,104 320,104 320,124 0,124 0
poly floor_near 0,120 320,120 320,136 0,136 8
poly beam_w 0,0 28,0 22,136 0,136 6
poly beam_e 294,0 320,0 320,136 298,136 6
line beam_w_grain1 10,0 8,136 c0
line beam_w_grain2 18,0 15,136 c0
line beam_e_grain1 306,0 308,136 c0
poly baffle_plank1 20,92 68,98 68,126 20,120 6
line baffle_gap1 20,106 68,112 c0
line baffle_edge1 20,92 68,98 c14
poly baffle_post 64,88 72,89 70,132 62,131 0
poly soot_heap_base 52,70 248,68 280,122 36,122 0
poly soot_heap 68,62 134,44 186,48 242,74 266,118 48,118 0
poly heap_facet1 82,66 134,44 148,72 88,96 6
poly heap_facet2 134,44 186,48 180,82 148,72 14
poly heap_facet3 186,48 238,72 214,102 180,82 6
poly heap_dark_flank 54,82 88,96 74,120 42,112 0
poly heap_lit_crest 132,46 182,49 176,64 138,62 14
poly heap_shadow_cove 142,74 184,82 174,114 136,104 0
poly heap_slump_e 212,96 258,84 272,118 202,118 0
poly heap_ridge1 104,78 138,62 142,88 108,102 6
poly heap_ridge2 152,74 178,64 192,88 162,98 6
line heap_crest_line 134,44 186,48 c15
line heap_edge_w 68,62 134,44 c6
line heap_edge_e 186,48 242,74 c0
dots coal_chunks_lit 136,52 144,58 152,50 162,56 170,52 178,60 c15
dots coal_chunks_mid 112,82 124,90 148,94 164,92 188,88 202,96 c14
dots coal_chunks_drk 92,104 108,112 156,114 180,112 218,110 240,108 c6
dots coal_spill_floor 72,124 94,128 116,122 138,126 168,124 194,128 212,122 234,126 c0
poly lantern_glow_outer 150,14 174,14 182,34 142,34 6
poly lantern_glow_inner 154,18 170,18 176,30 148,30 14
line lantern_chain 162,0 162,16 c0
rect lantern_cap 158,16,8,2 0
rect lantern_glass 158,18,8,10 14
line lantern_frame_l 158,18 158,28 c0
line lantern_frame_r 166,18 166,28 c0
rect lantern_base 157,28,10,2 0
ellipse flame_body 162,23,2,3 12
rect flame_core 162,23,1,2 14
rect flame_tip_l 161,20,2,2 12
rect flame_tip_r 163,20,2,2 14
poly light_patch_arch 130,28 194,28 184,36 140,36 14
poly light_patch_wall 124,38 200,38 188,48 136,48 6
poly light_patch_floor 122,120 202,120 220,136 104,136 6
line wall_coursing1 72,42 120,42 c0
line wall_coursing2 204,42 254,42 c0
line wall_coursing3 70,52 118,52 c0
line wall_coursing4 206,52 248,52 c0
line wall_coursing5 68,64 104,64 c0
line ceil_voussoir1 70,22 84,34 c0
line ceil_voussoir2 108,18 116,32 c0
line ceil_voussoir3 148,16 150,30 c0
line ceil_voussoir4 188,16 182,30 c0
line ceil_voussoir5 228,18 214,32 c0
line ceil_voussoir6 262,22 244,34 c0
line floor_crack1 20,128 42,134 c0
line floor_crack2 248,124 282,132 c0
dots soot_drift 28,100 34,108 52,126 270,128 286,122 c0`,
    cycles: [
      {
        name: "the flame tip",
        areas: ["flame_tip_l", "flame_tip_r"],
        colors: [12, 14],
        style: "flicker",
        ms: [500, 1600]
      },
      {
        name: "the lamplight",
        areas: ["lantern_glow_inner", "light_patch_arch", "heap_lit_crest"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      }
    ],
    overlays: [{ object: "coal_shovel", at: [84, 108] }]
  },
  drying_yard: {
    version: 1,
    shot: "Eye-level facing north between rows of drying lines, vanishing point slightly right; fog, haze; cold ambient sodium and gaslight through mist with dark ground; frozen {sheets} hanging on {lines} strung to {poles} in the middle, watch post glow to the east wing, soot alley opening to the north; cobbles, zinc basins, and steam vents on the ground; moves: the fog drift (the running water recipe: a scroll)",
    draw: `vp 180,68
rect sky 0,0,320,68 8
rect sky_fog 0,30,320,38 mix:8,7@0.5
poly far_wall 0,45 320,45 320,72 0,72 8
rect far_opening 172,48,22,24 0
poly ground_far 0,72 320,72 320,92 0,92 8
poly ground_mid 0,92 320,92 320,114 0,114 0
poly ground_near 0,114 320,114 320,136 0,136 8
poly cobble_1 30,118 52,118 48,124 24,124 7
poly cobble_2 70,122 96,122 92,128 66,128 7
poly cobble_3 140,116 168,116 164,121 136,121 7
poly cobble_4 210,120 236,120 232,126 206,126 7
poly cobble_5 110,128 138,128 134,134 106,134 7
poly cobble_6 180,127 208,127 204,134 176,134 7
line cobble_edge1 24,124 48,124 c0
line cobble_edge2 66,128 92,128 c0
line cobble_edge3 136,121 164,121 c0
line cobble_edge4 206,126 232,126 c0
line cobble_edge5 106,134 134,134 c0
line cobble_edge6 176,134 204,134 c0
rect east_wall 278,20,42,100 8
rect east_window_glow 286,40,24,32 mix:7,14@0.5
rect east_window_inner 290,44,16,24 14
line east_window_frame 298,40 298,72 c0
line east_window_frame_h 286,54 310,54 c0
poly east_sill_light 284,72 312,72 304,78 280,78 7
poly ground_glow 260,94 320,90 320,120 250,110 mix:8,7@0.5
rect west_shed 0,26,48,94 0
poly west_roof 0,20 54,26 48,32 0,26 8
rect alley_jamb_l 168,46,5,26 0
rect alley_jamb_r 194,46,6,26 8
line line_far 50,56 270,56 c8
line line_mid 20,46 280,46 c0
line line_near 0,34 320,34 c0
rect pole_1 56,32,4,84 7
rect pole_1_shadow 58,32,2,84 0
rect pole_2 264,32,4,84 7
rect pole_2_shadow 266,32,2,84 0
rect pole_mid_l 104,44,3,66 8
rect pole_mid_r 220,44,3,66 8
poly sheet_far_1 126,56 156,56 154,74 128,73 7
poly sheet_far_2 200,56 226,56 224,73 202,74 7
poly sheet_mid_1 62,46 98,46 96,82 64,80 15
poly sheet_mid_1_shade 62,46 72,46 70,80 64,80 7
poly sheet_mid_2 226,46 258,46 256,84 228,82 7
poly sheet_mid_2_lit 244,46 258,46 256,84 242,83 15
poly sheet_near_l 10,34 52,34 48,96 12,94 15
poly sheet_near_l_shade 10,34 26,34 24,94 12,94 7
line fold_l1 28,34 26,95 c8
line fold_l2 40,34 37,96 c7
poly sheet_main 92,34 148,34 144,102 96,100 15
poly sheet_main_shade 92,34 112,34 110,101 96,100 7
line fold_m1 114,34 112,101 c8
line fold_m2 130,34 127,102 c7
line pin_1 94,33 94,36 c0
line pin_2 146,33 146,36 c0
line pin_3 12,33 12,36 c0
line pin_4 50,33 50,36 c0
poly sheet_near_r 166,34 212,34 208,98 170,96 7
poly sheet_near_r_lit 196,34 212,34 208,98 194,97 15
line fold_r1 184,34 182,97 c0
line pin_5 168,33 168,36 c0
line pin_6 210,33 210,36 c0
rect zinc_tub 136,102,28,14 8
poly tub_rim 134,102 166,102 164,104 136,104 7
rect tub_shadow 138,116,24,3 0
rect basin_west 32,96,20,12 8
line basin_rim 32,96 52,96 c7
poly fog_drift_1 40,60 140,56 160,70 30,72 mix:,7@0.5
poly fog_drift_2 170,68 280,64 290,82 160,84 mix:,7@0.5
ellipse fog_drift_3 210,88,60,10 mix:,7@0.5
poly fog_drift_4 70,82 170,78 180,94 60,96 mix:,7@0.5
rect fog_band_stream 0,76,320,16 mix:,7@0.5
dots steam_specks 142,78 146,80 152,77 158,81 166,79 c7
rect mist_veil_3 0,109,320,9 mix:,7@0.125
rect mist_veil_2 0,118,320,9 mix:,7@0.25
rect mist_veil_1 0,127,320,9 mix:,7@0.375`,
    cycles: [{ name: "the fog drift", areas: ["fog_band_stream"], style: "scroll", dir: "right", ms: 120 }],
    overlays: [{ object: "warden", at: [186, 94], tall: 42 }]
  },
  watch_post: {
    version: 1,
    shot: "Interior eye-level facing north, vanishing point slightly right; deepnight; harsh incandescent electric glow from ceiling fixture casting blue and cyan shadows against cold night yard beyond glass; the raised timber watch hut with wire-mesh windows overlooking the yard fence, electric floor coils glowing on the floorboards, west doorframe leading out to the yard stairs; dressing includes {horn-bell} mounted on the wall beam, iron heating coils on timber floor, desk with logbook and switchbox; moves: the electric coil glow (firelight: flicker).",
    draw: `vp 180,60
rect sky_dark 0,0,320,136 0
rect glass_wall 40,12,240,64 1
rect yard_fence 40,56,240,20 8
poly fence_mesh 40,56 280,56 280,76 40,76 0
line - 40,62 280,62 c8
line - 40,70 280,70 c8
line - 60,56 60,76 c8
line - 90,56 90,76 c8
line - 130,56 130,76 c8
line - 170,56 170,76 c8
line - 210,56 210,76 c8
line - 250,56 250,76 c8
poly yard_far 40,42 280,42 280,56 40,56 0
rect yard_shed 80,36,36,20 8
poly yard_roof 76,36 118,36 114,30 80,30 0
rect post_w 40,10,8,68 6
rect post_mid1 116,10,8,68 6
rect post_mid2 196,10,8,68 6
rect post_e 272,10,8,68 6
rect sill_mid 40,74,240,6 6
line wire_diag1 48,16 116,74 c3
line wire_diag2 48,36 116,74 c3
line wire_diag3 68,12 116,56 c3
line wire_diag4 124,16 196,74 c3
line wire_diag5 124,40 196,74 c3
line wire_diag6 144,12 196,56 c3
line wire_diag7 204,16 272,74 c3
line wire_diag8 204,40 272,74 c3
line wire_diag9 224,12 272,56 c3
rect wall_top 0,0,320,16 6
rect ceil_beam1 0,12,320,4 0
rect wall_west 0,16,42,120 1
poly wall_west_door 4,24 36,20 36,112 4,118 0
rect wall_east 278,16,42,120 1
rect floor_band1 0,78,320,18 6
rect floor_band2 0,96,320,20 1
rect floor_band3 0,116,320,20 3
line plank_1 0,96 320,96 c0
line plank_2 0,116 320,116 c0
line plank_v1 60,78 40,136 c0
line plank_v2 120,78 100,136 c0
line plank_v3 180,78 160,136 c0
line plank_v4 240,78 220,136 c0
line plank_v5 295,78 280,136 c0
rect west_frame_l 0,18,6,104 6
rect west_frame_r 36,18,6,102 6
rect west_lintel 0,18,42,6 6
rect west_sill 0,118,40,6 0
poly desk_body 200,84 274,84 274,120 196,120 6 e0
poly desk_top 196,82 276,82 274,84 196,84 3
rect desk_leg 202,100,6,22 0
rect desk_shadow 194,120,82,6 0
rect logbook 224,80,18,3 7 e0
rect switchbox 254,76,14,8 8 e0
rect switch_lever 260,74,2,4 14
rect bell_mount 268,28,10,18 8 e0
poly curfew_bell 260,34 270,30 270,44 260,40 14 e0
poly bell_flare 256,32 260,34 260,40 256,42 14
rect bell_bracket 270,36,8,3 0
rect heater_base 92,106,66,22 8 e0
rect heater_interior 94,108,62,18 0
rect heater_guard 92,105,66,2 0
line heater_rod1 96,108 96,126 c8
line heater_rod2 110,108 110,126 c8
line heater_rod3 124,108 124,126 c8
line heater_rod4 138,108 138,126 c8
line heater_rod5 152,108 152,126 c8
line coil_1 96,112 152,112 c4
line coil_2 96,116 152,116 c12
line coil_3 96,120 152,120 c12
line coil_4 96,124 152,124 c4
poly coil_glow_flr 84,126 164,126 172,135 76,135 1
poly coil_glow_core 92,126 156,126 160,132 88,132 4
rect wing_shelf_e 284,54,36,5 6 e0
rect wing_tin 290,44,8,10 8 e0
rect wing_cup 304,48,6,6 7 e0
line wing_cable 267,76 267,110 c0
line wing_cable2 267,110 240,124 c0
rect wing_junct 265,110,4,4 8
line rafter1 50,0 70,16 c0
line rafter2 130,0 150,16 c0
line rafter3 210,0 230,16 c0
line rafter4 280,0 295,16 c0
rect fixture 158,14,14,4 8
rect fixture_bulb 163,18,4,4 14`,
    cycles: [
      {
        name: "heater coils",
        areas: ["coil_2", "coil_3", "coil_glow_core"],
        colors: [12, 4],
        style: "flicker",
        ms: [600, 1800]
      }
    ],
    overlays: [{ object: "warden", at: [175, 118], tall: 78 }]
  },
  soot_alley: {
    version: 1,
    shot: "Eye-level facing north, vanishing point on the north barrier; deepnight, haze; weak blue night glow above, blocked by black solid soot ahead; {barrier} sealing the alley north at columns 100-220, flanking brick walls in wings, western cleft to Blackout Lane; {cobbles} packed with flue ash, discarded zinc {bucket}, an iron drain {grate}; moves: falling flue ash (snow or rain beyond a window: a scroll)",
    draw: `vp 160,70
rect sky_dark 0,0,320,50 0
rect sky_glow 110,0,100,45 mix:1,9@0.5
poly far_opening 130,30 190,30 200,80 120,80 mix:9,15@0.5
rect far_veil 120,30,80,50 mix:,9@0.5
poly wall_l_far 0,0 120,30 120,85 0,110 1
poly wall_r_far 320,0 200,30 200,85 320,110 1
poly wall_l_mid 0,0 90,22 90,92 0,118 0
poly wall_r_mid 320,0 230,22 230,92 320,118 0
poly wall_l_near 0,0 60,15 60,102 0,126 1
poly wall_r_near 320,0 260,15 260,102 320,126 1
poly brick_l1 10,20 50,18 50,26 10,28 3
poly brick_l2 15,40 55,38 55,46 15,48 0
poly brick_l3 5,65 45,63 45,71 5,73 3
poly brick_l4 20,85 58,84 58,92 20,95 0
poly brick_r1 270,18 310,20 310,28 270,26 3
poly brick_r2 265,38 305,40 305,48 265,46 0
poly brick_r3 275,63 315,65 315,73 275,71 3
poly brick_r4 262,84 300,85 300,95 262,92 0
poly west_cleft 0,55 35,50 35,115 0,126 0
line west_edge 35,50 35,115 c1
poly ground_far 120,80 200,80 220,95 100,95 1
poly ground_mid 100,95 220,95 250,114 70,114 3
poly ground_near 70,114 250,114 320,136 0,136 1
rect cobble_row1 110,85,100,4 0
rect cobble_row2 95,98,130,5 0
rect cobble_row3 80,106,160,5 0
poly cobble_p1 85,118 115,117 112,125 82,126 3
poly cobble_p2 125,117 160,116 158,124 123,125 0
poly cobble_p3 170,116 205,117 202,125 168,124 3
poly cobble_p4 215,117 245,118 242,126 212,125 0
poly cobble_p5 95,127 135,126 132,135 92,135 0
poly cobble_p6 145,126 185,126 182,135 142,135 3
poly cobble_p7 195,126 235,127 232,135 192,135 0
poly solid_soot_barrier 115,40 205,40 215,92 105,92 0
poly soot_crust1 120,45 150,42 160,60 125,62 8
poly soot_crust2 170,48 200,45 195,68 165,65 8
poly soot_mound1 110,75 145,70 155,90 108,92 0
poly soot_mound2 150,72 205,68 212,91 148,91 8
poly soot_spill 95,88 225,88 235,100 85,100 0
poly grate 150,122 175,122 178,128 147,128 0
line grate_b1 154,122 152,128 c8
line grate_b2 159,122 158,128 c8
line grate_b3 164,122 163,128 c8
line grate_b4 169,122 169,128 c8
line grate_b5 174,122 174,128 c8
poly bucket 62,112 72,110 74,123 60,124 8
poly bucket_lip 62,110 72,109 72,112 62,113 7
line bucket_rim 60,124 74,123 c0
line bucket_handle 61,114 58,118 c7
ellipse drift_l 100,75,25,8 mix:,9@0.5
ellipse drift_r 220,78,30,10 mix:,9@0.5
ellipse drift_c 160,88,40,9 mix:,9@0.5
rect ash_col1 120,10,6,80 1
rect ash_col2 135,15,5,80 1
rect ash_col3 155,8,6,85 1
rect ash_col4 175,12,5,80 1
rect ash_col5 190,16,6,80 1
dots ash_dots1 122,18 123,34 121,52 124,70 136,22 138,44 137,68 157,14 159,32 156,58 158,76 c0
dots ash_dots2 177,20 178,42 176,64 178,82 192,26 193,48 191,72 137,30 157,48 177,56 c0
rect - 0,109,320,9 mix:,9@0.125
rect - 0,118,320,9 mix:,9@0.25
rect - 0,127,320,9 mix:,9@0.375`,
    cycles: [
      {
        name: "falling flue ash",
        areas: ["ash_col1", "ash_col2", "ash_col3", "ash_col4", "ash_col5", "ash_dots1", "ash_dots2"],
        style: "scroll",
        dir: "down",
        ms: 110
      }
    ],
    overlays: []
  },
  blackout_lane: {
    version: 1,
    shot: "eye level facing north along the wet alley, vanishing point at 160,68; gaslight; dim amber slit light along the wet pavement with dark soot brick walls; high brick walls and the dark narrow mouth toward the wharf north on the left third, an opening east to Soot Alley on the right wing; dressed with {walls}, {gas_lamps} on iron brackets with heavy steel blinkers, a stone {gutter}, wet {cobblestones}, iron {pipes} running down the soot-blackened brick; moves: lamp glow on the wet stones (the candlelight recipe: a flicker)",
    draw: `rect sky_patch 0,0,320,136 0
rect far_wall 138,40,44,48 8
poly far_ground 138,88 182,88 182,92 138,92 6
poly wall_l 0,0 138,40 138,92 0,116 8
poly wall_r 320,0 182,40 182,92 320,116 8
poly floor_far 138,88 182,88 190,98 130,98 6
poly floor_mid 130,98 190,98 214,116 106,116 6
poly floor_near 106,116 214,116 244,136 76,136 6
poly floor_edge_l 0,116 106,116 76,136 0,136 8
poly floor_edge_r 214,116 320,116 320,136 244,136 8
rect alley_cut_r 268,28,52,88 0
poly alley_e_arch 262,24 320,24 320,32 262,32 8
poly arch_far_n 144,46 176,46 176,88 144,88 0
poly arch_rim_n 142,44 178,44 178,48 142,48 8
rect gutter_far 154,88,6,6 0
poly gutter_mid 152,94 158,94 159,116 150,116 0
poly gutter_near 150,116 159,116 162,136 148,136 0
poly gutter_edge 147,116 150,116 148,136 145,136 8
poly beam_l 72,64 78,64 152,106 140,106 14
poly beam_r 248,64 242,64 168,106 180,106 14
poly beam_floor 142,104 178,104 186,128 134,128 14
poly beam_glow 130,126 190,126 198,136 122,136 6
poly wall_l_brick1 12,24 60,32 60,38 12,30 6
poly wall_l_brick2 70,36 118,44 118,50 70,42 6
poly wall_l_brick3 20,54 68,62 68,68 20,60 6
poly wall_l_brick4 80,66 128,74 128,80 80,72 6
poly wall_r_brick1 200,44 248,36 248,42 200,50 6
poly wall_r_brick2 210,66 258,58 258,64 210,72 6
line pipe_l 42,14 42,118 c0
line pipe_r 274,18 274,118 c0
rect pipe_bracket_l 40,50,6,3 8
rect pipe_bracket_r 272,50,6,3 8
rect lamp_bracket_l 64,58,12,4 0
line lamp_strut_l 64,68 76,60 c0
rect lamp_box_l 74,54,8,14 0
rect lamp_slit_l 76,58,2,6 14
rect lamp_bracket_r 244,58,12,4 0
line lamp_strut_r 256,68 244,60 c0
rect lamp_box_r 238,54,8,14 0
rect lamp_slit_r 242,58,2,6 14
poly cobble_1 144,98 152,98 151,102 143,102 8
poly cobble_2 168,98 176,98 175,102 167,102 8
poly cobble_3 138,104 148,104 146,109 136,109 8
poly cobble_4 172,104 182,104 180,109 170,109 8
poly cobble_5 120,112 134,112 132,118 118,118 8
poly cobble_6 186,112 200,112 198,118 184,118 8
poly cobble_7 96,122 112,122 110,130 94,130 8
poly cobble_8 208,122 226,122 224,130 206,130 8
poly cobble_9 140,126 158,126 156,134 138,134 8
poly cobble_10 162,126 180,126 178,134 160,134 8
line slit_highlight_l 75,56 75,66 c8
line slit_highlight_r 245,56 245,66 c8
dots soot_specks 50,40 54,42 90,60 102,58 220,54 234,48 c0
line gutter_water1 156,90 156,92 c14
line gutter_water2 154,102 154,106 c14
line gutter_water3 155,122 155,128 c14
poly wet_sheen1 146,112 150,112 149,114 145,114 14
poly wet_sheen2 170,114 175,114 174,116 169,116 14
poly wet_sheen3 138,122 145,122 144,124 137,124 14
poly wet_sheen4 176,120 184,120 183,123 175,123 14
rect curb_l 68,128,22,4 8
rect curb_r 230,128,22,4 8
line mortar_1 14,28 32,30 c0
line mortar_2 76,40 94,42 c0
line mortar_3 226,40 244,38 c0
line mortar_4 214,62 232,60 c0
rect sill_l 96,72,16,3 0
rect sill_r 208,72,16,3 0
line dark_edge_top 0,0 320,0 c0
line dark_edge_l 0,0 0,136 c0
line dark_edge_r 319,0 319,136 c0
poly arch_shadow 144,46 176,46 176,52 144,52 0
poly far_arch_floor 144,84 176,84 176,88 144,88 8
line gutter_rim_r 159,94 162,136 c8
line curb_shadow_l 76,136 106,116 c0
line curb_shadow_r 244,136 214,116 c0
poly puddle_glow1 142,118 149,118 148,120 141,120 14
poly puddle_glow2 165,118 173,118 172,120 164,120 14
poly puddle_glow3 150,130 160,130 159,133 149,133 14
rect lamp_cap_l 73,53,10,2 8
rect lamp_cap_r 237,53,10,2 8
line gutter_trickle 153,110 154,114 c14
poly wall_stain_l 100,52 112,54 110,64 98,62 0
poly wall_stain_r 202,52 214,50 216,60 204,62 0`,
    cycles: [
      {
        name: "lamp light",
        areas: [
          "beam_floor",
          "lamp_slit_l",
          "lamp_slit_r",
          "wet_sheen1",
          "wet_sheen2",
          "puddle_glow1",
          "puddle_glow2",
          "puddle_glow3"
        ],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      }
    ],
    overlays: [{ object: "blackout_curtain", at: [88, 114] }]
  },
  canal_wharf: {
    version: 1,
    shot: "eye-level view facing north, vanishing point at lock gates; deepnight; harsh industrial sodium spill and cold blue murk; the arched timber {bridge} spanning north over dark water, framed by an iron {winch} on the left quay and heavy timber baulks; dressing: {scum} on canal, mossy quay timbers, iron mooring {rings}, cobbles towards eastern sluice; moves: sluggish oily scum glints (the shimmer recipe: a pingpong)",
    draw: `rect sky 0,0,320,52 0
rect roof_truss 0,0,320,14 8
line truss_strut1 0,0 60,14 c0
line truss_strut2 120,0 60,14 c0
line truss_strut3 120,0 180,14 c0
line truss_strut4 240,0 180,14 c0
line truss_strut5 240,0 300,14 c0
line truss_bottom 0,14 320,14 c0
rect far_wall 40,14,240,38 8
rect far_opening 132,22,56,30 0
poly far_gate_left 132,26 156,30 156,52 132,52 1
poly far_gate_right 188,26 160,30 160,52 188,52 1
line gate_plank1 140,28 140,52 c0
line gate_plank2 148,29 148,52 c0
line gate_plank3 172,29 172,52 c0
line gate_plank4 180,28 180,52 c0
poly bridge_arch 116,42 204,42 214,56 106,56 6
poly bridge_walk 106,44 214,44 216,49 104,49 8
line bridge_rail_top 106,37 214,37 c8
line bridge_post1 114,37 114,44 c0
line bridge_post2 136,37 136,44 c0
line bridge_post3 160,37 160,44 c0
line bridge_post4 184,37 184,44 c0
line bridge_post5 206,37 206,44 c0
poly water_base 82,52 238,52 250,136 70,136 0
poly water_scum1 110,64 190,62 184,70 102,68 2
poly water_scum2 94,80 200,78 214,88 84,86 2
poly water_scum3 80,102 226,98 238,114 74,112 2
poly water_scum4 88,122 242,120 232,136 78,136 2
line scum_edge1 106,66 186,64 c10
line scum_edge2 98,82 208,80 c10
line scum_edge3 82,104 224,101 c10
line scum_edge4 84,124 238,122 c10
poly quay_west 0,14 116,44 70,136 0,136 1
poly quay_west_edge 112,44 116,44 74,136 70,136 6
line timber_line_w 72,90 114,44 c0
poly baulk_w1 68,132 76,132 78,136 68,136 6
poly baulk_w2 74,110 82,110 84,118 76,118 6
poly baulk_w3 84,86 90,86 92,94 86,94 6
poly baulk_w4 96,64 102,64 104,70 98,70 6
poly weed_patch_w1 70,126 76,126 77,134 71,134 2
poly weed_patch_w2 76,106 82,106 83,114 77,114 10
poly weed_patch_w3 86,82 91,82 92,88 87,88 2
poly quay_east 204,44 320,14 320,136 250,136 1
poly quay_east_edge 204,44 208,44 254,136 250,136 6
line timber_line_e 252,90 206,44 c0
poly baulk_e1 246,132 254,132 256,136 248,136 6
poly baulk_e2 238,110 246,110 248,118 240,118 6
poly baulk_e3 226,86 234,86 236,94 228,94 6
poly baulk_e4 214,64 220,64 222,70 216,70 6
poly weed_patch_e1 248,128 253,128 254,134 249,134 2
poly weed_patch_e2 240,104 245,104 247,112 241,112 10
poly weed_patch_e3 228,82 233,82 235,88 229,88 2
poly cobbles_e1 260,110 300,100 304,106 264,116 3
poly cobbles_e2 270,80 310,72 312,76 272,84 3
poly cobbles_e3 280,56 318,50 320,54 282,60 3
line cobble_seam1 266,113 298,103 c0
line cobble_seam2 274,82 310,74 c0
line cobble_seam3 284,58 316,52 c0
rect cobble_stone1 270,120,12,5 8
rect cobble_stone2 288,116,10,4 8
rect cobble_stone3 280,94,12,4 8
rect cobble_stone4 296,90,10,4 8
rect cobble_stone5 292,70,8,3 8
rect cobble_stone6 304,66,8,3 8
poly cobbles_w1 10,110 50,100 54,106 14,116 3
poly cobbles_w2 20,80 60,72 62,76 22,84 3
poly cobbles_w3 30,56 70,50 72,54 32,60 3
line cobble_w_seam1 16,113 48,103 c0
line cobble_w_seam2 24,82 58,74 c0
line cobble_w_seam3 34,58 68,52 c0
rect cobble_w_stone1 20,120,12,5 8
rect cobble_w_stone2 38,116,10,4 8
rect cobble_w_stone3 30,94,12,4 8
rect cobble_w_stone4 46,90,10,4 8
ellipse ring_mount_w 78,100,3,3 0
ellipse ring_iron_w 78,103,4,5 7
ellipse ring_hole_w 78,103,2,3 1
ellipse ring_mount_e 244,100,3,3 0
ellipse ring_iron_e 244,103,4,5 7
ellipse ring_hole_e 244,103,2,3 1
poly winch_shadow 24,124 64,120 72,126 30,132 0
rect barge_winch_base 36,116,28,10 8
rect barge_winch_frame_l 38,82,4,36 8
rect barge_winch_frame_r 58,82,4,36 8
line winch_brace_1 42,90 58,112 c0
line winch_brace_2 42,112 58,90 c0
rect barge_winch_drum 42,92,16,16 6
line winch_cable1 42,94 58,94 c7
line winch_cable2 42,97 58,97 c7
line winch_cable3 42,100 58,100 c7
line winch_cable4 42,103 58,103 c7
line winch_cable5 42,106 58,106 c7
ellipse barge_winch_gear 38,98,9,9 0
ellipse barge_winch_hub 38,98,3,3 7
line winch_spoke1 38,89 38,107 c7
line winch_spoke2 29,98 47,98 c7
line barge_winch_handle 38,98 30,90 c7
rect barge_winch_grip 28,88,4,3 14
poly roof_pillar_w 0,0 12,0 12,136 0,136 0
poly roof_pillar_e 308,0 320,0 320,136 308,136 0
line post_highlight_w 12,0 12,136 c8
line post_highlight_e 308,0 308,136 c8
line gl1 128,74 132,74 c1
line gl2 160,82 165,82 c3
line gl3 142,96 148,96 c1
line gl4 182,104 188,104 c3
line gl5 120,114 125,114 c1
line gl6 170,126 177,126 c3`,
    cycles: [
      {
        name: "the scum shimmer",
        areas: ["gl1", "gl2", "gl3", "gl4", "gl5", "gl6"],
        colors: [3, 1, 0],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    overlays: []
  },
  iron_sluice: {
    version: 1,
    shot: "Eye-level facing north toward the brick barracks; deepnight; harsh industrial cyan pool from an overhead sodium arc; the heavy iron feeder gates and {wheel} on the left third, {foam} churning in the central sluice-pit, stone parapets in both wings; dressing: cast-iron {grills}, massive masonry {parapet}, dripping conduit {pipes}; moves: the foaming churn (the shimmer recipe: a pingpong)",
    draw: `rect sky 0,0,320,60 0
rect barracks_wall 40,0,240,65 1
rect bar_roof 38,0,244,6 8
rect win_1 60,14,14,18 0
rect win_2 95,14,14,18 0
rect win_3 130,14,14,18 0
rect win_4 175,14,14,18 0
rect win_5 210,14,14,18 0
rect win_6 245,14,14,18 0
rect win_lit 132,16,10,14 14
rect win_lit_frame 136,16,2,14 0
rect win_lit_trans 132,22,10,2 0
rect wing_l_bldg 0,0,45,85 0
rect wing_r_bldg 275,0,45,85 0
rect arch_gate 125,32,70,33 0
poly arch_top 125,32 160,24 195,32 195,35 160,27 125,35 8
rect bridge_base 0,65,320,71 1
poly road_plane 0,135 320,135 275,70 45,70 1
poly road_mid 40,85 280,85 275,70 45,70 8
poly road_lit 70,135 250,135 210,88 110,88 3
line pave_joint1 45,95 275,95 c0
line pave_joint2 30,112 290,112 c0
line pave_joint3 15,126 305,126 c0
rect canal_chasm 105,75,110,45 0
rect wall_l 100,75,8,45 8
rect wall_r 212,75,8,45 8
rect parapet_l 0,66,105,18 8
rect parapet_l_top 0,64,107,4 7
rect parapet_r 215,66,105,18 8
rect parapet_r_top 213,64,107,4 7
line blk_div_l1 35,66 35,84 c0
line blk_div_l2 70,66 70,84 c0
line blk_div_r1 250,66 250,84 c0
line blk_div_r2 285,66 285,84 c0
rect iron_gate_l 105,72,12,38 0
rect iron_gate_r 203,72,12,38 0
line gate_spoke_l1 108,72 108,110 c8
line gate_spoke_l2 114,72 114,110 c8
line gate_spoke_r1 206,72 206,110 c8
line gate_spoke_r2 212,72 212,110 c8
rect gear_housing 88,60,16,28 0
rect gear_casing 89,61,14,26 8
line shaft_up 96,44 96,62 c0
rect wheel_hub 94,42,5,5 8
ellipse sluice_wheel 96,44,14,14 0
ellipse wheel_inner 96,44,11,11 8
ellipse wheel_hole 96,44,8,8 0
line wheel_spoke1 96,30 96,58 c8
line wheel_spoke2 82,44 110,44 c8
line wheel_spoke3 86,34 106,54 c8
line wheel_spoke4 86,54 106,34 c8
line crank_pin 96,31 98,28 c7
rect grill_bar1 118,80,4,36 8
rect grill_bar2 134,80,4,36 8
rect grill_bar3 150,80,4,36 8
rect grill_bar4 166,80,4,36 8
rect grill_bar5 182,80,4,36 8
rect grill_bar6 198,80,4,36 8
rect water_dark 115,100,90,20 1
poly water_flow 120,105 200,105 195,116 125,116 3
poly foam_mass1 122,108 145,106 142,114 124,114 11
poly foam_mass2 150,107 178,105 174,115 148,114 11
poly foam_mass3 180,108 198,107 194,115 178,115 11
line fm_crest1 124,107 140,107 c15
line fm_crest2 153,106 170,106 c15
line fm_crest3 182,107 194,107 c15
line fl1 126,110 130,110 c15
line fl2 134,112 138,112 c11
line fl3 155,109 160,109 c15
line fl4 165,111 169,111 c11
line fl5 184,110 189,110 c15
line fl6 172,113 176,113 c11
line pipe1 0,55 50,55 c0
line pipe2 0,57 50,57 c8
line pipe_v 48,57 48,72 c8
line pipe_r1 270,55 320,55 c0
line pipe_r2 270,57 320,57 c8
line conduit_drop 272,57 272,74 c8
rect curb_l 0,84,45,6 7
rect curb_r 275,84,45,6 7
line road_seam 160,95 160,135 c0
rect drain_grate 154,124,12,6 0
line dg_b1 156,124 156,130 c8
line dg_b2 159,124 159,130 c8
line dg_b3 162,124 162,130 c8
line stone_crack1 80,72 85,76 c0
line stone_crack2 230,70 234,75 c0
line stone_crack3 260,118 266,121 c0`,
    cycles: [
      {
        name: "the foaming churn",
        areas: ["fl1", "fl2", "fl3", "fl4", "fl5", "fl6"],
        colors: [15, 11, 3],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    overlays: []
  },
  barge_deck: {
    version: 1,
    shot: "Eye-level view looking north across the wet tarred timbering, vanishing point at (110, 68); deepnight; cold cyan sodium lamps reflecting off oily canal basin water; {deck} and tarred {hatch} covers dominating the foreground and middle across columns 47-210, with massive {timbering} and {gantry} posts rising into the soot-stained rafters on the left, a stone {ramp} rising west towards the iron sluice, and the dark open water extending east to a barren {mud} spit with a rotting {skiff}; dressing: heavy mooring {rope}, iron {bollard}, rusted {chain} along the gunwale, and coal dust stains; moves: the canal water glints (the shimmer recipe: a pingpong)",
    draw: `rect sky_rafters 0,0,320,48 0
rect roof_beam 0,12,320,10 8
line - 0,12 320,12 c0
line - 0,22 320,22 c0
rect gantry_truss_1 40,0,8,48 8
rect gantry_truss_2 110,0,8,48 8
rect gantry_truss_3 180,0,8,48 8
line - 40,0 118,48 c0
line - 110,0 188,48 c0
line - 180,0 258,48 c0
poly far_wall 0,40 320,40 320,68 0,68 8
rect lamp_bracket 128,38,12,4 0
rect sodium_lamp 130,42,8,4 14
poly water_far 130,68 320,68 320,82 130,82 0
poly water_mid 140,82 320,82 320,102 140,102 1
poly water_near 160,102 320,102 320,136 160,136 3
poly mud_spit 240,70 320,72 320,88 230,86 8
poly mud_rim 232,84 320,86 320,90 236,88 0
poly skiff_hull 262,72 292,72 288,78 266,78 0
poly skiff_inside 264,73 290,73 286,75 268,75 8
line skiff_mast 277,66 277,74 c0
poly ramp_west 0,62 58,62 48,110 0,118 8
poly ramp_top 0,62 58,62 52,66 0,66 7
line ramp_crease 0,66 52,66 c0
line ramp_edge 48,110 58,62 c0
line ramp_stone1 8,76 34,74 c0
line ramp_stone2 14,92 42,88 c0
poly barge_gunwale 38,82 165,82 185,136 34,136 0
poly barge_planks 42,84 162,84 180,136 38,136 1
line plank_seam1 72,84 82,136 c0
line plank_seam2 104,84 122,136 c0
line plank_seam3 134,84 158,136 c0
poly hatch_coaming 54,88 150,88 166,134 50,134 0
poly hatch_rim 56,90 148,90 164,132 52,132 8
poly hatch_wood 58,92 146,92 162,130 54,130 1
poly hatch_cover1 60,94 144,94 148,104 58,104 3
poly hatch_cover2 58,106 150,106 156,118 56,118 3
poly hatch_cover3 56,120 158,120 160,128 54,128 3
line hatch_div1 58,105 150,105 c0
line hatch_div2 56,119 158,119 c0
rect gantry_post_front 18,20,14,116 0
rect gantry_post_hl 22,20,4,116 8
line gantry_edge 32,20 32,136 c0
poly gantry_brace 32,44 68,24 68,32 32,54 0
rect timber_beam_e 178,54,10,32 0
rect timber_beam_e2 214,58,8,26 0
rect bollard_base 162,118,12,6 0
rect bollard_top 164,112,8,8 8
rect bollard_cap 162,110,12,3 7
line rope_coil1 160,122 174,122 c0
line rope_coil2 158,124 176,124 c8
poly mooring_rope 168,114 186,110 216,84 218,84 0
line chain_link 42,126 50,134 c8
line coal_dust1 68,100 84,100 c0
line coal_dust2 110,112 128,112 c0
line coal_dust3 88,124 104,124 c0
line water_ripple1 146,88 178,88 c3
line water_ripple2 192,80 214,80 c3
line water_ripple3 228,94 254,94 c3
line water_ripple4 180,106 208,106 c1
line water_ripple5 240,118 274,118 c1
line gantry_bolt1 20,38 23,38 c7
line gantry_bolt2 20,74 23,74 c7
line gantry_bolt3 20,110 23,110 c7
line gl1 184,86 187,86 c14
line gl2 190,87 194,87 c11
line gl3 204,89 207,89 c3
line gl4 172,92 176,92 c14
line gl5 180,94 183,94 c11
line gl6 198,96 202,96 c3
line gl7 210,98 214,98 c14
line gl8 222,100 225,100 c11
line gl9 176,104 180,104 c3
line gl10 188,108 192,108 c11
line gl11 202,110 205,110 c14
line gl12 216,114 220,114 c3
line gl13 234,116 238,116 c11
line gl14 250,122 254,122 c14
line gl15 264,126 268,126 c11
line gl16 278,130 282,130 c3`,
    cycles: [
      {
        name: "the water glints",
        areas: [
          "gl1",
          "gl2",
          "gl3",
          "gl4",
          "gl5",
          "gl6",
          "gl7",
          "gl8",
          "gl9",
          "gl10",
          "gl11",
          "gl12",
          "gl13",
          "gl14",
          "gl15",
          "gl16"
        ],
        colors: [14, 11, 3],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    overlays: []
  },
  skiff_landing: {
    version: 1,
    shot: "eye level facing north along the canal bank, vp 110,68; deepnight; harsh industrial cyan spill from unseen lamps on wet silt, heavy dark shadows; the spit of {silt} and rotten boat ribs columns 90-190, a low mooring post on the right wing, a rusted iron boiler shell half-submerged on the left wing; dressing: {iron scrap}, rotten {timber}, waterlogged {spit}, oily basin water, distant zinc roofing; moves: water sheen (the sheen recipe: a rotate)",
    draw: `vp 110,68
rect bg_roof 0,0,320,45 0
rect zinc_lip 0,42,320,5 1
poly distant_wharf 0,47 320,47 320,68 0,68 1
line wharf_beam 0,55 320,55 c0
line wharf_piles_1 40,55 40,70 c0
line wharf_piles_2 90,55 90,70 c0
line wharf_piles_3 230,55 230,70 c0
line wharf_piles_4 285,55 285,70 c0
poly water_far 0,68 320,68 320,86 0,86 1
poly water_mid 0,86 320,86 320,112 0,112 3
poly water_near 0,112 320,112 320,136 0,136 1
poly spit_body 96,68 132,68 195,136 68,136 0
poly silt_mid 86,82 142,82 178,136 82,136 1
poly silt_lit 102,88 134,88 162,136 108,136 3
poly silt_crest 112,94 126,94 148,136 122,136 11
line rib_l1 94,90 82,106 c0
line rib_l2 88,102 74,122 c0
line rib_l3 78,118 60,136 c0
line rib_r1 138,88 152,104 c0
line rib_r2 146,102 166,120 c0
line rib_r3 158,116 182,136 c0
poly timber_keel 116,84 122,84 138,136 132,136 0
line timber_grain1 119,86 135,134 c1
line timber_grain2 121,90 136,132 c3
rect iron_plate1 114,108,14,8 0
rect iron_plate1_lit 115,109,12,3 3
line scrap_bar1 138,118 150,126 c0
line scrap_bar2 100,122 112,128 c0
rect scrap_bolt1 106,124,3,3 11
rect scrap_bolt2 142,122,3,2 11
poly boiler_body 0,82 44,78 48,114 0,122 0
poly boiler_side 12,84 40,81 44,112 16,115 1
poly boiler_highlight 20,88 36,86 38,106 22,108 3
ellipse boiler_rivet1 26,94,2,2 11
ellipse boiler_rivet2 28,102,2,2 11
poly post_body 268,88 286,84 290,136 266,136 0
poly post_face 272,89 284,86 287,136 272,136 1
line post_grain 276,92 278,136 c3
line post_edge 284,88 287,136 c11
poly post_rope 265,100 291,96 291,104 265,108 0
line rope_highlight 267,102 289,98 c3
line sh1 24,74 68,74 c3
line sh2 178,76 226,76 c3
line sh3 210,96 256,96 c3
line sh4 30,102 62,102 c3
dots mud_pebbles1 112,100 128,104 118,116 136,128 c11
dots mud_pebbles2 92,128 104,132 154,130 168,134 c3
dots mud_cracks 124,112 125,114 126,118 123,124 c0
line silt_strata1 98,110 108,112 c0
line silt_strata2 144,112 154,115 c0
line silt_strata3 114,130 128,132 c0`,
    cycles: [
      {
        name: "the water sheen",
        areas: ["sh1", "sh2", "sh3", "sh4"],
        colors: [3, 1, 11],
        style: "rotate",
        ms: 1100
      }
    ],
    overlays: []
  },
  salvage_basin: {
    version: 1,
    shot: "Eye-level facing north toward the sunken machinery; deepnight; harsh industrial cyan spill from high overhead grating reflecting off black greasy scum; the rusted {chest} on the central mud bank between columns 90 and 150, rotted wooden {timbers} angled in the left wing, broken iron dredge {buckets} and wheels crowding the right wing; dressing: oily {scum} on stagnant pool, rotted {timbers}, iron crane {arm}, dredge {buckets}, rusted {cables}; moves: the water glints (the shimmer recipe: a pingpong)",
    draw: `rect back_wall 0,0,320,68 0
rect ceiling_beam 0,0,320,14 8
line girder_diag1 0,14 48,0 c0
line girder_diag2 48,0 96,14 c0
line girder_diag3 96,14 144,0 c0
line girder_diag4 144,0 192,14 c0
line girder_diag5 192,14 240,0 c0
line girder_diag6 240,0 288,14 c0
line girder_diag7 288,14 320,4 c0
rect roof_grate 120,4,80,6 1
line grate_bars1 130,4 130,10 c3
line grate_bars2 145,4 145,10 c3
line grate_bars3 160,4 160,10 c3
line grate_bars4 175,4 175,10 c3
line grate_bars5 190,4 190,10 c3
poly far_pipes 0,22 320,22 320,28 0,28 8
poly far_pipes2 0,34 320,34 320,38 0,38 1
poly far_wall_stain 80,28 110,48 100,68 76,68 1
poly far_wall_stain2 180,28 220,54 210,68 174,68 1
poly water_far 0,68 320,68 320,86 0,86 1
poly water_mid 0,86 320,86 320,106 0,106 1
poly water_near 0,106 320,106 320,136 0,136 0
poly mud_spit 70,136 100,82 170,82 205,136 1
poly mud_spit_dark 70,136 100,82 120,82 85,136 0
poly scum_patch1 15,84 65,82 80,92 20,95 3
poly scum_patch2 195,88 260,84 275,98 210,102 3
poly scum_patch3 30,110 85,108 75,122 15,120 1
poly scum_patch4 210,112 295,110 310,126 230,128 1
line scum_strata1 25,88 55,88 c3
line scum_strata2 210,92 250,92 c3
line scum_strata3 40,115 80,115 c3
line scum_strata4 225,118 280,118 c3
line gl1 45,86 48,86 c3
line gl2 58,90 62,90 c11
line gl3 72,87 75,87 c3
line gl4 205,90 209,90 c11
line gl5 220,95 224,95 c3
line gl6 245,89 249,89 c11
line gl7 252,94 255,94 c3
line gl8 35,114 39,114 c3
line gl9 50,118 53,118 c11
line gl10 235,120 239,120 c3
line gl11 260,116 264,116 c11
line gl12 275,122 278,122 c3
poly rotted_post1 24,52 32,50 40,110 30,112 8
poly rotted_post1_face 26,52 30,51 38,110 32,111 1
poly rotted_post2 48,60 56,58 50,98 42,99 8
poly rotted_post3 6,66 12,65 18,124 12,125 0
line timber_grain1 28,60 35,104 c0
line timber_grain2 50,68 46,92 c0
poly crane_arm 285,14 300,14 260,88 250,86 8
poly crane_brace 272,42 290,44 285,50 270,48 0
poly dredge_bucket1 228,70 262,64 270,96 234,104 8
poly dredge_bucket1_lip 228,70 262,64 264,68 230,74 3
poly dredge_bucket1_inner 232,74 264,68 266,88 234,94 0
poly dredge_bucket2 258,82 298,78 304,114 262,120 0
poly dredge_bucket2_lip 258,82 298,78 300,83 260,87 1
ellipse gear_wheel 280,62,14,14 8
ellipse gear_wheel_hub 280,62,5,5 0
line gear_spoke1 280,48 280,76 c0
line gear_spoke2 266,62 294,62 c0
poly rusted_cable 140,12 210,65 242,80 240,82 0
poly rusted_cable2 142,12 260,55 280,62 279,63 0
poly mud_bank_shelf 94,96 176,96 186,118 84,118 1
poly mud_cracks1 100,105 110,112 118,110 0
poly mud_cracks2 152,102 158,109 168,106 0
poly mud_cracks3 124,115 132,122 142,120 0
rect dredged_chest_shadow 104,108,56,12 0
rect dredged_chest 106,86,52,26 8 e0
poly dredged_chest_lid 104,82 160,82 158,86 106,86 1 e0
line dredged_chest_band1 118,86 118,112 c0
line dredged_chest_band2 144,86 144,112 c0
line dredged_chest_clasp 130,86 132,92 c3
rect dredged_chest_open 106,86,52,26 0 e0
poly dredged_chest_open_lid 104,64 158,60 160,82 104,82 8 e0
poly dredged_chest_open_rim 106,82 158,82 156,86 108,86 3
line dredged_chest_open_band1 118,86 118,112 c0
line dredged_chest_open_band2 144,86 144,112 c0
line mud_spit_edge 70,136 100,82 c0
line mud_spit_edge_r 205,136 170,82 c0`,
    cycles: [
      {
        name: "the water glints",
        areas: ["gl1", "gl2", "gl3", "gl4", "gl5", "gl6", "gl7", "gl8", "gl9", "gl10", "gl11", "gl12"],
        colors: [11, 3, 1],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    overlays: []
  },
  lock_bridge: {
    version: 1,
    shot: "eye-level view facing north over the dark canal lock towards soot-stained brick abutments; deepnight; harsh cold cyan glow reflected off churned water, rimmed in greasy shadows; timber {footway} spans columns 60-260 above the churn, flanked by heavy iron {tie-rods} and industrial truss framing; dressing: massive timber {lock_gates} clamped shut below the bridge, wet masonry {quay} on the right, iron safety {bollard} on the approach; moves: oily water churn below (the shimmer recipe: a pingpong)",
    draw: `rect sky 0,0,320,42 0
rect masonry_far 0,16,320,38 1
rect masonry_edge 0,46,320,8 8
poly canal_water 0,54 320,54 320,136 0,136 1
poly water_mid 0,72 320,70 320,136 0,136 3
poly water_deep 0,98 320,95 320,136 0,136 0
rect brick_coursing_1 0,22,320,1 8
rect brick_coursing_2 0,30,320,1 8
rect brick_coursing_3 0,38,320,1 8
line mort_0 24,16 24,22 c0
line mort_1 68,16 68,22 c0
line mort_2 112,16 112,22 c0
line mort_3 174,16 174,22 c0
line mort_4 228,16 228,22 c0
line mort_5 284,16 284,22 c0
line mort_6 46,22 46,30 c0
line mort_7 90,22 90,30 c0
line mort_8 142,22 142,30 c0
line mort_9 200,22 200,30 c0
line mort_10 256,22 256,30 c0
line mort_11 306,22 306,30 c0
line mort_12 18,30 18,38 c0
line mort_13 74,30 74,38 c0
line mort_14 126,30 126,38 c0
line mort_15 180,30 180,38 c0
line mort_16 238,30 238,38 c0
line mort_17 292,30 292,38 c0
poly lock_gates 90,52 160,57 160,118 90,110 6
poly gate_shade 90,52 94,52 94,111 90,110 0
poly gate_plank_1 90,64 160,69 160,71 90,66 0
poly gate_plank_2 90,82 160,87 160,89 90,84 0
poly gate_plank_3 90,100 160,105 160,107 90,102 0
poly gate_right 160,57 230,52 230,110 160,118 6
poly gate_r_shade 226,52 230,52 230,110 226,111 0
poly gate_r_plank_1 160,69 230,64 230,66 160,71 0
poly gate_r_plank_2 160,87 230,82 230,84 160,89 0
poly gate_r_plank_3 160,105 230,100 230,102 160,107 0
rect gate_seam 159,57,3,62 0
poly quay 262,44 320,44 320,136 248,136 8
poly quay_front 248,136 262,44 254,44 238,136 0
line quay_crack_1 270,58 285,62 c0
line quay_crack_2 260,94 282,102 c0
line quay_joint 280,44 266,136 c7
rect bollard 258,82,12,18 0
rect bollard_lit 260,84,4,14 8
rect truss_l_post 42,0,8,110 8
rect truss_l_inner 44,0,4,110 0
rect truss_r_post 270,0,8,90 8
rect truss_r_inner 272,0,4,90 0
line rod_1 46,6 88,78 c0
line rod_2 46,18 120,78 c0
line rod_3 160,10 140,78 c0
line rod_4 160,10 180,78 c0
line rod_5 274,6 232,78 c0
line rod_6 274,18 200,78 c0
poly tie_rods 156,0 164,0 162,14 158,14 8
poly footway 24,78 296,78 296,88 24,88 6
rect footway_lip 24,86,272,3 0
rect rail_top 24,62,272,3 8
rect rail_mid 24,70,272,2 0
line picket_1 38,62 38,78 c0
line picket_2 56,62 56,78 c0
line picket_3 74,62 74,78 c0
line picket_4 92,62 92,78 c0
line picket_5 110,62 110,78 c0
line picket_6 128,62 128,78 c0
line picket_7 146,62 146,78 c0
line picket_8 164,62 164,78 c0
line picket_9 182,62 182,78 c0
line picket_10 200,62 200,78 c0
line picket_11 218,62 218,78 c0
line picket_12 236,62 236,78 c0
line picket_13 254,62 254,78 c0
line picket_14 272,62 272,78 c0
line picket_15 290,62 290,78 c0
line plank_s_1 48,78 48,86 c0
line plank_s_2 72,78 72,86 c0
line plank_s_3 98,78 98,86 c0
line plank_s_4 124,78 124,86 c0
line plank_s_5 150,78 150,86 c0
line plank_s_6 176,78 176,86 c0
line plank_s_7 202,78 202,86 c0
line plank_s_8 228,78 228,86 c0
line plank_s_9 254,78 254,86 c0
line plank_s_10 280,78 280,86 c0
line g1 104,116 108,116 c11
line g2 118,122 122,122 c3
line g3 134,114 138,114 c11
line g4 148,120 153,120 c1
line g5 162,115 166,115 c11
line g6 174,124 179,124 c3
line g7 186,118 190,118 c11
line g8 198,126 204,126 c1
line g9 142,128 147,128 c3
line g10 156,132 161,132 c11
line g11 170,130 175,130 c3`,
    cycles: [
      {
        name: "the water churn",
        areas: ["g1", "g2", "g3", "g4", "g5", "g6", "g7", "g8", "g9", "g10", "g11"],
        colors: [11, 3, 1],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    overlays: []
  },
  barracks_gate: {
    version: 1,
    shot: "Eye-level facing north toward the depot entrance; institution; stark harsh overhead lamp casting downward cone on cold asphalt; the massive spiked {gate} in the center frame between stone pillars, flanked by heavy iron-spiked palisades in both wings; {palisade} timber beams, pig-iron {spikes}, rutted {pavement}, distant searchlight tower; moves: the depot yard lamp (the flickering light recipe: a flicker)",
    draw: `rect sky 0,0,320,60 8
rect far_wall 0,40,320,40 0
poly roof_overhang 0,0 320,0 320,16 0,22 0
rect ground_far 0,72,320,20 8
rect ground_mid 0,92,320,24 8
rect ground_near 0,116,320,20 7
line rut1 40,126 120,128 c8
line rut2 190,130 280,126 c8
line rut3 70,110 140,112 c0
line rut4 180,114 250,112 c0
line crack1 10,102 38,105 c0
line crack2 290,106 312,109 c0
rect pillar_l 88,38,24,78 8
rect pillar_l_face 92,38,16,78 7
rect pillar_l_top 86,34,28,6 0
rect pillar_r 208,38,24,78 8
rect pillar_r_face 212,38,16,78 7
rect pillar_r_top 206,34,28,6 0
line mort_l1 92,52 108,52 c0
line mort_l2 92,70 108,70 c0
line mort_l3 92,90 108,90 c0
line mort_r1 212,52 228,52 c0
line mort_r2 212,70 228,70 c0
line mort_r3 212,90 228,90 c0
rect palisade_l 0,32,88,80 8
rect pal_plank_1 2,34,12,76 7
rect pal_plank_2 16,35,12,75 8
rect pal_plank_3 30,34,12,76 7
rect pal_plank_4 44,36,12,74 8
rect pal_plank_5 58,34,12,76 7
rect pal_plank_6 72,35,12,75 8
line pal_rail_l1 0,55 88,55 c0
line pal_rail_l2 0,92 88,92 c0
rect palisade_r 232,32,88,80 8
rect pal_plank_7 236,34,12,76 7
rect pal_plank_8 250,36,12,74 8
rect pal_plank_9 264,34,12,76 7
rect pal_plank_10 278,35,12,75 8
rect pal_plank_11 292,34,12,76 7
rect pal_plank_12 306,36,12,74 8
line pal_rail_r1 232,55 320,55 c0
line pal_rail_r2 232,92 320,92 c0
poly spikes_l1 6,24 10,34 2,34 0
poly spikes_l2 20,22 24,35 16,35 0
poly spikes_l3 34,23 38,34 30,34 0
poly spikes_l4 48,21 52,36 44,36 0
poly spikes_l5 62,24 66,34 58,34 0
poly spikes_l6 76,22 80,35 72,35 0
poly spikes_r1 240,23 244,34 236,34 0
poly spikes_r2 254,21 258,36 250,36 0
poly spikes_r3 268,24 272,34 264,34 0
poly spikes_r4 282,22 286,35 278,35 0
poly spikes_r5 296,24 300,34 292,34 0
poly spikes_r6 310,21 314,36 306,36 0
rect yard_opening 112,42,96,74 0
poly light_cone 160,30 114,116 206,116 7
rect lamp_hood 154,28,12,5 0
rect lamp_bulb 157,33,6,3 15
rect depot_gate_frame 112,42,96,74 none
rect depot_gate_bg 114,44,92,72 0
rect depot_gate_bar1 120,44,4,72 8
rect depot_gate_bar2 130,44,4,72 7
rect depot_gate_bar3 140,44,4,72 8
rect depot_gate_bar4 150,44,4,72 7
rect depot_gate_bar5 160,44,4,72 8
rect depot_gate_bar6 170,44,4,72 7
rect depot_gate_bar7 180,44,4,72 8
rect depot_gate_bar8 190,44,4,72 7
rect depot_gate_bar9 200,44,4,72 8
line depot_gate_rail1 114,56 206,56 c0
line depot_gate_rail2 114,84 206,84 c0
line depot_gate_rail3 114,106 206,106 c0
poly depot_gate_spk1 120,34 124,44 116,44 0
poly depot_gate_spk2 130,33 134,44 126,44 0
poly depot_gate_spk3 140,34 144,44 136,44 0
poly depot_gate_spk4 150,33 154,44 146,44 0
poly depot_gate_spk5 160,34 164,44 156,44 0
poly depot_gate_spk6 170,33 174,44 166,44 0
poly depot_gate_spk7 180,34 184,44 176,44 0
poly depot_gate_spk8 190,33 194,44 186,44 0
poly depot_gate_spk9 200,34 204,44 196,44 0
rect depot_gate_open_void 112,42,96,74 0
poly depot_gate_open_leaf_l 112,44 124,48 124,114 112,116 8
poly depot_gate_open_leaf_r 208,44 196,48 196,114 208,116 8
line depot_gate_open_spkl 112,38 124,42 c0
line depot_gate_open_spkr 208,38 196,42 c0
rect sign_plate 148,22,24,6 2
line sign_line 150,25 170,25 c10`,
    cycles: [
      {
        name: "depot yard lamp",
        areas: ["lamp_bulb", "light_cone"],
        colors: [15, 7, 8],
        style: "flicker",
        ms: [600, 2400]
      }
    ],
    overlays: []
  },
  muster_yard: {
    version: 1,
    shot: "Eye-level facing north toward the brick wall and barracks gables, vanishing point at centre; gaslight; cold sodium glare cutting dark soot, pools of harsh yellow light on wet gravel and walls; the raked gravel yard and painted muster lines in columns 60 to 260, flanked by low stone steps to the west and the lit office doorway to the east; on the gravel court {stones}, painted {lime} line markers, soot-streaked brick {wall}, sodium {lamps} on iron brackets, stone {steps} leading west, an iron drain {grate}; moves: the humming sodium lamp (candlelight, lamplight, firelight: a flicker)",
    draw: `vp 160,68
rect sky 0,0,320,38 0
poly far_roofs 0,38 30,22 85,38 120,18 160,38 210,15 255,38 320,26 320,38 0,38 8
rect wall 0,38,320,36 8
rect wall_band 0,54,320,4 0
rect wall_dark 0,38,320,6 0
poly court_far 0,74 320,74 320,84 0,84 8
poly court_mid 0,84 320,84 320,106 0,106 6
poly court_near 0,106 320,106 320,136 0,136 6
rect office_cut 252,42,42,32 0
rect office_doorway 256,46,34,28 6
rect office_glow 260,50,26,24 14
rect office_sill 250,73,46,3 7
rect office_lintel 250,42,46,4 0
poly steps_foundry 0,74 48,74 44,110 0,120 8
poly step_1 0,82 46,82 44,88 0,90 7
poly step_1_dark 0,88 44,88 43,94 0,96 0
poly step_2 0,96 42,96 40,102 0,106 7
poly step_2_dark 0,102 40,102 38,110 0,114 0
poly step_3 0,114 36,114 34,124 0,128 7
poly step_3_dark 0,124 34,124 30,136 0,136 0
rect bracket_w 80,44,4,12 0
rect lamp_hood_w 76,42,12,4 0
rect lamp_bulb_w 78,46,8,5 14
rect bracket_e 180,44,4,12 0
rect lamp_hood_e 176,42,12,4 0
rect lamp_bulb_e 178,46,8,5 14
ellipse pool_w 82,88,48,14 6
ellipse pool_w_core 82,88,32,9 14
ellipse pool_e 182,92,54,16 6
ellipse pool_e_core 182,92,36,10 14
poly wall_light_w 68,48 96,48 104,74 60,74 6
poly wall_light_w_core 74,48 90,48 94,74 70,74 14
poly wall_light_e 168,48 196,48 206,74 158,74 6
poly wall_light_e_core 174,48 190,48 196,74 168,74 14
rect brick_1 10,48,16,4 6
rect brick_2 32,56,18,4 6
rect brick_3 118,46,14,4 6
rect brick_4 136,58,20,4 6
rect brick_5 212,48,18,4 6
rect brick_6 234,60,14,4 6
line mortar_1 0,50 320,50 c0
line mortar_2 0,62 320,62 c0
line mortar_3 0,70 320,70 c0
poly lime_mark_1 60,78 66,78 68,82 58,82 14
poly lime_mark_2 100,78 106,78 110,82 98,82 14
poly lime_mark_3 140,78 146,78 152,82 138,82 14
poly lime_mark_4 180,78 186,78 194,82 178,82 14
poly lime_mark_5 220,78 226,78 236,82 218,82 14
poly lime_mark_6 54,92 64,92 68,98 50,98 14
poly lime_mark_7 104,92 114,92 120,98 98,98 14
poly lime_mark_8 154,92 164,92 172,98 148,98 14
poly lime_mark_9 204,92 214,92 224,98 198,98 14
poly lime_mark_10 46,112 58,112 62,122 38,122 14
poly lime_mark_11 112,112 124,112 132,122 104,122 14
poly lime_mark_12 178,112 190,112 202,122 170,122 14
poly lime_mark_13 242,112 254,112 270,122 236,122 14
line line_front 34,128 290,128 c14
line line_front_shade 34,129 290,129 c6
line grav_1 72,80 84,80 c0
line grav_2 112,84 126,84 c0
line grav_3 162,82 174,82 c0
line grav_4 200,86 215,86 c0
line grav_5 80,96 102,96 c0
line grav_6 128,102 146,102 c0
line grav_7 170,98 192,98 c0
line grav_8 220,104 240,104 c0
line grav_9 60,116 88,116 c0
line grav_10 134,120 160,120 c0
line grav_11 196,118 224,118 c0
line grav_12 80,132 118,132 c0
line grav_13 148,134 184,134 c0
line grav_14 212,130 252,130 c0
rect grate 148,124,24,10 0
line grate_bar1 152,124 152,134 c8
line grate_bar2 156,124 156,134 c8
line grate_bar3 160,124 160,134 c8
line grate_bar4 164,124 164,134 c8
line grate_bar5 168,124 168,134 c8
line curb_e 246,74 320,96 c0
line curb_w 48,74 44,110 c0
dots soot_specks 64,52 112,66 142,54 220,68 280,56 c0
dots gravel_pebbles 90,90 130,94 150,88 210,92 120,114 180,124 c8`,
    cycles: [
      {
        name: "sodium glow",
        areas: [
          "lamp_bulb_w",
          "lamp_bulb_e",
          "pool_w_core",
          "pool_e_core",
          "wall_light_w_core",
          "wall_light_e_core"
        ],
        colors: [14, 6],
        style: "flicker",
        ms: [600, 2400]
      }
    ],
    overlays: []
  },
  foundry_steps: {
    version: 1,
    shot: "eye-level facing north down wide industrial steps towards a roaring furnace arch, vanishing point x=160 y=55; ember; fiery furnace glare casting harsh backlight against dark cast-iron treads and vaulted iron girders, hot orange and crimson reflections on greasy floor plates; broad iron {stairs} descending north in center columns 70 to 250, heavy riveted {girders} framing the archway overhead, brick furnace throat glowing with molten heat; west wing shows soot-streaked soot {vents} and heavy piping, east wing shows an open iron catwalk and arch leading east to the gravel yard with a cold {doorframe} and safety {rail}; dressing includes heavy floor {plates}, industrial iron {bolting}, wall {conduits}, and a hanging chain {hoist}; moves: the furnace glare (candlelight, lamplight, firelight: a flicker)",
    draw: `vp 160,55
rect bg_void 0,0,320,136 0
rect ceiling_dark 0,0,320,32 4
rect ceil_rib_top 0,0,320,12 0
poly vault_arch 40,0 280,0 260,34 60,34 0
poly furnace_wall 50,22 270,22 290,95 30,95 4
poly furnace_throat 100,32 220,32 240,86 80,86 12
poly furnace_core_fire 116,38 204,38 218,80 102,80 14
poly furnace_hotspot 130,44 190,44 198,75 122,75 15
rect pit_glow 110,80,100,10 14
poly step_tread_7 114,84 206,84 212,89 108,89 12
poly step_riser_7 108,89 212,89 212,92 108,92 4
poly step_tread_6 102,92 218,92 226,98 94,98 12
poly step_riser_6 94,98 226,98 226,102 94,102 4
poly step_tread_5 88,102 232,102 242,109 78,109 12
poly step_riser_5 78,109 242,109 242,114 78,114 4
poly step_tread_4 72,114 248,114 260,123 60,123 4
poly step_riser_4 60,123 260,123 260,128 60,128 0
poly step_tread_3 50,128 270,128 280,136 40,136 4
line step_edge_7 108,89 212,89 c14
line step_edge_6 94,98 226,98 c14
line step_edge_5 78,109 242,109 c14
line step_edge_4 60,123 260,123 c12
line step_edge_3 40,136 280,136 c12
poly left_buttress 0,0 52,18 46,136 0,136 0
poly left_pillar_face 40,15 54,18 48,136 34,136 4
poly right_buttress 268,18 320,0 320,136 274,136 0
poly right_pillar_face 266,18 280,15 286,136 272,136 4
rect west_wall_panel 0,20,38,90 4
rect east_wall_panel 282,20,38,90 4
poly arch_east_opening 284,40 316,36 316,92 284,96 1
poly arch_east_ground 284,96 320,92 320,105 284,108 7
line east_door_frame 284,40 284,96 c0
line east_door_top 284,40 316,36 c0
poly girder_l 0,16 110,24 106,32 0,26 0
poly girder_r 210,24 320,16 320,26 214,32 0
poly girder_brace_l 34,22 84,26 82,30 32,26 4
poly girder_brace_r 236,26 286,22 288,26 238,30 4
line hoist_chain 160,0 160,28 c0
rect hoist_block 156,28,8,10 0
line hoist_hook 160,38 160,44 c7
rect vent_pipe_w 12,0,8,110 0
rect vent_cuff_w 10,48,12,6 4
rect vent_cuff_w2 10,82,12,6 4
line pipe_highlight 14,0 14,110 c7
line pipe_conduit_w 26,10 26,120 c0
line pipe_conduit_w2 28,10 28,120 c4
line pipe_conduit_e 278,25 278,125 c0
poly east_catwalk_deck 276,98 320,96 320,104 274,106 0
line rail_post_1 280,82 280,105 c0
line rail_post_2 304,80 304,100 c0
line rail_top 276,82 320,78 c7
line rail_mid 276,91 320,87 c0
rect pit_shadow_l 84,42,16,42 0
rect pit_shadow_r 220,42,16,42 0
line furnace_lintel 98,32 222,32 c0
line furnace_lintel_bot 102,34 218,34 c4
line furnace_base_lip 80,86 240,86 c0
poly tread_mid_plate_7 140,84 180,84 184,89 136,89 14
poly tread_mid_plate_6 134,92 186,92 192,98 128,98 14
poly tread_mid_plate_5 128,102 192,102 200,109 120,109 14
poly tread_mid_plate_4 122,114 198,114 208,123 112,123 12
poly tread_mid_plate_3 116,128 204,128 214,136 106,136 12
line st_center_seam 160,84 160,136 c0
line st_seam_l 124,102 114,136 c0
line st_seam_r 196,102 206,136 c0
dots bolt_row_7 116,86 130,86 190,86 204,86 c0
dots bolt_row_6 104,95 122,95 198,95 216,95 c0
dots bolt_row_5 90,105 112,105 208,105 230,105 c0
dots bolt_row_4 76,118 102,118 218,118 244,118 c0
dots bolt_row_3 62,132 94,132 226,132 258,132 c0
poly side_rail_l 48,110 52,108 42,136 38,136 0
poly side_rail_r 268,108 272,110 282,136 278,136 0
rect wall_stain_w 2,38,8,24 0
rect wall_stain_e 310,48,8,28 0
line glare_reflection_w 46,60 48,90 c12
line glare_reflection_r 274,60 272,90 c12
line tread_slit_7a 120,87 126,87 c0
line tread_slit_7b 174,87 180,87 c0
line tread_slit_6a 110,95 118,95 c0
line tread_slit_6b 182,95 190,95 c0
line tread_slit_5a 98,106 108,106 c0
line tread_slit_5b 192,106 202,106 c0
line tread_slit_4a 86,119 98,119 c0
line tread_slit_4b 202,119 214,119 c0
line tread_slit_3a 74,132 88,132 c0
line tread_slit_3b 212,132 226,132 c0`,
    cycles: [
      {
        name: "furnace glare",
        areas: [
          "furnace_hotspot",
          "furnace_core_fire",
          "pit_glow",
          "tread_mid_plate_7",
          "tread_mid_plate_6",
          "tread_mid_plate_5"
        ],
        colors: [14, 12],
        style: "flicker",
        ms: [500, 1600]
      }
    ],
    overlays: []
  },
  furnace_core: {
    version: 1,
    shot: "Eye-level facing north into the furnace cavern, vanishing point at 160, 65; ember; blazing furnace glow washing yellow, light red and red across soot-caked brick vaulting; blast furnace hearth and glowing slag arch in the center, flanked by iron framing and iron plates; brick masonry, boiler pipes, iron grating floor, steam vent, glowing runoff in {sluice}, and silent {thomas} standing at the valve platform; moves: the hearth light (the firelight recipe: a flicker), slag embers (the shimmer recipe: a pingpong).",
    draw: `rect back_wall 0,0,320,136 0
rect brick_arch_top 20,0,280,30 4
rect brick_arch_mid 40,24,240,20 4
poly vault_l 0,0 60,0 45,50 0,55 4
poly vault_r 320,0 260,0 275,50 320,55 4
rect brk_1 50,4,22,6 12
rect brk_2 82,4,26,6 12
rect brk_3 120,4,28,6 12
rect brk_4 160,4,25,6 12
rect brk_5 195,4,27,6 12
rect brk_6 230,4,24,6 12
rect brk_7 36,12,25,6 12
rect brk_8 70,12,28,6 12
rect brk_9 108,12,26,6 12
rect brk_10 144,12,30,6 12
rect brk_11 184,12,27,6 12
rect brk_12 221,12,26,6 12
rect brk_13 255,12,24,6 12
rect brk_14 52,20,28,6 4
rect brk_15 90,20,30,6 12
rect brk_16 130,20,32,6 12
rect brk_17 172,20,29,6 12
rect brk_18 211,20,32,6 12
rect brk_19 252,20,28,6 4
rect arch_reveal 70,36,180,68 4
rect arch_opening 82,44,156,60 0
poly hearth_glow 92,54 228,54 238,104 82,104 12
poly hearth_core 106,62 214,62 222,104 98,104 14
poly hearth_white 124,70 196,70 202,104 118,104 15
rect iron_pillar_l 66,28,14,80 8
rect iron_pillar_r 240,28,14,80 8
rect cap_l 64,26,18,4 7
rect cap_r 238,26,18,4 7
line rivet_l 73,34 73,100 c0
line rivet_r 247,34 247,100 c0
rect mantle_beam 62,38,196,8 8
line mantle_edge 62,38 258,38 c7
rect floor_band_far 0,104,320,8 4
rect floor_band_mid 0,112,320,12 0
rect floor_band_near 0,124,320,12 8
rect plate_1 20,108,45,10 4
rect plate_2 75,108,50,10 4
rect plate_3 195,108,50,10 4
rect plate_4 255,108,45,10 4
line seam_1 20,118 300,118 c0
line seam_2 20,126 300,126 c0
rect pipe_l1 12,0,8,96 8
rect pipe_l2 24,0,6,88 8
line pipe_edge_l 12,0 12,96 c7
rect pipe_r1 298,0,8,96 8
rect pipe_r2 286,0,6,88 8
line pipe_edge_r 306,0 306,96 c7
poly furnace_sluice 140,94 180,94 205,135 115,135 0
poly sluice_flow 144,95 176,95 198,135 122,135 12
poly sluice_core 150,96 170,96 186,135 134,135 14
poly sluice_bright 154,102 166,102 176,135 144,135 15
rect trough_rim_l 110,116,14,20 7
rect trough_rim_r 196,116,14,20 7
poly trough_water_r 210,120 280,120 290,135 208,135 1
poly trough_water_l 40,120 110,120 112,135 30,135 1
line splash_l1 112,122 118,124 c15
line splash_l2 114,126 122,128 c15
line splash_r1 188,122 194,124 c15
line splash_r2 186,126 192,128 c15
rect plat_base 36,88,32,18 8
rect plat_top 32,86,40,3 7
line handrail_post_l 34,68 34,86 c7
line handrail_post_r 70,68 70,86 c7
line handrail_top 32,68 72,68 c7
poly valve_stand 48,72 52,72 54,86 46,86 8
ellipse valve_wheel 50,70,6,3 7
rect conscript_brother_legs 58,80,6,12 8
rect conscript_brother_boot_l 57,91,4,3 0
rect conscript_brother_boot_r 62,91,4,3 0
poly conscript_brother_coat 55,68 66,68 68,84 53,84 8
poly conscript_brother_cape 54,64 67,64 69,76 53,76 0
ellipse conscript_brother_head 60,60,4,5 7
rect conscript_brother_cowl 58,56,6,5 0
line conscript_brother_arm 64,68 54,71 c8
outline conscript_brother e0
line glint_1 146,112 152,112 c15
line glint_2 166,116 174,116 c15
line glint_3 154,124 162,124 c15
line glint_4 170,128 178,128 c15
line glint_5 148,132 156,132 c15
line slag_ember_1 138,106 142,106 c14
line slag_ember_2 178,108 182,108 c14
line slag_ember_3 184,122 188,122 c14
line slag_ember_4 132,124 136,124 c14
line stair_edge_l 0,110 30,135 c7
line stair_edge_r 320,110 290,135 c7
rect ash_crate 258,96,24,14 6
rect ash_crate_rim 256,94,28,3 8
rect ash_heap 262,90,16,5 0`,
    cycles: [
      {
        name: "the hearth light",
        areas: ["hearth_glow", "arch_reveal", "brick_arch_mid"],
        colors: [12, 4],
        style: "flicker",
        ms: [600, 1800]
      },
      {
        name: "slag embers",
        areas: [
          "glint_1",
          "glint_2",
          "glint_3",
          "glint_4",
          "glint_5",
          "slag_ember_1",
          "slag_ember_2",
          "slag_ember_3",
          "slag_ember_4"
        ],
        colors: [15, 14, 12],
        style: "pingpong",
        scatter: true,
        ms: 320
      }
    ],
    overlays: [{ object: "release_order", at: [262, 90] }]
  },
  clerk_office: {
    version: 1,
    shot: "eye level facing north, vanishing point slightly right; lamplight; dim amber lamp over a scarred wooden counter, deep shadows in the corners; the seated {clerk} at right behind the counter, pigeonholes of stacked {ledgers} filling the back wall, a thick timber {door} west in the left wing; dressing includes an ink pot and stamp pad on the counter, hanging overcoats, and brass grille bars; moves: the lamp flame (a candle: a flicker), the lamplight (candlestick, lamplight, firelight: a flicker)",
    draw: `vp 180,62
rect back_wall 0,0,320,84 0
rect wall_pnl 38,12,244,72 6
rect ceiling 0,0,320,14 0
rect floor_far 0,84,320,18 8
rect floor_mid 0,102,320,18 6
rect floor_near 0,120,320,16 0
poly floor_plank1 20,136 60,136 78,84 48,84 6
poly floor_plank2 110,136 150,136 142,84 116,84 6
poly floor_plank3 220,136 260,136 218,84 192,84 6
line plank_line1 60,136 48,84 c0
line plank_line2 110,136 116,84 c0
line plank_line3 220,136 192,84 c0
rect west_frame 8,16,32,106 0
rect west_arch 10,18,28,102 8
rect door 12,22,24,96 6 e0
line door_p1 16,28 16,60 c0
line door_p2 28,28 28,60 c0
line door_p3 16,68 16,110 c0
line door_p4 28,68 28,110 c0
rect door_knob 14,64,3,5 14
rect pighole_frame 54,14,142,66 0
rect ph_bg 56,16,138,62 8
line ph_h1 56,28 194,28 c0
line ph_h2 56,40 194,40 c0
line ph_h3 56,52 194,52 c0
line ph_h4 56,64 194,64 c0
line ph_v1 84,16 84,78 c0
line ph_v2 112,16 112,78 c0
line ph_v3 140,16 140,78 c0
line ph_v4 168,16 168,78 c0
rect ledgers_b1 58,18,24,9 6
rect ledgers_b2 86,18,24,9 1
rect ledgers_b3 114,20,24,7 4
rect ledgers_b4 142,18,22,9 7
rect ledgers_b5 170,19,22,8 6
rect ledgers_b6 58,30,24,9 8
rect ledgers_b7 86,32,24,7 6
rect ledgers_b8 114,30,24,9 4
rect ledgers_b9 142,31,23,8 1
rect ledgers_b10 170,30,22,9 7
rect ledgers_b11 58,42,24,9 4
rect ledgers_b12 86,43,24,8 7
rect ledgers_b13 114,42,24,9 6
rect ledgers_b14 142,42,23,9 8
rect ledgers_b15 170,44,22,7 6
rect ledgers_b16 58,54,24,9 6
rect ledgers_b17 86,54,24,9 1
rect ledgers_b18 114,55,24,8 8
rect ledgers_b19 142,54,23,9 4
rect ledgers_b20 170,54,22,9 7
rect ledgers_b21 58,66,24,11 7
rect ledgers_b22 86,66,24,11 6
rect ledgers_b23 114,67,24,10 4
rect ledgers_b24 142,66,23,11 8
rect ledgers_b25 170,66,22,11 6
poly coat_rack 284,20 286,20 288,110 282,110 0
poly coat1 272,30 288,26 294,80 268,76 8
poly coat2 284,34 300,32 308,86 280,82 1
poly coat3 264,38 278,34 282,78 262,74 0
rect counter_back 50,78,220,12 0
rect counter_top 44,82,232,10 6
rect counter_face 44,92,232,36 8
line counter_edge 44,82 276,82 c14
line counter_rim 44,92 276,92 c0
rect counter_pnl1 54,96,44,28 6 e0
rect counter_pnl2 110,96,44,28 6 e0
rect counter_pnl3 166,96,44,28 6 e0
rect counter_pnl4 222,96,44,28 6 e0
rect grille_base 48,80,140,3 8
line gbar1 52,44 52,80 c0
line gbar2 66,44 66,80 c0
line gbar3 80,44 80,80 c0
line gbar4 94,44 94,80 c0
line gbar5 108,44 108,80 c0
line gbar6 122,44 122,80 c0
line gbar7 136,44 136,80 c0
line gbar8 150,44 150,80 c0
line gbar9 164,44 164,80 c0
line gbar10 178,44 178,80 c0
line gbar_top 48,44 184,44 c0
rect clerk_chair 214,58,26,42 0
poly clerk_body 206,62 236,62 242,92 200,92 8
poly clerk_arm 204,74 218,84 214,88 198,78 8
poly clerk_collar 216,62 226,62 222,68 220,68 7
ellipse clerk_head 222,52,7,8 8
rect clerk_cap 214,44,16,6 0
line clerk_brim 212,50 232,50 c0
rect clerk_face 217,49,8,7 7
rect clerk_mustache 218,53,6,2 0
rect clerk_pipe 214,54,4,1 6
rect clerk_pipe_bowl 213,52,2,3 6
rect clerk_hand 212,82,6,5 7
rect clerk_book 188,83,22,6 4 e0
rect clerk_book_pages 190,84,18,2 7
line clerk_pen 213,81 206,85 c14
outline clerk e0
line cord 140,0 140,46 c0
rect shade_top 136,46,8,3 0
poly shade 128,49 152,49 158,58 122,58 2 e0
ellipse glow_outer 140,64,36,22 6
ellipse glow_inner 140,62,22,14 14
ellipse lamp_flame 140,59,3,4 12
rect flame_core 139,59,2,2 14
rect fl_tip_l 139,56,2,3 12
rect fl_tip_r 141,56,2,3 14
poly desk_pool 100,82 180,82 192,90 88,90 14
poly desk_pool_rim 86,90 194,90 200,92 80,92 6
rect wall_lit 124,58,32,24 14
rect blotter 126,84,28,6 1 e0
rect inkwell 112,83,6,6 0
rect inkwell_top 113,82,4,2 14
rect stamper 160,82,5,7 6
rect stamp_pad 168,84,8,4 4 e0
rect ledger_stack1 72,83,24,4 8 e0
rect ledger_stack2 74,79,21,4 6 e0
rect ledger_stack3 73,75,23,4 7 e0
line shadow_front 0,135 320,135 c0`,
    cycles: [
      {
        name: "the flame tip",
        areas: ["fl_tip_l", "fl_tip_r"],
        colors: [12, 14],
        style: "flicker",
        ms: [500, 1600]
      },
      {
        name: "the lamplight",
        areas: ["glow_inner", "desk_pool", "wall_lit"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      }
    ],
    overlays: [{ object: "brass_token", at: [122, 82] }]
  }
};

export const endings = {
  free_brother: {
    version: 1,
    shot: "Eye level, facing north; ember; roaring furnace light cast across the cavern floor; {brother} stepping through the open {furnace} gates beside the player at columns 90-130, dark {gates} framing the flanks, the glowing slag channel at the lower right; dressing: iron {rake} discarded on the flags, the heavy iron {sluice} lever in the left wing; moves: the embers (pingpong).",
    draw: `rect back 0,0,320,136 0
rect cavern_arch 0,0,320,68 4
poly cavern_shadow 0,0 320,0 320,24 0,24 0
rect hearth_mouth 84,18,152,70 12
rect hearth_glow 96,28,128,54 14
rect hearth_core 112,38,96,36 15
rect floor_band3 0,68,320,22 4
rect floor_band2 0,90,320,24 0
rect floor_band1 0,114,320,22 4
poly lit_floor 60,136 100,74 220,74 260,136 12
poly inner_lit_floor 84,136 116,80 204,80 236,136 14
poly hot_spill 140,86 180,86 210,136 170,136 15
rect brick1 20,28,26,8 0
rect brick2 50,34,30,8 0
rect brick3 248,30,28,8 0
rect brick4 282,38,24,8 0
rect brick5 16,42,28,8 0
rect brick6 256,46,32,8 0
line mortar1 0,26 84,26 c0
line mortar2 236,26 320,26 c0
line mortar3 0,52 84,52 c0
line mortar4 236,52 320,52 c0
line mortar5 0,66 320,66 c0
rect flag1 10,76,34,12 8
rect flag2 50,78,40,11 8
rect flag3 226,76,38,12 8
rect flag4 270,78,42,12 8
rect flag5 14,94,44,14 8
rect flag6 264,96,46,14 8
rect flag7 8,118,52,16 8
rect flag8 258,118,54,16 8
line flag_seam1 0,90 320,90 c0
line flag_seam2 0,114 320,114 c0
line flag_v1 46,76 46,90 c0
line flag_v2 266,76 266,90 c0
line flag_v3 62,90 62,114 c0
line flag_v4 254,90 254,114 c0
line flag_v5 70,114 70,136 c0
line flag_v6 248,114 248,136 c0
rect gate_pillar_l 66,10,18,90 0
rect gate_pillar_r 236,10,18,90 0
rect gate_arch_top 66,10,188,10 0
line gate_grate_l1 70,20 70,100 c8
line gate_grate_l2 76,20 76,100 c8
line gate_grate_l3 82,20 82,100 c8
line gate_grate_r1 238,20 238,100 c8
line gate_grate_r2 244,20 244,100 c8
line gate_grate_r3 250,20 250,100 c8
rect gate_open_leaf_l 42,22,24,78 0
line gate_leaf_bar1 46,24 46,98 c8
line gate_leaf_bar2 54,24 54,98 c8
line gate_leaf_bar3 62,24 62,98 c8
rect gate_open_leaf_r 254,22,24,78 0
line gate_leaf_bar4 258,24 258,98 c8
line gate_leaf_bar5 266,24 266,98 c8
line gate_leaf_bar6 274,24 274,98 c8
rect trough_rim 188,100,56,36 8
rect trough_inner 192,104,48,32 0
poly slag_stream 174,88 186,88 214,136 196,136 14
poly slag_spill 196,104 236,104 236,136 196,136 12
rect slag_bright 204,112,24,20 14
rect sluice_base 18,74,16,36 0
line sluice_lever 26,74 16,44 c7
rect sluice_knob 14,42,6,6 15
line rake_handle 148,124 186,104 c8
line rake_head 184,101 188,107 c7
line rake_tooth1 185,101 183,103 c7
line rake_tooth2 187,104 185,106 c7
line rake_tooth3 189,107 187,109 c7
poly brother_shadow 94,128 136,128 148,136 82,136 0
poly brother_trousers 100,84 122,84 126,126 114,126 112,102 108,126 96,126 0
poly brother_torso 98,54 122,54 124,86 98,86 8
ellipse brother_head 110,44,7,9 7
rect brother_hair 104,36,13,6 0
poly brother_arm_r 120,56 126,58 130,80 124,82 8
poly brother_arm_l 98,56 94,60 92,80 98,80 8
rect brother_boot_l 94,124,10,5 0
rect brother_boot_r 114,124,11,5 0
line brother_collar 106,54 114,54 c15
poly player_shadow 44,130 84,130 92,136 36,136 0
poly player_torso 48,74 78,74 80,136 44,136 0
ellipse player_head 62,56,8,11 0
rect player_hat 50,52,24,4 0
dots embers_base 114,78 126,80 138,76 150,78 162,79 174,77 186,81 198,78 c12
dots embers_scatter 104,74 118,72 132,70 146,74 168,71 180,73 192,72 206,75 c14`,
    cycles: [
      {
        name: "the embers",
        areas: ["embers_base", "embers_scatter"],
        colors: [12, 4, 14],
        style: "pingpong",
        scatter: true,
        ms: 300
      }
    ],
    loops: []
  },
  jump_furnace: {
    version: 1,
    shot: "Eye level, facing north; ember; roaring white heat from the blast mouth lighting iron vaults; the {sluice} and furnace hearth dominating columns 80-240 with a silhouette vaulting inward, catwalk {rail} and conduits framing the wings; dressing includes iron {girders}, steam {vents}, cooling {troughs}; moves: embers along the slag lip (pingpong).",
    draw: `rect bg 0,0,320,136 0
rect back_vault 40,0,240,110 4
poly vault_arch 40,0 160,35 280,0 280,110 40,110 4
poly wall_l 0,0 40,0 40,120 0,136 0
poly wall_r 280,0 320,0 320,136 280,120 0
rect brick_sh1 46,12,38,16 0
rect brick_sh2 92,8,44,14 0
rect brick_sh3 184,8,44,14 0
rect brick_sh4 236,12,38,16 0
rect brick_sh5 52,36,40,18 0
rect brick_sh6 228,36,40,18 0
rect brick_sh7 60,60,32,16 0
rect brick_sh8 228,60,32,16 0
rect brick_m1 46,12,36,14 4
rect brick_m2 94,8,40,12 4
rect brick_m3 186,8,40,12 4
rect brick_m4 238,12,34,14 4
rect brick_m5 54,38,36,14 4
rect brick_m6 230,38,36,14 4
rect brick_m7 62,62,28,12 4
rect brick_m8 230,62,28,12 4
rect arch_mid 70,30,180,80 12
poly arch_top 70,30 160,10 250,30 250,80 70,80 12
rect hearth_glow 90,44,140,66 14
poly hearth_arch 90,44 160,25 230,44 230,85 90,85 14
ellipse core_white 160,65,55,30 15
rect core_flat 110,65,100,45 15
poly floor_band1 0,110 320,110 320,122 0,122 4
poly floor_band2 0,122 320,122 320,136 0,136 0
poly sluice_glow 130,110 190,110 205,136 115,136 12
poly sluice_run 138,110 182,110 195,136 125,136 14
poly sluice_white 148,110 172,110 180,136 140,136 15
line trough_edge_l 115,136 130,110 c0
line trough_edge_r 205,136 190,110 c0
line trough_flange_l 113,136 128,110 c8
line trough_flange_r 207,136 192,110 c8
rect trough_l 10,114,70,22 8
rect trough_r 240,114,70,22 8
rect trough_top_l 12,116,66,16 1
rect trough_top_r 242,116,66,16 1
rect trough_rim_l 10,114,70,2 7
rect trough_rim_r 240,114,70,2 7
rect vent_l 20,40,12,74 8
rect vent_r 288,40,12,74 8
rect vent_rib1_l 18,52,16,4 0
rect vent_rib2_l 18,72,16,4 0
rect vent_rib3_l 18,92,16,4 0
rect vent_rib1_r 286,52,16,4 0
rect vent_rib2_r 286,72,16,4 0
rect vent_rib3_r 286,92,16,4 0
rect vent_lip_l 18,52,16,1 7
rect vent_lip_r 286,52,16,1 7
rect girder_l 0,0,24,136 0
rect girder_r 296,0,24,136 0
rect girder_in_l 24,0,8,136 8
rect girder_in_r 288,0,8,136 8
line girder_diag_l1 0,10 24,34 c0
line girder_diag_l2 0,58 24,82 c0
line girder_diag_l3 0,106 24,130 c0
line girder_diag_r1 320,10 296,34 c0
line girder_diag_r2 320,58 296,82 c0
line girder_diag_r3 320,106 296,130 c0
poly roof_truss 0,0 320,0 320,16 160,26 0,16 0
rect truss_trim 0,15,320,2 8
line truss_strut1 60,0 60,20 c8
line truss_strut2 110,0 110,23 c8
line truss_strut3 210,0 210,23 c8
line truss_strut4 260,0 260,20 c8
rect rail_post1 75,92,4,22 0
rect rail_post2 110,92,4,22 0
rect rail_post3 206,92,4,22 0
rect rail_post4 241,92,4,22 0
rect rail_bar_top_l 40,92,72,3 0
rect rail_bar_top_r 208,92,72,3 0
rect rail_bar_mid_l 40,102,72,2 0
rect rail_bar_mid_r 208,102,72,2 0
line rail_high_l 40,92 112,92 c7
line rail_high_r 208,92 280,92 c7
poly jumper_torso 152,48 168,42 176,58 158,66 0
ellipse jumper_head 172,40,5,5 0
poly jumper_arm_l 154,50 144,40 148,37 158,47 0
poly jumper_arm_r 166,56 178,70 182,67 172,52 0
poly jumper_leg_l 156,64 146,78 141,75 152,62 0
poly jumper_leg_r 162,65 160,84 154,84 158,63 0
line jump_edge 144,40 172,38 c12
dots embers1 134,108 142,107 155,109 c12
dots embers2 165,108 178,107 186,109 c14
dots embers3 148,111 172,112 c15
rect vent_steam_l 22,34,8,8 7
rect vent_steam_r 290,34,8,8 7`,
    cycles: [
      {
        name: "slag embers",
        areas: ["embers1", "embers2", "embers3"],
        colors: [12, 4, 14],
        style: "pingpong",
        scatter: true,
        ms: 300
      }
    ],
    loops: []
  }
};

export const cover = {
  shot: "archetype: the split; yes: the rigid curfew border cut in half by canal masonry and black water, dividing the damp lime-white drying sheets of the washer above from the fiery iron jaws and conscript chimneys below, beating the icon; viewpoint: eye level looking across the canal wharf towards the blast furnaces; palette: gaslight; light: high sodium glare and glowing furnace embers cutting through sulfurous coal fog; subject: the silhouette of the washer clasping a pale bar of carbolic soap against hanging frozen sheets in columns 120-220, facing the towering silhouette of the conscription blast furnace with its molten slag vents across the canal in columns 260-380; dressing: zinc wash lines, hanging sheets, rusted sluice wheels, cobblestones, toxic scum on the canal cut; moves: the molten slag run (scroll), the gas lamp flicker (flicker), the water shimmer (pingpong).",
  titleAt: "top",
  draw: `poly sky_bg 0,120 479,120 479,280 0,280 8
poly furnace_glow 220,120 479,120 479,280 200,280 6
poly furnace_blast 260,120 450,120 430,270 240,270 14
poly furnace_inner 280,120 410,120 390,250 270,250 12
rect chimney_1 250,120,32,110 0
rect chimney_2 340,120,44,130 0
rect chimney_3 420,120,28,95 0
poly flue_stack 220,135 242,128 242,210 220,215 0
poly gantry_beam 210,180 479,180 479,192 210,192 0
poly gantry_strut1 280,180 300,140 312,140 292,180 0
poly gantry_strut2 360,180 380,140 392,140 372,180 0
poly iron_complex 220,200 479,200 479,285 220,285 0
rect furnace_hearth 290,210,80,60 4
poly slag_trough 305,230 355,230 370,285 290,285 14
rect slag_flow1 315,230,20,55 12
rect slag_flow2 320,230,10,55 14
poly canal_water_base 0,280 479,280 479,340 0,340 1
poly canal_water_mid 0,295 479,295 479,340 0,340 0
poly wharf_wall 0,335 479,335 479,365 0,365 8
poly wharf_lip 0,335 479,335 479,342 0,342 6
poly cobbles_ground 0,360 479,360 479,469 0,469 6
poly cobble_shade 0,390 479,390 479,469 0,469 0
poly cobble_mid 0,365 479,365 479,430 0,430 8
poly sheet_hang_1 80,125 145,130 140,245 75,240 15
poly sheet_hang_1_shadow 110,128 145,130 140,245 105,243 7
poly sheet_hang_2 142,128 195,133 190,255 137,250 7
poly sheet_hang_2_lit 142,128 175,131 170,253 137,250 15
poly sheet_hang_3 12,124 72,126 68,230 8,228 7
poly sheet_hang_4 395,130 465,126 460,240 390,244 7
poly post_zinc1 75,120 82,120 80,340 73,340 8
poly post_zinc2 195,120 202,120 200,340 193,340 8
line wash_wire 0,128 220,132 c7
rect sluice_pillar 210,290,25,75 0
ellipse sluice_wheel 222,310,16,16 6
ellipse sluice_wheel_inner 222,310,11,11 0
rect sluice_spoke1 221,296,2,28 6
rect sluice_spoke2 208,309,28,2 6
rect sluice_axle 220,308,4,4 14
poly lamp_post 165,190 172,190 170,365 163,365 0
rect lamp_box 160,175,18,22 0
rect lamp_glow 162,178,14,16 14
rect lamp_slit 164,180,10,12 15
poly lamp_beam 174,188 280,370 210,370 168,192 14
poly figure_cloak 110,225 155,225 170,390 95,390 0
poly figure_shoulder 118,212 145,212 155,235 108,235 0
ellipse figure_head 132,198,11,14 0
poly figure_cap 120,192 145,188 147,198 118,202 0
poly figure_arm_l 105,235 118,232 122,305 108,305 0
poly figure_arm_r 145,235 158,232 152,295 138,295 0
rect soap_bar 130,285,18,12 15
rect soap_top 130,285,18,3 11
rect soap_side 144,285,4,12 7
poly figure_legs 112,385 152,385 156,430 108,430 0
poly figure_boot_l 106,425 125,425 123,438 104,438 0
poly figure_boot_r 136,425 158,425 156,438 134,438 0
poly soot_curfew_bar1 245,120 252,120 238,469 231,469 0
poly soot_curfew_bar2 285,120 291,120 275,469 269,469 0
poly soot_curfew_bar3 325,120 331,120 312,469 306,469 0
poly soot_curfew_cross1 210,240 370,230 370,236 210,246 0
poly soot_curfew_cross2 220,380 360,370 360,376 220,386 0
line scum_edge1 0,338 210,338 c2
line scum_edge2 240,338 479,338 c2
line water_glint1 40,305 75,305 c14
line water_glint2 110,312 145,312 c14
line water_glint3 270,302 320,302 c12
line water_glint4 350,315 395,315 c12
line water_glint5 420,308 460,308 c14
dots soot_fall1 90,145 130,165 210,155 240,185 300,165 370,145 c0
dots soot_fall2 115,260 175,275 260,250 335,270 410,255 c0
poly cobble_crack1 60,400 90,402 120,400 110,402 0
poly cobble_crack2 280,420 320,422 350,420 340,422 0
poly cobble_crack3 180,445 220,447 260,445 250,447 0
line wharf_joint1 80,335 80,365 c0
line wharf_joint2 170,335 170,365 c0
line wharf_joint3 290,335 290,365 c0
line wharf_joint4 390,335 390,365 c0
rect slag_flow_strip1 315,240,16,2 14
rect slag_flow_strip2 318,252,14,2 15
rect slag_flow_strip3 316,264,18,2 14
rect slag_flow_strip4 322,276,12,2 15`,
  cycles: [
    {
      name: "furnace flame",
      areas: ["furnace_blast", "slag_flow1"],
      colors: [14, 12, 4],
      style: "flicker",
      ms: [500, 1600]
    },
    {
      name: "gas lamp slit",
      areas: ["lamp_slit", "lamp_glow"],
      colors: [15, 14, 6],
      style: "flicker",
      ms: [700, 2200]
    },
    {
      name: "canal glints",
      areas: ["water_glint1", "water_glint2", "water_glint3", "water_glint4", "water_glint5"],
      colors: [14, 12, 6],
      style: "pingpong",
      scatter: true,
      ms: 420
    }
  ],
  loops: [
    {
      name: "furnace spark",
      at: [320, 195],
      frames: [
        ["....", ".e..", "....", "...."],
        [".c..", "..e.", "....", "...."],
        ["....", ".e..", "...c", "...."],
        ["....", "....", "..e.", "...."]
      ],
      style: "random",
      ms: 200
    }
  ]
};

export const boxart = {
  shot: "archetype: the dwarf, beats the icon because the vast industrial machinery and oppressive curfew fog tower over the lone washer; rows 96-399; deepnight palette; hard sodium/furnace slit lights against monolithic black masonry, towering blast furnace intake and freezing zinc laundry lines; washer silhouette in phone crop holding carbolic bar; question: can a single washer crossing the lock bridge reach the furnace before curfew bells toll?",
  titleAt: "top",
  draw: `rect sky 0,96,480,304 1
poly canal_water 0,280 480,270 480,400 0,400 1
poly canal_foam 0,330 480,320 480,400 0,400 3
rect canal_dark 0,360,480,40 0
poly furnace_stack 190,96 290,96 320,290 160,290 8
poly furnace_stack_lit 225,96 275,96 295,290 205,290 7
rect furnace_intake 210,230,60,60 4
rect furnace_slit 220,245,40,40 14
poly furnace_vent_glow 200,290 280,290 300,320 180,320 12
rect wharf_left 0,260,170,80 8
rect wharf_left_top 0,255,175,10 7
rect wharf_right 310,250,170,90 8
rect wharf_right_top 305,245,175,10 7
poly bridge_arch 140,270 340,260 340,285 140,295 8
poly bridge_walkway 130,265 350,255 350,270 130,280 7
line bridge_rail 130,252 350,242 c0
line bridge_strut1 170,255 170,275 c0
line bridge_strut2 210,251 210,273 c0
line bridge_strut3 250,248 250,270 c0
line bridge_strut4 290,244 290,268 c0
line bridge_strut5 330,241 330,265 c0
poly soot_pillar_left 50,96 110,96 130,260 30,260 0
poly soot_pillar_right 370,96 430,96 450,250 350,250 0
rect pipe_over 0,140,180,18 8
rect pipe_over_lit 0,142,180,6 7
rect pipe_cross 320,125,160,22 8
rect pipe_cross_lit 320,128,160,7 7
line laundry_rope1 0,185 150,205 c8
line laundry_rope2 330,195 480,175 c8
poly sheet_left1 25,190 55,194 50,245 20,240 7
poly sheet_left1_sh 35,192 55,194 50,245 30,243 8
poly sheet_left2 75,198 105,202 100,250 70,245 15
poly sheet_left2_sh 88,200 105,202 100,250 83,248 7
poly sheet_right1 350,200 380,197 385,245 355,248 15
poly sheet_right1_sh 365,198 380,197 385,245 370,246 7
poly sheet_right2 405,192 435,189 440,238 410,241 7
poly sheet_right2_sh 420,191 435,189 440,238 425,240 8
rect horn_bell 105,145,24,18 0
poly horn_cone 129,142 145,135 145,172 129,165 0
rect horn_glow 145,140,3,27 14
poly water_reflect 215,310 265,310 280,380 200,380 4
poly water_reflect_core 228,320 252,320 260,370 220,370 14
line ripple1 170,335 210,335 c11
line ripple2 270,342 320,342 c11
line ripple3 140,360 200,360 c3
line ripple4 280,368 350,368 c3
line ripple5 190,385 270,385 c11
poly silhouette_pylons_l 0,220 30,210 40,260 0,260 0
poly silhouette_pylons_r 440,210 480,200 480,250 430,250 0
poly figure_legs 236,252 248,251 251,268 233,269 0
poly figure_coat 232,228 252,227 256,255 229,256 0
poly figure_arm_r 250,232 260,242 256,245 248,236 0
poly figure_arm_l 232,232 225,243 230,246 236,236 0
ellipse figure_head 242,222,5,6 0
rect figure_cap 236,218,13,4 0
rect soap_bar 259,240,7,5 15
rect soap_glow 258,239,9,7 11 e15
poly shadow_figure 240,268 280,278 270,283 235,270 0
poly lock_post_l 130,235 138,235 138,275 130,277 0
poly lock_post_r 342,225 350,225 350,265 342,267 0
line steam1 200,180 210,130 c7
line steam2 275,170 285,120 c7
line steam3 285,190 300,140 c8
rect crane_arm 360,110,80,6 0
line crane_tie 360,110 410,96 c0
line crane_cable 430,116 430,165 c0
rect crane_hook 427,165,7,7 0`
};

// The colour the cover and the box art stand on, as the world states it (BRIEF.md §7); a world that states none has none: the game measures it from the rooms.
export const bg = 0;
