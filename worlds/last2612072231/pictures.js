// Pictures for "The Last Broadcast" (shared by the world's languages): one per room (8) and one per ending (3), as the world's AI drew them in the short notation
// (BRIEF.md §7); the poster of its page (cover) and its box art. Written by tools/world.mjs add from the hand-in.

export default {
  sound_booth: {
    version: 1,
    shot: "institution; looking north through the sound booth's large glass window out to the dark studio floor; {booth lockbox}; moves: the console's indicator (the neon sign recipe: faulty)",
    draw: `rect back_wall 0,0,320,136 8
poly studio_view 36,18 284,18 284,86 36,86 fade:0,1/160,18/160,86
rect studio_sill 34,86,252,4 0
rect window_frame 34,16,252,2 7
rect window_frame_l 34,18,2,70 7
rect window_frame_r 284,18,2,70 7
line studio_floor_line 36,72 284,72 c0
rect studio_desk_shadow 80,60,160,14 0
poly studio_rack 90,44 130,44 130,68 90,68 0
poly studio_console 140,50 220,50 230,70 130,70 0
line studio_railing 36,40 284,40 c8
rect booth_wall_l 0,0,34,136 mix:8,0@0.3
rect booth_wall_r 286,0,34,136 mix:8,0@0.3
rect panel_l1 4,12,24,32 8 e0
rect panel_l2 4,50,24,32 8 e0
rect panel_l3 4,88,24,32 8 e0
rect panel_r1 292,12,24,32 8 e0
rect panel_r2 292,50,24,32 8 e0
rect panel_r3 292,88,24,32 8 e0
rect panel_top1 40,4,40,8 8 e0
rect panel_top2 86,4,40,8 8 e0
rect panel_top3 132,4,40,8 8 e0
rect panel_top4 178,4,40,8 8 e0
rect panel_top5 224,4,40,8 8 e0
rect booth_shelf 34,88,252,4 7 e0
rect booth_desk 34,92,252,44 fade:8,0/160,92/160,136
line desk_edge 34,92 286,92 c15
rect equipment_pod 90,98,84,28 0
rect pod_face 92,100,80,24 mix:8,0@0.5
line pod_slot 100,108 140,108 c0
line pod_meter 150,104 166,104 c2
rect booth_lockbox 226,96,38,26 0
rect booth_lockbox_face 228,98,34,22 8
rect booth_lockbox_door 230,100,24,18 mix:7,8@0.5 e0
rect booth_lockbox_dial 258,106,3,6 7 e0
line booth_lockbox_hinge1 230,102 230,105 c0
line booth_lockbox_hinge2 230,113 230,116 c0
line booth_glass_glint1 50,22 110,82 c15
dots ind_led 101,116 c10`,
    cycles: [{ name: "the indicator", areas: ["ind_led"], colors: [10, 2], style: "flicker", ms: [800, 3200] }],
    loops: [],
    overlays: [{ object: "intercom_monitor", at: [50, 96] }, { object: "copper_wire", at: [184, 104] }]
  },
  main_studio: {
    version: 1,
    shot: "arcade; broadcast studio consoles under dripping meltwater; {archive door}, {closet door}, {stair gate}; moves: meltwater drip from ceiling (the drip recipe: a drip), console puddle glints (the shimmer recipe: a pingpong)",
    draw: `rect bg 0,0,320,136 0
rect back_wall 0,0,320,80 fade:1,0/160,0/160,80
line ceiling_edge 0,22 320,22 c8
line ceiling_seam 0,10 320,10 c0
line crack_1 142,0 144,12 c9
line crack_2 144,12 148,22 c11
line crack_3 80,0 84,15 c9
line crack_4 230,0 232,18 c9
rect window_arch 116,22,88,48 0
poly window_glow 118,24 202,24 202,68 118,68 fade:9,1/160,24/160,68
line mullion_h 118,46 202,46 c0
line mullion_v 160,24 160,68 c0
rect archive_door 18,34,26,58 mix:1,0@0.6 e0
line archive_door_trim 16,32 46,32 c8
line archive_door_l 16,32 16,92 c8
line archive_door_r 46,32 46,92 c8
rect closet_door 276,34,26,58 mix:1,0@0.6 e0
line closet_door_trim 274,32 304,32 c8
line closet_door_l 274,32 274,92 c8
line closet_door_r 304,32 304,92 c8
rect studio_floor 0,78,320,58 fade:8,0/160,78/160,136
poly rack_l 0,54 12,50 12,96 0,102 mix:1,0@0.5 e0
poly rack_r 308,50 320,54 320,102 308,96 mix:1,0@0.5 e0
poly console_base 46,86 274,86 296,136 24,136 mix:1,0@0.7 e0
poly console_top 54,82 266,82 274,86 46,86 mix:8,0@0.4 e8
poly bay_l 62,64 102,64 102,82 62,82 8 e0
poly bay_m 128,58 192,58 192,82 128,82 8 e0
poly bay_r 218,64 258,64 258,82 218,82 8 e0
rect screen_l 66,67,32,12 0 e1
rect screen_m1 132,61,26,18 0 e1
rect screen_m2 162,61,26,18 0 e1
rect screen_r 222,67,32,12 0 e1
dots meters_l 66,80 70,80 74,80 78,80 82,80 86,80 c5
dots meters_r 222,80 226,80 230,80 234,80 238,80 242,80 c5
rect mixer_panel 110,88,100,16 mix:8,0@0.5 e0
line slider_groove_1 118,91 118,100 c0
line slider_groove_2 126,91 126,100 c0
line slider_groove_3 134,91 134,100 c0
line slider_groove_4 142,91 142,100 c0
line slider_groove_5 178,91 178,100 c0
line slider_groove_6 186,91 186,100 c0
line slider_groove_7 194,91 194,100 c0
line slider_groove_8 202,91 202,100 c0
dots knobs 118,94 126,96 134,93 142,97 178,95 186,92 194,98 202,94 c7
ellipse puddle 148,110,30,8 1 e9
ellipse puddle_core 148,110,20,4 9
line glint_1 138,109 142,109 c15
line glint_2 152,108 156,108 c11
line glint_3 145,112 149,112 c15
line glint_4 160,111 163,111 c11
rect stair_gate 0,132,320,4 0
line stair_rail 0,130 320,130 c8
line stair_bar_1 30,130 30,136 c8
line stair_bar_2 60,130 60,136 c8
line stair_bar_3 90,130 90,136 c8
line stair_bar_4 120,130 120,136 c8
line stair_bar_5 150,130 150,136 c8
line stair_bar_6 180,130 180,136 c8
line stair_bar_7 210,130 210,136 c8
line stair_bar_8 240,130 240,136 c8
line stair_bar_9 270,130 270,136 c8
line stair_bar_10 300,130 300,136 c8`,
    cycles: [
      {
        name: "the puddle's glints",
        areas: ["glint_1", "glint_2", "glint_3", "glint_4"],
        colors: [15, 11, 9],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: [
      {
        name: "meltwater drip",
        at: [144, 22],
        frames: [
          [
            "....9....",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            "........."
          ],
          [
            "...9b....",
            "...9b....",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            "........."
          ],
          [
            "...9b....",
            "...bf....",
            "...9b....",
            ".........",
            ".........",
            ".........",
            ".........",
            "........."
          ],
          [
            ".........",
            ".........",
            "...9b....",
            "...bf....",
            "...9b....",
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
            "...9f9...",
            "..b.f.b..",
            "........."
          ],
          [
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".9.....9.",
            "........."
          ]
        ],
        style: "loop",
        ms: 380
      }
    ],
    overlays: [{ object: "logbook", at: [74, 94] }]
  },
  tape_archive: {
    version: 1,
    shot: "storm; steel shelves packed with tape reels and an old technician by a dripping table; {shelves}, {reels}, {table}, {old technician}; moves: the water drip (the drip recipe: a splash)",
    draw: `rect back_wall 0,0,320,136 fade:8,0/160,0/160,110
rect ceiling 0,0,320,24 0
rect floor 0,110,320,26 mix:8,0@0.6
line ceiling_seam 0,24 320,24 c8
line ceiling_crack 130,24 152,24 c7
rect exit_studio 280,30,40,84 0
line exit_frame 280,30 280,114 c8
rect left_shelf_upright1 10,24,4,90 8
rect left_shelf_upright2 40,24,4,90 8
rect left_shelf_upright3 70,24,4,90 8
rect left_shelf_1 8,42,66,3 7
rect left_shelf_2 8,64,66,3 7
rect left_shelf_3 8,86,66,3 7
rect left_shelf_4 8,108,66,3 7
rect right_shelf_upright1 210,24,4,90 8
rect right_shelf_upright2 240,24,4,90 8
rect right_shelf_upright3 270,24,4,90 8
rect right_shelf_1 208,42,66,3 7
rect right_shelf_2 208,64,66,3 7
rect right_shelf_3 208,86,66,3 7
rect right_shelf_4 208,108,66,3 7
ellipse reels_1 20,34,6,6 1 e0
ellipse reels_2 32,34,5,5 9 e0
ellipse reels_3 54,34,6,6 1 e0
rect sleeves_1 12,47,16,16 9 e0
rect sleeves_2 29,48,10,15 8 e0
rect sleeves_3 42,46,14,17 7 e0
rect sleeves_4 58,47,10,16 1 e0
ellipse reels_4 24,76,7,7 8 e0
ellipse reels_5 36,77,5,5 1 e0
ellipse reels_6 52,75,7,7 9 e0
rect sleeves_5 14,92,18,15 1 e0
rect sleeves_6 34,91,16,16 7 e0
rect sleeves_7 52,93,14,14 8 e0
ellipse reels_r1 220,34,6,6 8 e0
ellipse reels_r2 232,34,5,5 1 e0
ellipse reels_r3 255,34,7,7 9 e0
rect sleeves_r1 212,48,14,15 7 e0
rect sleeves_r2 228,47,12,16 9 e0
rect sleeves_r3 244,46,16,17 1 e0
ellipse reels_r4 222,76,7,7 9 e0
ellipse reels_r5 238,76,6,6 8 e0
ellipse reels_r6 256,76,6,6 1 e0
rect sleeves_r4 214,92,16,15 8 e0
rect sleeves_r5 232,91,14,16 1 e0
rect sleeves_r6 248,93,18,14 7 e0
rect table_shadow 92,108,76,8 mix:,0@0.7
poly table_top 96,72 166,72 162,78 92,78 7 e0
rect table_front 92,78,70,4 8
rect table_leg_l 94,82,4,28 8
rect table_leg_r 156,82,4,28 8
rect table_shelf 96,98,62,2 8
ellipse puddle 144,74,8,3 9
poly puddle_lit 142,74 146,73 145,75 141,75 15
rect pipe_leak 142,24,5,2 7
rect old_technician_shadow 172,116,22,6 mix:,0@0.7
poly old_technician_coat 174,68 188,68 192,108 172,108 1 e0
ellipse old_technician_head 181,58,5,6 8 e0
rect old_technician_legs 176,108,5,10 0
rect old_technician_legs_r 185,108,5,10 0
line old_technician_arm 185,72 173,82 c1
rect old_technician_hand 171,82,3,3 7`,
    cycles: [],
    loops: [
      {
        name: "water drip",
        at: [141, 46],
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
            ".........",
            ".........",
            ".........",
            ".........",
            "........."
          ],
          [
            "....9....",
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
            ".........",
            ".........",
            ".........",
            "........."
          ],
          [
            "....9....",
            "....b....",
            "....f....",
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
            "....9....",
            "....b....",
            "....f....",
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
            ".........",
            ".........",
            ".........",
            "..b...b..",
            ".9..f..9.",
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
            ".........",
            ".........",
            ".........",
            ".........",
            "99.....99",
            ".........",
            "........."
          ]
        ],
        style: "loop",
        ms: 380
      }
    ],
    overlays: [{ object: "tarpaulin", at: [108, 62] }]
  },
  maintenance_closet: {
    version: 1,
    shot: "institution; a narrow concrete closet with rusted pegboards and a workbench under a bare tube light; {pegboards}, {workbench}, {doorway}; moves: a slow drip from an overhead conduit (the drip recipe: a drip), the puddle's glints (the shimmer recipe: a pingpong)",
    draw: `rect sky_fill 0,0,320,136 0
poly back_wall 70,16 250,16 250,108 70,108 fade:8,0/160,16/160,108
poly left_wall 0,0 70,16 70,108 0,136 fade:8,0/0,68/70,68
poly right_wall 320,0 250,16 250,108 320,136 fade:8,0/320,68/250,68
poly ceiling 0,0 320,0 250,16 70,16 mix:8,0@0.75
poly floor 70,108 250,108 320,136 0,136 fade:8,0/160,136/160,108
poly doorway 20,24 64,28 64,124 20,130 0 e8
poly pegboard_back 86,28 234,28 234,76 86,76 8 e0
line peg_row_1 90,34 230,34 c0
line peg_row_2 90,40 230,40 c0
line peg_row_3 90,46 230,46 c0
line peg_row_4 90,52 230,52 c0
line peg_row_5 90,58 230,58 c0
line peg_row_6 90,64 230,64 c0
line peg_row_7 90,70 230,70 c0
dots peg_dots 92,34 104,34 116,34 128,34 140,34 152,34 164,34 176,34 188,34 200,34 212,34 224,34 92,46 104,46 116,46 128,46 140,46 152,46 164,46 176,46 188,46 200,46 212,46 224,46 92,58 104,58 116,58 128,58 140,58 152,58 164,58 176,58 188,58 200,58 212,58 224,58 92,70 104,70 116,70 128,70 140,70 152,70 164,70 176,70 188,70 200,70 212,70 224,70 c7
line hook_1 104,46 104,50 c6
line hook_2 140,34 140,38 c6
line hook_3 188,46 188,50 c6
line hook_4 212,58 212,62 c6
rect shelf_top 82,78,156,4 7 e0
rect shelf_face 82,82,156,22 8 e0
line shelf_leg_l 86,104 86,118 c0
line shelf_leg_r 232,104 232,118 c0
rect shelf_shadow 82,104,156,12 mix:,0@0.7
rect pipe_top 0,10,320,5 8 e0
line pipe_highlight 0,11 320,11 c7
rect light_fixture 120,16,80,4 0
rect light_tube 124,20,72,2 15
ellipse light_glow 160,26,50,12 mix:,15@0.15
ellipse puddle 154,124,24,7 1 e0
line glint_1 148,123 152,123 c15
line glint_2 158,125 163,125 c11
line glint_3 144,125 147,125 c9
line glint_4 153,126 156,126 c11
poly pegboard_right 258,32 312,24 312,88 258,82 8 e0
line peg_r_1 262,40 308,34 c0
line peg_r_2 262,52 308,46 c0
line peg_r_3 262,64 308,58 c0
line peg_r_4 262,76 308,70 c0`,
    cycles: [
      {
        name: "the puddle's glints",
        areas: ["glint_1", "glint_2", "glint_3", "glint_4"],
        colors: [15, 11, 9],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: [
      {
        name: "overhead drip",
        at: [156, 94],
        frames: [
          [
            "....f....",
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
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            "........."
          ],
          [
            "...fbf...",
            "....b....",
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
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            "........."
          ],
          [
            "....9....",
            "...fbf...",
            "....f....",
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
            "....b....",
            "....f....",
            "....b....",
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
            "..b...b..",
            "...f.f...",
            "....f....",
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
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".b.....b.",
            ".........",
            "........."
          ]
        ],
        style: "loop",
        ms: 380
      }
    ],
    overlays: [{ object: "wrench", at: [108, 62] }, { object: "tarpaulin", at: [180, 64] }]
  },
  stairwell_landing: {
    version: 1,
    shot: "institution; bare brutalist concrete stairwell landing drenched in meltwater, ascending staircase leading up and doorway down; {steps}; moves: the wet steps' glints (the shimmer recipe: a pingpong)",
    draw: `rect back_wall 0,0,320,136 fade:8,0/160,0/160,136
poly ceiling 0,0 320,0 280,24 40,24 8 e0
poly left_wall 0,0 40,24 40,115 0,136 mix:8,0@0.5 e0
poly right_wall 320,0 280,24 280,115 320,136 mix:8,0@0.3 e0
rect doorway_down 65,35,60,65 0
poly stairs_down_1 65,100 125,100 120,105 70,105 8 e0
poly stairs_down_2 70,105 120,105 115,110 75,110 mix:8,0@0.5 e0
poly stairs_down_3 75,110 115,110 110,115 80,115 0 e0
line door_frame 64,100 64,34 126,34 126,100 c7
rect stair_shaft_up 170,12,85,78 0
poly step_up_top 185,25 240,25 240,29 185,29 7 e0
poly step_up_top_rise 185,29 240,29 240,33 185,33 8 e0
poly step_u5 180,33 245,33 245,38 180,38 7 e0
poly step_u5_rise 180,38 245,38 245,43 180,43 8 e0
poly step_u4 175,43 250,43 250,49 175,49 7 e0
poly step_u4_rise 175,49 250,49 250,55 175,55 8 e0
poly step_u3 170,55 255,55 255,62 170,62 7 e0
poly step_u3_rise 170,62 255,62 255,69 170,69 8 e0
poly step_u2 165,69 260,69 260,77 165,77 7 e0
poly step_u2_rise 165,77 260,77 260,85 165,85 8 e0
poly step_u1 160,85 265,85 265,94 160,94 7 e0
poly step_u1_rise 160,94 265,94 265,102 160,102 8 e0
poly landing_floor 40,102 280,102 320,136 0,136 7 e0
rect landing_shade 40,102,240,12 mix:7,8@0.5
poly floor_puddle 90,110 230,110 250,132 70,132 mix:8,7@0.3
line handrail_post_l 162,85 162,60 c0
line handrail_post_r 263,85 263,60 c0
line handrail_post_top 187,25 187,5 c0
line handrail_post_mid 238,25 238,5 c0
line handrail_left 162,60 187,5 c7
line handrail_right 263,60 238,5 c7
line banister_lower 162,72 187,15 c8
line water_stream_1 200,25 201,33 c11
line water_stream_2 201,38 202,48 c11
line water_stream_3 203,55 204,68 c11
line water_stream_4 205,77 206,85 c11
line water_stream_5 207,94 208,102 c11
line water_trickle_l 178,55 180,75 c11
line water_trickle_r 242,43 240,65 c11
poly water_sheen_step1 166,86 259,86 257,92 168,92 mix:7,11@0.5
poly water_sheen_step2 171,70 254,70 252,75 173,75 mix:7,11@0.5
poly water_sheen_step3 176,56 249,56 247,60 178,60 mix:7,11@0.5
poly puddle_sheen 110,113 210,113 225,128 95,128 mix:7,11@0.4
line glint_a 180,88 183,88 c15
line glint_b 204,89 207,89 c11
line glint_c 225,87 228,87 c15
line glint_d 188,72 191,72 c11
line glint_e 212,71 215,71 c15
line glint_f 235,73 238,73 c11
line glint_g 195,58 198,58 c15
line glint_h 220,57 223,57 c11
line glint_i 130,116 134,116 c15
line glint_j 160,121 164,121 c11
line glint_k 185,118 189,118 c15
line glint_l 210,124 213,124 c11
line glint_m 145,125 148,125 c15`,
    cycles: [
      {
        name: "the wet steps glints",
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
          "glint_l",
          "glint_m"
        ],
        colors: [15, 11, 7],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: [],
    overlays: [{ object: "blowtorch", at: [50, 112] }]
  },
  rooftop_access: {
    version: 1,
    shot: "storm; stairwell landing beneath an overhead reinforced ceiling and an ice-rimmed {frozen hatch}; moves: icy runoff drips from the hatch seam (the drip recipe: a loop), water puddle glints (the shimmer recipe: a pingpong)",
    draw: `rect bg 0,0,320,136 0
rect wall_back 40,0,240,110 fade:8,0/160,0/160,110
rect wall_left 0,0,48,136 8
poly wall_left_shade 0,0 48,12 48,136 0,136 mix:8,0@0.5 e0
rect wall_right 272,0,48,136 8
poly wall_right_shade 272,12 320,0 320,136 272,136 mix:8,0@0.5 e0
poly ceil 0,0 320,0 272,28 48,28 8 e0
rect ceil_beam 48,24,224,6 0
line ceil_lip 48,29 272,29 c8
poly floor_plat 48,102 272,102 290,136 30,136 8 e0
poly floor_dither 48,102 272,102 290,136 30,136 mix:8,0@0.4
rect stairs_down 30,118,70,18 0
poly step_1 30,118 90,118 85,124 30,124 7 e0
poly step_2 30,124 85,124 80,130 30,130 mix:7,8@0.5 e0
poly step_3 30,130 80,130 75,136 30,136 8 e0
line stair_rail_post1 88,116 88,86 c0
line stair_rail_post2 60,128 60,98 c0
line stair_rail 55,98 92,84 c7
rect frozen_hatch_recess 110,12,100,54 0
rect frozen_hatch 114,16,92,46 mix:8,1@0.4 e0
rect frozen_hatch_plate 118,20,84,38 8 e0
line frozen_hatch_cross1 118,20 202,58 c0
line frozen_hatch_cross2 118,58 202,20 c0
rect frozen_hatch_wheel 154,33,12,12 0
rect frozen_hatch_hub 157,36,6,6 7 e0
poly frozen_hatch_ice1 114,16 142,16 138,26 126,22 120,32 114,24 9
poly frozen_hatch_ice2 176,16 206,16 206,28 198,22 190,30 182,20 9
poly frozen_hatch_icicle1 130,22 134,22 132,38 11
poly frozen_hatch_icicle2 192,20 195,20 193,34 11
poly frozen_hatch_icicle3 162,16 166,16 164,26 15
rect frozen_hatch_open_sky 116,18,88,42 fade:9,1/160,18/160,60
poly frozen_hatch_open_door 206,16 226,10 226,50 206,62 mix:8,1@0.5 e0
line frozen_hatch_open_edge 206,16 206,62 c9
poly frozen_hatch_open_slush 116,18 132,18 126,26 116,24 15
rect hatch_frame_top 108,10,104,4 8
line hatch_frame_rim 108,14 212,14 c7
line hatch_drip_edge 114,62 206,62 c9
rect conduit_l 76,0,4,102 0
line conduit_l_hi 77,0 77,102 c8
rect conduit_r 240,0,4,102 0
line conduit_r_hi 241,0 241,102 c8
rect puddle_base 130,108,60,16 mix:1,0@0.5
ellipse puddle_core 160,116,28,6 1
ellipse puddle_rim 160,116,24,4 mix:9,1@0.5
line glint_1 148,115 152,115 c15
line glint_2 166,117 170,117 c11
line glint_3 158,114 161,114 c15
line glint_4 174,115 177,115 c9
line glint_5 142,117 145,117 c11
poly slush_pile1 106,102 124,102 120,96 110,98 9
poly slush_pile2 196,102 216,102 212,95 200,97 9
dots slush_ice 112,99 116,97 204,98 208,96 c15
line seam_crack1 132,62 136,78 c1
line seam_crack2 188,62 184,74 c1
line seam_crack3 160,62 160,70 c9`,
    cycles: [
      {
        name: "the puddle's glints",
        areas: ["glint_1", "glint_2", "glint_3", "glint_4", "glint_5"],
        colors: [15, 11, 9],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: [
      {
        name: "icy runoff drip",
        at: [156, 62],
        frames: [
          [
            "....b....",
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
            "........."
          ],
          [
            "....b....",
            "....9....",
            "....f....",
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
            "....9....",
            "....f....",
            "....b....",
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
            "..b...b..",
            "...9.9...",
            "....f....",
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
            ".bb...bb.",
            ".........",
            "........."
          ]
        ],
        style: "loop",
        ms: 380
      }
    ],
    overlays: []
  },
  tower_rooftop: {
    version: 1,
    shot: "fog; a wet thawing tower rooftop overlooking distant ruined spires; a fractured concrete {skylight crack} swallowing meltwater, and a bright yellow bolted {warning sign}; moves: the water runoff's glints (the shimmer recipe: a pingpong)",
    draw: `rect sky 0,0,320,62 fade:7,15/0,0/0,62
rect city_fog 0,42,320,20 mix:8,7@0.6
poly tower_left 18,34 30,34 32,62 16,62 8
poly tower_mid 70,28 84,28 86,62 68,62 8
poly tower_right 240,30 258,30 262,62 236,62 8
poly tower_far 150,38 162,38 164,62 148,62 mix:8,7@0.4
rect parapet 0,60,320,8 8
line parapet_top 0,60 320,60 c7
rect roof_deck 0,68,320,68 fade:8,0/160,68/160,136
poly slush_bank_l 0,68 70,68 45,95 0,110 mix:7,15@0.5
poly slush_bank_r 260,68 320,68 320,115 240,90 mix:7,15@0.5
poly slush_patch_mid 110,72 170,70 155,80 95,81 7
line slush_edge_l 0,110 45,95 70,68 c15
line slush_edge_r 320,115 240,90 260,68 c15
rect west_walkway 0,82,40,32 mix:8,0@0.5
line west_rail_top 0,76 38,76 c7
line west_rail_post1 12,76 12,86 c0
line west_rail_post2 28,76 28,88 c0
poly skylight_curb 112,88 208,88 220,122 96,122 8 e0
line curb_top 112,88 208,88 c7
poly skylight_hole 118,92 202,92 212,118 104,118 0
poly skylight_crack 118,92 136,92 152,106 142,118 104,118 0
poly skylight_crack_glass 136,92 202,92 212,118 142,118 mix:7,8@0.3
line skylight_crack_fracture1 136,92 146,108 170,118 c15
line skylight_crack_fracture2 168,92 146,108 c15
line skylight_crack_fracture3 146,108 142,118 c15
line skylight_crack_edge 136,92 152,106 142,118 c15
poly runoff_stream_a 100,78 122,92 128,92 108,78 7
poly runoff_stream_b 182,76 174,92 168,92 176,76 7
poly runoff_cascade 138,94 148,108 144,118 134,104 mix:7,15@0.5
line glint_1 106,82 109,82 c15
line glint_2 114,86 117,86 c15
line glint_3 124,91 127,91 c15
line glint_4 176,80 179,80 c15
line glint_5 171,87 174,87 c15
line glint_6 140,100 143,100 c15
line glint_7 144,112 147,112 c15
line warning_sign_pole 228,66 228,94 c0
line warning_sign_pole_lit 229,66 229,94 c7
poly warning_sign 220,54 236,54 236,70 220,70 14 e0
poly warning_sign_inner 222,56 234,56 234,68 222,68 14
poly warning_sign_sym 227,58 229,58 229,63 227,63 0
dots warning_sign_dot 228,65 c0
dots warning_sign_bolts 224,56 232,56 224,68 232,68 c8
rect south_hatch 140,128,40,8 8 e0
line south_hatch_rim 140,128 180,128 c7`,
    cycles: [
      {
        name: "the runoff glints",
        areas: ["glint_1", "glint_2", "glint_3", "glint_4", "glint_5", "glint_6", "glint_7"],
        colors: [15, 7, 8],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: [],
    overlays: []
  },
  antenna_platform: {
    version: 1,
    shot: "storm; an exposed gantry under a grey sky with an {antenna console}, an {unshielded transformer}, and a large {relay dish}; moves: the water's glints (the shimmer recipe: a pingpong), a drip from the melting tower (the drip recipe: a loop)",
    draw: `rect sky 0,0,320,80 fade:8,1/160,0/160,80
rect city_base 0,55,320,25 mix:0,8@0.5
poly bldg_far_1 20,50 48,50 48,80 20,80 8 e0
poly bldg_far_2 60,42 85,42 85,80 60,80 8 e0
poly bldg_far_3 180,38 215,38 215,80 180,80 8 e0
poly bldg_far_4 240,46 270,46 270,80 240,80 8 e0
poly bldg_far_5 285,52 315,52 315,80 285,80 8 e0
poly roof_ledge 0,72 320,72 320,82 0,82 0
line skyline_melt 0,71 320,71 c9
rect gantry_back 0,80,320,12 8 e0
rect gantry_floor 0,92,320,44 fade:8,0/160,92/160,136
line grating_h1 0,98 320,98 c0
line grating_h2 0,106 320,106 c0
line grating_h3 0,116 320,116 c0
line grating_h4 0,128 320,128 c0
line grating_v1 30,92 20,136 c0
line grating_v2 70,92 60,136 c0
line grating_v3 110,92 100,136 c0
line grating_v4 150,92 140,136 c0
line grating_v5 190,92 180,136 c0
line grating_v6 230,92 220,136 c0
line grating_v7 270,92 260,136 c0
line grating_v8 310,92 300,136 c0
line rail_top 0,78 320,78 c7
line rail_mid 0,85 320,85 c8
line post_1 40,78 40,92 c7
line post_2 95,78 95,92 c7
line post_3 160,78 160,92 c7
line post_4 225,78 225,92 c7
line post_5 285,78 285,92 c7
poly ice_strut_1 0,0 25,0 12,40 0,35 mix:9,15@0.4
poly ice_strut_2 290,0 320,0 320,45 305,30 mix:9,15@0.4
line drip_lip 12,40 16,40 c15
poly relay_dish_mount 75,70 95,70 90,115 80,115 0
line relay_dish_strut1 78,114 62,80 c8
line relay_dish_strut2 92,114 108,80 c8
ellipse relay_dish_back 85,55,35,35 0
ellipse relay_dish 85,54,34,34 8 e7
ellipse relay_dish_inner 84,53,27,27 0
ellipse relay_dish_core 83,52,20,20 mix:8,1@0.5
line relay_dish_arm1 83,52 65,48 c7
line relay_dish_arm2 83,52 80,32 c7
line relay_dish_arm3 83,52 86,68 c7
ellipse relay_dish_feed 74,47,4,4 15 e0
line cable_dish 85,115 130,122 c0
rect unshielded_transformer 125,96,22,26 8 e0
rect unshielded_transformer_top 127,90,18,6 7 e0
line unshielded_transformer_fin1 128,96 128,122 c0
line unshielded_transformer_fin2 132,96 132,122 c0
line unshielded_transformer_fin3 136,96 136,122 c0
line unshielded_transformer_fin4 140,96 140,122 c0
line unshielded_transformer_fin5 144,96 144,122 c0
rect unshielded_transformer_coil 131,84,10,6 mix:14,8@0.5 e0
line unshielded_transformer_glow 130,83 141,83 c14
line cable_trans 147,112 175,116 c0
poly antenna_console 172,94 206,88 206,120 172,125 8 e0
poly antenna_console_screen 176,96 192,93 192,106 176,108 1 e0
poly antenna_console_panel 175,110 203,105 203,118 175,122 mix:7,8@0.5 e0
dots antenna_console_knobs 178,113 184,112 190,111 198,109 c15
rect puddle_1 45,112,30,5 mix:9,0@0.5
rect puddle_2 140,124,40,6 mix:9,0@0.5
rect puddle_3 220,108,35,4 mix:9,0@0.5
line glint_1 48,113 51,113 c15
line glint_2 56,114 60,114 c11
line glint_3 145,125 149,125 c15
line glint_4 158,126 163,126 c11
line glint_5 167,125 170,125 c9
line glint_6 226,109 230,109 c15
line glint_7 236,110 241,110 c11
poly tower_edge 300,60 320,60 320,136 300,136 fade:8,0/300,90/320,90 e0
line east_exit_step 300,92 320,92 c7
line east_exit_rail 300,78 320,78 c7`,
    cycles: [
      {
        name: "the puddle glints",
        areas: ["glint_1", "glint_2", "glint_3", "glint_4", "glint_5", "glint_6", "glint_7"],
        colors: [15, 11, 9],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: [
      {
        name: "a drip from the thawing ice",
        at: [10, 40],
        frames: [
          [
            "....b....",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            "........."
          ],
          [
            "...bbb...",
            "....b....",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            "........."
          ],
          [
            "...fbf...",
            "...bbb...",
            "....b....",
            ".........",
            ".........",
            ".........",
            ".........",
            "........."
          ],
          [
            ".........",
            ".........",
            "....b....",
            "...bbb...",
            "....b....",
            ".........",
            ".........",
            "........."
          ],
          [
            ".........",
            ".........",
            ".........",
            ".........",
            "....f....",
            "...b9b...",
            "..b...b..",
            "........."
          ],
          [
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".bb...bb.",
            "........."
          ]
        ],
        style: "loop",
        ms: 380
      }
    ],
    overlays: []
  }
};

export const endings = {
  touch_transformer: {
    version: 1,
    shot: "storm; the fallen figure in meltwater beside an arcing transformer on the wet tower platform; moves: the deadly electric arc (a faulty neon recipe: a flicker), the meltwater pool's glints (the shimmer recipe: a pingpong)",
    draw: `rect sky 0,0,320,80 fade:8,1/160,0/160,80
rect city_fog 0,55,320,30 mix:8,1@0.5
poly skyline 0,80 30,68 55,68 60,80 90,62 130,62 140,80 180,72 210,72 230,80 270,60 300,60 320,80 8 e0
poly tower_leg_l 20,40 45,40 35,136 0,136 0
poly tower_leg_r 275,40 300,40 320,136 285,136 0
line truss_1 30,50 285,120 c8
line truss_2 290,50 25,120 c8
poly gantry 0,98 320,98 320,136 0,136 0
rect platform_top 0,98,320,3 8
line grating_1 0,104 320,104 c8
line grating_2 0,112 320,112 c8
line grating_3 0,120 320,120 c8
line grating_4 0,128 320,128 c8
poly dish_pole 220,10 226,10 228,98 222,98 8 e0
ellipse dish_rim 224,35,34,44 0
ellipse dish_inner 222,35,30,40 8
ellipse dish_face 220,35,26,36 1
line subreflector 200,35 220,35 c15
rect console 50,72,32,28 8 e0
rect console_panel 54,76,24,12 0
dots console_lights 56,79 60,79 64,79 c9
poly ice_chunk_1 40,94 52,86 60,98 38,98 mix:9,15@0.4 e15
poly ice_chunk_2 240,92 258,84 266,98 236,98 mix:9,15@0.4 e15
rect water_body 70,102,180,30 mix:1,0@0.6
poly pool_melt 85,106 230,106 245,126 70,126 1
poly trans_shadow 160,114 210,114 205,124 155,124 mix:0,1@0.7
rect trans_base 162,70,42,42 8 e0
rect trans_top 164,66,38,4 7 e0
rect coil_l 170,52,6,14 0 e8
rect coil_m 180,50,6,16 0 e8
rect coil_r 190,52,6,14 0 e8
line trans_slit 166,80 200,80 c0
line trans_slit_2 166,86 200,86 c0
poly body_fall 100,115 112,108 126,112 148,112 152,118 136,120 108,121 0
ellipse body_head 98,114,5,4 0
poly body_arm_r 130,112 145,106 164,90 160,88 140,106 125,112 0
poly body_legs 102,118 84,124 74,122 72,126 86,128 106,121 0
poly puddle_ring 140,116 190,116 180,126 130,126 9
line arc_a 164,90 174,80 168,76 c15
line arc_b 168,76 182,72 176,64 c14
line arc_c 164,90 156,98 150,114 c15
line arc_glow_1 163,89 175,79 c9
line arc_glow_2 157,97 151,113 c9
line water_glint_1 105,118 109,118 c15
line water_glint_2 120,122 124,122 c11
line water_glint_3 148,118 153,118 c15
line water_glint_4 158,124 163,124 c11
line water_glint_5 172,120 176,120 c9
line water_glint_6 185,117 190,117 c15
line water_glint_7 202,123 207,123 c11
line water_glint_8 215,119 219,119 c9`,
    cycles: [
      {
        name: "the deadly electric arc",
        areas: ["arc_a", "arc_b", "arc_c"],
        colors: [15, 14, 9, 0],
        style: "flicker",
        ms: [400, 900]
      },
      {
        name: "the meltwater pool's glints",
        areas: [
          "water_glint_1",
          "water_glint_2",
          "water_glint_3",
          "water_glint_4",
          "water_glint_5",
          "water_glint_6",
          "water_glint_7",
          "water_glint_8"
        ],
        colors: [15, 11, 9],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: []
  },
  broadcast_signal: {
    version: 1,
    shot: "sea; the pirate broadcast dish and console atop a melting tower over the drowned city; moves: the puddle's glints (the shimmer recipe: a pingpong), the signal beam edge (a glint along an edge recipe)",
    draw: `rect sky 0,0,320,80 fade:1,3/160,0/160,80
poly city_far 0,65 25,60 50,66 85,55 120,68 165,58 210,67 255,54 290,63 320,58 320,80 0,80 mix:1,0@0.5
rect water_flood 0,72,320,18 fade:3,1/160,72/160,90
line water_line 0,72 320,72 c11
rect fog_band 0,68,320,6 mix:11,3@0.5
poly tower_base 40,82 280,82 320,136 0,136 0
rect gantry_floor 30,86,260,50 mix:1,0@0.7 e0
line grate_1 40,92 280,92 c8
line grate_2 35,102 285,102 c8
line grate_3 30,112 290,112 c8
line grate_4 25,122 295,122 c8
line grate_v1 80,86 70,136 c8
line grate_v2 140,86 135,136 c8
line grate_v3 200,86 205,136 c8
line grate_v4 250,86 260,136 c8
poly melt_pool 110,115 190,114 210,126 130,128 3 e1
poly melt_ice 90,105 130,104 125,116 85,114 11 e15
poly mast_leg_l 55,20 63,20 78,86 70,86 8 e0
poly mast_leg_r 125,20 133,20 110,86 102,86 8 e0
line strut_1 60,35 125,50 c0
line strut_2 127,35 68,50 c0
line strut_3 70,60 118,75 c0
line strut_4 118,60 76,75 c0
ellipse dish_back 94,36,32,32 8
ellipse dish_face 92,36,30,30 3
ellipse dish_inner 90,36,24,24 11
ellipse dish_core 88,36,8,8 15
line feed_horn 88,36 68,36 c0
rect xformer 50,72,20,18 0
rect xformer_top 48,70,24,3 8
line coil_1 54,74 54,86 c12
line coil_2 60,74 60,86 c12
line coil_3 66,74 66,86 c12
poly console 160,80 230,80 236,112 154,112 8 e0
rect console_face 162,82,66,22 0
rect panel_meter 166,85,14,8 11
line meter_needle 173,91 176,86 c4
rect tape_deck 186,84,38,16 8
ellipse reel_l 194,92,5,5 15
ellipse reel_r 214,92,5,5 15
line tape_path 194,95 214,95 c12
poly hood 156,76 234,76 230,80 160,80 7
poly player_body 238,82 250,82 254,120 240,120 0
ellipse player_head 244,76,4,5 0
line arm_to_deck 242,88 226,92 c0
line dish_rim_1 62,26 68,18 c11
line dish_rim_2 68,18 80,11 c11
line dish_rim_3 80,11 96,8 c11
line dish_rim_4 96,8 112,11 c11
line dish_rim_5 112,11 120,20 c11
line dish_rim_6 120,20 124,32 c11
line dish_rim_7 124,32 122,46 c11
line dish_rim_8 122,46 116,56 c11
line glint_a 125,118 128,118 c15
line glint_b 140,121 144,121 c11
line glint_c 160,117 163,117 c15
line glint_d 175,123 178,123 c11
line glint_e 192,119 195,119 c15
poly broadcast_beam 88,36 0,0 0,60 mix:,11@0.2`,
    cycles: [
      {
        name: "the puddle's glints",
        areas: ["glint_a", "glint_b", "glint_c", "glint_d", "glint_e"],
        colors: [15, 11, 9],
        style: "pingpong",
        scatter: true,
        ms: 420
      },
      {
        name: "the dish rim pulse",
        areas: [
          "dish_rim_1",
          "dish_rim_2",
          "dish_rim_3",
          "dish_rim_4",
          "dish_rim_5",
          "dish_rim_6",
          "dish_rim_7",
          "dish_rim_8"
        ],
        colors: [15, 15, 11],
        rest: 33,
        style: "rotate",
        sweep: true,
        ms: 110
      }
    ],
    loops: []
  },
  died: {
    version: 1,
    shot: "storm; the antenna platform amidst thawing ice and an electric arc striking a fallen silhouette; moves: the water's glints (the shimmer recipe: a pingpong), the electric discharge (the lightning recipe: a flicker)",
    draw: `rect sky 0,0,320,80 fade:8,1/160,0/160,80
rect city_fog 0,55,320,30 mix:8,9@0.4
poly skyline_l 0,60 40,55 60,70 90,62 110,80 0,80 8
poly skyline_r 210,80 230,64 260,68 280,56 320,62 320,80 8
poly gantry_base 20,80 300,80 320,136 0,136 0
rect platform_deck 30,82,260,54 fade:8,0/160,82/160,136
line beam_h1 20,95 300,95 c8
line beam_h2 10,115 310,115 c8
line rail_top 20,72 300,72 c7
line rail_mid 20,77 300,77 c8
line rail_post1 50,72 50,82 c7
line rail_post2 100,72 100,82 c7
line rail_post3 160,72 160,82 c7
line rail_post4 220,72 220,82 c7
line rail_post5 270,72 270,82 c7
poly ice_bank_l 0,70 45,78 65,95 25,120 0,130 9
poly ice_bank_r 280,72 320,70 320,130 295,115 270,90 9
poly dish_mount 55,40 65,40 68,82 52,82 8
ellipse dish_back 60,35,24,35 0
ellipse dish_face 62,35,21,32 7
line dish_strut 62,35 78,35 c15
dots dish_horn 78,35 79,35 78,36 c14
rect console_body 90,68,28,26 8 e0
rect console_panel 93,71,22,12 0
line console_edge 90,68 118,68 c7
dots console_lights 95,74 99,74 105,74 c14
poly melt_pool 110,95 240,93 255,125 90,126 1
rect trans_box 185,64,36,36 0
rect trans_core 188,67,30,30 8
line coil1 192,67 192,97 c14
line coil2 198,67 198,97 c6
line coil3 204,67 204,97 c14
line coil4 210,67 210,97 c6
line trans_rim 185,64 221,64 c7
poly figure_slumped 150,110 168,98 178,102 184,108 195,108 190,116 172,120 148,114 0
ellipse figure_head 186,104,5,5 0
line arm_reach 182,106 194,92 c0
line hand_touch 194,92 198,90 c15
poly arc_bolt_main 198,82 204,88 194,92 186,100 174,106 160,114 15
poly arc_glow 186,88 206,82 200,98 178,112 mix:,11@0.5
line arc_sparks1 194,90 190,84 c11
line arc_sparks2 184,102 188,108 c11
line arc_sparks3 176,106 170,102 c11
line glint_1 125,105 129,105 c15
line glint_2 138,112 142,112 c11
line glint_3 162,118 166,118 c15
line glint_4 205,115 209,115 c11
line glint_5 220,108 223,108 c15
line glint_6 230,114 233,114 c9
line ice_melt_drip1 38,98 38,102 c11
line ice_melt_drip2 285,92 285,96 c11`,
    cycles: [
      {
        name: "the water's glints",
        areas: ["glint_1", "glint_2", "glint_3", "glint_4", "glint_5", "glint_6"],
        colors: [15, 11, 9],
        style: "pingpong",
        scatter: true,
        ms: 420
      },
      {
        name: "the electric discharge",
        areas: ["arc_bolt_main", "arc_glow"],
        colors: [15, 11, 0],
        style: "flicker",
        ms: [400, 1200]
      }
    ],
    loops: []
  }
};

export const boxart = {
  shot: "the tower; storm palette; the crumbling transmission tower crowned with an icy broadcast dish against a cold melting sky; can the signal survive the thaw?",
  draw: `rect sky 0,0,480,304 fade:0,8/240,0/240,160
rect clouds 0,140,480,164 fade:8,1/240,140/240,290
ellipse glow_haze 240,65,90,65 mix:,9@0.25
ellipse glow_core 240,60,45,35 mix:,15@0.35
poly dist_peaks_l 0,220 70,170 140,230 140,304 0,304 mix:8,0@0.6
poly dist_peaks_r 330,230 400,165 480,215 480,304 330,304 mix:8,0@0.6
poly tower_base 120,304 160,190 320,190 360,304 0
poly tower_mid 160,190 190,110 290,110 320,190 0
poly tower_top 190,110 215,55 265,55 290,110 0
rect mast_spire 236,15,8,45 0
line mast_guy_l1 236,20 185,110 c8
line mast_guy_r1 244,20 295,110 c8
line mast_guy_l2 238,35 150,190 c8
line mast_guy_r2 242,35 330,190 c8
ellipse dish_back 240,55,36,36 0
ellipse dish_rim 240,55,32,32 8
ellipse dish_glow 240,55,26,26 mix:1,9@0.5
ellipse dish_centre 240,55,8,8 15
line dish_spike_1 240,55 220,40 c15
line dish_spike_2 240,55 260,40 c15
line dish_spike_3 240,55 240,75 c15
line wave_ring1 200,55 280,55 c9
line wave_ring2 180,55 300,55 c1
rect win_strip1 185,195,110,6 1
rect win_strip2 180,210,120,6 9
rect win_strip3 175,225,130,6 0
rect win_strip4 170,240,140,6 1
rect win_glow_main 200,235,80,18 mix:14,9@0.4
rect win_studio 215,238,50,12 14
poly sil_tech 235,250 240,242 244,242 248,245 252,250 245,250 0
line tech_arms 236,246 250,246 c0
poly ice_ledge_l 145,188 175,188 165,220 155,200 148,225 142,192 15
poly ice_ledge_r 305,188 335,188 338,220 325,198 315,228 308,193 15
poly ice_top_l 185,108 210,108 205,135 198,118 190,140 182,112 11
poly ice_top_r 270,108 295,108 298,138 288,116 280,132 272,112 11
line drip1 148,226 148,260 c9
line drip2 165,221 165,275 c9
line drip3 315,229 315,280 c9
line drip4 338,221 338,255 c9
line drip5 190,141 190,180 c11
line drip6 298,139 298,175 c11
dots drops 148,268 148,285 165,286 315,292 338,266 190,188 298,184 c15
poly roof_thaw 200,108 280,108 275,114 205,114 9
line crack1 225,112 232,130 c15
line crack2 232,130 228,145 c9
line crack3 250,112 246,128 c15
line crack4 246,128 253,142 c9
rect ice_water_pool 160,285,160,19 fade:1,0/240,285/240,304
line water_shimmer 175,290 305,290 c9
line water_shimmer2 195,297 285,297 c1
rect side_bldg_l 0,250,110,54 0
rect side_bldg_r 370,250,110,54 0
rect side_roof_l 0,246,115,5 8
rect side_roof_r 365,246,115,5 8
poly side_ice_l 20,250 60,250 55,275 45,260 35,285 25,255 15
poly side_ice_r 410,250 450,250 445,280 435,262 425,288 415,255 15
line drip_l 35,286 35,302 c9
line drip_r 425,289 425,302 c9
ellipse signal_arc1 240,55,55,50 mix:,15@0.3 e15
ellipse signal_arc2 240,55,85,75 mix:,9@0.2 e9
ellipse signal_arc3 240,55,125,105 mix:,1@0.15 e1
line beacon_ray1 240,55 130,0 c11
line beacon_ray2 240,55 350,0 c11
line beacon_ray3 240,55 240,0 c15
dots melt_sparks 238,70 242,76 235,90 246,95 239,105 241,135 c15`,
  titleAt: "bottom"
};

// The colour the cover and the box art stand on, as the world states it (BRIEF.md §7); a world that states none has none: the game measures it from the rooms.
export const bg = 8;
