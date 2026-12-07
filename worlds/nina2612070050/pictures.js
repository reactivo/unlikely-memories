// Pictures for "La niña de los zapatos nuevos" (shared by the world's languages): one per room (16) and one per ending (2), as the world's AI drew them in the short notation
// (BRIEF.md §7); the poster of its page (cover) and its box art. Written by tools/world.mjs add from the hand-in.

export default {
  taller: {
    version: 1,
    shot: "lamplight; a cramped locksmith's workshop lit by one hanging lamp; {banco} a workbench with a vise against the back wall; {puerta taller} the street door on the near side, shut; {llave taller} a key hanging on the wall hook; {radio} a radio on the shelf; {molde cera} a wax mould on the bench; {martillo} a hammer on the floor; moves: nothing",
    draw: `rect wall 0,0,320,96 fade:6,0/160,8/160,96
rect floor 0,96,320,40 mix:6,0@0.5
ellipse glow_far 160,30,80,44 mix:,14@0.2
ellipse glow_mid 160,30,52,30 mix:,14@0.35
ellipse glow_near 160,28,28,16 mix:,14@0.5
line lamp_cord 160,0 160,12 c0
ellipse lamp 160,14,8,4 14 e15
rect shelf 196,46,60,3 6 e0
rect shelf_goods 204,38,10,8 8
rect shelf_goods2 230,40,8,6 4
line hook_wall 52,44 52,56 c0
dots hook_marks 40,30 60,34 80,20 c8
rect bench_top 36,78,124,6 6 e0
rect bench_leg_l 40,84,5,22 0
rect bench_leg_r 151,84,5,22 0
rect bench_shelf 44,94,110,3 0
rect vise 96,68,12,10 8 e0
rect vise_jaw 104,70,4,6 7
rect bench_shadow 40,106,120,4 mix:,0@0.7
rect puerta_taller 124,100,56,36 6 e0
rect puerta_taller_frame 120,98,64,2 0
rect puerta_taller_knob 170,118,2,2 14
rect puerta_taller_open 124,100,56,36 0
poly puerta_taller_open_panel 124,100 150,104 150,130 124,136 mix:6,0@0.5 e0
rect floor_shadow 110,130,84,4 mix:,0@0.7
ellipse martillo_shadow 240,118,10,2 mix:,0@0.7`,
    cycles: [],
    loops: [],
    overlays: [
      { object: "llave_taller", at: [52, 62] },
      { object: "radio", at: [212, 22] },
      { object: "molde_cera", at: [64, 66] },
      { object: "martillo", at: [232, 108] }
    ]
  },
  calle_mayor: {
    version: 1,
    shot: "gaslight; a cobbled street at night between old house fronts, one lamp at the far centre, the north way a dark gap ahead, the east and west ways doorways in the side walls, the south way not drawn; {calle}; moves: nothing",
    draw: `rect sky 0,0,320,50 0
rect back_wall 90,50,140,30 mix:8,0@0.5
rect north_way 136,52,48,28 0
poly left_wall 0,30 90,50 90,82 0,136 fade:8,0/0,30/90,82
poly right_wall 230,50 320,30 320,136 230,82 mix:6,0@0.5
rect east_door 280,70,24,44 0 e6
rect west_door 14,70,24,44 0 e6
rect left_window 40,60,14,12 mix:6,14@0.5
rect right_window 262,58,14,12 mix:6,14@0.5
poly street 0,136 320,136 240,82 80,82 fade:8,0/160,82/160,136
line pole 160,50 160,82 c0
ellipse lamp_glow 160,58,44,26 mix:,14@0.3
ellipse lamp_glow_inner 160,58,22,12 mix:,14@0.5
ellipse lamp 160,50,3,3 14
poly shadow 60,100 150,100 130,118 40,118 mix:,0@0.7
line cobble_a 0,122 320,122 c0
line cobble_b 60,128 200,128 c0`,
    cycles: [],
    loops: [],
    overlays: []
  },
  zapateria: {
    version: 1,
    shot: "lamplight; a shoemaker's shop at night, a lamp over the counter, shoes hanging on strings; {zapatero} stands behind the counter; {estante} fills the back wall with shoes; {libreta} lies on the counter; {zapatos nuevos} sit on the counter; moves: nothing",
    draw: `rect wall 0,0,320,86 fade:14,6/60,24/300,86
rect floor 0,86,320,50 mix:0,6@0.4
line fl1 0,104 320,104 c0
line fl2 0,120 320,120 c0
ellipse lamp_glow 60,26,46,30 mix:,14@0.25
ellipse lamp_core 60,22,5,4 14
line lamp_cord 60,0 60,16 c0
line cuerda 40,24 120,40 c0
line cuerda2 130,20 200,36 c0
rect hang1 38,32,8,6 12
rect hang2 110,38,8,6 14
rect estante_back 196,10,108,64 mix:0,6@0.3
rect estante_board 200,22,100,3 6 e0
rect estante_board2 200,50,100,3 6 e0
rect estante_shoe1 206,14,10,8 12
rect estante_shoe2 224,16,10,6 14
rect estante_shoe3 250,14,12,8 12
rect estante_shoe4 274,18,9,4 14
rect estante_shoe5 214,40,10,10 14
rect estante_shoe6 262,38,12,12 12
rect counter 20,80,180,8 6 e0
rect counter_front 20,88,180,30 mix:0,6@0.5
line counter_edge 20,96 200,96 c0
poly zapatero_body 160,62 180,62 184,86 156,86 8 e14
ellipse zapatero_head 170,54,4,4 6 e14
line zapatero_arm_l 160,66 152,80 c8
line zapatero_arm_r 180,66 188,78 c8
dots glint 66,62 67,62 c15`,
    cycles: [],
    loops: [],
    overlays: [{ object: "libreta", at: [100, 68] }, { object: "zapatos_nuevos", at: [60, 64] }]
  },
  bodega: {
    version: 1,
    shot: "cellar; a cold vaulted wine cellar lit by one lamp at the left, empty barrels, dripping water from the ceiling, the stairs up to the east; moves: nothing",
    draw: `rect ceiling 0,0,320,34 fade:8,0/160,0/160,34
rect wall 0,34,320,64 fade:8,0/0,34/0,64
line beam 0,34 320,30 c8
line beam2 120,0 120,34 c8
rect floor 0,98,320,38 fade:6,0/60,98/320,136
ellipse glow 60,44,70,46 mix:,14@0.3
ellipse glow2 60,44,36,36 mix:,14@0.5
ellipse lamp 60,44,4,4 14
line cord 60,0 60,40 c8
rect back_wall 0,64,320,34 fade:8,0/160,64/160,98
dots drips 130,36 150,42 180,38 205,44 c1
ellipse barrel1 110,88,14,18 6 e0
rect barrel1_band 97,80,27,2 8
rect barrel1_band2 97,94,27,2 8
ellipse barrel2 150,92,12,14 mix:6,0@0.5 e0
rect barrel2_band 140,88,24,2 8
ellipse barrel3 200,90,13,16 mix:6,0@0.5 e0
rect barrel3_band 190,86,26,2 8
ellipse shadow1 118,108,22,4 mix:,0@0.7
ellipse shadow2 160,108,18,4 mix:,0@0.7
ellipse shadow3 208,110,22,4 mix:,0@0.7
rect exit 272,62,48,74 0
poly step1 262,134 300,134 300,130 262,130 8 e0
poly step2 268,128 300,128 300,124 268,124 8 e0
poly step3 274,122 300,122 300,118 274,118 8 e0
poly step4 280,116 300,116 300,112 280,112 8 e0
rect dirt 0,128,320,8 mix:0,6@0.3`,
    cycles: [],
    loops: [],
    overlays: []
  },
  plaza: {
    version: 1,
    shot: "moonlight; a dry fountain in an empty plaza under a pale moon, the street opening north between dark house fronts, the town hall to the west and the mayor's house to the east; {fountain}, {stones}, {street}, {hall}, {house}; moves: nothing",
    draw: `rect sky 0,0,320,70 fade:1,0/0,0/0,70
ellipse moon 262,18,7,7 15
dots stars 20,10 60,22 110,6 140,18 200,8 c15
rect ground 0,70,320,66 fade:9,1/0,70/0,136
poly west_building 0,24 40,24 58,40 60,100 0,100 mix:8,0@0.5 e7
rect hall_door 22,76,12,24 0
poly east_house 320,30 270,30 262,44 260,100 320,100 mix:8,0@0.5 e7
rect house_door 290,76,12,24 0
poly street 120,30 200,30 196,70 124,70 fade:1,0/0,30/0,70 e7
ellipse basin_rim 160,100,30,8 7
ellipse basin_inner 160,102,22,5 8
rect column 157,80,6,22 7
poly fountain_shadow 130,112 190,112 186,118 134,118 mix:,0@0.7
dots stones 40,118 70,124 230,120 260,128 c8`,
    cycles: [],
    loops: [],
    overlays: []
  },
  ayuntamiento: {
    version: 1,
    shot: "lamplight; a long table under a hanging lamp in a stone hall, the mayor's portrait on the wall, and three dark ways out; {mesa} {retrato} {lampara} {archivo} {plaza} {campanario}; moves: nothing",
    draw: `rect wall 0,0,320,96 fade:6,0/160,30/160,96
rect floor 0,96,320,40 fade:6,0/160,100/160,135
ellipse glow 160,70,70,34 mix:,14@0.3
ellipse glow_core 160,70,36,18 mix:,14@0.4
rect window 40,30,20,28 1
rect window_frame 38,28,24,2 6
rect door_w 0,60,20,36 0
rect door_w_edge 20,58,2,40 6
rect door_e 300,60,20,36 0
rect door_e_edge 298,58,2,40 6
poly up_stair 146,0 174,0 170,8 150,8 0
rect retrato_marco 196,24,36,44 6 e14
rect retrato_fondo 200,28,28,36 8
ellipse retrato_cabeza 214,40,5,6 0
poly retrato_cuerpo 206,50 222,50 226,66 202,66 0
rect lampara 156,64,8,4 14
line lampara_cadena 160,0 160,64 c6
poly mesa 70,84 250,84 260,92 60,92 6 e14
rect mesa_pata_1 80,92,4,20 0
rect mesa_pata_2 236,92,4,20 0
poly mesa_sombra 60,112 270,112 260,120 70,120 mix:,0@0.7
rect silla_l 100,98,8,12 6
rect silla_r 232,98,8,12 6
line veta_mesa 90,88 230,88 c14
dots polvo 110,100 150,104 190,102 c8`,
    cycles: [],
    loops: [],
    overlays: []
  },
  archivo: {
    version: 1,
    shot: "lamplight; a dusty archive of tall shelves stacked with yellowed papers, half-open drawers on the floor, a lamp hanging overhead and a dark doorway east; {shelves} {papers} {drawers} {lamp}; moves: nothing",
    draw: `rect wall 0,0,320,100 fade:6,0/160,30/160,100
rect floor 0,100,320,36 fade:6,0/160,100/160,135
rect window 58,20,14,22 1 e6
line window_bar 65,20 65,42 c6
rect shelf_l 14,18,64,80 6 e0
rect shelf_l_in 20,24,52,70 0
line shelf_l_b1 20,44 72,44 c6
line shelf_l_b2 20,64 72,64 c6
line shelf_l_b3 20,84 72,84 c6
rect papers_l1 22,28,12,14 14
rect papers_l2 38,28,10,14 mix:14,6@0.5
rect papers_l3 52,30,14,12 14
rect papers_l4 24,48,16,14 mix:14,6@0.5
rect papers_l5 44,50,22,12 14
rect papers_l6 24,68,12,14 mix:14,6@0.5
rect papers_l7 40,70,18,12 14
rect shelf_r 226,18,80,80 6 e0
rect shelf_r_in 232,24,68,70 0
line shelf_r_b1 232,44 300,44 c6
line shelf_r_b2 232,64 300,64 c6
line shelf_r_b3 232,84 300,84 c6
rect papers_r1 236,28,14,14 14
rect papers_r2 254,30,12,12 mix:14,6@0.5
rect papers_r3 270,28,16,14 14
rect papers_r4 236,50,18,12 mix:14,6@0.5
rect papers_r5 258,52,14,12 14
rect papers_r6 278,48,14,14 14
rect papers_r7 240,70,22,12 mix:14,6@0.5
rect papers_r8 268,72,16,12 14
rect shadow_l 14,100,72,10 mix:,0@0.7
rect shadow_r 226,100,80,10 mix:,0@0.7
rect drawer 120,96,44,14 6 e0
rect drawer_in 124,99,36,7 0
rect drawer_paper 128,92,28,6 14
rect drawer_front 150,110,22,6 mix:6,0@0.5 e0
rect lamp_cord 158,0,2,12 8
ellipse lamp 160,14,5,3 14 e6
ellipse glow_out 160,50,90,50 mix:,14@0.15
ellipse glow_mid 160,50,60,36 mix:,14@0.3
ellipse glow_in 160,50,34,22 mix:,14@0.45
rect door_east 286,50,34,58 0 e6
rect door_frame 282,46,4,66 6
rect door_glow 256,104,30,4 mix:,14@0.3
dots dust 40,10 90,30 120,12 200,8 260,20 300,14 c7
dots dust2 30,60 180,30 210,50 c7
line crack_l 100,60 110,80 c0
line crack_r 200,96 210,100 c0`,
    cycles: [],
    loops: [],
    overlays: []
  },
  campanario: {
    version: 1,
    shot: "moonlight; a silent bell in a stone belfry under a night sky; {campana} {rendijas} {escalera}; moves: nothing",
    draw: `rect sky 0,0,320,136 fade:0,1/0,0/0,136
ellipse glow 160,46,44,34 mix:,15@0.25
ellipse moon 250,22,9,9 15
dots stars 20,12 60,30 90,8 300,50 280,70 40,44 c15
rect ground 0,116,320,20 fade:0,8/0,116/0,136
poly house_l 0,96 36,96 36,118 0,118 0
poly house_r 282,100 320,100 320,118 282,118 0
rect tower 120,30,80,106 fade:8,0/160,30/160,136
rect tower_shade 184,30,16,106 mix:8,0@0.5
rect cornice 118,28,84,5 7
poly roof 122,30 160,8 198,30 8 e7
rect belfry 134,38,52,30 0
rect beam_l 142,38,3,30 6
rect beam_r 175,38,3,30 6
poly bell 148,46 172,46 176,62 144,62 7 e15
rect bell_lip 144,61,32,3 8
line course_1 120,58 200,58 c0
line course_2 120,76 200,76 c0
line course_3 120,94 200,94 c0
line crack_1 128,70 134,80 c0
line crack_2 186,84 192,96 c0
line crack_3 166,104 170,114 c0
rect stairs 150,100,20,36 mix:6,0@0.5
rect hatch 152,112,16,24 0
line rail_l 148,100 148,136 c7
line rail_r 172,100 172,136 c7
line wind_1 100,40 116,44 c15
line wind_2 96,60 112,62 c11
line wind_3 204,110 222,108 c11`
  },
  casa_alcalde: {
    version: 1,
    shot: "lamplight; the mayor's entrance hall with a hanging lamp, a dark stair going up and a doorway west onto the square; {lampara} and {escalera} and {puerta}; moves: nothing",
    draw: `rect wall 0,0,320,90 fade:0,6/160,30/160,90
rect floor 0,90,320,46 fade:6,0/160,90/160,136
ellipse glow 160,40,70,44 mix:,14@0.3
ellipse glow2 160,40,36,24 mix:,14@0.5
rect door_west 0,50,34,86 0
rect window 244,30,22,30 1 e9
poly curtain 236,28 244,28 246,62 236,62 4 e6
poly curtain_r 268,28 260,28 258,62 268,62 4 e6
rect upper_stair 196,36,44,24 0
poly stairs 196,90 262,90 236,60 204,60 6 e0
line stair_rail 262,90 236,60 c6
line lamp_cord 160,0 160,14 c0
ellipse lamp 160,18,5,4 14
rect rug 118,108,84,14 mix:4,0@0.5
rect table 216,104,40,4 6 e0
rect table_leg 222,108,3,14 0
rect table_leg2 248,108,3,14 0
rect shadow 108,102,110,6 mix:,0@0.7
rect frame 150,58,20,28 0 e6`,
    cycles: [],
    loops: [],
    overlays: []
  },
  dormitorio_lucia: {
    version: 1,
    shot: "lamplight; a girl's bedroom at night, lit by a lamp on a side table; {cama} unmade, {muneca} headless on the floor, {barro} dried mud beside the bed, {ventana} with moonlight, {escalera} stairwell down to the mayor's house, {lampara} lamp; moves: {lucia} sits at the bed's edge, the lamp flickers",
    draw: `rect wall 0,0,320,90 fade:6,0/250,60/40,90
rect floor 0,90,320,46 fade:6,0/160,90/160,135
ellipse lampara_glow 264,66,58,40 mix:,14@0.3
ellipse lampara_glow2 264,66,34,22 mix:,14@0.4
rect window 36,18,30,36 1 e6
rect window_light 40,22,22,28 9
line window_bar 51,22 51,50 c6
line window_bar2 40,36 62,36 c6
rect bed_head 52,70,6,36 6
rect cama 58,86,96,22 7
rect cama_blanket 58,94,96,14 4
rect cama_pillow 60,84,18,8 15
rect cama_leg 60,108,6,8 6
rect cama_leg2 144,108,6,8 6
poly barro 124,118 150,114 158,124 132,128 6
rect barro_shadow 126,122,30,6 mix:,0@0.7
rect muneca 196,100,10,12 13
rect muneca_dress 194,108,14,8 5
rect mesa 250,76,26,4 6
rect mesa_leg 254,80,3,30 6
rect mesa_leg2 271,80,3,30 6
ellipse lampara 264,62,8,6 14 e6
rect lampara_base 260,68,8,8 6
poly escalera 280,110 318,110 318,135 288,135 0
line escalera_step 284,116 318,116 c8
line escalera_step2 288,122 318,122 c8
line escalera_step3 292,128 318,128 c8
dots estrellas 14,6 60,4 90,10 c15`,
    cycles: [
      {
        name: "lampara_parpadeo",
        areas: ["lampara"],
        colors: [14, 12],
        style: "flicker",
        ms: [400, 1600]
      }
    ],
    loops: [],
    overlays: [{ object: "llave_alcalde", at: [96, 110] }, { object: "lucia", at: [118, 112], tall: 70 }]
  },
  iglesia: {
    version: 1,
    shot: "lamplight; a dark church nave with an altar under a lamp, empty pews, a barred iron grille at the back over the crypt stair, a blue window and a door east; {verja cripta} {altar} {bancos} {velas} {ventana} {puerta este}; moves: nothing",
    draw: `rect wall 0,0,320,84 fade:0,6/160,0/160,84
rect floor 0,84,320,52 fade:6,0/160,84/160,136
ellipse lamp_glow 160,30,60,34 mix:,14@0.3
ellipse lamp_core 160,30,26,18 mix:,14@0.5
rect pillar_w 14,0,16,84 mix:8,0@0.5 e0
rect pillar_e 290,0,16,84 mix:8,0@0.5 e0
rect window 34,12,18,30 1 e9
line window_bar 43,12 43,42 c9
line window_bar2 34,27 52,27 c9
rect window_e 262,12,18,30 1 e9
line window_e_bar 271,12 271,42 c9
rect altar 138,50,44,22 6 e0
rect altar_cloth 134,70,52,6 14
rect altar_top 138,48,44,4 mix:14,6@0.5
rect candle_a 142,38,2,10 7
rect candle_b 176,38,2,10 7
rect candle_c 158,34,2,12 7
dots flame_glints 143,36 177,36 159,32 c14
poly bench1 58,104 130,104 134,110 54,110 6 e0
poly bench2 186,104 258,104 262,110 182,110 6 e0
poly bench3 40,120 122,120 128,128 34,128 6 e0
poly bench4 198,120 280,120 286,128 192,128 6 e0
line bench_back1 60,96 128,96 c6
line bench_back2 188,96 256,96 c6
rect bench_shadow1 56,110,76,4 mix:,0@0.7
rect bench_shadow2 184,110,76,4 mix:,0@0.7
rect verja_cripta 128,90,64,38 mix:8,0@0.5 e0
line verja_cripta_bars1 136,90 136,128 c7
line verja_cripta_bars2 148,90 148,128 c7
line verja_cripta_bars3 160,90 160,128 c7
line verja_cripta_bars4 172,90 172,128 c7
line verja_cripta_bars5 184,90 184,128 c7
rect verja_cripta_open 128,90,64,38 0
line verja_cripta_open_steps1 136,100 184,100 c6
line verja_cripta_open_steps2 140,108 180,108 c6
line verja_cripta_open_steps3 144,116 176,116 c6
line verja_cripta_open_steps4 150,124 170,124 c6
rect puerta_este_arch 268,58,30,50 mix:6,0@0.5 e0
rect puerta_este 276,66,22,42 0
rect north_arch 150,0,20,4 mix:0,8@0.5
rect step_front 120,128,80,8 mix:6,0@0.5`
  },
  cripta: {
    version: 1,
    shot: "cellar; a stone crypt lit by one lamp near the stair; the stair opening north in the back wall; {ataud}, an old wooden coffin on the floor in the centre; moves: nothing",
    draw: `rect wall 0,0,320,80 fade:8,0/160,0/160,80
rect floor 0,80,320,56 fade:0,8/160,136/160,80
rect niche_l 24,40,36,22 mix:0,8@0.6 e8
rect niche_r 252,40,36,22 mix:0,8@0.6 e8
ellipse lamp_glow 60,30,46,30 mix:,14@0.3
ellipse lamp_core 60,30,16,14 mix:,14@0.6
rect lamp_bracket 58,40,4,8 8
rect stair_wall 136,20,48,20 mix:8,0@0.5
poly stair_hole 146,30 174,30 190,80 130,80 0
line step_a 146,46 174,46 c8
line step_b 140,58 180,58 c8
line step_c 134,70 186,70 c8
line stair_rail_l 146,30 130,80 c8
line stair_rail_r 174,30 190,80 c8
poly shadow 112,116 208,116 216,128 104,128 mix:,0@0.7
poly ataud 130,96 190,96 196,108 186,118 134,118 124,108 6 e0
rect ataud_plank 134,104,52,2 mix:0,6@0.5
rect ataud_open_box 132,100,56,18 0 e6
poly ataud_open_lid 126,98 194,98 190,84 130,84 6 e0
rect ataud_open_inside 136,102,48,12 0
line ataud_open_edge 132,100 188,100 c8
dots candle_flame 230,96 231,96 c4
rect candle 230,98,3,8 7
dots floor_dust 40,104 70,118 100,110 260,122 288,108 c8
line crack_a 20,110 34,118 c0
line crack_b 280,126 300,118 c0
rect niche_skull_l 30,48,10,8 7
rect niche_skull_r 258,48,10,8 7`,
    cycles: [],
    loops: [],
    overlays: []
  },
  cementerio: {
    version: 1,
    shot: "moonlight; a graveyard under a full moon: crooked wooden {cruces} on raised earth, an open {tumba} with a gap in the soil, a dark {iglesia} to the west, and {lucia} walking from the graves; moves: Lucía walks slowly among the graves",
    draw: `rect sky 0,0,320,92 fade:1,0/160,0/160,92
rect earth 0,92,320,44 mix:1,0@0.5
ellipse moonglow 250,20,34,34 mix:,15@0.3
ellipse moon 250,20,9,9 15
dots stars 20,12 48,26 96,8 130,30 200,10 290,44 60,40 c15
rect church 0,40,46,58 0
rect tower 40,14,12,84 0
poly roof 36,14 46,4 52,14 mix:0,1@0.5 e1
rect door_iglesia 14,84,8,14 1
rect cross_v1 78,62,3,36 0
rect cross_h1 72,72,15,3 0
rect cross_v2 118,66,3,32 0
rect cross_h2 112,76,15,3 0
poly cross_v3 196,70 199,70 201,100 194,100 0
rect cross_h3 190,80,15,3 0
rect cross_v4 262,64,3,36 0
rect cross_h4 256,74,15,3 0
rect tumba_mound 100,96,16,8 1
rect tumba_mound2 220,100,20,8 1
poly tumba 146,94 176,94 172,106 150,106 0 e9
poly tumba_soil 148,94 174,94 176,98 146,98 mix:1,0@0.5
rect tierra_1 80,104,10,4 1
rect tierra_2 240,112,14,4 1
rect sendero 150,128,20,8 mix:1,0@0.5
line ruta 176,126 240,136 c9`,
    cycles: [],
    loops: [],
    overlays: [{ object: "lucia", at: [160, 122], tall: 60 }]
  },
  sendero_monte: {
    version: 1,
    shot: "moonlight; a stony mountain path climbing at night toward a cemetery wall with crosses to the north and a small hermitage to the east; {camino}, {piedras}, {cementerio}, {ermita}; moves: nothing",
    draw: `rect sky 0,0,320,136 fade:0,1/160,0/160,92
ellipse moon 258,22,9,9 15
dots stars 30,12 70,28 120,8 190,18 290,40 c15
poly far_hills 0,70 40,50 80,68 130,44 180,66 230,52 270,70 320,56 320,100 0,100 0
rect ground 0,96,320,40 fade:1,0/160,96/160,136
poly camino 140,136 190,136 176,116 168,100 150,92 158,80 140,80 130,92 148,104 128,116 mix:9,1@0.3 e9
dots piedras 120,120 186,112 136,100 170,88 150,126 196,128 c9
rect cem_wall 120,48,60,12 mix:8,0@0.5 e7
rect cross_a 136,32,2,14 7
rect cross_a_bar 132,36,10,2 7
rect cross_b 160,34,2,14 7
rect cross_b_bar 156,38,10,2 7
rect ermita_shadow 206,98,52,4 mix:,0@0.7
rect ermita_body 212,76,40,22 mix:7,8@0.3 e0
poly ermita_roof 208,76 232,58 256,76 7 e15
rect ermita_door 226,86,8,12 0
rect ermita_bell 231,48,2,8 7
rect ermita_bell_bar 229,51,6,2 7`,
    cycles: [],
    loops: [],
    overlays: []
  },
  ermita: {
    version: 1,
    shot: "moonlight; a bare hermitage room with a wall, a bench and an unlit candle; {bench}, {candle}, {doorway} to the west onto the moonlit path; moves: nothing",
    draw: `rect wall 40,8,240,72 fade:8,0/160,8/160,80
rect floor 40,80,240,56 mix:8,0@0.5
poly doorway 40,28 84,20 84,112 40,120 fade:9,1/40,28/84,112 e1
ellipse moon 62,40,6,6 15
rect path 40,108,44,12 9
rect shadow 40,80,240,6 mix:,0@0.7
rect bench 170,70,60,6 6 e0
rect bench_leg 174,76,4,14 0
rect bench_leg2 220,76,4,14 0
rect candle 200,56,4,18 7 e15
line candle_wick 202,54 202,50 c0
line wall_crack 110,20 116,34 c0
line wall_crack2 116,34 112,46 c0
dots floor_stains 70,96 96,104 150,92 210,118 c8
rect candle_base 196,74,12,3 8`,
    cycles: [],
    loops: [],
    overlays: []
  },
  gruta: {
    version: 1,
    shot: "cellar; a damp cave with a passage opening north onto pale light from the trail; {gruta} is the whole cave, {salida} is the north opening; moves: nothing",
    draw: `rect rock 0,0,320,136 fade:8,0/160,40/160,136
poly wall_left 0,0 120,0 130,26 104,58 48,70 0,84 mix:6,0@0.5 e0
poly wall_right 200,0 320,0 320,84 270,70 214,56 192,26 mix:6,0@0.5 e0
poly salida 136,0 184,0 178,20 160,30 142,20 9
ellipse glow 160,14,62,26 mix:,9@0.3
ellipse glow_core 160,12,34,14 mix:,9@0.5
poly stalac_a 92,0 102,0 97,20 8
poly stalac_b 228,0 238,0 233,16 8
poly stalac_c 176,0 182,0 179,10 8
poly floor 0,100 320,100 320,136 0,136 mix:8,0@0.5
ellipse puddle 204,118,30,6 1
ellipse puddle_light 204,117,16,2 9
line puddle_glint 196,117 212,117 c15
poly rock_a 40,96 52,96 46,72 6
poly rock_b 268,96 280,96 274,78 6
poly rock_c 302,96 310,96 306,84 6
dots mud 60,112 84,118 150,110 240,126 c6
dots wet 30,122 110,130 258,106 c9
line drip_a 96,22 96,26 c9
line drip_b 232,20 232,25 c9
ellipse shadow 160,126,44,5 mix:,0@0.7
ellipse shadow_rock 46,100,10,3 mix:,0@0.7`,
    cycles: [],
    loops: [],
    overlays: []
  }
};

