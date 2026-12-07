// Pictures for "The Curfew at Pell House" (shared by the world's languages): one per room (8) and one per ending (2), as the world's AI drew them in the short notation
// (BRIEF.md §7); the poster of its page (cover) and its box art. Written by tools/world.mjs add from the hand-in.

export default {
  cellar: {
    version: 1,
    shot: "cellar; a damp brick cellar with a shut {cellar door} at the head of steps, a heap of coal, a hanging lamp; {cellar door} is drawn shut and open; {shovel} and {wireless} are carried; moves: nothing",
    draw: `rect far_wall 0,0,320,92 6
line brick_a 0,40 320,40 c8
line brick_b 0,60 320,60 c8
line brick_c 0,76 320,76 c8
line pipe 226,0 226,92 c8
line cord 160,0 160,10 c0
ellipse lamp 160,14,4,3 14 e0
ellipse lamp_pool 160,100,52,7 14
poly coal_heap 8,92 36,64 78,60 92,92 0
rect floor 0,92,320,44 8
line floor_seam_a 0,104 320,104 c0
line floor_seam_b 0,120 320,120 c0
rect floor_near 0,124,320,12 7
poly steps 116,94 204,94 214,104 106,104 8 e0
line step_edge 106,99 214,99 c0
rect cellar_door_open_gap 132,30,56,64 0
poly cellar_door_open_panel 118,26 132,30 132,94 118,92 6 e0
rect cellar_door 132,30,56,64 6 e0
line cellar_door_planks_a 144,30 144,94 c8
line cellar_door_planks_b 160,30 160,94 c8
line cellar_door_planks_c 176,30 176,94 c8
line cellar_door_bar 132,62 188,62 c0
dots cellar_door_nails 138,36 182,36 138,88 182,88 c0`,
    cycles: [],
    loops: [],
    overlays: [{ object: "shovel", at: [40, 96] }, { object: "wireless", at: [250, 98] }]
  },
  stair_hall: {
    version: 1,
    shot: "lamplight; a stair hall lit by a hanging lamp, with a locked front door at the north end; {front door} {stair} {kitchen door} {lamp} {east doorway}; moves: the lamp bulb flickers",
    draw: `rect ceiling 0,0,320,10 0
rect wall 0,10,320,82 6
line wall_joint 0,30 320,30 c0
line wall_joint2 0,60 320,60 c0
rect skirting 0,88,320,4 0
rect floor 0,92,320,44 4
line floor_plank 0,104 320,104 c6
line floor_plank2 0,118 320,118 c6
poly rug 96,108 224,108 240,126 80,126 14 e6
rect kitchen_door 26,52,20,40 6 e0
rect east_doorway 276,50,24,46 0
poly front_door 146,40 174,40 174,92 146,92 6 e0
rect front_door_glass 152,48,16,16 9
poly front_door_open_dark 150,44 172,44 172,92 150,92 0
poly front_door_open_panel 140,40 150,44 150,92 140,92 6 e0
poly stair 196,92 258,62 300,62 300,72 264,72 210,92 6 e0
line stair_rail 196,90 256,58 c0
line stair_rail2 256,58 300,58 c0
rect stair_post 256,50,3,12 0
line lamp_cord 160,0 160,20 c0
poly lamp_shade 150,20 170,20 164,28 156,28 0
ellipse lamp_glow 160,34,22,14 14
ellipse lamp_bulb 160,30,6,5 15
rect table_top 60,96,44,4 6 e0
rect table_leg 62,100,3,14 0
rect table_leg2 99,100,3,14 0
ellipse clock 112,60,8,8 0
ellipse clock_face 112,60,6,6 14`,
    cycles: [
      { name: "lamp flicker", areas: ["lamp_bulb"], colors: [15, 14], style: "flicker", ms: [400, 1400] }
    ],
    loops: [],
    overlays: []
  },
  kitchen: {
    version: 1,
    shot: "institution; a cold kitchen with a cracked sink, draining board, stove and shelf, a way east to the stair hall; {sink}, {stove}, {soap}, {doorway}; moves: nothing",
    draw: `rect wall 0,0,320,92 7
rect wall_low 0,80,320,12 8
line tile_row1 0,30 320,30 c8
line tile_row2 0,58 320,58 c8
line tile_v1 40,0 40,30 c8
line tile_v2 120,30 120,58 c8
line tile_v3 200,0 200,30 c8
line tile_v4 60,58 60,80 c8
line tile_v5 180,58 180,80 c8
rect floor_far 0,92,320,14 8
rect floor 0,106,320,30 8
line floor_joint1 0,116 320,116 c0
line floor_joint2 0,126 320,126 c0
line floor_crack 40,112 52,120 c0
rect lamp_glow 140,18,20,10 7
ellipse lamp_bulb 150,20,3,3 15
line lamp_cord 150,0 150,17 c0
rect sink_base 60,72,56,30 7 e0
ellipse sink_bowl 88,74,18,5 8
rect tap 84,56,4,16 8
line tap_spout 84,56 92,56 c8
line sink_crack 70,86 78,94 84,88 c0
rect draining_board 126,84,80,6 15 e0
rect draining_edge 126,90,80,3 8
rect stove 20,72,36,34 8
rect stove_top 20,72,36,4 0
ellipse burner1 30,79,4,1 0
ellipse burner2 44,79,4,1 0
rect pot 30,60,16,11 0
rect shelf 216,44,40,3 8
ellipse jar1 222,38,4,5 7
ellipse jar2 234,38,4,5 15
rect tin 244,34,8,9 7
rect doorway 262,40,36,88 0
rect beyond 270,48,22,80 8
line door_frame_l 262,40 262,128 c8
line door_frame_r 298,40 298,128 c8
line door_lintel 262,40 298,40 c8
rect drain_puddle 214,114,26,4 9`,
    cycles: [],
    loops: [],
    overlays: [{ object: "bar_of_soap", at: [186, 70] }]
  },
  front_room: {
    version: 1,
    shot: "lamplight; a dusty front room with a window of drawn curtains, a sideboard with a lamp, a dusty mantelpiece over an empty fireplace, and a dark doorway west; {curtains}, {sideboard}, {mantelpiece}, {key} on the sideboard; {doorway} to the west; moves: nothing",
    draw: `rect wall 0,0,320,96 6
line wall_marks 0,24 320,24 c0
line wall_marks2 0,60 320,60 c0
rect floor_far 0,96,320,8 6
rect floor 0,104,320,32 14
line floor_planks 0,116 320,116 c6
line floor_planks2 0,126 320,126 c6
rect doorway 2,40,26,58 0
rect doorway_frame 0,36,30,4 6
poly rug 90,108 230,108 260,126 60,126 4
rect window 130,20,60,44 1
rect curtains 116,14,16,62 4
rect curtains_r 188,14,16,62 4
line curtains_fold 124,20 124,70 c0
line curtains_fold2 196,20 196,70 c0
rect mantel 34,44,68,6 6 e0
rect fireplace 40,50,56,46 0
line mantel_dust 36,50 98,50 c7
line mantel_dust2 44,54 90,54 c7
rect sideboard 200,70,90,30 6 e0
rect sideboard_top 200,70,90,6 14
line sideboard_grain 206,84 284,84 c0
rect lamp_base 228,62,8,8 6
ellipse lamp_shade 232,58,9,5 14
ellipse lamp_glow 232,60,14,10 14`,
    cycles: [],
    loops: [],
    overlays: [{ object: "house_key", at: [212, 56] }]
  },
  street: {
    version: 1,
    shot: "moonlight; an empty night street of shut houses with dead curfew lamps, the way back lost to the south; no things; moves: nothing",
    draw: `rect sky 0,0,320,60 1
rect horizon 0,60,320,8 9
ellipse moon 252,22,9,9 15
dots stars 30,8 60,20 96,6 150,14 184,30 40,30 118,26 292,10 16,22 c15
rect house_left_a 0,28,52,40 0
rect house_left_b 52,36,44,32 1 e0
rect house_left_roof 46,22,56,8 0
rect win_l1 10,40,8,10 0
rect win_l2 30,40,8,10 0
rect win_l3 12,56,8,10 0
rect door_l 36,54,10,18 0
rect house_right_a 268,30,52,38 0
rect house_right_b 224,36,44,32 1 e0
rect house_right_roof 222,24,56,8 0
rect win_r1 280,42,8,10 0
rect win_r2 300,42,8,10 0
rect win_r3 284,58,8,10 0
rect door_r 272,56,10,16 0
poly far_street 140,60 180,60 172,68 148,68 0
rect road_far 0,68,320,16 9
rect road_mid 0,84,320,20 1
rect road_near 0,104,320,32 0
rect lamp_l_post 80,60,3,44 0
rect lamp_l_head 76,56,11,5 0
rect lamp_r_post 236,60,3,44 0
rect lamp_r_head 232,56,11,5 0
line cobble_a 20,94 60,94 c0
line cobble_b 110,96 150,96 c0
line cobble_c 200,94 250,94 c0
line cobble_d 40,118 96,118 c0
line cobble_e 170,120 230,120 c0
line cobble_f 260,116 300,116 c0`,
    cycles: [],
    loops: [],
    overlays: []
  },
  upper_landing: {
    version: 1,
    shot: "lamplight; a dim upstairs landing with brown walls and a single hanging lamp; {bedroom door} closed and swollen at the east end; {bathroom} doorway dark to the west; {stair} going down at the centre-left; moves: nothing",
    draw: `rect wall 0,0,320,92 6
rect wall_shade 0,0,320,14 8
rect dado 0,70,320,3 8
line stripe_1 24,16 24,68 c0
line stripe_2 56,16 56,68 c0
line stripe_3 88,16 88,68 c0
line stripe_4 120,16 120,68 c0
line stripe_5 184,16 184,68 c0
line stripe_6 216,16 216,68 c0
line stripe_7 248,16 248,68 c0
line stripe_8 296,16 296,68 c0
rect skirting 0,88,320,6 14
rect floor 0,94,320,42 6
line plank_1 0,106 320,106 c0
line plank_2 0,118 320,118 c0
line plank_3 0,128 320,128 c0
line plank_4 60,94 60,106 c0
line plank_5 150,106 150,118 c0
line plank_6 230,118 230,128 c0
poly light_pool 100,94 220,94 262,136 60,136 14
rect lamp_cord 159,0,1,20 0
ellipse lamp_glow 160,24,20,14 14
ellipse lamp_shade_glow 160,24,9,6 15
rect lamp_shade 152,22,16,4 4
rect bathroom_frame 28,40,44,56 0
rect bathroom 32,44,36,52 1
dots bathroom_tiles 36,52 46,52 56,52 40,62 50,62 60,70 c9
rect stair_hole 112,94,36,14 0
poly stair_step_1 112,108 148,108 148,114 112,114 6 e0
poly stair_step_2 112,116 148,116 148,122 112,122 6 e0
line stair_rail 112,94 112,128 c0
line stair_rail_2 148,94 148,128 c0
rect bedroom_door 246,36,40,92 6 e0
rect bedroom_door_panel 254,50,24,32 4
rect bedroom_door_knob 270,92,3,3 14
rect bedroom_door_open_jamb 242,34,4,96 6
rect bedroom_door_open_gap 246,36,22,92 0
poly bedroom_door_open_leaf 264,36 288,46 288,124 264,94 6 e0
rect bedroom_door_open_panel 270,58,10,26 4
rect rug 170,112,60,12 4
line rug_edge 170,112 230,112 c6
line rug_edge_2 170,123 230,123 c6
ellipse dust_patch 200,100,6,2 8
rect shadow_under_lamp 150,94,20,4 0`
  },
  bathroom: {
    version: 1,
    shot: "institution; a cold bathroom with a cracked mirror over the sink, a dry green-stained bath, a doorway east to the landing; {mirror}, {sink}, {bath}, {door}; moves: the bare bulb flickers in the ceiling",
    draw: `rect wall 0,0,320,92 8
rect ceiling 0,0,320,8 0
line tiles_h 0,30 250,30 c7
line tiles_h2 0,52 250,52 c7
line tiles_v1 40,8 40,52 c7
line tiles_v2 90,30 90,52 c7
line tiles_v3 150,8 150,30 c7
line tiles_v4 210,30 210,52 c7
rect floor 0,92,320,44 8
rect floor_band 0,104,320,4 0
line floor_tiles 0,100 320,100 c0
line floor_seam 60,92 40,136 c0
line floor_seam2 200,92 230,136 c0
rect door_frame 250,20,46,80 7
rect door_way 258,26,38,74 0
rect door_light 258,26,6,74 8
rect mirror_frame 110,20,42,32 7
rect mirror 114,24,34,24 9
line mirror_crack 120,26 132,40 c0
line mirror_crack2 132,40 128,50 c0
rect sink_pedestal 116,76,24,16 7
rect sink_basin 100,68,56,10 15
rect tap 124,62,3,8 7
rect bath_shadow 20,90,84,4 0
rect bath 20,62,84,30 15
rect bath_inner 26,68,72,20 7
rect bath_stain 40,74,14,6 10
dots bath_stain_dots 46,80 52,78 58,81 c10
line pipe 0,40 16,40 c7
line pipe_down 16,40 16,62 c7
rect switch 232,60,4,7 7
rect towel 200,48,12,24 15
line towel_fold 200,58 212,58 c7
line bulb_cord 160,8 160,18 c0
ellipse light_bulb 160,20,4,3 15
ellipse light_glow 160,24,12,6 7`,
    cycles: [
      { name: "bulb flicker", areas: ["light_bulb"], colors: [15, 7], style: "flicker", ms: [400, 1600] }
    ],
    loops: [],
    overlays: []
  },
  bedroom: {
    version: 1,
    shot: "lamplight; a bedroom with a turned-back bed and a wardrobe standing open on black; {bed}, {wardrobe}, {doorway}; moves: nothing",
    draw: `rect wall 0,0,320,84 6
line wall_marks 20,14 20,40 c0
line wall_marks2 90,8 90,30 c0
line wall_marks3 170,20 170,46 c0
rect skirting 0,80,320,5 0
rect floor 0,85,320,51 6
line floor_boards 0,100 320,100 c0
line floor_boards2 0,116 320,116 c0
line floor_boards3 40,85 40,136 c0
line floor_boards4 200,85 200,136 c0
ellipse light_pool 150,104,110,18 14
rect doorway 0,34,34,50 0
poly doorframe 34,30 40,30 40,88 34,88 0
rect chair 18,100,12,22 0
rect chair_back 18,88,12,14 0
rect wardrobe 236,20,66,90 6 e0
rect wardrobe_inside 262,24,36,84 0
poly wardrobe_door 236,20 258,26 258,104 236,110 14 e0
line wardrobe_glint 242,30 242,100 c14
rect bed_head 60,72,8,40 0
rect bed 70,86,140,22 14 e0
rect bed_sheet 74,88,40,14 15
ellipse bed_pillow 88,84,11,5 15
rect bed_foot 204,92,6,32 0
rect bed_frame 66,106,148,4 0
line bed_fold 116,88 116,106 c6`,
    cycles: [],
    loops: [],
    overlays: []
  }
};

