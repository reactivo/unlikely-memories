// Pictures for "The Week of Rain" (shared by the world's languages): one per room (8) and one per ending (2), as the world's AI drew them in the short notation
// (BRIEF.md §7); the poster of its page (cover) and its box art. Written by tools/world.mjs add from the hand-in.

export default {
  ref_hut: {
    version: 1,
    shot: "lamplight; a damp little referee's hut interior with the north door shut and rain on the window; {hut door}, swollen and rust-pitted, with the way north beyond it; a bench, a hook and a shelf; moves: rain ropes down the window; the lamp gutters",
    draw: `rect wall 0,0,320,96 fade:6,0/160,0/160,136
rect floor 0,96,320,40 mix:6,0@0.55 e0
rect back_shadow 190,8,130,88 fade:,0/250,20/320,110
poly floor_boards 0,126 320,112 320,136 0,136 mix:6,0@0.35
line floor_join_1 12,126 312,114 c0
line floor_join_2 36,136 322,124 c8
rect window_hole 26,34,78,46 1
rect window_glass 31,39,68,36 fade:1,9/65,39/65,75
line rain_1 43,41 40,73 c7
line rain_2 58,40 55,74 c11
line rain_3 73,42 70,72 c7
line rain_4 88,41 85,73 c9
rect window_frame 24,32,82,50 mix:6,0@0.25 e0
line window_mid 65,32 65,82 c0
line window_cross 24,57 106,57 c0
dots pane_glints 40,43 78,45 54,51 91,47 c15
rect hut_door 128,30,74,78 mix:6,0@0.45 e0
poly hut_door_left_edge 128,30 140,28 140,108 128,108 mix:,0@0.45
line hut_door_plank_1 150,32 150,106 c0
line hut_door_plank_2 172,32 172,106 c0
rect hut_door_frame_top 122,24,86,8 6 e0
rect hut_door_frame_left 122,24,8,86 6 e0
rect hut_door_frame_right 200,24,8,86 6 e0
ellipse hut_door_peephole 165,58,5,4 0 e0
dots hut_door_rust 158,52 169,63 174,55 153,61 166,49 c4
dots hut_door_rust_2 160,57 171,59 163,62 175,52 c6
line hut_door_handle 184,78 192,78 c14
poly hut_door_open_dark 132,30 202,30 202,108 132,108 0
poly hut_door_open_swung 132,30 96,44 96,116 132,108 6 e0
line hut_door_open_swing 112,50 112,108 c0
line hut_door_open_plank 120,39 104,104 c8
rect bench_seat 30,100,120,10 6 e0
poly bench_leg_l 38,110 48,110 44,132 34,132 0
poly bench_leg_r 122,110 132,110 136,132 126,132 0
line bench_front 30,101 150,101 c12
rect shelf 226,36,72,7 6 e0
line shelf_under 226,43 298,43 c0
poly shelf_bracket_l 236,43 244,43 236,55 0
poly shelf_bracket_r 278,43 286,43 286,55 0
line hook_stem 263,18 263,30 c0
line hook_curve 263,30 273,30 273,38 c0
line lamp_cord 238,0 238,22 c0
ellipse lamp_shade 238,25,18,7 6 e0
ellipse lamp_bulb 238,33,7,6 14 e0
ellipse lamp_glow 238,33,26,14 mix:,14@0.35
ellipse lamp_glow_2 238,34,46,24 mix:,14@0.14
dots ceiling_damp 54,15 133,13 219,16 296,22 c8
rect wall_water_1 12,82,12,26 mix:,0@0.35
rect wall_water_2 110,88,9,22 mix:,0@0.3
rect wall_water_3 214,80,12,30 mix:,0@0.35
dots drips 18,88 20,101 116,93 118,108 221,86 223,102 c7
ellipse floor_puddle 262,122,38,7 mix:,9@0.35
ellipse floor_puddle_2 76,124,26,5 mix:,1@0.5
dots puddle_glints 248,120 274,124 66,123 258,125 c11
poly coat_hem 228,62 250,62 252,98 226,98 mix:1,0@0.45 e0
rect coat_hook_peg 236,50,8,5 6 e0
ellipse coat_shoulders 239,64,13,6 mix:1,0@0.35
dots mildew 44,22 183,19 208,92 138,96 82,28 c8
line ceiling_beam 0,12 320,8 c6
line ceiling_beam_edge 0,15 320,11 c0`,
    cycles: [
      {
        name: "lamp_gutters",
        areas: ["lamp_bulb", "lamp_shade"],
        colors: [14, 12],
        style: "flicker",
        ms: [500, 1500]
      }
    ],
    loops: [],
    overlays: [
      { object: "crowbar", at: [118, 88] },
      { object: "whistle", at: [58, 88] },
      { object: "cloth", at: [246, 22] },
      { object: "old_notebook", at: [262, 22] }
    ]
  },
  clubhouse: {
    version: 1,
    shot: "fog; a long low clubhouse under rain with a wet painted gate to the pitch; {painted gate} {bar} {notice board} {old programme}; moves: groundskeeper",
    draw: `rect wall 0,0,320,82 fade:8,0/300,18/40,74
rect floor 0,82,320,54 fade:7,0/160,82/160,136
rect ceiling 0,0,320,10 0
line beam_l 0,22 320,14 c0
line beam_r 0,40 320,32 c8
rect back_panel 112,16,96,66 mix:8,0@0.35 e0
poly gate_frame 128,20 196,20 196,84 128,84 8 e0
rect painted_gate 134,26,60,56 mix:7,8@0.25 e0
rect painted_gate_left 139,28,10,52 mix:7,8@0.35
rect painted_gate_mid 152,28,10,52 mix:7,8@0.2
rect painted_gate_right 165,28,10,52 mix:7,8@0.4
line painted_gate_brace 136,30 192,76 c0
line painted_gate_brace2 192,30 136,76 c0
line painted_gate_plank_gap1 150,27 150,82 c8
line painted_gate_plank_gap2 163,27 163,82 c8
line painted_gate_plank_gap3 176,27 176,82 c8
dots painted_gate_glint 143,33 146,33 171,58 c15
rect painted_gate_open_hole 134,26,60,56 0
poly painted_gate_open_leaf 104,30 134,26 134,82 114,86 7 e0
line painted_gate_open_leaf_brace 108,40 132,34 c0
line painted_gate_open_leaf_brace2 110,72 132,66 c0
rect puddle_gate 128,86,64,8 mix:,0@0.55
dots wet_floor 118,94 142,101 188,96 214,108 c7
rect board_shadow 14,70,92,8 mix:,0@0.6
rect notice_board 18,28,78,44 6 e0
rect board_paper1 26,36,14,16 7
rect board_paper2 47,34,13,20 15
rect board_paper3 66,40,12,15 8
rect board_paper4 32,56,18,7 7
rect board_paper5 58,58,22,6 8
dots board_pins 33,38 53,36 72,42 c0
rect bar_back 238,38,74,36 6 e0
rect bar_shelf 244,48,62,4 8
rect bottle1 250,36,5,12 7
rect bottle2 263,34,5,14 8
rect bottle3 276,37,5,11 7
rect bar_top 216,78,100,10 fade:8,0/316,78/216,88
rect bar_front 222,88,88,32 mix:6,0@0.55 e0
rect bar_shadow 214,116,104,8 mix:,0@0.65
line tap1 246,66 246,78 c15
line tap2 270,64 270,78 c15
line tap3 294,66 294,78 c15
ellipse tap_knob1 246,63,4,3 15
ellipse tap_knob2 270,61,4,3 15
ellipse tap_knob3 294,63,4,3 15
line lamp_cord 268,10 268,32 c0
poly lamp_shade 248,32 288,32 279,45 257,45 14 e0
ellipse lamp_glow_far 268,52,42,16 mix:,14@0.18
ellipse lamp_glow_mid 268,52,26,11 mix:,14@0.3
ellipse lamp_pool 268,88,56,10 mix:,14@0.32
ellipse lamp_core 268,46,12,5 15
rect stool1 156,102,16,7 8 e0
rect stool1_leg 161,109,5,18 8
rect stool2 84,108,15,6 8 e0
rect stool2_leg 89,114,5,13 8
poly coat_wet 28,86 44,80 52,124 22,124 8 e0
line coat_hem 24,116 50,116 c0
poly bench_left 12,124 92,118 104,132 8,132 6 e0
dots rain_window 238,20 252,14 286,21 306,16 c11
rect east_door 298,52,22,34 mix:8,0@0.35 e0
rect west_door 0,50,20,36 mix:8,0@0.4 e0
line gate_threshold 130,84 194,84 c0`,
    cycles: [],
    loops: [],
    overlays: [{ object: "old_programme", at: [158, 94] }, { object: "groundskeeper", at: [205, 118], tall: 62 }]
  },
  groundskeeper_shed: {
    version: 1,
    shot: "fog; a corrugated groundskeeper's shed of tools, rope and old paint, dripping in one corner in the rain, the groundskeeper inside; {oil can}, {groundskeeper}, {exit west}; moves: the drip falls",
    draw: `rect sky 0,0,320,136 8
rect backwall 0,20,320,90 fade:7,8/160,20/160,110
rect floor 0,100,320,36 fade:8,0/160,100/160,136
line roofedge 0,22 320,22 c0
poly roofl 0,22 60,4 60,22 6 e0
rect wallpanel 30,30,260,70 mix:,0@0.2
line corrugation 50,30 50,100 c0
line corrugation2 90,30 90,100 c0
line corrugation3 130,30 130,100 c0
line corrugation4 170,30 170,100 c0
line corrugation5 210,30 210,100 c0
line corrugation6 250,30 250,100 c0
rect doorway 0,40,34,70 0
poly dooropen 0,40 34,40 30,110 0,110 0
rect shelf 200,55,90,8 6 e0
rect paintpot1 210,42,12,13 12 e0
rect paintpot2 232,45,11,10 9 e0
rect paintpot3 252,40,10,15 4 e0
line ropehang 150,30 152,62 c6
line ropehang2 158,30 156,58 c6
ellipse ropecoil 154,66,8,5 mix:6,0@0.5 e0
rect toolboard 60,48,80,30 6 e0
line tool1 72,52 72,72 c0
poly toolhead1 66,48 78,48 72,56 0
line tool2 92,52 92,74 c0
poly toolhead2 88,74 96,74 92,66 0
line tool3 112,52 120,70 c0
ellipse toolhead3 121,71,4,3 7 e0
line tool4 132,52 132,70 c0
poly toolhead4 128,52 136,52 132,60 0
rect workbench 40,88,120,10 6 e0
line benchleg1 46,98 46,116 c0
line benchleg2 152,98 152,116 c0
rect vice 52,78,18,10 8 e0
rect crate 236,92,56,26 6 e0
line cratex 236,105 292,105 c0
line cratey 264,92 264,118 c0
ellipse puddle 268,126,34,5 mix:7,8@0.4
rect driphole 268,22,8,4 0
line drip 272,40 272,52 c7
dots rain 20,10 90,6 150,14 210,4 280,12 40,30 300,26 c7
dots rain2 120,26 240,32 180,12 60,16 c9
rect doorlight 0,40,4,70 mix:,15@0.25
rect lampglow 150,24,20,6 mix:,15@0.3
ellipse lamphang 160,22,4,3 15
poly keptout 0,0 0,0 0,0 0
line westarrow 8,74 26,74 c7
line westarrow2 8,78 22,78 c8`,
    cycles: [{ name: "drip", areas: ["drip"], style: "scroll", dir: "down", ms: 90 }],
    loops: [],
    overlays: [{ object: "oil_can", at: [96, 76] }, { object: "groundskeeper", at: [180, 124], tall: 58 }]
  },
  tea_room: {
    version: 1,
    shot: "fog; a rain-leaking tea room with a catching bucket; {team sheet} on the counter, {club secretary} tapping beside it; {bucket}; moves: the drip falls, rain streaks the window",
    draw: `rect wall 0,0,320,84 fade:7,0/160,6/160,84
rect floor 0,84,320,52 fade:8,0/160,90/160,136
poly roof_l 0,0 320,0 320,14 0,22 8 e0
line beam_a 0,18 320,10 c0
poly roof_hole 138,8 168,6 172,12 140,13 0
rect window 18,26,56,40 1 e0
line window_frame_v 46,26 46,66 c7
line window_frame_h 18,46 74,46 c7
line rain_a 26,30 23,44 c9
line rain_b 38,32 35,46 c9
line rain_c 54,30 51,44 c9
line rain_d 64,34 61,48 c9
rect table_a 26,78,64,6 6 e0
line table_a_leg1 32,84 30,116 c0
line table_a_leg2 84,84 86,116 c0
poly chair_a 12,96 26,96 24,104 14,104 8 e0
rect table_b 108,86,56,6 6 e0
line table_b_leg1 114,92 112,120 c0
line table_b_leg2 158,92 160,120 c0
ellipse cup_a 40,74,4,2 15 e0
ellipse cup_b 118,82,4,2 15 e0
rect counter 226,66,94,12 6 e0
rect counter_front 226,78,94,42 fade:6,0/226,78/226,120
line counter_edge 226,66 320,66 c14
ellipse cup_stack 292,62,7,3 15 e0
ellipse cup_stack2 292,57,6,3 15 e0
ellipse cup_stack3 292,52,5,3 15 e0
rect team_sheet 244,58,20,9 15 e0
line sheet_line1 247,61 261,61 c8
line sheet_line2 247,64 258,64 c8
poly secretary_body 258,70 276,70 280,102 254,102 6 e0
poly secretary_arm 254,74 246,88 250,91 258,78 6 e0
line secretary_arm2 276,74 284,88 c6
ellipse secretary_head 267,54,8,9 12 e0
poly secretary_hair 259,50 275,50 273,44 261,44 0
line pen 284,88 292,80 c14
line secretary_leg1 260,102 259,122 c0
line secretary_leg2 274,102 276,122 c0
rect bucket 138,108,30,16 7 e0
poly bucket_rim 134,104 172,104 168,110 138,110 8 e0
ellipse bucket_water 153,105,14,2 9
line drip 151,20 151,40 c11
poly puddle 120,124 190,124 200,130 112,130 mix:9,0@0.6
dots far_drips 151,48 151,66 151,84 c9
rect doorway 300,30,20,54 fade:8,0/300,30/300,84
line exit_lintel 296,28 320,26 c0
dots wall_damp 96,30 210,44 60,60 236,24 c8
ellipse lamp_glow 160,4,60,8 mix:,14@0.25
dots light_motes 150,30 168,44 142,52 c7`,
    cycles: [
      { name: "drip_fall", areas: ["drip"], style: "scroll", ms: 110, dir: "down" },
      {
        name: "window_rain",
        areas: ["rain_a", "rain_b", "rain_c", "rain_d"],
        style: "scroll",
        ms: 140,
        dir: "down"
      }
    ],
    loops: [],
    overlays: []
  },
  pitch: {
    version: 1,
    shot: "fog; an empty waterlogged football pitch under a grey sky, the floodlight pole's long shadow across brown water and a faint memorial far north; {floodlight pole}, {memorial corner} via {floodlight pole}; moves: the rain falls and puddle-glints shiver",
    draw: `rect sky 0,0,320,72 fade:8,15/160,0/160,72
poly stands 0,50 40,50 40,46 96,46 96,51 150,51 150,47 205,47 205,52 262,52 262,48 320,48 320,66 0,66 mix:8,0@0.5
line mem_v 234,53 234,61 c7
line mem_h 230,56 238,56 c7
dots mem_stones 222,62 246,62 228,61 242,61 c7
line goal_post_l 30,52 30,63 c7
line goal_post_r 66,52 66,63 c7
line goal_bar 30,52 66,52 c7
line goal_net_l 34,54 34,62 c8
line goal_net_r 62,54 62,62 c8
rect pitch 0,66,320,70 fade:7,8/160,66/160,136
line touch_far 0,74 320,71 c7
ellipse pitch_circle 160,104,46,9 mix:,7@0.35
line halfway 160,74 160,133 c7
poly floodlight_pole_shadow 158,68 166,68 214,136 148,136 mix:,0@0.55
rect floodlight_pole 157,16,5,52 0
rect floodlight_pole_head 136,10,47,7 0
rect floodlight_lamp_a 141,12,8,3 8
rect floodlight_lamp_b 154,12,8,3 8
rect floodlight_lamp_c 167,12,8,3 8
rect floodlight_lamp_d 177,12,4,3 8
ellipse pud_left 66,101,36,6 mix:8,0@0.55
ellipse pud_right 252,113,32,6 mix:8,0@0.55
ellipse pud_mid 128,88,22,4 mix:8,0@0.4
ellipse pud_low 190,126,44,5 mix:8,0@0.6
line glint_a 46,100 58,99 c15
line glint_b 74,102 84,102 c15
line glint_c 240,112 252,111 c15
line glint_d 262,114 274,114 c15
line glint_e 122,87 132,87 c15
line glint_f 176,125 190,124 c15
line glint_g 202,127 214,127 c15
dots mud_a 30,118 90,124 120,110 210,96 260,92 300,120 140,122 c8
dots mud_b 52,88 108,78 236,80 288,84 160,133 36,133 c8
line rain_1 60,10 56,26 c7
line rain_2 96,4 92,20 c7
line rain_3 130,16 126,32 c7
line rain_4 168,6 164,22 c7
line rain_5 205,14 201,30 c7
line rain_6 240,2 236,18 c7
line rain_7 276,12 272,28 c7
line rain_8 306,20 302,36 c7
line rain_9 78,34 74,50 c7
line rain_10 146,36 142,52 c7
line rain_11 222,32 218,48 c7
line rain_12 292,40 288,56 c7
line rain_13 40,44 36,60 c7
line rain_14 112,52 108,68 c7
line rain_15 188,48 184,64 c7
line rain_16 256,54 252,70 c7`,
    cycles: [
      {
        name: "rain",
        areas: [
          "rain_1",
          "rain_2",
          "rain_3",
          "rain_4",
          "rain_5",
          "rain_6",
          "rain_7",
          "rain_8",
          "rain_9",
          "rain_10",
          "rain_11",
          "rain_12",
          "rain_13",
          "rain_14",
          "rain_15",
          "rain_16"
        ],
        style: "scroll",
        ms: 55,
        dir: "down"
      },
      {
        name: "glints",
        areas: ["glint_a", "glint_b", "glint_c", "glint_d", "glint_e", "glint_f", "glint_g"],
        colors: [15, 7, 9],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: [],
    overlays: [{ object: "groundskeeper", at: [212, 128], tall: 38 }]
  },
  changing_room: {
    version: 1,
    shot: "fog; a dripping football changing room under grey lamplight, benches, a dark long mirror, kit on pegs, boots in a row, the {stand door} west; moves: drips fall from the kit",
    draw: `rect ceiling 0,0,320,20 8
rect wall 0,20,320,76 fade:7,8/160,22/160,96
rect floor 0,96,320,40 fade:8,0/160,96/160,136
line cord 160,0 160,16 c0
poly shade 148,16 172,16 178,26 142,26 6 e0
ellipse glow_lamp 160,27,14,5 mix:,14@0.4
dots lamp_glow 140,32 182,34 152,30 170,31 c14
rect mirror 176,30,108,48 mix:0,8@0.55 e7
line mirror_sheen 186,38 214,32 c7
dots mirror_glint 236,52 244,44 c15
line peg_rail 30,34 150,34 c0
poly kit_green 44,36 58,36 62,66 40,66 2 e0
poly kit_red 78,36 92,36 96,64 74,64 12 e0
poly kit_white 112,36 126,36 130,66 108,66 mix:15,8@0.4 e0
line peg_1 51,34 51,38 c0
line peg_2 85,34 85,38 c0
line peg_3 119,34 119,38 c0
line kit_green_fold 46,48 56,48 c0
line kit_red_fold 80,48 90,48 c0
line kit_white_fold 114,48 124,48 c0
rect bench_far 120,74,160,10 6 e0
rect bench_far_leg_a 128,84,8,14 0
rect bench_far_leg_b 264,84,8,14 0
rect bench_near 30,96,200,14 6 e0
rect bench_near_leg_a 44,110,10,18 0
rect bench_near_leg_b 196,110,10,18 0
poly bench_near_top 30,96 230,96 236,102 24,102 6 e0
poly boot_a 40,122 52,122 54,128 38,128 0
poly boot_b 66,122 78,122 80,128 64,128 0
poly boot_c 92,122 104,122 106,128 90,128 0
poly boot_d 118,122 130,122 132,128 116,128 0
poly boot_e 144,122 156,122 158,128 142,128 0
ellipse puddle 250,124,46,6 mix:1,8@0.6
line puddle_glint 226,123 262,122 c9
rect stand_door 26,30,42,68 6 e0
line door_plank_1 40,32 40,96 c0
line door_plank_2 54,32 54,96 c0
poly door_handle 60,64 63,64 63,68 60,68 14
rect stand_door_open 26,30,42,68 0
poly stand_door_open_leaf 26,30 12,44 12,108 26,98 6 e0
line open_edge 26,30 26,98 c14
dots drip_a 50,74 50,74 c10
dots drip_b 84,72 84,72 c10
dots drip_c 118,74 118,74 c10
ellipse lamp_pool 160,128,90,8 mix:,14@0.25`,
    cycles: [
      { name: "kit_drips", areas: ["drip_a", "drip_b", "drip_c"], style: "scroll", dir: "down", ms: 220 }
    ],
    loops: [],
    overlays: []
  },
  memorial_corner: {
    version: 1,
    shot: "fog; a small memorial stone under a bare tree beyond the touchline, rain falling on the old ground; {memorial stone}, {tree}; moves: rain",
    draw: `rect sky 0,0,320,92 fade:8,15/0,0/0,82
poly stand 18,56 302,56 302,76 18,76 8
poly roof 10,56 310,56 296,46 24,46 0
rect stand_gap 60,62,14,10 15
rect stand_gap2 150,62,14,10 15
rect stand_gap3 240,62,14,10 15
line roof_edge 10,56 310,56 c0
poly far_trees 0,58 40,50 74,58 118,52 160,58 210,51 260,58 320,53 320,60 0,60 mix:8,0@0.6
rect ground 0,74,320,62 fade:7,0/0,74/0,136
line far_touch 0,88 320,84 c7
rect touch_band 0,84,320,3 mix:15,7@0.4
line post_a 52,66 52,80 c0
line post_b 116,64 116,80 c0
line post_c 180,64 180,80 c0
line post_d 244,64 244,80 c0
line fence_rail 0,72 320,70 c8
poly post_left 0,74 10,74 10,110 0,110 0
poly post_right 310,74 320,74 320,110 310,110 0
line touchline 0,110 320,102 c15
line touchline_soft 0,112 320,104 c8
ellipse puddle 78,124,34,4 mix:7,15@0.5
dots puddle_glint 66,123 84,122 99,124 c15
ellipse stone_shadow 122,129,26,3 mix:,0@0.7
poly memorial_stone 110,104 134,104 138,128 106,128 7 e0
poly stone_top 110,104 134,104 131,98 113,98 15 e0
poly stone_face 114,110 130,110 132,124 112,124 mix:7,15@0.35
line stone_crack 122,112 124,118 121,122 c0
dots grass_thin 96,126 104,124 142,127 152,125 60,128 190,126 c7
line tuft_a 88,128 90,122 c7
line tuft_b 94,128 96,123 c7
line tuft_c 146,129 148,123 c7
line tuft_d 158,127 160,122 c7
line tuft_e 205,128 207,123 c7
poly trunk 196,36 205,36 208,98 193,98 0
poly trunk_lit 196,36 199,36 197,98 193,98 mix:8,0@0.2
line branch_a 200,44 176,26 c0
line branch_b 201,42 224,22 c0
line branch_c 200,56 172,44 c0
line branch_d 201,54 230,42 c0
line branch_e 200,68 178,58 c0
line branch_f 201,66 222,56 c0
line branch_g 199,34 190,18 c0
line branch_h 202,33 212,16 c0
line branch_a2 176,26 166,20 c0
line branch_b2 224,22 236,16 c0
line branch_g2 190,18 182,10 c0
line branch_h2 212,16 222,8 c0
dots rain_a 40,10 96,30 150,8 214,26 278,12 c7
dots rain_b 20,44 74,52 132,40 190,50 250,42 306,46 c7
dots rain_c 58,66 118,74 178,62 238,70 292,64 c7
line rainline_a 52,18 48,30 c7
line rainline_b 108,8 104,20 c7
line rainline_c 164,34 160,46 c7
line rainline_d 220,16 216,28 c7
line rainline_e 276,36 272,48 c7
line rainline_f 34,52 30,64 c7
line rainline_g 140,56 136,68 c7
line rainline_h 252,54 248,66 c7
ellipse pool_light 200,99,60,3 mix:,15@0.25
dots stone_moss 114,126 130,127 120,124 c8`,
    cycles: [
      {
        name: "rain",
        areas: [
          "rain_a",
          "rain_b",
          "rain_c",
          "rainline_a",
          "rainline_b",
          "rainline_c",
          "rainline_d",
          "rainline_e",
          "rainline_f",
          "rainline_g",
          "rainline_h"
        ],
        style: "scroll",
        dir: "down",
        ms: 70
      }
    ],
    loops: [],
    overlays: []
  },
  old_stand: {
    version: 1,
    shot: "fog; a rain-sodden old football stand with empty seats under a leaning roof and one framed photograph on the far wall; {team photograph}; moves: rain",
    draw: `rect sky 0,0,320,46 fade:8,7/160,0/160,46
rect far_ground 0,46,320,30 mix:8,0@0.4
rect wall 0,30,320,52 fade:7,8/160,30/160,82
poly roof 0,0 320,0 320,26 0,40 8
poly roof_edge 0,40 320,26 320,32 0,46 mix:8,0@0.5
line roof_beam 20,38 300,25 c0
line roof_beam2 30,31 295,19 c0
rect back_wall 40,44,240,40 9 e0
rect back_wall_shade 40,44,240,40 mix:8,0@0.35
poly paint_flake1 70,52 82,50 84,66 72,68 mix:15,7@0.5
poly paint_flake2 150,56 160,54 162,70 152,72 mix:15,7@0.5
poly paint_flake3 225,50 236,49 238,64 227,66 mix:15,7@0.5
rect seat_row 30,88,260,10 6
rect seat_back 28,76,264,8 mix:6,0@0.3 e0
rect seat1 44,84,26,12 6 e0
rect seat2 86,84,26,12 6 e0
rect seat3 128,84,26,12 6 e0
rect seat4 170,84,26,12 6 e0
rect seat5 212,84,26,12 6 e0
rect seat6 248,84,16,12 6 e0
rect seat_shadow 28,96,264,4 mix:,0@0.7
rect floor 0,98,320,38 fade:8,0/160,98/160,136
ellipse puddle1 90,116,44,5 mix:9,7@0.5
ellipse puddle2 225,124,34,4 mix:9,7@0.5
ellipse puddle3 160,108,20,3 mix:11,7@0.5
line puddle_glint1 66,114 96,113 c11
line puddle_glint2 210,123 240,122 c11
rect exit_dark 268,52,40,50 0
rect exit_frame 264,48,6,56 6
rect exit_frame2 308,48,6,56 6
rect exit_lintel 264,44,50,6 6
rect exit_step 268,102,40,4 mix:6,0@0.4
line drip1 60,46 60,58 c7
line drip2 140,43 140,53 c7
line drip3 230,39 230,52 c7
line drip4 285,36 285,47 c7
rect stand_post_l 12,40,8,70 mix:6,0@0.4 e0
rect stand_post_r 300,28,8,80 mix:6,0@0.4 e0
line seat_edge 30,77 292,77 c0
dots wall_stains 110,60 190,64 250,58 90,72 200,74 c8
line rain1 30,0 24,44 c7
line rain2 78,0 72,44 c7
line rain3 126,0 120,44 c7
line rain4 174,0 168,44 c7
line rain5 222,0 216,44 c7
line rain6 270,0 264,44 c7
line rain7 312,0 306,44 c7
line rain8 54,10 48,52 c9
line rain9 150,8 144,52 c9
line rain10 246,8 240,52 c9`,
    cycles: [
      {
        name: "rain",
        areas: ["rain1", "rain2", "rain3", "rain4", "rain5", "rain6", "rain7", "rain8", "rain9", "rain10"],
        style: "scroll",
        dir: "down",
        ms: 60
      }
    ],
    loops: [],
    overlays: [{ object: "team_photograph", at: [146, 52] }]
  }
};

export const endings = {
  sign_sheet: {
    version: 1,
    shot: "lamplight; a referee signs the cup-final sheet in a leaking tea room while rain keeps falling; moves: rain",
    draw: `rect back_wall 0,0,320,96 fade:6,0/170,8/170,96
rect floor 0,96,320,40 fade:6,0/160,96/160,136
rect window 18,18,74,52 1
rect window_far 24,24,62,40 fade:1,9/24,24/86,64
line window_frame_v 55,18 55,70 c0
line window_frame_h 18,44 92,44 c0
line roof_hole 128,0 150,0 145,8 133,8 c0
dots far_rain 30,28 44,36 66,25 78,52 36,55 c9
rect lamp_cord 158,0,4,22 0
ellipse lamp_shade 160,28,20,8 14
dots lamp_glow 160,36 150,40 170,40 140,48 180,48 132,56 188,56 c14
ellipse lamp_pool 160,76,92,26 mix:,14@0.18
rect memorial_dark 0,58,34,42 mix:1,0@0.55
poly secretary_body 46,58 72,58 78,96 40,96 6
poly secretary_head 52,38 66,38 69,55 49,55 6 e0
poly secretary_arm 66,64 86,76 82,84 62,72 6
rect table 92,82,176,12 6 e0
rect table_leg_l 104,94,10,34 0
rect table_leg_r 244,94,10,34 0
rect sheet 132,80,72,14 15 e0
line sheet_rule1 142,85 190,85 c8
line sheet_rule2 142,90 178,90 c8
poly referee_torso 214,52 258,52 268,112 204,112 6 e0
poly referee_head 224,26 246,26 250,49 220,49 6 e0
poly referee_arm 218,58 176,72 170,83 214,74 6
poly referee_hand 162,72 180,73 176,85 158,83 15
line pen 168,72 146,82 c0
dots pen_glint 146,82 150,80 c15
poly referee_leg_l 218,110 234,110 230,132 210,132 0
poly referee_leg_r 240,110 256,110 262,132 242,132 0
ellipse cup_stack_1 106,73,9,4 15
rect cup_stack_1b 98,69,16,5 7
ellipse cup_stack_2 116,66,7,3 15
rect bucket 150,110,42,18 8 e0
ellipse bucket_rim 171,110,21,5 7
ellipse bucket_water 171,111,16,3 3
line drip_from_hole 139,8 139,22 c9
line drip_fall 139,38 139,58 c11
line bucket_drip 171,52 171,108 c9
ellipse splash 171,108,7,2 11
dots rain_a 28,6 72,4 118,10 238,12 286,6 c9
line rain_1 34,12 31,26 c9
line rain_2 78,10 75,24 c9
line rain_3 124,16 121,30 c9
line rain_4 246,14 243,28 c9
line rain_5 292,12 289,26 c9
line rain_6 50,34 47,48 c11
line rain_7 96,30 93,44 c11
line rain_8 214,24 211,38 c11
line rain_9 270,32 267,46 c11
line rain_10 146,30 143,44 c11
poly chair_secretary 34,92 78,92 84,104 28,104 0
dots coat_button 232,70 232,84 c14
line sleeve_light 214,58 184,71 c14`,
    cycles: [
      {
        name: "rain",
        areas: [
          "rain_a",
          "rain_1",
          "rain_2",
          "rain_3",
          "rain_4",
          "rain_5",
          "rain_6",
          "rain_7",
          "rain_8",
          "rain_9",
          "rain_10",
          "drip_from_hole",
          "drip_fall",
          "bucket_drip"
        ],
        style: "scroll",
        dir: "down",
        ms: 70
      }
    ]
  },
  blow_whistle: {
    version: 1,
    shot: "fog; a lone referee stands on the flooded touchline of an empty ground as the rain falls, whistle still in hand, the match stopped; moves: rain falling",
    draw: `rect sky 0,0,320,64 fade:7,8/0,0/0,64
rect far_stand 0,52,320,20 mix:8,0@0.5
dots stand_posts 30,46 80,46 130,46 180,46 230,46 280,46 c0
rect stand_roof 0,44,320,6 0
poly goal_far 150,52 172,52 172,40 150,40 mix:8,7@0.3 e0
rect pitch 0,64,320,72 fade:8,7/0,64/0,136
line halfway 0,100 320,100 c7
line box_left 20,74 78,74 c7
line box_left_2 20,74 20,126 c7
line box_left_3 78,74 78,126 c7
line box_right 300,74 242,74 c7
line box_right_2 300,74 300,126 c7
line box_right_3 242,74 242,126 c7
line floodpole 42,10 42,96 c0
rect floodhead 26,6,32,8 8 e0
dots floodlamps 30,9 38,9 46,9 52,9 c7
line floodpole_base 32,96 52,96 c0
poly gk_body 118,84 124,84 125,98 117,98 mix:8,0@0.6
ellipse gk_head 121,80,3,3 0
line gk_leg1 119,98 117,108 c0
line gk_leg2 123,98 125,108 c0
line water_glint1 92,114 118,114 c7
line water_glint2 176,88 204,88 c7
line water_glint3 236,120 262,120 c7
line water_glint4 130,130 158,130 c7
poly ref_shadow 148,126 226,126 214,132 158,132 mix:0,8@0.6
poly ref_legs 168,102 178,102 180,124 170,124 0
poly ref_leg2 188,102 198,102 196,124 186,124 0
poly ref_body 162,58 202,58 204,104 160,104 0
rect ref_shirt_stripe 168,66,28,5 mix:7,8@0.5
line arm_left 164,62 148,92 c0
line arm_right 200,62 214,90 c0
dots ref_hand_whistle 212,94 216,97 c7
ellipse ref_head 182,44,9,10 0
poly ref_cap 172,40 192,40 188,34 176,34 0
line ref_edge 163,60 161,102 c7
line ref_edge2 201,62 203,102 c7
line rain_a 20,0 14,26 c9
line rain_b 60,10 54,36 c8
line rain_c 100,4 94,30 c9
line rain_d 140,14 134,40 c8
line rain_e 180,2 174,28 c9
line rain_f 220,12 214,38 c8
line rain_g 260,4 254,30 c9
line rain_h 300,16 294,42 c8
line rain_i 40,40 34,66 c8
line rain_j 120,44 114,70 c9
line rain_k 200,42 194,68 c8
line rain_l 280,46 274,72 c9
line rain_m 80,84 74,110 c8
line rain_n 240,88 234,114 c8
line touchline_near 0,128 320,128 c7`,
    cycles: [
      {
        name: "rain",
        areas: [
          "rain_a",
          "rain_b",
          "rain_c",
          "rain_d",
          "rain_e",
          "rain_f",
          "rain_g",
          "rain_h",
          "rain_i",
          "rain_j",
          "rain_k",
          "rain_l",
          "rain_m",
          "rain_n"
        ],
        style: "scroll",
        dir: "down",
        ms: 70
      }
    ]
  }
};

export const cover = {
  shot: "the dwarf; storm palette; a small lone referee with a whistle under a huge drowned stand and floodlight, rain falling on the old ground; will the final be played, and who is the stone for?; moves: rain shimmers, lightning flickers, a crow flaps",
  draw: `rect sky 0,120,480,225 fade:8,1/240,120/240,345
ellipse cloud_a 120,165,90,22 mix:8,0@0.5
ellipse cloud_b 360,185,110,26 mix:8,0@0.6
poly bolt 250,140 238,205 252,205 236,268 268,198 252,198 266,140 15
poly stand_roof 30,268 450,268 405,214 75,214 mix:8,0@0.45
rect stand_body 40,268,400,80 mix:0,8@0.35
rect stand_back 60,232,360,34 mix:0,8@0.5
dots stand_seats 90,285 130,285 170,285 210,285 250,285 290,285 330,285 370,285 410,285 c8
line stand_posts 70,268 70,348 c0
line stand_posts2 160,268 160,348 c0
line stand_posts3 250,268 250,348 c0
line stand_posts4 340,268 340,348 c0
line stand_posts5 425,268 425,348 c0
rect pole 336,148,15,300 0
rect crossbar 296,148,95,20 0
rect lamp1 302,153,16,11 14
rect lamp2 326,153,16,11 15
rect lamp3 350,153,16,11 15
rect lamp4 374,153,16,11 14
ellipse glow 343,158,62,26 mix:,14@0.3
line lamp_brace 343,168 343,205 c0
rect pitch 0,348,480,122 fade:1,8/240,348/240,470
ellipse puddle_a 130,420,90,14 mix:9,1@0.55
ellipse puddle_b 350,440,110,16 mix:9,1@0.6
ellipse puddle_c 235,392,55,8 mix:11,1@0.5
poly tree_trunk 88,300 100,300 98,360 90,360 0
line tree_branch1 94,318 70,288 c0
line tree_branch2 94,308 120,278 c0
line tree_branch3 94,332 66,318 c0
line tree_branch4 94,326 124,306 c0
poly stone 118,388 150,388 154,428 114,428 mix:8,0@0.4 e0
dots stone_moss 124,398 142,404 132,416 c2
poly figure_head 218,272 232,272 234,290 216,290 0 e9
poly figure_body 210,292 240,292 245,350 205,350 0 e9
poly arm_l 210,297 196,332 203,337 215,303 0
poly arm_r 240,297 256,328 249,334 236,304 0
poly leg_l 209,350 223,350 220,392 205,392 0
poly leg_r 227,350 241,350 245,392 230,392 0
dots boots 208,394 240,394 216,394 233,394 c0
dots whistle 226,318 228,320 c14
line rain1 120,230 112,262 c9
line rain2 175,205 167,237 c9
line rain3 232,225 224,257 c11
line rain4 290,215 282,247 c9
line rain5 405,235 397,267 c9
line rain6 145,290 137,322 c11
line rain7 320,300 312,332 c9
line rain8 262,285 254,317 c9
line rain9 380,300 372,330 c11
line rain10 98,260 90,292 c9
line rain11 208,240 200,272 c9
line rain12 350,255 342,287 c11`,
  cycles: [
    {
      name: "rain",
      areas: [
        "rain1",
        "rain2",
        "rain3",
        "rain4",
        "rain5",
        "rain6",
        "rain7",
        "rain8",
        "rain9",
        "rain10",
        "rain11",
        "rain12"
      ],
      colors: [9, 11],
      style: "flicker",
      ms: [300, 650]
    },
    { name: "lightning", areas: ["bolt"], colors: [15, 14], style: "flicker", ms: [500, 1500] }
  ],
  loops: [
    {
      name: "crow",
      at: [140, 168],
      frames: [
        ["0.......0", ".0.....0.", "..00000.."],
        [".........", ".0.....0.", "..00000.."],
        [".........", ".........", "0..000..0"]
      ],
      style: "pingpong",
      ms: 320
    }
  ],
  titleAt: "top"
};

export const boxart = {
  shot: "a lone small referee on a rain-drowned pitch before the huge dark old stand under one floodlight, 1979; fog palette; will he let the cup final go on?",
  draw: `rect sky 0,0,480,190 fade:8,7/240,0/240,190
rect far_roofline 0,150,480,30 mix:7,8@0.5
poly stand_roof 34,112 446,112 424,66 56,66 0
rect stand_body 56,112,368,96 fade:8,0/240,112/240,208
rect stand_door 214,150,44,58 0
poly arch_a 92,158 112,158 112,196 92,196 mix:0,8@0.7
poly arch_b 132,158 152,158 152,196 132,196 mix:0,8@0.7
poly arch_c 320,158 340,158 340,196 320,196 mix:0,8@0.7
poly arch_d 360,158 380,158 380,196 360,196 mix:0,8@0.7
rect stand_base 56,204,368,8 0
rect pole 96,40,8,236 mix:0,8@0.4
poly pole_head 78,40 122,40 116,26 84,26 0
ellipse lamp_glow_big 100,40,46,14 mix:,15@0.14
ellipse lamp_glow_mid 100,40,26,8 mix:,15@0.22
ellipse lamp_glow_core 100,38,12,4 15
dots lamp_glints 92,38 100,37 108,38 c15
rect pole_right 396,120,6,150 mix:0,8@0.5
poly pole_head_r 384,120 414,120 410,108 388,108 0
ellipse lamp_r_glow 399,120,18,6 mix:,15@0.12
rect pitch 0,208,480,97 fade:7,8/0,208/0,304
ellipse pool_light 240,236,150,20 mix:,15@0.12
ellipse pool_light_2 240,244,90,12 mix:,15@0.15
line goal_far_l 330,214 330,238 c7
line goal_far_r 402,214 402,238 c7
line goal_far_top 330,214 402,214 c7
line goal_far_net_a 354,214 354,238 c7
line goal_far_net_b 378,214 378,238 c7
poly stone 40,262 66,258 74,270 62,278 36,276 mix:0,8@0.6
poly stone_cap 44,258 62,254 68,260 46,263 mix:8,7@0.4
ellipse ref_shadow 240,290,30,5 mix:,0@0.65
ellipse ref_head 241,238,5,6 0
poly ref_body 234,245 248,245 252,268 231,268 0
poly ref_arm_l 234,248 224,266 229,268 238,252 0
poly ref_arm_r 248,248 258,264 254,267 244,252 0
poly ref_leg_l 232,268 240,268 239,288 229,288 0
poly ref_leg_r 242,268 250,268 253,288 243,288 0
line ref_rim 248,246 251,266 c7
line ref_leg_rim 249,270 252,286 c7
dots ref_glint 244,252 245,253 c15
line rain_1 60,20 56,52 c7
line rain_2 140,8 136,44 c7
line rain_3 210,30 206,62 c7
line rain_4 285,12 281,48 c7
line rain_5 350,26 346,58 c7
line rain_6 430,10 426,46 c7
line rain_7 105,70 101,100 c7
line rain_8 175,84 171,112 c7
line rain_9 320,78 316,108 c7
line rain_10 465,66 461,96 c7
line rain_11 25,96 21,124 c7
line rain_12 255,64 251,92 c7
line rain_13 390,88 386,116 c7
line rain_14 75,140 71,166 c7
line rain_15 280,130 276,156 c7
line rain_16 420,150 416,174 c7
line rain_17 150,150 146,172 c7
dots rain_specks 190,110 230,140 300,120 360,140 130,55 45,160 c7
ellipse ref_reflection 240,296,16,3 mix:,0@0.5`,
  titleAt: "bottom"
};

// The colour the cover and the box art stand on, as the world states it (BRIEF.md §7); a world that states none has none: the game measures it from the rooms.
export const bg = 8;
