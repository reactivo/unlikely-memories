// Pictures for "The Captain's Coat" (shared by the world's languages): one per room (8) and one per ending (2), as the world's AI drew them in the short notation
// (BRIEF.md §7); the poster of its page (cover) and its box art. Written by tools/world.mjs add from the hand-in.

export default {
  inn_kitchen: {
    version: 1,
    shot: "lamplight; a hot inn kitchen with a fire under a kettle, hanging pots and the stuck back door to the yard; {pots}, {door}; moves: the fire flickers",
    draw: `rect wall 0,0,320,74 fade:14,6/96,24/300,64
rect floor 0,74,320,62 fade:6,0/160,74/160,136
rect beam_top 0,6,320,7 mix:6,0@0.6
rect beam_mid 0,34,320,4 mix:6,0@0.75
rect win_frame 138,10,38,32 6 e0
rect win_pane 142,14,30,24 1
line win_cross_v 157,14 157,38 c6
line win_cross_h 142,26 172,26 c6
poly win_glint 146,18 152,16 148,24 144,24 9
rect yard_door_frame 214,4,62,70 6 e0
rect yard_door 219,9,52,65 6
line yard_door_plank1 233,10 233,73 c0
line yard_door_plank2 247,10 247,73 c0
line yard_door_plank3 261,10 261,73 c0
rect yard_door_brace 219,32,52,7 mix:6,0@0.45
dots yard_door_nails 226,15 254,15 226,60 254,60 240,36 c0
dots yard_door_keyhole 250,45 251,46 250,47 c0
poly yard_door_open_dark 219,9 271,9 271,74 219,74 0
poly yard_door_open_panel 271,10 289,19 289,74 271,74 mix:6,0@0.3 e0
rect hearth 8,30,100,46 8 e0
rect firebox 17,40,82,36 0
rect mantel 4,23,108,9 6 e0
dots hearth_stones 22,34 46,33 74,34 96,35 30,44 80,45 c0
rect log1 34,64,46,8 6 e0
rect log2 44,58,40,7 mix:6,4@0.4 e0
poly flame_outer 30,66 44,44 52,62 58,36 66,60 76,46 84,66 4
poly flame_mid 38,66 50,50 58,64 64,46 74,66 12
poly flame_inner 48,66 56,54 66,66 14
poly flame_tip_a 55,42 59,28 63,42 12
poly flame_tip_b 56,34 59,22 62,34 14
dots embers 40,68 54,69 68,68 78,69 c4
ellipse glow_fire 57,58,44,17 mix:,14@0.28
line kettle_chain 57,32 57,44 c0
ellipse kettle_body 57,49,16,9 8 e0
ellipse kettle_rim 57,44,13,3 8
line kettle_spout 41,49 33,44 c0
dots kettle_glint 50,45 53,44 c15
dots steam 48,20 62,13 54,26 66,22 c7
rect rack 122,30,152,5 6 e0
line rack_hook1 148,35 148,42 c0
line rack_hook2 186,35 186,42 c0
line rack_hook3 224,35 224,42 c0
line rack_hook4 254,35 254,41 c0
ellipse pots 148,50,9,7 8 e0
rect pots_rim 139,44,18,3 8
poly pots_b 176,48 196,48 192,60 180,60 8 e0
line pots_b_handle 178,47 194,47 c0
poly pots_c 214,47 236,47 231,62 219,62 8 e0
line pots_c_handle 216,46 234,46 c0
ellipse pots_d 254,48,7,6 6 e0
rect table_shadow 118,128,186,6 mix:,0@0.7
rect table_top 116,100,190,9 6 e0
rect table_apron 122,109,178,4 mix:6,0@0.5
rect table_leg1 126,113,9,22 mix:6,0@0.55 e0
rect table_leg2 284,113,9,22 mix:6,0@0.55 e0
dots table_glint 128,102 150,102 210,102 c12
rect stool 36,112,30,6 6 e0
rect stool_leg1 38,118,5,16 mix:6,0@0.5
rect stool_leg2 58,118,5,16 mix:6,0@0.5
ellipse floor_spill 96,124,16,4 mix:,12@0.35`,
    cycles: [
      {
        name: "flame",
        areas: ["flame_tip_a", "flame_tip_b"],
        colors: [12, 14],
        style: "flicker",
        ms: [500, 1600]
      },
      {
        name: "firelight",
        areas: ["glow_fire", "floor_spill", "table_glint"],
        colors: [14, 6, 12],
        style: "flicker",
        ms: [700, 2200]
      }
    ],
    overlays: [
      { object: "lard", at: [136, 86] },
      { object: "beer_jug", at: [180, 86] },
      { object: "inn_cat", at: [238, 86] }
    ]
  },
  yard: {
    version: 1,
    shot: "noon; a cobbled yard behind the inn in a French town, with a laundry line and the mayor's office door shut in the east wall; {laundry} hangs on the line; {office door} stands in the east wall; moves: nothing",
    draw: `rect sky 0,0,320,54 fade:9,15/160,0/160,54
ellipse sun 258,14,11,11 15
ellipse sun_glow 258,14,17,17 mix:,14@0.35
rect far_roof_a 0,34,96,24 12
rect far_wall_a 0,44,96,26 fade:14,6/48,44/48,70
poly roof_a 0,34 48,20 96,34 6
rect far_roof_b 224,34,96,26 12
rect far_wall_b 224,44,96,26 fade:14,6/272,44/272,70
poly roof_b 224,34 272,20 320,34 6
rect back_wall 40,60,240,34 fade:14,6/160,60/160,94
line coping 40,60 280,60 c6
rect north_gap 138,54,44,40 0
poly north_arch 136,54 182,54 178,42 142,42 6
dots north_far 150,78 160,82 170,76 c1
rect ground 0,94,320,42 fade:11,9/160,94/160,136
rect cobbles 0,94,320,42 mix:1,6@0.18
line cobble_a 20,108 120,104 c6
line cobble_b 150,116 250,110 c6
line cobble_c 60,126 200,124 c6
line cobble_d 240,100 310,104 c6
ellipse puddle 96,124,22,4 mix:9,11@0.5
rect east_wall 236,26,84,96 fade:14,6/258,26/300,122
rect west_wall 0,26,84,96 fade:6,14/80,26/20,122
poly west_roof 0,26 42,10 84,26 6
poly east_roof 236,26 278,10 320,26 6
rect west_door 24,66,30,54 6 e0
rect west_door_panel 29,72,20,42 14
rect west_door_top 24,66,30,8 6
rect office_door 252,58,34,64 6 e0
rect office_door_panel 258,66,22,56 fade:14,6/269,66/269,122
rect office_door_knob 276,92,3,3 14
rect office_door_top 252,58,34,6 6
rect office_door_open 252,58,34,64 0 e0
poly office_door_swung 252,58 236,66 236,126 252,122 6 e0
poly office_door_open_office_door_panel 246,70 238,74 238,120 246,116 14
dots office_door_open_knob 242,96 2,2 c14
line laundry_line 60,48 260,44 c0
line pole_l 58,48 58,110 c6
line pole_r 260,44 260,108 c6
poly laundry_shirt 96,48 122,47 124,72 112,74 104,66 96,72 12 e0
poly laundry_sheet 150,46 196,45 197,84 149,85 15 e0
line sheet_fold 162,46 163,84 c7
line sheet_fold2 182,46 183,84 c7
poly laundry_breeches 214,45 240,44 242,64 228,66 226,56 224,66 210,64 5 e0
rect basket 128,108,44,16 6 e0
poly basket_rim 126,108 174,108 170,100 130,100 6 e0
line basket_weave 132,114 168,114 c14
line basket_weave2 134,120 166,120 c14
ellipse shadow_door 269,124,30,4 mix:,0@0.7
ellipse shadow_laundry 155,120,60,5 mix:,0@0.6
ellipse shadow_poles 159,112,120,4 mix:,0@0.5
dots lit_roof_a 20,30 44,26 70,30 c14
dots lit_roof_b 246,30 272,24 300,30 c14
dots lit_edge_east 238,30 238,60 238,90 c14
dots lit_edge_west 82,34 82,64 82,94 c14
dots glint_puddle 88,123 104,125 c15`,
    cycles: [],
    overlays: []
  },
  square: {
    version: 1,
    shot: "noon; a loud 1789 town square with {fountain}, striking townsfolk, a {pillar} and a {sentry} by the barracks gate; {playbill}; moves: fountain water",
    draw: `rect sky 0,0,320,58 fade:9,15/160,0/160,58
ellipse sun 268,18,12,12 14
dots clouds 32,14 36,10 196,10 232,18 88,18 c15
poly roof_far 0,58 44,30 86,58 1 e0
poly roof_far2 214,58 266,28 320,58 1 e0
rect barracks 96,0,128,44 mix:14,6@0.35 e0
rect barracks_dark 96,30,128,14 mix:6,0@0.35
poly gate 136,8 184,8 192,44 128,44 6 e0
rect gate_arch 143,15,34,29 0
line gate_trim 136,8 184,8 c6
rect wall_left 0,48,96,56 fade:14,6/0,48/0,104
rect wall_right 224,48,96,56 fade:14,6/320,48/320,104
rect wall_left_shade 62,48,34,56 mix:6,0@0.45
rect wall_right_shade 224,48,34,56 mix:6,0@0.45
rect door_left 20,66,18,38 6 e0
rect window_left 52,58,14,12 1 e0
rect window_left2 52,78,14,10 1 e0
rect door_right 282,66,18,38 6 e0
rect window_right 238,58,14,12 1 e0
rect window_right2 254,80,12,10 1 e0
poly roof_left 0,48 48,18 96,48 6 e0
poly roof_right 224,48 272,18 320,48 6 e0
rect ground 0,100,320,36 fade:11,7/160,100/160,136
poly plaza_shadow 0,118 320,112 320,136 0,136 mix:1,0@0.35
line curb_w 0,104 122,98 c6
line curb_e 198,98 320,104 c6
rect fountain_back 128,84,64,10 7 e0
ellipse fountain_bowl 160,96,46,12 7 e0
rect fountain_stem 150,66,20,26 7 e0
ellipse fountain_top 160,64,24,6 15 e0
rect fountain_water 151,52,18,12 11
line fountain_row1 153,56 167,56 c15
line fountain_row2 153,60 167,60 c9
line fountain_row3 152,64 168,64 c15
ellipse basin_water 160,95,38,7 mix:11,9@0.5
ellipse basin_front 160,103,46,10 8 e0
ellipse basin_lip 160,97,46,8 7 e0
poly fall_left 150,66 156,82 153,82 147,66 11
poly fall_right 170,66 164,82 167,82 173,66 11
dots spray 152,50 160,47 168,50 156,53 164,53 c15
ellipse fshadow 160,112,62,7 mix:,0@0.7
poly striker_a 82,72 92,62 100,74 98,100 82,100 5 e0
ellipse head_a 91,57,6,7 6 e0
line arm_a 84,78 66,70 c0
line arm_a2 98,78 114,66 c0
rect leg_a1 84,100,6,12 0
rect leg_a2 92,100,6,12 0
poly striker_b 214,74 224,62 234,76 231,101 213,101 1 e0
ellipse head_b 223,57,6,7 12 e0
line arm_b 216,80 198,70 c0
line arm_b2 232,80 248,72 c0
rect leg_b1 216,101,6,11 0
rect leg_b2 224,101,6,11 0
poly striker_c 124,86 132,76 140,88 138,104 123,104 6 e0
ellipse head_c 132,71,5,6 9 e0
poly striker_d 184,86 192,76 200,88 198,104 183,104 8 e0
ellipse head_d 192,71,5,6 7 e0
poly striker_e 112,94 119,86 126,96 124,110 111,110 1 e0
ellipse head_e 118,81,4,5 12 e0
line fist_a 66,70 66,64 c0
line fist_b 248,72 252,66 c0
rect pillar_base 246,44,18,58 8 e0
rect pillar_body 249,18,12,34 7 e0
ellipse pillar_cap 255,16,10,5 15 e0
rect pillar_paper 251,28,8,12 15 e0
rect pillar_slot 252,46,6,3 0
rect pillar_foot 244,100,22,5 6 e0
poly gate_sentry 154,44 164,44 166,64 152,64 4 e0
ellipse sentry_head 158,38,6,7 12 e0
rect sentry_hat 151,33,15,4 0
line sentry_arm 153,50 144,58 c0
line sentry_musket 164,42 172,26 c0
rect sentry_leg1 154,64,5,9 0
rect sentry_leg2 160,64,5,9 0
ellipse sentry_shadow 159,73,15,3 mix:,0@0.7
dots birds 62,22 74,16 250,26 264,20 132,20 c0
line banner_l 40,64 46,52 c0
poly scrap_cloth 40,64 78,58 80,68 44,74 4 e0
poly scrap_cloth2 238,66 286,60 284,72 240,76 5 e0
line woman_basket 105,90 118,88 c0
ellipse basket 112,93,7,4 6 e0
ellipse glint_f 154,95,6,2 15
dots cobbles 36,122 88,126 140,120 210,126 276,122 118,130 246,132 c6`,
    cycles: [
      {
        name: "fountain water",
        areas: ["fountain_water", "fountain_row1", "fountain_row2", "fountain_row3"],
        style: "scroll",
        dir: "down",
        ms: 90
      },
      {
        name: "basin glint",
        areas: ["glint_f"],
        colors: [15, 11, 9],
        style: "pingpong",
        ms: 420,
        scatter: true
      }
    ],
    overlays: [{ object: "playbill", at: [178, 86] }]
  },
  print_shop: {
    version: 1,
    shot: "lamplight; a shuttered print shop, its big press idle in the middle of the floor; {press}, an open {drawer} by the counter, {lamp}; moves: the lamp flame flickers",
    draw: `rect wall 0,0,320,88 fade:6,0/160,20/160,92
rect floor 0,88,320,48 fade:6,2/160,88/160,136
rect ceiling 0,0,320,10 0
rect shutter_l 8,26,46,44 mix:6,0@0.6 e0
line shutter_slat1 10,36 52,36 c0
line shutter_slat2 10,48 52,48 c0
line shutter_slat3 10,60 52,60 c0
rect shutter_r 268,26,44,44 mix:6,0@0.6 e0
line shutter_slat4 270,36 310,36 c0
line shutter_slat5 270,48 310,48 c0
line shutter_slat6 270,60 310,60 c0
rect doorway_e 236,34,44,74 0
rect doorway_e_frame 232,30,4,78 6
rect doorway_e_frame_r 280,30,4,78 6
poly counter 18,86 96,86 100,96 14,96 6 e0
rect counter_body 18,96,78,30 mix:6,0@0.45
rect drawer 30,104,44,12 mix:6,14@0.25 e0
poly drawer_front 28,116 76,116 72,126 32,126 6 e0
rect counter_top 14,82,86,6 14
rect lamp_arm 150,14,3,12 0
rect lamp_shade 138,24,26,10 4
dots lamp_glow 118,40 132,34 168,34 182,42 144,52 174,54 160,58 c14
dots lamp_glow2 96,48 210,48 128,64 196,62 c6
rect press_base 118,96,96,16 mix:6,0@0.5 e0
poly press_frame_l 126,52 140,52 140,100 122,100 6 e0
poly press_frame_r 192,52 206,52 210,100 192,100 6 e0
rect press_cross 134,56,66,12 6 e0
rect press_bed 122,84,88,12 mix:6,0@0.35 e0
rect press_screw 156,20,14,44 mix:6,0@0.25
poly press_handle 128,34 204,30 202,38 130,42 6 e0
ellipse press_wheel 163,46,30,8 6 e0
ellipse press_wheel_hub 163,46,6,3 14
poly press_platen 146,84 182,84 178,96 150,96 0
rect press_paper 152,86,24,4 15
line press_lit 126,54 140,54 c14
line press_lit2 193,54 205,54 c14
dots press_glint 161,44 166,45 158,47 c14
rect shelf 20,20,60,5 6
rect book1 26,10,8,10 4
rect book2 38,12,7,8 2
rect book3 48,9,8,11 6
dots floor_ink 90,120 210,116 150,126 120,112 c0
poly shadow_press 112,110 226,110 240,124 98,124 mix:,0@0.7
ellipse lamppool 162,120,78,10 mix:14,6@0.75
rect flame_a 158,28,3,4 12
rect flame_b 163,27,3,5 14`,
    cycles: [
      {
        name: "lamp",
        areas: ["flame_a", "flame_b"],
        colors: [12, 14, 6],
        style: "flicker",
        ms: [500, 1600]
      }
    ],
    overlays: [{ object: "office_key", at: [58, 78] }]
  },
  bakery: {
    version: 1,
    shot: "cafe; a cold bakery with dead oven, unopened flour sacks and Mama Rosa holding the west door; {oven} {flour} {mama rosa} {door}; moves: nothing",
    draw: `rect wall 0,0,320,96 fade:14,6/160,0/160,96
rect floor 0,96,320,40 4
ellipse lightpool 130,110,78,9 mix:14,4@0.5
rect doorhole 0,26,42,74 fade:15,9/10,26/10,96
poly door_panel 42,26 58,34 58,102 42,100 6 e0
rect shelf1 92,42,108,4 6
rect shelf2 92,64,108,4 6
line shelf_bracket1 100,46 100,52 c0
line shelf_bracket2 192,46 192,52 c0
line shelf_bracket3 100,68 100,74 c0
line shelf_bracket4 192,68 192,74 c0
rect oven_body 212,28,100,74 6 e0
poly oven_mouth 232,102 232,64 247,46 271,46 286,64 286,102 0
line oven_grate1 240,84 278,84 c8
line oven_grate2 240,92 278,92 c8
rect oven_top 206,22,112,8 6 e0
poly mama_rosa_body 33,56 55,56 59,102 29,102 4 e0
ellipse mama_rosa_head 44,46,7,8 12 e0
poly mama_rosa_shawl 34,56 44,50 54,56 54,62 34,62 5 e0
line mama_rosa_arm1 34,60 24,78 c0
line mama_rosa_arm2 54,60 46,80 c0
ellipse mama_rosa_hand1 23,80,2,2 12
ellipse mama_rosa_hand2 46,82,2,2 12
ellipse flour_sack1 118,106,11,8 7 e0
ellipse flour_sack2 143,108,12,9 15 e0
ellipse flour_sack3 169,106,10,8 7 e0
line flour_tie1 118,98 118,103 c0
line flour_tie2 143,99 143,104 c0
line flour_tie3 169,98 169,103 c0
dots flour_spill 122,120 138,124 160,121 178,126 96,118 c15
dots crumbs 210,118 226,124 248,119 292,122 c6
line beam 0,26 42,26 c0
rect counter 262,100,58,10 6 e0
ellipse counter_top 291,100,29,4 14
dots counter_glint 278,99 300,98 c15`,
    cycles: [],
    overlays: [{ object: "beer_jug", at: [148, 92] }]
  },
  mayor_office: {
    version: 1,
    shot: "lamplight; the mayor's office, a great desk buried in papers before the door, a chair behind it, papers scattered, a candle burning; {desk} {chair} {proclamation}; moves: the candle flame flickers",
    draw: `rect wall 0,0,320,74 fade:6,0/150,0/150,74
rect floor 0,74,320,62 fade:6,4/160,74/160,136
rect baseboard 0,70,320,5 mix:0,6@0.5
rect doorway_w 0,26,26,60 0
poly door_leaf 2,28 24,26 24,84 2,86 mix:6,0@0.55 e0
rect win_frame 218,14,66,52 6 e0
rect win_light 224,20,54,40 fade:9,11/224,20/278,60
line win_mull_v 251,20 251,60 c6
line win_mull_h 224,40 278,40 c6
dots motes 236,52 258,30 268,48 c15
rect rug 96,96,128,30 mix:4,0@0.45
rect rug_in 104,102,112,18 mix:12,4@0.35
rect desk 96,66,128,42 6 e0
poly desk_front 96,66 224,66 220,108 100,108 6 e0
poly desk_top 88,58 232,58 224,68 96,68 mix:14,6@0.35 e0
rect desk_panel_l 110,74,40,26 mix:0,6@0.4
rect desk_panel_r 170,74,40,26 mix:0,6@0.4
rect drawer 118,74,24,8 mix:6,0@0.3 e0
rect drawer2 178,74,24,8 mix:6,0@0.3 e0
dots knobs 129,78 189,78 129,78 189,78 c14
rect chair_back 138,34,44,26 6 e0
rect chair_back_in 144,40,32,14 mix:0,6@0.35
rect chair_post_l 140,58,6,14 6
rect chair_post_r 174,58,6,14 6
dots papers 104,60 128,57 158,60 196,58 214,60 116,53 178,55 c15
dots papers2 110,62 172,62 210,63 150,56 c7
poly paper_floor 60,110 78,108 80,118 62,120 15
poly paper_floor2 236,104 252,106 250,116 234,114 7
poly paper_floor3 140,124 164,122 166,130 142,132 15
poly paper_slip 66,60 80,58 82,66 68,68 15
poly paper_slip2 232,60 244,58 246,66 234,68 15
rect candle 206,44,6,14 15 e0
rect candlestick 203,58,12,4 14 e0
poly flame_a 209,34 212,40 206,40 12
poly flame_b 209,37 211,41 207,41 14
ellipse glow 209,42,26,14 mix:,14@0.22
line papers_stack 130,55 152,53 c15
line line_on_paper 134,58 148,56 c8
rect inkwell 160,52,8,6 0 e0
dots quill 166,50 170,46 174,44 c15
rect shelf 30,10,90,6 6 e0
dots books 34,4 44,4 58,4 74,4 92,4 110,4 c4
dots books2 38,10 52,10 68,10 84,10 100,10 c1
rect pile1 26,58,14,10 7 e0
rect pile2 28,50,12,8 15 e0
rect pile3 30,44,9,6 7 e0
rect side_table 268,64,44,30 6 e0
poly letters_side 270,58 306,58 304,66 272,66 15
line letter_line 274,61 300,61 c8
rect shadow_desk 96,106,128,6 mix:,0@0.6
dots dust1 120,30 152,22 188,34 140,44 c7
dots dust2 240,70 250,84 118,88 200,92 c8`,
    cycles: [
      {
        name: "candle",
        areas: ["flame_a", "flame_b", "glow"],
        colors: [12, 14],
        style: "flicker",
        ms: [500, 1600]
      }
    ],
    overlays: [{ object: "proclamation", at: [148, 44] }]
  },
  theatre: {
    version: 1,
    shot: "lamplight; a shabby theatre interior with a velvet curtain, footlights and a costume loft ladder; {loft}; moves: {prosper} on the boards",
    draw: `rect back 0,0,320,74 fade:6,0/160,8/160,74
rect floor 0,74,320,62 0
rect boards 0,78,320,58 mix:6,0@0.55
line boards_a 0,96 320,94 c0
line boards_b 0,116 320,114 c0
poly stage 0,60 320,60 320,82 0,82 6 e0
line apron 0,82 320,82 c0
ellipse glow 160,64,96,20 mix:,14@0.35
poly arch_l 8,6 44,6 40,74 12,74 6 e0
poly arch_r 276,6 312,6 308,74 280,74 6 e0
poly curtain_top 40,4 280,4 268,26 208,18 160,28 112,18 52,26 4 e0
poly curtain_l 36,6 66,6 60,52 40,44 4 e0
poly curtain_r 254,6 284,6 280,44 260,52 4 e0
dots fold 60,20 64,30 262,22 266,32 112,22 160,32 208,22 c0
rect exit_arch 244,26,34,50 0
rect exit_light 248,30,26,46 fade:9,1/261,30/261,76
line exit_frame 244,26 244,76 c6
line exit_frame2 278,26 278,76 c6
poly exit_lintel 242,20 280,20 274,28 248,28 6 e0
rect loft_hatch 18,10,46,30 mix:6,0@0.6 e0
rect loft_dark 22,14,38,22 0
line loft_rail 26,22 56,22 c7
poly loft_coat1 28,22 34,22 36,32 26,32 5 e0
poly loft_coat2 40,22 46,22 47,31 39,31 14 e0
poly loft_coat3 51,22 56,22 57,30 50,30 3 e0
line l_lad1 26,40 58,72 c6
line l_lad2 40,40 66,72 c6
line l_rung1 31,48 47,48 c6
line l_rung2 36,56 53,56 c6
line l_rung3 41,64 58,64 c6
line loft_label 14,10 66,10 c6
rect bench_l 0,108,96,10 mix:6,0@0.4 e0
rect bench_l_leg 8,118,8,14 6
rect bench_l_leg2 76,118,8,14 6
rect bench_r 214,108,106,10 mix:6,0@0.4 e0
rect bench_r_leg 222,118,8,14 6
rect bench_r_leg2 300,118,8,14 6
ellipse pool 160,84,120,10 mix:,14@0.3
rect foot_base 60,78,200,5 0
dots footlights 74,78 96,78 118,78 140,78 162,78 184,78 206,78 228,78 c14
dots foottipa 96,75 162,75 c14
dots foottipb 140,75 206,75 c12
dots dust 120,40 150,30 190,36 210,46 135,52 175,22 c7
poly candle_stand 268,88 274,88 272,120 270,120 6 e0
ellipse candle_glow 271,80,14,10 mix:,14@0.4
poly candle_flame 268,74 274,74 271,66 12 e0
rect candle_cup 265,84,12,5 6 e0
line coil 96,124 150,124 c8
poly script 150,120 168,120 164,128 152,128 7 e0
line script_l 154,123 166,123 c0
poly hat 296,126 312,126 304,120 7 e0`,
    cycles: [
      {
        name: "footlight_flicker",
        areas: ["foottipa", "foottipb"],
        colors: [14, 12, 6],
        style: "flicker",
        ms: [500, 1600]
      }
    ],
    overlays: [{ object: "prosper", at: [136, 44], tall: 38 }]
  },
  barracks: {
    version: 1,
    shot: "noon; a plain stone barracks yard with the captain at the far wall, polishing a button; {captain}; moves: a glint on the captain's brass button",
    draw: `rect sky 0,0,320,46 fade:9,15/0,0/0,46
ellipse sun 268,18,10,10 15
ellipse sun_glow 268,18,15,15 mix:,14@0.35
rect wall 0,44,320,34 fade:14,6/0,44/0,78
rect wall_top 0,44,320,4 mix:,0@0.25
rect wall_base 0,74,320,4 mix:6,0@0.55
rect tower_l 8,20,34,58 14 e0
rect tower_l_shade 34,20,8,58 mix:14,6@0.6
poly tower_l_roof 4,20 25,6 46,20 6
rect tower_r 278,20,34,58 14 e0
rect tower_r_shade 278,20,8,58 mix:14,6@0.6
poly tower_r_roof 274,20 295,6 316,20 6
rect gate_arch 150,50,40,28 mix:6,0@0.7 e0
ellipse gate_arch_top 170,50,20,12 mix:6,0@0.7
rect ground 0,78,320,58 fade:14,9/0,78/0,136
rect yard_shade 0,78,320,6 mix:6,0@0.35
dots pebbles 40,108 88,120 150,98 210,124 258,104 118,132 c6
dots pebbles_hi 60,112 132,104 244,118 178,114 c15
poly shadow_captain 128,108 196,108 206,116 118,116 mix:6,0@0.6
poly captain_legs 148,86 158,86 158,106 150,106 6
poly captain_legs2 166,86 176,86 174,106 164,106 6
poly captain_body 144,54 180,54 184,88 140,88 1 e0
poly captain_coat_front 158,54 166,54 168,88 160,88 9
line captain_arm_l 145,58 138,80 c1
line captain_arm_r 179,58 172,74 c1
line captain_arm_r2 172,74 164,66 c1
ellipse captain_hands 163,66,4,3 15
ellipse captain_head 162,42,9,10 12 e0
poly captain_hat 152,36 172,36 178,31 146,31 0 e0
rect captain_hat_brim 144,34,36,3 0
dots glint 162,66 163,65 164,66 13,14 c14
rect barrel 56,84,18,20 6 e0
ellipse barrel_top 65,84,9,3 14
rect barrel_band 56,92,18,3 mix:14,0@0.5
rect drum 238,88,14,16 4 e0
ellipse drum_top 245,88,7,2 15
line drum_stick 250,84 258,74 c6
dots dust 110,120 190,118 226,96 96,96 c7`,
    cycles: [
      {
        name: "button_glint",
        areas: ["glint"],
        colors: [14, 15, 6],
        style: "pingpong",
        ms: 700,
        scatter: true
      }
    ],
    overlays: []
  }
};