export const endings = {
  clavar_zapatos: {
    version: 1,
    shot: "cellar palette; a pair of small red shoes resting still on the stone floor of the crypt before an open coffin, lamp light from the stair above; moves: nothing",
    draw: `rect wall 0,0,320,95 mix:8,0@0.6
rect ceil 0,0,320,14 fade:0,8/0,0/0,14
ellipse lamp_glow 60,36,46,30 mix:,14@0.3
ellipse lamp_glow2 60,36,28,20 mix:,14@0.4
ellipse lamp_core 60,36,4,4 14
dots lamp_dots 40,20 80,18 52,56 70,58 30,40 90,42 64,28 c14
poly stair 226,0 290,0 304,30 240,30 mix:6,0@0.5 e8
poly stair_low 240,30 304,30 318,60 256,60 mix:6,0@0.5 e8
rect floor 0,95,320,41 fade:6,0/0,95/0,135
rect coffin_shadow 92,96,136,7 mix:,0@0.7
poly coffin 100,68 215,68 226,84 208,96 110,96 96,84 6 e14
poly coffin_lid 100,68 215,68 226,84 96,84 mix:6,0@0.5 e14
line coffin_seam 110,76 214,76 c0
rect shoe_shadow 146,111,42,3 mix:,0@0.7
poly shoe_left 148,103 161,103 162,110 148,111 4 e12
poly shoe_right 169,103 182,103 183,110 169,111 4 e12
dots shoe_glint 150,104 172,104 c15
dots nails 150,113 176,114 c7`,
    cycles: []
  },
  cerrar_ataud: {
    version: 1,
    shot: "cellar palette; an open-lidded coffin with two small red shoes on its lid, a lamp glowing beside it, stairs going down into the dark; moves: the lamp flame flickers",
    draw: `rect wall 0,0,320,136 fade:0,8/0,0/0,100
rect floor 0,100,320,36 fade:8,0/0,100/0,136
line crack 200,20 230,44 c8
poly stair_top 20,36 70,36 92,60 40,60 mix:8,0@0.5 e8
poly stair_mid 40,60 92,60 114,84 64,84 mix:8,0@0.5 e8
poly stair_low 64,84 114,84 132,100 84,100 mix:8,0@0.5 e8
ellipse lamp_glow 160,60,70,44 mix:,14@0.2
ellipse lamp_glow2 160,60,44,28 mix:,14@0.35
ellipse lamp_glow3 160,58,22,14 mix:,14@0.5
rect cast_shadow 118,118,100,8 mix:,0@0.7
poly coffin_body 124,100 204,100 200,118 128,118 6 e0
poly coffin_dark 128,108 200,108 200,118 128,118 mix:6,0@0.5
poly coffin_lid 116,86 212,86 216,100 112,100 6 e0
rect coffin_inside 130,92,66,4 0
poly shoe_a 150,80 158,80 160,86 150,86 4 e0
poly shoe_b 162,80 170,80 172,86 162,86 4 e0
dots handles 128,106 134,106 190,106 196,106 c14
line key 178,96 184,96 c14
poly lamp_base 152,70 164,70 162,76 154,76 8 e0
rect lamp_stem 157,62,2,8 8
poly flame 157,50 160,50 161,56 156,56 12
poly flame_tip 157,48 159,48 159,50 157,50 14
dots mist 40,110 70,122 120,128 220,128 260,118 c7
dots spores 90,30 240,40 300,24 c8`,
    cycles: [
      {
        name: "lamp flicker",
        areas: ["flame", "flame_tip"],
        colors: [12, 14],
        style: "flicker",
        ms: [500, 1600]
      }
    ]
  }
};

