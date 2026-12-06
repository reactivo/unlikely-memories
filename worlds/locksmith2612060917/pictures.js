// Pictures for "The Locksmith of Morrow House" (shared by the world's languages): one per room (8) and one per ending (2), as the world's AI drew them in the short notation
// (BRIEF.md §7); the poster of its page (cover) and its box art. Written by tools/world.mjs add from the hand-in.

export default {
  entry_hall: {
    version: 1,
    shot: "eerie; a bare entry hall with a great shut hallway door and an eclipse dimming the window; {hallway door}; moves: nothing",
    draw: `rect backwall 0,0,320,78 2
rect wall_top 0,0,320,10 0
rect floor 0,78,320,58 0
poly floor_light 40,96 280,96 320,136 0,136 2
line boards 0,92 320,92 c0
line boards2 0,110 320,110 c0
line boards3 0,126 320,126 c0
line planks 60,78 30,136 c0
line planks2 130,78 120,136 c0
line planks3 200,78 215,136 c0
line planks4 268,78 300,136 c0
rect winframe 236,18,52,44 0
rect win 240,22,44,36 mix:10,2@0.5
ellipse win_eclipse 262,40,9,9 10
ellipse win_eclipse_core 262,40,6,6 0
line win_bar_v 262,22 262,58 c0
line win_bar_h 240,40 284,40 c0
poly eclipse_beam 244,58 282,58 306,116 220,116 10
rect doorframe 128,14,68,96 0
rect doorframe2 132,18,60,92 2
rect hallway_door 136,22,56,88 2 e0
rect door_panel1 142,30,18,30 0
rect door_panel2 166,30,18,30 0
rect door_panel3 142,68,18,32 0
rect door_panel4 166,68,18,32 0
rect door_panel1_in 144,32,14,26 2
rect door_panel2_in 168,32,14,26 2
rect door_panel3_in 144,70,14,28 2
rect door_panel4_in 168,70,14,28 2
rect door_knob 186,66,4,4 10
dots dust1 50,104 96,120 150,100 210,118 262,104 c10
dots dust2 30,126 120,132 250,130 300,120 c10
line dustline1 70,114 78,113 c10
line dustline2 170,124 180,123 c10
line dustline3 235,110 243,109 c10
rect hallway_door_open 136,22,56,88 0
poly hallway_door_open_swing 136,22 158,30 158,102 136,110 2 e0
rect hallway_door_open_gap 156,26,36,82 0
ellipse open_dark 174,66,12,30 0
rect baseboard 0,74,320,6 0
dots cobweb1 8,12 14,18 20,24 c10
line cobweb2 0,10 34,30 c10
line cobweb3 0,34 30,12 c10
line cobweb4 320,14 288,32 c10
line cobweb5 320,36 292,12 c10
rect step 120,110,84,10 2
rect stepedge 120,110,84,3 10
dots step_wear 140,115 170,114 200,116 c0`,
    cycles: [],
    overlays: [{ object: "letter", at: [70, 108] }]
  },
  hallway: {
    version: 1,
    shot: "lamplight; a long dim hallway with doors west and east and an attic hatch stuck in the ceiling; {hatch}; moves: the hanging lamp's flame flickers",
    draw: `poly ceiling 0,0 320,0 320,32 0,32 0
rect backwall 92,30,136,56 6
poly leftwall 0,32 92,30 92,86 0,112 6 e0
poly rightwall 320,32 228,30 228,86 320,112 6 e0
poly rightshade 320,32 272,31 272,99 320,112 0
poly floor 0,112 92,86 228,86 320,112 320,136 0,136 6 e0
line floor_p1 60,124 260,124 c0
line floor_p2 100,100 220,100 c0
line floor_p3 40,133 280,133 c0
poly pool 136,120 184,120 198,131 122,131 14
poly runner 126,136 144,88 176,88 194,136 4 e0
poly runner_in 138,136 152,95 168,95 182,136 12
line runner_mid 160,100 160,132 c4
rect wallband 132,46,56,16 14
poly door_w 18,48 64,44 64,104 18,110 6 e0
line door_w_rail1 26,60 56,56 c0
line door_w_rail2 26,86 56,83 c0
line door_w_stile 41,46 41,107 c0
dots knob_w 54,80 c14
poly door_e 302,48 256,44 256,104 302,110 6 e0
line door_e_rail1 294,60 264,56 c0
line door_e_rail2 294,86 264,83 c0
line door_e_stile 279,46 279,107 c0
dots knob_e 266,80 c14
line corner_l 92,30 92,86 c0
line corner_r 228,30 228,86 c0
poly hatch_frame 118,3 202,3 212,23 108,23 0
poly hatch 124,5 196,5 203,20 117,20 6 e0
line hatch_plank1 132,10 188,10 c0
line hatch_plank2 127,15 192,15 c0
line hatch_grain 150,6 148,19 c0
line hatch_grain2 172,6 174,19 c0
ellipse hatch_ring 160,13,3,2 0
poly hatch_open_hole 118,3 202,3 212,23 108,23 0
poly hatch_open_door 122,20 198,20 194,33 126,33 6 e0
line hatch_open_plank1 132,26 188,26 c0
line hatch_open_grain 158,21 157,32 c0
line lamp_cord 160,30 160,46 c0
poly lamp_shade 148,46 172,46 179,58 141,58 6 e0
poly lamp_under 145,58 175,58 170,63 150,63 14
ellipse glow 160,64,21,8 mix:14,6@0.5
ellipse flame 160,61,2,3 14
poly flame_tip 159,58 161,58 160,54 12
dots dust1 146,74 174,80 136,90 c15
dots dust2 166,70 152,84 c14
poly vig_l 0,0 26,0 10,136 0,136 0
poly vig_r 320,0 294,0 310,136 320,136 0`,
    cycles: [
      {
        name: "lampflame",
        areas: ["flame", "flame_tip"],
        colors: [14, 12],
        style: "flicker",
        ms: [500, 1500]
      },
      {
        name: "lamplight",
        areas: ["wallband", "lamp_under"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2100]
      }
    ],
    overlays: []
  },
  parlor: {
    version: 1,
    shot: "moonlight; a cold parlor with a dead fireplace, sheeted chairs and a tall portrait; {fireplace}, {portrait}, {sheet chair}, {doorway}; moves: the portrait's eyes glint; the gray man stands in the far corner",
    draw: `rect wall 0,0,320,88 1
rect wainscot 0,58,320,30 mix:1,0@0.5
line chair_rail 0,58 320,58 c9
rect window_frame 20,14,62,50 0
rect window_glass 25,19,52,40 1
ellipse moon 58,34,7,7 15
line mullion_v 51,19 51,59 c0
line mullion_h 25,39 77,39 c0
rect floor 0,88,320,48 1
line floor_seam1 0,104 320,104 c0
line floor_seam2 0,122 320,122 c0
line board1 60,88 38,136 c0
line board2 152,88 152,136 c0
line board3 244,88 268,136 c0
dots board_nails 55,98 148,99 240,96 c9
poly moonbeam 30,88 82,88 128,136 6,136 9
rect doorway 288,26,32,62 0
line door_frame_l 288,26 288,88 c9
line door_frame_t 288,26 320,26 c9
rect fireplace_body 112,32,96,56 9 e0
rect fireplace_side 112,32,8,56 1
rect mantel_shelf 104,32,112,6 15
rect firebox 126,54,68,34 0
rect log1 138,74,46,6 1
line log1_top 138,74 184,74 c9
rect log2 146,68,30,5 1
line log2_top 146,68 176,68 c9
dots grate 134,84 150,84 170,84 190,84 c9
rect hearth 102,88,116,7 9
line hearth_edge 102,88 218,88 c0
rect portrait_frame 138,2,46,26 0
rect portrait_in 142,6,38,18 1
ellipse portrait_head 161,13,5,6 9
poly portrait_shoulders 149,24 173,24 167,17 155,17 9
dots portrait_eyes 158,13 164,13 c15
rect candle 122,22,4,10 15
dots candle_wick 124,20 124,20 c0
poly sheet_chair_l 22,120 24,82 34,66 50,66 60,82 62,120 9 e0
line fold_l1 34,74 30,114 c1
line fold_l2 50,74 54,114 c1
poly sheet_chair_r 196,120 198,86 208,72 224,72 234,86 236,120 9 e0
line fold_r1 208,80 204,116 c1
line fold_r2 224,80 228,116 c1
poly corner_dark 272,0 320,0 320,88 292,88 286,40 0
poly corner_dark2 276,0 320,0 320,88 296,88 0 e0
line web1 319,2 282,28 c9
line web2 319,2 300,36 c9
line web3 291,10 309,27 c9
line web4 296,4 314,21 c9
dots dust 96,70 214,64 262,44 c9`,
    cycles: [{ name: "portrait_eyes", areas: ["portrait_eyes"], colors: [15, 9], style: "pingpong", ms: 2400 }],
    overlays: [{ object: "fire_poker", at: [170, 64] }, { object: "gray_man", at: [252, 128], tall: 58 }]
  },
  kitchen: {
    version: 1,
    shot: "lamplight; an old kitchen with a cold hearth, a scarred table and a cellar door set into the floor; {cellar door}, {hearth}, {table}; moves: the hanging lamp flame flickers",
    draw: `rect wall 0,0,320,80 6
rect wall_top 0,0,320,14 0
rect wall_lit 60,18,200,58 mix:6,14@0.5
rect dado 0,58,320,22 6 e0
line dado_line 0,58 320,58 c0
rect floor 0,80,320,56 6
rect floor_band1 0,96,320,12 0
rect floor_dark 0,116,320,20 8
rect floor_lit 84,80,160,10 14
line plank_a 0,90 320,88 c0
line plank_b 0,104 320,103 c0
line plank_c 0,120 320,121 c0
dots grain_a 40,112 130,111 210,113 268,109 c0
line west_arch 6,10 6,80 c0
rect west_way 0,18,26,62 0
line west_arch2 26,18 26,80 c0
rect sill_stone 170,34,96,8 7
rect win_frame 174,6,88,32 6 e0
rect win_glass 178,10,80,24 1
ellipse eclipse 218,22,9,9 0 e12
ellipse eclipse_ring 218,22,11,11 12
line win_bar_v 218,10 218,34 c0
line win_bar_h 178,22 258,22 c0
rect hearth_out 20,34,70,46 8 e0
rect hearth_in 28,44,54,36 0
rect hearth_lintel 14,28,82,8 7 e0
line hearth_brick_a 16,52 30,52 c8
line hearth_brick_b 80,52 94,52 c8
dots hearth_ash 40,72 52,74 62,71 c8
rect table_top 108,78,118,8 6 e0
rect table_top_lit 112,78,108,3 14
rect table_leg_l 114,86,8,30 6 e0
rect table_leg_r 206,86,8,30 6 e0
line table_scar 128,82 156,82 c0
line table_scar_b 172,83 196,83 c8
rect chair_a 258,84,22,6 6 e0
rect chair_a_leg 260,90,5,26 6 e0
rect chair_a_leg2 272,90,5,26 6 e0
rect chair_a_back 276,56,6,34 6 e0
rect chair_b 44,88,20,6 6 e0
rect chair_b_leg 46,94,5,22 6 e0
rect chair_b_leg2 58,94,5,22 6 e0
rect lamp_cord 158,0,2,20 0
poly lamp_shade 146,20 176,20 168,32 154,32 14 e0
rect lamp_glow 150,32,22,4 14
ellipse flame 159,36,3,4 12
rect shelf 36,20,44,4 6 e0
rect jar_a 40,12,6,8 7
rect jar_b 52,10,7,10 8
rect pot 64,13,8,7 6 e0
rect cellar_door 216,104,66,22 6 e0
line cellar_plank1 216,111 282,110 c0
line cellar_plank2 216,118 282,119 c0
rect door_ring 244,113,8,5 14 e0
poly cellar_door_open 214,100 284,98 296,132 204,134 0 e6
poly cellar_door_open_lid 214,100 284,98 288,106 216,108 6 e0
line cellar_door_open_cellar_edge 216,108 288,106 c14
dots dust 90,128 150,130 236,128 296,126 c8`,
    cycles: [
      {
        name: "lamp_flicker",
        areas: ["flame", "lamp_glow"],
        colors: [12, 14],
        style: "flicker",
        ms: [500, 1600]
      }
    ],
    overlays: []
  },
  study: {
    version: 1,
    shot: "lamplight; a paper-strewn study with open drawers, a lit lamp and an eclipsed window; {drawer}, {man}; moves: gray_man stands among the papers",
    draw: `rect wall 0,0,320,88 6
rect wall_top 0,0,320,10 mix:6,0@0.5
rect floor 0,88,320,48 mix:6,0@0.5
line baseboard 0,88 320,88 c0
line wainscot 0,60 320,60 c0
rect doorway 6,26,46,62 0
rect door_inner 12,32,34,52 0
line door_edge 52,24 52,88 c14
rect door_trim 48,22,6,66 6 e0
line door_cap 6,26 54,26 c6
rect shelf 258,24,54,64 6 e0
rect shelf_side 304,24,8,64 mix:6,0@0.5
line shelf_l1 262,46 304,46 c0
line shelf_l2 262,66 304,66 c0
rect book_a 264,33,5,13 14
rect book_b 271,31,4,15 4
rect book_c 277,35,6,11 1
rect book_d 286,33,4,13 14
rect book_e 292,34,5,12 4
rect book_f 265,55,6,11 4
rect book_g 273,53,4,13 14
rect book_h 280,56,5,10 1
rect book_i 288,54,6,12 14
rect window 142,10,42,28 1 e0
line win_cross_v 163,10 163,38 c0
line win_cross_h 142,24 184,24 c0
ellipse eclipse_corona 163,24,9,9 14
ellipse eclipse_disk 163,24,6,6 0
ellipse light_floor 168,112,58,10 mix:14,6@0.5
rect desk_top 116,72,124,7 6 e0
rect desk_front 122,79,112,34 6
rect desk_side 226,79,8,34 mix:6,0@0.5
rect desk_top_lit 116,72,124,2 14
rect drawer_hole_l 130,83,36,5 0
rect drawer_hole_r 186,83,36,5 0
poly drawer_left 132,89 163,87 165,102 134,105 6 e0
poly drawer_right 190,87 219,90 217,103 188,100 6 e0
dots drawer_knobs 148,97 203,95 c14
rect paper_desk_1 148,69,8,3 14
rect paper_desk_2 204,70,7,2 mix:14,6@0.5
ellipse lamp_glow 172,54,24,15 mix:14,6@0.5
line lamp_stem 172,62 172,71 c0
rect lamp_base 164,69,16,3 6 e0
poly lamp_shade 161,49 183,49 178,63 166,63 14 e0
ellipse lamp_flame 172,45,3,5 14
poly flame_tip_a 170,40 174,40 172,35 12
poly flame_tip_b 171,41 173,41 172,37 14
poly light_spill 166,63 178,63 187,71 157,71 mix:14,6@0.5
poly chair_back 234,76 241,76 241,110 234,110 6 e0
poly chair_seat 234,104 256,104 254,112 234,112 6 e0
line chair_leg 252,112 252,122 c0
line chair_leg2 238,112 238,122 c0
ellipse rug 150,126,52,7 4
ellipse rug_in 150,126,38,4 mix:4,0@0.5
poly paper_f1 96,112 104,110 106,114 98,116 14
poly paper_f2 122,124 130,122 131,126 123,128 mix:14,6@0.5
poly paper_f3 210,118 217,116 219,120 212,122 14
poly paper_f4 262,104 269,102 271,106 264,108 mix:14,6@0.5
poly paper_f5 84,124 91,123 92,127 85,128 14
dots paper_bits 138,116 176,128 246,120 110,104 c14
line web_1 0,0 26,14 c6
line web_2 0,10 22,14 c6
line web_3 0,0 22,14 c6
poly corner_shade 0,0 60,0 0,40 mix:6,0@0.5`,
    cycles: [
      {
        name: "flame",
        areas: ["flame_tip_a", "flame_tip_b"],
        colors: [12, 14],
        style: "flicker",
        ms: [400, 1200]
      },
      {
        name: "lampglow",
        areas: ["lamp_glow", "light_spill", "desk_top_lit"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      }
    ],
    overlays: [{ object: "gray_man", at: [268, 130], tall: 64 }]
  },
  chapel: {
    version: 1,
    shot: "eerie; a tiny stone chapel with a central {plinth} and a dark east door to the study; moves: nothing",
    draw: `rect wall 0,0,320,84 2
rect sky_window 132,10,56,34 0
poly shaft 138,44 184,44 214,84 108,84 mix:0,2@0.5
poly arch 132,44 132,24 146,10 174,10 188,24 188,44 0
rect win_bar_v 158,10,4,34 2
rect win_bar_h 132,26,56,3 2
line stone_a 0,14 320,14 c0
line stone_b 0,28 320,28 c0
line stone_c 0,42 320,42 c0
line stone_d 0,56 320,56 c0
line stone_e 0,70 320,70 c0
line vert_a 60,0 60,14 c0
line vert_b 150,0 150,14 c0
line vert_c 240,0 240,14 c0
line vert_d 110,14 110,28 c0
line vert_e 205,14 205,28 c0
line vert_f 295,14 295,28 c0
line vert_g 40,28 40,42 c0
line vert_h 130,28 130,42 c0
line vert_i 225,28 225,42 c0
line vert_j 85,42 85,56 c0
line vert_k 175,42 175,56 c0
line vert_l 265,42 265,56 c0
line vert_m 30,56 30,70 c0
line vert_n 120,56 120,70 c0
line vert_o 210,56 210,70 c0
line vert_p 300,56 300,70 c0
line vert_q 75,70 75,84 c0
line vert_r 165,70 165,84 c0
line vert_s 255,70 255,84 c0
rect floor_far 0,84,320,16 10
rect floor_mid 0,100,320,18 2
rect floor_near 0,118,320,18 0
line floor_l1 0,100 320,100 c0
line floor_l2 0,118 320,118 c0
line flag_a 40,100 30,136 c0
line flag_b 110,100 104,136 c0
line flag_c 180,100 184,136 c0
line flag_d 250,100 262,136 c0
line flag_e 0,126 320,126 c0
poly door_arch 252,84 252,40 262,28 292,28 302,40 302,84 0
rect door_dark 258,84,38,-0 0
rect door_in 260,44,30,40 0
line door_edge 258,84 258,42 268,32 290,32 300,44 300,84 c10
rect door_step 250,84,56,5 2
rect plinth_base 118,108,84,12 10 e0
rect plinth_base_sh 118,114,84,6 2
rect plinth_shaft 132,62,56,48 10 e0
rect plinth_shaft_lit 132,62,12,48 10
rect plinth_shaft_mid 144,62,26,48 2
rect plinth_shaft_dark 170,62,18,48 0
rect plinth_cap 124,48,72,14 10 e0
rect plinth_cap_top 124,48,72,5 10
rect plinth_cap_face 124,53,72,9 2
line slab_crack 150,53 158,44 c0
line shaft_crack 150,80 158,94 c0
line base_line 124,114 196,114 c0
dots moss 96,108 226,116 140,130 210,128 c2
poly votive 66,96 74,96 73,86 67,86 5
ellipse votive_glow 70,84,5,4 13
poly candle_body 236,104 244,104 243,92 237,92 7
line banner 24,0 24,52 c0
poly banner_cloth 18,0 30,0 28,44 24,50 20,44 2
line banner_trim 20,40 28,40 c5
poly haze 100,120 220,120 240,136 80,136 mix:0,2@0.5`,
    cycles: [],
    overlays: []
  },
  cellar: {
    version: 1,
    shot: "cellar; a dark cellar with scratched tally walls, an old {crate} in the corner and stairs going up; moves: nothing",
    draw: `rect back_wall 0,0,320,96 0
rect wall_band 0,44,320,52 1
rect floor 0,96,320,40 8
rect floor_near 0,118,320,18 0
rect stair_hole 120,18,82,80 0
rect stair_glow 128,10,66,10 14
poly stair_1 128,96 200,96 200,88 128,88 6
poly stair_2 134,80 194,80 194,73 134,73 6
poly stair_3 140,65 188,65 188,58 140,58 6
poly stair_4 146,51 182,51 182,44 146,44 6
poly stair_5 152,38 176,38 176,31 152,31 6
rect stair_side_l 118,18,10,80 6
rect stair_side_r 200,18,10,80 6
line stair_edge_l 128,96 152,18 c14
line stair_edge_r 200,96 176,18 c14
poly tally_wall_l 8,20 96,20 96,88 8,88 0 e0
poly tally_wall_r 224,24 312,24 312,88 224,88 0 e0
line tally_a 18,34 30,46 c7
line tally_b 30,34 18,46 c7
line tally_c 22,50 22,66 c7
line tally_d 36,36 40,52 c7
line tally_e 44,36 48,52 c7
line tally_f 52,36 56,52 c7
line tally_g 60,36 64,52 c7
line tally_h 50,30 66,58 c14
line tally_i 74,44 82,58 c7
line tally_j 82,44 74,58 c7
line tally_k 76,62 76,76 c7
line tally_l 236,40 244,54 c7
line tally_m 248,40 252,54 c7
line tally_n 258,40 262,54 c7
line tally_o 268,40 272,54 c7
line tally_p 256,34 274,60 c14
line tally_q 288,48 296,60 c7
line tally_r 296,48 288,60 c7
line tally_s 292,66 292,80 c7
poly crate 232,88 300,88 306,102 226,102 6 e0
poly crate_top 232,88 300,88 292,76 240,76 14 e0
poly crate_side 226,102 306,102 306,122 226,122 6
line crate_plank1 240,112 292,112 c0
line crate_plank2 244,122 288,76 c0
line crate_plank3 284,122 248,76 c0
dots crate_nails 232,92 296,92 232,118 296,118 c0
rect purse_shadow 158,116,34,5 0
line floor_crack1 20,120 90,112 c0
line floor_crack2 220,124 300,116 c0
line floor_board1 0,108 120,104 c8
line floor_board2 210,106 320,110 c8
dots dust 60,80 150,60 260,70 c8`,
    cycles: [],
    overlays: [{ object: "coin_purse", at: [163, 104] }]
  },
  attic: {
    version: 1,
    shot: "lamplight; a hot low attic under roof beams with trunks, a floor hatch, and a small red {lockbox} on a beam-end; moves: a lamp flame flickers",
    draw: `rect wall 0,0,320,136 6
rect wall_dark 0,96,320,40 0
poly roof_left 0,0 160,0 60,44 0,58 6 e0
poly roof_right 320,0 160,0 260,44 320,58 6 e0
poly roof_lit 150,2 170,2 262,45 52,45 14
poly roof_mid 60,44 260,44 320,58 0,58 6 e0
line beam1 20,20 150,4 c0
line beam2 300,20 170,4 c0
line beam3 60,44 150,14 c0
line beam4 260,44 170,14 c0
rect beam_h 0,42,320,7 6 e0
line beam_h_grain 10,45 90,45 c0
line beam_h_grain2 130,47 230,47 c0
line beam_h_grain3 250,44 310,44 c0
rect post_l 24,49,14,88 6 e0
rect post_r 282,49,14,88 6 e0
line post_l_grain 29,55 29,120 c0
line post_r_grain 289,55 289,120 c0
rect floor 0,118,320,18 6
line floor_plank1 0,124 320,124 c0
line floor_plank2 0,130 320,130 c0
rect hatch 128,120,64,14 0 e6
rect hatch_inner 132,122,56,10 8
line hatch_ring 156,127 164,127 c14
rect trunk1 30,88,72,30 6 e0
rect trunk1_lid 26,82,80,10 14 e0
line trunk1_grain 36,97 96,97 c0
line trunk1_grain2 36,106 96,106 c0
rect trunk1_lock 62,88,8,8 14 e0
rect trunk2 214,92,66,26 6 e0
rect trunk2_lid 210,87,74,9 8 e0
line trunk2_grain 220,103 274,103 c0
rect beam_end 138,64,46,10 6 e0
line beam_end_grain 142,69 180,69 c0
poly lockbox 146,52 176,52 176,64 146,64 4 e0
rect lockbox_lid 146,50,30,5 12 e0
rect lockbox_lock 157,57,8,7 14 e0
poly lockbox_open 146,52 176,52 176,64 146,64 4 e0
poly lockbox_open_lid 146,52 130,42 132,38 150,50 12 e0
rect lockbox_open_dark 150,54,22,9 0
rect lockbox_open_lock 158,57,6,6 14 e0
ellipse lamp_glow 246,74,34,26 mix:14,6@0.5
rect lamp_stand 240,96,12,22 0
rect lamp_base 232,116,28,5 0
poly lamp_shade 230,64 262,64 254,50 238,50 14 e0
line lamp_shade_edge 230,64 262,64 c0
poly flame 245,44 248,38 251,44 248,47 12
dots dust1 120,80 190,66 90,52 c14
dots dust2 160,84 230,74 70,60 c7
line cobweb1 0,58 34,46 c7
line cobweb2 0,46 24,38 c7
line cobweb3 34,46 24,38 c7`,
    cycles: [
      {
        name: "lampflicker",
        areas: ["lamp_glow", "lamp_shade"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      }
    ],
    overlays: [{ object: "cellar_key", at: [150, 128] }]
  }
};

export const endings = {
  release_crowe: {
    version: 1,
    shot: "dusk; inside the little chapel, the journal rests on the stone plinth and the gray man fades as light returns through the open door under the eclipsed sun; moves: the ghost fading in and out",
    draw: `rect wall 0,0,320,101 5
rect wall_top 0,0,320,10 1
rect floor 0,101,320,35 0
line floor_band 0,116 320,116 c5
line slab1 30,109 90,109 c5
line slab2 150,124 240,124 c5
line slab3 210,108 300,108 c5
poly window 34,24 74,24 80,48 28,48 12 e0
line win_bar_v 54,24 54,48 c0
line win_bar_h 31,36 77,36 c0
poly beam_win 36,48 72,48 96,101 20,101 mix:12,5@0.5
poly doorway 228,104 228,36 240,20 272,20 284,36 284,104 12
poly door_sky_top 228,36 240,20 272,20 284,36 284,58 228,58 1
poly door_sky_mid 228,58 284,58 284,80 228,80 5
ellipse sun 256,72,10,10 14
ellipse eclipse 258,71,8,8 0
poly door_frame_l 222,104 222,34 236,16 240,16 226,36 226,104 0
poly door_frame_r 290,104 290,34 276,16 272,16 286,36 286,104 0
line door_lintel 236,18 276,18 c0
poly beam_door 230,104 284,104 214,133 92,130 12
line mortar1 8,34 120,34 c0
line mortar2 8,66 180,66 c0
line mortar3 120,30 205,30 c0
line mortar4 150,52 224,52 c0
dots wall_pits 30,48 88,22 140,78 186,22 60,84 160,44 210,74 26,60 c1
poly plinth_base 122,118 182,118 188,129 116,129 5 e0
rect plinth_face 133,86,27,33 12
rect plinth_side 160,86,9,33 5
rect plinth_top 129,79,44,8 12 e0
rect journal 142,72,17,7 15 e0
line journal_spine 150,72 150,79 c0
ellipse ghost_head 93,50,6,7 7 e0
poly ghost_body 84,59 102,59 104,97 99,120 87,120 81,97 7 e0
poly ghost_arm_l 84,64 74,86 79,89 89,68 7 e0
poly ghost_arm_r 102,64 112,86 107,89 97,68 7 e0
line ghost_hem 86,112 100,112 c0
rect shadow 110,126,60,5 0
dots dust 200,110 240,120 150,108 128,124 c14`,
    cycles: [
      {
        name: "fade",
        areas: ["ghost_head", "ghost_body", "ghost_arm_l", "ghost_arm_r"],
        colors: [7, 5],
        style: "pingpong",
        ms: 1400
      }
    ]
  },
  keep_purse: {
    version: 1,
    shot: "cellar; a locksmith alone in the dark cellar clutching the cold coin purse as the way out is gone; moves: lamp flicker, coin glint",
    draw: `rect upper_wall 0,0,320,30 1
rect mid_wall 0,30,320,66 8
rect floor 0,96,320,40 6
line floor_edge 0,96 320,96 c0
poly dark_left 0,0 78,0 52,136 0,136 0
poly dark_right 320,0 242,0 268,136 320,136 0
poly dark_top 0,0 320,0 320,12 0,12 0
rect wall_band 60,58,200,10 1
line plank1 0,112 320,112 c0
line plank2 0,124 320,124 c0
line plank3 40,100 60,136 c0
line plank4 130,100 122,136 c0
line plank5 225,100 245,136 c0
line tally1 30,44 34,56 c7
line tally2 38,44 42,56 c7
line tally3 46,44 50,56 c7
line tally4 54,44 58,56 c7
line tally5 27,52 61,48 c7
line tally6 92,66 96,78 c7
line tally7 100,66 104,78 c7
line tally8 108,66 112,78 c7
line tally9 89,74 115,70 c7
line tally10 258,40 262,52 c7
line tally11 266,40 270,52 c7
line tally12 274,40 278,52 c7
line tally13 255,48 281,44 c7
line tally14 168,30 172,42 c7
line tally15 176,30 180,42 c7
line tally16 165,38 183,34 c7
poly crate 246,84 306,84 306,118 246,118 6 e0
poly crate_top 246,84 254,74 314,74 306,84 6 e0
line crate_slat1 246,96 306,96 c0
line crate_slat2 246,108 306,108 c0
line crate_brace 252,84 300,118 c0
line crate_brace2 300,84 252,118 c0
line cord 160,0 160,26 c0
poly lampshade 146,26 174,26 180,38 140,38 6 e0
ellipse lamp_bulb 160,40,5,4 14
ellipse glow_inner 160,52,26,14 14
ellipse glow_outer 160,64,52,22 6
poly lit_floor 96,104 224,104 246,128 74,128 14
poly lit_floor_in 116,110 204,110 216,122 104,122 6
poly stair_gone 118,54 202,54 202,96 118,96 0
line gone_edge 118,54 118,96 c8
line gone_edge2 202,54 202,96 c8
poly figure_legs 148,102 156,102 155,124 146,124 0
poly figure_legs2 166,102 174,102 176,124 167,124 0
poly figure_coat 142,58 180,58 184,104 138,104 6 e0
poly coat_shade 168,58 180,58 184,104 166,104 0
poly arm_left 142,62 130,88 138,92 150,66 6 e0
poly arm_right 180,62 200,78 194,86 174,68 6 e0
rect figure_head 152,37,18,17 6 e0
ellipse hat_brim 161,38,14,3 0
poly hat_top 151,38 155,28 168,28 172,38 0
ellipse purse 202,82,8,7 6 e0
line purse_tie 199,76 205,76 c0
dots coins 199,80 204,78 207,83 c14
dots glint 200,79 205,82 c15
line arm_hand 194,84 202,82 c6
`,
    cycles: [
      { name: "lamp_dying", areas: ["glow_inner"], colors: [14, 6], style: "flicker", ms: [600, 1800] },
      {
        name: "cold_coins",
        areas: ["glint"],
        colors: [15, 14],
        style: "pingpong",
        ms: 500,
        scatter: true
      }
    ]
  }
};

export const cover = {
  shot: "a small locksmith before a huge black house under an eclipse; eerie palette; a lit attic window with a thin gray shape; what does the house want?; moves: the eclipse pulses, windows flicker, the candle-light in the door sways, a bat crosses the dark",
  draw: `rect sky 0,120,480,175 0
rect horizon 0,255,480,40 2
rect cloud_a 30,150,96,7 2
rect cloud_b 350,138,90,6 2
ellipse corona_outer 240,183,42,42 10
ellipse corona 240,183,31,31 2
ellipse disc 240,183,22,22 0
dots sparks 150,140 330,160 380,205 105,205 c10 2
poly roof_l 58,286 100,242 142,286 2 e0
poly roof_r 338,286 380,242 422,286 2 e0
poly roof_main 98,252 240,158 382,252 2 e0
rect wing_l 68,284,64,104 2 e0
rect wing_r 348,284,64,104 2 e0
rect body 114,246,252,142 2 e0
rect chimney 288,182,17,52 2 e0
line brick_1 140,262 210,262 c0
line brick_2 262,278 344,278 c0
line brick_3 136,352 200,352 c0
line brick_4 276,336 348,336 c0
line crack_1 168,290 176,318 c0
line crack_2 318,292 310,330 c0
rect win_l 148,296,32,38 10
line win_l_v 164,296 164,334 c0
line win_l_h 148,315 180,315 c0
rect win_r 300,296,32,38 10
line win_r_v 316,296 316,334 c0
line win_r_h 300,315 332,315 c0
ellipse attic_ring 240,222,15,15 0
ellipse attic_win 240,222,12,12 10
ellipse ghost_head 240,219,3,3 7
poly ghost_body 235,224 245,224 247,234 233,234 7
rect door 222,322,34,66 0
poly door_open 226,326 250,331 250,388 226,388 6
poly light_sliver 250,331 257,335 257,388 250,388 14
poly step_1 214,388 262,388 274,402 202,402 8
poly path 204,402 276,402 336,470 144,470 10
line path_l 204,412 168,462 c2
line path_r 276,412 312,462 c2
rect ground_1 0,388,480,26 2
rect ground_2 0,414,480,28 mix:2,0@0.5
rect ground_3 0,442,480,28 0
poly trunk 34,296 47,296 52,392 27,392 0
line branch_1 40,330 16,306 c0
line branch_2 43,344 68,318 c0
line branch_3 41,312 60,296 c0
rect fence_post 408,356,9,40 0
rect fence_post_2 440,360,9,36 0
line fence_rail 400,372 462,378 c0
ellipse head 240,416,6,6 0
poly coat 232,423 248,423 252,446 228,446 0
line leg_l 235,446 231,462 c0
line leg_r 246,446 250,462 c0
line arm 247,428 262,440 c0
line pick 256,436 272,424 c0
poly pick_head 268,420 278,428 274,433 264,425 0
ellipse shadow 240,466,34,5 0
rect cleared_bottom_band 0,470,480,90 bg`,
  cycles: [
    { name: "corona", areas: ["corona_outer"], colors: [10, 2], style: "pingpong", ms: 1400 },
    {
      name: "windows",
      areas: ["win_l", "win_r", "attic_win"],
      colors: [10, 2],
      style: "flicker",
      ms: [700, 1600]
    },
    { name: "doorlight", areas: ["light_sliver"], colors: [14, 12], style: "flicker", ms: [400, 1100] }
  ],
  loops: [
    {
      name: "bat",
      at: [312, 142],
      frames: [
        ["5.5...5.5", "555555555", ".55.5.55."],
        [".........", "555555555", "5..555..5"],
        [".........", ".5.555.5.", "5..5.5..5"]
      ],
      style: "random",
      ms: 260
    }
  ],
  titleAt: "top"
};

export const boxart = {
  shot: "dwarf before the house; dusk palette; a small locksmith under an eclipsed sun, facing Morrow House; what does the house want opened?",
  titleAt: "top",
  draw: `rect sky_top 0,96,480,60 1
rect sky_mid 0,156,480,52 5
rect sky_low 0,208,480,34 12
ellipse sun_ring 240,168,46,46 14
ellipse sun_disc 240,168,34,34 0
line ray_a 240,112 240,124 c14
line ray_b 240,214 240,226 c14
line ray_c 176,168 188,168 c14
line ray_d 292,168 304,168 c14
line ray_e 196,124 205,133 c14
line ray_f 284,124 275,133 c14
line ray_g 196,212 205,203 c14
line ray_h 284,212 275,203 c14
poly far_roofs 0,232 40,232 40,222 74,222 74,232 120,232 120,226 150,226 150,232 330,232 330,224 366,224 366,232 480,232 480,242 0,242 5
rect house_body 138,182,204,150 6
rect house_side 300,182,42,150 0
poly house_roof 124,182 240,118 356,182 0
rect tower 214,112,52,78 6
poly tower_roof 202,112 240,98 278,112 0
line tower_edge 266,112 266,190 c0
rect door 226,272,28,60 0
ellipse door_arch 240,272,14,10 0
rect win_l 162,214,20,24 0
rect win_r 268,214,20,24 0
rect win_t 232,140,16,18 12
rect win_l2 162,272,18,20 0
rect win_r2 268,272,18,20 0
line brick_a 146,240 292,240 c0
line brick_b 146,258 292,258 c0
line brick_c 300,222 342,222 c0
line brick_d 300,262 342,262 c0
line brick_e 300,300 342,300 c0
dots brick_marks 180,232 236,232 300,248 200,268 260,268 c0
line roof_grain_a 170,166 230,132 c6
line roof_grain_b 250,130 312,166 c6
rect step_l 218,332,22,6 8
rect step_r 240,332,22,6 8
rect step 214,338,52,6 8
rect ground_far 0,330,480,16 5
rect ground_near 0,346,480,54 0
poly path 232,338 248,338 268,400 212,400 12
line path_edge_l 232,338 212,400 c0
line path_edge_r 248,338 268,400 c0
poly fig_shadow 322,384 420,384 396,392 336,392 0
ellipse fig_head 372,318,7,8 0
poly fig_body 362,328 382,328 385,360 359,360 0
poly fig_leg_l 361,360 371,360 369,384 358,384 0
poly fig_leg_r 373,360 383,360 388,384 377,384 0
poly fig_arm 380,332 392,348 386,352 376,336 0
rect fig_case 388,348,12,10 6 e0
line fig_case_handle 390,348 398,348 c0
line fig_rim 362,330 360,358 c7
line house_rim 138,182 240,118 c12
dots birds 120,150 150,132 330,140 c0`
};

// The colour the cover and the box art stand on, as the world states it (BRIEF.md §7); a world that states none has none: the game measures it from the rooms.
export const bg = 6;
