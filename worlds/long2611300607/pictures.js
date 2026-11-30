// Pictures for "The Long Wind" (shared by the world's languages): one per room (17) and one per ending (2), as the world's AI drew them in the short notation
// (BRIEF.md §7); the poster of its page (cover) and its box art. Written by tools/world.mjs add from the hand-in.

export default {
  cubicle: {
    version: 1,
    shot: "institution; inside a cork-lined testing cubicle, desk and heavy {cubicle door} north; {initial booklet} on desk; moves: nothing",
    draw: `rect wall_back 0,0,320,80 8
rect wall_cork_l 0,0,80,95 6
rect wall_cork_r 240,0,80,95 6
rect wall_cork_c 80,0,160,80 6
rect vent_frame 120,4,80,12 8 e0
rect vent_slat_1 124,6,72,2 0
rect vent_slat_2 124,10,72,2 0
rect vent_slat_3 124,14,72,2 0
line cork_grain_1 20,20 40,20 c8
line cork_grain_2 30,50 60,50 c8
line cork_grain_3 255,30 280,30 c8
line cork_grain_4 265,65 300,65 c8
line cork_grain_5 90,35 110,35 c8
line cork_grain_6 210,35 230,35 c8
rect ceiling_trim 0,0,320,3 7
rect cubicle_door_frame 118,20,84,65 7 e0
rect cubicle_door 122,23,76,62 8 e0
rect cubicle_door_panel_t 128,28,64,22 0
rect cubicle_door_panel_b 128,54,64,27 0
rect cubicle_door_glass 130,30,60,18 7
line cubicle_door_cross 160,30 160,48 c0
rect cubicle_door_handle 190,56,4,10 7 e0
rect desk_back_lip 40,78,240,4 0
rect desk_top 40,82,240,32 7 e0
rect desk_shade 40,114,240,4 8
rect desk_front 40,118,240,18 8 e0
line desk_groove 40,94 280,94 c8
rect desk_leg_l 40,118,12,18 0
rect desk_leg_r 268,118,12,18 0
rect floor_band_1 0,95,40,41 8
rect floor_band_2 280,95,40,41 8
rect floor_band_3 0,126,320,10 0
rect initial_booklet_shadow 142,88,38,22 0
rect initial_booklet 140,86,38,22 15 e0
rect initial_booklet_spine 140,86,4,22 8
line initial_booklet_rule1 148,91 172,91 c8
line initial_booklet_rule2 148,95 172,95 c8
line initial_booklet_rule3 148,99 172,99 c8
line initial_booklet_rule4 148,103 166,103 c8`,
    cycles: [],
    overlays: [{ object: "intercom", at: [88, 14] }, { object: "lead_pencil", at: [184, 92] }]
  },
  hallway: {
    version: 1,
    shot: "institution; straight down a sterile corridor toward the north {atrium}, dark {glass} bays along the walls, doorway west to {records} and east to {infirmary}; moves: nothing",
    draw: `rect bg 0,0,320,136 0
rect ceil 0,0,320,38 8
poly ceil_persp 0,0 320,0 206,36 114,36 8
line ceil_edge_l 0,0 114,36 c0
line ceil_edge_r 320,0 206,36 c0
rect ceil_light_far 150,32,20,3 15
rect ceil_light_mid 144,18,32,5 15
rect ceil_light_near 136,2,48,6 15
line ceil_grid_l 50,0 135,36 c7
line ceil_grid_r 270,0 185,36 c7
rect far_wall 114,36,92,44 8
rect far_arch 138,44,44,36 0
rect far_atrium_floor 142,66,36,14 7
rect far_atrium_back 142,46,36,20 15
rect far_plant_pot 170,68,6,8 8
rect far_plant_bush 169,63,8,6 2
rect far_door_frame 137,43,46,37 7
poly wall_l 0,0 114,36 114,80 0,118 8
poly wall_r 320,0 206,36 206,80 320,118 8
poly floor 0,118 114,80 206,80 320,118 7
rect floor_near 0,118,320,18 8
line fl_seam_0 0,118 320,118 c0
line fl_line_l 0,118 114,80 c0
line fl_line_r 320,118 206,80 c0
line fl_tile_v1 80,126 134,80 c0
line fl_tile_v2 160,136 160,80 c0
line fl_tile_v3 240,126 186,80 c0
line fl_tile_h1 20,112 300,112 c0
line fl_tile_h2 50,102 270,102 c0
line fl_tile_h3 78,92 242,92 c0
line fl_tile_h4 98,85 222,85 c0
rect door_w_dark 0,34,52,84 0
poly door_w_frame 52,24 58,26 58,100 52,104 7
poly door_w_recess 0,34 52,24 52,104 0,118 8
rect door_w_interior 0,42,46,72 0
rect door_w_glow 10,54,18,32 8
poly door_e_recess 320,34 268,24 268,104 320,118 8
poly door_e_frame 268,24 262,26 262,100 268,104 7
rect door_e_interior 274,34,46,84 0
rect door_e_sign 263,48,4,8 10
poly bay_l1 62,27 106,34 106,78 62,98 0
line bay_l1_post 84,30 84,88 c7
rect bay_l1_base 62,86,44,12 8
poly bay_r1 258,27 214,34 214,78 258,98 0
line bay_r1_post 236,30 236,88 c7
rect bay_r1_base 214,86,44,12 8
dots bay_glint_l 70,44 71,45 92,50 93,51 c8
dots bay_glint_r 248,44 247,45 226,50 225,51 c8
line baseboard_l 58,99 114,80 c7
line baseboard_r 262,99 206,80 c7
rect lit_floor_patch1 138,81,44,6 15
rect lit_floor_patch2 142,94,36,6 15
rect lit_floor_patch3 146,108,28,4 15
line wall_trim_l 58,40 114,46 c7
line wall_trim_r 262,40 206,46 c7`,
    cycles: [],
    overlays: []
  },
  records_room: {
    version: 1,
    shot: "institution; a dim upland testing archive partitioned by wire mesh, tall grey {filing cabinet} row under harsh institutional tube light, doorway east; moves: nothing",
    draw: `rect ceil 0,0,320,32 8
rect wall 0,32,320,44 0
rect wall_mid 0,38,320,36 8
line wall_crease 0,38 320,38 c0
line wall_stripe 0,56 320,56 c7
rect tube_fix 120,6,80,4 0
rect tube_light 124,10,72,3 15
rect fl_band1 0,76,320,18 8
rect fl_band2 0,94,320,20 7
rect fl_band3 0,114,320,22 8
line fl_line1 0,94 320,94 c0
line fl_line2 0,114 320,114 c0
line fl_tile1 60,76 40,136 c0
line fl_tile2 130,76 110,136 c0
line fl_tile3 200,76 200,136 c0
line fl_tile4 260,76 280,136 c0
rect east_door_frame 274,36,38,78 0
rect east_door_exit 278,40,34,74 8
rect east_door_glint 278,40,2,74 7
rect exit_hall 284,48,28,66 7
line exit_hall_edge 284,48 284,114 c0
rect cab_far_body 50,42,34,60 8
rect cab_far_top 50,40,34,2 7
line cab_far_div1 50,54 84,54 c0
line cab_far_div2 50,68 84,68 c0
line cab_far_div3 50,82 84,82 c0
rect cab_far2_body 90,44,32,58 8
rect cab_far2_top 90,42,32,2 7
line cab_far2_div1 90,56 122,56 c0
line cab_far2_div2 90,70 122,70 c0
line cab_far2_div3 90,84 122,84 c0
rect wire_post_l 34,16,6,104 0
rect wire_post_r 246,16,6,104 0
rect wire_top 34,16,218,5 0
rect wire_mid 34,68,218,4 0
rect wire_bot 34,116,218,4 0
line mesh_h1 40,28 246,28 c8
line mesh_h2 40,40 246,40 c8
line mesh_h3 40,52 246,52 c8
line mesh_h4 40,80 246,80 c8
line mesh_h5 40,92 246,92 c8
line mesh_h6 40,104 246,104 c8
line mesh_v1 64,21 64,116 c8
line mesh_v2 88,21 88,116 c8
line mesh_v3 112,21 112,116 c8
line mesh_v4 136,21 136,116 c8
line mesh_v5 160,21 160,116 c8
line mesh_v6 184,21 184,116 c8
line mesh_v7 208,21 208,116 c8
line mesh_v8 232,21 232,116 c8
rect filing_cabinet 142,38,46,72 8 e0
rect filing_cabinet_top 142,36,46,3 7
line filing_cabinet_d1 144,54 186,54 c0
line filing_cabinet_d2 144,72 186,72 c0
line filing_cabinet_d3 144,90 186,90 c0
rect filing_cabinet_h1 162,45,6,2 15
rect filing_cabinet_h2 162,63,6,2 15
rect filing_cabinet_h3 162,81,6,2 15
rect filing_cabinet_h4 162,99,6,2 15
rect filing_cabinet_card1 150,44,6,4 7
rect filing_cabinet_card2 150,62,6,4 7
rect filing_cabinet_card3 150,80,6,4 7
rect filing_cabinet_card4 150,98,6,4 7
rect filing_cabinet_open 142,38,46,72 8 e0
rect filing_cabinet_open_top 142,36,46,3 7
line filing_cabinet_open_d1 144,54 186,54 c0
line filing_cabinet_open_d2 144,72 186,72 c0
line filing_cabinet_open_d3 144,90 186,90 c0
rect filing_cabinet_open_h1 162,45,6,2 15
rect filing_cabinet_open_h3 162,81,6,2 15
rect filing_cabinet_open_h4 162,99,6,2 15
rect filing_cabinet_open_card1 150,44,6,4 7
rect filing_cabinet_open_card3 150,80,6,4 7
rect filing_cabinet_open_card4 150,98,6,4 7
rect filing_cabinet_open_gap 144,56,42,15 0
poly filing_cabinet_open_drawer 140,64 184,64 182,78 138,78 7 e0
rect filing_cabinet_open_front 138,70,44,12 8 e0
rect filing_cabinet_open_dh 157,75,6,2 15
rect filing_cabinet_open_cards 144,60,34,7 15
line filing_cabinet_open_file1 150,61 150,65 c0
line filing_cabinet_open_file2 160,61 160,65 c0
line filing_cabinet_open_file3 170,61 170,65 c0
rect stool 202,86,20,24 0
rect stool_top 200,84,24,4 7
rect stool_leg_l 203,88,3,24 8
rect stool_leg_r 218,88,3,24 8
rect stool_brace 203,98,18,2 0
rect floor_spot 124,110,72,12 mix:7,15@0.5
line floor_spot_edge 120,122 200,122 c15
rect plant_bin 12,96,14,24 0
rect plant_rim 10,94,18,3 8
rect plant_leaf1 14,88,8,6 2
rect plant_leaf2 18,84,6,5 10
rect plant_leaf3 10,87,5,6 2`,
    cycles: [],
    overlays: [{ object: "brass_key", at: [204, 74] }]
  },
  infirmary: {
    version: 1,
    shot: "institution; stark upland academy infirmary with metal cot, white plaster walls, and a wall {medicine cabinet}; west doorway leads to {hallway}; moves: nothing.",
    draw: `rect bg 0,0,320,136 7
rect ceiling 0,0,320,24 8
line ceil_trim 0,24 320,24 c0
rect wall_far 0,25,320,62 15
line wall_joint 0,55 320,55 c7
rect wall_dado 0,72,320,15 7
line dado_top 0,72 320,72 c8
line dado_bot 0,87 320,87 c0
rect floor_band1 0,88,320,12 8
rect floor_band2 0,100,320,16 7
rect floor_band3 0,116,320,20 8
line tile_v1 40,88 30,136 c0
line tile_v2 90,88 80,136 c0
line tile_v3 150,88 145,136 c0
line tile_v4 210,88 215,136 c0
line tile_v5 270,88 280,136 c0
line tile_h1 0,100 320,100 c0
line tile_h2 0,116 320,116 c0
rect door_frame 16,34,36,66 8 e0
rect door_hole 20,38,28,62 0
rect door_light 20,86,28,14 8
line door_step 16,100 52,100 c7
rect stripe_green 0,68,320,4 2
rect stripe_accent 0,70,320,1 10
rect ceiling_lamp_base 140,20,40,4 0
rect ceiling_lamp_glow 142,24,36,3 15
poly cot_shadow 160,118 290,118 280,126 150,126 0
rect cot_leg_fl 162,94,3,28 0
rect cot_leg_bl 180,82,3,26 8
rect cot_leg_fr 278,94,3,28 0
rect cot_leg_br 292,82,3,26 8
rect cot_rail_back 180,84,114,3 8
rect cot_head_post 162,68,3,30 0
rect cot_head_cross1 162,70,20,3 0
rect cot_head_cross2 162,78,20,2 0
rect cot_foot_post 278,74,3,24 0
rect cot_foot_cross 278,76,16,3 0
rect cot_frame_side 162,94,118,4 0
rect cot_mat_base 165,90,114,6 7 e8
rect cot_sheet 164,88,88,6 15 e7
rect cot_pillow 166,84,20,7 15 e8
rect cot_blanket_fold 230,88,48,6 8
line cot_crease1 190,91 220,91 c7
line cot_crease2 236,91 270,91 c0
rect stand_shadow 130,114,24,6 0
rect stand_body 132,84,20,30 7 e0
rect stand_top 130,82,24,3 8 e0
rect stand_drawer 134,87,16,8 8 e0
rect stand_knob 141,90,2,2 15
rect stand_shelf 134,100,16,11 0
rect bottle 137,103,4,7 2
rect bottle_cap 138,101,2,2 15
rect tray 135,79,14,3 15 e8
rect medicine_cabinet 132,40,24,32 7 e0
rect medicine_cabinet_bevel 133,41,22,30 15
rect medicine_cabinet_mirror 135,43,18,26 7 e8
line medicine_cabinet_glare 137,45 149,65 c15
rect medicine_cabinet_handle 133,54,2,6 0
rect medicine_cabinet_open 132,40,24,32 0 e8
rect medicine_cabinet_open_shelf1 133,50,22,2 7
rect medicine_cabinet_open_shelf2 133,60,22,2 7
rect medicine_cabinet_open_tin 135,46,5,4 8
rect medicine_cabinet_open_btl 144,44,4,6 2
rect medicine_cabinet_open_box 135,54,6,6 15 e8
rect medicine_cabinet_open_pot 145,56,5,4 10
poly medicine_cabinet_open_door 132,40 116,36 116,70 132,72 7 e0
rect medicine_cabinet_open_glare 118,44,10,20 mix:15,7@0.5
rect cross_v 238,42,6,18 8
rect cross_h 232,48,18,6 8`,
    cycles: [],
    overlays: [{ object: "smelling_salts", at: [140, 74] }]
  },
  atrium: {
    version: 1,
    shot: "institution; vaulted glass atrium with north {locked grate} and tired {tired proctor}; {locked grate} shut; moves: sand scours the glass roof",
    draw: `rect sky_base 0,0,320,136 8
rect wall_back 0,38,320,54 7
rect arch_ceiling 0,0,320,38 8
poly vault_glass_l 20,0 60,0 40,36 10,36 7
poly vault_glass_c 120,0 200,0 180,36 140,36 7
poly vault_glass_r 260,0 300,0 310,36 280,36 7
line rib_1 20,0 10,36 c0
line rib_2 60,0 40,36 c0
line rib_3 120,0 140,36 c0
line rib_4 200,0 180,36 c0
line rib_5 260,0 280,36 c0
line rib_6 300,0 310,36 c0
rect cornice 0,36,320,3 0
rect cornice_lip 0,39,320,2 15
rect floor_band3 0,90,320,12 8
rect floor_band2 0,102,320,16 7
rect floor_band1 0,118,320,18 8
line floor_line1 0,90 320,90 c0
line floor_line2 0,102 320,102 c0
line floor_line3 0,118 320,118 c0
line tile_1 40,90 20,136 c0
line tile_2 90,90 70,136 c0
line tile_3 140,90 130,136 c0
line tile_4 180,90 190,136 c0
line tile_5 230,90 250,136 c0
line tile_6 280,90 300,136 c0
rect arch_west 0,46,36,56 0
rect arch_west_in 0,48,32,54 8
rect arch_east 284,46,36,56 0
rect arch_east_in 288,48,32,54 8
rect locked_grate_open_arch 116,42,88,58 0
rect locked_grate_open_bg 122,46,76,54 8
line locked_grate_open_rail 122,46 122,100 c7
rect locked_grate_arch 116,42,88,58 0
rect locked_grate_bg 122,46,76,54 8
rect locked_grate_frame 124,48,72,52 0
rect locked_grate_in 126,50,68,50 8
line locked_grate_b1 134,50 134,100 c0
line locked_grate_b2 142,50 142,100 c0
line locked_grate_b3 150,50 150,100 c0
line locked_grate_b4 158,50 158,100 c0
line locked_grate_b5 166,50 166,100 c0
line locked_grate_b6 174,50 174,100 c0
line locked_grate_b7 182,50 182,100 c0
line locked_grate_b8 190,50 190,100 c0
line locked_grate_cross1 126,62 194,62 c0
line locked_grate_cross2 126,76 194,76 c0
line locked_grate_cross3 126,90 194,90 c0
rect locked_grate_padlock 157,74,6,7 15 e0
line pilaster_l 112,40 112,92 c0
line pilaster_r 206,40 206,92 c0
rect sand_grit_1 130,8,30,12 mix:8,7@0.5
rect sand_grit_2 160,16,26,10 mix:8,7@0.5
rect planter 54,80,20,20 0
rect planter_face 56,82,16,18 8
rect shrub_base 52,68,24,14 2
ellipse shrub_top 64,66,10,8 10
rect bench 228,84,38,16 0
rect bench_top 230,82,34,4 7
rect bench_leg1 232,86,4,14 0
rect bench_leg2 260,86,4,14 0
rect tired_proctor_torso 242,70,14,16 0
poly tired_proctor_head 246,60 252,60 250,68 244,68 8
rect tired_proctor_legs 240,86,16,8 0
line tired_proctor_arm 252,74 258,82 c0
rect lamp_bracket 108,54,4,4 0
rect lamp_light 106,58,6,8 15
rect lamp_bracket_r 208,54,4,4 0
rect lamp_light_r 208,58,6,8 15`,
    cycles: [],
    overlays: [{ object: "iron_key", at: [76, 108] }]
  },
  library: {
    version: 1,
    shot: "institution; library reference stacks out of the wind; {stacks} flanking aisles, {archway} east, {passageway} west; moves: nothing",
    draw: `rect bg 0,0,320,136 0
rect wall_far 50,18,220,70 8
rect wall_shadow 50,18,220,10 0
line wall_trim 50,28 270,28 c8
rect floor_band3 50,88,220,12 8
rect floor_band2 30,100,260,16 7
rect floor_band1 0,116,320,20 8
line floor_seam1 0,116 320,116 c0
line floor_seam2 30,100 290,100 c0
line floor_seam3 50,88 270,88 c0
poly floor_persp_l 100,88 40,136 43,136 103,88 0
poly floor_persp_r 220,88 280,136 277,136 217,88 0
rect ceiling_fixture 130,18,60,6 7
rect ceiling_tube 134,20,52,2 15
rect light_pool 120,88,80,12 7
rect light_pool2 108,100,104,16 15
rect light_pool3 96,116,128,20 7
rect stack_l_back 60,34,36,54 0
rect stack_l_side 96,32,10,58 8
line stack_l_lines 96,32 96,90 c0
rect shelf_l1 62,38,34,2 7
rect shelf_l2 62,48,34,2 7
rect shelf_l3 62,58,34,2 7
rect shelf_l4 62,68,34,2 7
rect shelf_l5 62,78,34,2 7
rect dust_l 61,35,36,3 7
rect stack_r_back 224,34,36,54 0
rect stack_r_side 214,32,10,58 8
line stack_r_lines 224,32 224,90 c0
rect shelf_r1 224,38,34,2 7
rect shelf_r2 224,48,34,2 7
rect shelf_r3 224,58,34,2 7
rect shelf_r4 224,68,34,2 7
rect shelf_r5 224,78,34,2 7
rect dust_r 223,35,36,3 7
rect books_l1_1 63,40,6,8 8
rect books_l1_2 70,41,8,7 7
rect books_l1_3 80,40,5,8 2
rect books_l1_4 87,42,7,6 8
rect books_l2_1 64,51,10,7 7
rect books_l2_2 76,50,6,8 8
rect books_l2_3 84,52,8,6 7
rect books_l3_1 63,61,8,7 2
rect books_l3_2 73,60,12,8 8
rect books_l3_3 87,62,7,6 7
rect books_l4_1 64,71,14,7 7
rect books_l4_2 80,70,10,8 8
rect books_l5_1 63,81,7,7 8
rect books_l5_2 72,80,8,8 7
rect books_l5_3 82,82,10,6 2
rect books_r1_1 226,40,8,8 7
rect books_r1_2 236,41,6,7 8
rect books_r1_3 244,40,10,8 7
rect books_r2_1 226,51,12,7 8
rect books_r2_2 240,50,8,8 2
rect books_r2_3 250,52,6,6 7
rect books_r3_1 226,62,7,6 7
rect books_r3_2 235,60,9,8 8
rect books_r3_3 246,61,8,7 8
rect books_r4_1 226,71,11,7 8
rect books_r4_2 239,70,7,8 7
rect books_r4_3 248,72,8,6 2
rect books_r5_1 226,80,9,8 7
rect books_r5_2 237,81,12,7 8
rect books_r5_3 251,82,5,6 7
rect archway 278,38,32,54 0
poly arch_top 278,38 294,26 310,38 0
rect arch_reveal 274,38,4,54 7
poly arch_reveal_top 274,38 290,26 294,26 278,38 15
rect passageway 8,50,34,44 0
rect pass_frame_r 42,48,4,46 7
rect pass_frame_top 8,46,38,4 8
rect foreground_stack_l 0,16,24,120 0
rect fg_stack_l_shelf 0,56,22,4 8
rect fg_stack_l_shelf2 0,92,22,4 8
line fg_edge_l 24,16 24,136 c8
rect foreground_stack_r 296,16,24,120 0
rect fg_stack_r_shelf 298,56,22,4 8
rect fg_stack_r_shelf2 298,92,22,4 8
line fg_edge_r 296,16 296,136 c8
rect table_body 138,76,44,14 8
rect table_top 134,74,52,3 7
rect table_leg_l 138,90,4,14 0
rect table_leg_r 178,90,4,14 0
rect chair_l 122,80,10,18 0
rect chair_seat_l 122,84,12,2 7
rect chair_r 188,80,10,18 0
rect chair_seat_r 186,84,12,2 7
rect open_folio 150,71,18,3 15
rect folio_cover 149,73,20,2 8
line table_shadow 134,104 186,104 c0`,
    cycles: [],
    overlays: []
  },
  reading_nook: {
    version: 1,
    shot: "lamplight; low study nook with {armchairs}, low {tables}, tall stacks of records, and a {dusty ledger}; moves: nothing",
    draw: `rect bg 0,0,320,136 0
rect wall_back 0,0,320,80 6
rect wall_panel_1 10,8,60,68 0
rect wall_panel_1_in 12,10,56,64 6
rect wall_panel_2 76,8,60,68 0
rect wall_panel_2_in 78,10,56,64 6
rect wall_panel_3 142,8,60,68 0
rect wall_panel_3_in 144,10,56,64 6
rect arch_east 230,12,80,72 0
poly arch_top 230,28 270,12 310,28 310,84 230,84 0
rect arch_inner 238,24,64,60 8
line passage_lines 246,30 246,84 c0
line passage_lines_2 260,30 260,84 c0
rect floor_band_3 0,80,320,14 6
rect floor_band_2 0,94,320,18 4
rect floor_band_1 0,112,320,24 0
rect rug 30,88,200,44 4
rect rug_border 34,92,192,36 6
rect rug_inner 38,96,184,28 4
line rug_pat 48,110 216,110 c14
rect shelf_back 15,18,48,60 0
rect shelf_wood_1 17,34,44,3 6
rect shelf_wood_2 17,52,44,3 6
rect shelf_wood_3 17,70,44,3 6
rect books_top 18,22,42,12 4
rect book_s1 22,22,3,12 14
rect book_s2 30,22,4,12 6
rect book_s3 42,22,5,12 0
rect books_mid 18,37,42,15 6
rect book_m1 20,37,5,15 4
rect book_m2 34,37,6,15 14
rect book_m3 48,37,4,15 0
rect books_bot 18,55,42,15 4
rect book_b1 25,55,6,15 14
rect book_b2 38,55,4,15 6
rect records_stack_base 68,54,28,26 0
rect record_1 69,72,26,7 6
rect record_2 71,65,24,7 4
rect record_3 70,59,25,6 14
rect record_4 72,54,22,5 6
rect lamp_bracket 136,36,12,4 0
rect lamp_base 144,34,4,12 0
poly lamp_shade 140,26 152,26 156,36 136,36 14
rect lamp_light_glow 138,36,16,10 mix:14,6@0.5
rect light_pool_wall 125,46,42,34 mix:14,6@0.5
rect light_pool_floor 120,84,64,36 mix:14,4@0.5
poly chair_l_back 82,56 112,56 116,92 78,92 0
rect chair_l_cushion 80,60,34,28 6
rect chair_l_seat 76,82,42,12 6
rect chair_l_arm_l 72,74,8,18 0
rect chair_l_arm_r 114,74,8,18 0
rect chair_l_base 78,94,38,8 0
line chair_l_leg1 78,102 78,110 c0
line chair_l_leg2 114,102 114,110 c0
poly chair_r_back 178,56 208,56 212,92 174,92 0
rect chair_r_cushion 180,60,34,28 6
rect chair_r_seat 176,82,42,12 6
rect chair_r_arm_l 172,74,8,18 0
rect chair_r_arm_r 214,74,8,18 0
rect chair_r_base 178,94,38,8 0
line chair_r_leg1 178,102 178,110 c0
line chair_r_leg2 214,102 214,110 c0
rect table_top 128,88,38,8 6
rect table_rim 128,94,38,3 0
line table_leg1 132,96 132,112 c0
line table_leg2 162,96 162,112 c0
line table_leg3 136,96 136,108 c0
line table_leg4 158,96 158,108 c0
rect dusty_ledger 138,84,18,5 7
line dusty_ledger_spine 138,84 138,88 c0
rect dusty_ledger_top 139,84,16,3 14
dots dust_specks 141,85 145,86 150,85 c7`,
    cycles: [],
    overlays: []
  },
  canteen: {
    version: 1,
    shot: "lamplight; dining hall with wooden trestles, stone pillars, arched exits west and east, and a glowing cast-iron {stove} warming the north wall; moves: embers",
    draw: `rect back_wall 0,0,320,80 8
rect wall_lower 0,40,320,40 0
rect stone_band 0,38,320,4 6
line wall_lines 0,16 320,16 c0
line wall_lines_2 0,28 320,28 c0
line wall_lines_3 0,55 320,55 c8
line wall_lines_4 0,68 320,68 c8
poly arch_w 0,20 36,20 44,45 44,90 0,90 0 e6
poly arch_e 276,45 284,20 320,20 320,90 276,90 0 e6
poly arch_w_inner 0,26 30,26 38,48 38,90 0,90 8
poly arch_e_inner 282,48 290,26 320,26 320,90 282,90 0
rect floor_band_1 0,78,320,14 0
rect floor_band_2 0,92,320,16 6
rect floor_band_3 0,108,320,28 8
line floor_joint_1 0,92 320,92 c0
line floor_joint_2 0,108 320,108 c6
line flag_1 40,78 30,92 c8
line flag_2 90,78 82,92 c8
line flag_3 160,78 160,92 c8
line flag_4 230,78 238,92 c8
line flag_5 280,78 290,92 c8
line flag_6 60,92 48,108 c0
line flag_7 120,92 112,108 c0
line flag_8 200,92 208,108 c0
line flag_9 260,92 272,108 c0
line flag_10 80,108 65,136 c6
line flag_11 160,108 160,136 c6
line flag_12 240,108 255,136 c6
rect pillar_w 48,0,20,85 8 e0
rect pillar_w_hilight 49,0,4,85 7
rect pillar_w_base 46,78,24,10 6 e0
rect pillar_e 252,0,20,85 8 e0
rect pillar_e_shade 268,0,4,85 0
rect pillar_e_base 250,78,24,10 6 e0
rect stove_pipe 156,0,8,46 0
rect stove_pipe_rim 154,20,12,3 8
rect canteen_stove 144,46,32,38 0
rect canteen_stove_top 142,43,36,4 8 e0
rect canteen_stove_belly 146,50,28,26 0
rect canteen_stove_door 148,54,24,18 8 e0
rect canteen_stove_grate 151,57,18,12 4
rect canteen_stove_glow 153,59,14,8 14
rect canteen_stove_embers 154,61,12,4 12
poly canteen_stove_leg_l 146,84 144,90 148,90 149,84 0
poly canteen_stove_leg_r 171,84 172,90 176,90 174,84 0
rect stove_hearth 140,88,40,4 6 e0
ellipse stove_light_pool 160,93,26,5 14
poly table_mid_top 98,72 222,72 230,80 90,80 6 e0
rect table_mid_edge 90,80,140,4 0
poly table_mid_leg_1 104,84 102,102 106,102 108,84 0
poly table_mid_leg_2 120,84 122,102 118,102 116,84 0
poly table_mid_leg_3 200,84 198,102 202,102 204,84 0
poly table_mid_leg_4 216,84 218,102 214,102 212,84 0
rect bench_mid 84,85,152,4 6 e0
line bench_leg_1 94,89 94,99 c0
line bench_leg_2 140,89 140,99 c0
line bench_leg_3 180,89 180,99 c0
line bench_leg_4 226,89 226,99 c0
poly table_fore_top 60,102 260,102 274,118 46,118 6 e0
rect table_fore_edge 46,118,228,6 0
line plank_1 46,118 274,118 c14
line plank_seam 53,110 267,110 c0
poly table_fore_leg_l1 70,124 64,136 70,136 75,124 0
poly table_fore_leg_l2 92,124 98,136 92,136 87,124 0
poly table_fore_leg_r1 228,124 222,136 228,136 233,124 0
poly table_fore_leg_r2 250,124 256,136 250,136 245,124 0
line table_brace_l 71,130 91,130 c0
line table_brace_r 229,130 249,130 c0
poly bench_fore 36,126 284,126 284,131 36,131 6 e0
line bench_edge 36,126 284,126 c14
rect bench_front 36,131,248,3 0
line bench_f_leg_1 50,134 50,136 c0
line bench_f_leg_2 110,134 110,136 c0
line bench_f_leg_3 210,134 210,136 c0
line bench_f_leg_4 270,134 270,136 c0`,
    cycles: [
      {
        name: "fire_flicker",
        areas: ["canteen_stove_glow", "stove_light_pool"],
        colors: [14, 6],
        style: "flicker",
        ms: [500, 1500]
      },
      { name: "ember_glow", areas: ["canteen_stove_embers"], colors: [12, 4], style: "pingpong", ms: 400 }
    ],
    overlays: [{ object: "brewed_tea", at: [152, 104] }]
  },
  pantry: {
    version: 1,
    shot: "institution; dimly lit academy pantry lined with {shelves}, {tins}, and rear iron {cisterns}; doorway west; moves: nothing.",
    draw: `rect backwall 0,0,320,86 8
rect floor_band1 0,86,320,16 8
rect floor_band2 0,102,320,18 0
rect floor_band3 0,120,320,16 8
line floor_seam1 0,86 320,86 c0
line floor_seam2 0,102 320,102 c0
line floor_seam3 0,120 320,120 c0
line mortar1 80,18 240,18 c0
line mortar2 80,36 240,36 c0
line mortar3 80,54 240,54 c0
line mortar4 80,72 240,72 c0
line vert1 120,0 120,18 c0
line vert2 180,0 180,18 c0
line vert3 95,18 95,36 c0
line vert4 150,18 150,36 c0
line vert5 210,18 210,36 c0
line vert6 130,36 130,54 c0
line vert7 190,36 190,54 c0
line vert8 110,54 110,72 c0
line vert9 170,54 170,72 c0
rect arch_w_shade 16,18,42,94 0
poly arch_w_inner 20,22 52,22 52,110 20,110 8
rect door_light_canteen 24,26,24,80 7
rect canteen_glow 28,30,16,72 mix:7,15@0.5
rect frame_l 18,20,4,92 0
rect frame_t 18,18,38,4 0
rect frame_r 52,20,4,92 0
rect cistern_l_shadow 98,46,44,48 0
rect cistern_l_body 96,44,40,48 8 e0
ellipse cistern_l_top 116,44,20,6 7 e0
line cistern_l_rib1 96,60 136,60 c0
line cistern_l_rib2 96,76 136,76 c0
line cistern_l_hi 102,48 102,90 c7
rect cistern_r_shadow 162,40,52,54 0
rect cistern_r_body 160,38,48,54 8 e0
ellipse cistern_r_top 184,38,24,7 7 e0
line cistern_r_rib1 160,56 208,56 c0
line cistern_r_rib2 160,74 208,74 c0
line cistern_r_hi 168,44 168,90 c7
rect pipe_v 148,10,6,76 0
rect pipe_v_core 149,10,4,76 7
line pipe_joint1 148,30 154,30 c0
line pipe_joint2 148,60 154,60 c0
rect pipe_h 116,24,68,5 0
rect pipe_h_core 116,25,68,3 7
rect shelf_r_upright1 230,12,6,112 0
rect shelf_r_upright2 300,12,6,112 0
rect shelf_r_board1 226,32,84,4 7 e0
rect shelf_r_board2 226,56,84,4 7 e0
rect shelf_r_board3 226,80,84,4 7 e0
rect shelf_r_board4 226,104,84,4 7 e0
rect tin_a1 238,20,12,12 7 e0
rect tin_a2 254,18,14,14 8 e0
rect tin_a3 272,21,10,11 7 e0
rect jar_a1 286,18,10,14 15 e0
rect tin_b1 236,44,14,12 8 e0
rect tin_b2 252,43,14,13 7 e0
rect tin_b3 268,46,12,10 8 e0
rect jar_b1 284,42,12,14 15 e0
rect jar_b2 298,44,10,12 7 e0
rect tin_c1 234,68,16,12 7 e0
rect tin_c2 252,66,16,14 8 e0
rect jar_c1 272,67,12,13 15 e0
rect jar_c2 288,67,11,13 15 e0
rect box_d1 236,88,22,16 8 e0
rect box_d2 262,86,26,18 7 e0
rect tin_d1 292,90,12,14 8 e0
rect lamp_bracket 148,0,4,14 0
rect lamp_hood 144,14,12,4 0
rect lamp_bulb 147,18,6,4 15
poly floor_light 130,86 170,86 195,136 105,136 7
line floor_tile1 120,86 90,136 c0
line floor_tile2 150,86 150,136 c0
line floor_tile3 180,86 210,136 c0
rect side_rack_l 0,36,16,84 8 e0
rect side_rack_board1 0,58,16,3 7 e0
rect side_rack_board2 0,82,16,3 7 e0
rect side_tin1 2,46,10,12 7 e0
rect side_tin2 2,70,11,12 8 e0
rect side_tin3 2,94,12,10 7 e0`,
    cycles: [],
    overlays: [{ object: "tea_tin", at: [238, 68] }]
  },
  stairwell: {
    version: 1,
    shot: "institution: the central utility {shaft} rising into shadow with concrete {stairs} winding up and around it, iron {handrail}, moves: nothing",
    draw: `rect bg 0,0,320,136 0
rect wall_back 40,0,240,136 8
rect wall_left 0,0,40,136 0
rect wall_right 280,0,40,136 0
line seam_l 40,0 40,136 c0
line seam_r 280,0 280,136 c0
rect block_b1 42,12,50,14 7 e8
rect block_b2 96,8,54,16 7 e8
rect block_b3 154,14,48,14 7 e8
rect block_b4 206,10,52,16 7 e8
rect block_b5 44,40,56,16 7 e8
rect block_b6 210,38,58,18 7 e8
rect block_b7 48,70,52,18 7 e8
rect block_b8 214,72,50,16 7 e8
rect shaft_back 120,0,80,136 0
rect shaft_pipe_l 132,0,8,136 8
rect shaft_pipe_l_hi 134,0,2,136 7
rect shaft_pipe_r 178,0,12,136 8
rect shaft_pipe_r_hi 182,0,3,136 7
rect cable_1 150,0,2,136 2
rect cable_2 162,0,3,136 0
rect cable_3 168,0,2,136 8
poly step_high_t 100,20 220,16 218,22 102,26 7
poly step_high_f 102,26 218,22 218,28 102,32 8
poly step_mid_t 90,44 230,38 226,46 88,52 7
poly step_mid_f 88,52 226,46 224,54 86,60 8
rect beam_vert_l 112,0,6,136 0
rect beam_vert_r 202,0,6,136 0
poly step_low_t 64,74 254,64 250,76 60,86 7
poly step_low_f 60,86 250,76 246,88 56,98 8
poly step_bottom_t 40,102 280,90 274,106 34,118 7
poly step_bottom_f 34,118 274,106 270,126 30,136 8
poly step_front_t 20,124 298,110 294,136 12,136 7
line crack_1 72,106 88,104 c0
line crack_2 180,96 196,95 c0
line crack_3 124,78 140,77 c0
line handrail_post_1 48,112 48,84 c0
line handrail_post_2 98,98 98,70 c0
line handrail_post_3 150,86 150,58 c0
line handrail_post_4 210,74 210,48 c0
line handrail_post_5 264,62 264,36 c0
line handrail_top 44,88 268,36 c0
line handrail_mid 44,98 268,46 c0
line handrail_edge 44,87 268,35 c8
rect shaft_brace_1 112,32,96,4 0
rect shaft_brace_2 112,68,96,4 0
rect shaft_brace_3 112,104,96,4 0
rect bulk_lamp 152,4,16,6 15
rect bulk_guard 154,6,12,4 8
poly arch_shadow_l 0,0 42,0 34,136 0,136 0
poly arch_shadow_r 320,0 278,0 286,136 320,136 0
line rail_grime_1 110,72 130,68 c8
line rail_grime_2 180,56 195,53 c8`,
    cycles: [],
    overlays: []
  },
  clock_landing: {
    version: 1,
    shot: "institution; a tall institutional landing where the massive brass {clock mechanism} stands ticking behind dark iron framing, facing north towards the testing hall; exits {west} to archive and {east} to proctor's office, with stairs {down}; moves: clock escapement twinkle",
    draw: `rect bg 0,0,320,136 8
rect wall_far 40,0,240,86 7
rect arch_north 128,18,64,68 0
rect arch_north_back 132,24,56,62 8
rect arch_north_floor 132,82,56,4 7
line arch_lintel 126,16 194,16 c0
rect wall_strip_l 0,0,48,136 8
rect wall_strip_r 272,0,48,136 8
poly arch_west 0,16 40,28 40,110 0,128 0
rect arch_west_in 0,26,34,80 8
poly arch_east 280,28 320,16 320,128 280,110 0
rect arch_east_in 286,26,34,80 8
rect floor_band_0 40,86,240,12 8
rect floor_band_1 0,98,320,16 7
rect floor_band_2 0,114,320,22 8
line floor_line_1 0,98 320,98 c0
line floor_line_2 0,114 320,114 c0
line tile_v1 60,98 50,114 c0
line tile_v2 110,98 104,114 c0
line tile_v3 160,98 160,114 c0
line tile_v4 210,98 216,114 c0
line tile_v5 260,98 270,114 c0
line tile_v6 80,114 70,136 c0
line tile_v7 160,114 160,136 c0
line tile_v8 240,114 250,136 c0
rect stair_well 120,118,80,18 0
rect stair_step1 126,122,68,3 7
rect stair_step2 130,127,60,3 7
rect stair_step3 134,132,52,4 8
line stair_edge 120,118 200,118 c15
rect rail_l 118,102,3,20 0
rect rail_r 199,102,3,20 0
line rail_bar 118,102 202,102 c7
rect clock_mechanism_shadow 114,84,92,6 0
rect clock_mechanism_base 118,74,84,12 0
rect clock_mechanism_plinth 122,76,76,8 8
line clock_mechanism_base_top 118,74 202,74 c7
rect clock_mechanism_frame 126,8,68,66 0
rect clock_mechanism_glass 130,12,60,58 mix:7,8@0.5
line clock_mechanism_frame_l 130,12 130,70 c7
line clock_mechanism_frame_r 189,12 189,70 c7
line clock_mechanism_frame_t 130,12 189,12 c7
rect clock_mechanism_iron_mid 158,12,4,58 0
ellipse clock_mechanism_dial 160,28,18,18 7
ellipse clock_mechanism_dial_inner 160,28,15,15 15
line clock_mechanism_hand_h 160,28 160,18 c0
line clock_mechanism_hand_m 160,28 168,28 c0
ellipse clock_mechanism_gear_l 146,50,12,12 8
ellipse clock_mechanism_gear_l_core 146,50,8,8 7
ellipse clock_mechanism_gear_r 174,52,11,11 8
ellipse clock_mechanism_gear_r_core 174,52,7,7 7
rect clock_mechanism_shaft 158,38,4,26 0
rect clock_mechanism_escapement 156,46,8,5 15
rect clock_mechanism_glint1 144,48,3,3 15
rect clock_mechanism_glint2 173,50,3,3 15
line clock_mechanism_pendulum 160,60 160,78 c0
ellipse clock_mechanism_bob 160,78,6,6 7
ellipse clock_mechanism_bob_core 160,78,4,4 15
rect wall_lamp_l 84,36,6,10 0
rect wall_lamp_l_glass 85,38,4,6 15
rect wall_lamp_r 230,36,6,10 0
rect wall_lamp_r_glass 231,38,4,6 15
line ceiling_edge 40,6 280,6 c0
rect ceiling_beam_l 76,0,8,86 8
rect ceiling_beam_r 236,0,8,86 8
line crack_l 94,54 98,62 c8
line crack_r 220,50 216,58 c8`,
    cycles: [
      {
        name: "escapement_glint",
        areas: ["clock_mechanism_glint1", "clock_mechanism_glint2"],
        colors: [15, 7],
        style: "pingpong",
        ms: 400
      }
    ],
    overlays: [{ object: "copper_key", at: [100, 94] }]
  },
  archive: {
    version: 1,
    shot: "institution: high wooden archive racks towering overhead with tied examination folios, a dim ceiling strip light, doorway {east} opening out to the clock landing; moves: nothing",
    draw: `rect back_wall 0,0,320,136 8
rect ceiling 0,0,320,24 0
rect ceil_band 0,22,320,4 8
rect strip_fixture 90,8,140,4 7 e0
rect strip_light 92,10,136,2 15
rect floor_band1 0,110,320,26 8
rect floor_band2 0,118,320,18 7
rect floor_band3 0,128,320,8 0
line floor_seam1 0,118 320,118 c8
line floor_seam2 0,128 320,128 c8
rect door_arch 246,30,52,86 0
rect door_frame_inner 248,32,48,84 8
rect door_recess 252,36,40,80 0
rect door_floor 252,112,40,4 7
line door_trim 246,30 298,30 c7
line door_trim_r 298,30 298,116 c7
rect door_cast_shadow 236,116,20,12 0
rect rack_l_back 10,24,80,94 0
rect rack_l_up_l 10,24,8,94 8
rect rack_l_up_r 82,24,8,94 8
rect rack_l_shelf1 18,38,64,4 7 e0
rect rack_l_shelf2 18,58,64,4 7 e0
rect rack_l_shelf3 18,78,64,4 7 e0
rect rack_l_shelf4 18,98,64,4 7 e0
rect rack_l_base 10,116,80,4 0
rect folios_l1 20,28,58,10 7
rect folio_l1_div1 32,28,3,10 8
rect folio_l1_div2 48,28,3,10 0
rect folio_l1_div3 62,28,4,10 8
line folios_l1_band 20,33 78,33 c0
rect folios_l2 20,44,60,14 8
rect folios_l2_chunk 36,44,32,14 7
line folios_l2_seam1 28,44 28,58 c0
line folios_l2_seam2 46,44 46,58 c0
line folios_l2_seam3 60,44 60,58 c0
line folios_l2_band 20,51 80,51 c0
rect folios_l3 18,64,62,14 7
rect folio_l3_dark 28,64,12,14 8
rect folio_l3_dark2 54,64,16,14 8
line folios_l3_line 18,71 80,71 c0
rect folios_l4 18,84,62,14 8
rect folios_l4_hi 34,84,20,14 7
line folios_l4_mark 22,84 22,98 c0
line folios_l4_mark2 58,84 58,98 c0
line folios_l4_band 18,91 80,91 c0
rect folios_l5 20,104,60,12 7
line folios_l5_div1 38,104 38,116 c8
line folios_l5_div2 52,104 52,116 c0
line folios_l5_div3 66,104 66,116 c8
line folios_l5_band 20,110 80,110 c0
rect rack_c_back 104,18,126,102 0
rect rack_c_top 100,18,134,5 7 e0
rect rack_c_post1 100,23,8,97 8 e0
rect rack_c_post2 162,23,8,97 8 e0
rect rack_c_post3 226,23,8,97 8 e0
rect rack_c_shelf1 108,40,118,4 7 e0
rect rack_c_shelf2 108,62,118,4 7 e0
rect rack_c_shelf3 108,84,118,4 7 e0
rect rack_c_shelf4 108,104,118,4 7 e0
rect rack_c_base 100,120,134,4 0
rect folios_c1_a 108,25,54,15 7
rect folios_c1_b 170,25,56,15 8
line folios_c1_div1 120,25 120,40 c0
line folios_c1_div2 136,25 136,40 c8
line folios_c1_div3 148,25 148,40 c0
line folios_c1_div4 184,25 184,40 c7
line folios_c1_div5 202,25 202,40 c0
line folios_c1_band 108,32 226,32 c0
rect folios_c2_a 108,46,54,16 8
rect folios_c2_b 170,46,56,16 7
line folios_c2_div1 126,46 126,62 c7
line folios_c2_div2 142,46 142,62 c0
line folios_c2_div3 186,46 186,62 c8
line folios_c2_div4 206,46 206,62 c0
line folios_c2_band 108,54 226,54 c0
rect folios_c3_a 108,68,54,16 7
rect folios_c3_b 170,68,56,16 8
line folios_c3_div1 116,68 116,84 c0
line folios_c3_div2 132,68 132,84 c8
line folios_c3_div3 150,68 150,84 c0
line folios_c3_div4 180,68 180,84 c0
line folios_c3_div5 198,68 198,84 c7
line folios_c3_div6 214,68 214,84 c0
line folios_c3_band 108,76 226,76 c0
rect folios_c4_a 108,90,54,14 8
rect folios_c4_b 170,90,56,14 7
line folios_c4_div1 124,90 124,104 c7
line folios_c4_div2 144,90 144,104 c0
line folios_c4_div3 188,90 188,104 c8
line folios_c4_div4 208,90 208,104 c0
line folios_c4_band 108,97 226,97 c0
rect folios_c5_a 108,110,54,10 7
rect folios_c5_b 170,110,56,10 8
line folios_c5_div1 130,110 130,120 c0
line folios_c5_div2 195,110 195,120 c7
line folios_c5_band 108,115 226,115 c0
rect tie_tag1 138,52,3,5 15
rect tie_tag2 196,74,3,5 15
rect tie_tag3 44,70,3,4 15
rect loose_folio 134,124,16,3 15 e0
line loose_folio_seam 142,124 142,127 c8
rect rack_shadow 100,124,134,4 0
rect step_ladder 0,72,14,56 8
line ladder_rung1 0,84 14,84 c7
line ladder_rung2 0,98 14,98 c7
line ladder_rung3 0,112 14,112 c7
line ladder_rail 12,72 12,128 c0
rect aisle_tag 162,19,8,3 2`,
    cycles: [],
    overlays: []
  },
  proctor_office: {
    version: 1,
    shot: "lamplight; proctor desk in an austere upland office; {proctor desk}, shuttered {window}, {wall maps}, and heavy {door} leading west; moves: nothing",
    draw: `rect backwall 0,0,320,88 8
rect floor_band3 0,88,320,12 6
rect floor_band2 0,100,320,16 6
rect floor_band1 0,116,320,20 0
line floor_seam1 0,88 320,88 c0
line floor_seam2 0,100 320,100 c0
line floor_seam3 0,116 320,116 c0
line floor_board1 45,88 35,136 c0
line floor_board2 105,88 95,136 c0
line floor_board3 160,88 150,136 c0
line floor_board4 220,88 210,136 c0
line floor_board5 280,88 270,136 c0
rect wainscot 0,72,320,16 6
line wainscot_top 0,72 320,72 c0
line wainscot_panel1 10,74 40,86 c0
line wainscot_panel2 60,74 90,86 c0
line wainscot_panel3 230,74 260,86 c0
line wainscot_panel4 275,74 305,86 c0
rect door_frame 8,16,36,72 0
rect door 10,18,32,70 6
rect door_inlay1 14,22,24,28 0
rect door_panel1 16,24,20,24 6
rect door_inlay2 14,54,24,30 0
rect door_panel2 16,56,20,26 6
rect door_handle 36,52,4,4 14
rect door_shadow 44,18,4,70 0
rect map_frame 60,18,52,40 0
rect wall_maps 62,20,48,36 14
poly map_contour1 66,28 78,24 90,30 84,38 70,36 6
poly map_contour2 85,42 98,36 104,44 94,50 6
line map_grid1 62,32 110,32 c8
line map_grid2 62,44 110,44 c8
line map_grid3 76,20 76,56 c8
line map_grid4 96,20 96,56 c8
rect win_arch 210,10,50,60 0
rect window 212,12,46,56 6
rect win_shut_l 214,14,20,52 6 e0
rect win_shut_r 236,14,20,52 6 e0
line win_slat1 216,20 232,20 c0
line win_slat2 216,28 232,28 c0
line win_slat3 216,36 232,36 c0
line win_slat4 216,44 232,44 c0
line win_slat5 216,52 232,52 c0
line win_slat6 216,60 232,60 c0
line win_slatr1 238,20 254,20 c0
line win_slatr2 238,28 254,28 c0
line win_slatr3 238,36 254,36 c0
line win_slatr4 238,44 254,44 c0
line win_slatr5 238,52 254,52 c0
line win_slatr6 238,60 254,60 c0
rect win_bar 233,12,3,56 0
rect desk_shadow 120,116,94,14 0
rect proctor_desk_leg_l 128,88,12,32 0
rect proctor_desk_leg_r 194,88,12,32 0
rect proctor_desk_modesty 140,88,54,20 6 e0
rect proctor_desk_top 122,76,90,8 14
rect proctor_desk_rim 120,84,94,4 6
rect proctor_desk 132,88,70,16 6 e0
rect proctor_desk_knob 164,95,6,3 14
rect lamp_base 130,72,10,4 0
rect lamp_stem 134,64,2,8 0
poly lamp_shade 127,64 143,64 139,56 131,56 4
rect lamp_glow 133,63,4,2 14
rect proctor_desk_open_leg_l 128,88,12,32 0
rect proctor_desk_open_leg_r 194,88,12,32 0
rect proctor_desk_open_modesty 140,88,54,20 6 e0
rect proctor_desk_open_top 122,76,90,8 14
rect proctor_desk_open_rim 120,84,94,4 6
rect proctor_desk_open_cavity 132,88,70,16 0
rect proctor_desk_open 134,94,66,16 6 e0
rect proctor_desk_open_knob 164,101,6,3 14
rect chair_back 158,62,18,18 0
rect chair_seat 156,80,22,4 6`,
    cycles: [],
    overlays: [{ object: "final_exam_paper", at: [172, 70] }]
  },
  testing_hall: {
    version: 1,
    shot: "storm; vaulted stone hall looking out lancet windows at the gale, an oak {desk} centered under the grand arch; moves: nothing",
    draw: `rect sky_back 0,0,320,80 9
rect sky_grad 0,40,320,40 1
poly hill_far 0,65 70,55 160,68 240,58 320,62 320,80 0,80 8
poly hall_wall 0,0 320,0 320,110 0,110 8
poly arch_cut_l 25,18 45,6 65,18 65,85 25,85 1
poly arch_cut_m 135,12 160,0 185,12 185,85 135,85 1
poly arch_cut_r 255,18 275,6 295,18 295,85 255,85 1
rect win_l 30,22,30,60 9
rect win_m 140,16,40,66 9
rect win_r 260,22,30,60 9
line win_mull_l 45,20 45,82 c8
line win_trans_l 30,50 60,50 c8
line win_mull_m 160,10 160,82 c8
line win_trans_m 140,46 180,46 c8
line win_mull_r 275,20 275,82 c8
line win_trans_r 260,50 290,50 c8
rect rib_vl1 15,0,10,85 0
rect rib_vl2 75,0,10,85 0
rect rib_vm1 125,0,10,85 0
rect rib_vm2 185,0,10,85 0
rect rib_vr1 245,0,10,85 0
rect rib_vr2 305,0,10,85 0
poly vault_l 0,0 25,0 25,85 15,85 0,70 8
poly vault_r 295,0 320,0 320,70 305,85 295,85 8
poly rib_arch_l 20,24 45,10 70,24 70,30 45,16 20,30 0
poly rib_arch_m 130,16 160,2 190,16 190,22 160,8 130,22 0
poly rib_arch_r 250,24 275,10 300,24 300,30 275,16 250,30 0
line rib_shade_m1 130,22 130,85 c0
line rib_shade_m2 190,22 190,85 c0
rect hall_dado 0,82,320,6 0
rect stone_band 0,85,320,6 8
rect floor_far 0,88,320,10 8
rect floor_mid1 0,98,320,12 1
rect floor_mid2 0,110,320,12 8
rect floor_fore 0,122,320,14 0
line flag_h1 0,98 320,98 c0
line flag_h2 0,110 320,110 c0
line flag_h3 0,122 320,122 c8
line flag_d1 40,88 25,135 c0
line flag_d2 90,88 75,135 c0
line flag_d3 140,88 125,135 c0
line flag_d4 180,88 195,135 c0
line flag_d5 230,88 245,135 c0
line flag_d6 280,88 295,135 c0
poly stairs_up 288,88 320,74 320,98 288,98 8
line stair_step1 294,86 294,98 c0
line stair_step2 302,82 302,98 c0
line stair_step3 310,78 310,98 c0
line stair_rail 288,80 320,66 c0
poly exam_desk_shadow 136,112 186,112 196,118 126,118 0
rect exam_desk_leg_fl 138,102,3,14 0
rect exam_desk_leg_fr 179,102,3,14 0
rect exam_desk_leg_bl 142,98,3,12 0
rect exam_desk_leg_br 175,98,3,12 0
rect exam_desk_box 138,98,44,7 8
poly exam_desk_top 134,98 186,98 182,94 138,94 0
rect exam_desk_face 138,98,44,4 8
line exam_desk_rim 134,98 186,98 c7
rect exam_desk_paper 154,95,8,2 15
rect exam_desk_ink 167,95,2,2 0`,
    cycles: [],
    overlays: []
  },
  wind_tower: {
    version: 1,
    shot: "desertdawn; an open stone tower high above a desert plain, buffeted by a harsh wind; {stairs} down, parapet walkways {east} and {west}; moves: drifting sand streaks",
    draw: `rect sky_top 0,0,320,38 1
rect sky_mid 0,38,320,22 9
rect sky_low 0,60,320,16 12
poly distant_ridge 0,72 55,68 118,74 195,67 260,73 320,69 320,78 0,78 5
rect distant_sand 0,76,320,12 12
poly upland_crag_l 0,80 48,74 72,88 0,88 0
poly upland_crag_r 248,88 280,73 320,78 320,88 0
rect horizon_haze 0,84,320,4 5
rect walkway_far_w 0,86,96,6 5
rect walkway_far_e 224,86,96,6 5
line walk_rail_w 0,84 96,84 c0
line walk_rail_e 224,84 320,84 c0
rect tower_base 46,84,228,52 8
poly tower_flank_l 46,84 78,84 72,136 36,136 0
poly tower_flank_r 242,84 274,84 284,136 248,136 0
rect battlement_l 72,74,24,14 8 e0
rect battlement_mid_l 116,74,24,14 8 e0
rect battlement_mid_r 180,74,24,14 8 e0
rect battlement_r 224,74,24,14 8 e0
rect battlement_top_l 72,74,24,3 7
rect battlement_top_ml 116,74,24,3 7
rect battlement_top_mr 180,74,24,3 7
rect battlement_top_r 224,74,24,3 7
rect floor_band_1 72,88,176,12 7
rect floor_band_2 68,100,184,14 8
rect floor_band_3 60,114,200,22 0
poly floor_paving_mid 120,88 152,88 148,100 114,100 8
poly floor_paving_l 76,88 106,88 100,100 70,100 7
poly floor_paving_r 166,88 198,88 204,100 172,100 7
poly flag_near_1 62,114 104,114 98,136 54,136 8
poly flag_near_2 110,114 154,114 152,136 104,136 7
poly flag_near_3 160,114 206,114 212,136 158,136 8
poly flag_near_4 212,114 256,114 266,136 218,136 7
line flag_joint_1 104,114 98,136 c0
line flag_joint_2 154,114 152,136 c0
line flag_joint_3 206,114 212,136 c0
rect stair_well 126,94,68,26 0
rect stair_step_1 132,96,56,3 8
rect stair_tread_1 132,99,56,2 7
rect stair_step_2 134,101,52,3 8
rect stair_tread_2 134,104,52,2 7
rect stair_step_3 136,106,48,3 8
rect stair_tread_3 136,109,48,2 7
rect stair_step_4 138,111,44,4 8
rect stair_pit 140,115,40,5 0
line stair_rim 125,94 195,94 c7
line stair_rim_l 125,94 125,120 c8
line stair_rim_r 195,94 195,120 c8
rect parapet_wall_l 0,92,72,44 8
rect parapet_top_l 0,90,72,3 7
line parapet_line_l 0,104 72,104 c0
line parapet_line_l2 0,118 72,118 c0
rect parapet_wall_r 248,92,72,44 8
rect parapet_top_r 248,90,72,3 7
line parapet_line_r 248,104 320,104 c0
line parapet_line_r2 248,118 320,118 c0
rect east_turret_shadow 294,62,26,42 0
rect east_turret_face 290,64,24,40 5
rect east_turret_merlon 290,56,8,8 5 e0
rect east_turret_merlon2 306,56,8,8 5 e0
line east_door_frame 292,86 292,104 c0
rect east_door_dark 294,86,12,18 0
rect west_turret_shadow 0,62,30,42 0
rect west_turret_face 6,64,24,40 5
rect west_turret_merlon 6,56,8,8 5 e0
rect west_turret_merlon2 22,56,8,8 5 e0
rect west_door_dark 14,86,12,18 0
line west_door_frame 26,86 26,104 c0
line wind_line_1 18,22 84,22 c12
line wind_line_2 140,14 232,14 c12
line wind_line_3 82,34 176,34 c9
line wind_line_4 210,28 300,28 c9
line wind_line_5 44,48 136,48 c12
line wind_line_6 168,52 278,52 c12
line sand_drift_1 30,70 110,70 c12
line sand_drift_2 180,66 264,66 c12
line sand_gust_1 80,102 148,102 c12
line sand_gust_2 188,110 270,110 c12
line sand_gust_3 54,124 130,124 c12
line sand_gust_4 164,128 240,128 c12`,
    cycles: [
      {
        name: "sand_drift",
        areas: [
          "wind_line_1",
          "wind_line_2",
          "wind_line_5",
          "sand_drift_1",
          "sand_drift_2",
          "sand_gust_1",
          "sand_gust_2",
          "sand_gust_3",
          "sand_gust_4"
        ],
        style: "scroll",
        dir: "left",
        ms: 50
      }
    ],
    overlays: []
  },
  east_turret: {
    version: 1,
    shot: "storm: east turret with an iron-cased signal {beacon} and wall {beacon switch}, overlooking wind-swept clouds; moves: lightning flicker",
    draw: `rect sky 0,0,320,80 1
rect sky_grad 0,40,320,40 8
poly clouds_bg 0,55 50,42 110,50 170,38 230,48 300,40 320,44 320,80 0,80 0
poly clouds_mid 0,65 40,58 90,62 160,52 220,60 280,54 320,58 320,85 0,85 8
rect turret_base 80,70,160,66 8
poly parapet_left 0,82 80,72 80,136 0,136 8
poly parapet_floor 0,90 85,82 235,82 320,92 320,136 0,136 0
rect stone_floor 30,94,260,42 8
line mort_1 30,105 290,105 c0
line mort_2 30,118 290,118 c0
line mort_v1 80,94 80,105 c0
line mort_v2 140,94 140,105 c0
line mort_v3 200,94 200,105 c0
line mort_v4 260,94 260,105 c0
line mort_v5 50,105 50,118 c0
line mort_v6 110,105 110,118 c0
line mort_v7 170,105 170,118 c0
line mort_v8 230,105 230,118 c0
line mort_v9 90,118 90,136 c0
line mort_v10 150,118 150,136 c0
line mort_v11 210,118 210,136 c0
rect battlement_w 10,74,35,28 8 e0
rect battlement_e 275,74,35,28 8 e0
rect turret_wall_l 80,58,20,40 8 e0
rect turret_wall_r 220,58,20,40 8 e0
rect turret_crenel_l 100,68,18,30 8 e0
rect turret_crenel_r 202,68,18,30 8 e0
rect beacon_stand 136,78,48,22 0
rect beacon_plinth 140,74,40,8 8 e0
rect beacon_casing 142,34,36,42 0
rect beacon_hood 138,28,44,8 8 e0
rect beacon_grill 146,38,28,34 8 e0
rect beacon_pane 148,40,24,30 9
rect beacon_core 154,48,12,14 14
line beacon_bars_v 153,40 153,70 c0
line beacon_bars_v2 166,40 166,70 c0
line beacon_bars_h1 148,50 172,50 c0
line beacon_bars_h2 148,60 172,60 c0
rect beacon_vent 152,22,16,8 0
rect beacon_cap 148,18,24,6 8 e0
line storm_flash 250,10 242,28 c15
line storm_flash_2 242,28 248,34 c15
line storm_flash_3 248,34 238,52 c15
rect beacon_switch 92,72,10,16 0
rect beacon_switch_box 93,73,8,14 8
rect beacon_switch_lever 96,78,5,4 14
line beacon_switch_conduit 97,87 97,98 c0
line conduit_turret 97,98 136,98 c0
line parapet_rail 0,82 80,72 c0
line parapet_walk_line 0,90 85,82 c0`,
    cycles: [
      {
        name: "lightning",
        areas: ["storm_flash", "storm_flash_2", "storm_flash_3"],
        colors: [15, 1],
        style: "flicker",
        ms: [450, 2200]
      }
    ],
    overlays: []
  },
  west_turret: {
    version: 1,
    shot: "storm; rugged stone turret overlooking a vast dust storm canyon with roaring {gale winds} whipping past; walkway leading east back to {wind tower}; moves: wind streaks",
    draw: `rect sky_top 0,0,320,38 8
rect sky_mid 0,38,320,24 1
rect sky_glow 0,62,320,16 9
poly horizon_dust 0,70 54,66 122,72 198,67 270,71 320,68 320,84 0,84 8
poly distant_ridge 0,78 68,74 140,79 210,75 320,81 320,92 0,92 0
rect abyss 0,92,320,44 0
rect wall_far_east 250,50,70,86 8
rect parapet_east 250,50,16,36 8
rect parapet_top_east 250,46,16,4 7
rect doorway_east 266,58,36,78 0
poly walkway_east 240,116 320,116 320,136 220,136 8
line walkway_crack 255,124 280,126 c0
line walkway_crack2 230,130 250,132 c0
poly tower_corner 240,40 260,35 260,116 240,116 0
poly cliff_base 0,96 110,88 180,98 220,136 0,136 8
poly cliff_shadow 0,108 80,98 140,118 160,136 0,136 0
poly shelter_floor 36,88 196,88 230,136 12,136 7
rect shelter_edge 12,132,218,4 8
line floor_joint_1 36,88 12,136 c0
line floor_joint_2 90,88 80,136 c8
line floor_joint_3 144,88 152,136 c8
line floor_joint_4 196,88 230,136 c0
line flagstone_1 28,102 186,102 c8
line flagstone_2 20,118 208,118 c8
rect turret_left_pillar 44,42,22,50 8
rect turret_left_face 48,42,18,50 7
rect turret_left_shadow 44,42,4,50 0
rect turret_left_cap 42,38,26,4 7
rect turret_left_crenel 48,30,14,8 7 e8
rect turret_right_pillar 180,42,24,50 8
rect turret_right_face 184,42,20,50 7
rect turret_right_shadow 180,42,4,50 0
rect turret_right_cap 178,38,28,4 7
rect turret_right_crenel 184,30,16,8 7 e8
rect turret_lintel 66,42,114,8 8
rect turret_lintel_top 66,38,114,4 7
rect turret_low_wall 66,74,114,18 8
rect turret_coping 64,72,118,4 7
line wall_joint_1 94,74 94,92 c0
line wall_joint_2 124,74 124,92 c0
line wall_joint_3 154,74 154,92 c0
rect pier_shadow 44,92,22,6 0
rect pier_shadow_r 180,92,24,6 0
line parapet_wire_1 66,70 180,70 c0
line parapet_wire_2 66,66 180,66 c0
rect shelter_roof_beam 38,34,172,6 0
poly gale_winds_gust1 0,58 35,56 70,58 60,60 25,58 0,60 9
poly gale_winds_gust2 15,64 55,62 105,65 95,67 45,64 15,66 15
poly gale_winds_gust3 75,52 135,50 185,53 175,55 125,52 75,54 9
poly gale_winds_gust4 110,60 170,58 230,62 220,64 160,60 110,62 15
poly gale_winds_gust5 85,76 130,74 195,78 185,80 120,76 85,78 9
poly gale_winds_gust6 140,82 200,80 270,84 260,86 190,82 140,84 15
poly gale_winds_gust7 5,82 45,80 90,83 80,85 35,82 5,84 9
line gust_streak_a 60,48 110,47 c15
line gust_streak_b 130,56 180,55 c9
line gust_streak_c 90,68 150,67 c15
line gust_streak_d 170,72 225,71 c9
line gust_streak_e 30,74 75,73 c15
line gust_streak_f 200,88 260,87 c9
line gust_streak_g 120,96 175,95 c15`,
    cycles: [
      {
        name: "gale_surge",
        areas: ["gale_winds_gust1", "gale_winds_gust3", "gale_winds_gust5", "gale_winds_gust7"],
        colors: [9, 15, 8],
        style: "pingpong",
        scatter: true,
        ms: 300
      },
      {
        name: "gale_streaks",
        areas: ["gale_winds_gust2", "gale_winds_gust4", "gale_winds_gust6"],
        colors: [15, 9, 1],
        style: "pingpong",
        scatter: true,
        ms: 360
      }
    ],
    overlays: []
  }
};