export const cover = {
  shot: "a small girl in a white-lit dress standing before a huge iron cemetery gate under a cold moon; deepnight palette; the dwarf composition; the subject is the gate and the child before it; question: what waits behind the gate, and will she go through it?; moves: the shoes catch light, the stars flicker, mist drifts at the gate's foot",
  draw: `rect sky 0,120,480,200 fade:1,0/240,120/240,330
ellipse moonglow 360,160,34,34 mix:,9@0.3
ellipse moon 360,160,16,16 15
dots stars 100,130 150,150 190,128 300,140 420,138 440,200 120,200 60,180 c11
rect ground 0,318,480,150 fade:8,0/240,318/240,470
rect gate_postl 130,170,16,160 8
rect gate_postr 330,170,16,160 8
rect gate_bar 130,170,216,8 8
rect gate_cross_v 236,120,8,34 8
rect gate_cross_h 226,132,28,6 8
rect grate 146,190,184,128 mix:0,8@0.5
rect grate_rail 146,250,184,5 0
ellipse glow 240,250,70,70 mix:,8@0.2
rect path 200,318,80,60 mix:8,0@0.5
ellipse shadow 241,332,14,3 mix:,0@0.7
ellipse head 241,285,4,5 0 e9
poly dress 236,292 246,292 250,314 232,314 5 e9
rect armL 232,293,2,14 0
rect armR 248,293,2,14 0
rect legL 237,314,3,12 0
rect legR 242,314,3,12 0
rect hair 237,280,9,3 0
rect shoes 235,326,6,3 15
rect shoeR 242,326,6,3 15
ellipse mist_far 200,300,40,6 mix:,7@0.3
rect bench 300,330,70,6 0
rect kerb 0,400,480,4 mix:0,8@0.5
rect candle 170,300,3,10 14
rect gatebase 120,326,240,6 0`,
  cycles: [
    { name: "shoes", areas: ["shoes", "shoeR"], colors: [15, 9], style: "flicker", ms: [500, 1200] },
    { name: "stars", areas: ["stars"], colors: [11, 7], style: "flicker", ms: [700, 1500] }
  ],
  loops: [
    {
      name: "mist",
      at: [300, 300],
      frames: [
        ["............", "....77......", "...7777.....", "....77......", "............", "............"],
        ["............", ".....77.....", "....7777....", ".....77.....", "............", "............"]
      ],
      style: "pingpong",
      ms: 600
    }
  ],
  titleAt: "top"
};