export const endings = {
  return_coat: {
    version: 1,
    shot: "noon; the messenger holds out the ink-spilled coat and the captain sits doubled over laughing in the barracks yard; moves: a glint runs across the captain's brass buttons",
    draw: `rect sky 0,0,320,64 fade:9,15/0,0/0,64
ellipse sun 266,14,12,12 14
dots sunglow 246,10 288,22 262,4 244,20 c15
poly roof_l 0,58 26,46 54,58 mix:6,15@0.5
poly roof_m 40,58 74,42 108,58 mix:6,15@0.55
poly spire 268,58 282,30 296,58 mix:6,15@0.5
poly roof_r 236,58 268,48 320,58 mix:6,15@0.55
rect wall 0,56,320,50 14
rect wall_shade 258,56,62,50 mix:14,6@0.6
rect door 34,68,36,38 mix:6,0@0.6 e0
rect door_lintel 30,64,44,6 6
rect window 120,68,16,14 1 e0
line sill 116,84 140,84 c6
rect ground 0,106,320,30 mix:12,6@0.35
line wallbase 0,106 320,106 c6
ellipse shadow_crate 218,118,42,6 mix:,0@0.7
ellipse shadow_msg 120,128,30,5 mix:,0@0.7
rect crate 190,96,56,24 6 e0
line plank1 190,105 246,105 c0
line plank2 190,114 246,114 c0
dots crate_nails 196,101 240,101 196,110 240,110 c14
poly leg_c1 200,88 214,88 216,110 202,110 1 e0
poly leg_c2 220,88 234,88 232,110 220,110 1 e0
poly boot_c1 200,110 216,110 216,116 198,116 0
poly boot_c2 220,110 234,110 236,116 218,116 0
poly torso_c 198,56 234,56 238,92 194,92 1 e0
dots btn_c 216,64 216,74 216,84 c14
poly arm_c_out 202,60 176,74 180,82 206,69 1 e0
poly arm_c_belly 230,60 242,74 236,81 222,67 1 e0
ellipse hand_c1 178,78,4,4 12
ellipse hand_c2 237,78,4,4 12
ellipse head_c 216,47,7,7 12 e0
poly hat_c 203,43 229,43 221,35 211,35 0 e0
poly leg_m1 106,100 118,100 116,126 102,126 8 e0
poly leg_m2 122,100 134,100 140,126 126,126 8 e0
poly boot_m1 102,126 116,126 116,131 100,131 0
poly boot_m2 126,126 140,126 142,131 126,131 0
poly torso_m 107,64 131,64 135,103 103,103 6 e0
line belt_m 105,88 133,88 c0
poly arm_m_out 127,68 160,79 158,87 125,76 6 e0
ellipse hand_m 160,83,4,4 12
poly arm_m_down 107,68 96,92 102,96 113,74 6 e0
ellipse head_m 119,55,7,7 12 e0
poly hair_m 112,52 126,52 123,46 115,46 mix:6,0@0.5
poly coat_held 154,72 178,68 187,91 161,97 1 e0
dots ink 164,78 174,86 171,75 181,88 c0
dots lint 167,84 178,79 165,90 c7
dots glint 216,64 216,74 216,84 c15
line bird1 60,26 66,22 72,26 c8
line bird2 84,34 89,31 94,34 c8
poly grass_l 8,118 14,104 18,118 2
poly grass_l2 22,120 27,108 31,120 2
poly grass_r 288,120 294,106 299,120 10
poly grass_r2 256,122 261,111 265,122 2`,
    cycles: [{ name: "button glint", areas: ["glint"], colors: [15, 14], style: "pingpong", ms: 650 }]
  },
  wear_coat: {
    version: 1,
    shot: "noon; the little messenger striding through the square in the captain's fine coat while the crowd cheers; moves: a glint runs along the coat buttons",
    draw: `rect sky_a 0,0,320,30 fade:9,11/0,0/0,30
rect sky_b 0,30,320,28 fade:11,15/0,30/0,58
ellipse sun 36,14,10,10 15
dots sundots 20,8 52,10 30,22 48,20 c15
poly roofline 0,52 30,44 60,52 95,46 130,52 170,45 210,52 250,47 290,52 320,48 320,58 0,58 mix:6,7@0.6
poly spire 118,54 124,22 130,54 mix:7,8@0.5
rect nave 104,46,40,12 mix:7,8@0.5
rect ground 0,58,320,78 fade:12,6/0,58/0,136
rect bld_l 0,20,84,40 14
poly roof_l -2,20 42,6 86,20 6 e0
rect win_l1 10,32,12,11 mix:1,0@0.6
rect win_l2 35,32,12,11 mix:1,0@0.6
rect win_l3 60,32,12,11 mix:1,0@0.6
rect door_l 33,46,18,16 6 e0
rect bld_r 236,24,84,38 14
poly roof_r 234,24 278,10 322,24 6 e0
rect win_r1 248,36,12,11 mix:1,0@0.6
rect win_r2 273,36,12,11 mix:1,0@0.6
rect win_r3 298,36,12,11 mix:1,0@0.6
rect door_r 268,50,20,12 6 e0
ellipse back_h1 26,74,4,4 7
ellipse back_h2 52,72,4,4 7
ellipse back_h3 78,75,4,4 7
ellipse back_h4 246,74,4,4 7
ellipse back_h5 270,72,4,4 7
ellipse back_h6 296,75,4,4 7
poly body_l1 8,122 10,94 22,94 24,122 8 e0
ellipse head_l1 16,88,5,5 mix:6,0@0.4 e0
line arm_l1 11,98 4,80 c8
line arm_l1b 21,98 29,81 c8
poly body_l2 34,122 36,92 50,92 52,122 6 e0
ellipse head_l2 43,86,5,5 8 e0
line arm_l2 37,96 30,78 c6
line arm_l2b 49,96 57,79 c6
poly body_l3 60,124 62,95 74,95 76,124 8 e0
ellipse head_l3 68,89,5,5 mix:6,0@0.4 e0
line arm_l3 63,99 55,82 c8
line arm_l3b 73,99 82,83 c8
poly body_l4 84,124 86,97 98,97 100,124 6 e0
ellipse head_l4 92,91,5,5 8 e0
line arm_l4 87,101 79,86 c6
line arm_l4b 97,101 106,87 c6
poly body_r1 222,124 224,97 236,97 238,124 8 e0
ellipse head_r1 230,91,5,5 mix:6,0@0.4 e0
line arm_r1 225,101 217,86 c8
line arm_r1b 235,101 244,87 c8
poly body_r2 244,124 246,94 258,94 260,124 6 e0
ellipse head_r2 252,88,5,5 8 e0
line arm_r2 247,98 239,80 c6
line arm_r2b 257,98 266,81 c6
poly body_r3 268,122 270,92 284,92 286,122 8 e0
ellipse head_r3 277,86,5,5 mix:6,0@0.4 e0
line arm_r3 271,96 263,78 c8
line arm_r3b 283,96 292,79 c8
poly body_r4 296,124 298,97 310,97 312,124 6 e0
ellipse head_r4 304,91,5,5 8 e0
line arm_r4 299,101 291,86 c6
line arm_r4b 309,101 318,87 c6
ellipse shadow 160,126,36,5 mix:,0@0.7
rect boot_l 149,106,9,16 0
rect boot_r 163,106,9,16 0
rect breech 149,92,23,15 15
poly coat 136,62 150,53 170,53 184,62 189,101 172,101 170,80 150,80 148,101 131,101 1 e0
poly sash 145,59 175,74 172,83 142,68 14
line lapel 152,56 160,72 168,56 c14
ellipse ep_l 145,58,6,3 14
ellipse ep_r 175,58,6,3 14
poly arm_l 137,63 128,84 141,96 147,90 138,80 147,66 1 e0
poly arm_r 183,63 192,84 185,100 178,96 184,82 173,66 1 e0
ellipse hand_l 143,93,3,3 12
ellipse hand_r 182,97,3,3 12
ellipse head 160,41,8,9 12 e0
poly hat 143,36 151,27 160,32 169,27 177,36 160,31 0 e0
dots glint 160,84 160,91 160,98 c14
dots epglint 145,57 175,57 c15`,
    cycles: [
      { name: "buttons_glint", areas: ["glint", "epglint"], colors: [14, 15], style: "pingpong", ms: 480 }
    ]
  }
};