export const endings = {
  light_beacon_ending: {
    version: 1,
    shot: "storm; the East Turret beacon flares brilliant white into the howling upland gale as a solitary student pulls the switch; moves: flare flicker, storm rain scroll",
    draw: `rect sky_dark 0,0,320,80 0
rect sky_mid 0,30,320,50 8
poly storm_clouds_1 0,10 60,8 140,25 210,12 320,28 320,65 0,65 8
poly storm_clouds_2 0,35 90,45 180,30 270,50 320,40 320,78 0,78 1
poly distant_mountains 0,75 50,60 110,72 170,55 240,68 320,58 320,95 0,95 0
poly valley_floor 0,85 320,85 320,136 0,136 8
poly valley_shadow 0,92 320,95 320,136 0,136 0
rect storm_rain 0,0,320,90 9
rect turret_base 80,70,160,66 8
poly turret_left_face 80,70 120,70 110,136 70,136 0
poly turret_main_face 120,70 200,70 210,136 110,136 8
poly turret_right_face 200,70 240,70 250,136 210,136 1
rect parapet_floor 85,68,150,5 0
rect merlon_1 85,56,18,14 8 e0
rect merlon_2 120,56,20,14 8 e0
rect merlon_3 180,56,20,14 8 e0
rect merlon_4 215,56,20,14 8 e0
line stone_seam_1 120,70 110,136 c0
line stone_seam_2 200,70 210,136 c0
line stone_crack_1 140,85 145,95 142,105 c0
line stone_crack_2 170,100 178,108 174,120 c0
rect casing_shadow 145,46,32,24 0
rect beacon_pedestal 148,48,24,22 1 e0
rect beacon_iron_cap 142,34,36,8 8 e0
rect beacon_iron_lip 140,40,40,4 0
rect beacon_cage 146,38,28,12 8 e0
rect beacon_housing 150,40,20,10 0
rect flare_core 154,39,12,11 15
ellipse flare_inner 160,44,18,16 15
ellipse flare_outer 160,44,42,34 9
poly flare_beam_up 152,42 168,42 210,0 110,0 15
poly flare_beam_left 156,40 160,48 0,10 0,0 9
poly flare_beam_right 160,40 164,48 320,0 320,20 9
rect switch_box 185,58,10,14 0
rect switch_plate 186,59,8,12 8
line switch_handle 188,68 184,60 c15
line switch_cable 185,65 170,62 c0
poly lit_turret_top 130,68 190,68 185,74 135,74 15
rect lit_merlon_edge 120,56,20,2 15
rect lit_merlon_edge2 180,56,20,2 15
poly lit_wall_glow 135,74 185,74 195,115 125,115 9
line turret_crevice 140,78 140,88 c0
line turret_crevice2 175,80 178,92 c0
poly student_shadow 190,70 220,70 215,73 185,73 0
rect student_boots 196,65,5,6 0
rect student_boot_r 203,66,5,5 0
poly student_legs 196,56 208,56 206,66 195,66 8
poly student_cloak 192,44 206,42 208,58 185,59 1
poly student_cloak_wind 185,46 192,44 185,59 174,50 1
rect student_torso 195,43,11,14 1 e0
poly student_arm_reach 198,46 186,60 184,58 195,44 8
line student_arm_line 198,46 184,60 c0
ellipse student_hood 202,39,4,5 8
ellipse student_head 201,39,3,4 0
line banner_pole 92,30 92,60 c0
poly banner_wind 92,32 70,30 78,38 92,40 1
rect beacon_accent 158,42,4,4 14`,
    cycles: [
      {
        name: "beacon_flare",
        areas: ["beacon_accent", "flare_beam_up"],
        colors: [15, 14, 9],
        style: "flicker",
        ms: [400, 950]
      },
      { name: "gale_rain", areas: ["storm_rain"], style: "scroll", dir: "left", ms: 40 }
    ]
  },
  walk_into_wind_ending: {
    version: 1,
    shot: "storm; student stepping into the wind from stone parapet over vast dust storm flats; moves: gale wind dust streaks",
    draw: `rect sky_deep 0,0,320,45 8
rect sky_mid 0,45,320,30 1
rect sky_low 0,75,320,25 9
rect flats 0,100,320,36 8
poly dust_cloud_far 0,82 60,78 140,84 220,76 320,85 320,105 0,105 8
poly dust_swell1 0,92 80,88 170,94 260,86 320,93 320,115 0,115 1
poly dust_swell2 0,108 90,104 200,110 320,102 320,135 0,135 8
line dust_streak1 30,86 110,83 c9
line dust_streak2 140,91 230,87 c9
line dust_streak3 70,102 180,98 c9
line dust_streak4 210,105 310,99 c9
line dust_anim_a 40,88 95,85 c9
line dust_anim_b 160,93 215,90 c9
line dust_anim_c 90,106 150,102 c9
line dust_anim_d 230,110 290,105 c9
poly turret_cliff 0,30 85,30 75,135 0,135 0
poly turret_stone_mid 0,32 82,32 72,135 0,135 8
rect turret_block_1 0,40,38,12 0
rect turret_block_2 42,40,38,12 8 e0
rect turret_block_3 0,56,46,12 8 e0
rect turret_block_4 50,56,30,12 0
rect turret_block_5 0,72,32,13 8 e0
rect turret_block_6 36,72,42,13 0
rect turret_block_7 0,89,52,13 8 e0
rect turret_block_8 56,89,20,13 0
rect turret_block_9 0,106,40,14 8 e0
rect turret_block_10 44,106,28,14 0
rect turret_block_11 0,123,35,13 8 e0
rect turret_block_12 39,123,31,13 0
poly parapet_top 0,30 84,30 82,36 0,36 9 e0
rect merlon 52,16,30,14 8 e0
rect merlon_top 50,14,34,3 9 e0
rect merlon_sh 54,18,8,11 0
rect cup_base 68,26,6,4 15 e0
rect cup_rim 67,25,8,1 15
rect cup_handle 74,27,2,2 15
rect cup_inside 69,26,4,1 8
line wind_line1 90,32 170,24 c9
line wind_line2 110,48 220,38 c9
line wind_line3 85,68 190,56 c9
line wind_line4 130,82 250,70 c9
ellipse head 118,29,5,5 0
poly cloak_main 115,34 105,48 145,45 185,38 210,34 175,48 140,56 122,54 0
poly body_torso 113,34 125,34 120,58 108,56 0
poly arm_front 118,36 142,30 162,25 159,23 138,28 116,33 0
poly leg_trail 108,55 96,68 88,72 86,69 94,64 105,53 0
poly leg_lead 116,56 128,70 138,76 141,74 130,66 119,53 0
poly cloak_lining 118,36 144,46 178,41 205,36 172,48 138,55 8
poly coat_billow 125,40 165,37 195,31 168,43 135,49 9
line coat_crease 117,38 152,43 c0
dots dust_specks 145,18 190,22 230,29 270,35 160,60 215,64 c15`,
    cycles: [
      {
        name: "gale_wind",
        areas: ["dust_anim_a", "dust_anim_b", "dust_anim_c", "dust_anim_d"],
        colors: [9, 1, 8],
        style: "pingpong",
        ms: 320
      }
    ]
  }
};