export const boxart = {
  shot: "a small girl in new shoes walks toward a huge black church gate at night; dwarf composition; moonlight palette; who opens the gate?",
  draw: `rect sky 0,0,480,305 fade:1,0/240,0/240,300
ellipse moon_glow 380,70,46,46 mix:,15@0.3
ellipse moon 380,70,30,30 15
dots stars 40,30 90,60 140,20 200,50 320,25 430,40 c15
poly hills 0,210 80,170 160,200 260,160 360,205 480,175 480,260 0,260 1
rect wall 0,215,480,8 8
rect ground 0,250,480,50 mix:9,0@0.5
rect tower 214,30,52,90 8 e9
line cross 240,8 240,30 c0
line crossb 232,16 248,16 c0
poly arch 150,90 314,90 300,70 232,50 164,70 0 e9
rect post_l 150,90,14,215 0
rect post_r 300,90,14,215 0
line bar1 172,100 172,300 c0
line bar2 186,100 186,300 c0
line bar3 200,100 200,300 c0
line bar4 214,100 214,300 c0
line bar5 228,100 228,300 c0
line bar6 256,100 256,300 c0
line bar7 270,100 270,300 c0
line bar8 284,100 284,300 c0
ellipse head 240,236,5,5 0
poly dress 234,243 246,243 252,270 228,270 0
line arm_l 234,248 226,262 c0
line arm_r 246,248 254,262 c0
rect leg_l 236,270,3,20 0
rect leg_r 241,270,3,20 0
dots shoes 235,291 244,291 c15
dots rim 246,236 247,242 c9`,
  titleAt: "bottom"
};

// The colour the cover and the box art stand on, as the world states it (BRIEF.md §7); a world that states none has none: the game measures it from the rooms.
export const bg = 6;