export const endings = {
  wait_in_street: {
    version: 1,
    shot: "moonlight; an empty street under a black sky, a dark figure coming up the road toward the viewer; moves: the far curfew lamps go out one by one, sweeping down the hill",
    draw: `rect sky 0,0,320,70 0
ellipse moon 262,20,8,8 15
rect house_l 0,20,56,50 1 e0
rect house_r 252,24,68,46 1 e0
rect door_l 10,50,10,20 0
rect door_r 290,52,10,18 0
rect road 0,70,320,66 1
rect road_band 0,96,320,12 9
rect road_lit 128,88,64,40 9
line curb_l 0,70 320,70 c0
line curb_r 0,96 320,96 c0
rect lamp_post_a 36,46,2,26 0
rect lamp_post_b 96,46,2,26 0
rect lamp_post_c 196,46,2,26 0
rect lamp_post_d 268,46,2,26 0
poly lamp_a 35,40 41,40 41,46 35,46 15
poly lamp_b 95,40 101,40 101,46 95,46 15
poly lamp_c 195,40 201,40 201,46 195,46 15
poly lamp_d 267,40 273,40 273,46 267,46 15
ellipse figure_head 160,60,5,5 0
poly figure_body 154,66 166,66 168,96 152,96 0
poly figure_arm_l 146,68 152,68 150,94 145,94 0
poly figure_arm_r 168,68 174,68 175,94 170,94 0
poly figure_leg_l 152,96 159,96 157,122 152,122 0
poly figure_leg_r 161,96 168,96 168,122 163,122 0`,
    cycles: [
      {
        name: "lamps_out",
        areas: ["lamp_a", "lamp_b", "lamp_c", "lamp_d"],
        colors: [15, 1],
        style: "rotate",
        sweep: true,
        ms: 400
      }
    ]
  },
  pray_in_bedroom: {
    version: 1,
    shot: "lamplight; a kneeling figure in prayer by a turned-back bed, the wardrobe door open beside them with dark inside; moves: the lamp flame flickers softly",
    draw: `rect wall 0,0,320,88 6
line crack_a 30,14 36,30 c0
line crack_b 210,40 214,56 c0
rect floor 0,88,320,48 6
rect floor_band 0,104,320,4 4
rect rug 90,104,80,6 4
rect window 240,14,26,28 1
rect window_sill 236,42,34,3 6
rect wardrobe 14,20,56,70 6 e0
rect wardrobe_inside 22,24,34,64 0
poly wardrobe_door 62,22 74,26 74,88 62,90 6 e0
dots draft 30,30 40,60 26,76 36,44 c1
rect table 48,70,22,4 6 e0
rect table_leg 56,74,3,14 6
ellipse glow_outer 59,52,18,14 14
ellipse glow_inner 59,52,10,8 14
rect lampshade 53,38,12,8 0
poly flame_tip 59,40 61,40 61,44 59,44 12
rect bed_frame 168,86,104,8 4 e0
rect pillow 172,76,16,10 15 e7
poly sheet 190,76 240,76 240,86 190,86 15
poly blanket 240,74 262,74 262,86 240,86 14 e6
rect bed_post 266,66,4,28 6
poly shadow 104,90 150,90 150,96 104,96 0
poly body 116,72 140,72 146,88 110,88 0
ellipse head 128,64,4,4 0
poly arms 120,68 130,68 130,56 124,54 0
line arm_r 128,68 136,58 c0`,
    cycles: [{ name: "lamp flame", areas: ["flame_tip"], colors: [12, 14], style: "flicker", ms: [500, 1600] }]
  }
};