export const cover = {
  shot: "a tiny messenger before a giant captain's coat hung like a treasure on the theatre wall; lowsun palette; the question: can he win back the coat before noon, or will he wear it; moves: the buttons glint, the flag snaps, a bird crosses the sun",
  draw: `rect sky 0,120,480,200 fade:9,14/0,120/0,320
ellipse sun 108,300,46,34 14
ellipse sunglow 108,300,78,52 mix:,14@0.35
poly roofs 0,318 70,292 128,314 198,296 258,318 328,298 398,320 480,300 480,352 0,352 mix:1,9@0.5
rect ground 0,428,480,42 fade:6,0/0,428/0,470
rect facade 140,232,200,238 mix:6,0@0.45
line facade_beam 140,246 340,246 c0
rect win_l 152,318,20,28 14 e0
line win_l_bar 162,318 162,346 c6
line win_l_bar2 152,332 172,332 c6
rect win_r 308,318,20,28 0 e0
line pole 348,238 348,268 c0
poly flag 348,240 348,256 378,248 4
line hook 240,236 240,258 c0
line hang_l 240,254 206,272 c0
line hang_r 240,254 274,272 c0
poly coat 165,300 205,278 275,278 315,300 322,380 330,455 262,455 240,412 218,455 150,455 158,380 1 e0
poly coat_shade 275,278 315,300 322,380 330,455 286,455 286,300 mix:1,0@0.55
poly collar 205,278 275,278 267,301 213,301 0
ellipse ep_l 178,301,26,10 14 e0
ellipse ep_r 302,301,26,10 14 e0
line trim_l 213,302 236,398 c14
line trim_r 267,302 244,398 c14
dots buttons_l 222,312 222,338 222,364 222,390 c14
dots buttons_r 258,312 258,338 258,364 258,390 c14
line rim 166,303 158,380 151,452 c14
dots gold_hi 178,298 302,298 c15
poly bundle 128,410 154,419 147,442 124,433 6 e0
ellipse head 116,398,9,10 0
poly body 102,408 132,408 139,449 96,449 0
line leg_l 110,449 107,468 c0
line leg_r 126,449 131,468 c0
line arm 103,415 119,431 c0
ellipse cat_loaf 62,452,16,8 8
line cat_tail 46,452 36,438 c0
dots glint_sun 96,286 124,290 108,278 c15`,
  cycles: [
    {
      name: "buttons_glint",
      areas: ["buttons_l", "buttons_r"],
      colors: [14, 15],
      style: "pingpong",
      ms: 600
    },
    { name: "flag_snap", areas: ["flag"], colors: [4, 12], style: "flicker", ms: [450, 850] },
    { name: "win_shimmer", areas: ["win_l"], colors: [14, 15], style: "flicker", ms: [800, 1400] }
  ],
  loops: [
    {
      name: "bird",
      at: [322, 168],
      frames: [["0...0", ".0.0.", "..0.."], ["..0..", ".0.0.", "0...0"]],
      style: "pingpong",
      ms: 380
    }
  ],
  titleAt: "top"
};

