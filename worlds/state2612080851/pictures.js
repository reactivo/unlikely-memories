// Pictures for "The State Against Miller" (shared by the world's languages): one per room (17) and one per ending (3), as the world's AI drew them in the short notation
// (BRIEF.md §7); the poster of its page (cover) and its box art. Written by tools/world.mjs add from the hand-in.

export default {
  supply_closet: {
    version: 1,
    shot: "institution; narrow supply closet with utility shelves, carts, and locked metal door; {closet door}, {closet latch}; moves: bare bulb light (the candlelight, lamplight, firelight recipe: a flicker), dust in the beam (the dust in a sunbeam recipe: a pingpong)",
    draw: `rect ceiling 0,0,320,24 8
rect wall_back 0,24,320,70 8
rect floor_band3 0,94,320,12 8
rect floor_band2 0,106,320,14 7
rect floor_band1 0,120,320,16 8
line ceiling_edge 0,24 320,24 c0
line floor_edge 0,94 320,94 c0
line tile_seam1 0,106 320,106 c8
line tile_seam2 0,120 320,120 c0
line tile_vert1 60,94 40,136 c0
line tile_vert2 140,94 130,136 c0
line tile_vert3 220,94 230,136 c0
line tile_vert4 280,94 300,136 c0
rect wall_tile_strip 0,86,320,8 7
line wall_tile_line 0,86 320,86 c0
poly light_cone 160,18 90,94 230,94 7
ellipse bulb_glow 160,20,18,10 7
rect closet_door_frame 120,26,80,68 0
rect closet_door 124,28,72,66 7 e0
line door_seam_l 128,32 128,90 c8
line door_seam_r 192,32 192,90 c8
line door_mid 160,32 160,90 c8
rect door_recess_top 132,34,56,22 8 e0
rect door_recess_bot 132,62,56,26 8 e0
rect closet_latch 184,56,8,12 8 e0
rect latch_bolt 180,60,12,4 15 e0
rect cord 159,0,2,14 0
rect socket 158,14,4,3 0
ellipse bulb 160,18,3,3 15
rect shelf_l_back 10,28,40,66 0
rect shelf_l_side 48,26,4,68 8 e0
rect shelf_l_tier1 10,42,40,3 7 e0
rect shelf_l_tier2 10,60,40,3 7 e0
rect shelf_l_tier3 10,78,40,3 7 e0
rect bin_l1 14,48,16,12 2 e0
rect bin_l2 32,49,14,11 10 e0
rect bin_l3 16,66,26,12 7 e0
rect cart_r 240,54,64,46 0
rect cart_frame 244,56,56,40 8 e0
rect cart_tub 248,58,52,24 2 e0
rect cart_rim 246,57,56,3 10 e0
rect cart_shelf_bot 246,86,52,4 7 e0
ellipse wheel_l 254,96,4,4 0
ellipse wheel_r 292,96,4,4 0
line mop_handle 280,30 256,92 c7
rect mop_head 252,90,8,6 15
rect box_floor 84,98,28,20 8 e0
poly box_top 84,98 100,92 124,92 112,98 7 e0
poly box_side 112,98 124,92 124,112 112,118 0 e8
line box_crease 84,106 112,106 c0
rect lit_patch 130,96,60,26 15
line lit_edge_latch 181,60 185,60 c15
line lit_edge_frame 123,27 197,27 c15
line lit_edge_box 84,98 112,98 c15
dots dust_specks 145,35 152,42 168,38 174,48 140,55 158,58 164,62 178,65 136,70 148,74 162,72 170,78 144,82 155,86 166,88 175,90 149,49 157,32 163,45 150,66 161,53 142,62 168,56 172,71 138,80 159,81 c8`,
    cycles: [
      {
        name: "bare bulb light",
        areas: ["bulb_glow", "light_cone", "lit_patch", "lit_edge_latch", "lit_edge_frame", "lit_edge_box"],
        colors: [15, 7],
        style: "flicker",
        ms: [700, 2200]
      },
      {
        name: "dust in the beam",
        areas: ["dust_specks"],
        colors: [8, 8, 8, 7, 15],
        style: "pingpong",
        scatter: true,
        ms: 380
      }
    ],
    loops: [],
    overlays: [
      { object: "intercom_speaker", at: [18, 30] },
      { object: "copper_wire", at: [34, 30] },
      { object: "heavy_wrench", at: [260, 72] }
    ]
  },
  back_hallway: {
    version: 1,
    shot: "institution; basement back hallway with cinderblock walls, heavy records door north, stairs down billowing steam; {records door}, {apprentice clerk}; moves: rising steam drafts (the smoke recipe: a rising plume), rail glint (the glint along an edge recipe: a sweep)",
    draw: `rect bg 0,0,320,136 8
rect ceiling 0,0,320,24 0
rect ceil_light_fix 120,4,80,6 8
rect ceil_light 124,6,72,3 15
rect floor 0,96,320,40 8
poly floor_band1 0,112 320,112 320,136 0,136 0
poly floor_band2 0,102 320,102 320,112 0,112 8
line baseboard 0,96 320,96 c0
rect wall_cinder 0,24,320,72 7
line block_h1 0,36 320,36 c8
line block_h2 0,48 320,48 c8
line block_h3 0,60 320,60 c8
line block_h4 0,72 320,72 c8
line block_h5 0,84 320,84 c8
line block_v1 30,24 30,36 c8
line block_v2 90,24 90,36 c8
line block_v3 150,24 150,36 c8
line block_v4 210,24 210,36 c8
line block_v5 270,24 270,36 c8
line block_v6 60,36 60,48 c8
line block_v7 120,36 120,48 c8
line block_v8 180,36 180,48 c8
line block_v9 240,36 240,48 c8
line block_v10 300,36 300,48 c8
line block_v11 30,48 30,60 c8
line block_v12 90,48 90,60 c8
line block_v13 150,48 150,60 c8
line block_v14 210,48 210,60 c8
line block_v15 270,48 270,60 c8
line block_v16 60,60 60,72 c8
line block_v17 120,60 120,72 c8
line block_v18 180,60 180,72 c8
line block_v19 240,60 240,72 c8
line block_v20 300,60 300,72 c8
line block_v21 30,72 30,84 c8
line block_v22 90,72 90,84 c8
line block_v23 150,72 150,84 c8
line block_v24 210,72 210,84 c8
line block_v25 270,72 270,84 c8
rect west_arch 0,26,36,70 0
rect east_arch 284,26,36,70 0
poly stairs_down_well 216,92 280,92 290,136 210,136 0
line step_edge1 218,102 282,102 c8
line step_edge2 216,112 284,112 c8
line step_edge3 214,124 286,124 c8
poly rail_stair_post1 214,84 216,84 216,124 214,124 7
poly rail_stair_post2 286,84 288,84 288,102 286,102 7
line rail_stair_top 214,84 288,84 c15
rect records_door_frame 126,24,68,72 0
rect records_door 130,28,60,68 8
rect records_door_inset1 136,34,22,24 0
rect records_door_inset2 162,34,22,24 0
rect records_door_inset3 136,64,22,26 0
rect records_door_inset4 162,64,22,26 0
rect records_door_window 148,38,12,16 7
rect records_door_handle 182,60,4,8 15
rect records_door_open 128,26,64,70 0
poly records_door_open_leaf 130,28 144,34 144,92 130,96 8 e0
line rail_w_g0 36,66 48,66 c7
line rail_w_g1 48,66 60,66 c7
line rail_w_g2 60,66 72,66 c7
line rail_w_g3 72,66 84,66 c7
line rail_w_g4 84,66 96,66 c7
line rail_w_g5 96,66 108,66 c7
line rail_w_g6 108,66 120,66 c7
line rail_w_post1 44,66 44,78 c8
line rail_w_post2 80,66 80,78 c8
line rail_w_post3 114,66 114,78 c8
rect apprentice_clerk_head 74,48,8,9 15
rect apprentice_clerk_hair 73,47,10,4 0
rect apprentice_clerk_body 72,57,12,23 2
rect apprentice_clerk_collar 76,57,4,5 15
rect apprentice_clerk_arm_l 69,59,3,18 2
rect apprentice_clerk_arm_r 84,59,3,18 2
rect apprentice_clerk_binder 83,69,6,9 15
rect apprentice_clerk_legs 73,80,10,16 0
line apprentice_clerk_split 78,84 78,96 c8`,
    cycles: [
      {
        name: "rail glint",
        areas: ["rail_w_g0", "rail_w_g1", "rail_w_g2", "rail_w_g4", "rail_w_g5", "rail_w_g6"],
        colors: [15, 15, 7],
        rest: 33,
        style: "rotate",
        sweep: true,
        ms: 110
      }
    ],
    loops: [
      {
        name: "rising steam drafts",
        at: [236, 68],
        frames: [
          [
            "....88..........",
            "...8878.........",
            "...8778.........",
            "..87778.........",
            "..8778..........",
            ".8778...........",
            ".878............",
            ".878............",
            ".878............",
            ".878............",
            ".878............",
            "..878...........",
            "..878...........",
            "...878..........",
            "...878..........",
            "....878.........",
            "....878.........",
            ".....878........",
            ".....878........",
            "......878.......",
            "......878.......",
            ".......878......",
            ".......878......",
            "........878.....",
            "........878.....",
            ".........878....",
            ".........878....",
            "..........878...",
            "..........878...",
            "...........87..."
          ],
          [
            "...8778.........",
            "..87778.........",
            "..8778..........",
            ".8778...........",
            ".878............",
            ".878............",
            ".878............",
            ".878............",
            ".878............",
            "..878...........",
            "..878...........",
            "...878..........",
            "...878..........",
            "....878.........",
            "....878.........",
            ".....878........",
            ".....878........",
            "......878.......",
            "......878.......",
            ".......878......",
            ".......878......",
            "........878.....",
            "........878.....",
            ".........878....",
            ".........878....",
            "..........878...",
            "..........878...",
            "...........878..",
            "...........878..",
            "............87.."
          ],
          [
            "..8778..........",
            ".8778...........",
            ".878............",
            ".878............",
            ".878............",
            ".878............",
            ".878............",
            "..878...........",
            "..878...........",
            "...878..........",
            "...878..........",
            "....878.........",
            "....878.........",
            ".....878........",
            ".....878........",
            "......878.......",
            "......878.......",
            ".......878......",
            ".......878......",
            "........878.....",
            "........878.....",
            ".........878....",
            ".........878....",
            "..........878...",
            "..........878...",
            "...........878..",
            "...........878..",
            "............878.",
            "............878.",
            ".............87."
          ],
          [
            ".878............",
            ".878............",
            ".878............",
            ".878............",
            ".878............",
            "..878...........",
            "..878...........",
            "...878..........",
            "...878..........",
            "....878.........",
            "....878.........",
            ".....878........",
            ".....878........",
            "......878.......",
            "......878.......",
            ".......878......",
            ".......878......",
            "........878.....",
            "........878.....",
            ".........878....",
            ".........878....",
            "..........878...",
            "..........878...",
            "...........878..",
            "...........878..",
            "............878.",
            "............878.",
            ".............878",
            ".............878",
            "..............87"
          ],
          [
            ".878............",
            "..878...........",
            "..878...........",
            "...878..........",
            "...878..........",
            "....878.........",
            "....878.........",
            ".....878........",
            ".....878........",
            "......878.......",
            "......878.......",
            ".......878......",
            ".......878......",
            "........878.....",
            "........878.....",
            ".........878....",
            ".........878....",
            "..........878...",
            "..........878...",
            "...........878..",
            "...........878..",
            "............878.",
            "............878.",
            ".............878",
            ".............878",
            "..............87",
            "..............87",
            ".............878",
            ".............878",
            "............878."
          ],
          [
            "...878..........",
            "....878.........",
            "....878.........",
            ".....878........",
            ".....878........",
            "......878.......",
            "......878.......",
            ".......878......",
            ".......878......",
            "........878.....",
            "........878.....",
            ".........878....",
            ".........878....",
            "..........878...",
            "..........878...",
            "...........878..",
            "...........878..",
            "............878.",
            "............878.",
            ".............878",
            ".............878",
            "..............87",
            "..............87",
            ".............878",
            ".............878",
            "............878.",
            "............878.",
            "...........878..",
            "...........878..",
            "..........878..."
          ]
        ],
        style: "loop",
        ms: 280
      }
    ],
    overlays: []
  },
  records_room: {
    version: 1,
    shot: "institution; tall metal filing cabinets fill the records room beside a heavy {vault door} and its lit {vault keypad}; moves: the keypad's indicator light (a neon sign recipe: on and off)",
    draw: `rect wall 0,0,320,105 8
rect ceiling 0,0,320,16 7
line ceil_line 0,16 320,16 c0
rect floor_far 0,105,320,10 8
rect floor_mid 0,115,320,11 7
rect floor_near 0,126,320,10 8
line floor_t1 0,105 320,105 c0
line floor_t2 0,115 320,115 c0
line floor_t3 0,126 320,126 c0
line tile_v1 40,105 30,136 c0
line tile_v2 90,105 80,136 c0
line tile_v3 140,105 130,136 c0
line tile_v4 190,105 185,136 c0
line tile_v5 240,105 245,136 c0
line tile_v6 290,105 300,136 c0
rect cab1 16,18,42,87 7 e0
rect cab2 58,18,42,87 7 e0
rect cab3 100,18,42,87 7 e0
rect cab4 142,18,42,87 7 e0
rect d1_1 18,22,38,12 8 e0
rect d1_2 18,36,38,12 8 e0
rect d1_3 18,50,38,12 8 e0
rect d1_4 18,64,38,12 8 e0
rect d1_5 18,78,38,12 8 e0
rect d1_6 18,92,38,11 8 e0
rect d2_1 60,22,38,12 8 e0
rect d2_2 60,36,38,12 8 e0
rect d2_3 60,50,38,12 8 e0
rect d2_4 60,64,38,12 8 e0
rect d2_5 60,78,38,12 8 e0
rect d2_6 60,92,38,11 8 e0
rect d3_1 102,22,38,12 8 e0
rect d3_2 102,36,38,12 8 e0
rect d3_3 102,50,38,12 8 e0
rect d3_4 102,64,38,12 8 e0
rect d3_5 102,78,38,12 8 e0
rect d3_6 102,92,38,11 8 e0
rect d4_1 144,22,38,12 8 e0
rect d4_2 144,36,38,12 8 e0
rect d4_3 144,50,38,12 8 e0
rect d4_4 144,64,38,12 8 e0
rect d4_5 144,78,38,12 8 e0
rect d4_6 144,92,38,11 8 e0
line h1_1 32,28 42,28 c15
line h1_2 32,42 42,42 c15
line h1_3 32,56 42,56 c15
line h1_4 32,70 42,70 c15
line h1_5 32,84 42,84 c15
line h1_6 32,98 42,98 c15
line h2_1 74,28 84,28 c15
line h2_2 74,42 84,42 c15
line h2_3 74,56 84,56 c15
line h2_4 74,70 84,70 c15
line h2_5 74,84 84,84 c15
line h2_6 74,98 84,98 c15
line h3_1 116,28 126,28 c15
line h3_2 116,42 126,42 c15
line h3_3 116,56 126,56 c15
line h3_4 116,70 126,70 c15
line h3_5 116,84 126,84 c15
line h3_6 116,98 126,98 c15
line h4_1 158,28 168,28 c15
line h4_2 158,42 168,42 c15
line h4_3 158,56 168,56 c15
line h4_4 158,70 168,70 c15
line h4_5 158,84 168,84 c15
line h4_6 158,98 168,98 c15
rect fl_fix 76,4,168,6 15 e0
rect fl_core 80,6,160,2 15
rect vault_arch 218,22,84,83 0
rect vault_door 222,25,76,80 8 e0
rect vault_door_rim 226,29,68,72 7 e0
rect vault_door_core 232,35,56,60 8 e0
ellipse vault_door_hub 260,65,14,14 7 e0
ellipse vault_door_wheel 260,65,9,9 0
line vault_door_spk1 260,51 260,79 c15
line vault_door_spk2 246,65 274,65 c15
line vault_door_spk3 250,55 270,75 c15
line vault_door_spk4 250,75 270,55 c15
rect vault_hinge1 292,34,5,12 7 e0
rect vault_hinge2 292,78,5,12 7 e0
rect kp_glow 198,54,16,28 2
rect vault_keypad 200,56,12,24 0 e7
rect kp_screen 202,59,8,5 10
rect kp_b1 202,67,2,2 7
rect kp_b2 205,67,2,2 7
rect kp_b3 208,67,2,2 7
rect kp_b4 202,71,2,2 7
rect kp_b5 205,71,2,2 7
rect kp_b6 208,71,2,2 7
rect kp_b7 202,75,2,2 7
rect kp_b8 205,75,2,2 7
rect kp_b9 208,75,2,2 7
rect kp_led 205,65,2,1 10`,
    cycles: [
      {
        name: "the keypad indicator",
        areas: ["kp_screen", "kp_glow", "kp_led"],
        colors: [10, 2, 8],
        style: "blink",
        ms: 1200
      }
    ],
    loops: [],
    overlays: []
  },
  archive_vault: {
    version: 1,
    shot: "institution; tall metal storage {racks} stacked with archive boxes in a vault, west exit to the side; moves: the fluorescent tube flicker (faulty neon sign recipe)",
    draw: `rect bg 0,0,320,136 8
rect floor_far 0,86,320,16 0
rect floor_mid 0,102,320,18 8
rect floor_near 0,120,320,16 7
line floor_seam_1 0,102 320,102 c0
line floor_seam_2 0,120 320,120 c8
rect door_frame 8,30,38,76 0
rect door_ajar 10,32,34,74 7
rect door_depth 40,32,4,74 8
line door_top 8,30 46,30 c15
rect ceil_beam 0,0,320,14 0
rect ceil_strip 0,14,320,4 8
rect fluo_housing 110,6,100,5 0
rect fluo_glow 100,11,120,8 7
line fluo_tube_a 112,8 158,8 c15
line fluo_tube_b 162,8 208,8 c15
rect back_wall_panel 50,18,270,68 8
line back_wall_seam 180,18 180,86 c0
rect racks_c 190,26,80,76 0
rect racks_c_shelf1 192,42,76,3 7
rect racks_c_shelf2 192,60,76,3 7
rect racks_c_shelf3 192,78,76,3 7
rect box_c1 194,30,18,12 7
rect box_c2 216,31,16,11 7
rect box_c3 236,29,20,13 7
rect box_c4 195,47,22,13 7
rect box_c5 221,48,18,12 7
rect box_c6 243,46,22,14 7
rect box_c7 196,65,20,13 7
rect box_c8 220,64,24,14 7
rect box_c9 248,66,18,12 7
rect racks_b 110,22,65,84 0
rect racks_b_shelf1 112,40,61,3 7
rect racks_b_shelf2 112,60,61,3 7
rect racks_b_shelf3 112,80,61,3 7
rect box_b1 114,27,16,13 7
rect box_b2 134,26,18,14 7
rect box_b3 156,28,15,12 7
rect box_b4 114,45,20,15 7
rect box_b5 138,47,16,13 7
rect box_b6 158,44,14,16 7
rect box_b7 114,66,18,14 7
rect box_b8 136,65,19,15 7
rect box_b9 159,67,13,13 7
rect racks_a 58,34,38,76 0
rect racks_a_shelf1 60,52,34,3 7
rect racks_a_shelf2 60,72,34,3 7
rect racks_a_shelf3 60,92,34,3 7
rect box_a1 62,39,14,13 7
rect box_a2 78,38,14,14 7
rect box_a3 62,59,16,13 7
rect box_a4 80,58,12,14 7
rect box_a5 62,79,15,13 7
rect box_a6 79,78,13,14 7
rect table_top 220,96,68,6 7
rect table_face 220,102,68,3 0
rect table_leg_l 224,105,4,24 0
rect table_leg_r 280,105,4,24 0
rect table_brace 228,114,52,2 8
rect desk_pad 236,94,36,2 0`,
    cycles: [
      {
        name: "the fluorescent flicker",
        areas: ["fluo_tube_b"],
        colors: [15, 8],
        style: "flicker",
        ms: [800, 4000]
      }
    ],
    loops: [],
    overlays: [{ object: "maintenance_ledger", at: [246, 82] }]
  },
  break_room: {
    version: 1,
    shot: "institution; a municipal courthouse break room with a vinyl couch, a vending machine, and a coffee pot on a laminate counter; {couch}, {vending machine}, {coffee pot}, {doorway}; moves: the coffee pot's hot plate light (the candle recipe: a flicker)",
    draw: `rect bg 0,0,320,136 8
rect ceiling 0,0,320,18 7
line c_seam1 0,18 320,18 c0
rect fluor_a 50,4,60,6 15
rect fluor_b 190,4,60,6 15
rect wall_top 0,19,320,53 7
line baseboard_t 0,72 320,72 c0
rect wainscot 0,73,320,25 8
line baseboard_b 0,98 320,98 c0
rect floor_band1 0,99,320,12 8
rect floor_band2 0,111,320,12 7
rect floor_band3 0,123,320,13 8
line tile_v1 40,99 30,136 c0
line tile_v2 90,99 80,136 c0
line tile_v3 140,99 130,136 c0
line tile_v4 190,99 180,136 c0
line tile_v5 240,99 230,136 c0
line tile_v6 290,99 280,136 c0
rect doorway 272,30,48,68 0
rect doorway_floor 272,98,48,38 7
rect vend_shadow 16,88,44,14 0
rect vend_body 18,28,40,68 8
rect vend_side 18,28,4,68 0
rect vend_panel 24,32,32,36 0
rect vend_row1 26,36,28,4 7
rect vend_row2 26,44,28,4 7
rect vend_row3 26,52,28,4 7
rect vend_row4 26,60,28,4 7
rect vend_slot 26,76,28,12 0
rect vend_trim 54,32,2,56 15
rect couch_shadow 72,112,88,14 0
rect couch_back 76,64,80,24 2
rect couch_b_l 76,64,6,24 0
rect couch_b_t 76,64,80,3 10
line couch_seam1 102,67 102,88 c0
line couch_seam2 128,67 128,88 c0
rect couch_seat 74,86,84,16 2
rect couch_seat_t 74,86,84,3 10
rect couch_arm_l 68,76,10,24 2
rect couch_arm_lt 68,76,10,2 10
rect couch_arm_ls 68,78,2,22 0
rect couch_arm_r 154,76,10,24 2
rect couch_arm_rt 154,76,10,2 10
rect couch_arm_rs 162,78,2,22 0
rect couch_leg1 72,100,4,12 0
rect couch_leg2 156,100,4,12 0
rect couch_leg3 82,98,3,6 0
rect couch_leg4 147,98,3,6 0
rect counter_shadow 180,104,74,12 0
rect counter_front 184,70,70,36 8
line counter_edge 184,70 254,70 c0
line counter_side 184,70 184,106 c0
rect counter_top 182,66,74,5 7
rect counter_rim 182,70,74,2 0
rect counter_door 190,74,26,30 0
rect counter_door2 222,74,26,30 0
rect cabinet_h1 213,86,2,6 7
rect cabinet_h2 223,86,2,6 7
rect coffee_maker 196,48,20,20 0
rect maker_top 195,46,22,3 8
rect maker_plate 198,64,16,2 8
line maker_post 212,48 212,64 c7
rect coffee_pot 199,53,14,12 7
rect pot_liquid 200,58,12,6 0
rect pot_rim 200,53,12,2 8
line pot_handle 213,54 215,58 c0
line pot_handle_b 215,58 213,62 c0
ellipse pot_ind 197,63,1,1 4
rect pot_ind_glow 196,62,3,3 2`,
    cycles: [
      {
        name: "the plate light",
        areas: ["pot_ind_glow"],
        colors: [4, 2],
        style: "flicker",
        ms: [600, 1800]
      }
    ],
    loops: [],
    overlays: []
  },
  clerk_office: {
    version: 1,
    shot: "lamplight; a clerk's wood desk under a green banker's lamp, piled with folders and an open ledger, with a {calendar pad} and a corridor door to the west; moves: the lamp's pool of light (the candlelight recipe: a flicker)",
    draw: `rect back_wall 0,0,320,84 8
rect wall_panelling 0,52,320,32 6
line wainscot_top 0,52 320,52 c0
line wainscot_mid 0,68 320,68 c0
line wainscot_bot 0,84 320,84 c0
rect wdoor_frame 10,18,42,66 0
rect wdoor_recess 12,20,38,64 1
poly wdoor_ajar 12,20 28,14 28,82 12,84 6 e0
line wdoor_grain 20,24 20,76 c0
rect floor_far 0,84,320,16 6
rect floor_mid 0,100,320,20 6
rect floor_near 0,120,320,16 0
line floor_plank_1 0,100 320,100 c0
line floor_plank_2 0,120 320,120 c0
rect f_cabinet 58,34,38,50 8 e0
line fc_line1 58,50 96,50 c0
line fc_line2 58,66 96,66 c0
rect fc_h1 74,42,6,2 7
rect fc_h2 74,58,6,2 7
rect fc_h3 74,74,6,2 7
rect desk_body 90,66,180,56 6 e0
rect desk_plinth 94,118,172,6 0
line desk_trim 90,74 270,74 c0
line desk_div_l 140,74 140,118 c0
line desk_div_r 220,74 220,118 c0
rect d_draw_1 94,78,42,10 6 e0
rect d_draw_2 94,92,42,10 6 e0
rect d_draw_3 94,106,42,10 6 e0
rect d_draw_4 224,78,42,10 6 e0
rect d_draw_5 224,92,42,10 6 e0
rect d_draw_6 224,106,42,10 6 e0
line dh_1 112,83 118,83 c14
line dh_2 112,97 118,97 c14
line dh_3 112,111 118,111 c14
line dh_4 242,83 248,83 c14
line dh_5 242,97 248,97 c14
line dh_6 242,111 248,111 c14
rect desk_knee 142,76,76,46 0
poly desk_top 84,62 276,62 272,66 88,66 6 e0
ellipse lamp_pool 180,64,62,14 14
rect stack_left_1 98,54,28,8 14 e0
rect stack_left_2 96,48,30,6 6 e0
rect stack_left_3 100,42,26,6 14 e0
line stack_stamp1 106,51 114,51 c4
line stack_stamp2 108,45 116,45 c4
rect folder_pile 226,52,32,10 14 e0
rect folder_pile_2 228,45,30,7 6 e0
rect folder_pile_3 227,39,28,6 14 e0
poly ledger_ajar_l 152,60 178,58 178,66 150,65 15 e0
poly ledger_ajar_r 178,58 204,60 206,65 178,66 15 e0
line ledger_spine 178,58 178,66 c0
line ledger_txt_l1 154,61 174,60 c8
line ledger_txt_l2 154,63 174,62 c8
line ledger_txt_r1 182,60 202,61 c8
line ledger_txt_r2 182,62 202,63 c8
poly calendar_pad 130,60 146,60 148,65 128,65 15 e0
line calendar_pad_top 130,60 146,60 c4
line calendar_pad_grid1 133,62 144,62 c8
line calendar_pad_grid2 131,64 145,64 c8
rect lamp_base 174,58,14,4 14 e0
line lamp_stem 181,58 181,42 c14
poly lamp_shade 168,36 194,36 198,42 164,42 2 e0
rect lamp_inner 168,42,26,2 14
line lamp_glow_edge 165,42 197,42 c14
rect shelf_board 266,22,54,4 6 e0
rect binder_1 270,10,6,12 4 e0
rect binder_2 276,8,6,14 1 e0
rect binder_3 282,10,5,12 8 e0
rect binder_4 287,9,7,13 14 e0
rect binder_5 294,11,6,11 6 e0
rect stamp_pad 212,62,10,4 0
rect stamp_lid 213,61,8,2 4`,
    cycles: [
      {
        name: "the lamp's pool of light",
        areas: ["lamp_pool", "lamp_inner", "lamp_glow_edge"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      }
    ],
    loops: [],
    overlays: []
  },
  central_atrium: {
    version: 1,
    shot: "institution; the vast marble central atrium with arched courtroom doors and stately columns; {courtroom}, {columns}, {hallways}; moves: dust in the morning sunbeam (the dust in a sunbeam recipe: a scatter)",
    draw: `rect bg 0,0,320,136 8
rect ceiling 0,0,320,24 7
line cornice 0,24 320,24 c0
poly arch_north 128,30 192,30 206,86 114,86 0
poly arch_inner 134,34 186,34 198,86 122,86 8
rect wall_back 0,25,320,61 8
line wall_seam1 0,54 320,54 c0
rect north_door_frame 138,44,44,42 0
rect north_door_l 140,46,19,40 6
rect north_door_r 161,46,19,40 6
line door_seam 160,46 160,86 c0
rect north_door_transom 140,36,40,8 7
line transom_div1 150,36 150,44 c0
line transom_div2 160,36 160,44 c0
line transom_div3 170,36 170,44 c0
poly hallway_w 0,48 40,54 40,86 0,86 0
poly hallway_w_inner 0,52 34,57 34,86 0,86 8
poly hallway_e 280,54 320,48 320,86 280,86 0
poly hallway_e_inner 286,57 320,52 320,86 286,86 8
poly stairs_down 144,86 176,86 172,94 148,94 0
line stair_edge1 146,88 174,88 c7
line stair_edge2 147,91 173,91 c7
line stair_edge3 148,94 172,94 c7
rect col_l1_cap 60,24,20,4 15
rect col_l1_shaft 63,28,14,58 7
line col_l1_sh1 63,28 63,86 c15
line col_l1_sh2 76,28 76,86 c0
rect col_l1_base 60,82,20,4 15
rect col_r1_cap 240,24,20,4 15
rect col_r1_shaft 243,28,14,58 7
line col_r1_sh1 243,28 243,86 c15
line col_r1_sh2 256,28 256,86 c0
rect col_r1_base 240,82,20,4 15
rect floor_band1 0,86,320,12 8
rect floor_band2 0,98,320,16 7
rect floor_band3 0,114,320,22 8
line tile_grid_h1 0,86 320,86 c0
line tile_grid_h2 0,98 320,98 c0
line tile_grid_h3 0,114 320,114 c0
line tile_v1 80,86 68,98 c0
line tile_v2 140,86 132,98 c0
line tile_v3 180,86 188,98 c0
line tile_v4 240,86 252,98 c0
line tile_v5 50,98 34,114 c0
line tile_v6 120,98 108,114 c0
line tile_v7 200,98 212,114 c0
line tile_v8 270,98 286,114 c0
line tile_v9 20,114 0,135 c0
line tile_v10 90,114 74,135 c0
line tile_v11 160,114 160,135 c0
line tile_v12 230,114 246,135 c0
line tile_v13 300,114 320,135 c0
rect planter_l 42,92,12,14 0
rect planter_l_fill 43,93,10,12 8
poly fern_l 44,93 42,86 48,88 52,84 50,93 2
rect planter_r 266,92,12,14 0
rect planter_r_fill 267,93,10,12 8
poly fern_r 268,93 266,86 272,88 276,84 274,93 2
poly col_fore_l 0,16 28,16 28,136 0,136 7
line col_fore_l_hi 25,16 25,136 c15
line col_fore_l_edge 28,16 28,136 c0
poly col_fore_r 292,16 320,16 320,136 292,136 7
line col_fore_r_hi 295,16 295,136 c15
line col_fore_r_edge 292,16 292,136 c0
poly crowd_sil_l 88,72 92,67 96,72 98,86 86,86 0
poly crowd_sil_m 102,74 105,70 108,74 110,86 100,86 0
poly crowd_sil_r 216,73 219,68 223,73 226,86 214,86 0
poly crowd_sil_r2 228,75 231,71 234,75 236,86 226,86 0
poly sun_patch 104,104 154,104 174,132 94,132 15
dots dust_specks 112,108 120,114 135,110 144,122 155,116 128,126 108,120 138,118 148,128 116,112 124,120 132,106 140,112 160,124 102,126 118,128 136,124 150,114 122,106 142,126 110,116 130,118 146,108 158,118 114,122 126,112 134,128 152,122 106,110 162,128 c8`,
    cycles: [
      {
        name: "the dust specks",
        areas: ["dust_specks"],
        colors: [8, 8, 8, 7, 15],
        style: "pingpong",
        scatter: true,
        ms: 380
      }
    ],
    loops: [],
    overlays: []
  },
  defense_table: {
    version: 1,
    shot: "institution; a wooden defense table and bench with papers and a briefcase in morning sunlight; {briefcase}, {table}, {bench}, {wall}; moves: dust motes in the morning sunlight (the dust in a sunbeam recipe: a scatter)",
    draw: `rect bg 0,0,320,136 8
rect wall 0,0,240,100 6
rect wall_panel_1 10,8,46,80 8
rect wall_inner_1 12,10,42,76 6
rect wall_panel_2 66,8,46,80 8
rect wall_inner_2 68,10,42,76 6
rect wall_panel_3 122,8,46,80 8
rect wall_inner_3 124,10,42,76 6
rect wall_panel_4 178,8,46,80 8
rect wall_inner_4 180,10,42,76 6
line wall_trim_top 0,6 240,6 c7
line wall_trim_bot 0,92 240,92 c0
rect atrium_view 240,0,80,100 7
rect atrium_pillar 240,0,12,100 8
rect atrium_pillar_highlight 241,0,3,100 15
rect atrium_floor_far 240,84,80,16 8
line atrium_arch 252,0 252,100 c0
rect atrium_bench 270,72,36,14 6
rect floor_base 0,96,320,40 8
rect floor_band_mid 0,104,320,32 7
rect floor_band_fore 0,118,320,18 8
line floor_line_1 0,104 320,104 c0
line floor_line_2 0,118 320,118 c0
poly sun_patch 70,96 170,96 220,136 90,136 mix:15,7@0.5
rect bench_back 24,70,180,8 6
line bench_back_top 24,70 204,70 c7
rect bench_seat 20,78,188,8 6
line bench_seat_top 20,78 208,78 c7
rect bench_leg_l 28,86,6,18 0
rect bench_leg_r 194,86,6,18 0
rect table_top_shadow 46,94,148,4 0
poly table_top 40,88 196,88 188,96 32,96 6
line table_top_edge 32,96 188,96 c7
line table_top_rear 40,88 196,88 c0
rect table_front 32,96,156,12 6
line table_front_bot 32,108 188,108 c0
rect table_leg_l 38,108,8,24 6
rect table_leg_l_shade 44,108,2,24 0
rect table_leg_r 174,108,8,24 6
rect table_leg_r_shade 180,108,2,24 0
rect paper_stack 60,89,22,6 15
rect paper_sheet 58,91,20,3 7
line paper_edge 60,95 82,95 c0
rect legal_pad 88,90,16,5 15
line legal_pad_bind 88,90 104,90 c12
rect pen 92,93,10,1 0
rect briefcase_shadow 118,94,38,4 0
rect briefcase 120,80,34,14 6
line briefcase_top 120,80 154,80 c7
line briefcase_bot 120,94 154,94 c0
line briefcase_left 120,80 120,94 c0
line briefcase_right 154,80 154,94 c0
rect briefcase_clasp_l 126,85,3,3 15
rect briefcase_clasp_r 145,85,3,3 15
rect briefcase_handle 132,77,10,3 0
rect briefcase_handle_inner 134,79,6,2 6
dots motes 82,100 95,106 112,102 125,114 138,108 152,118 165,110 104,116 118,124 142,126 158,122 170,116 130,105 146,112 160,104 88,110 178,122 185,114 c7`,
    cycles: [
      {
        name: "sunbeam dust",
        areas: ["motes"],
        colors: [7, 7, 7, 15, 7],
        style: "pingpong",
        scatter: true,
        ms: 380
      }
    ],
    loops: [],
    overlays: []
  },
  prosecutor_office: {
    version: 1,
    shot: "institution; prosecutor's tidy office with dark shelves, desk, and gray shredder bin; {shredder bin}; moves: dust motes in the window glare (the dust in a sunbeam recipe: a pingpong)",
    draw: `rect wall 0,0,320,86 8
rect floor_far 0,86,320,16 0
rect floor_mid 0,102,320,18 8
rect floor_near 0,120,320,16 7
rect window_frame 170,10,70,54 7
rect window_inner 172,12,66,50 15
line blind_1 172,16 238,16 c7
line blind_2 172,21 238,21 c7
line blind_3 172,26 238,26 c7
line blind_4 172,31 238,31 c7
line blind_5 172,36 238,36 c7
line blind_6 172,41 238,41 c7
line blind_7 172,46 238,46 c7
line blind_8 172,51 238,51 c7
line blind_9 172,56 238,56 c7
line blind_cord_l 188,12 188,58 c8
line blind_cord_r 222,12 222,58 c8
poly sun_patch 170,68 250,68 280,120 180,120 mix:7,15@0.5
rect door_arch 8,24,44,78 0
rect door_frame 10,26,40,76 7
poly door_opening 12,28 48,28 48,102 12,102 0
rect shelf_unit 60,18,42,70 0
rect shelf_inner 62,20,38,66 8
rect shelf_top 60,18,42,3 7
line shelf_div1 62,36 100,36 c7
line shelf_div2 62,54 100,54 c7
line shelf_div3 62,72 100,72 c7
rect books_1 64,24,8,12 2
rect books_2 73,22,10,14 7
rect books_3 84,25,7,11 0
rect books_4 64,42,12,12 7
rect books_5 78,40,14,14 2
rect books_6 64,60,16,12 0
rect books_7 82,58,10,14 7
rect cert_frame 120,24,24,18 7
rect cert_mat 122,26,20,14 15
rect cert_paper 125,28,14,10 7
rect chair_back 146,58,20,24 0
rect chair_cushion 148,60,16,20 8
rect desk_body 128,78,68,30 0
poly desk_top 124,76 198,76 204,82 120,82 7
rect desk_front 124,82,76,24 8
line desk_drawer_div 162,82 162,106 c0
rect desk_base 126,104,72,2 0
rect blotter 142,77,24,4 0
rect desk_lamp 184,72,6,4 7
line desk_lamp_neck 187,72 189,68 c7
rect desk_lamp_head 186,66,8,3 15
rect bin_waste 208,88,12,18 0
rect bin_waste_in 209,89,10,16 8
rect shredder_bin 226,82,22,28 7 e0
rect shredder_bin_head 224,80,26,6 8 e0
line shredder_bin_slot 230,83 244,83 c0
line shredder_bin_seam 226,94 248,94 c8
rect shredder_bin_open 226,86,22,24 7 e0
poly shredder_bin_open_lid 222,68 248,74 248,80 222,74 8 e0
rect shredder_bin_open_dark 228,86,18,10 0
line shredder_bin_open_slot 225,72 239,76 c0
dots dust_motes 184,40 196,52 210,34 224,48 190,70 205,82 218,64 235,58 c8`,
    cycles: [
      {
        name: "the dust motes",
        areas: ["dust_motes"],
        colors: [8, 8, 8, 7, 15],
        style: "pingpong",
        scatter: true,
        ms: 380
      }
    ],
    loops: [],
    overlays: [{ object: "torn_memo", at: [134, 75] }, { object: "bribe_envelope", at: [166, 75] }]
  },
  courtroom: {
    version: 1,
    shot: "institution; court gallery and railing before the elevated judge's stand with the shut {bench gate}, dark spectator {benches}, {bailiff} on guard; moves: overhead fluorescent strip (the faulty neon recipe: a flicker)",
    draw: `rect ceiling 0,0,320,24 8
rect wall_back 0,24,320,44 7
line trim_top 0,24 320,24 c0
line trim_mid 0,68 320,68 c0
rect panelling 0,42,320,26 8
line panel_div1 60,42 60,68 c0
line panel_div2 120,42 120,68 c0
line panel_div3 200,42 200,68 c0
line panel_div4 260,42 260,68 c0
rect fluor_back 100,6,120,6 7
rect fluor_tube 102,8,116,2 15
rect door_east 280,28,32,40 8
poly door_east_frame 278,26 314,26 314,68 278,68 0
rect door_east_inner 280,28,32,40 7
rect door_east_recess 284,32,24,32 8
rect floor_far 0,68,320,16 8
rect floor_mid 0,84,320,24 7
rect floor_near 0,108,320,28 8
line floor_seam1 0,84 320,84 c0
line floor_seam2 0,108 320,108 c0
rect judge_bench_base 110,48,100,24 8
rect judge_bench_top 106,44,108,4 7
line judge_bench_edge 106,44 214,44 c0
rect witness_box 76,52,28,20 8
rect clerk_desk 216,54,28,18 8
rect rail_left 40,78,95,4 8
rect rail_right 185,78,95,4 8
rect rail_post1 40,78,6,24 8
rect rail_post2 130,78,6,24 8
rect rail_post3 184,78,6,24 8
rect rail_post4 274,78,6,24 8
line rail_balusters_l1 60,82 60,102 c0
line rail_balusters_l2 80,82 80,102 c0
line rail_balusters_l3 105,82 105,102 c0
line rail_balusters_r1 210,82 210,102 c0
line rail_balusters_r2 230,82 230,102 c0
line rail_balusters_r3 250,82 250,102 c0
rect bench_gate 136,80,48,22 8
line bench_gate_post_l 136,80 136,102 c0
line bench_gate_post_r 183,80 183,102 c0
line bench_gate_mid 160,80 160,102 c0
line bench_gate_top 136,80 183,80 c7
rect counsel_table_l 55,70,42,12 8
rect counsel_table_r 222,70,42,12 8
rect spec_bench_l 10,110,90,8 8
rect spec_bench_l_top 10,108,90,2 7
line spec_bench_l_leg1 20,118 20,132 c0
line spec_bench_l_leg2 90,118 90,132 c0
rect spec_bench_r 220,110,90,8 8
rect spec_bench_r_top 220,108,90,2 7
line spec_bench_r_leg1 230,118 230,132 c0
line spec_bench_r_leg2 300,118 300,132 c0
rect bailiff_shadow 226,80,16,4 0
rect bailiff_boots 230,74,8,8 0
rect bailiff_pants 230,58,8,16 8
rect bailiff_torso 228,42,12,16 2
rect bailiff_belt 228,57,12,2 0
rect bailiff_arms 226,44,16,12 2
ellipse bailiff_head 234,36,4,5 7
rect bailiff_cap 231,31,7,3 2
line bailiff_visor 229,34 235,34 c0`,
    cycles: [
      {
        name: "the fluorescent light",
        areas: ["fluor_tube"],
        colors: [15, 7],
        style: "flicker",
        ms: [800, 3600]
      }
    ],
    loops: [],
    overlays: [{ object: "steaming_mug", at: [60, 66] }]
  },
  judge_bench: {
    version: 1,
    shot: "lowsun; the judge's bench elevated on the mahogany stand; {judge bench}, {judge graves}; moves: the dust in the morning sunbeam (the dust in a sunbeam recipe: a scatter)",
    draw: `rect wall_wood 0,0,320,80 6
rect wall_panel_l 10,10,60,65 0
rect wall_panel_in_l 12,12,56,61 6
rect wall_panel_r 250,10,60,65 0
rect wall_panel_in_r 252,12,56,61 6
rect wall_center 80,6,160,72 0
rect wall_center_in 84,10,152,64 6
rect door_west 8,24,44,56 0
rect door_west_wood 10,26,40,54 6
line door_seam 10,54 50,54 c0
rect seal_backer 146,18,28,28 0
ellipse seal_round 160,32,12,12 14
ellipse seal_in 160,32,9,9 6
rect bench_tier 30,76,260,60 0
rect bench_wood 32,78,256,58 6
line bench_panel_1 70,86 70,132 c0
line bench_panel_2 110,86 110,132 c0
line bench_panel_3 210,86 210,132 c0
line bench_panel_4 250,86 250,132 c0
rect bench_top_shadow 32,78,256,4 0
rect bench_desk 40,70,240,10 6
rect bench_rim 38,68,244,3 14
rect floor_band1 0,126,320,10 0
rect floor_band2 0,128,320,8 1
poly sun_patch 130,70 210,70 240,128 150,128 14
poly sun_floor 150,128 240,128 250,136 156,136 6
poly judge_chair 144,30 176,30 180,68 140,68 0
rect judge_chair_leather 146,32,28,34 6
poly judge_graves_body 140,46 180,46 186,72 134,72 0
ellipse judge_graves_head 160,38,7,9 6
rect judge_graves_hair 153,30,14,5 7
rect judge_graves_robe_collar 157,47,6,4 15
line judge_graves_fold 160,51 160,70 c8
rect files_left 52,62,16,8 15
rect files_left_shadow 52,65,16,1 8
rect files_left_base 50,66,20,4 7
rect files_right 224,60,22,10 15
rect files_right_shadow 224,64,22,1 8
rect files_right_top 226,58,18,3 7
rect gavel_block 188,71,14,4 0
rect gavel_head 192,67,8,4 6
line gavel_handle 196,69 206,73 c0
dots sun_dust 150,75 162,72 178,74 192,76 204,73 144,84 158,82 172,86 188,83 202,88 214,84 152,95 168,92 182,96 198,93 212,98 226,94 160,105 174,102 188,106 204,103 218,108 232,104 166,116 180,113 194,117 210,114 224,119 236,115 c6`,
    cycles: [
      {
        name: "the dust specks",
        areas: ["sun_dust"],
        colors: [6, 6, 6, 14, 15],
        style: "pingpong",
        scatter: true,
        ms: 380
      }
    ],
    loops: [],
    overlays: []
  },
  judge_chambers: {
    version: 1,
    shot: "lamplight; judge's chambers with heavy wooden desk, book-lined shelves, and bench door to the east; {desk}, {lamp}, {statutes}, {door}; moves: the desk lamp's warm glow (the candlelight, lamplight, firelight recipe: a flicker)",
    draw: `rect back_wall 0,0,320,136 0
rect wainscot 0,40,320,96 6
rect baseboard 0,118,320,6 0
rect floor_far 0,116,320,8 4
rect floor_mid 0,124,320,6 4
rect floor_near 0,130,320,6 4
line carpet_edge 0,116 320,116 c0
line carpet_stripe_1 0,123 320,123 c6
line carpet_stripe_2 0,129 320,129 c6
rect bookcase_left 10,12,88,104 0
rect shelf_back_l 12,14,84,100 6
rect sh_l1 12,38,84,4 0
rect sh_l2 12,64,84,4 0
rect sh_l3 12,90,84,4 0
rect bkl_1 14,18,8,20 4
rect bkl_2 23,18,10,20 1
rect bkl_3 34,16,6,22 14
rect bkl_4 41,17,12,21 4
rect bkl_5 54,19,9,19 6
rect bkl_6 64,17,8,21 1
rect bkl_7 73,18,10,20 4
rect bkl_8 84,16,10,22 14
rect bkl_9 14,44,11,20 14
rect bkl_10 26,43,8,21 4
rect bkl_11 35,45,10,19 1
rect bkl_12 46,44,9,20 6
rect bkl_13 56,42,12,22 4
rect bkl_14 69,45,7,19 14
rect bkl_15 77,43,11,21 1
rect bkl_16 89,44,5,20 4
rect bkl_17 14,70,14,20 6
rect bkl_18 29,69,8,21 4
rect bkl_19 38,71,11,19 14
rect bkl_20 50,69,9,21 1
rect bkl_21 60,70,12,20 4
rect bkl_22 73,72,8,18 6
rect bkl_23 82,69,11,21 14
rect bkl_24 14,96,10,18 4
rect bkl_25 25,97,12,17 1
rect bkl_26 38,95,9,19 14
rect bkl_27 48,96,8,18 6
rect bkl_28 57,95,14,19 4
rect bkl_29 72,96,10,18 1
rect bkl_30 83,97,11,17 14
rect door_frame 266,22,46,96 0
rect door 270,26,38,92 6
rect door_panel_top 274,32,30,34 0
rect door_panel_top_in 276,34,26,30 6
rect door_panel_bot 274,72,30,40 0
rect door_panel_bot_in 276,74,26,36 6
ellipse door_knob 274,74,2,2 14
rect win_frame 120,14,48,60 0
rect win_pane 124,18,40,52 1
line win_bar_v 144,18 144,70 c0
line win_bar_h 124,44 164,44 c0
rect win_sill 118,74,52,4 6
rect chair_back 176,56,24,32 0
rect chair_cushion 178,58,20,28 4
line chair_tuft 188,64 188,80 c0
poly desk_shadow 110,120 254,120 248,126 104,126 0
poly desk_top 120,84 250,84 242,98 112,98 6 e0
rect desk_blotter 148,86,44,10 4
rect desk_body 118,98,120,24 6 e0
rect desk_left_ped 118,98,32,24 0
rect desk_left_drawers 120,99,28,21 6
rect desk_right_ped 206,98,32,24 0
rect desk_right_drawers 208,99,28,21 6
rect desk_drawer_top 154,99,48,8 6 e0
line pull_l1 130,105 138,105 c14
line pull_l2 130,113 138,113 c14
line pull_r1 218,105 226,105 c14
line pull_r2 218,113 226,113 c14
line pull_mid 174,103 182,103 c14
rect paper_stack 198,88,18,7 15 e0
rect paper_top 200,87,14,3 7
rect desk_lamp_base 132,87,10,3 0
rect desk_lamp_neck 136,77,2,10 14
poly desk_lamp_shade 128,73 146,73 149,78 125,78 2 e0
rect lamp_bulb 133,78,8,2 14
poly glow_back 108,60 166,60 178,92 96,92 mix:14,6@0.5
poly glow_desk 116,86 160,86 172,98 112,98 14
poly glow_front 122,99 156,99 150,116 120,116 mix:14,6@0.5
line glow_edge 114,98 168,98 c14`,
    cycles: [
      {
        name: "the desk lamp",
        areas: ["glow_desk", "glow_edge"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      }
    ],
    loops: [],
    overlays: []
  },
  witness_room: {
    version: 1,
    shot: "institution; a municipal witness waiting room with vinyl chairs and a central table; {door}, {table}, {chairs}, {water cooler}; moves: the water's bubbles (the bubbles rising recipe: a scroll)",
    draw: `rect ceiling 0,0,320,24 8
line light_strip_a 60,6 120,6 c15
line light_strip_b 200,6 260,6 c15
rect wall_back 0,24,320,60 7
rect wall_base 0,80,320,4 8
line wall_joint_1 80,24 80,80 c8
line wall_joint_2 160,24 160,80 c8
line wall_joint_3 240,24 240,80 c8
rect notice_board 180,36,36,24 8
rect notice_paper_1 184,40,8,10 15
rect notice_paper_2 196,44,14,12 7
rect notice_paper_3 186,54,10,4 15
rect door_frame 16,30,38,54 8
rect door 18,32,34,52 0
rect floor_band_1 0,84,320,16 8
rect floor_band_2 0,100,320,18 7
rect floor_band_3 0,118,320,18 8
line floor_tile_a 0,92 320,92 c0
line floor_tile_b 0,108 320,108 c0
line floor_tile_c 0,124 320,124 c0
line floor_tile_v1 60,84 60,136 c0
line floor_tile_v2 140,84 140,136 c0
line floor_tile_v3 220,84 220,136 c0
line floor_tile_v4 300,84 300,136 c0
rect cooler_body 270,62,18,34 7 e8
rect cooler_stand 272,96,14,14 8 e0
rect cooler_jug 272,44,14,18 11 e7
rect cooler_col 277,48,4,12 11
dots cooler_drops 278,50 279,54 278,58 c15
rect cooler_spigot 278,68,3,4 8
rect cooler_drip 276,74,7,2 8
rect chair_fl_leg1 84,116,2,12 8
rect chair_fl_leg2 98,116,2,12 8
rect chair_fl_seat 82,106,20,10 2 e0
rect chair_fl_back 80,94,6,16 2 e0
rect chair_fr_leg1 202,116,2,12 8
rect chair_fr_leg2 216,116,2,12 8
rect chair_fr_seat 200,106,20,10 2 e0
rect chair_fr_back 216,94,6,16 2 e0
rect chair_bk_leg1 138,82,2,10 8
rect chair_bk_leg2 152,82,2,10 8
rect chair_bk_seat 136,78,18,6 2 e0
rect chair_bk_back 138,68,14,10 2 e0
rect table_shadow 104,118,78,6 0
rect table_leg_l 112,98,4,20 8
rect table_leg_r 168,98,4,20 8
rect table_apron 108,96,70,4 8
poly table_top 102,96 182,96 176,88 108,88 7 e8
line table_edge 102,96 182,96 c15
rect chair_l_seat 70,90,14,8 2 e0
rect chair_l_back 68,78,4,16 2 e0
rect chair_l_leg 72,98,2,10 8
rect chair_r_seat 198,90,14,8 2 e0
rect chair_r_back 210,78,4,16 2 e0
rect chair_r_leg 206,98,2,10 8`,
    cycles: [
      {
        name: "the water's bubbles",
        areas: ["cooler_col", "cooler_drops"],
        style: "scroll",
        dir: "up",
        ms: 110
      }
    ],
    loops: [],
    overlays: [{ object: "audio_recorder", at: [140, 84] }]
  },
  courthouse_steps: {
    version: 1,
    shot: "institution; courthouse facade and wide stone steps looking north; {atrium}, {balustrade}, {steps}, {pillars}; moves: birds far off (the birds far off recipe: a travelling loop)",
    draw: `rect sky 0,0,320,52 7
rect sky_base 0,44,320,10 mix:7,8@0.5
poly entablature 24,0 296,0 304,18 16,18 7 e8
rect architrave 28,18,264,8 8 e0
line pediment_line 30,18 290,18 c15
rect pillar_1 48,26,22,66 7 e8
rect pillar_1_shade 48,26,6,66 8
rect pillar_1_hi 66,26,4,66 15
rect pillar_2 98,26,22,66 7 e8
rect pillar_2_shade 98,26,6,66 8
rect pillar_2_hi 116,26,4,66 15
rect pillar_3 200,26,22,66 7 e8
rect pillar_3_shade 200,26,6,66 8
rect pillar_3_hi 218,26,4,66 15
rect pillar_4 250,26,22,66 7 e8
rect pillar_4_shade 250,26,6,66 8
rect pillar_4_hi 268,26,4,66 15
rect portico_shadow 70,26,180,66 8
rect door_recess 130,42,60,50 0
poly door_arch 130,42 160,28 190,42 0
rect atrium 134,44,52,48 8 e0
line door_frame 160,44 160,92 c0
rect door_pane_l 137,48,20,40 7 e0
rect door_pane_r 163,48,20,40 7 e0
line glass_glint_1 140,52 152,70 c15
line glass_glint_2 166,52 178,70 c15
rect steps_top 40,92,240,6 8
line step_edge_0 40,92 280,92 c7
rect step_1 34,98,252,6 7 e8
line step_edge_1 34,98 286,98 c15
rect step_2 28,104,264,6 8 e0
line step_edge_2 28,104 292,104 c7
rect step_3 22,110,276,6 7 e8
line step_edge_3 22,110 298,110 c15
rect step_4 16,116,288,7 8 e0
line step_edge_4 16,116 304,116 c7
rect step_5 8,123,304,7 7 e8
line step_edge_5 8,123 312,123 c15
rect step_6 0,130,320,6 8 e0
line step_edge_6 0,130 320,130 c7
rect balustrade_l_base 8,76,34,42 8 e0
rect balustrade_l_rail 6,70,38,7 7 e0
line balustrade_l_hi 7,71 43,71 c15
rect post_l1 12,77,4,38 7
rect post_l2 20,77,4,38 7
rect post_l3 28,77,4,38 7
rect balustrade_r_base 278,76,34,42 8 e0
rect balustrade_r_rail 276,70,38,7 7 e0
line balustrade_r_hi 277,71 313,71 c15
rect post_r1 282,77,4,38 7
rect post_r2 290,77,4,38 7
rect post_r3 298,77,4,38 7
ellipse pigeon_1 18,67,3,2 8
dots pigeon_1_head 16,66 c0
ellipse pigeon_2 26,67,3,2 7
dots pigeon_2_head 28,66 c8
ellipse pigeon_3 292,67,3,2 8
dots pigeon_3_head 290,66 c0
ellipse pigeon_4 302,68,3,2 7
dots pigeon_4_head 304,67 c8
rect security_sign 280,48,18,12 8 e0
rect press_mic_stand 18,52,3,18 0`,
    cycles: [],
    loops: [
      {
        name: "the birds",
        path: [[325, 12], [-28, 20]],
        travel: 16000,
        pause: 6000,
        frames: [
          ["0...0.....0...0", ".000.......000.", ".....00000....."],
          [".....0...0.....", "00000.000.00000", "..............."],
          [".....00000.....", ".000.......000.", "0...0.....0...0"],
          ["00000.....00000", ".....00000.....", "..............."],
          [".....00000.....", "00000.....00000", "..............."],
          ["00000.....00000", ".....00000.....", "..............."]
        ],
        style: "loop",
        ms: 340
      }
    ],
    overlays: []
  },
  press_corner: {
    version: 1,
    shot: "institution; a taped-off press alcove with camera equipment and a {court reporter}; {court reporter}; moves: dust motes in the corridor light (the dust in a sunbeam recipe: a pingpong)",
    draw: `rect wall_back 0,0,320,80 8
rect wall_panel 0,40,320,40 7
line wline_a 0,40 320,40 c0
line wline_b 0,80 320,80 c0
line panel_div1 60,40 60,80 c8
line panel_div2 130,40 130,80 c8
line panel_div3 200,40 200,80 c8
line panel_div4 270,40 270,80 c8
rect fl_band1 0,80,320,16 7
rect fl_band2 0,96,320,20 8
rect fl_band3 0,116,320,20 0
line tile_grid1 40,80 20,136 c7
line tile_grid2 100,80 85,136 c7
line tile_grid3 160,80 150,136 c7
line tile_grid4 220,80 215,136 c7
line tile_grid5 280,80 280,136 c7
line tile_h1 0,96 320,96 c7
line tile_h2 0,116 320,116 c8
rect arch_trim 230,0,20,80 7
rect arch_ajar 250,0,70,80 0
rect steps_far 250,55,70,25 7
line step1 250,62 320,62 c8
line step2 250,70 320,70 c8
line step3 250,78 320,78 c0
rect pillar_w 20,0,16,80 7 e0
rect light_fixture 100,6,60,6 15 e0
line light_edge 98,6 162,6 c7
line cord_a 40,115 70,122 c0
line cord_b 70,122 110,120 c0
line cord_c 110,120 140,128 c0
line cord_loop 135,124 150,130 c0
line tripod1_leg1 50,72 38,110 c0
line tripod1_leg2 50,72 52,112 c0
line tripod1_leg3 50,72 64,108 c0
rect tripod1_head 47,68,7,5 8 e0
rect camera1 44,62,12,7 0
rect camera1_lens 41,64,4,3 7
line tripod2_leg1 190,75 180,114 c0
line tripod2_leg2 190,75 192,116 c0
line tripod2_leg3 190,75 204,112 c0
rect tripod2_head 187,71,7,5 8 e0
rect camera2 185,65,11,7 0
rect camera2_lens 195,67,4,3 7
rect court_reporter_shadow 110,112,24,6 0
poly court_reporter_legs 116,92 128,92 126,112 118,112 8 e0
line court_reporter_inseam 122,96 122,112 c0
rect court_reporter_skirt 114,80,16,14 8 e0
rect court_reporter_jacket 113,56,18,25 7 e0
rect court_reporter_lapel 119,56,6,16 8
poly court_reporter_larm 110,58 114,58 116,74 112,74 7 e0
poly court_reporter_rarm 129,58 133,58 130,76 126,76 7 e0
rect court_reporter_recorder 123,72,6,8 8 e0
ellipse court_reporter_head 122,46,5,6 7 e0
rect court_reporter_hair 117,40,10,7 0
rect stanchion1_base 26,104,10,4 7 e0
line stanchion1_pole 31,76 31,104 c7
ellipse stanchion1_knob 31,75,2,2 15
rect stanchion2_base 162,106,10,4 7 e0
line stanchion2_pole 167,78 167,106 c7
ellipse stanchion2_knob 167,77,2,2 15
rect stanchion3_base 220,102,10,4 7 e0
line stanchion3_pole 225,74 225,102 c7
ellipse stanchion3_knob 225,73,2,2 15
line tape1 31,78 167,80 c2
line tape2 167,80 225,76 c2
dots corridor_motes 90,30 115,22 130,35 142,28 150,42 160,25 175,34 185,29 200,45 210,38 220,26 235,33 c8`,
    cycles: [
      {
        name: "the dust motes",
        areas: ["corridor_motes"],
        colors: [8, 8, 8, 7, 15],
        style: "pingpong",
        scatter: true,
        ms: 380
      }
    ],
    loops: [],
    overlays: [{ object: "torn_memo", at: [78, 104] }]
  },
  security_station: {
    version: 1,
    shot: "institution; courthouse checkpoint with {desk}, metal detector portal, and overhead security {monitors}; moves: the monitor scans (the neon sign recipe: running)",
    draw: `rect bg 0,0,320,136 8
rect ceiling 0,0,320,24 0
line ceil_trim 0,24 320,24 c7
rect wall_mid 0,25,320,45 8
rect wainscot 0,70,320,24 7
line dado 0,70 320,70 c0
line baseboard 0,94 320,94 c0
rect floor_band1 0,95,320,15 7
rect floor_band2 0,110,320,26 8
line tile_grid1 40,95 10,135 c0
line tile_grid2 90,95 70,135 c0
line tile_grid3 150,95 140,135 c0
line tile_grid4 210,95 220,135 c0
line tile_grid5 270,95 295,135 c0
rect west_arch 0,25,45,70 0
rect west_door 0,30,38,65 7
rect west_light 6,36,26,50 mix:7,15@0.5
line west_mullion 19,36 19,86 c0
rect detector_l 55,30,10,65 0
rect detector_r 95,30,10,65 0
rect detector_top 55,26,50,7 0
rect detector_inner 65,33,30,62 8
rect detector_led 62,28,3,3 10
rect metal_mat 65,95,30,3 0
line det_light_l 63,33 63,94 c7
line det_light_r 96,33 96,94 c7
rect desk_shadow 120,105,130,12 0
rect desk 125,68,120,40 7
rect desk_top 120,64,130,5 0
line desk_highlight 121,65 249,65 c15
rect desk_trim 125,73,120,3 0
line desk_panel1 165,76 165,108 c0
line desk_panel2 205,76 205,108 c0
rect post_pole1 148,18,4,24 0
rect post_pole2 220,18,4,24 0
rect monitor_bracket 136,36,98,4 0
rect mon1_frame 138,20,40,24 0
rect mon2_frame 190,20,40,24 0
rect mon1_screen 140,22,36,20 8
rect mon2_screen 192,22,36,20 8
rect mon1_feed 142,24,32,16 7
rect mon2_feed 194,24,32,16 7
line scan1_a 142,26 173,26 c15
line scan1_b 142,32 173,32 c15
line scan1_c 142,38 173,38 c15
line scan2_a 194,27 225,27 c15
line scan2_b 194,33 225,33 c15
line scan2_c 194,37 225,37 c15
rect counter_guard 135,52,4,12 8
rect tray 130,62,20,2 7
rect phone 230,60,12,4 0
rect papers 180,62,16,2 15
rect chair_pole 175,70,6,18 0
rect chair_back 170,54,16,14 0
rect plant_pot 290,84,18,16 0
rect plant_lip 288,82,22,3 7
poly plant_leaf1 299,82 290,66 295,64 299,82 2
poly plant_leaf2 299,82 308,68 304,65 299,82 10
poly plant_leaf3 299,82 299,58 302,58 299,82 10
rect rope_post1 110,75,4,24 0
rect rope_post2 48,75,4,24 0
line velvet_rope 52,82 110,82 c0`,
    cycles: [
      {
        name: "monitor scanlines",
        areas: ["scan1_a", "scan1_b", "scan1_c"],
        colors: [15, 7],
        rest: 1,
        style: "rotate",
        sweep: true,
        ms: 300
      },
      {
        name: "secondary scanlines",
        areas: ["scan2_a", "scan2_b", "scan2_c"],
        colors: [15, 7],
        rest: 1,
        style: "rotate",
        sweep: true,
        ms: 350
      }
    ],
    loops: [],
    overlays: []
  },
  boiler_room: {
    version: 1,
    shot: "institution; basement boiler room with heavy conduits, a brick wall, concrete floor and a central iron wheel {steam valve}; moves: escaping steam wisps (the smoke recipe: a wavering loop)",
    draw: `rect bg 0,0,320,136 8
rect floor_far 0,108,320,8 0
rect floor_mid 0,116,320,10 8
rect floor_near 0,126,320,10 7
line floor_line1 0,116 320,116 c0
line floor_line2 0,126 320,126 c0
rect wall_panel 20,10,280,98 7
rect wall_shadow 20,10,280,6 8
line brick_1 20,24 300,24 c8
line brick_2 20,38 300,38 c8
line brick_3 20,52 300,52 c8
line brick_4 20,66 300,66 c8
line brick_5 20,80 300,80 c8
line brick_6 20,94 300,94 c8
line b_v1 60,10 60,24 c8
line b_v2 120,10 120,24 c8
line b_v3 180,10 180,24 c8
line b_v4 240,10 240,24 c8
line b_v5 90,24 90,38 c8
line b_v6 150,24 150,38 c8
line b_v7 210,24 210,38 c8
line b_v8 270,24 270,38 c8
line b_v9 60,38 60,52 c8
line b_v10 120,38 120,52 c8
line b_v11 180,38 180,52 c8
line b_v12 240,38 240,52 c8
line b_v13 90,52 90,66 c8
line b_v14 150,52 150,66 c8
line b_v15 210,52 210,66 c8
line b_v16 270,52 270,66 c8
rect stairs_cut 250,20,70,88 0
poly stairs_t1 250,96 320,96 320,108 250,108 7 e0
poly stairs_t2 260,84 320,84 320,96 260,96 7 e0
poly stairs_t3 270,72 320,72 320,84 270,84 7 e0
poly stairs_t4 280,60 320,60 320,72 280,72 7 e0
poly stairs_t5 290,48 320,48 320,60 290,60 7 e0
poly stairs_t6 300,36 320,36 320,48 300,48 7 e0
line stairs_rail 255,80 315,20 c15
line stairs_post1 255,80 255,96 c0
line stairs_post2 285,50 285,72 c0
rect pipe_horiz_top 0,16,250,14 0
rect pipe_horiz_top_fill 0,17,250,12 8
line pipe_horiz_top_hi 0,18 250,18 c7
line pipe_horiz_top_sh 0,27 250,27 c0
line pipe_vert_left_hi 43,0 43,108 c7
line pipe_vert_left_sh 55,0 55,108 c0
rect pipe_horiz_mid 0,72,250,18 0
rect pipe_horiz_mid_fill 0,73,250,16 8
line pipe_horiz_mid_hi 0,75 250,75 c7
line pipe_horiz_mid_sh 0,87 250,87 c0
rect manifold_body 120,54,50,56 0
rect manifold_fill 122,56,46,52 8
line manifold_hi 124,56 124,108 c7
line manifold_sh 166,56 166,108 c0
rect steam_valve_neck 140,40,10,14 0
rect steam_valve_neck_fill 142,40,6,14 7
ellipse steam_valve_rim 145,36,22,7 0
ellipse steam_valve_inner 145,36,18,5 8
ellipse steam_valve_core 145,36,6,2 0
line steam_valve_spoke1 125,36 165,36 c0
line steam_valve_spoke2 135,32 155,40 c0
line steam_valve_spoke3 135,40 155,32 c0
ellipse steam_valve_rim_hi 145,35,21,6 15
ellipse steam_valve_rim_in 145,35,18,4 8
rect gauge_pipe 90,56,4,16 0
ellipse gauge_body 92,54,9,9 0
ellipse gauge_face 92,54,7,7 15
line gauge_needle 92,54 95,50 c0`,
    cycles: [],
    loops: [
      {
        name: "escaping steam wisps",
        at: [138, 8],
        frames: [
          [
            "....7f8.........",
            "...7ff8.........",
            "...7ff8.........",
            "....878.........",
            ".....7f7........",
            ".....8ff7.......",
            "......8f8.......",
            "......7f7.......",
            ".....7ff8.......",
            ".....7f8........",
            "....7ff8........",
            "....7ff8........",
            "....8f8.........",
            ".....7f8........",
            ".....7ff7.......",
            "......8f8.......",
            "......7f8.......",
            ".....7ff8.......",
            ".....7f8........",
            "....7ff8........",
            "....7ff8........",
            "....8f8.........",
            ".....7f8........",
            ".....7f8........",
            "......88........",
            "................",
            "................",
            "................",
            "................",
            "................"
          ],
          [
            "...7ff8.........",
            "...7ff8.........",
            "....878.........",
            ".....7f7........",
            ".....8ff7.......",
            "......8f8.......",
            "......7f7.......",
            ".....7ff8.......",
            ".....7f8........",
            "....7ff8........",
            "....7ff8........",
            "....8f8.........",
            ".....7f8........",
            ".....7ff7.......",
            "......8f8.......",
            "......7f8.......",
            ".....7ff8.......",
            ".....7f8........",
            "....7ff8........",
            "....7ff8........",
            "....8f8.........",
            ".....7f8........",
            ".....7f8........",
            "......88........",
            "................",
            "................",
            "....7f8.........",
            "...7ff8.........",
            "...7ff8.........",
            "....878........."
          ],
          [
            "....878.........",
            ".....7f7........",
            ".....8ff7.......",
            "......8f8.......",
            "......7f7.......",
            ".....7ff8.......",
            ".....7f8........",
            "....7ff8........",
            "....7ff8........",
            "....8f8.........",
            ".....7f8........",
            ".....7ff7.......",
            "......8f8.......",
            "......7f8.......",
            ".....7ff8.......",
            ".....7f8........",
            "....7ff8........",
            "....7ff8........",
            "....8f8.........",
            ".....7f8........",
            ".....7f8........",
            "......88........",
            "................",
            "................",
            "....7f8.........",
            "...7ff8.........",
            "...7ff8.........",
            "....878.........",
            ".....7f7........",
            ".....8ff7......."
          ],
          [
            "......8f8.......",
            "......7f7.......",
            ".....7ff8.......",
            ".....7f8........",
            "....7ff8........",
            "....7ff8........",
            "....8f8.........",
            ".....7f8........",
            ".....7ff7.......",
            "......8f8.......",
            "......7f8.......",
            ".....7ff8.......",
            ".....7f8........",
            "....7ff8........",
            "....7ff8........",
            "....8f8.........",
            ".....7f8........",
            ".....7f8........",
            "......88........",
            "................",
            "................",
            "....7f8.........",
            "...7ff8.........",
            "...7ff8.........",
            "....878.........",
            ".....7f7........",
            ".....8ff7.......",
            "......8f8.......",
            "......7f7.......",
            ".....7ff8......."
          ],
          [
            "....7ff8........",
            "....7ff8........",
            "....8f8.........",
            ".....7f8........",
            ".....7ff7.......",
            "......8f8.......",
            "......7f8.......",
            ".....7ff8.......",
            ".....7f8........",
            "....7ff8........",
            "....7ff8........",
            "....8f8.........",
            ".....7f8........",
            ".....7f8........",
            "......88........",
            "................",
            "................",
            "....7f8.........",
            "...7ff8.........",
            "...7ff8.........",
            "....878.........",
            ".....7f7........",
            ".....8ff7.......",
            "......8f8.......",
            "......7f7.......",
            ".....7ff8.......",
            ".....7f8........",
            "....7ff8........",
            "....7ff8........",
            "....8f8........."
          ],
          [
            ".....7ff7.......",
            "......8f8.......",
            "......7f8.......",
            ".....7ff8.......",
            ".....7f8........",
            "....7ff8........",
            "....7ff8........",
            "....8f8.........",
            ".....7f8........",
            ".....7f8........",
            "......88........",
            "................",
            "................",
            "....7f8.........",
            "...7ff8.........",
            "...7ff8.........",
            "....878.........",
            ".....7f7........",
            ".....8ff7.......",
            "......8f8.......",
            "......7f7.......",
            ".....7ff8.......",
            ".....7f8........",
            "....7ff8........",
            "....7ff8........",
            "....8f8.........",
            ".....7f8........",
            ".....7ff7.......",
            "......8f8.......",
            "......7f8......."
          ]
        ],
        style: "loop",
        ms: 280
      }
    ],
    overlays: []
  }
};

export const endings = {
  present_ledger: {
    version: 1,
    shot: "lamplight; Judge Graves at his mahogany bench striking his gavel beside the open maintenance records under the glow of the desk lamp; moves: the lamp's warm light (the candlelight, lamplight, firelight recipe: a flicker)",
    draw: `rect wall_back 0,0,320,50 0
rect panelling 0,50,320,86 6
rect wood_top 0,50,320,2 14
rect wood_shadow 0,52,320,4 0
line pan_div1 60,56 60,136 c0
line pan_div2 120,56 120,136 c0
line pan_div3 200,56 200,136 c0
line pan_div4 260,56 260,136 c0
rect bench_high 70,55,180,81 6 e0
rect bench_rim 64,53,192,6 14 e0
rect bench_front 80,68,160,68 0
rect bench_inset 84,72,152,64 6
line panel_mold1 88,76 232,76 c0
line panel_mold2 88,76 88,132 c0
line panel_mold3 232,76 232,132 c0
rect chair_back 142,22,36,44 0
rect chair_cushion 145,25,30,38 4
rect judge_body 144,48,32,32 0
rect robe_collar 154,48,12,6 15
ellipse judge_head 160,38,7,9 6
rect hair_top 153,30,14,4 7
rect hair_l 152,34,3,8 7
rect hair_r 165,34,3,8 7
rect judge_arm_l 130,56,16,8 0
rect judge_hand_l 124,58,7,5 6
rect judge_arm_r 174,50,14,14 0
rect judge_hand_r 186,48,6,6 6
rect files_stack_l 90,44,26,14 7 e0
rect files_stack_l2 88,48,28,6 15 e0
line file_lines1 92,46 112,46 c8
line file_lines2 92,51 114,51 c8
rect ledger_open_l 118,52,20,6 15 e0
rect ledger_open_r 138,52,20,6 15 e0
line ledger_spine 137,52 139,58 c0
line ledger_rule1 121,54 135,54 c8
line ledger_rule2 121,56 135,56 c8
line ledger_rule3 141,54 155,54 c8
line ledger_rule4 141,56 155,56 c8
rect glasses 126,49,8,3 8
rect sound_block 188,57,14,4 6 e0
poly gavel_handle 188,50 196,55 194,57 186,52 6
rect gavel_head 192,55,10,5 6 e0
line gavel_strike 186,60 204,60 c14
rect files_stack_r 220,42,24,16 7 e0
rect files_stack_r2 218,48,26,8 14 e0
line file_lines3 222,45 240,45 c8
line file_lines4 222,52 242,52 c8
poly lamp_base 104,54 116,54 114,52 106,52 14
line lamp_stem1 110,52 110,36 c14
line lamp_stem2 110,36 118,34 c14
ellipse lamp_shade 120,33,10,4 14 e0
rect lamp_bulb 118,35,4,3 15
ellipse glow_far 128,48,38,18 mix:14,6@0.5
ellipse glow_near 126,52,22,10 14
rect patch_bench 112,52,46,6 14
rect patch_ledger 118,52,40,6 15
rect patch_judge_chest 152,50,8,10 6
rect patch_rim 106,53,50,2 15`,
    cycles: [
      {
        name: "the desk lamp glow",
        areas: ["glow_near", "patch_bench", "patch_rim"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      }
    ],
    loops: []
  },
  take_bribe: {
    version: 1,
    shot: "lamplight; an open leather briefcase on the defense counsel table stuffed with a thick bribe envelope in a quiet oak-paneled corner; moves: the polished brass clasp glint (the glint along an edge recipe: a rotate)",
    draw: `rect bg 0,0,320,136 0
rect wall_top 0,0,320,52 6
rect wall_mid 0,52,320,24 0
rect panel_l1 16,8,52,40 0
rect panel_l1_in 18,10,48,36 6
rect panel_l2 84,8,52,40 0
rect panel_l2_in 86,10,48,36 6
rect panel_c 152,8,52,40 0
rect panel_c_in 154,10,48,36 6
rect panel_r1 220,8,52,40 0
rect panel_r1_in 222,10,48,36 6
rect panel_r2 288,8,32,40 0
rect panel_r2_in 290,10,30,36 6
rect wtrim_top 0,50,320,3 0
rect wtrim_mid 0,53,320,2 6
line wline_0 0,6 320,6 c0
line wline_1 0,48 320,48 c0
rect win_recess 224,12,44,32 0
rect win_glass 226,14,40,28 1
line win_mull_v 246,14 246,42 c0
line win_mull_h 226,28 266,28 c0
rect win_sill 222,42,48,4 6
rect win_lit 226,44,40,2 14
poly table_top 0,76 320,76 320,104 0,104 6
poly table_shade 0,76 110,76 80,104 0,104 0
poly table_light 110,76 270,76 300,104 120,104 14
rect table_front 0,104,320,32 0
rect table_f_wood 0,108,320,28 6
line table_edge 0,104 320,104 c0
line table_groove 0,116 320,116 c0
poly leg_l 28,108 44,108 44,136 28,136 0
poly leg_r 276,108 292,108 292,136 276,136 0
rect case_shadow 88,96,156,12 0
rect case_base 96,62,140,38 0
rect case_body 98,64,136,34 6
rect case_lip 96,62,140,4 0
rect case_inside 102,66,128,18 0
rect docket_1 106,68,40,14 7
rect docket_2 108,70,38,12 15
line docket_line1 110,72 136,72 c8
line docket_line2 110,75 130,75 c8
rect env_back 146,67,76,16 14
rect env_body 148,68,72,14 6
rect env_band 170,68,14,14 0
rect env_strap 172,69,10,12 4
rect cash_thick 152,65,62,4 10
rect cash_edge 153,66,60,2 2
line cash_div 176,65 176,68 c0
line cash_div2 196,65 196,68 c0
poly case_lid 92,30 240,30 236,62 96,62 0
poly case_lid_in 94,32 238,32 234,60 98,60 6
line lid_crease 94,36 238,36 c0
rect hinge_l 118,60,10,4 0
rect hinge_r 204,60,10,4 0
rect clasp_plate 160,78,12,12 0
rect clasp_brass 162,80,8,8 14
rect clasp_shadow 163,84,6,4 6
line clasp_g1 162,79 163,79 c14
line clasp_g2 164,79 165,79 c14
line clasp_g3 166,79 167,79 c14
line clasp_g4 168,79 169,79 c14
line clasp_g5 170,79 170,81 c14
line clasp_g6 170,82 170,84 c14
line clasp_g7 170,85 170,87 c14
rect handle_post_l 146,88,6,6 0
rect handle_post_r 180,88,6,6 0
poly handle 148,92 184,92 182,98 150,98 0
rect cup_saucer 56,92,20,4 7
rect cup_base 60,84,12,9 15
rect cup_tea 62,85,8,3 6
line cup_handle 72,86 75,89 c7
rect gavel_block 264,88,28,10 0
rect gavel_block_top 266,89,24,6 6
poly gavel_head 268,81 282,81 284,87 266,87 6
line gavel_edge 266,87 284,87 c0
line gavel_stem 274,83 294,76 c0
line gavel_stem_hi 274,82 293,75 c6
rect door_frame 0,16,12,60 0
rect exit_glass 0,20,8,52 mix:1,0@0.5
line chair_slat1 28,54 28,76 c0
line chair_slat2 36,54 36,76 c0
line chair_slat3 44,54 44,76 c0
rect chair_top 24,50,26,5 6`,
    cycles: [
      {
        name: "the clasp glint",
        areas: ["clasp_g1", "clasp_g2", "clasp_g3", "clasp_g4", "clasp_g5", "clasp_g6", "clasp_g7"],
        colors: [15, 15, 14],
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
    shot: "cellar; the boiler room plunges into blackout with dying amber embers; moves: dying embers (candlight, lamplight, firelight recipe: a fire's embers)",
    draw: `rect back 0,0,320,136 0
rect wall_shadow 30,10,260,116 8
rect boiler_base 90,40,140,86 0
rect boiler_body 96,44,128,78 8
line pipe_horiz 0,25 320,25 c8
line pipe_horiz_edge 0,26 320,26 c0
line pipe_vert_l 60,0 60,136 c8
line pipe_vert_r 260,0 260,136 c8
rect hatch 135,75,50,45 0
rect firebox 140,82,40,34 0
ellipse valve_wheel 80,70,12,12 8
ellipse valve_inner 80,70,7,7 0
line valve_spoke_v 80,59 80,81 c8
line valve_spoke_h 69,70 91,70 c8
rect floor_lip 0,122,320,14 0
dots dying_embers 146,112 150,113 154,112 158,114 162,113 166,112 170,114 148,114 156,113 164,114 c12`,
    cycles: [
      {
        name: "the dying embers",
        areas: ["dying_embers"],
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
  shot: "the icon; institution palette; an imposing brass-handled courthouse records door sealed with a heavy latch and padlock, an evidence folder slipping into view; can the truth be uncovered in time?; moves: the latch glint (a glint along an edge recipe), the dust in the corridor (dust in a sunbeam recipe)",
  draw: `rect bg_top 0,0,480,120 bg
rect bg_bottom 0,470,480,90 bg
rect wall_back 0,120,480,350 8
rect wall_panel_l 0,120,120,350 0
rect wall_panel_r 360,120,120,350 0
rect trim_l 116,120,8,350 7
rect trim_r 356,120,8,350 7
rect architrave_top 130,128,220,16 7
rect architrave_in 136,140,208,330 0
rect frame_l 140,144,8,326 7
rect frame_r 332,144,8,326 7
rect frame_t 140,144,200,8 7
rect door_body 148,152,184,318 8
rect panel_u1 162,168,70,80 0
rect panel_u2 248,168,70,80 0
rect panel_l1 162,274,70,110 0
rect panel_l2 248,274,70,110 0
rect panel_u1_in 166,172,62,72 8
rect panel_u2_in 252,172,62,72 8
rect panel_l1_in 166,278,62,102 8
rect panel_l2_in 252,278,62,102 8
rect floor_base 0,440,480,30 0
rect floor_band1 0,446,480,8 8
rect floor_band2 0,458,480,12 7
rect floor_line1 0,440,480,2 7
rect floor_line2 0,454,480,2 8
rect folder_edge 142,398,44,14 7
poly folder_flap 142,402 184,402 178,416 142,416 15
rect folder_band 144,406,36,4 2
rect latch_plate 224,248,32,24 0
rect latch_mount_l 216,252,14,16 7
rect latch_mount_r 250,252,14,16 7
rect latch_bar 212,256,56,8 7
rect padlock_body 234,266,14,18 0
rect padlock_core 236,268,10,14 7
ellipse padlock_shackle 241,263,5,6 7
ellipse padlock_hole 241,263,3,4 0
rect doorknob_base 314,250,12,20 0
ellipse doorknob 320,260,8,8 7
line edge_1 212,256 220,256 c7
line edge_2 221,256 230,256 c7
line edge_3 231,256 240,256 c7
line edge_4 241,256 250,256 c7
line edge_5 251,256 260,256 c7
line edge_6 261,256 268,256 c7
dots corridor_dust 150,180 180,210 200,165 210,195 230,175 250,215 270,185 290,205 310,170 170,230 190,250 280,240 300,235 155,290 175,320 205,305 225,335 245,295 265,315 285,340 305,290 325,310 160,360 185,375 215,365 235,390 275,370 295,385 315,360 330,375 c8`,
  cycles: [
    {
      name: "the latch glint",
      areas: ["edge_1", "edge_2", "edge_3", "edge_4", "edge_5", "edge_6"],
      colors: [15, 15, 7],
      rest: 33,
      style: "rotate",
      sweep: true,
      ms: 110
    },
    {
      name: "the dust in the corridor",
      areas: ["corridor_dust"],
      colors: [8, 8, 8, 7, 15],
      style: "pingpong",
      scatter: true,
      ms: 380
    }
  ],
  loops: [],
  titleAt: "top"
};

export const boxart = {
  shot: "the dwarf composition; institution palette; a lone apprentice clerk clutching files stands before the towering mahogany doors and soaring arches of the high courtroom; will the suppressed records reach the judge in time?",
  draw: `rect bg_fill 0,0,480,304 8
rect wall_back 0,0,480,304 8
poly arch_outer 110,0 370,0 370,180 110,180 0
ellipse arch_top 240,70,125,70 7
rect arch_body 115,70,250,150 7
rect door_recess 140,80,200,160 0
rect pillar_l 60,0,50,230 7 e0
rect pillar_r 370,0,50,230 7 e0
rect pil_l_mid 72,0,26,230 15
rect pil_r_mid 382,0,26,230 15
rect capital_l 50,40,70,14 0
rect capital_r 360,40,70,14 0
rect capital_l_top 46,34,78,8 15
rect capital_r_top 356,34,78,8 15
rect base_l 52,216,66,16 0
rect base_r 362,216,66,16 0
rect trans_bar 140,118,200,8 8
rect trans_glass 148,86,184,30 15
rect trans_mullion_1 190,86,4,30 0
rect trans_mullion_2 240,86,4,30 0
rect trans_mullion_3 286,86,4,30 0
rect door_l 148,126,90,114 8 e0
rect door_r 242,126,90,114 8 e0
rect panel_l1 156,134,32,44 0
rect panel_l2 196,134,34,44 0
rect panel_l3 156,186,32,46 0
rect panel_l4 196,186,34,46 0
rect panel_r1 250,134,34,44 0
rect panel_r2 292,134,32,44 0
rect panel_r3 250,186,34,46 0
rect panel_r4 292,186,32,46 0
rect brass_push_l 232,176,4,20 15
rect brass_push_r 244,176,4,20 15
rect floor_step_top 100,230,280,12 8
rect floor_step_mid 70,242,340,14 7 e0
rect floor_band_1 0,256,480,16 8
rect floor_band_2 0,272,480,16 7
rect floor_band_3 0,288,480,16 0
line tile_grid_1 0,264 480,264 c0
line tile_grid_2 0,280 480,280 c8
line tile_grid_3 0,296 480,296 c8
line tile_diag_1 120,256 90,304 c0
line tile_diag_2 200,256 170,304 c0
line tile_diag_3 280,256 310,304 c0
line tile_diag_4 360,256 390,304 c0
rect shadow_person 226,290,32,6 0
poly clerk_body 234,228 248,228 251,274 231,274 0
ellipse clerk_head 241,220,5,6 0
rect clerk_neck 240,225,2,4 0
rect clerk_arm_r 248,230,5,26 0
rect clerk_arm_l 229,230,5,22 0
rect clerk_leg_l 233,274,5,20 0
rect clerk_leg_r 244,274,5,20 0
rect clerk_foot_l 231,293,7,3 0
rect clerk_foot_r 244,293,7,3 0
poly docket_folder 236,236 248,234 249,252 237,254 2 e0
rect files_paper 238,232,9,4 15
rect rim_light_shoulder 233,228,2,12 7
rect rim_light_head 238,216,2,4 7
rect exit_sign_box 226,62,28,12 0
rect exit_sign_face 228,64,24,8 2
rect camera_dome 124,30,8,8 0
rect camera_base 122,26,12,4 7
rect board_frame 16,110,32,54 0
rect board_cork 18,112,28,50 8
rect memo_1 20,116,8,10 15
rect memo_2 32,120,10,14 7
rect memo_3 22,134,12,12 15
rect board_r_frame 432,110,32,54 0
rect board_r_cork 434,112,28,50 8
rect memo_r1 438,118,10,12 15
rect memo_r2 444,136,12,10 7`,
  titleAt: "bottom"
};

// The colour the cover and the box art stand on, as the world states it (BRIEF.md §7); a world that states none has none: the game measures it from the rooms.
export const bg = 8;