export const cover = {
  shot: "the dwarf, institution palette: a lone small student stands on an iron stair platform before a massive looming clock tower and monolithic shuttered academy halls under a howling grit storm; moves: flickering warning lamp and wind debris loop.",
  draw: `rect frame_bg 0,120,480,350 8
rect sky_zone 0,120,480,180 0
rect sky_dust_upper 0,120,480,60 8
rect sky_dust_mid 0,180,480,50 mix:8,0@0.5
poly mtn_back 0,220 80,190 190,210 280,185 390,215 480,195 480,260 0,260 8
poly mtn_mid 0,240 110,215 220,230 330,205 440,235 480,225 480,280 0,280 0
rect hall_block_left 40,150,90,220 0
rect hall_block_right 350,140,100,230 0
poly hall_buttress_l 130,190 150,220 150,370 130,370 8
poly hall_buttress_r 330,220 350,190 350,370 330,370 8
rect tower_base 180,130,120,250 0
rect tower_shaft 195,140,90,240 8
rect tower_roof 185,125,110,18 0
rect tower_trim 190,138,100,6 7
rect tower_ledge_mid 190,240,100,8 0
rect tower_face_left 195,144,15,190 0
rect tower_face_right 270,144,15,190 7
rect slit_window_l 215,148,8,24 0
rect slit_window_r 257,148,8,24 0
rect slit_window_b1 236,255,8,30 0
rect slit_window_b2 236,295,8,30 0
ellipse clock_rim 240,200,32,32 0
ellipse clock_face 240,200,28,28 7
ellipse clock_dial 240,200,25,25 15
rect clock_h_bar 216,199,48,2 8
rect clock_v_bar 239,176,2,48 8
line clock_hand_hour 240,200 240,184 c0
line clock_hand_min 240,200 254,194 c0
ellipse clock_hub 240,200,3,3 0
rect beacon_cupola 228,120,24,12 0
rect beacon_light 234,123,12,6 15
rect academy_wall_main 0,270,480,180 8
rect floor_band_far 0,270,480,20 0
rect wall_panel_1 60,290,80,140 0
rect wall_panel_2 160,290,80,140 0
rect wall_panel_3 260,290,80,140 0
rect wall_panel_4 360,290,80,140 0
rect shutter_1 70,300,60,110 8
rect shutter_2 170,300,60,110 8
rect shutter_3 270,300,60,110 8
rect shutter_4 370,300,60,110 8
line slat_1 70,320 130,320 c0
line slat_2 70,340 130,340 c0
line slat_3 70,360 130,360 c0
line slat_4 70,380 130,380 c0
line slat_5 170,320 230,320 c0
line slat_6 170,340 230,340 c0
line slat_7 170,360 230,360 c0
line slat_8 170,380 230,380 c0
line slat_9 270,320 330,320 c0
line slat_10 270,340 330,340 c0
line slat_11 270,360 330,360 c0
line slat_12 270,380 330,380 c0
line slat_13 370,320 430,320 c0
line slat_14 370,340 430,340 c0
line slat_15 370,360 430,360 c0
line slat_16 370,380 430,380 c0
rect ground_terrace_1 0,380,480,15 0
rect ground_terrace_2 0,395,480,25 8
rect ground_terrace_3 0,420,480,50 0
poly gantry_main 140,410 340,410 360,470 120,470 8
poly gantry_edge 140,410 340,410 340,415 140,415 7
rect gantry_support_l 150,415,12,55 0
rect gantry_support_r 318,415,12,55 0
rect gantry_x_l 162,425,156,6 0
line rail_top 130,380 350,380 c7
line rail_mid 130,395 350,395 c0
line post_1 140,380 140,410 c7
line post_2 180,380 180,410 c7
line post_3 220,380 220,410 c7
line post_4 260,380 260,410 c7
line post_5 300,380 300,410 c7
line post_6 340,380 340,410 c7
rect sign_box 230,340,20,24 0
rect sign_plate 232,342,16,20 7
rect exit_lamp 236,346,8,12 10
rect proctor_mass 162,382,16,28 0
poly proctor_slump 164,380 178,388 174,408 162,408 8
ellipse proctor_head 166,380,4,4 0
poly exam_desk 280,388 310,388 308,406 282,406 0
rect desk_top 278,386,34,3 7
rect desk_paper 288,384,8,2 15
poly student_legs 232,388 237,388 240,408 230,408 0
poly student_coat 228,368 242,368 246,394 226,394 0
rect student_bag 224,374,5,12 8
ellipse student_head 234,360,4,5 0
line student_scarf 238,364 248,362 c7
line student_scarf_tail 248,362 258,358 c15
line wind_streak_1 60,170 120,165 c7
line wind_streak_2 20,210 90,205 c8
line wind_streak_3 330,175 410,170 c7
line wind_streak_4 370,230 460,220 c8
line wind_streak_5 80,310 160,305 c7
line wind_streak_6 290,325 360,320 c7
line wind_streak_7 110,430 210,425 c8
line wind_streak_8 270,440 380,432 c8
dots grit_dots 75,182 112,195 285,160 320,188 405,245 155,335 345,312 210,420 315,445 c15`,
  cycles: [
    { name: "beacon_pulse", areas: ["beacon_light"], colors: [15, 7, 8, 7], style: "pingpong", ms: 420 },
    { name: "exit_signal", areas: ["exit_lamp"], colors: [10, 2], style: "flicker", ms: [400, 950] }
  ],
  loops: [
    {
      name: "blowing_grit",
      at: [245, 348],
      style: "loop",
      ms: 160,
      frames: [
        ["......ff........", "....77..........", "..00............", "................"],
        ["........ff......", "......77........", "....00..........", "................"],
        ["..........ff....", "........77......", "......00........", "................"],
        ["............ff..", "..........77....", "........00......", "................"]
      ]
    }
  ],
  titleAt: "top"
};

