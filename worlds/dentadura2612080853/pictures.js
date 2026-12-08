// Pictures for "La dentadura del sacamuelas" (shared by the world's languages): one per room (8) and one per ending (3), as the world's AI drew them in the short notation
// (BRIEF.md §7); the poster of its page (cover) and its box art. Written by tools/world.mjs add from the hand-in.

export default {
  sala_de_espera: {
    version: 1,
    shot: "lamplight; a small waiting room with a wooden bench, a lamp on a side table, a blue window and a shut door to the north; {puerta sala}, {bench}, {window}, {lamp}; moves: the lamp's flame (the candle recipe: a flicker)",
    draw: `rect wall 0,0,320,88 fade:6,0/160,40/320,88
rect floor 0,88,320,48 mix:6,0@0.5
ellipse glow 232,82,44,24 mix:,14@0.2
rect window 40,18,24,30 1
rect window_frame 38,16,28,34 6 e0
line window_bar 52,18 52,48 c6
rect puerta_sala 148,30,26,58 6 e0
rect puerta_sala_glow 148,30,26,2 mix:,14@0.2
line door_knob 169,62 169,64 c14
poly puerta_sala_open 148,30 174,26 174,88 148,88 0 e6
poly puerta_sala_open_panel 152,34 170,30 170,84 152,86 mix:6,0@0.5
rect bench 60,96,90,6 6 e0
rect bench_leg_a 64,102,4,14 0
rect bench_leg_b 140,102,4,14 0
rect table 218,84,34,4 6 e0
rect table_leg 226,88,3,20 0
poly lamp 228,76 238,76 236,82 230,82 14 e0
rect lamp_base 229,82,8,2 6
ellipse flame 233,72,3,4 12
rect flame_core 233,71,1,2 14
rect flame_tip_a 231,65,2,3 12
rect flame_tip_b 234,65,2,3 6
rect shadow 60,102,90,2 mix:,0@0.6`,
    cycles: [
      {
        name: "the flame",
        areas: ["flame_tip_a", "flame_tip_b"],
        colors: [12, 6],
        style: "flicker",
        ms: [500, 1600]
      }
    ],
    loops: [],
    overlays: [{ object: "llave_sala", at: [100, 92] }, { object: "reloj_pared", at: [200, 30] }]
  },
  pasillo: {
    version: 1,
    shot: "gaslight; a narrow tiled corridor going back to a north door, a gas lamp over it, an unlit candle on the west wall; {vela} on the wall, {sala de espera} and {gabinete} beyond the ends, {escalera} to the east, {sotano} to the west; moves: the gas lamp's flame (the candle recipe: a flicker)",
    draw: `rect ceiling 0,0,320,40 fade:0,8/160,0/160,40
poly wall_left 0,0 120,40 120,88 0,136 mix:6,0@0.5
poly wall_right 320,0 200,40 200,88 320,136 fade:8,0/320,0/200,88
poly floor 0,136 320,136 200,88 120,88 fade:6,0/160,88/160,136
rect back_wall 120,40,80,48 fade:8,6/160,40/160,88
rect gabinete_door 146,48,28,40 mix:6,0@0.5 e0
rect gabinete_frame 143,45,34,3 6
line tile_a 0,120 120,88 c0
line tile_b 320,120 200,88 c0
line tile_c 60,136 130,88 c0
line tile_d 260,136 190,88 c0
line tile_e 120,104 200,104 c0
line tile_f 90,120 230,120 c0
rect stairs_opening 262,58,24,30 0 e6
rect stairs_step_a 262,70,24,3 mix:8,0@0.5
rect stairs_step_b 262,80,24,3 mix:8,0@0.5
poly sotano_door 36,70 68,76 68,114 36,120 mix:6,0@0.5 e0
rect sotano_frame 33,67,38,3 6
rect vela_bracket 110,60,6,3 8
rect vela 112,50,2,9 7
dots vela_wick 112,48 c0
ellipse lamp_glow 160,50,40,22 mix:,14@0.2
ellipse lamp_glow_core 160,50,22,12 mix:,14@0.3
rect lamp_bracket 156,54,8,4 8
ellipse lamp_flame 160,47,2,3 12
dots lamp_core 160,47 160,48 c14
poly lamp_tip_a 158,41 160,41 160,44 158,44 12
poly lamp_tip_b 160,41 162,41 162,44 160,44 14`,
    cycles: [
      {
        name: "the gas lamp's flame",
        areas: ["lamp_tip_a", "lamp_tip_b"],
        colors: [12, 6],
        style: "flicker",
        ms: [500, 1600]
      }
    ],
    loops: [],
    overlays: [{ object: "sacamuelas", at: [190, 120], tall: 100 }]
  },
  gabinete: {
    version: 1,
    shot: "lamplight; a consultation room with a leather armchair and a desk of tools lit by a lamp; {cajon dientes}, {placa}, {dentadura}, {sacamuelas}, the north door; moves: the lamp's glow (the lamplight recipe: a flicker)",
    draw: `rect wall 0,0,320,88 fade:6,0/60,40/300,88
rect floor 0,88,320,48 fade:6,0/60,88/200,135
rect porta 250,18,40,70 mix:6,0@0.5 e0
line porta_marco 248,16 292,16 c6
line porta_marco_lado 248,16 248,90 c6
ellipse glow_outer 200,50,58,42 mix:,14@0.15
ellipse glow1 200,50,30,22 mix:,14@0.3
rect placa 120,30,24,18 14 e6
rect placa_clavo 131,26,2,3 8
rect sombra_placa 122,50,24,1 mix:,0@0.6
rect desk 90,80,130,8 6 e0
rect desk_body 90,88,130,30 mix:6,0@0.5
rect cajon_dientes 150,90,40,10 6 e0
line cajon_dientes_tirador 165,94 175,94 c14
rect cajon_dientes_open 150,92,40,12 0
rect cajon_dientes_open_hueco 152,94,36,8 mix:,6@0.5
rect lampara_pie 199,62,3,20 8
ellipse lampara 200,52,7,4 14
ellipse lampara_pantalla 200,46,8,5 6 e14
poly sillon 20,70 60,70 66,120 14,120 6 e0
rect sillon_respaldo 16,50,14,30 mix:6,0@0.4 e0
rect sillon_brazo 62,80,8,12 6
line pinzas 96,74 112,70 c7
line pinzas_2 96,70 110,74 c7
line tenazas 120,72 138,68 c8
poly espejo 140,70 150,70 152,80 142,80 9
line espejo_brillo 143,72 145,78 c15
rect bandeja 170,74,22,4 8
poly shadow 80,118 230,118 240,135 70,135 mix:,0@0.7
ellipse sombra_sillon 40,122,30,4 mix:,0@0.6`,
    cycles: [
      {
        name: "the lamp's glow",
        areas: ["glow_outer", "glow1"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      }
    ],
    loops: [],
    overlays: [{ object: "dentadura", at: [120, 76] }, { object: "sacamuelas", at: [150, 130], tall: 110 }]
  },
  escalera: {
    version: 1,
    shot: "lamplight; a wooden staircase climbing north from the hall to a dark landing and the upper floor; a banister with a newel post and a lit candle, {stairs}, {steps}, {banister}, {candle}, {landing}; moves: the candle's flame (the candle recipe: a flicker)",
    draw: `rect back_wall 0,0,320,136 fade:6,0/160,20/160,120
rect landing_opening 132,18,56,30 0
rect ceiling_dark 100,0,120,14 0
poly landing 118,50 202,50 212,60 108,60 6 e0
rect step_6 148,75,24,6 6 e0
rect step_5 142,82,36,7 6 e0
rect step_4 134,90,52,8 6 e0
rect step_3 126,99,68,8 6 e0
rect step_2 118,108,84,8 6 e0
rect step_1 110,118,100,8 6 e0
rect riser_6 148,81,24,1 0
rect riser_5 142,89,36,1 0
rect riser_4 134,98,52,1 0
rect riser_3 126,107,68,1 0
rect riser_2 118,116,84,1 0
rect riser_1 110,126,100,2 mix:0,6@0.5
dots wood_grain 120,112 170,110 140,95 190,96 c0
dots wood_grain_low 116,122 180,124 c0
rect hall_floor 0,128,320,8 mix:0,6@0.5
rect shade_under_rail 96,132,130,3 mix:,0@0.6
line rail_left 96,128 124,58 c6
line rail_right 224,128 196,58 c6
line rail_left_edge 97,128 125,58 c0
poly newel 92,118 100,118 100,132 92,132 6 e0
ellipse candle_glow 96,111,20,14 mix:,14@0.3
rect candle_wax 94,114,3,7 15
ellipse candle_flame 95,111,2,3 12
rect candle_core 95,110,1,2 14
rect flame_tip_l 94,107,2,3 12
rect flame_tip_r 96,107,2,3 6
dots dust_stair 60,70 260,60 40,90 c8`,
    cycles: [
      {
        name: "the candle flame",
        areas: ["flame_tip_l", "flame_tip_r"],
        colors: [12, 6],
        style: "flicker",
        ms: [500, 1600]
      }
    ],
    loops: [],
    overlays: []
  },
  desvan: {
    version: 1,
    shot: "cellar palette; an attic with low beams and a rotten floor sagging into a stairwell that glows from below; {desvan} is the whole room, {suelo} the sagging boards, {escalera} the stair hole, {vigas} the beams; moves: nothing",
    draw: `rect roof 0,0,320,136 0
rect wall 0,0,320,92 fade:8,0/160,0/160,90
line rafter_a 0,0 70,20 c6
line rafter_b 319,0 250,20 c6
rect vigas_1 0,12,320,5 6 e0
rect vigas_2 0,38,320,4 6 e0
rect post_a 40,17,5,75 6
rect post_b 200,17,5,75 6
rect post_c 296,17,5,75 6 mix:6,0@0.5
line beam_shade 0,17 319,17 c0
dots cobweb 22,6 26,8 30,4 34,10 c8
dots cobweb_b 300,6 304,9 310,5 c8
rect floor 0,92,320,44 fade:8,0/160,92/160,136
rect hole 226,92,40,8 0
ellipse glow 246,100,34,14 mix:,14@0.3
ellipse glow_core 246,100,20,8 mix:,14@0.5
rect stairs_top 228,92,36,4 6 e0
line plank_a 0,104 320,104 c0
line plank_b 0,118 320,118 c0
line plank_c 0,128 320,128 c0
poly sag 100,92 220,92 190,114 130,114 mix:6,0@0.5 e0
line sag_crack 100,92 150,112 190,112 220,92 c0
rect hole_a 56,120,16,6 0
rect hole_b 252,124,18,5 0
rect hole_c 140,100,10,4 0
dots debris 30,96 44,100 280,104 292,112 300,96 c8
ellipse wall_shade 160,8,150,10 mix:,0@0.4`,
    cycles: [],
    loops: [],
    overlays: []
  },
  dormitorio: {
    version: 1,
    shot: "moonlight; an unmade bed and a covered dresser in a cold bedroom; {bed}, {dresser}, {mirror}, {window}, {doorway}; moves: nothing",
    draw: `rect wall 0,0,320,100 fade:0,1/160,0/160,100
rect floor 0,100,320,36 fade:1,0/0,100/0,136
rect window 196,14,44,44 9
ellipse moon 214,30,6,6 15
rect sash 196,36,44,2 0
rect sash_v 216,14,2,44 0
rect doorway 8,30,30,72 0
line doorway_edge 8,30 8,102 c1
rect moonlight 176,100,74,20 mix:,15@0.15
rect headboard 90,58,6,46 6 e0
rect bed_frame 96,96,134,10 6 e0
poly bed 96,82 150,76 200,82 228,80 228,98 96,100 7 e0
ellipse pillow 114,80,12,5 15
poly blanket 150,86 200,86 214,96 150,96 mix:7,8@0.4
rect shadow_bed 92,104,142,4 mix:,0@0.7
rect dresser 236,72,56,32 6 e0
line drawer_a 238,84 290,84 c0
line drawer_b 238,94 290,94 c0
rect dresser_leg_l 238,104,4,6 0
rect dresser_leg_r 286,104,4,6 0
rect shadow_dresser 232,110,66,6 mix:,0@0.7
rect mirror_frame 244,40,40,32 8 e0
poly mirror 246,42 282,42 282,70 246,70 mix:7,8@0.4
poly mirror_sheet 244,40 284,40 284,50 280,72 246,72 7 e0
line mirror_fold 258,46 262,70 c8
line bed_crease 120,92 210,92 c8`,
    cycles: [],
    loops: [],
    overlays: []
  },
  sotano: {
    version: 1,
    shot: "cellar (black, yellow-to-brown lamp glow, blue and dark grey beyond); a damp cellar with empty barrels, a cold floor, a puddle in the west corner and the doorway east to the corridor; {barrels}, {puddle}, {floor}, {doorway}; moves: the puddle's glints (the shimmer recipe: a pingpong)",
    draw: `rect wall 0,0,320,95 fade:8,0/0,0/0,95
rect floor 0,95,320,41 fade:8,0/0,95/0,136
rect floor_checker 0,112,320,24 mix:8,0@0.3
ellipse glow_wide 262,78,60,42 mix:,6@0.3
ellipse glow_mid 262,78,40,28 mix:,14@0.25
ellipse glow_core 262,78,22,16 mix:,14@0.4
rect doorway 246,40,44,70 0
rect door_frame_l 242,38,4,74 8
rect door_frame_r 290,38,4,74 8
rect door_frame_top 242,36,52,4 8
line crack_a 120,20 128,34 c8
line crack_b 128,34 124,46 c8
line crack_c 200,60 212,58 c8
dots damp 40,40 70,52 150,30 180,70 110,62 c8
ellipse barrel_a 60,92,14,20 6 e0
ellipse barrel_b 98,96,13,18 mix:6,0@0.5 e0
ellipse barrel_c 28,102,11,15 mix:6,0@0.5 e0
rect barrel_hoop_a 47,88,26,2 8
rect barrel_hoop_b 86,92,24,2 8
rect shadow_barrels 20,112,96,6 mix:,0@0.7
ellipse puddle 36,126,22,5 1 e9
line puddle_a 26,126 32,126 c15
line puddle_b 40,124 46,124 c15
line puddle_c 30,128 36,128 c14
rect shadow_puddle 18,130,40,4 mix:,0@0.5
dots cold 200,120 230,128 260,118 c8`,
    cycles: [
      {
        name: "the puddle's glints",
        areas: ["puddle_a", "puddle_b", "puddle_c"],
        colors: [15, 14, 6],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: [],
    overlays: []
  },
  patio: {
    version: 1,
    shot: "moonlight; a small walled patio at night under a full moon, with a plain stone tomb on the earth; {tumba}; moves: nothing (the moon and the wall hold still, nothing alive is here)",
    draw: `rect sky 0,0,320,70 fade:0,1/160,0/160,70
dots stars 20,10 60,18 110,8 140,26 200,12 230,30 290,40 c15
ellipse moon_glow 258,22,16,16 mix:,15@0.25
ellipse moon 258,22,8,8 15
rect wall 0,30,320,36 fade:8,0/160,30/160,66
rect wall_base 0,66,320,30 8
rect wall_shade 0,30,70,66 mix:,0@0.3
rect coping 0,28,320,3 7
rect ground 0,96,320,40 fade:8,0/160,96/160,136
ellipse ground_glow 186,100,64,10 mix:,9@0.3
poly tomb_top 116,74 204,74 210,80 110,80 7 e8
rect tomb_body 110,80,100,20 mix:7,8@0.5 e8
line tomb_edge 110,80 210,80 c0
line tomb_lit 118,74 202,74 c15
dots tomb_cracks 130,88 133,90 150,94 176,86 190,92 c8
rect tomb_shadow 104,100,112,4 mix:,0@0.7
dots soil_dark 30,110 70,120 150,126 230,116 290,124 c0`,
    cycles: [],
    loops: [],
    overlays: []
  }
};

export const endings = {
  enterrar_dientes: {
    version: 1,
    shot: "lamplight-free night palette gaslight-like: palette moonlight; a small walled patio at night with an unmarked stone tomb as the subject; moves: the open gate's dim light edge (no), the ghost's wisp fading into the air above the tomb (the smoke recipe thinned: a slow rise and fade in its own greys)",
    draw: `rect sky 0,0,320,136 fade:0,1/160,0/160,135
rect wall_back 40,30,280,70 mix:8,0@0.5
rect wall_top 40,28,280,32 8 e7
rect ground 40,100,280,136 mix:0,6@0.6
rect earth 40,96,280,104 mix:0,6@0.4
rect wall_left 40,30,48,136 mix:8,0@0.3
rect wall_right 272,30,280,136 mix:0,8@0.6
rect gate 150,30,170,100 0
rect gate_light 160,40,166,100 mix:,9@0.5
poly tomb_top 130,88 190,88 196,96 124,96 7 e8
rect tomb_front 124,96,196,108 8
rect tomb_shadow 120,108,200,114 mix:,0@0.7
rect slab_line 150,88,166,88 0
line crack 152,92 158,96 c0
ellipse soil_dark 160,104,36,4 mix:,0@0.6
dots soil_bits 112,100 130,102 140,103 190,101 204,104 c0
ellipse ghost_core 160,62,8,10 mix:,15@0.5
ellipse ghost_glow 160,62,14,16 mix:,15@0.2
dots ghost_drops 154,46 162,40 168,44 c15
line ghost_tail 160,74 158,82 c9
line gate_edge 150,30 150,100 c9`,
    cycles: [
      {
        name: "the ghost fading",
        areas: ["ghost_core", "ghost_glow", "ghost_drops", "ghost_tail"],
        colors: [15, 9, 1],
        style: "pingpong",
        ms: 900
      }
    ],
    loops: []
  },
  ponerse_dientes: {
    version: 1,
    shot: "eerie palette (green, magenta accents); a seated figure in a dark chair, dentures flying into its open mouth, a magenta glow round the mouth; moves: the glow about the mouth (the lamplight recipe: a flicker in magenta)",
    draw: `rect wall 0,0,320,104 fade:0,2/160,0/160,104
rect floor 0,104,320,32 fade:0,0/0,104/0,135
ellipse glow 160,66,42,28 mix:,5@0.25
ellipse glow2 160,66,24,15 mix:,13@0.3
rect plaque 260,30,18,12 10 e2
line plaque_hook 269,42 269,48 c2
rect table 216,82,70,6 0 e10
rect drawer 226,88,22,10 0 e10
line drawer_pull 234,92 238,92 c10
line table_leg_a 222,88 220,134 c0
line table_leg_b 282,88 284,134 c0
poly chair 118,104 202,104 206,72 192,40 128,40 114,72 0 e10
ellipse head 160,50,13,16 0 e10
rect neck 152,64,16,9 0
poly body 134,74 186,74 198,120 122,120 0 e10
poly arm_l 126,82 138,80 150,112 140,114 0
poly arm_r 184,80 194,84 186,112 176,110 0
poly dentures_up 150,58 170,58 168,64 152,64 15
poly dentures_low 151,65 169,65 167,70 153,70 15
poly dent_flying 104,60 122,54 125,59 107,65 15
line dent_glint 106,58 112,57 c15
dots stars 24,18 60,10 90,26 240,14 300,40 310,8 c15
dots stars_dim 40,44 150,12 280,58 c5
line floor_edge 0,104 320,104 c0`
  },
  died: {
    version: 1,
    shot: "lamplight; the sacamuelas's dark shape leaning over the patient in the leather chair as the dentures slip into his open mouth; moves: the lamp's flame (the candle recipe: a flicker)",
    draw: `rect room 0,0,320,136 fade:0,6/160,0/160,136
rect floor 0,110,320,26 mix:0,6@0.5
ellipse lamp_glow 40,30,46,38 mix:,14@0.25
ellipse lamp 40,28,4,4 14 e4
line lamp_arm 40,32 40,44 c6
rect table 226,92,70,4 6 e0
line tool_a 232,88 236,80 c7
line tool_b 246,88 250,78 c7
line tool_c 262,88 266,82 c7
poly chair_back 118,40 134,40 132,120 116,120 6 e0
poly chair 116,70 200,70 210,120 108,120 6 e0
poly body 146,72 180,72 184,112 142,112 7 e0
ellipse head 165,56,7,8 14 e6
poly legs 142,112 184,112 188,128 138,128 6
poly arm_patient 180,80 190,78 194,92 186,96 14
poly doctor 196,40 214,40 222,80 214,126 194,126 200,80 0 e8
ellipse doctor_head 205,34,6,7 0
poly doctor_arm 186,58 200,60 196,68 182,66 0
rect gums 160,63,12,4 12
rect teeth 162,62,9,2 15
poly mouth 163,65 169,65 168,67 164,67 0
line glint_teeth 163,62 168,62 c15
dots spark 196,30 c8`,
    cycles: [{ name: "the lamp's flame", areas: ["lamp"], colors: [14, 6], style: "flicker", ms: [500, 1600] }],
    loops: []
  }
};

export const cover = {
  shot: "an icon: a pair of wooden dentures lit by one candle on a table in a dark room; lamplight palette; the subject is the dentures, centred; the question is whether the dead dentist will get back what was taken from him; moves: the candle tips (the candle recipe: a flicker), the teeth's glint (a sparkle: a slow pingpong)",
  draw: `rect wall 80,120,320,140 fade:6,0/240,120/240,260
ellipse glow1 130,170,90,70 mix:,14@0.25
ellipse glow2 130,170,55,45 mix:,14@0.4
rect table 80,236,320,24 0
rect candle 124,172,8,26 15 e0
ellipse flame 128,166,4,6 12
rect tipl 126,158,2,3 12
rect tipr 129,158,2,3 6
poly dshadow 196,202 284,202 280,210 200,210 mix:,0@0.7
poly gum 200,176 280,176 274,200 266,196 254,202 240,198 226,202 214,196 206,200 12 e0
rect t1 214,180,6,8 15
rect t2 224,180,6,9 15
rect t3 233,180,7,10 15
rect t4 244,180,6,10 15
rect t5 254,180,6,9 15
rect t6 264,180,6,8 15
dots glint 218,181 226,184 240,181 258,184 c14
rect cleared_top_band 0,0,480,120 bg`,
  cycles: [
    { name: "the candle", areas: ["tipl", "tipr"], colors: [12, 6], style: "flicker", ms: [500, 1600] },
    {
      name: "the glint on the teeth",
      areas: ["glint"],
      colors: [14, 15],
      style: "pingpong",
      scatter: true,
      ms: 420
    }
  ],
  loops: [],
  titleAt: "top"
};

export const boxart = {
  shot: "a dwarf composition in a lamplit room in Madrid 1789; lamplight palette; a gaunt ghost barber with an empty open mouth looms over a tiny candle; the question: what will he take back from the living?",
  draw: `rect wall 0,0,480,305 fade:6,0/240,0/240,300
rect floor 0,262,480,43 mix:0,6@0.5
rect window 330,50,50,70 1 e0
line mullion 355,50 355,120 c0
line sill 326,120 384,120 c0
ellipse lamp_glow 90,200,110,80 mix:,14@0.3
ellipse lamp_glow2 90,200,50,40 mix:,14@0.5
ellipse shadow 240,300,70,8 mix:,0@0.7
rect candle 84,220,12,30 15
poly flame 90,202 85,216 95,216 14
ellipse skull 240,96,22,28 0 e7
poly jaw 226,120 254,120 250,138 230,138 0 e7
poly body 216,128 264,128 286,300 196,300 0 e7
poly arm_left 214,140 196,210 184,206 204,132 0 e7
poly arm_right 266,140 292,206 300,200 268,132 0 e7
ellipse hand_left 186,210,6,5 0
ellipse hand_right 302,202,6,5 0
rect tooth_glint 150,285,6,4 15
dots specks 60,40 120,30 170,70 400,20 c14
dots dust 300,240 310,250 150,240 c7
rect cleared_bottom_band 0,305,480,95 bg`,
  titleAt: "bottom"
};

// The colour the cover and the box art stand on, as the world states it (BRIEF.md §7); a world that states none has none: the game measures it from the rooms.
export const bg = 6;
