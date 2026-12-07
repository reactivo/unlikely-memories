// Pictures for "La helada de San Martín" (shared by the world's languages): one per room (17) and one per ending (3), as the world's AI drew them in the short notation
// (BRIEF.md §7); the poster of its page (cover) and its box art. Written by tools/world.mjs add from the hand-in.

export default {
  establo: {
    version: 1,
    shot: "lamplight; a dark stable with a lantern on the back wall, a shut wooden door to the north, and Brígida the goat in the left corner; {puerta establo}, {brigida}, {barra hierro}, {pesebre}, {cubo}, {lampara}; moves: the lantern's flame (the candle recipe: a flicker), the lantern's light on the wall (the lamplight recipe: a flicker)",
    draw: `rect wall 0,0,320,96 fade:6,0/160,0/160,96
rect floor 0,96,320,40 mix:6,0@0.5
rect post_l 8,0,6,96 0
rect post_r 300,0,6,96 0
line beam_top 0,14 320,14 c0
line beam_low 0,62 320,62 c0
ellipse glow_outer 232,46,46,36 mix:,14@0.2
ellipse glow_inner 232,46,26,20 mix:,14@0.35
poly door_frame 134,30 186,30 186,96 134,96 0
rect puerta_establo 139,34,42,62 6 e0
line puerta_establo_planks_a 146,34 146,96 c0
line puerta_establo_planks_b 160,34 160,96 c0
line puerta_establo_planks_c 174,34 174,96 c0
line puerta_establo_bar 139,66 181,66 c0
rect puerta_establo_open_dark 150,34,36,62 0
poly puerta_establo_open_leaf 134,30 150,34 150,96 134,96 6 e0
line lampara_bracket 232,28 232,38 c0
rect lampara 229,38,6,6 0
rect lampara_glass 230,39,4,4 14
rect lampara_tip_a 230,33,2,3 12
rect lampara_tip_b 232,32,2,3 14
ellipse lampara_flame 232,36,2,2 12
rect lampara_core 232,36,1,2 14
ellipse brigida_body 52,96,18,10 7 e0
ellipse brigida_neck 66,84,7,7 7 e0
ellipse brigida_head 74,76,6,5 7 e0
poly brigida_ear 72,72 66,66 74,70 7 e0
rect brigida_eye 77,75,1,1 0
line brigida_leg_a 40,104 40,118 c0
line brigida_leg_b 48,104 48,118 c0
line brigida_leg_c 60,104 60,118 c0
line brigida_leg_d 66,104 66,118 c0
line brigida_beard 80,82 82,90 c0
ellipse brigida_udder 46,106,6,3 mix:7,13@0.5
rect brigida_shadow 30,118,48,4 mix:,0@0.7
rect hay_pile 16,118,52,8 6
ellipse hay_pile_b 198,122,30,6 mix:6,0@0.5
rect shadow_door 130,96,62,4 mix:,0@0.7
dots straw 24,104 60,110 96,126 140,104 180,120 220,112 260,126 290,110 c6
dots straw_far 110,100 150,106 200,100 250,104 c6
line floor_crack_a 64,112 92,112 c0
line floor_crack_b 190,124 214,126 c0
line floor_crack_c 262,116 284,116 c0
ellipse glow_far_post 300,50,4,30 mix:,14@0.15`,
    cycles: [
      {
        name: "the lantern flame",
        areas: ["lampara_tip_a", "lampara_tip_b"],
        colors: [12, 14],
        style: "flicker",
        ms: [500, 1600]
      },
      {
        name: "the lamplight",
        areas: ["glow_outer", "glow_inner"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      }
    ],
    loops: [],
    overlays: [
      { object: "barra_hierro", at: [120, 112] },
      { object: "pesebre", at: [196, 100] },
      { object: "cubo", at: [96, 108] }
    ]
  },
  plaza: {
    version: 1,
    shot: "moonlight; a frozen plaza at dusk with a frosted fountain and the mayor standing by it, the church east, the tavern west, the cemetery north over a snowy mountain; {fuente}, {alcalde}; moves: the frost glints on the fountain's basin (the shimmer recipe: a pingpong)",
    draw: `rect sky 0,0,320,72 fade:0,1/0,0/0,72
poly monte 0,72 34,44 70,60 110,30 150,58 196,36 240,62 282,40 320,66 320,72 8 e1
rect cementerio_muro 0,74,320,4 8
line cruz_a 40,62 40,50 c0
line cruz_b 36,55 44,55 c0
line cruz_c 200,60 200,48 c0
line cruz_d 196,53 204,53 c0
ellipse moon 276,18,8,8 15
rect ground 0,76,320,60 fade:9,1/0,80/0,136
poly taberna 14,88 14,66 34,56 54,66 54,88 8 e0
rect taberna_puerta 26,90,8,14 0
rect taberna_luz 56,72,4,8 14
poly iglesia 248,96 248,62 268,46 288,62 288,96 8 e0
rect iglesia_torre 262,34,8,14 8
rect iglesia_puerta 264,98,8,12 0
rect fuente_columna 156,82,8,24 8
ellipse fuente_remate 160,80,6,3 8
poly fuente_basin 126,106 194,106 186,116 134,116 8 e0
rect nieve_fuente 132,108,56,4 15
line glint_a 136,110 142,110 c15
line glint_b 150,112 156,112 c7
line glint_c 166,110 171,110 c9
ellipse alcalde_cabeza 112,70,3,4 0
poly alcalde_cuerpo 106,76 118,76 121,96 116,118 110,118 103,96 0 e7
line alcalde_brazo_i 106,80 98,92 c0
line alcalde_brazo_d 118,80 124,92 c0
rect alcalde_piernas 107,96,10,22 0
line escarcha_a 60,120 92,120 c15
line escarcha_b 210,122 240,122 c15`,
    cycles: [
      {
        name: "the frost glints",
        areas: ["glint_a", "glint_b", "glint_c"],
        colors: [15, 7, 9],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: [],
    overlays: []
  },
  taberna: {
    version: 1,
    shot: "lamplight palette; a tavern room lit by a lit stove; {estufa} the stove, {sotano} the stairs down at the back, {plaza} the open door east; moves: the stove's fire (the fire recipe: a random loop)",
    draw: `rect wall 0,0,320,88 fade:6,0/0,0/320,88
rect floor 0,88,320,48 fade:6,0/160,88/160,135
ellipse glow_outer 128,112,62,30 mix:,14@0.2
ellipse glow_inner 128,112,38,18 mix:,14@0.35
ellipse floor_lit 128,120,48,7 mix:,14@0.3
rect shadow 98,124,62,4 mix:,0@0.7
rect stair_hole 224,60,26,20 0
line step_a 224,66 250,66 c6
line step_b 224,72 250,72 c6
line step_c 224,78 250,78 c6
rect door_frame 290,40,20,50 6
rect door_ajar 296,44,14,46 9
rect stove_pipe 124,50,4,36 0
rect stove_top 106,76,46,5 0
poly stove_body 108,80 150,80 146,122 112,122 6 e0
line stove_glint 112,84 112,118 c14
rect stove_mouth 120,96,18,14 0
rect coals 120,110,18,3 4
rect bench 180,104,40,5 6
line bench_leg_a 184,109 184,122 c0
line bench_leg_b 214,109 214,122 c0`,
    cycles: [],
    loops: [
      {
        name: "the stove's fire",
        at: [122, 98],
        frames: [
          [
            "......4.......",
            ".....4c4......",
            "....4ceec.....",
            "...4ceeec.....",
            "..4ceeec......",
            "..4ceeeec.....",
            ".4ceeeeec.....",
            ".4ceefeec.....",
            ".4ceffeec.....",
            ".4eeffee......",
            "..eeffee......",
            "..eeeeee......"
          ],
          [
            ".....c........",
            "....4c4.......",
            "....4ceec.....",
            "..4ceeec......",
            "..4ceeeec.....",
            ".4ceeeeec.....",
            ".4ceeeeec.....",
            ".4ceefeec.....",
            ".4ceffeec.....",
            "..4eeffee.....",
            "..eeffee......",
            "..eeeeee......"
          ],
          [
            ".......4......",
            "......4c4.....",
            ".....4ceec....",
            "....4ceeec....",
            "...4ceeeec....",
            "..4ceeeeec....",
            ".4ceeeeec.....",
            "..4ceefeec....",
            "..4ceffeec....",
            "...4eeffee....",
            "...eeffee.....",
            "..eeeeee......"
          ],
          [
            "..........c...",
            ".....4c4......",
            "....4ceec.....",
            "...4ceeec.....",
            "...4ceeec.....",
            "..4ceeeeec....",
            ".4ceeeeec.....",
            ".4ceefeec.....",
            ".4ceffeec.....",
            ".4eeffee......",
            "..eeffee......",
            "..eeeeee......"
          ]
        ],
        style: "random",
        ms: 240
      }
    ],
    overlays: []
  },
  iglesia: {
    version: 1,
    shot: "moonlight; a cold church nave seen from the door, altar and window with the moon, frosted floor, pews; {altar}, {pews}, {window}, {stair}, {candles}, {west door}, {east door}, {north door}; moves: the moonlight glints on the frost (the shimmer recipe: a pingpong)",
    draw: `rect wall 0,0,320,100 fade:1,0/160,0/160,100
rect floor 0,100,320,36 fade:9,1/160,100/160,136
rect pillar_left 84,30,8,70 mix:1,0@0.5
rect pillar_right 262,30,8,70 mix:1,0@0.5
rect apse 104,28,112,40 mix:1,9@0.25
rect north_door 96,34,16,28 0
rect window_frame 206,8,48,38 8
rect window_glass 209,11,42,32 1
ellipse moon_glow 230,27,24,20 mix:,15@0.3
ellipse moon 230,22,8,8 15
line window_bar 209,27 250,27 c8
line window_bar_v 230,11 230,42 c8
rect altar 138,64,44,26 mix:1,0@0.5 e9
rect altar_top 136,62,48,4 9
line altar_edge 136,62 184,62 c15
rect candle_a 142,50,2,10 9
rect candle_b 160,48,2,12 9
rect candle_c 176,50,2,10 9
rect pew_left 22,80,66,8 mix:0,1@0.5 e1
rect pew_left_back 22,68,66,12 mix:0,1@0.6
rect pew_right 232,80,66,8 mix:0,1@0.5 e1
rect pew_right_back 232,68,66,12 mix:0,1@0.6
ellipse stair_base 40,100,10,4 0
line stair_rail 40,98 40,52 c9
line stair_rail_b 48,98 48,52 c1
line stair_step_a 40,90 48,90 c9
line stair_step_b 40,80 48,80 c9
line stair_step_c 40,70 48,70 c9
rect west_door 0,62,14,38 0
rect east_door 306,62,14,38 0
line west_frame 14,62 14,100 c9
line east_frame 306,62 306,100 c9
line glint_a 60,116 70,116 c15
line glint_b 66,122 72,122 c7
line glint_c 200,112 208,112 c15
line glint_d 178,126 186,126 c7
line glint_e 120,128 124,128 c9`,
    cycles: [
      {
        name: "the moonlight glints on the frost",
        areas: ["glint_a", "glint_b", "glint_c", "glint_d", "glint_e"],
        colors: [15, 7, 9],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: [],
    overlays: []
  },
  campanario: {
    version: 1,
    shot: "moonlight; a bell tower on a snowy hill at night, its bell hung in the belfry; {llave cementerio} lies in the floor by the stairs down to the church; moves: the far snow past the slits (the snow recipe: a scroll), the near snow past the slits (the snow recipe: a scroll)",
    draw: `rect sky 0,0,320,136 fade:9,1/0,0/0,136
ellipse moon 262,22,9,9 15
dots snow_far 12,8 30,22 48,4 66,40 84,16 102,60 120,10 140,96 22,70 40,100 58,118 76,84 94,28 112,126 130,6 150,50 170,20 190,70 210,8 228,44 246,100 266,12 284,60 302,30 18,36 36,56 54,20 72,108 98,92 116,44 134,72 158,128 178,36 196,104 214,124 232,18 252,76 270,118 290,8 306,90 8,110 88,46 166,88 240,30 60,64 300,126 c7
dots snow_near 6,30 26,88 44,14 64,50 110,22 138,4 180,60 200,30 222,96 260,46 280,20 296,112 150,100 88,130 236,120 c15
rect ground 0,116,320,20 fade:15,9/0,116/0,136
poly roof 118,28 160,8 202,28 mix:0,8@0.5 e0
rect belfry 124,26,72,16 8
rect tower_wall 132,40,56,86 mix:8,0@0.5
rect slit_l 138,56,4,14 0
rect slit_r 174,56,4,14 0
poly bell 150,38 170,38 174,54 146,54 6 e0
dots clapper 160,57 c14
rect floor 132,120,56,10 mix:6,0@0.5
poly stairs 150,122 170,122 170,134 150,134 0
line rope 160,8 160,36 c0`,
    cycles: [
      { name: "the far snow past the slits", areas: ["snow_far"], style: "scroll", dir: "down", ms: 220 },
      {
        name: "the near snow past the slits",
        areas: ["snow_near"],
        style: "scroll",
        dir: "down",
        ms: 110
      }
    ],
    loops: [],
    overlays: [{ object: "llave_cementerio", at: [152, 112] }]
  },
  sotano: {
    version: 1,
    shot: "cellar; a low cellar with a stack of wine barrels and a stair climbing to the tavern; {barrica} and {escalera}; a candle in a wall holder lights the corner; moves: the candle's flame (the candle recipe: a flicker)",
    draw: `rect wall 0,0,320,98 fade:6,0/60,30/300,98
rect floor 0,98,320,38 fade:8,0/160,98/160,136
ellipse lamp_glow 60,42,44,30 mix:,14@0.3
ellipse lamp_glow2 60,42,24,16 mix:,14@0.5
rect candle 58,45,4,9 14
rect holder 56,54,8,2 0
ellipse flame 60,40,2,3 12
rect flame_tip_a 59,36,1,3 12
rect flame_tip_b 60,36,1,3 14
rect barrel_shadow 36,100,96,6 mix:,0@0.7
rect barrica_1 40,72,36,28 mix:6,0@0.3 e0
line barrica_1_band 40,78 76,78 c0
line barrica_1_band2 40,92 76,92 c0
rect barrica_2 44,60,28,12 6 e0
line barrica_2_band 44,65 72,65 c0
rect barrica_3 84,76,30,24 mix:6,0@0.5 e0
line barrica_3_band 84,84 114,84 c0
poly escalera 226,100 272,62 300,62 240,100 mix:6,0@0.5 e6
line escalera_step 248,84 290,84 c0
rect escalera_top 262,40,30,22 0
line escalera_rail 226,100 272,58 c6
dots damp 20,118 34,122 210,126 c8
dots damp2 150,112 170,116 c1`,
    cycles: [
      {
        name: "the candle flame",
        areas: ["flame_tip_a", "flame_tip_b"],
        colors: [12, 14],
        style: "flicker",
        ms: [500, 1600]
      }
    ],
    loops: [],
    overlays: []
  },
  casa_tia_ines: {
    version: 1,
    shot: "lamplight; a low cottage room with herbs hung from the beams, a cold fireplace left, a table with empty cups and {libro escarcha} lit by a hanging lamp, a candle stub on the table; {tazas}, {chimenea}, {hierbas}, {mesa}, {vela}; moves: the candle's flame (the candle recipe: a flicker)",
    draw: `rect wall 0,0,320,92 fade:6,0/160,20/160,92
rect beam 0,6,320,5 mix:0,6@0.5
rect floor 0,92,320,44 fade:6,0/0,92/0,136
ellipse lamp_glow 160,40,90,50 mix:,14@0.2
ellipse lamp_glow2 160,40,50,30 mix:,14@0.3
line lamp_cord 160,0 160,20 c0
ellipse lamp 160,22,5,3 14
line herb_cord_a 40,0 40,8 c0
poly herb_a 34,8 46,8 44,26 36,26 mix:0,6@0.5 e0
line herb_cord_b 78,0 78,10 c0
poly herb_b 72,10 84,10 82,28 74,28 mix:0,6@0.5 e0
line herb_cord_c 240,0 240,6 c0
poly herb_c 234,6 246,6 244,22 236,22 mix:0,6@0.5 e0
rect window 262,30,30,30 9 e0
line win_bar 277,30 277,60 c0
line win_bar2 262,45 292,45 c0
rect shelf 60,40,50,3 6 e0
dots jars 66,36 74,36 84,36 96,36 c7
rect hearth 26,58,68,34 0
rect mantel 22,52,76,7 6 e0
poly chimney 40,20 80,20 84,52 36,52 mix:0,6@0.5
rect table_shadow 110,92,124,6 mix:,0@0.7
poly table 120,84 220,84 230,92 110,92 6 e0
line leg_a 124,92 122,118 c0
line leg_b 218,92 222,118 c0
poly cup_a 140,74 148,74 147,82 141,82 7 e0
poly cup_b 180,74 188,74 187,82 181,82 15 e0
dots cup_handles 149,77 189,77 c7
rect candle 200,68,4,16 15
ellipse flame 202,64,2,3 12
dots flame_core 202,65 c14
rect flame_tip_a 200,58,2,3 12
rect flame_tip_b 202,58,2,3 14
ellipse floor_glow 160,102,60,8 mix:,14@0.2`,
    cycles: [
      {
        name: "the candle's flame",
        areas: ["flame_tip_a", "flame_tip_b"],
        colors: [12, 14],
        style: "flicker",
        ms: [500, 1600]
      }
    ],
    loops: [],
    overlays: [{ object: "libro_escarcha", at: [112, 68] }]
  },
  botica: {
    version: 1,
    shot: "lamplight; a dim botica of empty shelves and a counter, lit by one hanging lamp, the way back west through a dark doorway; {shelves} {jars} {counter} {lamp} {door}; moves: the lamp's flame (the candle recipe: a flicker), the lamplight on the wall and shelves (the lamplight recipe: a flicker)",
    draw: `rect wall 0,0,320,90 fade:6,0/200,20/40,90
rect floor 0,90,320,46 mix:6,0@0.5
ellipse lamp_glow 200,40,60,40 mix:,14@0.3
rect shelf_top 30,28,110,4 6 e0
rect shelf_1 30,50,110,3 6
rect shelf_2 30,72,110,3 6
rect post_l 30,28,4,48 6
rect post_r 136,28,4,48 6
rect jar_a 40,42,6,8 8
rect jar_b 56,42,6,8 8
rect jar_c 74,42,6,8 8
rect jar_d 92,42,6,8 8
rect jar_e 112,42,6,8 8
rect jar_f 44,64,6,8 8
rect jar_g 64,64,6,8 8
rect jar_h 100,64,6,8 8
line shelf_edge 30,28 140,28 c14
rect door_frame 4,36,30,54 6
rect door_west 8,40,22,88 0
poly counter 150,88 290,88 296,104 144,104 6 e0
rect counter_shade 144,104,152,6 mix:0,6@0.5
line counter_edge 146,89 292,89 c14
rect lamp_base 196,64,8,5 6
line lamp_arm 200,64 200,52 c6
ellipse flame 200,56,3,4 12
rect flame_core 200,57,1,2 14
rect flame_tip_a 198,50,2,3 12
rect flame_tip_b 200,50,2,3 14
dots lamp_glint 202,66 c15`,
    cycles: [
      {
        name: "the flame",
        areas: ["flame_tip_a", "flame_tip_b"],
        colors: [12, 14],
        style: "flicker",
        ms: [500, 1600]
      },
      { name: "the lamplight", areas: ["lamp_glow"], colors: [14, 6], style: "flicker", ms: [700, 2200] }
    ],
    loops: [],
    overlays: []
  },
  cementerio: {
    version: 1,
    shot: "moonlight; a snow-covered cemetery at dusk with leaning white crosses and low tombs; {reja cementerio} the iron gate in the wall to the north, {cruces} the crosses, {tumbas} the tombs, {luna} the moon; moves: the stars' twinkle (the stars recipe: a pingpong)",
    draw: `rect sky 0,0,320,136 fade:0,1/0,0/0,70
dots stars 24,10 52,18 88,6 120,22 150,8 196,14 232,6 288,20 306,38 40,36 110,40 176,30 214,44 300,8 c15
dots stars_far 70,26 140,12 186,36 250,30 12,44 c11
ellipse moon_halo 262,22,17,17 mix:,15@0.2
ellipse moon 262,22,8,8 15
rect ground 0,70,320,66 fade:9,1/0,70/0,135
poly hill 0,62 50,44 110,56 170,38 240,54 320,42 320,70 0,70 1
rect wall 0,64,320,10 1
line wall_cap 0,64 320,64 c15
line wall_snow 0,70 320,70 c9
rect tomb_a 36,92,22,10 1
line tomb_a_cap 36,92 58,92 c15
rect tomb_b 96,84,16,8 1
line tomb_b_cap 96,84 112,84 c15
rect tomb_c 220,96,24,11 1
line tomb_c_cap 220,96 244,96 c15
rect tomb_d 262,80,12,7 1
rect cross_a_v 58,76,2,14 15
rect cross_a_h 54,80,10,2 15
rect cross_b_v 124,68,2,11 15
rect cross_b_h 121,71,8,2 15
rect cross_c_v 194,84,3,18 15
rect cross_c_h 189,89,13,3 15
rect cross_d_v 280,70,2,10 15
rect cross_d_h 277,73,8,2 15
line cross_a_shadow 60,92 72,92 c0
line cross_c_shadow 196,104 210,104 c0
rect reja_cementerio_post_l 134,48,5,46 0
rect reja_cementerio_post_r 181,48,5,46 0
poly reja_cementerio_top 136,50 160,40 184,50 184,54 136,54 0
line reja_cementerio_snow 136,41 184,41 c15
rect reja_cementerio_bar 139,60,42,2 0
line reja_cementerio_bars_a 146,56 146,94 c0
line reja_cementerio_bars_b 153,56 153,94 c0
line reja_cementerio_bars_c 160,56 160,94 c0
line reja_cementerio_bars_d 167,56 167,94 c0
line reja_cementerio_bars_e 174,56 174,94 c0
rect reja_cementerio_open_void 140,52,40,42 0
line reja_cementerio_open_leaf_l 138,52 122,58 c0
line reja_cementerio_open_leaf_l2 138,60 122,66 c0
line reja_cementerio_open_leaf_l3 138,68 122,74 c0
line reja_cementerio_open_leaf_r 182,52 198,58 c0
line reja_cementerio_open_leaf_r2 182,60 198,66 c0
line reja_cementerio_open_leaf_r3 182,68 198,74 c0
rect reja_cementerio_open_post_l 134,48,5,46 0
rect reja_cementerio_open_post_r 181,48,5,46 0`,
    cycles: [{ name: "the stars", areas: ["stars"], colors: [15, 9], style: "pingpong", ms: 2400 }],
    loops: [],
    overlays: []
  },
  camino_del_monte: {
    version: 1,
    shot: "moonlight; a steep snow path climbing north between dark pines under a pale moon; {sendero} {pinos} {luna} {monte}; moves: the frost glints on the snow (the shimmer recipe: a pingpong)",
    draw: `rect sky 0,0,320,80 fade:0,1/160,0/160,80
ellipse moon 262,20,9,9 15
ellipse moon_halo 262,20,16,16 mix:,15@0.2
poly far_mount 0,72 50,40 95,62 150,28 205,58 260,36 320,56 320,84 0,84 1 e9
poly far_snow 150,28 162,40 150,36 140,42 1 e9
rect ground 0,84,320,136 fade:9,1/160,84/160,136
poly path 118,136 204,136 184,96 150,96 15 e9
poly path_shadow 150,96 184,96 176,104 158,104 mix:,0@0.5
poly pine_a 18,136 38,76 58,136 0 e1
poly pine_b 4,118 18,58 32,118 0 e1
poly pine_c 272,136 296,70 320,136 0 e1
poly pine_d 292,112 306,52 320,112 0 e1
rect trunk_a 35,128,4,8 6
rect trunk_c 293,128,6,8 6
poly pine_shade_a 38,76 58,136 46,136 mix:0,1@0.5
poly pine_shade_c 296,70 320,136 306,136 mix:0,1@0.5
poly pine_mid 78,112 88,80 98,112 0 e1
poly pine_mid2 230,118 242,84 254,118 0 e1
rect trunk_m 86,110,3,8 6
rect trunk_m2 240,116,3,8 6
poly drift_l 0,128 60,118 100,136 mix:9,15@0.5
poly drift_r 210,122 320,116 320,136 210,136 mix:9,15@0.5
line rut_l 126,134 150,100 c9
line rut_r 196,134 172,100 c9
line glint_a 96,120 102,120 c15
line glint_b 108,126 112,126 c15
line glint_c 140,112 144,112 c15
line glint_d 214,116 220,116 c15
line glint_e 230,126 233,126 c15
line glint_f 206,132 210,132 c15
dots frost 60,108 120,104 180,116 250,110 290,124 c9`,
    cycles: [
      {
        name: "the frost glints",
        areas: ["glint_a", "glint_b", "glint_c", "glint_d", "glint_e", "glint_f"],
        colors: [15, 7, 9],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: [],
    overlays: [{ object: "lazo_rosario", at: [150, 112] }]
  },
  puerto: {
    version: 1,
    shot: "moonlight; a mountain pass at night in the first frost; {viejo pastor} sits on {roca} facing the dark mouth of {cueva helada} to the north, with {ermita} to the west and {lago helado} to the east; moves: the lake's glints (the shimmer recipe: a pingpong)",
    draw: `rect sky 0,0,320,72 fade:1,9/0,0/0,72
rect snow 0,72,320,64 fade:15,9/0,72/0,135
ellipse moon 276,22,7,7 15
ellipse moon_glow 276,22,14,14 mix:,15@0.25
poly mount_l 0,74 50,28 100,74 1 e9
poly mount_r 196,74 250,34 320,74 1 e9
poly cave_mouth 138,72 178,72 170,58 152,50 136,60 0
line cave_edge 134,72 138,58 150,48 170,48 182,58 182,72 c15
rect cave_shade 128,72,60,4 mix:,0@0.5
poly roca 126,98 134,88 152,86 164,92 166,102 150,106 128,106 8 e15
ellipse viejo_pastor_head 147,72,3,3 0
poly viejo_pastor_body 142,77 153,77 157,92 140,92 6
poly viejo_pastor_arm 138,79 141,79 143,91 140,91 6
poly viejo_pastor_manta 150,78 158,78 160,88 150,88 7
poly viejo_pastor_legs 140,92 157,92 158,100 141,100 0
rect ermita 50,100,18,18 8
poly ermita_roof 48,100 59,88 70,100 4
rect ermita_door 57,108,4,10 0
rect lake 228,104,80,16 9
line lake_glint_a 240,110 246,110 c15
line lake_glint_b 258,114 266,114 c15
dots snow_far 20,30 60,20 110,40 200,22 240,46 300,58 c7`,
    cycles: [
      {
        name: "the lake's glints",
        areas: ["lake_glint_a", "lake_glint_b"],
        colors: [15, 7, 9],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: [],
    overlays: []
  },
  ermita: {
    version: 1,
    shot: "moonlight; a small hermitage with no door and a wooden cross inside, frost on the ground, a stone cabin to the west and the port's sea to the east; {cruz}, {ermita}, {cabaña}, {puerto}, {suelo}; moves: the stars (the stars recipe: a pingpong)",
    draw: `rect sky 0,0,320,72 fade:0,1/160,0/160,72
ellipse moon_glow 262,20,18,18 mix:,15@0.25
ellipse moon 262,20,7,7 15
dots stars 20,10 46,24 78,6 104,18 150,8 196,22 226,6 300,28 14,40 60,52 120,38 180,46 240,40 292,56 c15
dots stars_far 34,30 88,14 136,30 168,6 210,44 276,36 310,8 8,20 c9
rect ground 0,100,320,36 fade:7,0/160,100/160,136
dots frost 24,112 44,120 70,108 96,124 138,116 186,122 214,110 252,126 290,114 310,122 c15
rect sea 226,98,94,6 9
ellipse pool 160,122,44,6 mix:,15@0.2
rect shadow 124,112,72,3 0
poly cabin 40,92 90,92 90,112 40,112 mix:7,8@0.5 e7
poly cabin_roof 36,92 65,74 94,92 8 e7
rect cabin_door 58,100,10,12 0
poly hermitage 130,82 190,82 190,112 130,112 8 e7
poly hermitage_roof 122,82 160,50 198,82 8 e7
rect hermitage_inside 148,88,24,24 0
rect cruz_post 157,72,6,40 6 e14
rect cruz_arm 146,84,26,5 6 e14
line cruz_edge 157,72 157,108 c15`,
    cycles: [{ name: "the stars", areas: ["stars", "stars_far"], colors: [15, 9], style: "pingpong", ms: 2400 }],
    loops: [],
    overlays: []
  },
  refugio_pastor: {
    version: 1,
    shot: "moonlight; a bare stone hut with a cold hearth on the left, frozen wool on the floor, and the moonlit doorway to the east; {hearth}, {wool}, {doorway}; moves: nothing",
    draw: `rect wall 0,0,320,82 fade:1,0/160,0/160,82
rect floor 0,82,320,136 fade:1,0/160,82/160,136
rect beam 0,0,320,7 mix:0,8@0.5 e0
line rafter_a 20,7 60,0 c8
line rafter_b 200,7 240,0 c8
line course_a 0,30 150,30 c8
line course_b 0,48 150,48 c8
line course_c 90,14 90,30 c8
line course_d 40,30 40,48 c8
line course_e 140,48 140,82 c8
rect hearth 30,52,62,34 mix:8,0@0.5 e8
rect hearth_mouth 44,70,30,16 0
rect hearth_lip 40,68,38,3 8
line hearth_frost_a 34,54 90,54 c15
line hearth_frost_b 34,60 46,60 c7
dots frost_stone 12,20 40,12 66,26 100,18 130,40 22,44 80,58 c15
rect doorway_frame 234,24,6,62 8 e7
rect outside 240,28,24,58 1
ellipse moon 254,38,4,4 15
rect snow_out 240,70,24,16 9
ellipse glow_far 252,70,46,20 mix:,9@0.25
ellipse glow_mid 252,72,30,12 mix:,9@0.4
ellipse glow_near 250,74,18,7 mix:,15@0.3
rect shadow_door 210,82,40,20 mix:,0@0.7
rect shadow_hearth 30,120,70,8 mix:,0@0.6
poly wool_main 110,108 148,102 176,108 164,118 132,122 104,118 9 e15
poly wool_fold 120,114 150,110 158,116 132,120 mix:9,1@0.5
ellipse wool_clump 186,114,7,3 15
dots wool_frost 96,106 124,100 160,124 182,108 190,118 c15
line wool_edge_a 104,118 130,123 c15
line wool_edge_b 150,103 176,107 c15
rect bench 96,64,34,5 mix:6,0@0.5 e8
line bench_leg_a 100,69 100,82 c8
line bench_leg_b 126,69 126,82 c8
rect stool 196,86,10,4 8
line stool_leg 199,90 199,100 c8
dots floor_frost 20,96 60,110 88,126 216,100 270,122 300,96 c15
line floor_crack 150,128 176,130 c8
line floor_crack_b 40,88 62,90 c8
rect hearth_ash 40,112,40,4 mix:8,0@0.5`,
    cycles: [],
    loops: [],
    overlays: []
  },
  lago_helado: {
    version: 1,
    shot: "moonlight; a frozen black lake under a pale moon, its thin ice pale blue; the port's dark shore to the west; {lake}, {ice}, {moon}, {shore}, {cracks}; moves: the ice's glints under the moon (the shimmer recipe: a pingpong)",
    draw: `rect sky 0,0,320,50 fade:0,1/160,0/160,50
ellipse moon 250,20,8,8 15
dots stars 20,10 60,20 140,8 200,30 300,18 c15
dots far_stars 92,26 118,14 232,40 c7
poly far_shore 262,62 320,50 320,64 270,66 8
poly shore 0,70 42,62 78,74 96,96 70,122 30,136 0,136 8
poly shore_edge 0,70 42,62 78,74 96,96 mix:,8@0.5
rect lake 0,60,320,136 fade:1,0/160,60/160,136
poly ice 100,66 250,62 302,88 230,118 128,122 96,96 mix:9,1@0.4 e9
line crack_a 150,80 168,92 c15
line crack_b 168,92 186,88 c1
line crack_c 118,104 132,110 c1
line glint_a 196,76 202,76 c15
line glint_b 210,82 215,82 c7
line glint_c 178,102 183,102 c15
line glint_d 240,96 244,96 c7
line glint_e 226,70 230,70 c15
dots voice_a 150,124 c9
dots voice_b 206,128 c9`,
    cycles: [
      {
        name: "the ice's glints",
        areas: ["glint_a", "glint_b", "glint_c", "glint_d", "glint_e"],
        colors: [15, 7, 9],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: [],
    overlays: []
  },
  cueva_helada: {
    version: 1,
    shot: "moonlight; an ice cave's inner passage running north up a corridor of ice, seen from the cave floor; the pale salt-bright walls; the far glow of the corridor's end; moves: the walls' glints (the shimmer recipe: a pingpong)",
    draw: `rect cave 0,0,320,136 fade:0,1/160,40/160,136
rect floor 0,96,320,40 1
poly wall_left 0,0 112,0 96,70 60,136 0,136 mix:1,9@0.4 e9
poly wall_right 320,0 208,0 224,70 260,136 320,136 mix:1,9@0.4 e9
poly corridor 132,28 188,28 204,58 116,58 mix:9,15@0.5 e15
ellipse corridor_glow 160,36,26,12 mix:,15@0.3
ellipse corridor_core 160,38,10,5 15
poly stalactite_a 84,0 92,0 88,20 mix:9,15@0.5 e15
poly stalactite_b 236,0 244,0 240,24 mix:9,15@0.5 e15
poly stalactite_c 264,0 270,0 267,12 mix:9,15@0.5 e15
poly ice_ledge_l 40,96 88,96 72,104 30,104 mix:9,15@0.5 e15
poly ice_ledge_r 240,96 292,96 300,104 252,104 mix:9,15@0.5 e15
line wall_crack_l 18,40 26,62 c9
line wall_crack_r 300,50 292,74 c9
line glint_a 40,64 45,64 c15
line glint_b 48,70 52,70 c11
line glint_c 30,84 35,84 c15
line glint_d 268,58 273,58 c15
line glint_e 278,66 283,66 c11
line glint_f 300,88 304,88 c15
line glint_g 150,20 153,20 c15
line glint_h 168,16 171,16 c11
line glint_i 118,44 121,44 c15
line glint_j 200,44 203,44 c11
line glint_k 60,112 66,112 c15
line glint_l 210,118 216,118 c11
line glint_m 130,126 135,126 c15
line floor_rim 0,100 320,100 c9
line floor_shine_a 70,116 96,116 c9
line floor_shine_b 190,124 226,124 c9
dots frost_a 20,30 60,20 100,40 190,70 240,30 290,20 30,100 110,88 230,84 c15
dots frost_b 52,8 128,56 210,62 286,120 110,130 c11`,
    cycles: [
      {
        name: "the glints",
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
        colors: [15, 11, 9],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: [],
    overlays: []
  },
  galeria: {
    version: 1,
    shot: "moonlight; an ice corridor running back to a broken ice bridge, the void of frozen air across it and the summit beyond; {galeria}, {void} (the gap), {summit}, {ice} (the floor and walls); moves: the ice's glints (the shimmer recipe: a pingpong)",
    draw: `rect sky 0,0,320,70 fade:0,1/0,0/0,70
ellipse moon 262,20,7,7 15
poly summit 150,70 168,44 178,52 190,36 212,70 9
rect void 136,70,50,8 0
poly wall_l 0,0 120,62 120,78 0,136 fade:0,1/0,0/120,70
poly wall_r 320,0 200,62 200,78 320,136 fade:0,1/320,0/200,70
poly floor 0,136 120,78 200,78 320,136 mix:9,1@0.4
line edge_l 0,100 120,70 c9
line edge_r 320,100 200,70 c9
line lip 136,70 186,70 c15
line glint_a 40,110 46,110 c15
line glint_b 52,118 56,118 c11
line glint_c 230,104 236,104 c15
line glint_d 214,98 218,98 c11
line glint_e 150,88 154,88 c15`,
    cycles: [
      {
        name: "the ice glints",
        areas: ["glint_a", "glint_b", "glint_c", "glint_d", "glint_e"],
        colors: [15, 7, 9],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: [],
    overlays: []
  },
  cumbre: {
    version: 1,
    shot: "fog; a girl sitting alone in deep snow on a windswept summit; {rosario} in the middle, {nieve} under her, {montanas} and {cielo} far off, {pasillo} south (not drawn); moves: the drifting snow (the rain recipe: a scroll left)",
    draw: `rect sky 0,0,320,70 mix:8,7@0.5
ellipse glow 244,30,44,22 mix:,15@0.3
ellipse glow_core 244,30,22,12 mix:,15@0.3
poly peak_a 0,70 40,38 90,70 8 e7
poly peak_b 80,70 150,28 232,70 8 e7
poly peak_c 196,70 268,42 320,70 7
poly ridge 0,86 60,72 130,84 200,70 320,88 7
rect snow 0,88,320,48 fade:15,7/0,88/0,136
poly snow_shadow 120,112 200,112 214,118 110,118 mix:,0@0.4
ellipse shade 160,117,24,4 mix:,0@0.7
line snow_ridge_a 20,100 96,96 c15
line snow_ridge_b 180,100 300,96 c15
ellipse rosario_head 160,84,4,5 6 e15
poly rosario_body 154,91 166,91 170,108 150,108 4 e0
line rosario_arm_l 152,93 145,104 c0
line rosario_arm_r 168,93 175,104 c0
poly rosario_hem 146,108 174,108 178,115 142,115 0
line rosario_rim 142,116 178,116 c15
dots flakes_far 30,20 52,12 80,26 110,8 138,22 176,10 206,24 236,14 262,28 292,10 40,40 70,48 120,38 160,44 210,36 250,50 300,42 20,58 60,62 100,54 150,60 200,56 280,62 c7
dots flakes_near 12,12 46,30 90,16 124,34 170,18 196,40 228,8 270,20 304,34 30,66 84,72 140,68 232,64 298,70 c15`,
    cycles: [
      {
        name: "the drifting snow",
        areas: ["flakes_far", "flakes_near"],
        style: "scroll",
        dir: "left",
        ms: 120
      }
    ],
    loops: [],
    overlays: []
  }
};

export const endings = {
  give_milk: {
    version: 1,
    shot: "dusk; a lone girl sitting in the snow on a mountain top, a warm cup held to her hands; palette: dusk; moves: the falling snow (the scroll recipe: down, quick), the warm milk's glow on the snow (the lamplight recipe: a flicker)",
    draw: `rect sky 0,0,320,80 fade:1,12/0,0/0,80
ellipse sun 240,72,10,8 14
poly ridge 0,66 70,40 140,62 220,34 320,66 320,84 0,84 5
rect snow 0,80,320,56 15
rect snow_shade 0,108,320,28 mix:7,15@0.5
ellipse head 160,70,3,3 0
poly body 155,74 165,74 166,92 154,92 0 e0
line arm_l 156,76 149,84 c0
line arm_r 164,76 170,80 c0
rect legs_a 154,92,4,10 0
rect legs_b 161,92,4,10 0
rect cup 168,78,4,4 15 e0
poly shadow 148,102 176,102 180,104 144,104 mix:,0@0.7
dots glow_dots 162,86 166,88 174,88 178,86 180,90 c14
ellipse glow 170,84,9,5 mix:,14@0.3
dots flakes 12,10 30,24 48,6 64,30 80,14 96,4 112,26 128,12 144,34 176,8 192,22 208,4 224,28 240,16 256,36 272,8 288,20 304,32 20,44 56,50 100,46 150,50 190,44 230,52 268,48 300,56 c15
line sn_a 40,120 60,120 c7
line sn_b 200,126 230,126 c7
line sn_c 96,128 116,128 c7`,
    cycles: [
      { name: "the falling snow", areas: ["flakes"], style: "scroll", dir: "down", ms: 110 },
      {
        name: "the milk's warm glow",
        areas: ["glow_dots", "glow"],
        colors: [14, 6],
        style: "flicker",
        ms: [500, 1600]
      }
    ],
    loops: []
  },
  lake_leap: {
    version: 1,
    shot: "moonlight; a figure leaping over thin ice toward a black hole in the lake, with cracks spreading out; moves: the lake's glints (the shimmer recipe: a pingpong)",
    draw: `rect sky 0,0,320,62 fade:1,9/0,0/0,62
ellipse moon 268,18,9,9 15
rect hills 0,50,320,14 mix:0,1@0.5
rect lake 0,62,320,74 fade:1,0/0,70/0,136
rect ice 40,72,220,36 mix:9,1@0.6 e9
ellipse hole 150,92,13,5 0
line crack_a 150,91 110,80 c9
line crack_b 150,92 190,84 c9
line crack_c 140,94 96,100 c1
dots ripples 136,100 164,100 124,96 176,96 150,103 c9
ellipse head 150,50,3,3 0
poly body 146,54 154,54 156,72 144,72 0
poly arm_l 140,56 146,56 136,44 132,46 0
poly arm_r 154,56 160,56 168,46 164,44 0
poly leg_l 146,72 150,72 146,84 142,84 0
poly leg_r 150,72 154,72 158,82 154,84 0
line glint_a 240,84 246,84 c15
line glint_b 252,88 258,88 c7
line glint_c 236,92 240,92 c9
line glint_d 60,112 66,112 c9
line glint_e 92,118 98,118 c7`,
    cycles: [
      {
        name: "the lake glints",
        areas: ["glint_a", "glint_b", "glint_c", "glint_d", "glint_e"],
        colors: [15, 7, 9],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: []
  },
  died: {
    version: 1,
    shot: "moonlight; a dark figure leaps over a black lake and breaks thin ice at its feet, with no one surfacing; moves: the water's glints by the break (the shimmer recipe: a pingpong)",
    draw: `rect sky 0,0,320,90 fade:0,1/0,0/0,88
ellipse moon 260,22,9,9 15
rect lake 0,88,320,48 fade:1,0/0,88/0,135
rect ice 96,88,130,5 mix:9,1@0.5
line crack 150,93 146,100 158,106 c0
poly shard 150,95 156,93 158,98 152,99 9 e0
ellipse head 140,42,3,3 0
poly body 137,46 145,46 146,66 138,66 0
line arm_a 137,48 128,40 c0
line arm_b 145,48 154,56 c0
line leg_a 139,66 130,78 c0
line leg_b 144,66 152,76 c0
line glint_a 148,104 154,104 c15
line glint_b 158,108 163,108 c7
line glint_c 142,112 148,112 c9
line glint_d 166,103 170,103 c15`,
    cycles: [
      {
        name: "the water glints",
        areas: ["glint_a", "glint_b", "glint_c", "glint_d"],
        colors: [15, 7, 9],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: []
  }
};

export const boxart = {
  shot: "a lone figure with a lantern stands at the foot of a huge snowbound mountain under a cold moon, moonlight palette; who will reach the summit before the frost covers the girl?",
  draw: `rect sky 0,0,480,305 fade:1,0/0,0/0,300
ellipse moon 380,60,22,22 15
dots stars 40,30 90,70 150,22 300,44 430,130 60,120 c15
poly far_left 0,300 90,190 170,300 mix:1,0@0.5
poly far_right 320,300 400,200 480,300 mix:1,0@0.5
poly mountain 30,300 230,40 430,300 fade:9,1/230,60/230,300 e9
poly cap 188,96 230,40 272,96 250,88 230,104 210,88 15
poly shade 240,60 430,300 300,300 mix:1,0@0.5
line ridge 230,40 200,120 226,160 c9
line ridge2 230,40 262,130 240,200 c9
poly snowfield 0,286 480,286 480,304 0,304 15
dots snow 60,200 120,230 380,220 410,250 140,250 c15
dots flakes 100,160 140,180 330,150 360,190 420,170 c15
poly cliff 300,200 330,176 360,200 340,240 mix:0,1@0.5
ellipse girl_shadow 250,200,4,2 mix:,0@0.7
ellipse girl_head 250,190,2,2 0
rect girl_body 248,193,4,7 0
ellipse shadow 200,297,10,2 mix:,0@0.7
ellipse head 200,268,4,4 0 e9
poly body 196,273 204,273 206,286 194,286 0
poly arm_left 194,274 190,284 192,286 196,278 0
poly arm_right 204,274 209,280 207,282 203,278 0
rect leg_left 196,286,3,10 0
rect leg_right 201,286,3,10 0
line rim 204,272 206,286 c15
ellipse lamp 209,281,2,2 15
dots glow 212,278 214,282 213,285 216,280 c15`,
  titleAt: "bottom"
};

// The colour the cover and the box art stand on, as the world states it (BRIEF.md §7); a world that states none has none: the game measures it from the rooms.
export const bg = 1;