export const boxart = {
  shot: "an icon; lowsun palette; the captain's blue best coat hanging huge and sunlit above the tiny town, small figures below reaching for it; whose coat will it be by noon?",
  titleAt: "bottom",
  draw: `rect sky 0,0,480,175 fade:14,9/240,0/240,175
ellipse sun 385,158,30,30 14
dots sunglow 340,150 430,140 360,175 415,172 c14
rect ground 0,205,480,100 fade:6,0/240,205/240,305
poly fartown 0,205 0,178 30,178 42,160 54,178 80,178 92,150 100,130 108,150 118,178 150,178 165,166 180,178 205,178 220,158 235,178 260,178 300,178 315,164 330,178 360,178 372,170 385,178 480,178 480,205 mix:1,0@0.55
rect spire 96,118,8,36 mix:1,0@0.55
poly roofdot 92,130 100,108 108,130 mix:1,0@0.55
line birds 120,80 130,74 140,80 c0
line birds 300,60 310,55 320,60 c0
rect stand_pole 234,222,12,52 6 e0
poly stand_base 200,300 280,300 262,278 218,278 6 e0
poly skirt 178,220 240,232 302,220 308,238 240,252 172,238 1 e0
poly coat_body 178,98 205,74 275,74 302,98 320,152 300,224 240,236 180,224 160,152 1
poly sleeve_l 178,100 148,152 156,220 186,214 178,142 mix:1,0@0.4
poly sleeve_r 302,100 332,152 324,220 294,214 302,142 1 e14
ellipse epau_l 190,94,16,9 14
ellipse epau_r 290,94,16,9 14
poly collar 208,74 240,88 272,74 240,64 6 e0
poly sash 200,150 282,120 288,134 206,164 14
dots buttons 226,118 254,118 224,140 252,140 222,162 250,162 220,184 248,184 219,206 247,206 c14
line coat_seam 240,96 240,226 c0
dots glint 296,120 300,140 304,110 c15
ellipse shade_under 240,296,96,8 mix:,0@0.7
poly messenger 78,262 86,236 100,236 108,262 96,262 94,286 88,286 86,262 0
ellipse m_head 93,226,7,8 0
ellipse m_bundle 116,252,8,10 6 e0
poly actor 386,262 394,236 408,236 416,262 404,262 402,286 396,286 394,262 0
ellipse a_head 401,226,7,8 0
poly a_hat 388,220 414,220 401,204 0
rect pillar 438,208,16,66 mix:6,0@0.5
poly pillar_top 434,208 458,208 446,192 6
dots fountain 150,240 158,232 166,240 c9
ellipse fountain 158,246,22,6 mix:1,0@0.4`
};

// The colour the cover and the box art stand on, as the world states it (BRIEF.md §7); a world that states none has none: the game measures it from the rooms.
export const bg = 6;