export const cover = {
  shot: "a tall boarding house under a dark sky, its door shut and one upstairs window lit, a lone dark figure small in the street; dwarf composition; gaslight palette; who is in the house and where is Mrs. Pell?; moves: the street lamp flickers, the upper window glows and dims, a candle flame in the lit window wavers",
  draw: `rect sky 0,120,480,330 8
ellipse moon 360,150,14,14 7
poly roof 128,152 240,124 352,152 0
rect house 140,152,200,290 6
rect house_side 310,152,30,290 0
rect ground 0,442,480,30 7
rect curb 0,440,480,4 0
rect shadow 140,440,200,8 0
rect step 205,438,70,6 7
line br1 140,190 340,190 c0
line br2 140,230 340,230 c0
line br3 140,270 340,270 c0
line br4 140,310 340,310 c0
line br5 140,350 340,350 c0
line br6 140,400 340,400 c0
rect win_a 166,176,44,52 0
rect win_a_in 170,180,36,44 14
rect win_b 260,176,44,52 0
rect win_b_in 264,180,36,44 8
rect win_c 210,260,60,44 0
rect win_c_in 214,264,52,36 14
rect door 220,350,40,90 0
rect post 116,262,6,180 0
rect post_base 110,438,18,6 0
rect arm 116,262,18,4 0
ellipse lamp_halo 124,270,14,11 6
ellipse lamp 124,270,9,7 14
ellipse fhead 382,405,6,6 0
poly fbody 376,412 388,412 392,440 372,440 0
rect farm_l 370,414,4,24 0
rect farm_r 388,414,4,24 0
line frim 389,406 391,430 c15
rect cleared_bottom_band 0,470,480,90 bg`,
  cycles: [
    { name: "lamp", areas: ["lamp"], colors: [14, 6], style: "flicker", ms: [400, 900] },
    { name: "upper_window", areas: ["win_c_in"], colors: [14, 6], style: "pingpong", ms: 300 }
  ],
  loops: [
    {
      name: "candle",
      at: [280, 196],
      frames: [
        ["......", "..4...", ".4ec..", ".4ee..", "..ee..", "......", "......", "......"],
        ["......", ".4....", "..4ec.", ".4ee4.", "..ee..", "......", "......", "......"],
        ["......", "...4..", ".4ec4.", "..ee..", "..ee..", "......", "......", "......"]
      ],
      style: "random",
      ms: 240
    }
  ],
  titleAt: "top"
};

