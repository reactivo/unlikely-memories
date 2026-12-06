// Pictures for "El viento del Santa Rita" (shared by the world's languages): one per room (12) and one per ending (2), as the world's AI drew them in the short notation
// (BRIEF.md §7); the poster of its page (cover) and its box art. Written by tools/world.mjs add from the hand-in.

export default {
  hab_pension: {
    version: 1,
    shot: "lamplight; a small bedroom with a bed, a chair, a small table and a lamp, a window shaking in the wind; {ventana}, {cama}, {silla}, {lampara}, {mesa}, {suelo}; moves: nothing",
    draw: `rect wall 0,0,320,90 6
rect wall_top 0,0,320,8 0
line wall_crack 30,20 40,36 50,30 c0
rect window_frame 106,16,68,54 0
rect window 110,20,60,46 9
rect window_glass_dark 110,50,60,16 1
line window_bar_v 140,20 140,66 c0
line window_bar_h 110,43 170,43 c0
rect floor 0,90,320,46 6
rect floor_edge 0,90,320,3 0
poly light_patch 190,93 250,93 282,136 196,136 14
line floor_board 0,106 320,106 c0
line floor_board2 0,122 320,122 c0
rect bed_head 12,58,10,54 0
rect bed_frame 22,80,98,24 0
rect bed_blanket 24,88,94,14 4
rect pillow 26,82,22,8 15
rect chair_back 234,70,4,28 0
rect chair_seat 230,96,20,5 0
rect chair_leg_l 232,101,3,20 0
rect chair_leg_r 247,101,3,20 0
rect table_top 150,100,30,3 0
rect table_leg_l 152,103,2,20 0
rect table_leg_r 176,103,2,20 0
rect lamp_base 170,84,6,12 0
poly lamp_shade 165,70 183,70 178,84 170,84 14
rect lamp_shade_low 170,83,8,2 14
rect shadow_table 150,123,30,3 0`,
    cycles: [],
    overlays: [{ object: "llave_habitacion", at: [196, 112] }, { object: "radio", at: [60, 108] }]
  },
  pasillo: {
    version: 1,
    shot: "lamplight; a narrow corridor lit by one bare bulb, damp brown walls, a dark doorway north at the far end, and a worn plank floor; moves: nothing",
    draw: `rect ceiling 0,0,320,22 0
rect back_wall 90,22,140,58 6
rect back_wall_top 90,22,140,6 0
line back_wall_planks 90,40 230,40 c0
line back_wall_planks2 90,60 230,60 c0
rect door_north 140,34,40,46 0
rect door_frame 136,30,4,50 0
rect door_frame_r 180,30,4,50 0
poly left_wall 0,22 90,22 90,80 0,136 6
poly right_wall 320,22 230,22 230,80 320,136 6
line left_wall_planks 0,50 90,36 c0
line left_wall_planks2 0,80 90,62 c0
line left_wall_planks3 0,110 60,94 c0
line right_wall_planks 320,50 230,36 c0
line right_wall_planks2 320,80 230,62 c0
line right_wall_planks3 320,110 260,94 c0
rect damp_patch 24,60,10,16 0
rect damp_patch_r 276,66,12,14 0
poly floor 0,136 320,136 230,80 90,80 6
line floor_planks 0,122 320,122 c0
line floor_planks2 0,104 320,104 c0
line floor_planks3 90,92 230,92 c0
line floor_seam_l 60,136 110,80 c0
line floor_seam_r 260,136 210,80 c0
poly floor_light 130,80 190,80 220,136 100,136 14
line floor_light_edge 100,136 130,80 c6
rect threshold 90,78,140,3 0
rect lamp_cord 159,0,2,10 0
ellipse lamp_halo 160,12,16,9 14
ellipse lamp 160,13,4,3 15
rect shelf 232,96,80,3 0
rect shelf_base 232,99,80,2 6`
  },
  recepcion: {
    version: 1,
    shot: "lamplight; a reception with a wooden counter, a stopped clock on the back wall and a blue window onto the wind; {mostrador}, {reloj}; the sealed envelope is carried, drawn as an overlay; moves: the lamp flickers",
    draw: `rect wall 0,0,320,100 6
rect ceiling 0,0,320,10 0
rect lit_wall 96,18,128,58 14
rect floor 0,100,320,36 4
line floor_joint 0,112 320,112 c0
line floor_joint2 0,124 320,124 c0
rect wainscot 0,84,320,4 0
rect window 20,30,24,34 mix:1,9@0.5 e0
line window_bar 20,47 44,47 c0
line window_post 32,30 32,64 c0
rect pasillo 196,14,18,40 0
ellipse reloj 157,40,9,9 14 e0
line reloj_hand 157,40 157,34 c0
line reloj_hand2 157,40 162,43 c0
ellipse lamp_halo 260,30,18,14 mix:14,6@0.5
rect lamp_cord 260,0,1,14 0
rect lamp_shade 254,22,12,4 0
rect lamp_bulb 258,26,4,4 14
rect mostrador_top 96,84,120,8 14 e0
rect mostrador_face 96,92,120,26 6 e0
rect mostrador_side 96,118,120,4 0
line mostrador_grain 104,98 206,98 c0
line mostrador_grain2 110,106 200,106 c0
rect chair 40,96,12,14 7 e0
rect chair_back 40,86,2,10 8
rect rug 60,112,90,10 4 e0
line rug_edge 60,112 150,112 c0
rect bench 236,96,40,6 6 e0
rect bench_leg 240,102,3,14 0
rect bench_leg2 268,102,3,14 0
line crack 12,70 18,80 c0
line crack2 300,60 306,72 c0
rect puerta_cristal 280,70,18,30 mix:1,9@0.5 e0`,
    cycles: [{ name: "lamp flicker", areas: ["lamp_bulb"], colors: [14, 6], style: "flicker", ms: [700, 2200] }],
    overlays: [{ object: "sobre_tomas", at: [148, 68] }]
  },
  calle: {
    version: 1,
    shot: "goldenhour; a steep cobbled street sloping down toward the harbour between shuttered houses, their portal doors pushed by the wind; no things here; moves: nothing",
    draw: `rect sky 0,0,320,44 12
rect sun_band 0,40,320,10 14
rect far_roofs 0,46,320,12 5
rect wall_left 0,30,110,72 6
rect wall_right 210,30,110,72 6
rect wall_left_top 0,26,110,6 14
rect wall_right_top 210,26,110,6 14
line wall_left_joints 0,44 110,44 c0
line wall_left_joints2 0,60 110,60 c0
line wall_left_joints3 0,78 110,78 c0
line wall_right_joints 210,44 320,44 c0
line wall_right_joints2 210,60 320,60 c0
line wall_right_joints3 210,78 320,78 c0
rect shutter_l1 18,46,30,32 4
line shutter_l1_slats 18,52 48,52 c0
line shutter_l1_slats2 18,60 48,60 c0
line shutter_l1_slats3 18,68 48,68 c0
rect shutter_r1 262,46,30,32 4
line shutter_r1_slats 262,52 292,52 c0
line shutter_r1_slats2 262,60 292,60 c0
line shutter_r1_slats3 262,68 292,68 c0
rect door_l 62,80,18,22 4 e0
line door_l_panel 66,86 76,86 c0
line door_l_panel2 66,94 76,94 c0
rect door_r 236,82,18,20 4 e0
line door_r_panel 240,88 250,88 c0
poly door_r_gap 254,82 258,82 258,102 254,102 0
rect shadow_l 0,96,110,6 0
poly shadow_r 210,96 320,96 320,104 210,104 0
rect street_far 110,100,100,8 6
rect street_mid 80,108,160,10 14
rect street_near 0,118,320,18 6
poly street_edge_l 0,118 80,108 80,118 0,136 4
poly street_edge_r 320,118 240,108 240,118 320,136 4
line cobbles_far 120,103 196,103 c0
line cobbles_mid 96,110 130,110 c0
line cobbles_mid2 170,112 210,112 c0
line cobbles_near 20,124 70,124 c0
line cobbles_near2 150,126 230,126 c0
line cobbles_near3 260,130 310,130 c0
line cobbles_near4 60,132 120,132 c0
rect sun_patch 120,112,40,4 14
rect sun_patch2 0,104,40,6 14`
  },
  lonja: {
    version: 1,
    shot: "goldenhour; a fish market in late afternoon sun: wet marble tables, ice boxes, the west doorway in light; {amparo} the fishmonger cleaning a table; moves: nothing",
    draw: `rect wall 0,0,320,80 6
rect ceiling 0,0,320,10 4
line beam_a 0,4 320,4 c4
line wall_joint_1 0,24 320,24 c4
line wall_joint_2 0,44 320,44 c4
line wall_joint_3 0,64 320,64 c4
rect window_w 0,14,36,26 14
rect window_frame 0,14,36,3 6
poly sun_light 0,40 70,40 104,80 0,80 14
rect floor_far 0,80,320,14 12
rect floor_mid 0,94,320,18 4
rect floor_near 0,112,320,24 5
poly floor_sun 0,96 80,96 124,120 0,120 14
line floor_seam_1 0,94 320,94 c4
line floor_seam_2 0,112 320,112 c0
line puddle_a 200,104 220,104 c9
line puddle_b 60,118 84,118 c9
rect table1 60,84,70,8 15 e0
rect table1_side 60,92,70,6 7
line table1_vein 66,88 122,88 c7
rect table2 180,84,70,8 15 e0
rect table2_side 180,92,70,6 7
line table2_vein 186,88 242,88 c7
rect rag 204,82,8,4 9
rect ice1 20,96,28,18 9
rect ice1_lid 20,96,28,4 15
line ice1_crate 20,106 48,106 c1
rect ice2 212,100,26,14 9
rect ice2_lid 212,100,26,3 15
ellipse fish1 30,94,4,2 7
ellipse fish2 222,98,4,2 8
line hook_a 120,0 120,22 c8
line hook_b 150,0 150,16 c8
line hook_c 260,0 260,24 c8
rect scale 100,70,3,10 8
rect amparo_legs 157,88,6,12 0
poly amparo_skirt 153,84 167,84 170,94 150,94 4
poly amparo_body 152,66 168,66 170,86 150,86 15
poly amparo_arm 146,68 151,68 147,84 143,84 15
ellipse amparo_head 160,58,5,6 12
rect amparo_hair 155,52,10,4 0
rect amparo_hair_back 154,54,3,8 0`,
    cycles: [],
    overlays: []
  },
  muelle: {
    version: 1,
    shot: "storm; a wind-lashed stone pier with the sea breaking against its edge, dark sky over the harbour, a mooring bollard; {bollard}; moves: nothing",
    draw: `rect sky 0,0,320,40 8
rect sky_band 0,40,320,8 1
poly town_left 0,24 0,46 60,46 60,30 40,30 40,24 1
poly town_right 250,28 250,46 320,46 320,22 290,22 290,30 262,30 1
rect sea 0,48,320,24 1
rect sea_light 0,56,320,6 9
line foam_a 24,52 48,50 c15
line foam_b 120,58 146,56 c15
line foam_c 210,54 240,52 c15
line foam_d 284,60 306,58 c15
rect sea_near 0,72,320,8 9
line wave_near 0,76 40,74 c15
line wave_far 180,74 230,73 c15
rect pier 0,80,320,56 7
rect pier_edge 0,80,320,3 15
rect blk1 4,84,40,10 8
rect blk2 48,84,56,10 8
rect blk3 108,84,44,10 8
rect blk4 156,84,60,10 8
rect blk5 220,84,50,10 8
rect blk6 274,84,46,10 8
rect blk7 24,98,52,10 8
rect blk8 80,98,40,10 8
rect blk9 124,98,60,10 8
rect blk10 188,98,48,10 8
rect blk11 240,98,80,10 8
rect blk12 0,112,36,10 8
rect blk13 40,112,64,10 8
rect blk14 108,112,40,10 8
rect blk15 152,112,70,10 8
rect blk16 226,112,94,10 8
rect blk17 20,126,48,9 8
rect blk18 72,126,60,9 8
rect blk19 136,126,40,9 8
rect blk20 180,126,90,9 8
rect blk21 274,126,46,9 8
rect bollard 28,94,10,14 0
ellipse bollard_top 33,93,6,3 8
line chain 36,100 60,104 c8
dots spray 60,78 90,74 150,76 200,75 260,78 c15
poly splash_a 150,80 156,66 162,80 15
poly splash_b 214,80 220,70 226,80 15`,
    cycles: [],
    overlays: []
  },
  rompeolas: {
    version: 1,
    shot: "sea; a stone breakwater running out into rough water toward the pier to the north; the wind-whipped sea on both sides; moves: nothing",
    draw: `rect sky 0,0,320,40 9
rect horizon 0,36,320,6 11
rect sea_far 0,42,320,22 1
rect sea_mid 0,64,320,28 3
rect sea_near 0,92,320,44 1
line wave_a 20,50 60,50 c11
line wave_b 230,56 290,56 c11
line wave_c 40,76 90,76 c11
line wave_d 220,84 300,84 c11
line wave_e 10,110 50,110 c3
line wave_f 250,118 310,118 c3
poly breakwater 118,136 202,136 176,60 144,60 8 e0
poly breakwater_top 144,60 176,60 178,56 142,56 7
rect stone_a 150,70,8,4 7
rect stone_b 166,80,10,4 7
rect stone_c 136,92,9,4 7
rect stone_d 170,104,10,4 7
rect stone_e 140,116,12,4 7
rect stone_f 160,126,12,4 7
rect stone_g 152,84,6,3 0
rect stone_h 126,122,8,3 0
rect stone_i 180,112,8,3 0
rect stone_j 158,100,7,3 0
poly rock_left 44,128 86,124 98,136 40,136 0
poly rock_right 226,128 270,122 292,136 232,136 0
ellipse foam_left 92,126,10,3 15
ellipse foam_right 214,126,12,3 15
ellipse foam_far 156,58,5,2 15
rect pier 140,44,40,14 6
line pier_plank_a 140,48 180,48 c0
line pier_plank_b 140,53 180,53 c0
line pier_post_a 142,58 142,62 c0
line pier_post_b 178,58 178,62 c0
rect buoy 246,100,6,8 12
rect buoy_top 246,98,6,3 0
dots spray 120,44 124,40 198,46 202,40 c15
dots spray_b 100,100 104,96 222,104 228,98 c15`
  },
  astillero: {
    version: 1,
    shot: "sea; a shipyard at dusk-ish by day with a half-repaired hull on blocks at the back; {casco santa rita}; moves: nothing",
    draw: `rect sky 0,0,320,50 9
rect sky_low 0,50,320,20 11
rect sea_far 0,70,320,8 1
rect sea_mid 0,78,320,8 3
rect quay 0,86,320,50 14
rect quay_edge 0,86,320,3 6
rect quay_plank_a 0,96,320,2 6
rect quay_plank_b 0,110,320,2 6
rect quay_shade 0,124,320,12 6
rect shed_wall 0,40,90,46 14
rect shed_roof 0,34,96,8 6
rect shed_dark 56,60,22,26 0
rect shed_wall_dark 90,44,4,46 6
rect hull_wall_back 150,58,70,30 6
rect hull_wall_top 150,58,70,4 14
rect hull_wall_side 220,58,4,30 6
poly hull_body 110,74 250,74 262,96 98,96 6 e0
rect hull_top_band 112,74,138,6 14
rect hull_stripe 104,90,152,3 12
rect hull_rib_a 130,80,2,16 6
rect hull_rib_b 170,80,2,16 6
rect hull_rib_c 210,80,2,16 6
line hull_seam 118,86 252,86 c0
rect blocks_a 116,96,16,10 6
rect blocks_b 224,96,16,10 6
rect blocks_shadow 100,124,180,6 0
rect hull_tilt_mast 262,20,3,60 6
line hull_rope 264,22 300,100 c6
rect crate_a 26,100,18,14 6
rect crate_b 30,92,12,10 14
line crate_slat 26,106 44,106 c0
rect barrel 58,98,14,16 8
line barrel_hoop 58,103 72,103 c0
ellipse gull_body 282,30,4,2 15
poly gull_wing 276,28 284,26 280,31 0 e0
dots tufts 4,130 20,132 60,131 110,133 240,132 280,130 c6
line wind_1 200,16 220,14 c15
line wind_2 236,22 260,20 c15`
  },
  bar: {
    version: 1,
    shot: "lamplight; a dim bar with a lamp, a bar counter, overturned chairs and a lit television; {televisión}, {puerta almacen}; moves: nothing",
    draw: `rect wall 0,0,320,92 6
rect wall_band 0,18,320,5 14
line wall_planks 0,40 320,40 c0
line wall_planks2 0,64 320,64 c0
rect floor 0,92,320,44 6 e0
line floor_seam 0,104 320,104 c0
line floor_seam2 0,120 320,120 c0
ellipse lamp 160,8,10,4 14
rect shelf 18,44,64,4 6 e0
dots shelf_bottles 24,40 34,40 46,40 58,40 70,40 c0
rect puerta_almacen 130,30,30,62 4 e0
dots puerta_almacen_knob 150,62 c14
poly puerta_almacen_open 130,30 150,36 150,92 130,92 0
rect televisión 226,42,38,26 0 e0
rect televisión_screen 230,46,30,18 mix:1,9@0.5
rect televisión_stand 238,68,14,4 0
rect bar_counter 40,74,200,22 6 e0
rect bar_top 40,74,200,4 14 e0
line bar_grain 60,84 220,84 c0
poly chair_a 70,104 82,100 92,116 80,120 6 e0
poly chair_b 190,108 214,110 216,116 188,116 6 e0
rect table 92,102,30,4 6 e0
rect table_leg 104,106,3,14 0
rect table_leg2 114,106,3,14 0
rect table_top_b 262,102,28,4 6 e0
rect table_leg3 272,106,3,14 0
rect table_leg4 282,106,3,14 0
ellipse bottle_a 262,70,2,4 2
dots dust 60,18 110,26 200,22 260,30 300,16 c7
line crack 220,58 226,70 c0
line crack2 96,70 100,80 c0`,
    cycles: [],
    overlays: []
  },
  almacen: {
    version: 1,
    shot: "cellar palette; a dark warehouse lit by one hanging lamp, with crates, nets and ropes; {lamp}, {crates}, {nets}, {ropes}, {chubasquero}; a dark opening north to the bar; moves: nothing",
    draw: `rect wall 0,0,320,86 8
line wall_joints_a 0,22 320,22 c0
line wall_joints_b 0,44 320,44 c0
line wall_joints_c 0,66 320,66 c0
rect exit_north 134,0,52,24 0
line exit_frame_l 134,0 134,24 c8
line exit_frame_r 185,0 185,24 c8
line lamp_cord 160,0 160,14 c0
ellipse lamp_halo 160,40,36,26 14
poly lamp 152,14 168,14 172,22 148,22 14 e0
ellipse lamp_bulb 160,22,4,3 15
rect floor_far 0,86,320,8 8
rect floor_mid 0,94,320,12 6
rect floor_near 0,106,320,30 6 e0
line plank_1 0,100 320,100 c0
line plank_2 0,114 320,114 c0
line plank_3 0,126 320,126 c0
rect shadow_crate_l 28,96,52,5 0
rect crate_left 30,62,44,36 6 e0
rect crate_left_top 30,62,44,6 14
line crate_slat_a 30,74 74,74 c0
line crate_slat_b 30,86 74,86 c0
rect shadow_crate_r 218,96,56,5 0
rect crate_right 220,70,50,28 6 e0
line crate_right_slat 220,84 270,84 c0
rect box_top 234,52,24,18 14 e0
line box_top_tape 246,52 246,70 c6
rect nets 96,24,40,36 8
line nets_row_a 96,30 136,30 c7
line nets_row_b 96,42 136,42 c7
line nets_row_c 96,54 136,54 c7
line nets_col_a 110,24 110,60 c7
line nets_col_b 124,24 124,60 c7
line nets_float 136,30 144,50 c7
rect ropes_shadow 86,100,26,4 0
ellipse ropes 96,96,12,6 7 e0
ellipse ropes_inner 96,96,6,3 8
line rope_loose 106,98 124,102 c7`,
    cycles: [],
    overlays: [{ object: "chubasquero", at: [150, 96] }]
  },
  casa: {
    version: 1,
    shot: "lamplight; a lit room in a sea-wind house with photos on the wall, a table set for one, a blue window, a lamp, a dark north doorway and an east doorway; {fotos}, {mesa}, {ventana}, {lampara}, {puerta}; moves: nothing",
    draw: `rect wall 0,0,320,96 6
rect wall_lit 120,30,80,50 14
rect skirting 0,92,320,4 0
rect floor 0,96,320,40 6 e0
rect floor_lit 90,104,150,24 14
line plank1 0,110 320,110 c0
line plank2 0,122 320,122 c0
line plank3 0,104 60,104 c0
rect lamp_cord_box 159,0,2,14 0
poly lamp 150,16 170,16 164,24 156,24 4 e0
ellipse lamp_glow 160,26,6,3 14
rect photo1 30,20,16,20 0
rect photo1_img 33,24,10,12 8
rect photo2 56,26,14,18 0
rect photo2_img 59,29,8,11 7
rect photo3 76,18,16,22 0
rect photo3_img 79,22,10,14 8
rect photo4 34,52,18,14 0
rect photo4_img 37,55,12,8 7
rect photo5 66,54,14,16 0
rect photo5_img 69,57,8,10 8
rect window 228,20,26,32 9 e0
line window_bar 241,20 241,52 c0
line window_bar2 228,36 254,36 c0
rect door_n 148,38,24,58 0
rect door_n_frame 146,36,28,2 6
rect east_door 290,48,30,48 0
rect east_light 296,56,24,40 14
rect shelf 6,70,40,3 0
rect shelf_jar 14,62,6,8 8
poly table 94,98 226,98 216,104 104,104 6 e0
rect table_leg1 106,104,4,26 0
rect table_leg2 206,104,4,26 0
ellipse plate 150,101,9,3 7
rect glass 178,94,4,8 15
rect chair_back 142,70,3,30 4
rect chair_seat 136,100,16,4 4
rect chair_leg 138,104,3,24 0
rect chair_leg2 148,104,3,24 0
ellipse shadow_table 160,130,70,4 0`,
    cycles: [],
    overlays: [{ object: "ramo", at: [190, 82] }]
  },
  cementerio: {
    version: 1,
    shot: "storm; a small wet cemetery by the sea, headstones in rows and Tomás's tomb in the front row; {tumba}; moves: nothing",
    draw: `rect sky 0,0,320,56 8
ellipse cloud_a 90,16,50,8 0
ellipse cloud_b 230,22,60,8 0
rect sea 0,56,320,10 1
rect sea_near 0,66,320,8 9
line wave_a 20,70 36,70 c1
line wave_b 120,71 140,71 c1
line wave_c 220,70 244,70 c1
rect ground_far 0,74,320,12 7
rect ground_mid 0,86,320,20 8
rect ground_near 0,106,320,30 8
line tuft_a 40,110 44,106 c0
line tuft_b 96,118 100,114 c0
line tuft_c 262,122 266,118 c0
rect hs_a 20,78,8,12 7 e0
rect hs_b 44,78,8,12 7 e0
rect hs_c 68,78,8,12 7 e0
rect hs_d 92,78,8,12 7 e0
rect hs_e 200,80,8,12 7 e0
rect hs_f 224,80,8,12 7 e0
rect hs_g 248,80,8,12 7 e0
rect hs_h 272,80,8,12 7 e0
rect hs_shade_a 24,84,4,6 8
rect hs_shade_b 48,84,4,6 8
rect hs_shade_e 204,86,4,6 8
rect hs_shade_f 228,86,4,6 8
rect hs_post_a 30,96,6,14 8 e0
rect hs_post_b 64,96,6,14 8 e0
rect hs_post_c 230,98,6,14 8 e0
rect hs_post_d 262,98,6,14 8 e0
ellipse cypress 300,62,8,14 8
rect tumba_shadow_a 134,116,54,3 0
rect tumba_stone 152,76,16,24 7 e0
line tumba_cross_a 160,80 160,94 c8
line tumba_cross_b 154,86 166,86 c8
rect tumba_slab 136,100,48,16 7 e0
rect tumba_face 136,108,48,8 8
rect tumba_shadow 136,116,52,3 0
poly tumba_open_lid 136,92 176,80 184,84 144,96 7 e0
rect tumba_open_box 136,100,48,16 8 e0
rect tumba_open_hole 140,100,40,4 0
rect tumba_open_shadow 134,116,54,3 0`,
    cycles: [],
    overlays: []
  }
};

