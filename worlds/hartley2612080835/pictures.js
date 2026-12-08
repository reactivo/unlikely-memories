// Pictures for "The Hartley Clock" (shared by the world's languages): one per room (12) and one per ending (3), as the world's AI drew them in the short notation
// (BRIEF.md §7); the poster of its page (cover) and its box art. Written by tools/world.mjs add from the hand-in.

export default {
  room: {
    version: 1,
    shot: "lamplight; a small rented room over a London street at night: a lumpy {bed}, a {washstand}, the {room door}, a cold blue window, a hanging lamp; moves: the lamp's flame (the candle recipe: a flicker), the lamplight (the candlelight recipe: a flicker)",
    draw: `rect wall 0,0,320,88 6
rect ceiling_band 0,0,320,10 0
rect wall_lit 92,18,136,52 14
line mortar_a 16,26 52,26 c0
line mortar_b 268,18 306,18 c0
line mortar_c 24,44 44,44 c0
line mortar_d 286,38 310,38 c0
line mortar_e 60,14 96,14 c0
rect floor 0,88,320,48 6
poly cool_spill 236,90 292,90 306,112 226,112 9
line plank_a 0,104 320,104 c0
line plank_b 0,122 320,122 c0
line plank_c 60,88 44,136 c0
line plank_d 150,88 160,136 c0
line plank_e 248,88 268,136 c0
rect floor_shadow 0,124,320,12 0
ellipse glow 160,50,74,36 mix:14,6@0.5
rect window_frame 230,20,68,56 0
rect window_glass 235,25,58,46 1
dots far_lamps 250,52 274,40 c14
line window_bar_v 264,25 264,71 c0
line window_bar_h 235,48 293,48 c0
rect sill 226,74,76,6 6 e0
rect room_door 118,32,46,66 6 e0
rect door_panel_top 124,40,34,22 6 e0
rect door_panel_bot 124,68,34,22 6 e0
line door_seam_t 124,51 158,51 c0
line door_seam_b 124,79 158,79 c0
dots knob 156,66 c14
rect room_door_open_dark 122,36,38,58 0
poly room_door_open_leaf 122,32 98,42 98,102 122,98 6 e0
line room_door_open_edge 122,32 122,98 c0
rect bed_base 14,84,98,26 6 e0
poly blanket 18,76 40,64 62,74 82,64 106,74 112,84 14,84 4 e0
rect pillow 22,66,26,10 14 e0
rect bed_leg1 16,110,7,12 0
rect bed_leg2 100,110,7,12 0
rect stand_top 176,78,48,6 0
rect stand_leg1 179,84,6,28 6 e0
rect stand_leg2 215,84,6,28 6 e0
rect stand_brace 181,96,38,3 6
ellipse basin 200,74,13,5 9 e0
line cord 160,10 160,36 c0
poly shade 146,46 174,46 166,35 154,35 0 e0
rect flame_tip_l 155,41,4,4 12
rect flame_tip_r 161,41,4,4 6
ellipse flame 160,50,4,6 12
rect flame_core 160,48,1,3 14
rect bed_shadow 14,110,98,6 0
dots coal_dust 40,128 120,130 210,132 280,128 c8`,
    cycles: [
      {
        name: "the lamp flame",
        areas: ["flame_tip_l", "flame_tip_r"],
        colors: [12, 6],
        style: "flicker",
        ms: [500, 1600]
      },
      { name: "the lamplight", areas: ["wall_lit"], colors: [14, 6], style: "flicker", ms: [700, 2200] }
    ],
    loops: [],
    overlays: [{ object: "butter_knife", at: [186, 66] }, { object: "letter", at: [56, 60] }]
  },
  landing: {
    version: 1,
    shot: "lamplight; a narrow dark landing, a stair dropping into shadow and the {street door} shut at the north end, a candle on the wall; moves: the candle's flame (the candle recipe: a flicker), the candlelight (the candlelight recipe: a flicker)",
    draw: `rect ceil 0,0,320,20 0
rect wall 56,20,208,76 6
rect lwall 0,18,56,80 mix:0,6@0.5
rect rwall 264,18,56,80 mix:0,6@0.5
line wains_l 56,74 130,74 c0
line wains_r 190,74 264,74 c0
line plank_a 84,22 84,44 c0
line plank_b 108,22 108,32 c0
line plank_c 236,22 236,40 c0
poly stair_hole 0,64 56,42 56,116 0,136 0
line step_1 47,104 37,104 c6
line step_2 38,92 28,92 c6
line step_3 29,80 19,80 c6
line step_4 20,69 11,69 c6
rect floor 0,96,320,40 6
rect floor_mid 0,110,320,12 mix:0,6@0.5
rect floor_near 0,124,320,12 mix:0,6@0.5
rect doorshadow 130,96,60,6 0
poly runner 116,136 148,98 172,98 204,136 4
line runner_wear_1 150,116 162,116 c0
line runner_wear_2 138,126 176,126 c0
rect door_frame 130,30,60,68 0
rect street_door 134,34,52,64 mix:0,6@0.5
rect panel_l 142,44,14,44 6
rect panel_r 164,44,14,44 6
line panel_l_in 145,49 153,83 c0
line panel_r_in 167,49 175,83 c0
dots knob 178,66 178,67 c14
rect frame 214,42,22,17 14
rect frame_in 217,45,16,11 0
dots frame_glint 225,50 c12
ellipse patch 286,116,30,7 mix:14,6@0.5
ellipse glow 288,58,20,15 mix:14,6@0.5
line arm 282,84 288,77 c0
rect holder 281,75,13,3 14
rect candle 285,63,6,12 15
line candle_mark 287,67 289,67 c8
ellipse flame 288,57,3,5 12
dots flame_core 288,57 288,58 c14
poly tip_l 285,53 288,53 286,49 12
poly tip_r 288,53 291,53 289,49 6`,
    cycles: [
      {
        name: "the candlelight",
        areas: ["glow", "patch"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      },
      {
        name: "the candle's flame",
        areas: ["tip_l", "tip_r"],
        colors: [12, 6],
        style: "flicker",
        ms: [500, 1600]
      }
    ],
    loops: [],
    overlays: []
  },
  street: {
    version: 1,
    shot: "gaslight; a quiet gaslit cobbled street at night with dark houses and the far garden gate; {lamp}, {garden gate}; moves: the lamps' light (the candlelight recipe: a flicker)",
    draw: `rect sky_top 0,0,320,22 0
rect sky_low 0,22,320,46 8
rect far_wall 0,58,320,22 6
poly roof_l 0,40 54,24 112,40 112,62 0,62 0
poly roof_r 208,40 268,24 320,40 320,62 208,62 0
rect house_l 0,46,96,58 6
rect house_l_side 74,52,22,52 8
rect house_r 224,46,96,58 6
rect house_r_side 224,52,22,52 8
rect house_l_roof 0,42,96,8 0
rect house_r_roof 224,42,96,8 0
rect doorway_l 30,78,24,34 0
rect doorway_l_light 36,84,12,28 6
rect doorway_r 266,78,24,34 0
line gutter_l 8,58 88,58 c8
line gutter_r 232,58 312,58 c8
dots roof_moss 22,50 46,46 70,52 248,50 292,47 c8
rect ground_far 0,78,320,18 8
rect ground_mid 0,96,320,18 6
rect ground_near 0,114,320,22 8
rect gate_post_l 142,58,6,42 0
rect gate_post_r 172,58,6,42 0
rect gate_top 142,58,36,5 0
rect gate_body 146,63,28,37 0
line gate_bar_1 153,63 153,100 c6
line gate_bar_2 160,63 160,100 c6
line gate_bar_3 167,63 167,100 c6
line gate_arch 146,68 174,68 c6
rect lamp_far_post 104,64,3,38 0
rect lamp_far_head 99,54,13,10 6
poly lamp_far_roof 97,54 105,45 115,54 0
rect lamp_far_glow 101,56,9,6 14
ellipse lamp_far_light 105,60,5,4 14
rect lamp_post 238,62,5,62 0
rect lamp_base 229,116,23,8 6
rect lamp_collar 234,82,13,5 8
rect lamp_head 228,36,25,24 6
poly lamp_roof 224,36 240,20 256,36 0
rect lamp_head_dark 248,40,5,18 8
rect lamp_glass 233,42,15,12 14
rect lamp_glass_low 233,51,15,3 6
ellipse lamp_flame 240,49,4,5 14
ellipse lamp_core 240,50,1,2 15
rect glow_post 236,38,9,22 14
rect glow_floor 210,104,58,10 14
rect glow_wall_l 206,50,24,18 mix:14,6@0.5
rect glow_wall_r 252,46,34,22 mix:14,6@0.5
line glow_edge_l 209,103 266,103 c14
line glow_edge_r 214,111 260,111 c6
rect cobble_a 18,122,26,5 6
rect cobble_b 58,126,34,5 7
rect cobble_c 108,120,24,4 8
rect cobble_d 150,127,40,4 6
rect cobble_e 214,123,28,5 7
rect cobble_f 270,129,36,4 6
rect cobble_g 32,108,30,5 7
rect cobble_h 92,112,42,4 6
rect cobble_i 138,104,28,4 8
rect cobble_j 190,109,36,4 7
rect cobble_k 246,100,24,4 6
line crack_1 74,132 96,126 c0
line crack_2 174,132 198,124 c0
line crack_3 244,132 224,126 c0
dots glint_stone 48,124 128,116 226,128 c7
rect shadow_gate 136,98,48,8 0
ellipse puddle 118,130,22,4 1
line puddle_glint 106,129 132,129 c11
rect landing_sill 0,132,320,4 0
line landing_light 120,133 210,133 c14`,
    cycles: [
      {
        name: "the lamps' light",
        areas: ["lamp_glass", "glow_floor", "glow_wall_l", "glow_wall_r", "glow_post"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      }
    ],
    loops: [],
    overlays: []
  },
  garden: {
    version: 1,
    shot: "moonlight; a dark overgrown manor garden at night, the black manor looming above high walls, the coal chute in the wall propped open; {wall}, {coal chute}, {puddle}; moves: the puddle's glints (the shimmer recipe: a pingpong), the tall stars (the stars recipe: a pingpong)",
    draw: `rect sky 0,0,320,66 1
rect horizon 0,52,320,14 9
dots stars 20,12 48,26 90,8 140,18 200,10 288,22 c15
dots stars_tw 64,16 120,10 168,26 236,14 306,34 c9
ellipse moon 262,15,11,11 15
poly branch 0,8 44,24 84,30 84,35 42,30 0,15 0
poly gable_l 84,52 101,30 118,52 0
poly gable_r 202,52 219,30 236,52 0
rect chim_l 92,26,10,16 0
rect chim_r 218,22,10,18 0
poly house 64,66 64,52 256,52 256,66 0
rect win_l 118,56,12,10 1
rect win_r 190,56,12,10 1
rect wall 0,66,320,34 mix:9,1@0.5
rect wall_top 0,64,320,4 9
line mortar_1 0,76 320,76 c1
line mortar_2 0,87 320,87 c1
line mortar_3 0,97 320,97 c1
line brick_a 60,66 60,76 c1
line brick_b 150,66 150,76 c1
line brick_c 240,66 240,76 c1
line brick_d 105,76 105,87 c1
line brick_e 200,76 200,87 c1
line brick_f 285,76 285,87 c1
line brick_g 30,87 30,97 c1
line brick_h 130,87 130,97 c1
line brick_i 225,87 225,97 c1
line brick_j 180,66 180,76 c1
poly bush_l 0,100 18,76 42,90 68,80 96,100 0
poly bush_r 236,100 262,82 288,92 320,78 320,100 0
line sprig_1 24,82 20,74 c0
line sprig_2 52,88 56,80 c0
line sprig_3 268,88 264,80 c0
line sprig_4 300,86 304,78 c0
poly cellar_chute 148,102 148,84 160,74 198,74 210,84 210,102 0 e9
line chute_step1 158,90 200,90 c1
line chute_step2 158,97 200,97 c1
poly cellar_chute_flap 208,102 236,88 241,97 213,105 1 e9
line flap_rib 216,99 236,89 c9
rect g1 0,100,320,10 9
rect g2 0,110,320,12 mix:9,1@0.5
rect g3 0,122,320,14 1
poly chute_spill 148,102 210,102 228,124 130,124 0
ellipse puddle 96,125,26,5 1
line glint_a 82,123 91,123 c15
line glint_b 103,124 114,124 c15
line glint_c 88,127 97,127 c9
dots leaves 30,110 58,117 128,113 178,119 236,111 282,126 306,113 66,129 214,128 c9
dots leaves_hi 44,115 150,120 262,117 118,130 c15
line tuft_1 34,132 37,124 40,132 c1
line tuft_2 140,133 143,125 146,133 c1
line tuft_3 246,133 249,125 252,133 c1
line grass_a 226,112 229,105 232,112 c9
line grass_b 74,108 77,101 80,108 c9`,
    cycles: [
      {
        name: "the puddle's glints",
        areas: ["glint_a", "glint_b", "glint_c"],
        colors: [15, 9, 1],
        style: "pingpong",
        scatter: true,
        ms: 420
      },
      { name: "the tall stars", areas: ["stars_tw"], colors: [15, 9], style: "pingpong", ms: 2400 }
    ],
    loops: [],
    overlays: []
  },
  cellar: {
    version: 1,
    shot: "cellar; a coal heap beneath the open chute with a lantern swinging its dim light, the kitchen door to the east, a sparkle deep in the coal; {coal} {chute} {door}; moves: the lantern's glow (the candlelight recipe: a flicker), a sparkle in the coal (the sparkle recipe: a rotate)",
    draw: `rect wall 0,0,320,88 8
rect wall_lit 116,0,128,88 6
line mortar_a 0,22 116,22 c6
line mortar_b 244,30 320,30 c0
line mortar_c 0,44 116,44 c0
line mortar_d 244,56 320,56 c6
line mortar_e 0,66 116,66 c0
line mortar_f 116,30 244,30 c0
line mortar_g 116,52 244,52 c0
line mortar_h 116,74 244,74 c0
line mortar_i 40,22 40,44 c0
line mortar_j 78,44 78,66 c6
line mortar_k 286,30 286,56 c0
line mortar_l 268,56 268,88 c6
line mortar_m 150,0 150,30 c0
line mortar_n 210,30 210,52 c6
rect ceil 0,0,320,13 0
rect beam 0,13,320,6 6
rect beam_post_a 18,19,6,69 6
rect beam_post_b 300,19,6,69 6
rect floor 0,88,320,48 8
rect floor_lit 108,96,152,40 6
line floor_seam_a 0,104 108,104 c0
line floor_seam_b 260,104 320,104 c0
line floor_seam_c 0,122 320,122 c0
line floor_seam_d 150,96 150,136 c0
line floor_seam_e 210,96 210,136 c0
poly chute_out 56,13 138,13 113,56 79,56 8 e0
poly chute_in 66,13 128,13 107,50 85,50 0
line chute_rim_l 62,16 82,52 c14
line chute_rim_r 132,16 110,52 c6
dots chute_coal 92,44 99,46 106,43 c1
poly door 248,26 306,26 306,122 248,122 6 e0
rect door_panel_a 254,34,22,34 0
rect door_panel_b 254,74,22,38 0
rect door_panel_a2 280,34,20,34 0
rect door_panel_b2 280,74,20,38 0
rect door_glow 248,116,58,5 14
line door_frame_l 248,26 248,122 c0
line door_frame_r 306,26 306,122 c0
line door_frame_t 248,26 306,26 c0
dots door_handle 300,84 301,84 300,85 c4
poly coal 58,124 66,88 118,64 188,66 234,90 244,124 0
line coal_rim 74,88 122,66 186,68 14 c14
line coal_rim_low 70,100 120,80 232,96 c8
ellipse lump_a 108,104,9,5 8
ellipse lump_b 152,92,8,5 8
ellipse lump_c 200,108,10,5 8
ellipse lump_d 130,118,11,5 8
ellipse lump_e 178,120,9,5 8
dots coal_glintdots 96,90 118,78 158,80 196,84 140,100 222,102 c7
dots coal_dark 112,96 168,94 210,112 c0
rect lantern_hook 158,19,4,4 0
line lantern_chain 160,19 160,28 c0
ellipse glow_out 160,42,34,24 mix:14,6@0.5
rect lantern_top 151,28,18,5 0
rect lantern_body 150,33,20,16 6 e0
rect lantern_glass 154,36,12,10 14
ellipse lantern_flame 160,42,2,3 15
rect lantern_base 150,49,20,4 0
rect lantern_feet 152,53,4,2 0
rect lantern_feet2 164,53,4,2 0
dots eyes 26,72 34,72 c5
rect shadow_lump 236,118,30,8 0
dots dust_a 138,60 168,56 186,62 c7
dots dust_b 148,72 178,70 158,64 c6
dots spark_core 150,88 151,88 152,88 151,87 151,89 151,86 149,88 153,88 150,88 c0
dots spark_mid 149,87 153,87 149,89 153,89 147,88 155,88 151,84 c0
dots spark_tips 146,88 156,88 151,80 151,96 144,88 158,88 151,76 151,100 c0`,
    cycles: [
      {
        name: "the lantern's glow",
        areas: ["wall_lit", "floor_lit", "lantern_glass", "coal_rim", "door_glow"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      },
      {
        name: "a sparkle in the coal",
        areas: ["spark_core", "spark_mid", "spark_tips"],
        colors: [15, 15, 14, 0],
        rest: 46,
        style: "rotate",
        sweep: true,
        ms: 110
      }
    ],
    loops: [],
    overlays: [{ object: "oil_bottle", at: [206, 116] }]
  },
  kitchen: {
    version: 1,
    shot: "lamplight; a big 1851 kitchen at 22:00, low banked fire under hanging pots, cellar door west and a stiff east door; {pot} {cellar door} {old hinges}; moves: the banked fire (the candle recipe: a flicker), the glint on the brass pot (the sparkle recipe: a rotate)",
    draw: `rect ceil 0,0,320,14 0
rect beam_a 24,14,26,9 6
rect beam_b 150,14,26,9 6
rect beam_c 268,14,22,9 6
rect wall 0,14,320,90 6
line crack_a 44,22 52,34 48,46 c0
line crack_b 236,26 230,38 236,50 c0
line crack_c 108,20 112,30 c0
poly hearth_breast 116,14 204,14 204,66 196,84 124,84 116,66 0 e6
poly hearth_mouth 128,82 128,46 160,28 192,46 192,82 0
ellipse hearth_floorlit 160,100,34,5 mix:14,6@0.5
ellipse banked_glow 160,66,26,12 mix:14,6@0.5
ellipse emberbed 160,73,20,5 4
dots embers_a 150,71 158,70 166,71 173,72 c4
dots embers_b 154,73 163,73 170,73 c12
poly log_a 140,76 180,76 176,81 144,81 6 e0
ellipse grate_glow 160,70,8,3 12
line rail 56,52 264,52 c0
line rail_shad 56,53 264,53 c6
line hook_a 84,52 84,58 c0
line hook_b 226,52 226,58 c0
line hook_c 262,52 262,56 c0
poly pot_body 72,66 96,66 92,78 76,78 8 e0
rect pot_rim 71,63,26,4 7
poly pot_belly 216,64 240,64 236,76 220,76 6 e0
rect pot_belly_rim 215,61,26,4 14
poly pot_small 252,62 272,62 269,72 255,72 8 e0
rect pot_small_rim 251,59,22,4 7
dots pot_glint 224,64 265,60 c15
ellipse spark_core 229,66,1,1 6
ellipse spark_mid 229,66,2,2 6
ellipse spark_tips 229,66,4,3 6
rect win 30,20,34,22 1 e0
line win_bar_v 47,20 47,42 c0
line win_bar_h 30,31 64,31 c0
dots moon_far 38,26 56,37 c9
poly cellar_door 12,102 12,44 38,32 64,44 64,102 6 e0
line cellar_plank_a 22,46 22,98 c0
line cellar_plank_b 33,42 33,98 c0
line cellar_plank_c 44,42 44,98 c0
line cellar_plank_d 55,46 55,98 c0
poly cellar_arch 12,44 38,32 64,44 58,48 38,37 18,48 0
rect cellar_gap 30,86,16,12 0
ellipse cellar_ring 46,72,3,3 8 e0
poly step 24,102 52,102 56,108 20,108 8
poly door_east 250,102 250,38 306,38 306,102 6 e0
line east_stile 250,38 250,102 c0
line east_edge_lit 254,42 254,98 c14
rect east_panel_a 262,48,36,18 6 e0
rect east_panel_b 262,74,36,20 6 e0
poly old_hinges_top 250,48 266,50 266,56 250,56 0
poly old_hinges_bottom 250,80 266,82 266,88 250,88 0
dots old_hinges_studs 258,52 258,84 c7
ellipse knob_east 296,68,2,2 14
rect floor 0,102,320,34 6
rect floor_lit 120,102,80,10 mix:14,6@0.5
line plank_a 0,114 320,114 c0
line plank_b 0,126 320,126 c0
line plank_c_a 40,102 36,114 c0
line plank_c_b 96,102 100,114 c0
line plank_c_c 236,102 232,114 c0
line plank_c_d 282,102 288,114 c0
line plank_d_a 70,114 66,126 c0
line plank_d_b 180,114 184,126 c0
line plank_d_e 260,114 256,126 c0
dots mouse_hole 316,108 312,106 c0
rect soot 140,14,40,6 0`,
    cycles: [
      {
        name: "the banked fire",
        areas: ["banked_glow", "hearth_floorlit", "grate_glow"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      },
      {
        name: "the glint on the brass pot",
        areas: ["spark_tips"],
        colors: [15, 15, 14, 6],
        rest: 46,
        style: "rotate",
        sweep: true,
        ms: 110
      }
    ],
    loops: [],
    overlays: []
  },
  dining_room: {
    version: 1,
    shot: "lamplight; a candlelit dining room at night, a long cloth table with silver candlesticks, a cold hearth, a west door, a dark north passage and a stair rising to the hall; {table} {dining door} {hearth}; moves: the candle flames (the candle recipe: a flicker), the candlelight on cloth and glow (the lamplight recipe: a flicker), the sparkle on the silver (the sparkle recipe)",
    draw: `rect ceil 0,0,320,8 0
rect wall 0,8,320,62 8
line rail 0,26 320,26 c6
poly port 84,14 118,18 116,40 82,36 6 e0
poly portin 88,18 114,21 112,36 86,33 0
dots eyes 97,27 106,27 c9
rect wain 0,70,320,24 6
line wgroove1 40,70 40,94 c0
line wgroove2 130,70 130,94 c0
line wgroove3 220,70 220,94 c0
line wgroove4 300,70 300,94 c0
rect base 0,90,320,5 0
rect floor 0,94,320,42 6
line plank1 0,110 320,110 c0
line plank2 0,124 320,124 c0
line pseam1 70,94 56,136 c0
line pseam2 170,94 170,136 c0
line pseam3 268,94 284,136 c0
poly tshadow 84,124 246,124 264,134 64,134 0
poly door 12,32 58,28 58,94 12,94 6 e0
poly dpanel1 19,40 51,37 51,58 19,58 8
poly dpanel2 19,64 51,61 51,86 19,86 8
dots knob 50,62 c14
rect hearth_shelf 70,48,56,6 6 e0
rect hearth_body 76,54,44,40 6 e0
line grate1 88,84 108,84 c8
dots ash 90,86 98,84 106,86 c8
dots cold 94,74 104,78 c1
rect pass_ajar 134,30,54,64 0
rect pass_far 152,56,18,14 1
dots mote 161,62 c9
poly stairs 214,94 214,84 228,84 228,73 242,73 242,62 256,62 256,51 270,51 270,40 284,40 284,29 298,29 298,18 316,18 316,94 6 e0
line st1 214,84 228,84 c0
line st2 228,73 242,73 c0
line st3 242,62 256,62 c0
line st4 256,51 270,51 c0
line st5 270,40 284,40 c0
line st6 284,29 298,29 c0
rect st_ajar 288,0,32,16 0
line ban 208,74 306,10 c0
poly ttop 78,86 240,86 254,104 62,104 7 e0
poly tlit 116,88 206,88 214,97 108,97 14
poly tfront 62,104 254,104 247,126 69,126 7
poly tside 226,104 254,104 247,126 224,126 8
line fold1 110,108 108,122 c8
line fold2 163,108 163,124 c8
line fold3 216,108 218,122 c8
line tedge 62,104 254,104 c0
rect s1base 123,85,10,3 14
rect s1stem 126,75,4,10 14
rect s1cup 124,73,8,3 14
rect s1core 127,68,2,3 14
poly s1tipl 125,63 128,63 127,60 12
poly s1tipr 128,63 131,63 129,60 8
rect s2base 158,85,10,3 14
rect s2stem 161,71,4,14 14
rect s2cup 159,69,8,3 14
rect s2core 162,63,2,3 14
poly s2tipl 160,58 163,58 162,55 12
poly s2tipr 163,58 166,58 164,55 8
rect s3base 193,85,10,3 14
rect s3stem 196,77,4,8 14
rect s3cup 194,75,8,3 14
rect s3core 197,70,2,3 14
poly s3tipl 195,65 198,65 197,62 12
poly s3tipr 198,65 201,65 199,62 8
dots spark_core 128,80 127,80 129,80 128,79 128,81 c8
dots spark_mid 126,78 130,78 126,82 130,82 126,80 130,80 128,78 128,82 c8
dots spark_tip 124,80 123,80 132,80 133,80 128,76 128,75 128,84 128,85 c8`,
    cycles: [
      {
        name: "the candle flames",
        areas: ["s1tipl", "s1tipr", "s2tipl", "s2tipr", "s3tipl", "s3tipr"],
        colors: [12, 8],
        style: "flicker",
        ms: [500, 1600]
      },
      { name: "the candlelight", areas: ["tlit"], colors: [14, 6], style: "flicker", ms: [700, 2200] },
      {
        name: "the sparkle on the silver",
        areas: ["spark_core", "spark_mid", "spark_tip"],
        colors: [15, 15, 14, 8],
        rest: 46,
        style: "rotate",
        sweep: true,
        ms: 110
      }
    ],
    loops: [],
    overlays: []
  },
  servants_hall: {
    version: 1,
    shot: "lamplight; a narrow servants hall at night, shelves of tins and plates, one hanging oil lamp; {sardine tin}; moves: the lamp's flame (the candle recipe: a flicker), the lamplight on wall and floor (the candlelight recipe: a flicker)",
    draw: `rect wall 0,0,320,92 6
rect wall_shade_top 0,0,320,12 mix:6,0@0.5
poly corner_left 0,0 26,0 10,92 0,92 0
poly corner_right 320,0 294,0 310,92 320,92 0
rect window 236,14,34,30 1 e0
rect window_pane_l 240,18,12,22 9
rect window_pane_r 256,18,12,22 9
line window_bar_v 254,14 254,44 c0
line window_bar_h 236,29 270,29 c0
rect floor 0,92,320,44 6
rect floor_far 0,92,320,9 0
ellipse floor_lit 160,116,74,12 14
line board_1 0,104 320,104 c0
line board_2 0,118 320,118 c0
line board_3 40,92 28,136 c0
line board_4 120,92 116,136 c0
line board_5 200,92 206,136 c0
line board_6 280,92 292,136 c0
rect shelf_top 16,36,288,5 0
rect shelf_top_face 16,41,288,3 6 e0
rect shelf_low 16,68,288,5 0
rect shelf_low_face 16,73,288,3 6 e0
rect tin_1 26,22,12,14 7 e0
rect tin_1_lid 26,22,12,3 15 e0
rect tin_2 44,24,10,12 4 e0
rect tin_2_lid 44,24,10,3 12 e0
ellipse plate_1 78,30,11,3 15 e0
ellipse plate_1_in 78,29,6,1 7
rect tin_3 100,22,13,14 9 e0
rect tin_3_lid 100,22,13,3 11 e0
rect tin_4 128,25,9,11 7 e0
rect tin_5 30,54,11,14 11 e0
rect tin_5_lid 30,54,11,3 15 e0
ellipse plate_2 66,63,12,3 7 e0
rect tin_6 96,56,12,12 6 e0
rect tin_6_lid 96,56,12,3 7
rect tin_7 150,55,11,13 4 e0
rect tin_8 208,56,12,12 7 e0
rect tin_8_lid 208,56,12,3 15 e0
ellipse plate_3 246,63,11,3 15 e0
rect tin_9 272,54,12,14 9 e0
rect tin_9_lid 272,54,12,3 11 e0
ellipse plate_4 186,29,10,3 15 e0
rect tin_10 176,20,11,9 4 e0
rect tin_11 130,24,8,12 11 e0
ellipse wall_lit_l 108,24,26,10 14
ellipse wall_lit_r 214,26,24,9 14
line chain 160,0 160,22 c0
ellipse lamp_glow_outer 160,34,34,16 6
ellipse lamp_glow 160,32,22,10 14
poly lamp_shade 144,34 176,34 168,24 152,24 6 e0
line lamp_shade_rim 144,34 176,34 c0
ellipse flame 160,42,4,6 12
rect flame_core 159,41,2,3 14
rect flame_tip_l 156,36,2,3 12
rect flame_tip_r 162,36,2,3 6
rect floor_patch 138,108,44,6 14
dots wall_cracks 60,50 62,52 232,50 90,14 300,80 c0`,
    cycles: [
      {
        name: "the lamp's flame",
        areas: ["flame_tip_l", "flame_tip_r"],
        colors: [12, 6],
        style: "flicker",
        ms: [500, 1600]
      },
      {
        name: "the lamplight",
        areas: ["floor_patch", "wall_lit_l", "wall_lit_r", "lamp_glow", "floor_lit"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      }
    ],
    loops: [],
    overlays: [{ object: "sardine_tin", at: [116, 52] }]
  },
  hall: {
    version: 1,
    shot: "lamplight; a grand manor hall at night with a marble stair, a great ticking clock above and a clockwork cat by the east door; {clockwork cat}, {hall door}, {study door}, {attic door}; moves: the wall lamp's flame (the candle recipe: a flicker), the pendulum (a slow swing), the lamplight (the candlelight recipe: a flicker)",
    draw: `rect wall 0,0,320,96 6
rect wall_dark 0,0,320,10 0
line wall_panel_a 30,14 30,90 c0
line wall_panel_b 290,14 290,90 c0
rect wainscot 0,84,320,12 6
line wainscot_line 0,84 320,84 c0
rect ceiling_band 0,0,320,6 0
rect floor 0,96,320,40 6
rect floor_light 0,108,320,10 mix:6,14@0.5
line floorboard_a 0,120 320,120 c0
line floorboard_b 0,132 320,132 c0
poly stair 150,96 250,96 262,136 138,136 8 e0
poly stair_face 150,96 250,96 252,104 148,104 7
rect step1 150,104,100,6 7
rect step2 146,112,108,6 8
rect step3 142,120,116,6 7
rect step4 138,128,124,8 8
line stair_edge1 148,104 252,104 c0
line stair_edge2 144,112 256,112 c0
line stair_edge3 140,120 260,120 c0
line stair_edge4 136,128 264,128 c0
rect clock_body 138,10,44,34 6 e0
rect clock_face 144,16,32,20 15 e0
dots clock_ticks 149,19 160,17 171,19 147,26 173,26 149,33 160,35 171,33 c0
line clock_hand_a 160,26 160,20 c0
line clock_hand_b 160,26 166,29 c0
rect clock_base 134,44,52,6 0
line pendulum_rod 160,50 160,74 c14
ellipse pendulum_bob 160,76,5,5 14 e0
rect pendulum_case 152,50,16,28 mix:6,0@0.5
rect hall_door 18,52,34,44 0 e14
rect hall_door_panel 22,56,26,36 6 e0
rect hall_door_panel2 26,60,18,28 0
rect hall_door_knob 46,74,3,3 14
rect study_door 268,52,34,44 0 e14
rect study_door_panel 272,56,26,36 6 e0
rect study_door_panel2 276,60,18,28 0
rect study_door_knob 274,74,3,3 14
rect attic_door 146,44,28,14 0 e14
rect attic_door_panel 149,46,22,10 6 e0
rect attic_door_open 146,44,28,14 0
poly attic_door_open_panel 146,44 158,40 158,56 146,58 6 e0
rect attic_door_dark 158,44,16,12 0
rect lamp_bracket 78,30,10,3 0
line lamp_arm 83,33 83,40 c0
poly lamp_shade 74,46 92,46 88,38 78,38 14 e0
ellipse lamp_flame 83,33,3,4 12
rect lamp_core 82,32,2,2 14
rect light_pool 40,96,90,10 mix:14,6@0.5
poly light_wedge 70,46 96,46 120,96 44,96 14
rect light_wedge_dim 70,46,26,50 mix:14,6@0.5
poly clockwork_cat 246,88 262,88 264,98 254,102 244,98 245,90 0 e8
ellipse cat_head 254,84,6,5 0 e8
poly cat_ear_a 250,81 252,76 254,81 0
poly cat_ear_b 255,81 258,76 260,81 0
line cat_tail 246,96 240,88 242,84 c0
dots cat_eye 252,84 257,84 c10
rect cat_key 265,92,4,3 8
line cat_key_stem 261,93 265,93 c8
dots floor_crack 60,124 61,125 130,116 200,128 288,120 c0
dots dust 40,60 120,70 210,55 c8`,
    cycles: [
      {
        name: "the lamp flame",
        areas: ["lamp_flame"],
        colors: [12, 14],
        style: "flicker",
        ms: [500, 1600]
      },
      {
        name: "the lamplight",
        areas: ["light_wedge", "light_pool", "lamp_shade"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      },
      { name: "the pendulum", areas: ["pendulum_bob"], colors: [14, 6], style: "pingpong", ms: 900 }
    ],
    loops: [],
    overlays: []
  },
  study: {
    version: 1,
    shot: "lamplight; Plumb's 1851 study, an inspector dozing at his desk between two green-shaded lamps; {inspector plumb} {desk} {bedroom door} {hall doorway} the {ledgers} and the {glass}; moves: the lamps' flames (the candle recipe: a flicker), the lamplight on wall and floor (the candlelight recipe: a flicker)",
    draw: `rect wall 0,0,320,90 6
rect wall_shade_l 0,0,36,90 mix:0,6@0.5
rect wall_shade_r 284,0,36,90 mix:0,6@0.5
rect floor 0,90,320,46 8
line plank_1 0,103 320,101 c0
line plank_2 0,117 320,115 c0
line plank_3 0,128 320,127 c0
dots floor_nicks 60,110 150,122 255,108 110,131 c0
rect hall_doorway 2,26,26,84 0
line hall_trim_1 28,24 28,110 c14
line hall_trim_2 2,24 28,24 c14
rect bedroom_door 140,14,46,78 6 e0
rect bedroom_door_panel_1 148,24,13,20 8
rect bedroom_door_panel_2 167,24,13,20 8
rect bedroom_door_panel_3 148,52,13,28 8
rect bedroom_door_panel_4 167,52,13,28 8
ellipse bedroom_door_knob 179,52,2,2 14
rect shelf 206,18,96,6 6
rect book_1 210,4,5,14 4
rect book_2 216,2,4,16 2
rect book_3 221,6,6,12 14
rect book_4 228,3,5,15 1
rect book_5 234,7,7,11 5
rect book_6 246,5,4,13 12
rect book_7 251,2,6,16 2
rect book_8 258,6,5,12 4
rect book_9 264,4,6,14 14
rect book_10 276,6,8,12 1
rect side_table 22,80,46,9 6 e0
rect side_table_leg_1 26,89,5,34 6
rect side_table_leg_2 59,89,5,34 6
line side_table_brace 26,108 64,108 c0
rect lamp1_base 37,72,14,8 14
ellipse lamp1_base_round 44,72,8,3 6
line lamp1_stem 44,52 44,72 c14
poly lamp1_shade 30,52 58,52 52,38 36,38 2 e0
line lamp1_shade_rim 30,52 58,52 c10
ellipse lamp1_glow 44,58,24,12 mix:14,6@0.5
ellipse lamp1_flame 44,64,3,5 12
rect lamp1_flame_core 43,63,2,3 14
poly lamp1_tip_l 41,59 44,59 42,55 12
poly lamp1_tip_r 44,59 47,59 46,55 2
rect desk 152,84,112,36 6 e0
rect desk_top 146,76,124,9 14
rect desk_drawer_1 160,93,46,10 8
rect desk_drawer_2 216,93,40,10 8
rect desk_drawer_3 160,107,46,8 8
rect desk_drawer_4 216,107,40,8 8
dots desk_knobs 182,97 236,97 182,110 236,110 c14
rect desk_open 152,84,112,36 6 e0
rect desk_open_top 146,76,124,9 14
rect desk_open_hole 160,92,46,12 0
rect desk_open_drawer 162,100,42,10 8 e0
rect desk_open_hole_2 216,93,40,9 8
dots desk_open_knobs 236,96 182,105 c14
rect ledger_1 160,68,16,8 7
rect ledger_2 162,62,14,6 15
rect ledger_3 164,58,12,4 7
rect glass 226,64,8,12 11
rect glass_base 224,76,12,2 9
line pen_pot 120,66 128,66 c14
rect pen_pot_body 119,66,10,10 4
line chair_back 84,52 84,90 c6
line chair_back_top 84,52 66,56 c6
rect chair_seat 70,86,34,8 6 e0
rect chair_leg_1 72,94,5,28 6
rect chair_leg_2 96,94,5,28 6
poly plumb_torso 84,60 112,60 118,90 78,90 1 e0
line plumb_arm 108,68 142,74 c1
dots plumb_hand 142,74 144,74 c12
line plumb_pen 144,74 152,66 c14
ellipse plumb_head 98,46,9,10 12
ellipse plumb_hair 98,40,8,4 8
line plumb_nose 106,48 109,50 c12
ellipse lamp2_base 236,66,9,4 14
line lamp2_stem 236,46 236,66 c14
poly lamp2_shade 222,46 250,46 244,32 228,32 2 e0
line lamp2_shade_rim 222,46 250,46 c10
ellipse lamp2_glow 236,52,22,11 mix:14,6@0.5
ellipse lamp2_flame 236,42,3,5 12
rect lamp2_flame_core 235,41,2,3 14
poly lamp2_tip_l 233,37 236,37 234,33 12
poly lamp2_tip_r 236,37 239,37 238,33 2
ellipse floor_light_1 210,112,36,7 14
ellipse floor_light_2 46,122,26,5 14
poly wall_patch 190,20 268,20 258,44 200,44 mix:14,6@0.5
line rug_edge_1 120,124 250,122 c4
line rug_edge_2 112,132 258,130 c4
dots candle_wax 196,70 198,72 194,73 c15`,
    cycles: [
      {
        name: "the lamps' flames",
        areas: ["lamp1_tip_l", "lamp1_tip_r"],
        colors: [12, 2],
        style: "flicker",
        ms: [500, 1600]
      },
      {
        name: "the lamplight",
        areas: [
          "lamp1_glow",
          "lamp2_glow",
          "floor_light_1",
          "floor_light_2",
          "wall_patch",
          "desk_top",
          "desk_open_top"
        ],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      }
    ],
    loops: [],
    overlays: [{ object: "plum_brandy", at: [182, 60] }]
  },
  bedroom: {
    version: 1,
    shot: "lamplight; an inspector's curtained bedroom at night, {bed}, {dresser}, {window}, {candle}, {silver watch}; moves: the candle flame (the candle recipe: a flicker), the lamplight (the candlelight recipe: a flicker)",
    draw: `rect wall 0,0,320,96 6
rect wall_upper 0,0,320,18 0
rect floor 0,96,320,40 6
line wall_seam 0,64 320,64 c0
line floor_back 0,96 320,96 c0
line plank_1 18,112 302,110 c0
line plank_2 0,126 320,124 c0
line plank_3 84,96 60,136 c0
line plank_4 160,96 152,136 c0
line plank_5 238,96 266,136 c0
rect lit_floor 132,101,96,22 14
ellipse glow_halo 153,78,26,16 14
rect wall_patch 128,34,52,42 14
rect window_frame 224,14,64,56 0
rect window_pane 229,19,54,46 mix:1,9@0.5
ellipse moon 266,31,6,6 15
line pane_bar_v 256,19 256,65 c0
line pane_bar_h 229,42 283,42 c0
poly curtain_l 218,12 240,12 236,72 216,72 4 e0
poly curtain_r 274,12 294,12 298,72 278,72 4 e0
line curtain_fold_l 229,18 225,66 c0
line curtain_fold_r 286,18 290,66 c0
poly bed_head 8,34 46,30 46,96 8,96 6 e0
rect bed_base 12,78,132,26 4 e0
poly bed_blanket 10,66 138,62 142,96 10,96 4 e0
poly blanket_fold 20,74 132,70 132,78 20,82 0
poly pillow 22,58 72,54 78,72 24,74 7 e0
line dent_1 76,80 104,78 c0
line dent_2 82,88 118,86 c0
rect side_table 132,84,36,20 6 e0
rect table_top 128,80,44,6 14
rect candle_stick 146,58,12,22 14 e0
line candle_edge 149,60 149,78 c6
line candle_edge2 155,60 155,78 c6
ellipse candle_flame 152,50,5,7 12
rect candle_core 151,49,2,3 14
poly candle_tip_l 147,43 151,46 148,49 12
poly candle_tip_r 153,46 157,43 156,49 6
rect dresser_body 190,66,102,52 6 e0
rect dresser_top 184,59,114,8 14 e0
line dresser_face 196,82 286,82 c0
line dresser_face2 196,101 286,101 c0
rect drawer_knob_1 236,74,4,4 14
rect drawer_knob_2 236,93,4,4 14
line dresser_grain 206,73 226,73 c0
line dresser_grain2 252,92 276,92 c0
line dresser_grain3 206,111 228,111 c0
poly rug 108,112 214,112 244,132 72,132 5 e0
line rug_stripe_1 112,120 222,120 c0
line rug_stripe_2 96,127 232,127 c0
rect shadow_left 0,0,12,136 0
rect shadow_right 308,0,12,136 0
dots dust_motes 139,44 164,36 178,58 c0`,
    cycles: [
      {
        name: "the candle's lean",
        areas: ["candle_tip_l", "candle_tip_r"],
        colors: [12, 6],
        style: "flicker",
        ms: [500, 1600]
      },
      {
        name: "the lamplight",
        areas: ["glow_halo", "wall_patch", "lit_floor", "table_top", "dresser_top"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      }
    ],
    loops: [],
    overlays: [{ object: "silver_watch", at: [231, 43] }]
  },
  attic: {
    version: 1,
    shot: "moonlight; a dusty attic under the roof beams, round window, trunks, a low table awaiting the clock; {hartley clock} stands on the table (carried sprite); {stairs} lead down; moves: the dust motes in the moonbeam (the dust recipe: a pingpong)",
    draw: `rect wall 0,0,320,100 1
poly roof_left 0,0 132,0 0,56 0
line ridge 132,1 188,1 c0
line beam_left_1 26,14 64,40 c0
line beam_right_1 294,14 256,40 c0
line post_left 64,40 64,100 c0
line post_right 256,40 256,100 c0
ellipse glow 160,30,36,28 mix:1,9@0.5
ellipse win_rim 160,29,18,18 0
ellipse win 160,29,14,14 15
line win_bar_v 160,15 160,43 c0
line win_bar_h 146,29 174,29 c0
ellipse moonlet 166,24,5,5 9
poly shaft_outer 150,46 176,46 238,124 92,124 mix:1,9@0.5
poly shaft_inner 156,46 172,46 214,120 118,120 9
rect floor 0,100,320,36 mix:0,1@0.5
rect floor_far 0,100,320,6 9
rect floor_mid 0,106,320,10 1
line plank_1 0,120 320,120 c0
line plank_2 0,128 320,128 c0
line plank_joint_a 70,106 62,120 c0
line plank_joint_b 190,106 198,120 c0
line plank_joint_c 130,120 124,136 c0
line plank_joint_d 260,120 266,136 c0
ellipse floor_patch 166,121,54,9 9
poly stairwell 0,104 62,104 42,136 0,136 0
line stair_edge 0,104 62,104 c9
line step_1 8,112 50,112 c9
line step_2 6,120 42,120 c9
line step_3 4,128 32,128 c9
rect trunk_big 232,80,54,26 1 e0
line trunk_big_lid 232,90 286,90 c0
line trunk_big_strap1 248,80 248,106 c0
line trunk_big_strap2 270,80 270,106 c0
rect trunk_top 242,58,34,22 1 e0
line trunk_top_lid 242,68 276,68 c0
line trunk_top_strap 259,58 259,80 c0
rect trunk_left 14,88,50,26 1 e0
line trunk_left_lid 14,98 64,98 c0
line trunk_left_strap 39,88 39,114 c0
rect box_mid 76,84,28,18 1 e0
line box_mid_lid 76,92 104,92 c0
rect table_top 126,68,76,7 9 e0
rect table_leg_l 132,75,7,32 1 e0
rect table_leg_r 188,75,7,32 1 e0
line table_stretch 139,92 188,92 c0
ellipse table_shadow 164,110,52,5 0
dots dust 142,58 172,66 156,80 188,88 134,76 168,96 150,108 198,104 c1
line cobweb_a 0,56 30,40 c7
line cobweb_b 30,40 34,66 c7
line cobweb_c 0,56 34,66 c7
line beam_nail_1 60,34 62,36 c9
line beam_nail_2 254,34 256,36 c9`,
    cycles: [
      {
        name: "the dust",
        areas: ["dust"],
        colors: [1, 1, 1, 15, 9],
        style: "pingpong",
        scatter: true,
        ms: 380
      }
    ],
    loops: [],
    overlays: [{ object: "hartley_clock", at: [157, 52] }]
  }
};

export const endings = {
  take_clock: {
    version: 1,
    shot: "gaslight; a thief seen from behind carries the Hartley clock home up a gaslit 1851 street at night; moves: the two gas lamps (the candle recipe: a flicker), the clock's glint (the sparkle recipe: a chase)",
    draw: `rect sky 0,0,320,66 0
dots stars 32,10 96,16 150,8 228,14 292,9 c7
poly roof_far 0,66 26,52 48,64 78,50 108,66 142,57 178,66 214,53 244,65 276,54 320,62 320,80 0,80 8
poly bld_l 0,20 62,20 68,44 68,80 0,80 6 e0
poly roof_l 0,20 62,20 31,6 6 e0
rect win_l1 12,36,9,11 14
rect win_l2 36,54,8,10 0
rect win_l3 16,58,8,10 0
line brick_l1 6,46 26,46 c0
line brick_l2 40,32 58,32 c0
poly bld_r 258,28 320,22 320,80 254,80 8 e0
rect win_r1 284,42,8,10 14
rect win_r2 302,60,7,9 0
line brick_r1 268,34 312,30 c0
rect band_far 0,78,320,9 8
rect ground 0,87,320,49 6
ellipse pool_l 64,117,36,9 mix:14,6@0.5
ellipse pool_r 256,117,36,9 mix:14,6@0.5
line cob1 20,102 96,102 c8
line cob2 130,98 210,98 c8
line cob3 236,104 306,104 c8
line cob4 10,124 140,124 c0
line cob5 180,124 312,124 c0
line cob6 60,112 110,112 c0
line cob7 210,112 268,112 c0
ellipse glow_l 64,52,19,14 mix:14,6@0.5
ellipse glow_r 256,52,19,14 mix:14,6@0.5
rect post_l 62,60,4,50 0
rect base_l 57,109,14,5 0
poly cap_l 54,45 74,45 64,35 0
rect lamp_l 58,47,12,11 0
rect flame_l 60,49,8,7 14
rect post_r 254,60,4,50 0
rect base_r 249,109,14,5 0
poly cap_r 246,45 266,45 256,35 0
rect lamp_r 250,47,12,11 0
rect flame_r 252,49,8,7 14
poly arm_l 141,86 131,103 136,107 148,90 0
poly coat 137,78 183,78 189,118 131,118 0
poly leg_l 143,118 154,118 151,133 141,133 0
poly leg_r 166,118 177,118 180,133 169,133 0
poly arm_r 177,85 190,100 185,105 173,91 0
ellipse head 160,68,7,8 0
line seam 160,80 160,114 c6
line collar 152,77 168,77 c6
ellipse clock 191,103,10,12 6 e0
ellipse face 191,103,6,8 15
line hand1 191,103 191,98 c0
line hand2 191,103 194,105 c0
rect crown 188,89,6,3 6
dots spk_core 205,88 204,88 206,88 205,87 205,89 c0
dots spk_mid 203,86 207,86 203,90 207,90 201,88 209,88 205,84 205,92 c0
dots spk_tips 199,88 211,88 205,81 205,95 c0`,
    cycles: [
      {
        name: "the gas lamps",
        areas: ["flame_l", "flame_r"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      },
      {
        name: "the clock's glint",
        areas: ["spk_core", "spk_mid", "spk_tips"],
        colors: [15, 15, 14, 0],
        rest: 46,
        style: "rotate",
        sweep: true,
        ms: 110
      }
    ],
    loops: []
  },
  take_watch: {
    version: 1,
    shot: "lamplight; Inspector Plumb, huge and black, catching the little thief by the collar in his lamplit bedroom; moves: the lamp flame (the candle recipe: a flicker), the lamp light (the lamplight recipe: a flicker)",
    draw: `rect wall 0,0,320,92 mix:6,0@0.5
line bb 0,90 320,90 c0
rect floor 0,92,320,44 6
line plank_a 0,108 320,104 c0
line plank_b 0,124 320,120 c0
line grain_a 30,116 52,115 c0
line grain_b 240,112 268,111 c0
rect win_frame 14,14,60,52 0
rect win 17,17,54,46 1
ellipse moon 34,30,6,6 15
dots winstars 22,22 60,26 52,44 c15
line vbar 44,17 44,63 c0
line hbar 17,40 71,40 c0
rect sill 12,66,64,4 6
poly curt_l 8,12 24,12 22,70 6,70 6 e0
line fold_l1 13,16 12,64 c0
line fold_l2 19,16 18,66 c0
poly curt_r 56,12 72,12 78,70 60,70 6 e0
line fold_r1 63,16 64,66 c0
line fold_r2 69,16 71,64 c0
rect headpost 8,58,12,40 6 e0
dots headknob 14,56 c0
poly blanket 6,96 100,96 104,120 2,120 4 e0
poly beddent 30,97 66,97 56,105 38,105 0
line dent_a 24,101 30,106 c0
line dent_b 72,101 66,106 c0
rect pillow 12,88,26,9 mix:14,6@0.5 e0
rect leg_a 10,120,6,8 0
rect leg_b 88,120,6,8 0
ellipse wallglow 157,40,32,20 mix:14,6@0.5
rect dtop 104,62,70,5 6 e0
rect dresser 108,67,62,40 6 e0
line drw_a 112,80 166,80 c0
line drw_b 112,93 166,93 c0
dots knobs 134,74 144,74 134,87 144,87 134,100 144,100 c14
ellipse watchspot 130,60,7,2 0
line chainhint 124,59 136,60 c0
ellipse glow 157,36,15,11 mix:14,6@0.5
rect lampbase 152,48,11,12 4 e0
poly shade 149,33 165,33 161,46 153,46 14 e0
ellipse flame 157,27,3,4 12
rect fcore 156,27,2,2 14
line tip_l 155,23 157,20 c12
line tip_r 158,20 160,23 c6
poly lpatch 128,100 198,100 216,132 110,132 mix:14,6@0.5
rect door 268,20,46,92 6 e0
poly doopen 268,20 277,27 277,106 268,112 0
line door_p1 284,32 306,32 c0
line door_p2 284,58 306,58 c0
line door_p3 284,88 306,88 c0
dots knob 282,72 c14
poly p_leg_l 218,86 231,86 233,116 221,116 0
poly p_leg_r 238,86 250,86 252,116 240,116 0
poly p_body 213,44 253,44 257,88 209,88 0
poly p_arm 214,52 188,64 191,73 216,62 0
ellipse p_head 233,32,10,10 0
line rim_body 213,46 209,86 c14
line rim_head 225,24 218,29 c14
ellipse p_hand 189,66,4,4 0
poly t_leg_l 185,104 196,104 197,116 187,116 6 e0
poly t_leg_r 199,104 209,104 211,116 201,116 6 e0
poly t_body 184,70 207,70 209,105 182,105 6 e0
ellipse t_head 195,60,6,6 6 e0
line t_arm 203,74 190,63 c0
line wrist 198,66 193,62 c14
poly rat 56,126 78,126 73,121 63,121 0
line rattail 56,125 48,128 c0
dots rateye 74,123 c4`,
    cycles: [
      {
        name: "the lamp flame",
        areas: ["tip_l", "tip_r"],
        colors: [12, 6],
        style: "flicker",
        ms: [500, 1600]
      },
      {
        name: "the lamp light",
        areas: ["glow", "wallglow", "lpatch", "shade"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      }
    ],
    loops: []
  },
  drink_brandy: {
    version: 1,
    shot: "lamplight; tax inspector Plumb looming over the brandy-stupefied thief slumped in his chair at dawn; moves: the two green-shaded lamps (the candlelight recipe: a flicker)",
    draw: `rect wall 0,0,320,100 6
rect floor 0,100,320,36 mix:6,0@0.5
line floorboard_a 0,116 320,116 c0
line floorboard_b 0,128 320,128 c0
rect win_frame 16,6,84,66 0
rect win_dawn 20,10,76,58 9
ellipse dawn_sun 46,58,13,8 15
poly dawn_hill 20,50 42,42 66,55 96,46 96,68 20,68 1
line muntin_v 56,10 56,68 c0
line muntin_h 20,40 96,40 c0
rect sill 12,70,92,6 6
poly dawn_beam 22,101 94,101 134,135 46,135 9
rect frame_gold 110,16,20,24 14 e0
rect portrait 114,20,12,16 1 e0
rect back_panel_1 8,84,4,16 0
rect back_panel_2 100,80,4,20 0
rect desk_top 150,96,170,9 6 e0
rect desk_front 150,105,170,31 mix:6,0@0.5
line desk_edge 150,100 320,100 c0
rect ledger_a 164,84,28,12 7 e0
rect ledger_b 168,74,21,10 15 e0
line ledger_lines 168,79 189,79 c8
rect ledger_c 254,86,32,10 8 e0
line ledger_c_line 258,91 282,91 c7
ellipse inkwell 232,93,4,3 0
rect lamp1_stem 193,68,4,24 0
poly shade1 181,68 209,68 203,52 187,52 2 e0
ellipse glow1 195,70,13,5 14
rect lamp2_stem 297,72,4,20 0
poly shade2 286,72 314,72 309,58 291,58 2 e0
ellipse glow2 300,74,11,4 14
rect chair_back 118,52,42,42 4 e0
rect chair_seat 112,92,54,14 4 e0
rect chair_leg_a 116,106,6,22 0
rect chair_leg_b 156,106,6,22 0
poly sleeper_body 122,76 162,76 167,108 117,108 1 e0
ellipse sleeper_head 143,70,8,6 12 e0
poly sleeper_arm 154,82 163,82 166,106 159,106 1
poly sleeper_legs 124,108 160,108 165,128 119,128 0
poly plumb_coat 224,44 268,44 274,98 218,98 0 e0
poly plumb_shirt 240,44 254,44 250,66 244,66 15
poly plumb_arm_paper 264,50 287,66 282,73 260,58 0
poly plumb_arm_down 222,50 211,84 218,87 229,56 0
poly paper 282,64 297,70 292,85 277,79 15 e0
line paper_line_1 284,71 292,74 c8
line paper_line_2 282,76 290,79 c8
ellipse plumb_head 246,30,9,10 12 e0
line plumb_hair_l 238,27 240,33 c0
line plumb_hair_r 254,27 252,33 c0
rect plumb_leg_a 232,96,13,28 0
rect plumb_leg_b 250,96,13,28 0
rect shoe_a 228,124,17,6 0
rect shoe_b 248,124,17,6 0
dots ledger_ink 176,80 183,80 c0`,
    cycles: [
      {
        name: "the lamplight",
        areas: ["glow1", "glow2"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 1900]
      }
    ],
    loops: []
  }
};

export const cover = {
  shot: "the dwarf; gaslight palette; a tiny burglar with a sack stands before the vast dark manor where the Hartley clock glows in the upper storey, coal chute open below; will he get it back before the house wakes?; moves: the lamps (the candle recipe: a flicker), the clock's glint (the sparkle recipe), the cat's eyes (the blink recipe), chimney smoke (the smoke recipe)",
  draw: `rect sky 0,120,480,200 0
dots stars_a 60,148 150,138 214,166 332,148 420,176 386,196 c15
dots stars_b 110,192 262,150 380,152 30,212 240,140 c7
ellipse moon 100,162,17,17 15
rect ground 0,320,480,150 8
rect band 0,400,480,70 6
rect hshadow 108,344,264,12 0
rect wingl 76,245,56,100 6 e0
rect wingr 348,245,56,100 6 e0
rect house 120,195,240,150 6 e0
poly roof 108,196 240,126 372,196 8 e0
poly roofl 68,246 104,214 140,246 8 e0
poly roofr 340,246 376,214 412,246 8 e0
rect chim1 158,158,16,42 8 e0
rect chim2 300,150,18,52 8 e0
line brick1 128,292 352,292 c0
line brick2 128,322 352,322 c0
rect win_dark 158,238,28,30 0
line wdbar_v 172,238 172,268 c8
line wdbar_h 158,253 186,253 c8
rect win_lit 292,238,32,32 14 e0
line wlbar_v 308,238 308,270 c0
line wlbar_h 292,254 324,254 c0
ellipse pool 308,352,26,7 14
ellipse clock 240,248,27,27 14 e0
dots ticks 240,227 262,248 240,269 218,248 c0
line hand1 240,248 240,231 c0
line hand2 240,248 253,254 c0
dots spark_core 228,236 228,235 228,237 227,236 229,236 c14
dots spark_mid 226,234 230,234 226,238 230,238 224,236 232,236 228,232 228,240 c14
dots spark_tips 223,236 233,236 228,231 228,241 c14
poly door 224,304 240,290 256,304 256,345 224,345 0
poly chute 146,332 182,332 172,306 156,306 0
dots coals 158,333 168,334 176,333 163,330 c8
dots cateyes 163,318 173,318 c14
ellipse bshadow 352,426,22,4 0
rect bleg1 344,408,7,16 0
rect bleg2 356,408,7,16 0
poly bbody 342,370 362,370 366,408 338,408 0
ellipse bhead 352,362,6,7 0
poly bhat 344,357 360,357 356,349 348,349 0
poly barm 342,374 350,378 336,400 330,397 0
ellipse sack 374,402,11,9 0
rect lpole 84,252,7,128 0
rect lbase 78,380,20,6 0
rect lhead 74,240,26,12 6 e0
ellipse lampglow 87,252,9,8 14
ellipse lpool 87,392,30,6 14`,
  cycles: [
    {
      name: "the lamps",
      areas: ["win_lit", "pool", "lampglow", "lpool"],
      colors: [14, 6],
      style: "flicker",
      ms: [700, 2200]
    },
    {
      name: "the clock glint",
      areas: ["spark_core", "spark_mid", "spark_tips"],
      colors: [15, 15, 11, 14],
      rest: 46,
      style: "rotate",
      sweep: true,
      ms: 110
    },
    { name: "the cat's eyes", areas: ["cateyes"], colors: [14, 0], style: "blink", ms: 900 }
  ],
  loops: [
    {
      name: "chimney smoke",
      at: [301, 124],
      frames: [
        [
          "................",
          "................",
          "....8....8......",
          "................",
          "...8....8.......",
          "................",
          "....8..8........",
          "................",
          "...88..8........",
          "................",
          "....777.........",
          ".....7..........",
          "....77..........",
          "....777.........",
          ".....77.........",
          ".....77.........",
          "......77........",
          "......77........",
          "......777.......",
          ".......77.......",
          ".......77.......",
          ".......77.......",
          ".......77.......",
          ".......77.......",
          ".......77.......",
          ".......77......."
        ],
        [
          "................",
          "................",
          "......8....8....",
          "................",
          ".......8....8...",
          "................",
          "........8..8....",
          "................",
          "........8..88...",
          "................",
          ".........777....",
          ".........7......",
          "........77......",
          "........777.....",
          "........77......",
          "........77......",
          ".......77.......",
          ".......77.......",
          ".......777......",
          "......77........",
          "......77........",
          "......77........",
          "......77........",
          "......77........",
          "......77........",
          "......77........"
        ],
        [
          "................",
          "................",
          "....8.....8.....",
          "................",
          ".....8.....8....",
          "................",
          "......8...8.....",
          "................",
          ".....88...8.....",
          "................",
          "......777.......",
          ".......7........",
          "......77........",
          "......777.......",
          "......77........",
          "......77........",
          ".....77.........",
          ".....77.........",
          ".....777........",
          "....77..........",
          "....77..........",
          "....77..........",
          "....77..........",
          "....77..........",
          "....77..........",
          "....77.........."
        ],
        [
          "................",
          "................",
          ".....8....8.....",
          "................",
          "....8.....8.....",
          "................",
          ".....8..8.......",
          "................",
          "....88...8......",
          "................",
          ".....777........",
          "......7.........",
          ".....77.........",
          ".....777........",
          "......77........",
          "......77........",
          ".....77.........",
          ".....77.........",
          ".....777........",
          "......77........",
          "......77........",
          "......77........",
          "......77........",
          "......77........",
          "......77........",
          "......77........"
        ],
        [
          "................",
          "................",
          "......8...8.....",
          "................",
          ".......8...8....",
          "................",
          ".......8..8.....",
          "................",
          "........8.88....",
          "................",
          "........777.....",
          "........7.......",
          ".......77.......",
          ".......777......",
          ".......77.......",
          ".......77.......",
          "......77........",
          "......77........",
          "......777.......",
          ".....77.........",
          ".....77.........",
          ".....77.........",
          ".....77.........",
          ".....77.........",
          ".....77.........",
          ".....77........."
        ],
        [
          "................",
          "................",
          "....8....8......",
          "................",
          "...8......8.....",
          "................",
          "....8...8.......",
          "................",
          "....88...8......",
          "................",
          "....777.........",
          ".....7..........",
          "....77..........",
          ".....77.........",
          ".....77.........",
          ".....77.........",
          "......77........",
          "......77........",
          "......777.......",
          ".......77.......",
          ".......77.......",
          ".......77.......",
          ".......77.......",
          ".......77.......",
          ".......77.......",
          ".......77......."
        ]
      ],
      style: "loop",
      ms: 280
    }
  ],
  titleAt: "top"
};

export const boxart = {
  shot: "cellar palette; a small thief silhouette dwarfed by the great glowing Hartley clock in an open coal cellar, the brass cat watching; can one person carry it out before the house wakes?",
  draw: `rect backdrop 0,0,480,305 0
rect far_wall 40,0,400,200 1
line mortar_1 40,40 440,40 c8
line mortar_2 40,80 440,80 c8
line mortar_3 40,120 440,120 c8
line mortar_4 40,160 440,160 c8
line mortar_5 60,8 60,200 c8
line mortar_6 140,8 140,200 c8
line mortar_7 220,8 220,200 c8
line mortar_8 300,8 300,200 c8
line mortar_9 380,8 380,200 c8
poly chute 330,0 430,0 400,66 340,52 0 e8
poly chute_light 352,10 408,10 392,44 356,36 9
rect chute_flap 330,0,110,10 8
line chute_hinge 336,6 434,6 c0
ellipse glow_outer 235,140,128,116 14
ellipse glow_inner 235,140,108,98 12
ellipse clock_rim 235,140,96,88 6
ellipse clock_face 235,140,80,72 15
ellipse clock_inner 235,140,66,58 11
dots ticks 235,88 271,98 297,124 307,140 297,176 271,196 235,204 199,196 173,176 163,140 173,96 199,92 c0
line hand_min 235,142 235,100 c0
line hand_hour 235,142 205,116 c0
ellipse hub 235,142,6,6 0
ellipse hub_glint 233,140,2,2 15
poly hands_rim 232,142 238,142 237,150 233,150 6
rect floor_far 0,218,480,26 1
rect floor_mid 0,244,480,28 8
rect floor_near 0,272,480,33 6
line floor_mark1 60,232 180,232 c8
line floor_mark2 300,258 430,258 c1
line floor_mark3 40,286 140,286 c8
dots coals 120,284 150,292 340,280 390,290 200,296 c0
poly sack 96,238 128,238 124,268 100,268 6 e0
line sack_tie 100,238 124,238 c14
ellipse thief_head 148,206,10,11 0
poly thief_body 136,216 162,216 168,256 130,256 0
line arm_reach 160,224 196,206 c0
line arm_back 138,226 118,244 c0
line leg_l 138,256 132,286 c0
line leg_r 158,256 166,286 c0
line rim_edge 152,208 160,216 164,252 c14
line rim_arm 162,222 194,205 c14
rect lamp_base 36,196,26,10 6
ellipse lamp_glow 49,178,22,18 14
ellipse lamp_core 49,178,12,10 15
rect lamp_stem 45,186,8,10 6
line lamp_flame 49,168 49,174 c14
ellipse cat_body 396,236,26,12 0
poly cat_head 380,214 400,214 390,232 0
poly cat_ear1 382,214 386,202 392,214 0
poly cat_ear2 392,214 398,202 402,214 0
line cat_tail 420,234 436,214 c0
dots cat_eyes 388,210 396,210 c10
line eye_glint 388,210 396,210 c2
dots dust 180,70 205,55 285,60 c7
line stair_edge 0,218 60,218 96,240 c8`,
  titleAt: "bottom"
};

// The colour the cover and the box art stand on, as the world states it (BRIEF.md §7); a world that states none has none: the game measures it from the rooms.
export const bg = 6;