export const boxart = {
  shot: "the dwarf, institution, a small student silhouette looking up at a towering examination hall window shaken by violent gale winds, can the exam be completed before the storm breaches the academy?",
  titleAt: "top",
  draw: `rect hall_bg 0,96,480,208 8
rect floor_band3 0,270,480,34 0
rect floor_band2 0,250,480,20 8
rect floor_band1 0,230,480,20 7
rect window_frame 160,96,160,134 0
rect window_pane_top 166,102,148,58 7
rect window_pane_bot 166,164,148,60 7
rect wind_sky_l 168,104,70,54 15
rect wind_sky_r 242,104,70,54 7
rect wind_sky_bl 168,166,70,54 7
rect wind_sky_br 242,166,70,54 15
poly wind_streak_1 168,110 310,135 308,139 168,114 15
poly wind_streak_2 175,170 310,195 306,200 170,175 15
poly wind_streak_3 180,130 290,150 286,154 176,134 0
poly wind_streak_4 190,190 310,212 305,216 185,194 0
rect mullion_v 238,96,4,134 0
rect mullion_h 160,160,160,4 0
rect col_l_back 120,96,24,134 0
rect col_l_face 144,96,16,134 8
rect col_r_face 320,96,16,134 8
rect col_r_back 336,96,24,134 0
rect arch_trim 144,96,192,6 7
line crack_l 130,120 135,140 132,165 c7
line crack_r 345,115 342,145 348,170 c8
rect vent_l 90,110,20,40 0
line vent_slits_l 92,116 108,116 c8
line vent_slits_l2 92,124 108,124 c8
line vent_slits_l3 92,132 108,132 c8
line vent_slits_l4 92,140 108,140 c8
rect vent_r 370,110,20,40 0
line vent_slits_r 372,116 388,116 c8
line vent_slits_r2 372,124 388,124 c8
line vent_slits_r3 372,132 388,132 c8
line vent_slits_r4 372,140 388,140 c8
rect floor_tile_edge1 0,230,480,2 0
rect floor_tile_edge2 0,250,480,2 0
rect floor_tile_edge3 0,270,480,3 8
line seam_1 100,230 80,304 c0
line seam_2 200,230 180,304 c0
line seam_3 280,230 300,304 c0
line seam_4 380,230 400,304 c0
rect desk_top 270,234,46,6 0
rect desk_face 272,240,42,4 8
rect desk_leg_l 272,244,3,18 0
rect desk_leg_r 311,244,3,18 0
rect booklet 284,232,12,3 15
rect pencil 298,233,6,1 2
rect lamp_pole 350,180,2,70 0
rect lamp_hood 344,176,14,5 0
poly lamp_glow 336,181 366,181 378,245 324,245 mix:15,7@0.5
ellipse lamp_core 351,182,3,2 15
rect proctor_shadow 360,250,25,6 0
poly proctor_body 368,220 382,228 380,252 366,252 8
ellipse proctor_head 372,216,4,5 0
rect proctor_coat 367,226,14,24 7
rect proctor_slump 364,222,6,18 0
rect shadow_student 215,282,34,7 0
poly student_legs 226,260 236,260 239,285 233,285 231,270 229,285 223,285 0
poly student_torso 224,238 238,238 240,262 222,262 0
poly student_arm_l 221,240 225,240 224,258 220,256 0
poly student_arm_r 237,240 243,246 242,258 238,258 0
ellipse student_head 231,231,5,6 0
rect neck 229,236,4,3 0
line rim_back 222,238 221,256 c7
line rim_shoulder 224,238 232,238 c15
rect scrap_paper1 170,260,5,3 15
rect scrap_paper2 160,272,6,4 7
rect scrap_paper3 205,252,4,3 15`
};

// The colour the cover and the box art stand on, as the world states it (BRIEF.md §7); a world that states none has none: the game measures it from the rooms.
export const bg = 8;