export const endings = {
  deja_ramo: {
    version: 1,
    shot: "fog; a small wet headstone by the sea at dusk, flowers laid at its foot; moves: light petals drift slowly right from the bouquet",
    draw: `rect sky 0,0,320,62 7
rect sky_low 0,54,320,10 15
rect sea 0,64,320,18 8
line sea_ripple 20,70 60,70 c7
line sea_ripple2 120,74 170,74 c7
line sea_ripple3 230,68 290,68 c7
rect sea_near 0,82,320,4 0
rect ground_band 0,86,320,8 7
rect ground 0,94,320,42 8
rect ground_dark 0,116,320,20 0
line wet_mark_a 30,100 70,100 c0
line wet_mark_b 200,108 250,108 c0
line wet_mark_c 90,122 130,122 c0
poly wall 0,82 60,76 60,86 0,90 0 e0
rect wall_top 0,76,60,4 8
ellipse stone_top 160,62,11,9 7
rect stone_body 149,62,22,36 7 e0
rect stone_side 165,64,6,34 8
rect stone_base 143,98,34,6 8 e0
rect stone_base_side 143,102,34,2 0
rect plaque 155,70,10,12 15 e0
line plaque_line_a 157,74 163,74 c8
line plaque_line_b 157,78 163,78 c8
line plaque_line_c 157,82 161,82 c8
ellipse wreath_shadow 160,106,12,4 0
ellipse bouquet 160,103,9,4 12
ellipse bouquet_hi 158,102,4,2 14
line stem_a 157,105 154,116 c8
line stem_b 162,105 166,116 c8
line stem_c 160,105 160,117 c8
poly grave_mound 128,116 192,116 180,108 140,108 8
rect grass_tuft_l 120,120,3,2 7
rect grass_tuft_r 198,121,3,2 7
dots petals 136,110 141,100 147,112 178,98 184,109 190,103 170,114 126,106 c12
dots petals_far 110,92 226,88 238,96 c5
dots stars_none 12,8 40,20 77,6 c7`,
    cycles: [{ name: "petals drift", areas: ["petals", "petals_far"], style: "scroll", dir: "right", ms: 220 }]
  },
  suelta_carta: {
    version: 1,
    shot: "storm palette; a lone figure in a red raincoat on a long slippery breakwater, the wind taking Tomás's letter out over the sea; moves: sea glints shimmer on the waves",
    draw: `rect sky 0,0,320,58 8
rect horizon 0,56,320,8 1
rect sea 0,64,320,72 1
rect wave_far 0,80,320,10 9
rect wave_near 0,98,320,14 9
poly dike 0,122 40,110 150,106 200,98 320,94 320,136 0,136 8 e0
poly dike_top 0,116 40,106 150,102 200,94 320,90 320,96 200,100 150,108 40,112 0,122 7
line stones_a 20,126 52,122 c0
line stones_b 96,124 128,120 c0
line stones_c 176,118 214,114 c0
line stones_d 250,112 290,108 c0
line stones_e 60,134 100,130 c0
line stones_f 210,130 262,126 c0
ellipse head 156,68,4,4 4
poly coat 150,73 162,73 166,100 146,100 4 e0
poly arm_l 146,76 141,91 144,93 150,80 4
poly arm_r 162,76 169,88 167,90 160,80 4
rect legs 148,99,12,3 0
rect hood_edge 152,67,8,2 0
rect letter 192,44,7,5 15
dots trail 184,50 178,54 172,57 c15
line wind_a 200,88 228,84 c9
line wind_b 240,80 276,76 c9
line spray_a 130,96 140,92 c15
dots spray_b 166,104 172,100 178,96 c15
line glint_a 40,70 46,70 c15
line glint_b 110,82 116,82 c11
line glint_c 250,70 256,70 c15
line glint_d 200,86 204,86 c11
line glint_e 290,102 296,102 c15
line glint_f 70,108 74,108 c11
line glint_g 230,112 236,112 c15
line glint_h 16,94 20,94 c11`,
    cycles: [
      {
        name: "sea glints",
        areas: ["glint_a", "glint_b", "glint_c", "glint_d", "glint_e", "glint_f", "glint_g", "glint_h"],
        colors: [15, 11, 9],
        style: "pingpong",
        ms: 420
      }
    ]
  }
};

