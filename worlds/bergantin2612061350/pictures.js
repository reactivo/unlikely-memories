// Pictures for "El bergantín del destino" (shared by the world's languages): one per room (11) and one per ending (2), as the world's AI drew them in the short notation
// (BRIEF.md §7); the poster of its page (cover) and its box art. Written by tools/world.mjs add from the hand-in.

export default {
  bodega: {
    version: 1,
    shot: "cellar; dark ship hold with wooden barrels, ladder and an overhead {escotilla}; moves: lantern_flicker",
    draw: `rect bg 0,0,320,136 0
rect back_bulkhead 20,12,280,100 fade:6,0/160,20/160,110
line plank_lines 20,30 300,30 20,50 300,50 20,70 300,70 20,90 300,90 c0
rect floor_planks 0,105,320,31 fade:6,0/160,105/160,135
line floor_lines 40,105 10,135 100,105 80,135 160,105 160,135 220,105 240,135 280,105 310,135 c0
poly rib_l1 0,0 40,0 25,136 0,136 0 e8
poly rib_l2 40,0 65,0 45,136 25,136 mix:6,0@0.6 e0
poly rib_r1 280,0 320,0 320,136 295,136 0 e8
poly rib_r2 255,0 280,0 295,136 275,136 mix:6,0@0.6 e0
rect ceiling_beam 40,0,240,18 mix:6,0@0.5 e0
line deck_seams 60,6 260,6 60,12 260,12 c0
rect hatch_frame 128,2,64,22 6 e0
rect hatch_recess 132,4,56,18 0
rect escotilla 134,6,52,14 mix:6,0@0.3 e0
line escotilla_bars 144,6 144,20 160,6 160,20 176,6 176,20 c0
dots escotilla_iron 135,12 185,12 c8
rect escotilla_open 132,4,56,18 fade:1,9/160,4/160,22
poly escotilla_open_lid 130,2 140,0 192,0 186,4 mix:6,0@0.4 e0
line ladder_rail_l 148,16 142,118 c6
line ladder_rail_r 172,16 178,118 c6
line ladder_rail_l_shadow 147,16 141,118 c0
line ladder_rail_r_shadow 173,16 179,118 c0
line ladder_rungs 147,30 173,30 146,45 174,45 145,60 175,60 144,75 176,75 143,90 177,90 142,105 178,105 c6
line ladder_rungs_sh 147,31 173,31 146,46 174,46 145,61 175,61 144,76 176,76 143,91 177,91 142,106 178,106 c0
ellipse light_pool_outer 80,75,55,45 mix:,14@0.2
ellipse light_pool_mid 80,75,35,30 mix:,14@0.4
ellipse light_pool_core 80,75,18,16 14
line lantern_rope 80,18 80,58 c0
rect lantern_top 75,58,10,3 8 e0
poly lantern_body 74,61 86,61 84,74 76,74 mix:14,6@0.3 e8
rect lantern_glass 77,63,6,8 14
rect lantern_flame 79,66,2,4 12
dots lantern_flicker 79,65 80,65 c14
rect lantern_base 75,74,10,3 8 e0
ellipse b1_shadow 92,122,24,8 mix:,0@0.7
poly b1_body 70,88 114,88 118,118 66,118 6 e0
ellipse b1_top 92,88,22,7 mix:6,14@0.2 e0
line b1_hoop1 68,96 116,96 c0
line b1_hoop2 67,110 117,110 c0
line b1_staves 80,89 78,118 92,89 92,118 104,89 106,118 c0
ellipse b2_shadow 224,124,28,10 mix:,0@0.7
poly b2_body 198,82 250,82 254,120 194,120 mix:6,0@0.4 e0
ellipse b2_top 224,82,26,8 mix:6,0@0.2 e0
line b2_hoop1 196,92 252,92 c0
line b2_hoop2 195,110 253,110 c0
line b2_staves 210,83 208,120 224,83 224,120 238,83 240,120 c0
poly b3_body 220,60 262,60 265,86 217,86 mix:6,0@0.5 e0
ellipse b3_top 241,60,21,6 mix:6,0@0.3 e0
line b3_hoop1 219,68 263,68 c0
line b3_hoop2 218,78 264,78 c0
rect crate_shadow 110,120,32,8 mix:,0@0.7
rect crate_front 112,100,28,20 mix:6,0@0.3 e0
line crate_cross 112,100 140,120 112,120 140,100 c0
line crate_rim 112,100 140,100 140,120 112,120 c0
rect bilge_water 0,130,320,6 mix:1,0@0.5`,
    cycles: [
      {
        name: "lantern_glow",
        areas: ["lantern_flicker", "light_pool_core"],
        colors: [14, 6],
        style: "flicker",
        ms: [500, 1800]
      }
    ],
    overlays: [{ object: "palanca_hierro", at: [120, 112] }, { object: "rata_bodega", at: [188, 118] }]
  },
  cubierta_principal: {
    version: 1,
    shot: "sea; the ship's main wooden deck looking north to the captain's cabin door and harbour east; {puerta camarote}; moves: water glints",
    draw: `rect sky 0,0,320,60 fade:9,11/160,0/160,60
rect sea_bg 210,40,110,35 fade:3,1/265,40/265,75
line glint_1 220,48 226,48 c15
line glint_2 250,53 258,53 c11
line glint_3 235,58 241,58 c15
line glint_4 280,49 288,49 c11
line glint_5 265,63 275,63 c15
line glint_6 295,57 302,57 c11
poly distant_harbour 210,40 240,36 280,38 320,35 320,44 210,44 8 e0
poly dock_east 230,68 320,55 320,95 230,85 mix:8,0@0.3 e0
line dock_piles 245,85 245,100 c0
line dock_piles2 280,80 280,105 c0
line dock_piles3 310,75 310,100 c0
poly cabin_wall 40,20 215,20 215,88 40,88 6 e0
rect cabin_roof 35,16,185,6 mix:6,0@0.5 e0
rect cabin_trim 40,22,175,3 14
poly cabin_shadow 40,22 215,22 215,30 40,30 mix:6,0@0.5
poly cabin_window_l 60,35 78,35 78,55 60,55 0 e6
rect cabin_win_glass_l 62,37,14,16 11
line cabin_win_grate_l1 69,37 69,53 c0
line cabin_win_grate_l2 62,45 76,45 c0
poly cabin_window_r 177,35 195,35 195,55 177,55 0 e6
rect cabin_win_glass_r 179,37,14,16 11
line cabin_win_grate_r1 186,37 186,53 c0
line cabin_win_grate_r2 179,45 193,45 c0
poly puerta_camarote 112,32 144,32 144,88 112,88 6 e0
rect puerta_camarote_panel1 116,36,24,20 mix:6,0@0.4 e0
rect puerta_camarote_panel2 116,60,24,24 mix:6,0@0.4 e0
ellipse puerta_camarote_knob 139,62,1,1 14
poly puerta_camarote_open_bg 112,32 144,32 144,88 112,88 0
poly puerta_camarote_open 112,32 122,28 122,84 112,88 6 e0
rect mast_base 118,0,18,22 6 e0
line mast_line1 118,0 70,22 c0
line mast_line2 136,0 185,22 c0
poly deck_floor 0,86 320,86 320,136 0,136 fade:6,0/160,86/160,136
line deck_plank1 0,94 320,94 c0
line deck_plank2 0,103 320,103 c0
line deck_plank3 0,113 320,113 c0
line deck_plank4 0,124 320,124 c0
line deck_seam1 45,86 45,94 c0
line deck_seam2 110,86 110,94 c0
line deck_seam3 180,86 180,94 c0
line deck_seam4 260,86 260,94 c0
line deck_seam5 80,94 80,103 c0
line deck_seam6 150,94 150,103 c0
line deck_seam7 220,94 220,103 c0
line deck_seam8 290,94 290,103 c0
line deck_seam9 30,103 30,113 c0
line deck_seam10 120,103 120,113 c0
line deck_seam11 200,103 200,113 c0
line deck_seam12 280,103 280,113 c0
line deck_seam13 70,113 70,124 c0
line deck_seam14 160,113 160,124 c0
line deck_seam15 240,113 240,124 c0
poly hatch_rim 6,108 38,108 42,132 2,132 mix:6,0@0.6 e0
poly hatch_hole 10,111 34,111 38,129 6,129 0
poly hatch_ladder 16,111 20,129 24,129 20,111 6
line hatch_rung1 17,116 23,116 c14
line hatch_rung2 18,122 24,122 c14
poly bulwark_left 0,55 35,55 35,90 0,90 6 e0
line bulwark_rail_l 0,55 35,55 c14
line bulwark_post_l1 12,55 12,90 c0
line bulwark_post_l2 24,55 24,90 c0
poly bulwark_right 220,70 320,60 320,90 220,90 6 e0
line bulwark_rail_r 220,70 320,60 c14
line bulwark_post_r1 250,67 250,90 c0
line bulwark_post_r2 285,63 285,90 c0
poly barrel1 200,82 214,82 216,104 198,104 6 e0
line barrel1_band1 200,86 214,86 c8
line barrel1_band2 199,98 215,98 c8
poly barrel2 188,88 200,88 201,106 187,106 mix:6,0@0.3 e0
poly coil_rope 165,96 182,96 184,106 163,106 mix:14,6@0.5 e0
ellipse coil_hole 173,101,4,2 0`,
    cycles: [
      {
        name: "water_glints",
        areas: ["glint_1", "glint_2", "glint_3", "glint_4", "glint_6"],
        colors: [15, 11, 9],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    overlays: [{ object: "saco_ropa_sucia", at: [140, 96] }]
  },
  muelle_norte: {
    version: 1,
    shot: "lowsun; morning light over the wet stone pier beside the massive wooden ship; {dock}, {ship}, {gangway}, {bollard}; moves: water glints",
    draw: `rect sky 0,0,320,52 fade:9,14/160,0/160,52
poly distant_hills 180,52 220,44 260,48 320,41 320,52 mix:1,0@0.5
poly city_skyline 200,52 205,38 220,38 222,46 240,43 255,43 258,35 264,35 268,52 6 e0
poly town_roofs 204,38 212,30 220,38 4 e0
poly tower_roof 258,35 261,24 264,35 4 e0
rect sea_back 140,52,180,24 fade:1,0/160,52/160,76
line horizon 140,52 320,52 c0
rect water_body 0,52,320,24 fade:1,0/160,52/160,76
poly ship_hull 0,0 120,0 108,35 92,68 65,85 0,92 6 e0
line hull_plank1 0,16 115,16 c0
line hull_plank2 0,32 108,32 c0
line hull_plank3 0,48 100,48 c0
line hull_plank4 0,64 91,64 c0
line hull_plank5 0,78 74,78 c0
poly hull_shade 0,48 100,48 92,68 65,85 0,92 mix:6,0@0.5
poly hull_rim 0,0 120,0 118,6 0,6 14
poly mast_base 28,0 36,0 34,18 26,18 6 e0
line rigging1 32,0 80,45 c0
line rigging2 32,0 0,35 c0
poly dock_base 55,72 320,72 320,136 0,136 0,105 mix:6,0@0.6 e0
rect dock_paving 55,72,265,12 8 e0
poly dock_edge 55,84 320,84 320,89 42,89 7 e0
rect dock_face 42,89,278,6 0
poly dock_ground 0,95 320,95 320,136 0,136 fade:8,0/160,95/160,136
line cobble_h1 0,102 320,102 c0
line cobble_h2 0,110 320,110 c0
line cobble_h3 0,120 320,120 c0
line cobble_h4 0,130 320,130 c0
line cobble_v1 30,95 24,102 c0
line cobble_v2 75,95 70,102 c0
line cobble_v3 125,95 120,102 c0
line cobble_v4 180,95 174,102 c0
line cobble_v5 235,95 230,102 c0
line cobble_v6 285,95 280,102 c0
line cobble_v7 50,102 44,110 c0
line cobble_v8 100,102 94,110 c0
line cobble_v9 155,102 148,110 c0
line cobble_v10 210,102 202,110 c0
line cobble_v11 265,102 258,110 c0
line cobble_v12 315,102 308,110 c0
line cobble_v13 20,110 12,120 c0
line cobble_v14 78,110 70,120 c0
line cobble_v15 138,110 130,120 c0
line cobble_v16 195,110 186,120 c0
line cobble_v17 252,110 242,120 c0
line cobble_v18 45,120 35,130 c0
line cobble_v19 110,120 98,130 c0
line cobble_v20 172,120 160,130 c0
line cobble_v21 230,120 218,130 c0
line cobble_v22 290,120 278,130 c0
poly wet_sheen1 80,104 120,103 140,108 95,109 mix:14,7@0.5
poly wet_sheen2 160,112 215,111 230,117 180,118 mix:14,7@0.5
poly wet_sheen3 110,122 175,121 190,127 125,128 mix:14,7@0.5
poly gangway_shadow 25,82 78,92 70,98 18,88 mix:,0@0.7
poly gangway 15,48 72,88 64,94 8,54 6 e0
line gangway_step1 17,54 11,60 c0
line gangway_step2 27,62 21,68 c0
line gangway_step3 38,70 32,76 c0
line gangway_step4 49,78 43,84 c0
line gangway_step5 60,86 54,92 c0
line gangway_rail_l 15,42 72,82 c14
line gangway_rail_r 8,48 64,88 c14
line gangway_post1 15,48 15,42 c0
line gangway_post2 42,68 42,62 c0
line gangway_post3 72,88 72,82 c0
poly bollard_shadow 145,91 168,91 174,96 142,96 mix:,0@0.7
poly bollard 148,78 160,78 162,92 146,92 8 e0
ellipse bollard_top 154,78,7,3 7 e0
line bollard_highlight 149,80 148,91 c15
poly rope_ship 100,52 148,84 152,86 102,54 14 e0
line rope_coil1 144,92 164,92 c6
line rope_coil2 142,94 166,94 c6
poly bollard_far_shadow 245,78 260,78 264,82 243,82 mix:,0@0.7
rect bollard_far 248,72,8,9 8 e0
ellipse bollard_far_top 252,72,5,2 7 e0
poly square_arch 270,45 320,45 320,95 270,95 6 e0
poly arch_opening 282,58 310,58 310,95 282,95 0
ellipse arch_curve 296,58,14,10 0
poly arch_lit 280,56 284,56 284,95 280,95 14
line arch_keystone 294,48 298,48 c14
line sunbeam1 140,54 170,72 c14
line sunbeam2 180,54 210,72 c14
line water_glint1 120,62 126,62 c11
line water_glint2 145,58 152,58 c15
line water_glint3 162,65 170,65 c11
line water_glint4 190,60 196,60 c15
line water_glint5 210,67 218,67 c11
line water_glint6 235,59 242,59 c15
line water_glint7 260,64 267,64 c11
line water_glint8 135,70 142,70 c15`,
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
  lavadero: {
    version: 1,
    shot: "noon; stone washbasins under wooden canopy with flowing water and a washerwoman; {lavandera}, {pilas}, {adoquines}; moves: flowing water and surface glints",
    draw: `rect sky 0,0,320,50 9
rect sea_bg 0,38,320,16 3
rect ground_back 0,50,320,86 fade:8,6/160,50/160,136
poly path_cobbles 120,50 200,50 240,136 80,136 mix:7,8@0.4
line cobble_lines 110,65 210,65 95,85 225,85 82,110 238,110 c8
rect canopy_roof 30,10,260,22 6 e0
poly roof_shade 30,32 290,32 280,40 40,40 mix:6,0@0.6
rect post_l 45,32,8,80 6 e0
rect post_r 265,32,8,80 6 e0
rect beam_top 45,36,228,6 6 e0
rect basin_back 70,68,180,18 mix:7,8@0.5 e0
rect water_surface 74,72,172,12 3
rect water_stream 158,58,4,16 11
rect water_stream_d 158,60,4,2 15
rect water_stream_d2 158,66,4,2 15
rect basin_front 64,82,192,30 7 e0
poly basin_rim_top 64,82 256,82 252,86 68,86 mix:15,7@0.3
rect basin_shade 64,88,192,24 mix:7,8@0.5 e0
line basin_crack 110,88 114,106 c8
line basin_crack2 205,92 201,110 c8
poly water_spout 154,54 166,54 163,58 157,58 8 e0
line water_glints 85,74 95,74 120,77 132,77 180,75 192,75 220,78 230,78 c15
line water_glints2 100,79 110,79 145,75 152,75 200,76 212,76 c11
poly lavandera_skirt 195,76 225,76 230,120 190,120 12 e0
poly lavandera_apron 200,82 220,82 222,116 198,116 15 e0
poly lavandera_body 202,62 218,62 222,78 198,78 4 e0
ellipse lavandera_head 210,54,5,6 14 e0
poly lavandera_hair 206,50 214,50 215,55 205,55 6
poly lavandera_arm_l 198,66 188,78 194,82 202,70 14 e0
poly lavandera_arm_r 218,68 210,80 205,78 214,66 14 e0
rect cloth_wash 180,78,22,10 15 e8
poly washboard 176,74 192,74 188,90 172,90 6 e0
line washboard_ridges 177,78 190,78 175,82 187,82 173,86 185,86 c14
rect stone_bench_l 20,95,38,25 7 e0
rect stone_bench_r 262,95,38,25 7 e0
poly cast_shadow 50,112 270,112 250,128 70,128 mix:,0@0.6`,
    cycles: [
      {
        name: "water_flow",
        areas: ["water_stream", "water_stream_d", "water_stream_d2"],
        style: "scroll",
        dir: "down",
        ms: 80
      },
      {
        name: "water_shimmer",
        areas: ["water_glints", "water_glints2"],
        colors: [15, 11, 9],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    overlays: [{ object: "saco_ropa_sucia", at: [28, 80] }, { object: "jabon_artesano", at: [268, 80] }]
  },
  plaza_del_puerto: {
    version: 1,
    shot: "noon; bustling port square with wooden buildings, tavern, rigging in the background and a central post with a sign; {cartel puerto}; moves: nothing",
    draw: `rect sky 0,0,320,50 fade:9,11/160,0/160,50
poly sea_glimpse 0,38 70,38 70,48 0,48 3
line sea_horiz 0,38 70,38 c11
rect hills 0,30,50,10 mix:2,0@0.5
poly ship_hull 0,26 35,32 30,42 0,44 6 e0
line mast_1 15,4 15,35 c6
line mast_2 28,10 28,34 c6
line yard_1 6,12 24,12 c6
line yard_2 20,18 34,18 c6
poly sail_furled_1 7,13 23,13 20,15 9,15 15
poly bldg_taberna 100,10 215,10 220,75 95,75 6 e0
poly roof_taberna 92,10 160,-2 225,10 4 e0
rect taberna_upper 105,18,105,25 mix:14,6@0.4
rect door_taberna 145,52,26,23 0
poly door_arch 145,52 158,46 171,52 0
rect win_tab_1 115,24,16,16 1 e0
rect win_tab_2 185,24,16,16 1 e0
line win_t1_v 123,24 123,40 c0
line win_t1_h 115,32 131,32 c0
line win_t2_v 193,24 193,40 c0
line win_t2_h 185,32 201,32 c0
poly bldg_left 0,20 85,20 90,80 0,80 mix:6,0@0.3 e0
poly roof_left -5,20 40,8 88,20 8 e0
rect bldg_right 225,25,95,60 6 e0
poly roof_right 220,25 270,12 325,25 4 e0
rect door_right 240,55,22,25 0
rect win_r1 280,35,18,14 1 e0
line win_r1_h 280,42 298,42 c0
line win_r1_v 289,35 289,49 c0
rect ground 0,72,320,64 fade:14,6/160,72/160,136
poly plaza_paving 0,72 320,72 320,136 0,136 mix:14,6@0.6
line cobble_1 30,85 80,85 c6
line cobble_2 120,95 190,95 c6
line cobble_3 230,88 290,88 c6
line cobble_4 60,115 140,115 c6
line cobble_5 180,122 260,122 c6
line cobble_6 10,102 50,102 c6
line cobble_7 260,105 310,105 c6
rect barrel_1 72,75,14,18 6 e0
line barrel_1_b1 72,79 86,79 c0
line barrel_1_b2 72,87 86,87 c0
rect barrel_2 84,78,12,15 mix:6,0@0.4 e0
rect crate_1 228,70,18,18 6 e0
line crate_1_x1 228,70 246,88 c0
line crate_1_x2 228,88 246,70 c0
rect crate_2 244,74,15,14 mix:6,0@0.3 e0
poly sail_awning 92,42 140,42 135,48 95,48 15 e0
poly awning_shade 95,48 135,48 135,52 95,52 mix:0,6@0.5
poly sailor_left 45,68 49,68 51,90 43,90 1 e0
ellipse sailor_l_head 47,64,3,4 12
poly merchant_right 210,65 215,65 218,88 208,88 4 e0
ellipse merchant_r_head 213,61,3,4 12
poly cart_base 275,78 305,78 300,88 270,88 6 e0
ellipse cart_wheel 285,88,6,6 0
line cart_pole 260,86 272,82 c6
poly cartel_puerto_shadow 145,116 180,116 185,124 150,124 mix:,0@0.7
rect cartel_puerto_post 156,62,8,56 6 e0
line cartel_puerto_post_hi 157,62 157,117 c14
poly cartel_puerto_board 132,56 188,56 188,78 132,78 14 e0
rect cartel_puerto_inner 135,59,50,16 6 e0
line cartel_puerto_txt1 138,63 182,63 c14
line cartel_puerto_txt2 141,67 179,67 c14
line cartel_puerto_txt3 144,71 176,71 c14
poly cartel_puerto_roof 128,56 160,48 192,56 6 e0
line cartel_puerto_rim 128,56 192,56 c0
poly post_foot 152,116 168,116 166,120 154,120 0`,
    cycles: [],
    overlays: []
  },
  taberna_marina: {
    version: 1,
    shot: "lamplight; a bustling dark tavern interior with wooden beams, tables and casks; {tabernero} behind the bar counter; moves: lantern flame and smoke flicker",
    draw: `rect bg 0,0,320,136 0
rect wall_back 0,0,320,70 fade:6,0/160,0/160,70
line plank_0 0,14 320,14 c0
line plank_1 0,28 320,28 c0
line plank_2 0,42 320,42 c0
line plank_3 0,56 320,56 c0
poly floor 0,70 320,70 320,136 0,136 fade:6,0/160,70/160,136
line f_plank_1 0,85 320,85 c0
line f_plank_2 0,102 320,102 c0
line f_plank_3 0,120 320,120 c0
rect beam_top 0,0,320,12 6 e0
line beam_shade 0,11 320,11 c0
rect post_l 28,0,14,70 6 e0
rect post_r 276,0,14,70 6 e0
rect arch_beam 120,0,18,70 6 e0
ellipse light_glow 160,32,50,30 mix:,14@0.2
ellipse light_glow_inner 160,32,28,18 mix:,14@0.4
rect shelf 140,24,120,4 6 e0
rect bottle_1 146,14,4,10 2 e0
rect bottle_2 154,12,5,12 4 e0
rect bottle_3 162,15,4,9 1 e0
rect bottle_4 172,13,4,11 2 e0
rect bottle_5 180,14,5,10 6 e0
rect bottle_6 240,15,4,9 4 e0
rect bottle_7 248,13,5,11 2 e0
rect barrel_bg 200,10,24,30 mix:6,0@0.3 e0
line b_band1 200,16 224,16 c8
line b_band2 200,34 224,34 c8
rect counter_back 130,52,140,28 mix:6,0@0.5 e0
rect counter_top 126,50,148,6 6 e0
line counter_edge 126,56 274,56 c0
rect tabernero_body 176,32,18,22 4 e0
rect tabernero_apron 178,38,14,16 7
ellipse tabernero_head 185,24,5,6 12 e0
rect tabernero_hat 180,18,10,3 0
rect tabernero_arm_l 171,34,5,14 4
rect tabernero_arm_r 194,34,5,12 4
rect tabernero_mug 195,44,4,6 8 e0
rect lantern_top 154,22,12,3 8 e0
rect lantern_glass 155,25,10,12 14 e0
rect lantern_flame 158,28,4,6 12
rect lantern_flame_tip 159,26,2,3 14
rect lantern_base 154,37,12,3 8 e0
rect barrel_l1 10,74,26,38 6 e0
ellipse barrel_l1_top 23,74,13,4 mix:6,14@0.2 e0
line barrel_l1_b1 10,84 36,84 c0
line barrel_l1_b2 10,102 36,102 c0
rect barrel_l2 28,82,24,36 mix:6,0@0.4 e0
ellipse barrel_l2_top 40,82,12,4 6 e0
line barrel_l2_b1 28,92 52,92 c0
line barrel_l2_b2 28,108 52,108 c0
poly table_l 55,88 115,88 125,102 45,102 6 e0
line table_l_edge 45,102 125,102 c14
rect table_l_front 45,102,80,6 mix:6,0@0.5 e0
rect t_leg_l1 52,108,6,24 6 e0
rect t_leg_l2 112,108,6,24 6 e0
poly bench_l 40,112 120,112 115,118 35,118 6 e0
rect bench_l_leg1 42,118,5,16 6 e0
rect bench_l_leg2 108,118,5,16 6 e0
rect t_dish_1 68,92,8,3 7 e0
rect t_mug_1 82,88,4,6 8 e0
rect t_mug_2 95,89,4,5 6 e0
rect t_candle 78,87,3,4 15
rect t_flame 79,84,2,3 14
poly table_r 210,88 270,88 280,102 200,102 6 e0
line table_r_edge 200,102 280,102 c14
rect table_r_front 200,102,80,6 mix:6,0@0.5 e0
rect t_leg_r1 208,108,6,24 6 e0
rect t_leg_r2 268,108,6,24 6 e0
poly bench_r 195,112 275,112 270,118 190,118 6 e0
rect bench_r_leg1 198,118,5,16 6 e0
rect bench_r_leg2 262,118,5,16 6 e0
rect t_bottle_r 230,86,4,10 2 e0
rect t_mug_r 242,89,4,5 8 e0
rect t_bowl_r 250,92,10,4 6 e0
ellipse smoke_1 82,78,6,3 mix:,7@0.3
ellipse smoke_2 110,65,10,4 mix:,7@0.2
ellipse smoke_3 165,16,12,4 mix:,7@0.3
ellipse smoke_4 185,12,14,5 mix:,7@0.2
poly shadow_l 40,108 128,108 120,132 32,132 mix:,0@0.6
poly shadow_r 192,108 282,108 274,132 184,132 mix:,0@0.6`,
    cycles: [
      {
        name: "lantern_flicker",
        areas: ["lantern_flame_tip", "t_flame"],
        colors: [14, 12],
        style: "flicker",
        ms: [500, 1500]
      },
      {
        name: "glow_pulse",
        areas: ["light_glow_inner"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2000]
      }
    ],
    overlays: []
  },
  puesto_de_rifa: {
    version: 1,
    shot: "lamplight; fair stall with faded pennants and counter, vendor behind and lottery drum on the table; {vendedor rifa}, {bombo rifa}; moves: lamp flicker",
    draw: `rect bg 0,0,320,136 0
rect back_wall 0,0,320,80 fade:8,0/160,0/160,80
rect ground 0,80,320,56 fade:6,0/160,80/160,136
poly booth_back 40,16 280,16 270,80 50,80 mix:6,0@0.6 e0
poly canopy 30,10 290,10 280,30 40,30 4 e0
poly canopy_stripe1 60,10 90,10 85,30 55,30 14 e0
poly canopy_stripe2 120,10 150,10 145,30 115,30 14 e0
poly canopy_stripe3 180,10 210,10 205,30 175,30 14 e0
poly canopy_stripe4 240,10 270,10 265,30 235,30 14 e0
line string_pennants 35,32 285,32 c8
poly pen1 45,32 55,32 50,44 12 e0
poly pen2 70,32 80,32 75,44 14 e0
poly pen3 95,32 105,32 100,44 9 e0
poly pen4 120,32 130,32 125,44 12 e0
poly pen5 145,32 155,32 150,44 14 e0
poly pen6 170,32 180,32 175,44 9 e0
poly pen7 195,32 205,32 200,44 12 e0
poly pen8 220,32 230,32 225,44 14 e0
poly pen9 245,32 255,32 250,44 9 e0
poly pen10 270,32 280,32 275,44 12 e0
line post_l 42,10 42,110 c0
line post_r 278,10 278,110 c0
rect lamp_box 50,38,12,18 0
rect lamp_glass 52,42,8,12 14
ellipse lamp_glow 56,48,24,18 mix:,14@0.3
dots lamp_flame 56,47 55,48 56,48 c15
poly vendedor_rifa_body 180,42 204,42 208,82 176,82 4 e0
ellipse vendedor_rifa_head 192,34,6,7 12 e0
poly vendedor_rifa_hat 184,28 200,28 196,22 188,22 0
line vendedor_rifa_brim 182,28 202,28 c0
poly vendedor_rifa_arm_l 176,46 182,46 172,66 166,64 4 e0
poly vendedor_rifa_arm_r 202,46 208,46 218,66 212,68 4 e0
rect counter_top 40,78,240,8 6 e0
rect counter_front 44,86,232,32 mix:6,0@0.4 e0
line counter_plank1 44,96 276,96 c0
line counter_plank2 44,106 276,106 c0
rect bombo_rifa_base 100,74,36,4 8 e0
poly bombo_rifa_stand_l 104,74 108,74 114,56 110,56 7 e0
poly bombo_rifa_stand_r 132,74 128,74 122,56 126,56 7 e0
ellipse bombo_rifa 118,54,14,14 14 e0
ellipse bombo_rifa_inner 118,54,11,11 mix:14,6@0.5 e0
line bombo_rifa_cage1 107,54 129,54 c6
line bombo_rifa_cage2 118,43 118,65 c6
line bombo_rifa_cage3 110,47 126,61 c6
line bombo_rifa_cage4 110,61 126,47 c6
line bombo_rifa_crank1 132,54 138,54 c15
line bombo_rifa_crank2 138,54 138,62 c15
rect exit_shadow 0,80,30,56 mix:0,6@0.2`,
    cycles: [
      {
        name: "lamp_flicker",
        areas: ["lamp_glass", "lamp_flame"],
        colors: [14, 15],
        style: "flicker",
        ms: [500, 1500]
      }
    ],
    overlays: [{ object: "moneda_plata", at: [150, 72] }]
  },
  almacen_naval: {
    version: 1,
    shot: "lamplight; a wooden naval storehouse with shelves of ropes and pulleys; {estanterias}, {cuerdas}, {poleas}, {barriles}, {farol}; moves: lantern flicker",
    draw: `rect back_wall 0,0,320,136 0
rect wall_planks 0,10,320,80 fade:6,0/160,10/160,90
rect floor 0,85,320,51 fade:6,0/160,135/160,85
line beam_h1 0,12 320,12 c0
line beam_h2 0,28 320,28 c0
line beam_h3 0,54 320,54 c0
line beam_h4 0,85 320,85 c0
rect post_l 24,0,12,90 mix:6,0@0.4 e0
rect post_ml 92,0,12,90 mix:6,0@0.4 e0
rect post_mr 218,0,12,90 mix:6,0@0.4 e0
rect post_r 288,0,12,90 mix:6,0@0.4 e0
rect door_n_bg 122,22,76,64 0
rect door_n_sky 124,24,72,36 fade:9,14/160,24/160,60
poly door_n_harbour 124,46 150,44 175,45 196,44 196,60 124,60 1
poly door_n_plaza 124,54 196,54 196,62 124,62 mix:14,6@0.4
rect door_n_frame_l 120,20,4,66 6 e0
rect door_n_frame_r 196,20,4,66 6 e0
rect door_n_frame_t 120,20,80,4 6 e0
poly door_n_leaf_l 104,22 120,20 120,86 104,82 mix:6,0@0.3 e0
poly door_n_leaf_r 196,20 212,22 212,82 196,86 mix:6,0@0.3 e0
rect door_e_bg 274,32,36,54 0
rect door_e_frame 272,30,40,3 6 e0
line door_e_side 272,30 272,86 c0
poly light_pool_n 112,85 208,85 235,135 85,135 mix:,14@0.25
rect shelf_l1 36,32,54,4 6 e0
rect shelf_l2 36,56,54,4 6 e0
rect shelf_l3 36,78,54,4 6 e0
rect shelf_r1 230,32,42,4 6 e0
rect shelf_r2 230,56,42,4 6 e0
rect shelf_r3 230,78,42,4 6 e0
ellipse coil_1 48,28,8,4 14 e0
ellipse coil_1_inner 48,28,4,2 6
ellipse coil_2 68,27,10,5 14 e0
ellipse coil_2_inner 68,27,5,2 6
rect block_1 44,48,8,8 6 e0
ellipse sheave_1 48,52,3,3 14
rect block_2 58,46,10,10 6 e0
ellipse sheave_2 63,51,4,4 14
poly sailcloth_1 72,48 88,48 86,56 74,56 mix:15,6@0.3 e0
ellipse coil_3 48,72,9,6 6 e0
ellipse coil_4 70,72,11,6 14 e0
ellipse coil_4_inner 70,72,5,3 6
rect jar_1 236,24,6,8 4 e0
rect jar_2 246,22,8,10 6 e0
rect box_r1 258,25,12,7 mix:6,0@0.3 e0
rect block_3 236,48,9,8 6 e0
ellipse sheave_3 240,52,3,3 14
poly rope_bundle 252,48 268,46 266,56 250,56 14 e0
ellipse barrel_1_t 16,92,10,4 6 e0
poly barrel_1_b 6,92 26,92 24,120 8,120 6 e0
line barrel_1_hoop1 6,98 26,98 c0
line barrel_1_hoop2 7,112 25,112 c0
ellipse barrel_2_t 34,98,11,4 14 e0
poly barrel_2_b 23,98 45,98 42,128 26,128 6 e0
line barrel_2_hoop1 23,106 45,106 c0
line barrel_2_hoop2 25,120 43,120 c0
rect crate_1 52,102,24,24 mix:6,0@0.4 e0
line crate_1_x1 52,102 76,126 c0
line crate_1_x2 52,126 76,102 c0
line rope_hang_1 146,0 146,26 c6
ellipse pulley_hang 146,28,5,5 6 e0
line rope_hang_2 146,33 146,45 c14
rect bench_top 214,104,46,6 6 e0
rect bench_leg_l 218,110,4,20 6 e0
rect bench_leg_r 252,110,4,20 6 e0
line lantern_chain 104,0 104,18 c0
rect lantern_cap 100,18,8,3 0
rect lantern_body 100,21,8,9 14 e0
rect lantern_glow 102,23,4,5 15
rect lantern_flame 103,24,2,3 12
ellipse lantern_halo1 104,25,22,16 mix:,14@0.2
ellipse lantern_halo2 104,25,12,9 mix:,14@0.35
rect floor_shadow_crate 52,126,28,6 mix:0,6@0.7
rect floor_shadow_bench 214,128,48,5 mix:0,6@0.7
line plank_line1 0,100 320,100 c0
line plank_line2 0,116 320,116 c0
line plank_line3 0,132 320,132 c0`,
    cycles: [
      {
        name: "lantern_flicker",
        areas: ["lantern_flame", "lantern_glow"],
        colors: [12, 14, 15],
        style: "flicker",
        ms: [500, 1400]
      }
    ],
    overlays: [{ object: "jabon_artesano", at: [228, 92] }]
  },
  oficina_del_armador: {
    version: 1,
    shot: "lamplight; shipowner's office with mahogany desk, maritime maps on wood-panelled walls, the shipowner seated; {armador}, {carta marina}; moves: lamp light",
    draw: `rect back_wall 0,0,320,86 fade:6,0/160,0/160,86
rect w_panel_1 10,12,28,68 mix:6,0@0.4 e0
rect w_panel_2 44,12,36,68 mix:6,0@0.4 e0
rect map_wall 90,14,62,44 mix:14,6@0.6 e0
line map_coast 96,24 104,22 110,30 106,42 120,48 136,36 142,38 c6
line map_lines 90,30 152,30 c6
line map_lines_v 120,14 120,58 c6
rect door_frame 6,20,28,66 mix:6,0@0.7 e0
rect door_opening 8,24,24,62 0
rect w_panel_3 162,12,40,68 mix:6,0@0.4 e0
rect map_wall_2 212,16,54,40 mix:14,6@0.6 e0
line map2_grid 212,32 266,32 c6
line map2_shape 220,26 230,22 245,28 250,44 c6
rect window_arch 276,10,38,64 0 e6
rect window_pane 278,12,34,60 fade:9,1/295,12/295,72
line win_mullion_v 295,12 295,72 c0
line win_mullion_h1 278,32 312,32 c0
line win_mullion_h2 278,52 312,52 c0
rect floor 0,86,320,50 fade:6,0/160,86/160,136
line plank_1 0,96 320,96 c0
line plank_2 0,108 320,108 c0
line plank_3 0,122 320,122 c0
ellipse floor_shadow 160,118,70,16 mix:0,6@0.3
rect chair_back 152,42,24,32 mix:4,0@0.3 e0
rect chair_finial_l 150,38,4,6 mix:14,6@0.3
rect chair_finial_r 174,38,4,6 mix:14,6@0.3
rect armador_body 154,52,20,28 4 e0
ellipse armador_head 164,44,6,7 12 e0
rect armador_hair 160,39,9,6 15
rect armador_cravat 163,49,3,6 15
rect armador_arm_l 146,58,9,20 4 e0
rect armador_arm_r 173,58,9,20 4 e0
rect armador_cuff_l 146,74,7,4 15
rect armador_cuff_r 175,74,7,4 15
rect desk_top 104,74,120,14 6 e0
line desk_edge 104,74 224,74 c14
rect desk_skirt 108,88,112,6 mix:6,0@0.5 e0
rect desk_ped_l 112,94,28,34 mix:6,0@0.6 e0
rect desk_ped_r 188,94,28,34 mix:6,0@0.6 e0
rect drawer_l1 114,96,24,8 mix:6,0@0.3 e0
rect drawer_l2 114,106,24,8 mix:6,0@0.3 e0
rect drawer_l3 114,116,24,8 mix:6,0@0.3 e0
rect drawer_r1 190,96,24,8 mix:6,0@0.3 e0
rect drawer_r2 190,106,24,8 mix:6,0@0.3 e0
rect drawer_r3 190,116,24,8 mix:6,0@0.3 e0
dots desk_knobs 126,100 126,110 126,120 202,100 202,110 202,120 c14
rect book_stack_1 114,68,18,6 4 e0
rect book_stack_2 116,64,15,4 6 e0
rect book_stack_3 115,61,16,3 1 e0
rect inkstand 138,71,8,4 8 e0
line quill 144,71 148,60 c15
rect lamp_base 206,70,12,4 14 e0
rect lamp_stem 211,62,2,8 14
rect lamp_oil 208,58,8,4 6 e0
ellipse lamp_glow 212,50,16,16 mix:,14@0.25
ellipse lamp_flame 212,52,3,5 14
dots lamp_tip 212,48 211,49 c12
ellipse lamp_halo 212,50,8,8 mix:,14@0.4`,
    cycles: [
      {
        name: "lamp_light",
        areas: ["lamp_halo", "lamp_flame", "lamp_tip"],
        colors: [14, 12],
        style: "flicker",
        ms: [500, 1500]
      }
    ],
    overlays: [{ object: "carta_marina", at: [152, 68] }]
  },
  camarote_del_capitan: {
    version: 1,
    shot: "lamplight; the captain's spacious cabin with stern windows opening to the north; {mesa}, {balcon de popa}; moves: lamp flame flicker",
    draw: `rect bg 0,0,320,136 0
rect wall_back 0,0,320,70 fade:6,0/160,0/160,70
rect floor 0,70,320,66 fade:6,0/160,70/160,136
line floor_plank1 0,84 320,84 c0
line floor_plank2 0,100 320,100 c0
line floor_plank3 0,118 320,118 c0
rect window_arch 90,8,140,54 0
rect window_sky 94,12,132,46 fade:9,1/160,12/160,58
poly sea_view 94,44 226,44 226,58 94,58 1
line horizon 94,44 226,44 c3
line win_v1 120,12 120,58 c0
line win_v2 146,12 146,58 c0
line win_v3 174,12 174,58 c0
line win_v4 200,12 200,58 c0
line win_h1 94,26 226,26 c0
line win_h2 94,42 226,42 c0
rect door_frame 144,12,32,46 e0 0
poly door_ajar_bg 146,14 174,14 174,58 146,58 1
line balc_rail 146,46 174,46 c15
line balc_post1 152,46 152,58 c15
line balc_post2 160,46 160,58 c15
line balc_post3 168,46 168,58 c15
rect beam_top 0,0,320,8 6 e0
line beam_line1 60,0 60,8 c0
line beam_line2 120,0 120,8 c0
line beam_line3 200,0 200,8 c0
line beam_line4 260,0 260,8 c0
rect col_l 20,8,14,62 6 e0
rect col_r 286,8,14,62 6 e0
rect shelf_l 40,24,38,4 6 e0
rect book1 44,14,6,10 4
rect book2 52,12,5,12 1
rect book3 59,15,7,9 14
rect book4 68,13,6,11 2
rect shelf_r 242,24,38,4 6 e0
poly globe_stand 256,20 266,20 261,24 6
ellipse globe_sphere 261,14,6,6 3 e1
poly globe_land 259,12 263,11 262,15 258,14 2
ellipse rug 160,110,80,22 4 e0
ellipse rug_in 160,110,68,16 mix:14,4@0.5
poly chair_b 148,60 172,60 170,82 150,82 4 e0
line chair_top 148,60 172,60 c14
rect table_shadow 88,96,144,20 mix:0,6@0.4
poly table_top 80,82 240,82 252,98 68,98 6 e0
line table_edge 68,98 252,98 c14
rect table_face 68,98,184,8 mix:6,0@0.5 e0
rect leg_l1 74,106,10,24 6 e0
rect leg_l2 88,104,8,22 mix:6,0@0.5 e0
rect leg_r1 236,106,10,24 6 e0
rect leg_r2 224,104,8,22 mix:6,0@0.5 e0
ellipse lamp_glow 120,70,28,18 mix:,14@0.2
ellipse lamp_base 120,84,6,3 14 e0
poly lamp_body 118,78 122,78 123,84 117,84 14 e0
rect lamp_glass 117,70,6,8 mix:11,15@0.5 e0
ellipse lamp_flame 120,74,2,3 14
dots flame_tip 120,72 120,73 c12
poly inkwell 196,86 202,86 204,90 194,90 0
line quill 198,86 190,74 c15
poly doc1 140,86 164,85 162,94 138,95 15 e0
line doc_line1 142,88 158,88 c8
line doc_line2 142,91 155,91 c8`,
    cycles: [
      { name: "lamp_flicker", areas: ["flame_tip"], colors: [12, 14], style: "flicker", ms: [400, 1200] },
      { name: "glow_pulse", areas: ["lamp_glow"], colors: [14, 6], style: "flicker", ms: [600, 1800] }
    ],
    overlays: [{ object: "carta_marina", at: [168, 84] }]
  },
  balcon_de_popa: {
    version: 1,
    shot: "sea; the stern balcony overlooking the sunny bay and distant ships; {barandilla}, {marinero guardia}, {mar}; moves: water glints",
    draw: `rect sky 0,0,320,62 fade:9,11/0,0/0,62
ellipse sun 240,16,10,10 15
ellipse sun_glow 240,16,18,18 mix:,14@0.25
poly cloud_1 20,18 45,12 80,14 100,20 60,24 15
poly cloud_2 140,8 170,4 200,8 180,14 15
poly coast_dist 0,58 40,54 85,52 130,55 180,52 230,54 280,53 320,55 320,62 0,62 mix:1,8@0.5
poly coast_mid 0,60 30,57 70,55 110,58 160,56 160,62 0,62 mix:2,1@0.5
rect sea 0,62,320,48 fade:3,1/0,62/0,110
poly ship_dist_1 80,48 82,44 84,48 81,54 85,54 80,56 75,54 79,54 8
poly ship_dist_2 210,46 212,40 215,46 211,54 218,54 212,56 206,54 210,54 8
line glints_1 40,68 44,68 110,66 114,66 190,69 195,69 260,67 264,67 c15
line glints_2 20,74 25,74 80,72 86,72 150,75 156,75 230,73 237,73 290,75 295,75 c11
line glints_3 50,82 58,82 120,80 128,80 200,83 209,83 270,81 278,81 c15
line glints_4 15,90 26,90 90,88 102,88 170,91 182,91 240,89 252,89 c11
line glints_5 60,98 75,98 140,96 158,96 210,100 228,100 c15
poly gull_1 60,28 64,25 68,28 72,25 76,28 68,27 0
poly gull_2 120,34 123,32 126,34 129,32 132,34 126,33 0
poly gull_3 180,24 183,21 186,24 189,21 192,24 186,23 0
poly deck_floor 0,106 320,106 320,136 0,136 fade:6,0/0,106/0,136
line plank_1 0,113 320,113 c0
line plank_2 0,121 320,121 c0
line plank_3 0,129 320,129 c0
rect frame_l 0,0,36,136 mix:6,0@0.4 e0
rect frame_r 284,0,36,136 mix:6,0@0.4 e0
poly arch_top 0,0 320,0 320,24 284,30 240,16 160,12 80,16 36,30 0,24 mix:6,0@0.3 e0
rect pil_l 32,24,12,86 mix:6,0@0.2 e0
rect pil_r 276,24,12,86 mix:6,0@0.2 e0
rect rail_top 32,86,256,6 6 e0
rect rail_bot 32,106,256,4 6 e0
rect bal_1 50,92,4,14 6 e0
rect bal_2 70,92,4,14 6 e0
rect bal_3 90,92,4,14 6 e0
rect bal_4 110,92,4,14 6 e0
rect bal_5 130,92,4,14 6 e0
rect bal_6 150,92,4,14 6 e0
rect bal_7 170,92,4,14 6 e0
rect bal_8 190,92,4,14 6 e0
rect bal_9 210,92,4,14 6 e0
rect bal_10 230,92,4,14 6 e0
rect bal_11 250,92,4,14 6 e0
rect bal_12 270,92,4,14 6 e0
ellipse marinero_guardia_head 198,62,4,5 12 e0
poly marinero_guardia_hat 192,59 204,59 200,56 196,56 0
poly marinero_guardia_body 193,67 203,67 205,88 191,88 1 e0
poly marinero_guardia_arm_l 191,68 186,76 189,84 193,82 1 e0
poly marinero_guardia_arm_r 203,68 208,76 205,84 201,82 1 e0
poly marinero_guardia_legs 192,88 204,88 203,114 198,114 198,96 197,96 197,114 192,114 15 e0
poly marinero_guardia_boots 191,112 196,112 196,118 190,118 0
poly marinero_guardia_boots_r 198,112 203,112 204,118 198,118 0
poly shadow_guard 186,116 210,116 216,122 182,122 mix:,0@0.6
rect rail_top_front 32,86,256,2 14
line lantern_rope 160,12 160,32 c0
rect lantern_body 155,32,10,14 mix:14,6@0.3 e0
poly lantern_top 153,32 167,32 160,28 0
rect lantern_glass 157,35,6,8 14`,
    cycles: [
      {
        name: "water_shimmer",
        areas: ["glints_1", "glints_2", "glints_3", "glints_5"],
        colors: [15, 11, 9],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    overlays: []
  }
};

export const endings = {
  final_emigrar: {
    version: 1,
    shot: "sea; the stern balcony looking out over the wake and retreating harbour at morning; moves: sea glints",
    draw: `rect sky 0,0,320,62 fade:9,11/160,0/160,62
ellipse sun 240,28,14,14 15
rect sun_glow 220,10,40,36 mix:,14@0.25
rect sea 0,62,320,74 fade:11,1/160,62/160,135
poly coast_far 0,62 48,58 92,60 140,56 180,62 3
poly coast_mid 0,62 35,59 70,61 110,58 130,62 1
poly wake_broad 110,135 150,62 170,62 210,135 mix:11,1@0.5
poly wake_core 130,135 156,62 164,62 190,135 15
line glints_a 60,70 68,70 120,74 132,74 200,68 214,68 250,72 262,72 c15
line glints_b 40,82 54,82 90,88 108,88 220,80 238,80 270,86 288,86 c11
line glints_c 20,100 38,100 80,108 102,108 230,98 252,98 280,106 304,106 c9
rect transom_left 0,0,52,136 fade:6,0/0,0/52,0 e0
rect transom_right 268,0,52,136 fade:6,0/320,0/268,0 e0
poly deck_floor 0,112 320,112 320,136 0,136 fade:6,0/160,136/160,112 e0
line plank_1 0,120 320,120 c0
line plank_2 0,128 320,128 c0
rect rail_top 40,82,240,6 6 e0
line rail_highlight 40,82 280,82 c14
rect post_1 60,88,8,24 6 e0
rect post_2 95,88,8,24 6 e0
rect post_3 130,88,8,24 6 e0
rect post_4 165,88,8,24 6 e0
rect post_5 200,88,8,24 6 e0
rect post_6 235,88,8,24 6 e0
rect rail_mid 40,100,240,4 mix:6,0@0.5 e0
poly sail_shadow 110,112 210,112 230,136 90,136 mix:,0@0.6
poly guard_leg_l 182,102 188,102 186,122 180,122 0
poly guard_leg_r 194,102 200,102 202,122 196,122 0
rect guard_body 180,74,22,28 1 e0
rect guard_arm_r 202,76,6,20 1 e0
rect guard_arm_l 174,78,6,18 1 e0
ellipse guard_head 191,66,5,6 12
poly guard_hat 183,63 199,63 191,58 0
poly sailor_leg_l 122,100 128,100 126,122 120,122 12
poly sailor_leg_r 134,100 140,100 142,122 136,122 12
rect sailor_body 120,72,22,30 15 e0
rect sailor_arm_l 114,76,6,18 15 e0
poly sailor_arm_r 142,76 156,72 154,68 142,72 15 e0
ellipse sailor_head 131,64,5,6 12
poly sailor_hair 126,62 136,62 131,58 6
rect ticket 154,68,6,4 14 e0
rect lantern_frame 272,30,12,18 0
rect lantern_glass 274,33,8,12 14
rect lantern_glow 260,20,36,38 mix:,14@0.3`,
    cycles: [
      {
        name: "sea_sparkle",
        areas: ["glints_a", "glints_b", "glints_c"],
        colors: [15, 11, 9],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ]
  },
  final_hombre_libre: {
    version: 1,
    shot: "lamplight; a sailor shows his freedom paper to the tavern keeper while patrons toast; moves: oil lamp flame flickering",
    draw: `rect backwall 0,0,320,80 fade:6,0/160,20/160,80
rect window_frame 20,12,40,36 0
rect window_pane 22,14,36,32 1
line win_bars_v 34,14 34,46 c0
line win_bars_v2 46,14 46,46 c0
line win_bars_h 22,30 58,30 c0
rect floor 0,80,320,56 fade:6,0/160,80/160,136
line beam_top 0,10 320,10 c0
line beam_v1 80,0 80,80 c0
line beam_v2 240,0 240,80 c0
rect shelf 100,28,120,4 0
rect bottle1 110,18,6,10 4
rect bottle2 120,16,5,12 2
rect bottle3 130,20,8,8 6
rect bottle4 180,18,6,10 14
rect bottle5 192,16,7,12 4
rect bar_back 140,55,90,40 0
rect bar_top 136,52,98,6 6 e0
poly bar_front 136,58 234,58 234,105 136,105 mix:6,0@0.5 e0
line bar_highlight 137,53 233,53 c14
ellipse lamp_glow_outer 160,22,45,28 mix:,14@0.2
ellipse lamp_glow_mid 160,22,28,18 mix:,14@0.4
ellipse lamp_glow_core 160,22,14,10 14
rect lamp_base 156,24,8,6 0
rect lamp_chain 159,0,2,16 0
poly lamp_glass 154,16 166,16 163,24 157,24 mix:14,15@0.5
poly flame 159,18 161,18 160,14 14
dots flame_tip 160,13 160,14 c12
poly barkeep_body 170,38 194,38 198,80 166,80 15 e0
rect barkeep_apron 172,50,20,30 mix:7,0@0.3 e0
ellipse barkeep_head 182,30,6,7 6 e0
rect barkeep_hat 174,23,16,4 0
poly barkeep_arm_l 168,42 160,54 164,56 172,44 15 e0
poly barkeep_arm_r 194,42 204,50 200,54 190,44 15 e0
rect tankard_bar 154,48,7,10 7 e0
rect barrel_left 4,75,32,45 mix:6,0@0.3 e0
line barrel_band1 4,85 36,85 c0
line barrel_band2 4,105 36,105 c0
poly bench_l 40,95 110,95 105,125 45,125 mix:6,0@0.6 e0
poly sailor_hero_body 100,60 122,60 126,110 94,110 1 e0
poly sailor_hero_leg_l 94,105 106,105 102,132 90,132 0
poly sailor_hero_leg_r 112,105 124,105 128,132 116,132 0
ellipse sailor_hero_head 112,48,6,7 6 e0
poly sailor_hero_hat 104,42 120,42 116,38 108,38 4 e0
poly sailor_arm_l 102,64 122,58 124,62 104,68 1 e0
poly sailor_arm_r 120,64 142,54 144,58 122,70 1 e0
poly freedom_paper 142,48 152,46 150,58 140,60 15 e0
line paper_seal 145,54 148,53 c4
poly patron_r_body 235,65 255,65 258,115 230,115 4 e0
ellipse patron_r_head 244,52,6,7 6 e0
poly patron_r_arm 234,70 218,52 214,55 230,76 4 e0
rect mug_toast1 210,46,7,9 14 e0
poly patron_r_hat 236,46 252,46 248,42 240,42 0
poly patron_far_body 60,60 78,60 80,100 58,100 mix:8,0@0.5 e0
ellipse patron_far_head 69,50,5,6 6 e0
poly patron_far_arm 74,66 88,52 85,49 72,62 8 e0
rect mug_toast2 88,44,6,8 7 e0
rect table_fg 240,90,75,40 mix:6,0@0.4 e0
line table_edge 240,90 315,90 c14
rect stool 255,115,20,20 0
ellipse smoke_cloud1 110,32,18,6 mix:,7@0.3
ellipse smoke_cloud2 135,26,24,8 mix:,7@0.2
ellipse smoke_cloud3 210,30,20,7 mix:,7@0.25
dots floor_specks 60,110 120,122 180,115 220,128 290,105 c0`,
    cycles: [
      { name: "lamp_flicker", areas: ["flame_tip"], colors: [12, 14], style: "flicker", ms: [500, 1400] }
    ]
  }
};

export const cover = {
  shot: "the dwarf composition; cellar palette; a trapped sailor looks up from the dark ship hold toward the open hatchway where moon and lantern gleam; will he buy his freedom before the fleet sails?; moves: lantern light flickers on the deck beams and lantern core",
  draw: `rect bg_fill 0,120,480,350 0
rect hold_wall 0,120,480,350 fade:6,0/240,120/240,470
rect beam_top 0,120,480,32 0
rect beam_cross1 60,120,28,350 0
rect beam_cross2 392,120,28,350 0
poly hatch_rim 180,120 300,120 320,180 160,180 0
poly hatch_hole 186,120 294,120 312,176 168,176 1
poly hatch_sky 192,120 288,120 304,168 176,168 fade:9,1/240,120/240,170
ellipse moon 264,136,12,12 15
poly mast_silhouette 220,120 232,120 228,170 216,170 0
line rigging1 190,120 224,146 c8
line rigging2 290,120 228,146 c8
line rigging3 226,140 310,176 c8
poly beam_h1 0,146 160,154 160,166 0,158 mix:6,0@0.4
poly beam_h2 320,154 480,146 480,158 320,166 mix:6,0@0.4
poly light_beam 186,176 294,176 390,460 90,460 mix:,14@0.2
poly light_beam_core 210,176 270,176 340,460 140,460 mix:,11@0.25
rect ladder_rail_l 196,168,6,290 0
rect ladder_rail_r 222,168,6,290 0
rect rung1 196,192,32,4 6
rect rung2 196,216,32,4 6
rect rung3 196,240,32,4 6
rect rung4 196,264,32,4 6
rect rung5 196,288,32,4 6
rect rung6 196,312,32,4 6
rect rung7 196,336,32,4 6
rect rung8 196,360,32,4 6
rect rung9 196,384,32,4 6
rect rung10 196,408,32,4 6
rect rung11 196,432,32,4 6
poly barrel1 80,360 130,360 136,440 74,440 0
poly barrel1_top 80,360 130,360 126,370 84,370 6
poly barrel1_body 84,370 126,370 134,438 76,438 mix:6,0@0.5
line barrel1_hoop1 82,386 128,386 c8
line barrel1_hoop2 78,416 132,416 c8
poly barrel2 120,380 162,380 166,450 116,450 0
poly barrel2_top 120,380 162,380 158,388 124,388 6
poly barrel2_body 124,388 158,388 164,448 118,448 mix:6,0@0.5
rect crate1 330,370,70,80 0
rect crate1_face 334,374,62,72 6
line crate1_x1 334,374 396,446 c0
line crate1_x2 334,446 396,374 c0
rect crate2 310,410,50,50 0
rect crate2_face 312,412,46,46 mix:6,0@0.3
line crate2_x1 312,412 358,458 c0
line crate2_x2 312,458 358,412 c0
line chain1 316,176 324,240 c8
line chain2 324,240 330,310 c8
line rope1 172,176 164,280 c6
rect lantern_bracket 302,170,8,4 8
rect lantern_chain 305,174,2,12 8
rect lantern_glow 292,180,28,34 mix:,14@0.3
rect lantern_glass 298,186,16,20 14
poly lantern_cap 296,186 316,186 306,180 0
rect lantern_base 298,206,16,4 0
line lantern_grid1 303,186 303,206 c0
line lantern_grid2 309,186 309,206 c0
ellipse floor_shadow 240,450,160,20 mix:0,0@0.7
poly sailor_shadow 220,446 270,446 280,458 210,458 mix:0,0@0.8
poly sailor_torso 232,340 252,340 256,396 228,396 0
poly sailor_shirt 233,342 251,342 254,394 230,394 mix:7,0@0.6
ellipse sailor_head 242,324,10,12 0
poly sailor_neck 238,334 246,334 248,342 236,342 0
poly sailor_hat 230,320 254,316 250,310 234,312 0
poly sailor_arm_l 232,342 222,374 228,378 238,348 0
poly sailor_arm_r 252,342 264,368 258,372 248,348 0
poly sailor_leg_l 230,396 242,396 238,446 226,446 0
poly sailor_leg_r 244,396 256,396 258,446 246,446 0
poly sailor_rim_light 230,320 236,312 240,311 238,314 14
line sailor_rim_shoulder 232,340 232,370 c14
line sailor_rim_head 232,324 234,332 c14
line sailor_rim_leg 226,400 226,444 c14
poly rat_body 140,442 154,438 158,446 138,446 8
ellipse rat_head 156,442,4,3 8
line rat_tail 138,444 126,440 c8
dots rat_eye 158,441 c12
rect iron_bar 160,420,40,4 8`,
  cycles: [
    {
      name: "lantern_glow",
      areas: ["lantern_glass"],
      colors: [14, 12, 14, 6],
      style: "flicker",
      ms: [400, 850]
    },
    { name: "moon_twinkle", areas: ["moon"], colors: [15, 11], style: "pingpong", ms: 700 }
  ],
  loops: [],
  titleAt: "top"
};

export const boxart = {
  shot: "the dwarf composition; cellar palette; a trapped sailor in the dark hold gazes up through the barred hatchway toward the towering tall ship and morning light; can he win his freedom before the fleet sets sail?",
  titleAt: "top",
  draw: `rect hold_bg 0,96,480,208 0
rect hold_wall 0,96,480,140 fade:8,0/240,96/240,236
rect hold_floor 0,236,480,68 fade:6,0/240,236/240,304
rect sky_opening 200,96,80,70 1
poly ship_hull 195,150 285,150 270,166 210,166 6 e0
rect mast_main 238,96,4,54 0
rect mast_yard1 215,108,50,3 0
rect mast_yard2 222,124,36,2 0
poly sail_top 217,111 263,111 258,122 222,122 7
poly sail_mid 224,126 256,126 252,142 228,142 7
line rigging1 238,98 205,148 c8
line rigging2 242,98 275,148 c8
line rigging3 238,110 208,150 c8
line rigging4 242,110 272,150 c8
poly beam_top 180,96 300,96 290,104 190,104 6 e0
poly hatch_left 176,96 200,96 194,166 170,166 6 e0
poly hatch_right 280,96 304,96 310,166 286,166 6 e0
poly hatch_rim 170,166 310,166 320,174 160,174 mix:6,0@0.5 e0
line grate_v1 216,96 216,166 c0
line grate_v2 232,96 232,166 c0
line grate_v3 248,96 248,166 c0
line grate_v4 264,96 264,166 c0
line grate_h1 196,118 284,118 c0
line grate_h2 194,142 286,142 c0
poly light_beam 196,96 284,96 350,300 130,300 fade:14,0/240,96/240,300
ellipse light_dust 240,210,50,30 mix:,14@0.25
ellipse light_pool 240,270,70,20 mix:,14@0.4
rect cargo_crate1 80,210,60,60 mix:6,0@0.5 e0
rect cargo_crate2 110,240,50,45 6 e0
line crate_x1 82,212 138,268 c0
line crate_x2 138,212 82,268 c0
poly barrel1 330,225 365,225 370,275 325,275 mix:6,0@0.4 e0
ellipse barrel1_top 347,225,17,6 6 e0
line barrel_hoop1 328,242 367,242 c0
line barrel_hoop2 326,260 369,260 c0
poly barrel2 360,240 395,240 398,285 358,285 6 e0
ellipse barrel2_top 377,240,17,5 mix:6,14@0.2 e0
poly sack 305,260 330,250 338,285 295,285 mix:6,0@0.6 e0
poly lantern_post 160,195 166,195 166,230 160,230 0
poly lantern_body 155,210 171,210 168,226 158,226 14 e0
ellipse lantern_glow 163,218,16,16 mix:,14@0.3
ellipse rat_body 180,285,7,4 8 e0
ellipse rat_head 174,286,3,3 8
line rat_tail 187,286 195,283 c0
poly sailor_shadow 220,290 270,290 280,298 210,298 mix:,0@0.7
poly sailor_legs 232,256 248,256 250,290 230,290 0
line sailor_split 240,266 240,290 c8
poly sailor_torso 230,224 250,224 248,258 232,258 0
poly sailor_arm_l 226,226 230,226 222,250 218,248 0
poly sailor_arm_r 250,226 254,226 260,246 256,248 0
ellipse sailor_head 240,214,6,7 0
poly sailor_hat 232,210 248,210 246,206 234,206 0
line rim_light_hat 232,206 246,206 c14
line rim_light_head 234,213 234,217 c14
line rim_light_sh 230,224 226,240 c14
line rim_light_r 250,224 258,238 c14
poly chain 218,248 210,270 213,270 220,250 8
poly hatch_ladder 266,170 278,170 286,260 274,260 mix:6,0@0.7 e0
line ladder_r1 270,185 277,185 c0
line ladder_r2 272,200 279,200 c0
line ladder_r3 273,215 281,215 c0
line ladder_r4 275,230 283,230 c0
line ladder_r5 276,245 285,245 c0
dots dust_motes 225,180 245,160 235,195 255,185 230,220 250,205 c14`
};

// The colour the cover and the box art stand on, as the world states it (BRIEF.md §7); a world that states none has none: the game measures it from the rooms.
export const bg = 6;