export const boxart = {
  shot: "a tall boarding house front seen from the empty street at night, tower composition with the house towering over a small dark figure on the step; gaslight palette; the question is who waits in the doorway of Pell House and where Mrs. Pell has gone.",
  draw: `rect sky 0,0,480,292 0
ellipse glow_outer 95,112,22,22 12
ellipse glow_inner 95,112,14,14 14
rect pole 92,124,6,168 0
ellipse lamp 95,112,8,8 14
poly roof 116,72 240,14 364,72 0
rect wall 130,72,220,220 8
rect wall_lit 130,72,10,220 7
line brick_a 130,104 350,104 c0
line brick_b 130,140 350,140 c0
line brick_c 130,200 350,200 c0
line brick_d 130,244 350,244 c0
line crack_a 170,160 176,178 c0
line crack_b 310,220 316,236 c0
rect win_a1 150,92,24,28 0
rect win_a2 200,92,24,28 mix:14,6@0.5
rect win_a3 250,92,24,28 0
rect win_b1 150,144,24,28 0
rect win_b2 200,144,24,28 0
rect win_b3 250,144,24,28 0
rect win_c1 150,190,24,28 0
rect win_c2 200,190,24,28 0
rect win_c3 250,190,24,28 0
rect door 216,232,48,60 0
rect door_frame 212,228,56,4 6
rect door_glow 224,240,8,44 mix:14,6@0.5
poly door_arch 212,228 240,216 268,228 0
rect step 226,292,28,4 7
ellipse figure_head 240,262,6,7 0
poly figure_body 233,270 247,270 249,292 231,292 0 e14
poly figure_arm_l 228,272 232,272 228,288 225,288 0
poly figure_arm_r 248,272 252,272 255,288 251,288 0
rect street 0,292,480,12 8
rect street_edge 0,292,480,2 0
rect curb 0,300,480,4 0
line tuft_a 40,296 46,293 c0
line tuft_b 380,297 386,294 c0`,
  titleAt: "bottom"
};

// The colour the cover and the box art stand on, as the world states it (BRIEF.md §7); a world that states none has none: the game measures it from the rooms.
export const bg = 6;