export const cover = {
  shot: "a storm harbour at dusk-dark; storm palette; icon composition: the wrecked hull of the Santa Rita tilted in a grey sea under a lightning split sky, a small traveller alone on the pier; who is still out there, and what is left to find?; moves: the lightning flickers, the sea spray shivers, wind tugs at the sail",
  draw: `rect sky 0,120,480,120 8
rect sky_low 0,200,480,50 1
rect horizon 0,240,480,10 9
rect sea 0,300,480,90 1
rect sea_mid 0,340,480,40 9
rect sea_near 0,380,480,50 0
line sea_a 20,310 110,310 c8
line sea_b 170,325 260,325 c8
line sea_c 300,315 420,315 c8
line sea_d 60,352 150,352 c15
line sea_e 330,360 440,360 c15
poly bolt 300,122 286,160 298,160 282,206 312,156 300,156 316,122 14
ellipse wave_crest 240,296,70,10 15
rect wave_face 0,300,480,8 15
poly hull 120,236 352,214 330,282 150,292 0 e7
rect hull_rim 124,232,226,6 7
rect mast 240,128,6,108 0
poly sail 248,130 248,226 304,226 7
poly sail_shade 248,226 304,226 262,200 8
poly sail_low 176,236 240,236 240,268 8
rect hull_shade 150,286,180,6 8
line hull_scratch 176,250 268,240 c8
rect pier 0,372,480,12 8
rect pier_face 0,384,480,30 0
line pier_plank_a 40,380 40,400 c0
line pier_plank_b 150,380 150,400 c0
line pier_plank_c 260,380 260,400 c0
ellipse traveller_head 92,350,5,5 0
poly traveller_body 86,356 98,356 100,380 84,380 0
poly traveller_arm_l 80,358 86,358 82,374 77,372 0
poly traveller_arm_r 98,358 104,356 106,372 100,374 0
poly traveller_leg_l 86,380 92,380 90,398 85,398 0
poly traveller_leg_r 92,380 98,380 98,398 93,398 0
ellipse rim_glow 300,380,22,6 15
dots spray_a 200,290 212,284 226,292 c15
dots spray_b 380,286 400,280 412,290 c15
rect gull_wing 380,160,14,3 0`,
  cycles: [
    { name: "lightning", areas: ["bolt"], colors: [14, 8], style: "flicker", ms: [900, 2400] },
    { name: "spray", areas: ["wave_crest"], colors: [15, 9], style: "pingpong", ms: [500] }
  ],
  loops: [
    {
      name: "wind_gust",
      at: [300, 180],
      frames: ["........", "..f.....", "...f.f..", "........", "........", "......f.", "........", "........"],
      style: "loop",
      ms: 600
    }
  ],
  titleAt: "top"
};

