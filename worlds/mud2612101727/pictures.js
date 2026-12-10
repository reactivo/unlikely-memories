// Pictures for "The Mud of Blackwood" (shared by the world's languages): one per room (8) and one per ending (2), as the world's AI drew them in the short notation
// (BRIEF.md §7); the poster of its page (cover) and its box art. Written by tools/world.mjs add from the hand-in.

export default {
  holding_cell: {
    version: 1,
    shot: "cellar; dark stone basement cell with a heavy oak {cell door} to the north and a {brass bell} beside it; moves: the dripping water (the drip recipe: a loop), the puddle's glints (the shimmer recipe: a pingpong)",
    draw: `rect bg 0,0,320,136 0
rect stone_wall 0,0,320,105 fade:8,0/160,0/160,105
poly floor 0,100 320,100 320,136 0,136 mix:8,0@0.7
line floor_joint 0,100 320,100 c0
line mortar1 20,24 100,24 c8
line mortar2 40,50 110,50 c8
line mortar3 210,32 300,32 c8
line mortar4 230,68 310,68 c8
rect doorway_frame 118,20,84,81 0
poly cell_door_open 122,23 150,28 150,96 122,100 6 e0
line cell_door_open_plank1 131,25 131,98 c0
line cell_door_open_plank2 141,27 141,97 c0
rect kept-cell_door 122,23,76,77 6 e0
line cell_door_plank1 141,23 141,100 c0
line kept-cell_door_plank2 160,23 160,100 c0
line kept-cell_door_plank3 179,23 179,100 c0
rect kept-cell_door_band_t 122,35,76,4 8 e0
rect kept-cell_door_band_b 122,82,76,4 8 e0
dots kept-cell_door_studs 125,37 135,37 155,37 175,37 195,37 125,84 135,84 155,84 175,84 195,84 c7
rect kept-cell_door_hatch 150,48,20,14 0
line kept-cell_door_hatch_bar1 156,48 156,62 c8
line kept-cell_door_hatch_bar2 163,48 163,62 c8
rect kept-cell_door_hinge_t 120,33,4,8 0
rect kept-cell_door_hinge_b 120,80,4,8 0
poly bracket 205,45 215,45 215,48 208,48 205,53 6 e0
line bell_rope 214,48 214,54 c0
poly brass_bell 210,54 218,54 220,62 208,62 14 e6
rect clapper 213,62,2,3 6
line bracket_mount 204,43 204,55 c8
ellipse puddle 65,118,24,7 1 e0
line glint_1 60,117 63,117 c15
line glint_2 66,119 70,119 c14
line glint_3 55,118 57,118 c6
line glint_4 72,117 75,117 c14
line water_seep1 65,18 65,45 c1
line water_seep2 66,48 66,80 c1
line water_seep3 65,82 65,92 c1`,
    cycles: [
      {
        name: "the puddle's glints",
        areas: ["glint_1", "glint_2", "glint_3", "glint_4"],
        colors: [15, 14, 6],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: [
      {
        name: "the dripping water",
        at: [61, 92],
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
            "........."
          ],
          [
            "....9....",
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
            ".........",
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
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            ".........",
            "....f....",
            "...b9b...",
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
            "..9...9..",
            ".bb...bb."
          ]
        ],
        style: "loop",
        ms: 380
      }
    ],
    overlays: [{ object: "iron_grate", at: [78, 106] }, { object: "loose_hinge_pin", at: [114, 86] }]
  },
  cellar_passage: {
    version: 1,
    shot: "cellar; low timber passage beneath the shire court, with wooden steps ascending north into the courthouse hall and an iron-grated cell south; {steps}, {beams}, {cell door}, {steward}; moves: the wall lantern's flame (the candle recipe: a flicker), the lantern's glow on the floor and wall (the candlelight recipe: a flicker)",
    draw: `rect bg 0,0,320,136 0
rect stone_wall 0,0,320,80 fade:8,0/160,0/160,80
poly floor 0,80 320,80 320,136 0,136 fade:6,0/160,136/160,80
rect arch_north 120,10,80,72 0
rect steps_top 132,48,56,4 6
rect steps_riser1 132,52,56,4 0
rect steps_mid 128,56,64,5 6
rect steps_riser2 128,61,64,4 0
rect steps_low 122,65,76,6 6
rect steps_riser3 122,71,76,4 0
rect steps_base 116,75,88,7 mix:6,0@0.5
line step_lip1 132,48 188,48 c14
line step_lip2 128,56 192,56 c14
line step_lip3 122,65 198,65 c14
line step_lip4 116,75 204,75 c6
rect ceiling_beam_main 0,0,320,14 6 e0
line ceiling_edge 0,14 320,14 c0
rect beam_vert_l1 30,14,14,80 6 e0
rect beam_vert_l2 84,14,12,74 6 e0
rect beam_vert_r1 224,14,12,74 6 e0
rect beam_vert_r2 276,14,14,80 6 e0
poly brace_l 44,14 62,14 44,32 6 e0
poly brace_r 276,14 258,14 276,32 6 e0
rect cell_recess 10,34,36,70 0
rect cell_door 14,38,28,66 mix:8,0@0.7 e0
line cell_bar1 18,38 18,104 c8
line cell_bar2 22,38 22,104 c8
line cell_bar3 26,38 26,104 c8
line cell_bar4 30,38 30,104 c8
line cell_bar5 34,38 34,104 c8
line cell_bar6 38,38 38,104 c8
line cell_cross1 14,54 42,54 c0
line cell_cross2 14,88 42,88 c0
rect sconce_bracket 238,50,4,14 0
rect sconce_arm 242,56,8,2 0
rect lamp_body 248,50,8,14 mix:8,0@0.5 e0
ellipse glow_outer 252,56,32,24 mix:,14@0.2
ellipse glow_mid 252,56,18,14 mix:,14@0.3
ellipse floor_glow 250,96,40,16 mix:,14@0.25
ellipse wall_lit 246,56,12,10 14
ellipse lamp_flame 252,55,2,3 12
rect flame_core 252,55,1,2 14
rect tip_l 251,52,2,3 12
rect tip_r 253,52,2,3 14
poly steward_legs 158,84 163,84 165,102 163,102 162,92 160,92 159,102 157,102 0
poly steward_coat 155,62 167,62 169,86 153,86 0
poly steward_arm_l 154,64 152,74 155,76 156,66 0
poly steward_arm_r 167,64 171,76 168,78 165,66 0
ellipse steward_head 161,56,4,5 0
ellipse steward_hat 161,53,6,2 0
rect steward_hat_crown 158,49,6,4 0
line steward_lit_edge 167,60 169,84 c6
rect coal_scuttle 266,92,16,12 mix:8,0@0.5 e0
poly coal_pile 268,92 274,88 280,92 0`,
    cycles: [
      {
        name: "the flame tip",
        areas: ["tip_l", "tip_r"],
        colors: [12, 14],
        style: "flicker",
        ms: [500, 1600]
      },
      {
        name: "the lamplight",
        areas: ["glow_mid", "floor_glow", "wall_lit"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      }
    ],
    loops: [],
    overlays: [{ object: "lantern", at: [204, 88] }]
  },
  courthouse_hall: {
    version: 1,
    shot: "gaslight; the crowded courthouse hall with wet flagstones and tall arched courtroom doors; {records door}, {bailiff}, {crowd}, {puddle}; moves: the wet floor's glints (the shimmer recipe: a pingpong), the gaslight sconces (the candlelight recipe: a flicker)",
    draw: `rect bg 0,0,320,136 0
rect wall_far 50,0,220,95 fade:6,0/160,0/160,95
poly arch_north 120,90 120,28 126,18 140,12 160,10 180,12 194,18 200,28 200,90 0
poly court_door_l 122,88 122,30 158,24 158,88 6 e0
poly court_door_r 162,88 162,24 198,30 198,88 6 e0
line door_seam 160,18 160,88 c0
rect trim_n 118,22,84,4 8
poly arch_west 0,98 0,16 28,16 42,28 42,98 0
rect records_door 2,24,38,74 mix:6,0@0.5 e0
rect records_door_frame 0,20,44,4 8
poly arch_east 278,98 278,28 292,16 320,16 320,98 0
rect east_passage 282,24,38,74 0
rect east_frame 276,20,44,4 8
rect pillar_l 42,0,8,95 8 e0
rect pillar_r 270,0,8,95 8 e0
rect crown_moulding 0,0,320,8 8
line cornice 0,8 320,8 c0
poly floor 0,90 320,90 320,136 0,136 fade:8,0/160,90/160,136
line flag_h1 0,98 320,98 c0
line flag_h2 0,108 320,108 c0
line flag_h3 0,120 320,120 c0
line flag_v1 30,90 24,98 c0
line flag_v2 90,90 84,98 c0
line flag_v3 150,90 144,98 c0
line flag_v4 210,90 204,98 c0
line flag_v5 270,90 264,98 c0
line flag_v6 60,98 52,108 c0
line flag_v7 120,98 112,108 c0
line flag_v8 180,98 172,108 c0
line flag_v9 240,98 232,108 c0
line flag_v10 300,98 292,108 c0
line flag_v11 35,108 25,120 c0
line flag_v12 95,108 85,120 c0
line flag_v13 155,108 145,120 c0
line flag_v14 215,108 205,120 c0
line flag_v15 275,108 265,120 c0
line flag_v16 70,120 58,136 c0
line flag_v17 130,120 118,136 c0
line flag_v18 190,120 178,136 c0
line flag_v19 250,120 238,136 c0
ellipse glow_l 80,35,24,20 mix:,14@0.25
ellipse glow_r 240,35,24,20 mix:,14@0.25
rect sconce_l 78,38,4,8 0
rect sconce_r 238,38,4,8 0
ellipse flame_l 80,34,3,4 12
rect flame_core_l 80,33,1,2 14
rect flame_tip_la 79,31,2,2 12
rect flame_tip_lb 81,31,2,2 6
ellipse flame_r 240,34,3,4 12
rect flame_core_r 240,33,1,2 14
rect flame_tip_ra 239,31,2,2 12
rect flame_tip_rb 241,31,2,2 6
ellipse puddle_l 85,114,28,6 mix:0,6@0.4
ellipse puddle_m 160,122,36,7 mix:0,6@0.4
ellipse puddle_r 235,112,24,5 mix:0,6@0.4
line glint_1 76,113 79,113 c14
line glint_2 84,115 88,115 c15
line glint_3 92,113 95,113 c14
line glint_4 150,121 154,121 c14
line glint_5 158,123 163,123 c15
line glint_6 168,122 171,122 c14
line glint_7 228,111 232,111 c14
line glint_8 238,113 241,113 c15
poly crowd_bg 46,92 50,65 56,65 60,70 66,66 72,66 76,71 82,67 88,67 92,72 98,64 104,64 108,72 114,68 118,68 122,92 0
poly crowd_east 198,92 202,68 206,68 210,72 216,65 222,65 226,71 232,67 238,67 242,72 248,64 254,64 258,72 264,69 268,69 270,92 0
ellipse bailiff_hat 105,62,5,2 0
rect bailiff_crown 103,58,4,4 0
ellipse bailiff_head 105,65,3,4 mix:6,14@0.3
poly bailiff_body 99,69 111,69 113,92 97,92 4 e0
line bailiff_belt 99,79 111,79 c0
rect bailiff_buckle 104,78,2,2 14
line bailiff_leg_l 101,92 101,98 c0
line bailiff_leg_r 109,92 109,98 c0
line bailiff_staff 114,60 114,98 c6
ellipse crowd_head1 53,68,3,3 mix:6,0@0.5
poly crowd_coat1 48,72 58,72 60,94 46,94 mix:8,0@0.5 e0
ellipse crowd_head2 69,69,3,3 mix:6,0@0.5
poly crowd_coat2 64,73 74,73 75,93 63,93 mix:6,0@0.5 e0
ellipse crowd_head3 85,70,3,3 mix:6,0@0.5
poly crowd_coat3 80,74 90,74 92,95 78,95 0
ellipse crowd_head4 219,68,3,3 mix:6,0@0.5
poly crowd_coat4 214,72 224,72 225,94 213,94 0
ellipse crowd_head5 235,70,3,3 mix:6,0@0.5
poly crowd_coat5 230,74 240,74 242,95 228,95 mix:8,0@0.5 e0
ellipse crowd_head6 251,67,3,3 mix:6,0@0.5
poly crowd_coat6 246,71 256,71 258,93 244,93 mix:6,0@0.5 e0`,
    cycles: [
      {
        name: "the floor shimmer",
        areas: ["glint_1", "glint_2", "glint_3", "glint_4", "glint_5", "glint_6", "glint_7", "glint_8"],
        colors: [15, 14, 6],
        style: "pingpong",
        scatter: true,
        ms: 420
      },
      {
        name: "gaslight flickers",
        areas: ["flame_tip_lb", "flame_tip_rb"],
        colors: [12, 6],
        style: "flicker",
        ms: [500, 1600]
      },
      {
        name: "gaslight glow",
        areas: ["glow_l", "glow_r"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      }
    ],
    loops: [],
    overlays: []
  },
  records_office: {
    version: 1,
    shot: "lamplight; towering cedar bookshelves and a high clerk's desk; {clerk}, {archive cabinet}, {shelf}; moves: dust motes in the shaft of light (the dust recipe: a pingpong)",
    draw: `rect bg_wall 0,0,320,136 0
rect back_shadow 0,0,320,80 fade:0,6/160,0/160,80
rect floor 0,80,320,56 mix:6,0@0.65
line baseboard 0,80 320,80 c0
rect book_wall_l 0,0,54,120 mix:6,0@0.5 e0
line shelf_l1 0,24 54,24 c0
line shelf_l2 0,48 54,48 c0
line shelf_l3 0,72 54,72 c0
line shelf_l4 0,96 54,96 c0
rect bks_l1 4,4,46,20 4
rect bks_l2 6,28,44,20 6
rect bks_l3 2,52,48,20 8
rect bks_l4 4,76,46,20 6
rect arch_back 260,10,52,100 0
poly hall_arch 260,10 312,10 312,110 260,110 mix:6,14@0.25 e0
rect hall_glow 268,20,44,90 mix:14,0@0.75
line hall_door_edge 260,10 260,110 c6
rect desk_back 70,30,60,65 mix:6,0@0.4 e0
line shelf_b1 70,50 130,50 c0
line shelf_b2 70,72 130,72 c0
rect papers_b1 74,38,20,12 7
rect papers_b2 98,34,26,16 mix:7,8@0.3
rect papers_b3 74,56,48,16 6
rect archive_cabinet 140,20,54,80 mix:6,0@0.3 e0
line archive_cabinet_mid 167,20 167,100 c0
rect archive_cabinet_l 143,24,22,72 mix:6,0@0.5 e0
rect archive_cabinet_r 170,24,22,72 mix:6,0@0.5 e0
dots archive_cabinet_knobs 164,60 172,60 c14
rect archive_cabinet_open 140,20,54,80 0 e0
rect archive_cabinet_open_shelves 142,22,50,76 mix:6,0@0.7
line archive_cabinet_open_s1 142,46 192,46 c6
line archive_cabinet_open_s2 142,70 192,70 c6
poly archive_cabinet_open_dleft 140,20 126,26 126,104 140,100 mix:6,0@0.4 e0
poly archive_cabinet_open_dright 194,20 208,26 208,104 194,100 mix:6,0@0.4 e0
poly light_shaft 260,0 320,0 210,136 90,136 mix:,14@0.2
poly floor_light 90,100 240,90 270,136 120,136 mix:6,14@0.3
rect desk_body 180,72,64,48 mix:6,0@0.5 e0
poly desk_top 176,68 248,68 244,74 172,74 6 e14
rect desk_leg_l 182,118,6,18 0
rect desk_leg_r 234,118,6,18 0
rect desk_shadow 172,128,72,8 mix:,0@0.6
rect papers_d1 184,66,22,3 7
rect papers_d2 210,65,18,4 15
rect papers_d3 194,64,16,3 mix:7,15@0.5
poly clerk 214,34 226,34 222,48 218,48 8
ellipse clerk_head 220,30,4,5 8
poly clerk_shoulders 210,38 230,38 234,68 206,68 mix:8,0@0.5 e0
rect clerk_cuff_r 206,60,4,6 7
rect clerk_cuff_l 230,60,4,6 7
line clerk_quill 204,58 198,50 c15
dots dust_specks 140,45 160,35 180,50 200,40 220,55 150,70 170,85 190,75 210,90 230,80 130,95 150,110 175,105 205,115 225,125 160,120 185,90 195,30 215,20 240,40 250,60 145,55 165,65 175,40 185,60 215,70 235,95 245,110 135,80 155,90 170,100 190,110 210,120 220,100 200,85 180,80 160,105 140,65 225,45 235,35 c6`,
    cycles: [
      {
        name: "the dust",
        areas: ["dust_specks"],
        colors: [6, 6, 6, 14, 15],
        style: "pingpong",
        scatter: true,
        ms: 380
      }
    ],
    loops: [],
    overlays: [{ object: "parish_ledger", at: [148, 52] }]
  },
  cloakroom: {
    version: 1,
    shot: "gaslight; damp wooden cloakroom with cast pegs, wet pine boards, and a heavy soaked coat hanging; {soaked greatcoat}, {pegs}, {boards}, {doorway}; moves: the rain outside the west door (the rain recipe: a scroll)",
    draw: `rect back_wall 0,0,320,84 fade:6,0/160,0/160,84
rect floor 0,84,320,52 fade:6,0/160,84/160,136
line floor_line 0,84 320,84 c0
line plank_1 0,96 320,96 c0
line plank_2 0,110 320,110 c0
line plank_3 0,124 320,124 c0
poly mud_patch1 130,102 165,100 180,108 140,112 8 e0
poly mud_patch2 80,115 110,114 125,122 95,123 8 e0
poly mud_patch3 210,95 240,94 255,100 220,102 8 e0
rect doorway_frame 16,14,44,82 6 e0
rect doorway 22,20,32,76 0
rect rain_pane 22,20,32,76 8
line rain_far1 25,24 25,30 c7
line rain_far2 30,36 30,42 c7
line rain_far3 38,22 38,28 c7
line rain_far4 45,40 45,46 c7
line rain_far5 49,26 49,32 c7
line rain_far6 27,52 27,58 c7
line rain_far7 34,60 34,66 c7
line rain_far8 41,50 41,56 c7
line rain_far9 47,68 47,74 c7
line rain_near1 28,26 28,34 c15
line rain_near2 36,44 36,52 c15
line rain_near3 43,30 43,38 c15
line rain_near4 32,66 32,74 c15
line rain_near5 48,54 48,62 c15
line doorway_sill 16,96 60,96 c6
rect rail_back 70,42,240,8 6 e0
line rail_highlight 70,43 310,43 c14
rect peg_1 85,44,4,8 8 e0
rect peg_2 115,44,4,8 8 e0
rect peg_3 145,44,4,8 8 e0
rect peg_4 175,44,4,8 8 e0
rect peg_5 205,44,4,8 8 e0
rect peg_6 235,44,4,8 8 e0
rect peg_7 265,44,4,8 8 e0
rect peg_8 295,44,4,8 8 e0
dots peg_hooks 87,48 117,48 147,48 177,48 207,48 237,48 267,48 297,48 c7
poly soaked_greatcoat_shadow 160,118 200,118 206,126 154,126 mix:,0@0.7
poly soaked_greatcoat 168,44 182,44 198,64 200,108 152,108 154,64 8 e0
poly coat_collar 169,45 181,45 185,55 165,55 0
line coat_fold1 175,55 174,108 c0
line coat_fold2 184,65 186,106 c0
line coat_fold3 162,68 160,105 c0
line coat_wet_sheen1 169,58 171,85 c7
line coat_wet_sheen2 189,68 190,95 c7
dots drip_mud 172,112 176,114 182,113 186,115 c8
rect bench 215,82,85,10 6 e0
line bench_top 215,82 300,82 c14
rect bench_leg1 222,92,5,14 6 e0
rect bench_leg2 290,92,5,14 6 e0
rect puddle_under_coat 166,114,20,4 mix:8,0@0.5`,
    cycles: [
      {
        name: "rain_far",
        areas: [
          "rain_far1",
          "rain_far2",
          "rain_far3",
          "rain_far4",
          "rain_far5",
          "rain_far6",
          "rain_far7",
          "rain_far8",
          "rain_far9"
        ],
        style: "scroll",
        dir: "down",
        ms: 220
      },
      {
        name: "rain_near",
        areas: ["rain_near1", "rain_near2", "rain_near3", "rain_near4", "rain_near5"],
        style: "scroll",
        dir: "down",
        ms: 110
      }
    ],
    loops: [],
    overlays: [{ object: "muddy_boots", at: [238, 74] }]
  },
  main_courtroom: {
    version: 1,
    shot: "gaslight; the judge's bench high under tall leaded windows; {judge blackwood}, {prosecutor}, {chambers door}, {courtyard door}; moves: rain beyond the courtyard door (the rain recipe: two scroll cycles)",
    draw: `rect backwall 0,0,320,136 fade:8,0/160,0/160,110
rect panelling 0,68,320,68 6 e0
line wpanel_1 40,68 40,136 c0
line wpanel_2 85,68 85,136 c0
line wpanel_3 235,68 235,136 c0
line wpanel_4 280,68 280,136 c0
rect courtdoor_frame 126,16,68,90 6 e0
rect courtdoor_arch 130,20,60,86 0
rect courtdoor_strip_far_1 134,22,10,80 8
rect courtdoor_strip_near_1 144,22,10,80 8
rect courtdoor_strip_far_2 154,22,12,80 8
rect courtdoor_strip_near_2 166,22,10,80 8
rect courtdoor_strip_far_3 176,22,10,80 8
line rain_far_1 136,25 136,28 c9
line rain_far_2 140,42 140,46 c9
line rain_far_3 138,65 138,69 c9
line rain_far_4 156,30 156,34 c9
line rain_far_5 162,55 162,59 c9
line rain_far_6 158,80 158,84 c9
line rain_far_7 178,26 178,30 c9
line rain_far_8 182,48 182,52 c9
line rain_far_9 180,72 180,76 c9
line rain_near_1 146,24 146,29 c15
line rain_near_2 150,52 150,58 c15
line rain_near_3 148,78 148,84 c15
line rain_near_4 168,28 168,34 c15
line rain_near_5 172,60 172,66 c15
line rain_near_6 170,82 170,88 c15
line courtdoor_pane_v1 149,20 149,106 c0
line courtdoor_pane_v2 171,20 171,106 c0
line courtdoor_pane_h1 130,48 190,48 c0
line courtdoor_pane_h2 130,76 190,76 c0
rect courtyard_door 128,18,64,88 mix:6,0@0.75 e0
line courtdoor_mullion 160,18 160,106 c0
line courtdoor_transom 128,45 192,45 c0
rect ch_frame 10,32,30,76 6 e0
poly chambers_door 12,34 38,34 38,108 12,108 0
line ch_panel 24,34 24,108 c6
line ch_mid 12,70 38,70 c6
rect floor 0,106,320,30 mix:6,0@0.6
line floor_trim 0,106 320,106 c0
poly bench_shadow 90,116 230,116 250,136 70,136 mix:,0@0.7
poly bench_base 95,50 225,50 235,116 85,116 6 e0
rect bench_top 90,46,140,6 6 e14
poly bench_mould_l 95,52 105,52 100,112 90,112 0
poly bench_mould_r 225,52 215,52 220,112 230,112 0
rect bench_panel 112,58,96,48 mix:6,0@0.3 e0
line bench_panel_mid 160,58 160,106 c0
poly judge_blackwood_robe 144,30 176,30 182,50 138,50 0
ellipse judge_blackwood_head 160,22,6,8 6
ellipse judge_blackwood_wig 160,19,8,6 7 e15
rect judge_blackwood_cravat 158,26,4,6 15
rect pros_shadow 54,124,24,6 mix:,0@0.7
poly prosecutor 58,74 72,74 76,125 54,125 0
ellipse pros_head 65,66,5,6 6
poly pros_wig 60,63 70,63 72,69 58,69 7
rect pros_cravat 64,72,3,5 15
line pros_table 48,96 82,96 c6
poly pros_desk 48,96 82,96 84,126 46,126 6 e0
rect gallery_rail 248,82,72,4 6 e0
line gallery_post1 254,86 254,120 c0
line gallery_post2 270,86 270,120 c0
line gallery_post3 286,86 286,120 c0
line gallery_post4 302,86 302,120 c0
line gallery_base 248,120 320,120 c0
ellipse spect_1 262,74,5,5 0
ellipse spect_2 278,71,6,6 0
ellipse spect_3 294,75,5,5 0
ellipse spect_4 310,72,5,6 0
poly spect_body 252,80 320,80 320,95 252,95 0
line gas_pipe 160,0 160,8 c0
poly gas_fixture 154,8 166,8 164,12 156,12 8
ellipse lamp_glow 160,16,12,6 mix:,14@0.3
ellipse lamp_flame 160,14,2,3 14`,
    cycles: [],
    loops: [],
    overlays: []
  },
  judges_chambers: {
    version: 1,
    shot: "ember; dark wood-panelled judge's chambers with book-lined shelves and a glowing fireplace, a {silver seal} on the mahogany desk, and a heavy door leading east; {grate}, {desk}, {door}, {shelves}; moves: the fireplace embers (the candle recipe: a flicker)",
    draw: `rect bg 0,0,320,136 0
rect wall_back 0,0,320,86 fade:6,0/160,0/160,86
rect floor 0,86,320,50 fade:4,0/160,86/160,136
line wainscot 0,85 320,85 c6
rect shelves_l 8,10,70,75 6 e0
line shelf_l1 8,28 77,28 c0
line shelf_l2 8,46 77,46 c0
line shelf_l3 8,64 77,64 c0
rect books_l1 10,12,66,16 mix:4,0@0.4
rect books_l2 10,30,66,16 mix:6,0@0.3
rect books_l3 10,48,66,16 mix:4,0@0.6
rect books_l4 10,66,66,18 mix:6,0@0.5
line bspine_1 22,12 22,27 c0
line bspine_2 35,12 35,27 c0
line bspine_3 50,12 50,27 c0
line bspine_4 62,12 62,27 c0
line bspine_5 18,30 18,45 c0
line bspine_6 30,30 30,45 c0
line bspine_7 48,30 48,45 c0
line bspine_8 65,30 65,45 c0
line bspine_9 25,48 25,63 c0
line bspine_10 42,48 42,63 c0
line bspine_11 58,48 58,63 c0
rect fp_mantel 115,36,90,8 6 e0
rect fp_breast 122,44,76,52 0
rect fp_stone 124,46,72,50 mix:6,0@0.6
rect fp_opening 135,58,50,38 0
poly fp_arch 135,58 160,53 185,58 185,60 135,60 0
rect grate 144,82,32,14 0
line grate_b1 144,85 176,85 c8
line grate_b2 144,89 176,89 c8
line grate_v1 147,82 147,95 c0
line grate_v2 153,82 153,95 c0
line grate_v3 160,82 160,95 c0
line grate_v4 167,82 167,95 c0
line grate_v5 173,82 173,95 c0
ellipse glow_far 160,86,45,25 mix:,4@0.3
ellipse glow_mid 160,87,30,16 mix:,12@0.35
ellipse glow_core 160,88,16,8 4
poly peat_coals 148,91 155,87 165,87 172,91 168,93 152,93 4
dots ember_dots 151,89 154,88 158,90 162,88 166,89 169,91 c12
dots ember_hot 156,89 160,89 164,90 c14
poly door_frame 265,16 312,16 312,106 265,106 0
rect door 267,18,43,86 6
rect door_p1 271,24,16,30 0
rect door_p2 291,24,16,30 0
rect door_p3 271,60,16,38 0
rect door_p4 291,60,16,38 0
rect door_in1 272,25,14,28 mix:6,0@0.4
rect door_in2 292,25,14,28 mix:6,0@0.4
rect door_in3 272,61,14,36 mix:6,0@0.4
rect door_in4 292,61,14,36 mix:6,0@0.4
ellipse knob 271,58,2,3 14
rect desk_shadow 42,108,86,16 mix:,0@0.6
poly desk_top 40,92 128,92 122,99 34,99 6 e0
line desk_edge 34,99 122,99 c12
rect desk_body 40,99,80,24 6 e0
line desk_trim 40,111 120,111 c0
line desk_div 80,99 80,123 c0
rect desk_leg_l 38,99,6,26 mix:6,0@0.5
rect desk_leg_r 118,99,6,26 mix:6,0@0.5
rect inkstand 86,90,14,4 0
line quill 95,84 98,91 c15
rect silver_seal 68,93,8,6 mix:7,15@0.5 e0
dots seal_glint 69,94 70,94 c15
rect chair_back 14,84,18,34 mix:4,0@0.4 e0
rect chair_seat 12,104,22,6 4 e0
line chair_leg1 14,110 14,124 c0
line chair_leg2 32,110 32,124 c0
rect rug 110,102,96,28 mix:4,0@0.5
rect rug_inner 116,106,84,20 mix:6,4@0.5 e0
line rug_fringe_t 110,102 206,102 c12
line rug_fringe_b 110,130 206,130 c12`,
    cycles: [
      {
        name: "the embers",
        areas: ["ember_dots", "ember_hot", "glow_core"],
        colors: [14, 12, 4],
        style: "flicker",
        ms: [500, 1600]
      }
    ],
    loops: [],
    overlays: []
  },
  rainy_courtyard: {
    version: 1,
    shot: "fog; the rainy cobblestone courtyard outside the shire court; {twin brother}, {stagecoach}, {rain barrel}, {inn receipt}; moves: the overflowing gutter pour (the running water recipe: a scroll), the courtyard puddle glints (the shimmer recipe: a pingpong)",
    draw: `rect court_sky 0,0,320,38 fade:8,7/160,0/160,38
rect wall_back 0,38,320,44 fade:7,8/160,38/160,82
poly court_roof 0,30 320,30 320,40 0,40 0
rect stone_sill 20,46,44,4 8
rect win_arch_1 22,50,40,24 0
rect win_arch_1_pane 24,52,36,20 mix:8,7@0.3
rect stone_sill_2 256,46,44,4 8
rect win_arch_2 258,50,40,24 0
rect win_arch_2_pane 260,52,36,20 mix:8,7@0.3
rect gutter_pipe 242,30,6,42 0
rect gutter_lip 240,28,10,4 8
rect yard_ground 0,82,320,54 fade:8,0/160,82/160,136
poly stagecoach 12,62 82,62 88,74 88,96 10,96 8,76 0
rect stagecoach_cab 14,64,68,26 8 e0
rect stagecoach_w1 20,68,18,14 7 e0
rect stagecoach_w2 46,68,18,14 7 e0
ellipse stagecoach_wheel_f 26,96,11,11 0
ellipse stagecoach_wheel_f_in 26,96,8,8 8
ellipse stagecoach_wheel_b 72,96,13,13 0
ellipse stagecoach_wheel_b_in 72,96,10,10 8
poly rain_barrel 236,70 254,70 252,98 238,98 0
rect rain_barrel_body 237,72,16,24 8 e0
line rain_barrel_hoop1 237,77 253,77 c0
line rain_barrel_hoop2 238,89 252,89 c0
rect gutter_fall 243,32,4,38 7
poly pour_r1 243,36 247,36 247,38 243,38 mix:7,15@0.5
poly pour_r2 243,44 247,44 247,47 243,47 mix:7,15@0.75
poly pour_r3 243,54 247,54 247,56 243,56 15
poly pour_r4 243,62 247,62 247,65 243,65 mix:7,15@0.5
poly twin_brother 148,66 152,66 154,73 150,73 0
poly twin_brother_hat 146,65 154,65 153,60 147,60 0
line twin_brother_brim 144,65 156,65 c0
poly twin_brother_body 145,74 155,74 158,102 142,102 0
poly twin_brother_cloak 143,76 157,76 160,98 140,98 8 e0
line twin_brother_leg1 146,102 146,112 c0
line twin_brother_leg2 153,102 153,112 c0
ellipse puddle_patch 130,114,36,9 mix:8,7@0.3
line shim_1 120,113 124,113 c15
line shim_2 134,115 137,115 c7
line shim_3 148,113 151,113 c15
line shim_4 156,116 159,116 c7
line shim_5 126,116 128,116 c15
line shim_6 140,112 144,112 c15
rect court_step 0,126,320,10 fade:8,0/160,126/160,136`,
    cycles: [
      {
        name: "the gutter pour",
        areas: ["gutter_fall", "pour_r1", "pour_r2", "pour_r3", "pour_r4"],
        style: "scroll",
        dir: "down",
        ms: 90
      },
      {
        name: "the puddle glints",
        areas: ["shim_1", "shim_2", "shim_3", "shim_4", "shim_5", "shim_6"],
        colors: [15, 7, 8],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: [],
    overlays: [{ object: "inn_receipt", at: [170, 108] }]
  }
};

export const endings = {
  flee_in_coach: {
    version: 1,
    shot: "fog; a stagecoach door framed against pouring rain as the fugitive flees; moves: the water pouring from the gutter (the running water recipe: water falling), the puddle's glints (the shimmer recipe: a pingpong)",
    draw: `rect bg 0,0,320,136 8
rect sky 0,0,320,50 fade:8,7/0,0/0,50
poly court_wall 0,0 210,0 210,90 0,90 mix:8,0@0.5
line roof_lip 0,22 210,22 c0
poly roof 0,0 210,0 210,22 0,22 8
line cornice 0,23 210,23 c7
rect window_arch 40,34,32,46 0
rect window_pane 43,37,26,40 mix:7,8@0.5
line win_v 56,37 56,77 c0
line win_h1 43,50 69,50 c0
line win_h2 43,63 69,63 c0
rect buttress 110,24,16,66 0
poly butt_shade 112,24 126,24 126,90 112,90 mix:8,0@0.7
rect ground 0,90,320,46 fade:8,0/0,90/0,136
poly cobble_shade 0,92 210,92 210,136 0,136 mix:8,0@0.4
rect barrel 172,66,22,28 0
rect barrel_mid 173,67,20,26 mix:8,0@0.5
line b_band1 172,72 194,72 c7
line b_band2 172,86 194,86 c7
rect gutter_lip 180,22,8,3 0
rect water_body 182,25,4,45 8
poly w_row1 182,28 186,28 186,30 182,30 mix:8,7@0.25
poly w_row2 182,35 186,35 186,38 182,38 mix:8,7@0.5
poly w_row3 182,44 186,44 186,47 182,47 mix:8,7@0.75
poly w_row4 182,53 186,53 186,56 182,56 mix:8,7@0.5
poly w_row5 182,62 186,62 186,64 182,64 mix:8,7@0.25
line b_rim 171,66 195,66 c15
ellipse puddle 120,115,45,14 mix:8,7@0.5 e0
line glint_1 95,114 98,114 c15
line glint_2 108,117 111,117 c7
line glint_3 118,112 121,112 c15
line glint_4 132,116 135,116 c7
line glint_5 142,113 145,113 c15
poly coach_body 200,10 320,10 320,136 200,136 0
rect coach_panel 210,18,100,110 mix:8,0@0.6 e0
rect door_frame 220,24,85,98 0
poly coach_roof 195,10 320,5 320,16 195,16 8
line coach_trim 195,16 320,16 c7
poly wheel_arch 210,108 260,108 260,136 210,136 0
ellipse wheel_hub 235,130,18,18 0
ellipse wheel_rim 235,130,16,16 8
ellipse wheel_inner 235,130,12,12 0
rect door_opening 224,28,78,92 mix:8,0@0.8
rect window_door 232,34,32,30 0
rect glass_door 234,36,28,26 mix:7,8@0.4
line dwin_v 248,36 248,62 c0
line dwin_h 234,48 262,48 c0
poly seat_cushion 268,70 300,70 300,90 268,90 mix:8,0@0.5 e0
ellipse twin_head 280,54,5,7 0
poly twin_body 272,61 292,61 296,88 268,88 0
poly twin_arm 270,68 262,82 266,84 274,72 0
rect receipt_paper 260,82,4,5 15
rect coach_sill 220,118,88,6 8
line sill_highlight 220,118 308,118 c15
line coach_shadow 0,135 320,135 c0`,
    cycles: [
      {
        name: "the gutter water",
        areas: ["water_body", "w_row1", "w_row2", "w_row3", "w_row4", "w_row5"],
        style: "scroll",
        dir: "down",
        ms: 90
      },
      {
        name: "the puddle glints",
        areas: ["glint_1", "glint_2", "glint_3", "glint_4", "glint_5"],
        colors: [15, 7, 8],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: []
  },
  exonerate_twin: {
    version: 1,
    shot: "lamplight; Judge Blackwood strikes the gavel atop the high bench beneath rain-streaked arched windows; moves: the rain beyond the window (snow or rain beyond a window: a scroll), the bench lamp's glow (candlelight, lamplight, firelight: a flicker)",
    draw: `rect court_back 0,0,320,80 fade:0,6/160,0/160,80
rect panelling 0,80,320,56 6
rect window_frame 120,4,80,68 0
poly window_arch 120,24 160,4 200,24 0
rect pane_far_1 126,24,12,44 1
rect pane_near_1 140,20,16,48 1
rect pane_far_2 158,16,16,52 1
rect pane_near_2 176,22,18,46 1
poly rain_far_strip 126,24 138,24 138,68 126,68 1
poly rain_near_strip 140,20 156,20 156,68 140,68 1
line rain_f1 128,26 128,29 c9
line rain_f2 134,35 134,38 c9
line rain_f3 130,48 130,51 c9
line rain_f4 136,58 136,61 c9
line rain_n1 144,24 144,28 c11
line rain_n2 150,38 150,42 c11
line rain_n3 146,52 146,56 c11
line rain_n4 153,60 153,64 c11
line win_mullion_v1 139,22 139,68 c0
line win_mullion_v2 157,14 157,68 c0
line win_mullion_v3 175,22 175,68 c0
line win_transom 124,44 196,44 c0
poly bench_back 60,48 260,48 270,96 50,96 mix:6,0@0.5 e0
rect bench_top 46,62,228,8 6 e0
line bench_rim 46,62 274,62 c14
rect desk_pedestal 70,70,180,48 mix:6,0@0.7 e0
line desk_panel_l 85,74 85,114 c0
line desk_panel_r 235,74 235,114 c0
rect baseboard 0,118,320,18 mix:6,0@0.6 e0
rect gallery_rail 0,102,320,6 0
line rail_top 0,102 320,102 c6
line baluster_1 40,108 40,126 c0
line baluster_2 90,108 90,126 c0
line baluster_3 230,108 230,126 c0
line baluster_4 280,108 280,126 c0
poly spec_l1 15,100 25,92 32,100 28,135 10,135 0
poly spec_l2 34,102 42,95 48,102 45,135 30,135 0
poly spec_r1 270,100 278,92 286,100 282,135 265,135 0
poly spec_r2 290,104 298,96 305,104 302,135 285,135 0
poly const_torso 88,64 104,64 106,104 84,104 1 e0
ellipse const_head 96,56,5,6 0
rect const_belt 87,80,18,3 0
poly pris_torso 108,70 120,70 122,104 106,104 8 e0
ellipse pris_head 114,63,5,5 0
ellipse lamp_pool 220,62,26,12 mix:,14@0.3
ellipse lamp_mid 220,62,16,7 mix:,14@0.5
poly lamp_post 218,52 222,52 223,62 217,62 6 e0
ellipse lamp_globe 220,49,4,4 14 e15
poly judge_robes 142,42 178,42 186,88 134,88 0
ellipse judge_wig 160,34,9,8 7 e0
ellipse judge_wig_curl_l 153,38,3,5 7 e0
ellipse judge_wig_curl_r 167,38,3,5 7 e0
ellipse judge_head 160,36,4,4 6
rect judge_bands 158,42,4,6 15
poly judge_arm_r 170,46 182,34 187,38 174,52 0
line gavel_handle 182,36 195,26 c6
rect gavel_head 192,23,7,5 6 e0
rect block 192,60,10,4 6 e0
line block_edge 192,60 202,60 c14
poly boot_l 140,59 146,59 148,64 138,64 0
poly boot_r 149,58 155,58 157,64 147,64 0
dots silt_l 140,63 141,63 142,63 143,63 c1
dots silt_r 149,63 150,63 151,63 152,63 c1
rect slip_paper 131,61,6,4 15`,
    cycles: [
      {
        name: "the rain beyond the window",
        areas: ["rain_f1", "rain_f2", "rain_n1", "rain_n2"],
        style: "scroll",
        dir: "down",
        ms: 110
      },
      {
        name: "the bench lamp's glow",
        areas: ["lamp_pool", "lamp_mid", "lamp_globe"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      }
    ],
    loops: []
  }
};

export const cover = {
  shot: "the split; gaslight palette; twin silhouettes face each other divided by cold iron bars and rain; which brother will hang?; moves: rain beyond the window (snow or rain recipe), lantern flicker (candle recipe), puddle glints (shimmer recipe)",
  draw: `rect sky_bg 0,120,480,350 0
rect stone_wall 0,120,480,240 fade:8,0/240,120/240,360
rect window_left 90,135,60,110 8
rect window_right 330,135,60,110 8
rect win_l_pane 94,139,52,102 1
rect win_r_pane 334,139,52,102 1
rect rain_pane_l1 96,140,10,100 1
rect rain_pane_l2 112,140,10,100 1
rect rain_pane_l3 128,140,10,100 1
rect rain_pane_r1 336,140,10,100 1
rect rain_pane_r2 352,140,10,100 1
rect rain_pane_r3 368,140,10,100 1
line rain_far1 100,145 100,150 c8
line rain_far2 120,160 120,165 c8
line rain_far3 340,150 340,155 c8
line rain_far4 360,170 360,175 c8
line rain_far5 102,190 102,195 c8
line rain_far6 342,200 342,205 c8
line rain_near1 105,155 105,163 c9
line rain_near2 125,180 125,188 c9
line rain_near3 345,165 345,173 c9
line rain_near4 365,195 365,203 c9
line rain_near5 107,210 107,218 c9
line rain_near6 347,220 347,228 c9
rect win_l_bar1 119,139,2,102 0
rect win_l_bar2 94,189,52,2 0
rect win_r_bar1 359,139,2,102 0
rect win_r_bar2 334,189,52,2 0
rect court_floor 0,330,480,140 mix:6,0@0.65
rect bench_wood 60,320,360,16 6 e0
line bench_hi 60,320 420,320 c14
rect post_l 75,250,14,80 6 e0
rect post_r 391,250,14,80 6 e0
rect dock_rail 75,248,330,6 6 e0
ellipse lantern_glow 240,210,50,40 mix:,14@0.25
ellipse lantern_inner 240,210,24,20 mix:,14@0.45
rect lan_frame 235,202,10,18 0
rect lan_glass 237,204,6,14 14
ellipse lan_core 240,211,2,3 15
rect lan_tip_l 239,207,1,2 12
rect lan_tip_r 240,207,1,2 14
line dock_bar1 170,190 170,330 c0
line dock_bar2 195,190 195,330 c0
line dock_bar3 220,190 220,330 c0
line dock_bar4 240,225 240,330 c0
line dock_bar5 260,190 260,330 c0
line dock_bar6 285,190 285,330 c0
line dock_bar7 310,190 310,330 c0
poly pris_body 100,260 155,260 162,370 92,370 0
ellipse pris_head 132,230,11,14 0
rect pris_collar 128,244,8,8 7
line pris_rim 142,220 144,244 c14
line pris_sh_rim 144,260 162,280 c14
poly flee_body 325,260 380,260 388,370 318,370 0
ellipse flee_head 348,230,11,14 0
poly flee_hat 330,226 366,224 362,212 334,213 0
rect flee_brim 326,225,44,3 0
line flee_rim 338,220 336,244 c14
line flee_sh_rim 336,260 322,285 c14
poly mud_pool1 110,380 200,375 220,395 130,405 0
poly mud_pool2 280,385 370,380 390,400 300,410 0
poly mud_pool3 180,410 300,410 320,435 160,430 0
line pshimmer1 130,385 134,385 c14
line pshimmer2 160,388 163,388 c15
line pshimmer3 180,382 183,382 c6
line pshimmer4 310,390 314,390 c14
line pshimmer5 340,386 343,386 c15
line pshimmer6 360,395 363,395 c6
line pshimmer7 210,418 214,418 c14
line pshimmer8 240,422 243,422 c15
line pshimmer9 270,416 273,416 c6`,
  cycles: [
    {
      name: "rain_far",
      areas: ["rain_far1", "rain_far2", "rain_far3", "rain_far4", "rain_far5", "rain_far6"],
      style: "scroll",
      dir: "down",
      ms: 220
    },
    {
      name: "rain_near",
      areas: ["rain_near1", "rain_near2", "rain_near3", "rain_near4", "rain_near5", "rain_near6"],
      style: "scroll",
      dir: "down",
      ms: 110
    },
    {
      name: "lantern_tips",
      areas: ["lan_tip_l", "lan_tip_r"],
      colors: [12, 14],
      style: "flicker",
      ms: [500, 1600]
    },
    {
      name: "puddle_shimmer",
      areas: [
        "pshimmer1",
        "pshimmer2",
        "pshimmer3",
        "pshimmer4",
        "pshimmer5",
        "pshimmer6",
        "pshimmer7",
        "pshimmer8",
        "pshimmer9"
      ],
      colors: [15, 14, 6],
      style: "pingpong",
      scatter: true,
      ms: 420
    }
  ],
  loops: [],
  titleAt: "top"
};

export const boxart = {
  shot: "the split composition; lamplight palette; one brother caged in the dock while his double watches the rain coach outside; which twin will hang for the robbery?",
  draw: `rect bg_fill 0,0,480,304 0
rect wall_left 0,0,240,304 fade:6,0/120,40/120,300
rect wall_right 240,0,240,304 fade:1,0/360,40/360,300
line divide 240,0 240,304 c0
line divide_trim 238,0 238,304 c6
line divide_trim2 242,0 242,304 c8
ellipse glow_lamp 90,60,60,60 mix:,14@0.25
ellipse glow_lamp_inner 90,60,30,30 mix:,14@0.4
rect lamp_bracket 86,30,8,14 0
poly lamp_body 82,44 98,44 94,76 86,76 14 e0
line lamp_frame 90,44 90,76 c0
line lamp_cross 84,60 96,60 c0
poly arch_window 290,20 430,20 430,160 290,160 mix:1,9@0.5 e0
ellipse arch_top 360,20,70,20 mix:1,9@0.5
line win_mullion_v 360,0 360,160 c0
line win_mullion_h 290,80 430,80 c0
line rain_1 300,30 292,54 c9
line rain_2 340,40 332,68 c9
line rain_3 380,24 372,50 c9
line rain_4 410,50 402,78 c9
line rain_5 315,90 307,118 c9
line rain_6 355,100 347,126 c9
line rain_7 395,85 387,112 c9
line rain_8 330,120 322,148 c9
poly coach_body 340,110 420,110 415,145 345,145 0
poly coach_roof 345,105 415,105 420,110 340,110 8
ellipse coach_wheel1 355,145,12,12 8 e0
ellipse coach_wheel2 405,145,12,12 8 e0
line coach_spoke1 355,133 355,157 c0
line coach_spoke2 405,133 405,157 c0
rect coach_light 336,118,4,6 14
poly dock_base 30,210 230,210 230,304 30,304 mix:6,0@0.6 e0
rect dock_ledge 24,204,212,8 6 e0
rect bar_1 50,110,5,96 0
rect bar_2 80,110,5,96 0
rect bar_3 110,110,5,96 0
rect bar_4 140,110,5,96 0
rect bar_5 170,110,5,96 0
rect bar_6 200,110,5,96 0
rect bar_top 40,106,170,6 0
ellipse prisoner_head 125,130,14,18 0
poly prisoner_hair 114,124 136,124 134,114 116,114 0
poly prisoner_body 105,148 145,148 152,220 98,220 0
poly prisoner_cravat 122,148 128,148 127,165 123,165 7
line prisoner_rim_l 111,126 111,142 c14
line prisoner_rim_sh 102,150 96,180 c14
poly dock_panel_shadow 30,212 230,212 230,224 30,224 mix:0,6@0.4
rect judge_bench 0,260,70,44 mix:6,0@0.7 e0
line judge_gavel_handle 35,256 50,250 c6
rect judge_gavel_head 48,246,8,12 0
ellipse escapee_head 310,135,14,18 0
poly escapee_hat_brim 290,128 334,128 332,124 292,124 0
rect escapee_hat_crown 296,104,28,22 0
poly escapee_cape 295,150 325,150 345,260 280,260 0
line escapee_rim_r 324,126 324,146 c9
line escapee_rim_cape 326,150 345,240 c9
poly mud_puddle 260,260 410,260 390,300 280,300 mix:1,0@0.7 e0
line puddle_glint 290,275 350,275 c9
line puddle_glint2 310,285 370,285 c9
rect boots_mud 296,252,14,12 0
rect boots_mud_r 314,252,14,12 0
line sill 270,160 450,160 c6
rect sill_under 274,162,172,6 0
dots rain_splash 285,160 320,160 380,160 425,160 c15`,
  titleAt: "bottom"
};

// The colour the cover and the box art stand on, as the world states it (BRIEF.md §7); a world that states none has none: the game measures it from the rooms.
export const bg = 6;