export const boxart = {
  shot: "a dwarf composition: one small figure in a dark coat stands on a wind-whipped pier before the broken hull of the Santa Rita, tilted on the rocks under a storm sky; storm palette; the question is whether anyone will say what happened to the boat and to Tomás.",
  titleAt: "top",
  draw: `rect sky 0,96,480,120 8
rect sky_low 0,216,480,40 1
rect sea 0,300,480,100 1
rect sea_mid 0,330,480,30 9
rect sea_far 0,300,480,10 8
line wind1 60,120 170,112 c9
line wind2 250,140 420,132 c9
line wind3 120,170 300,164 c9
line wind4 330,190 470,184 c9
line wind5 20,200 120,196 c9
line wind6 200,230 380,224 c9
line wind7 40,260 150,256 c9
poly mast 256,40 264,40 262,160 252,160 6 e0
poly sail_rag 264,56 330,80 262,110 15
ellipse rock_a 300,268,60,14 0
ellipse rock_b 96,272,40,10 0
poly hull 80,160 404,144 380,250 120,262 6 e0
poly hull_top 84,158 400,146 404,156 84,170 14
rect hull_band 100,200,260,6 0
line plank1 100,186 380,180 c0
line plank2 110,216 370,212 c0
line plank3 130,236 340,232 c0
line crack 200,170 214,196 c0
rect hole 232,206,24,18 0
poly bow 40,190 90,170 90,250 50,246 6 e0
rect pier 0,280,170,20 6 e0
line pier_planks 0,288 170,288 c0
line pier_planks2 0,296 170,296 c0
rect pier_post 150,300,10,30 0
rect pier_shadow 0,300,170,4 0
ellipse head 40,238,5,5 0
poly coat 32,246 48,246 52,276 28,276 0
line arm_l 32,250 24,268 c0
line arm_r 48,250 56,266 c0
rect leg_l 32,276,6,24 0
rect leg_r 42,276,6,24 0
dots rim 53,248 c15
rect cleared_top_band 0,0,480,96 bg`
};

// The colour the cover and the box art stand on, as the world states it (BRIEF.md §7); a world that states none has none: the game measures it from the rooms.
export const bg = 6;
