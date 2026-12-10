// Pictures for "El padrón del agua" (shared by the world's languages): one per room (12) and one per ending (3), as the world's AI drew them in the short notation
// (BRIEF.md §7); the poster of its page (cover) and its box art. Written by tools/world.mjs add from the hand-in.

export default {
  cuarto: {
    version: 1,
    shot: "institution; a bare census office with a grey wall, a window, a ceiling tube, a shut door in the far wall and a desk; {puerta}, {ventana}, {mesa}, {planta}; moves: the ceiling tube's flicker (the candle recipe: a flicker on the lamp's light)",
    draw: `rect wall 0,0,320,92 8
rect wall_band 0,70,320,4 7
rect window 36,18,56,44 7 e0
line window_bar_a 64,18 64,62 c8
line window_bar_b 36,40 92,40 c8
rect window_glass 42,24,44,32 15
rect lampara 112,6,96,4 15
rect lampara_glow 100,11,120,3 7
rect puerta 150,36,26,56 8 e0
rect puerta_panel 156,44,14,20 0
line puerta_knob 166,70 166,74 c15
rect puerta_open 150,36,26,56 0
rect puerta_open_leaf 150,36,6,56 8
rect floor 0,92,320,20 7
rect floor_band 0,112,320,24 8
line floor_seam_a 0,100 320,100 c8
line floor_seam_b 0,122 320,122 c0
rect mesa_top 52,98,200,8 15 e0
rect mesa_front 52,106,200,6 7
rect mesa_leg_a 60,112,6,22 8
rect mesa_leg_b 244,112,6,22 8
rect planta_pot 262,88,14,10 6
ellipse planta 269,78,10,10 10
ellipse planta_hi 266,74,4,4 2
rect chair 118,108,22,4 8
rect chair_back 118,88,4,20 8
line chair_leg_a 120,112 120,124 c0
line chair_leg_b 138,112 138,124 c0
rect shadow 52,134,200,2 0`,
    cycles: [
      {
        name: "the ceiling tube",
        areas: ["lampara", "lampara_glow"],
        colors: [15, 7],
        style: "flicker",
        ms: [900, 3000]
      }
    ],
    loops: [],
    overlays: [
      { object: "llave", at: [84, 84] },
      { object: "radio", at: [188, 80] },
      { object: "libro_padron", at: [136, 88] }
    ]
  },
  portal: {
    version: 1,
    shot: "institution; a cold entrance hall with a notice board on the left wall, a door north to the flat, stairs rising at the back, a glass shop door east, and empty mailboxes by the wall; {tablon}, {buzones}, {escalera}, {cuarto}, {tienda}, {patio}, {lampara}, {planta}; moves: the ceiling lamp's flicker (own cycle: a flicker), pilar stands and waits (overlay)",
    draw: `rect ceiling 0,0,320,14 0
rect ceiling_lit 0,14,320,4 8
rect wall 0,18,320,78 8
rect wall_band 0,18,320,10 7
line wall_joint_a 0,44 320,44 c0
line wall_joint_b 0,70 320,70 c0
line crack_a 210,30 216,40 c0
line crack_b 216,40 212,52 c0
line stain_a 96,80 104,82 c0
rect lamp_fitting 150,4,20,3 0
rect lamp 152,7,16,3 15
rect floor_far 0,96,320,8 7
line floor_joint_a 0,100 320,100 c8
rect floor_mid 0,104,320,12 7
rect floor_near 0,116,320,20 8
line floor_joint_b 40,116 40,136 c0
line floor_joint_c 120,116 120,136 c0
line floor_joint_d 200,116 200,136 c0
line floor_joint_e 280,116 280,136 c0
rect stairs_wall 84,14,92,4 8
poly stairs 96,14 168,14 184,30 112,30 7 e0
line stair_step_a 112,20 176,20 c0
line stair_step_b 128,26 184,26 c0
rect stairs_rail 92,30,4,6 0
rect cuarto_frame 36,36,30,62 7
rect cuarto_door 40,40,22,58 0
rect cuarto_glow 42,70,18,2 8
rect cuarto_shadow 36,96,30,4 0
rect tablon 22,34,42,32 7 e0
rect tablon_cork 26,38,34,24 14
rect paper_a 28,42,12,10 15
rect paper_b 44,44,12,8 15
line paper_b_l 46,48 54,48 c8
line paper_a_l 30,46 38,46 c8
dots pins 30,40 50,40 58,46 c4
line tablon_leg_a 24,66 24,72 c0
line tablon_leg_b 62,66 62,72 c0
rect boxes 196,46,68,38 8 e0
rect box_slot_a 202,52,14,4 0
rect box_slot_b 224,52,14,4 0
rect box_slot_c 246,52,14,4 0
rect box_slot_d 202,64,14,4 0
rect box_slot_e 224,64,14,4 0
rect box_slot_f 246,64,14,4 0
line boxes_seam 196,58 264,58 c0
rect boxes_base 194,84,72,4 0
rect shop_frame 232,50,34,50 7
rect shop_door 236,54,26,46 0
rect shop_window 240,58,18,16 15
line shop_bar 240,78 258,78 c8
rect shop_sign_bar 236,50,26,2 8
ellipse plant_pot 300,108,7,4 8
poly plant_leaf_a 296,104 290,92 298,96 302,88 306,100 8 e0
poly plant_leaf_b 304,104 312,92 306,98 314,90 318,104 8 e0
rect patio_arch 120,40,2,2 0`,
    cycles: [{ name: "the ceiling lamp", areas: ["lamp"], colors: [15, 7], style: "flicker", ms: [900, 3000] }],
    loops: [],
    overlays: [{ object: "pilar", at: [150, 120], tall: 90 }]
  },
  patio: {
    version: 1,
    shot: "noon; a dry patio with a dead fountain at the centre, a shut iron trapdoor {trampilla} to the west, the north portal {portal} and the east water office {oficina}; {fuente} cracked and empty; {pilar} stands by the fountain, laid over as an overlay; moves: nothing in the picture itself, the figure of pilar is laid over it",
    draw: `rect sky 0,0,320,40 9
rect sky_low 0,40,320,8 11
rect wall_back 0,48,320,40 14
line wall_mark_a 10,60 40,60 c6
line wall_mark_b 60,72 96,72 c6
line wall_mark_c 200,64 230,64 c6
line wall_mark_d 280,78 312,78 c6
rect wall_shade 0,84,320,4 6
rect ground_far 0,88,320,8 14
rect ground_mid 0,96,320,14 6
rect ground_near 0,110,320,26 14
line crack_a 20,120 40,118 c6
line crack_b 240,126 266,124 c6
line crack_c 170,132 196,130 c6
rect portal 138,26,44,22 6
rect portal_dark 147,33,26,15 0
line portal_edge 138,26 182,26 c14
rect oficina 250,56,42,32 7
rect oficina_roof 248,52,46,6 8
rect oficina_door 262,68,14,20 6
line oficina_bar 250,70 262,70 c8
rect fuente_base 150,76,20,18 6
ellipse fuente_bowl 160,76,26,6 7 e0
ellipse fuente_inner 160,77,20,3 6
line fuente_crack 148,84 156,90 c0
line fuente_crack_b 166,82 172,88 c0
line fuente_stain 152,92 168,92 c8
rect trampilla 74,106,28,14 8 e0
line trampilla_bar_a 78,110 98,110 c0
line trampilla_bar_b 78,115 98,115 c0
rect trampilla_lock 86,106,4,3 14
rect trampilla_open 74,106,28,14 0
rect trampilla_open_door 68,90,5,16 8
line plant_dry 300,122 306,100 c2
line plant_dry_leaf 300,110 304,104 c6`,
    cycles: [],
    loops: [],
    overlays: [{ object: "pilar", at: [206, 122], tall: 64 }]
  },
  sotano: {
    version: 1,
    shot: "cellar; a damp cellar with a pump bolted to the wall, a hole in the floor down to the black cistern water, and a doorway east to the patio light; {bomba}; {cisterna}; {patio}; moves: the cistern's glints (the shimmer recipe: a pingpong)",
    draw: `rect ceiling 0,0,320,10 0
line ceil_pipe 0,8 320,8 c8
rect wall 0,10,320,90 8
line brick_a 0,26 320,26 c0
line brick_b 0,42 320,42 c0
line brick_c 0,58 320,58 c0
line brick_d 0,74 320,74 c0
line brick_e 0,90 320,90 c0
line crack 20,30 26,50 c0
line crack2 230,60 236,78 c0
rect floor 0,100,320,36 6
line floor_band_a 0,112 320,112 c8
line floor_band_b 0,124 320,124 c8
rect door_east 262,44,30,56 9
line door_frame 262,44 292,44 c0
line door_edge 262,44 262,100 c0
rect door_glow 268,50,20,44 15
ellipse lamp_pool 160,56,70,26 6
ellipse lamp_glow 160,40,44,20 14
ellipse lamp_bulb 160,22,4,3 14
rect bomba_body 40,50,50,44 8 e0
rect bomba_top 36,44,58,8 6 e0
rect bomba_motor 46,36,38,12 1 e0
rect bomba_dial 60,58,10,8 14 e0
line bomba_pipe 90,72 118,72 c0
line bomba_hose 66,94 66,108 c0
rect bomba_base 34,94,66,6 6 e0
ellipse hole 210,116,30,9 0
ellipse cistern_water 210,116,25,6 1
line cistern_glint_a 200,116 206,116 c15
line cistern_glint_b 214,115 218,115 c9
line cistern_glint_c 205,118 209,118 c15
rect puddle 110,122,26,4 8
ellipse stain 90,104,10,3 8`,
    cycles: [
      {
        name: "the cistern's glints",
        areas: ["cistern_glint_a", "cistern_glint_b", "cistern_glint_c"],
        colors: [15, 9, 1],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: [],
    overlays: []
  },
  cisterna: {
    version: 1,
    shot: "cellar; a flooded cistern with black water to the waist, a brick wall and a round hole in the ceiling; {hole}, {water}, {wall}, {sello}; moves: the water's glints (the shimmer recipe: a pingpong)",
    draw: `rect ceiling 0,0,320,12 0
rect wall 0,12,320,68 8
rect wall_lower 0,50,320,30 7
line brick_a 0,30 320,30 c0
line brick_b 0,50 320,50 c0
line brick_c 0,68 320,68 c0
line brick_d 60,12 60,30 c0
line brick_e 170,30 170,50 c0
line brick_f 110,50 110,68 c0
line brick_g 250,50 250,68 c0
line wet_stain_a 22,36 30,60 c0
line wet_stain_b 280,30 286,46 c0
poly glow 136,18 184,18 210,80 110,80 6 e0
poly hole_rim 134,10 186,10 188,20 132,20 6 e0
ellipse hole 160,12,20,7 0
rect water 0,80,320,56 1
rect water_mid 0,96,320,14 8
rect water_deep 0,110,320,26 1
line water_edge 0,80 320,80 c0
line ripple_a 20,92 90,92 c9
line ripple_b 180,104 260,104 c9
line ripple_c 96,122 150,122 c9
line glint_a 40,94 52,94 c11
line glint_b 62,96 70,96 c11
line glint_c 196,98 208,98 c11
line glint_d 214,100 222,100 c11
line glint_e 120,112 132,112 c11
line glint_f 150,114 158,114 c11
line drip_stain 300,84 316,84 c9`,
    cycles: [
      {
        name: "the glints",
        areas: ["glint_a", "glint_b", "glint_c", "glint_d", "glint_e", "glint_f"],
        colors: [11, 9, 1],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: [],
    overlays: [{ object: "sello", at: [148, 96] }]
  },
  tienda: {
    version: 1,
    shot: "lamplight; a grocery counter under a hanging lamp, with a half-empty shelf and an open doorway west; {mostrador} and {cajones} under the counter, {estantes} on the wall, {portal} to the west, {lampara} overhead; moves: the lamp's flame (the candle recipe: a flicker)",
    draw: `rect ceiling 0,0,320,12 0
rect wall 0,12,320,92 6
ellipse lamp_glow 160,50,70,40 14
rect floor 0,104,320,32 6
line floor_seam_a 0,116 320,116 c0
line floor_seam_b 0,126 320,126 c0
line floor_line 0,104 320,104 c0
rect shelf_left_top 56,34,54,3 0
rect shelf_left_low 56,58,54,3 0
rect jar_l1 64,26,6,8 7
rect jar_l2 80,26,6,8 15
rect shelf_right_top 200,34,60,3 0
rect shelf_right_low 200,58,60,3 0
rect jar_r1 210,26,6,8 7
rect jar_r2 226,50,6,8 15
rect portal_frame 12,36,36,70 0
rect portal_ajar 16,40,28,66 0
rect counter_shadow 90,106,156,3 0
rect counter_top 90,78,156,6 14
rect counter_front 90,84,156,22 6
line counter_edge 90,84 246,84 c0
rect drawer_a 100,92,60,10 6 e0
rect drawer_b 170,92,60,10 6 e0
line drawer_knob_a 126,96 132,96 c0
line drawer_knob_b 196,96 202,96 c0
line lamp_cord 160,0 160,14 c0
poly lamp_shade 150,14 170,14 166,22 154,22 0
ellipse lamp_flame 160,26,3,4 12
rect lamp_core 159,27,2,2 14
rect lamp_tip_a 158,19,2,3 12
rect lamp_tip_b 160,19,2,3 14`,
    cycles: [
      {
        name: "the lamp's flame",
        areas: ["lamp_tip_a", "lamp_tip_b"],
        colors: [12, 14],
        style: "flicker",
        ms: [500, 1600]
      }
    ],
    loops: [],
    overlays: [{ object: "palanca", at: [112, 62] }, { object: "junta_goma", at: [208, 62] }]
  },
  oficina: {
    version: 1,
    shot: "institution; a dim office with a wooden counter and a clerk behind it, a door to the west; {funcionario} behind the {mostrador}; {puerta} to the west; {lampara} overhead; {planta} by the wall; moves: the ceiling tube's unsteady light (the blink recipe is not used; a flicker of the tube and its fitting)",
    draw: `rect wall 0,0,320,96 7
rect wall_top 0,0,320,12 8
rect floor 0,96,320,40 8
rect floor_near 0,118,320,18 0
line floor_seam 0,108 320,108 c0
line floor_seam2 60,118 40,135 c0
rect lamp_fitting 146,4,68,4 8
rect lamp_tube 150,7,60,3 15
rect cabinet 60,58,28,38 8
line cabinet_drawer 60,70 88,70 c0
line cabinet_drawer2 60,82 88,82 c0
rect door_frame 12,40,36,56 8
rect door 17,44,26,54 0
poly door_leaf 26,44 30,46 30,54 26,54 6
rect counter_top 96,84,150,6 6
rect counter_front 96,90,150,22 6
line counter_grain 100,98 242,98 c0
line counter_grain2 100,104 240,104 c0
rect pot 288,82,14,14 4
ellipse plant 295,70,9,10 2
line plant_stem 295,80 295,84 c0
ellipse funcionario_head 218,52,6,7 12
poly funcionario_hair 212,46 224,46 224,50 212,50 0
poly funcionario_body 206,62 230,62 234,90 202,90 7
line funcionario_arm_l 206,66 214,84 c7
line funcionario_arm_r 230,66 222,84 c7
line funcionario_collar 213,62 219,62 c15
rect form_stack 110,78,16,6 15
rect form_stack2 112,72,14,6 7`
  },
  escalera: {
    version: 1,
    shot: "lamplight; a stone stairway climbing north between peeling walls under one bare bulb; {escalones} {huellas} {rellano}; moves: the bulb's light (the lamp's flicker recipe: a flicker)",
    draw: `rect wall 0,0,320,136 6
rect landing 120,0,80,30 0
rect shade_l 0,0,26,136 0
rect shade_r 294,0,26,136 0
line crack_a 24,30 32,46 26,62 c0
line crack_b 266,70 274,86 270,100 c0
rect peel_a 40,44,16,12 14
rect peel_b 262,28,12,10 14
rect lamp_cord 158,0,2,16 0
ellipse lamp 159,18,5,3 0
ellipse light_pool 160,40,56,26 14
poly r1 40,136 280,136 262,124 58,124 6
poly r2 58,124 262,124 246,112 72,112 6
poly r3 72,112 246,112 228,100 90,100 6
poly r4 90,100 228,100 212,88 106,88 6
poly r5 106,88 212,88 196,76 124,76 6
poly s1 40,136 280,136 262,124 58,124 14 e0
poly s2 58,124 262,124 246,112 72,112 14 e0
poly s3 72,112 246,112 228,100 90,100 14 e0
poly s4 90,100 228,100 212,88 106,88 14 e0
poly s5 106,88 212,88 196,76 124,76 14 e0
line edge_a 40,136 58,124 c0
line edge_b 280,136 262,124 c0
line edge_c 58,124 72,112 c0
line edge_d 262,124 246,112 c0
line edge_e 72,112 90,100 c0
line edge_f 246,112 228,100 c0
ellipse hu_1 96,128,3,1 0
ellipse hu_2 118,132,3,1 0
ellipse hu_3 190,120,3,1 0
ellipse hu_4 150,106,2,1 0
ellipse hu_5 214,134,3,1 0
rect dark_base 0,132,320,4 0`,
    cycles: [
      {
        name: "the bulb's light",
        areas: ["light_pool"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      }
    ],
    loops: [],
    overlays: []
  },
  rellano: {
    version: 1,
    shot: "institution; a dim landing with closed flat doors, one north and one east, the stairwell below; {puerta piso}, {puerta archivo}, {lampara}; moves: the ceiling lamp's flicker (own cycle: a flicker in white and light grey)",
    draw: `rect wall 0,0,320,92 7
rect ceiling 0,0,320,12 8
rect fixture 150,12,20,3 8
ellipse lamp_glow 160,24,22,9 7
ellipse lamp 160,18,6,3 15
line brick_1 0,30 320,30 c8
line brick_2 0,50 320,50 c8
line brick_3 0,70 320,70 c8
dots brick_v1 24,30 24,31 24,32 c8
dots brick_v2 60,50 60,51 60,52 c8
dots brick_v3 210,70 210,71 210,72 c8
rect floor 0,92,320,44 8
line floor_edge 0,92 320,92 c0
line tile_1 0,104 320,104 c7
line tile_2 0,118 320,118 c7
line tile_v1 80,92 60,136 c7
line tile_v2 200,92 180,136 c7
poly lit_floor 130,92 190,92 230,136 90,136 7
rect puerta_piso_frame 94,38,32,54 0
rect puerta_piso 97,41,26,51 8 e0
rect puerta_piso_panel_top 102,46,16,14 7
rect puerta_piso_panel_low 102,64,16,22 7
dots puerta_piso_knob 118,76 c15
rect puerta_archivo_frame 226,38,38,56 0
rect puerta_archivo 229,41,32,53 8 e0
rect puerta_archivo_panel 236,48,18,12 7
rect puerta_archivo_lower 236,64,18,24 7
dots puerta_archivo_knob 254,74 c15
rect skirting 0,90,320,2 0`,
    cycles: [
      {
        name: "the ceiling lamp",
        areas: ["lamp_glow", "lamp"],
        colors: [15, 7],
        style: "flicker",
        ms: [900, 3000]
      }
    ],
    loops: [],
    overlays: []
  },
  piso: {
    version: 1,
    shot: "lamplight; an empty flat with the curtains drawn across a blue window, a dim patch of light on the bare floor; no things to name; moves: nothing",
    draw: `rect wall 0,0,320,80 6
line wall_m1 20,30 40,30 c8
line wall_m2 176,52 198,52 c8
line wall_m3 262,14 290,14 c8
line wall_m4 28,62 56,62 c8
rect floor 0,80,320,56 8
rect skirt 0,78,320,3 0
line plank_1 0,96 320,96 c0
line plank_2 0,112 320,112 c0
line plank_3 0,126 320,126 c0
line crack 240,104 252,120 c0
poly lit 150,82 210,82 232,100 128,100 14
rect window 110,16,100,48 mix:9,1@0.5
rect sill 106,64,108,4 8
rect rail 92,4,134,4 8
poly curtain_left 96,8 136,8 130,84 100,84 4
poly curtain_right 184,8 224,8 218,84 190,84 4
line fold_a 110,12 114,80 c12
line fold_b 204,12 208,80 c12
rect hem_left 100,82,30,3 0
rect hem_right 190,82,30,3 0`,
    cycles: [],
    loops: [],
    overlays: []
  },
  archivo: {
    version: 1,
    shot: "institution; a dim archive with a tall wooden shelf of cardboard cards, a doorway west to the landing; {estante}, {ficha tomas}, {puerta}, {planta}; moves: the ceiling tube's flicker (the flicker recipe: it dims now and then)",
    draw: `rect ceiling 0,0,320,20 8
rect wall 0,20,320,90 7
rect wall_low 0,84,320,26 8
rect tube_housing 104,10,112,6 8
rect tube 110,12,100,3 15
rect rellano_gap 20,40,26,68 0
rect door_frame 18,36,4,76 8
rect door_frame_top 18,36,30,4 8
rect floor 0,110,320,26 8
rect floor_lit 60,110,200,6 7
line floor_seam_a 0,120 320,120 c0
line floor_seam_b 0,130 320,130 c0
rect estante 120,30,80,80 6 e0
rect estante_back 126,36,68,68 0
line estante_shelf_a 126,52 194,52 c0
line estante_shelf_b 126,74 194,74 c0
line estante_shelf_c 126,96 194,96 c0
rect estante_cards_a 130,40,22,11 15
rect estante_cards_b 156,40,16,11 7
rect estante_cards_c 176,40,24,11 15
rect estante_cards_d 132,62,18,11 7
rect estante_cards_e 154,62,26,11 15
rect estante_cards_f 184,62,14,11 7
rect estante_cards_g 132,84,30,11 15
rect estante_cards_h 166,84,12,11 7
rect estante_cards_i 182,84,16,11 15
rect puerta 250,40,1,1 8
rect plant_pot 270,112,14,10 6 e0
ellipse plant 277,104,8,7 2
line plant_stem 277,111 277,104 c6
rect bench 40,112,46,4 6 e0
line shadow_shelf 120,110 200,110 c0`,
    cycles: [{ name: "the ceiling tube", areas: ["tube"], colors: [15, 7], style: "flicker", ms: [900, 3000] }],
    loops: [],
    overlays: [{ object: "ficha_tomas", at: [160, 56] }]
  },
  azotea: {
    version: 1,
    shot: "noon; a flat roof under a hot sky, three water tanks, the big one with its lid shut and rust down its side; {deposito}; moves: the sun glints on the lid (the glint recipe: a pingpong)",
    draw: `rect sky 0,0,320,62 9
rect sky_low 0,58,320,12 11
ellipse sun 42,18,10,10 14
rect wall 0,70,320,28 14
rect wall_shade 0,94,320,4 6
rect parapet 0,96,320,4 6
rect roof 0,100,320,36 14
line roof_seam_a 0,112 320,112 c6
line roof_seam_b 0,124 320,124 c6
line roof_crack 200,104 212,108 c6
rect tank_west 22,72,44,28 7
rect tank_west_shade 56,72,10,28 8
rect tank_west_lid 20,68,48,5 8
line tank_west_rust 30,84 30,96 c6
rect tank_east 254,74,42,26 7
rect tank_east_shade 286,74,10,26 8
rect tank_east_lid 252,70,46,5 8
line tank_east_rust 262,88 262,98 c6
rect deposito_body 124,52,72,46 7
rect deposito_shade 180,52,16,46 8
rect deposito_band_a 124,64,72,2 9
rect deposito_band_b 124,82,72,2 9
line deposito_rust_a 140,66 140,90 c6
line deposito_rust_b 166,70 168,92 c6
rect deposito_lid 122,44,76,7 8 e0
rect deposito_lid_rim 122,50,76,2 0
rect deposito_leg_a 128,98,4,6 0
rect deposito_leg_b 186,98,4,6 0
line sun_glint_a 138,45 146,45 c7
line sun_glint_b 158,46 166,46 c7
line sun_glint_c 148,47 152,47 c7
rect shadow_tank 150,104,90,4 0
poly pipe 196,96 204,96 204,104 196,104 6 e0
dots pebbles 30,118 46,124 90,128 140,120 210,126 c8`,
    cycles: [
      {
        name: "the sun glints",
        areas: ["sun_glint_a", "sun_glint_b", "sun_glint_c"],
        colors: [15, 7, 8],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: [],
    overlays: []
  }
};

export const endings = {
  sign_padron: {
    version: 1,
    shot: "institution palette; a clerk stamping the family's census book behind a wooden counter under one lamp, the open door to the patio dim on the left; moves: the desk lamp's glow (the lamp recipe: a flicker)",
    draw: `rect wall 0,0,320,88 7
rect wall_low 0,60,320,28 8
rect floor 0,116,320,20 8
rect floor_far 0,110,320,6 7
rect door 50,40,22,70 8 e0
rect door_light 40,112,34,6 15
rect counter 96,84,128,8 6 e0
rect counter_front 96,92,128,24 6 e0
rect counter_shadow 90,116,140,3 0
line lamp_arm 250,20 250,36 c0
poly lamp_shade 242,18 264,18 258,28 248,28 0
rect lamp_bulb 250,28,6,3 14
ellipse lamp_glow 253,36,16,9 14
ellipse head 160,52,6,7 12
poly body 150,60 170,60 172,84 148,84 8
poly arm_l 146,64 150,62 152,80 148,80 8
poly arm_r 174,64 170,62 168,80 172,80 8
rect ledger 112,74,30,8 15 e0
rect stamp 186,76,8,4 4
rect papers 210,80,20,4 15 e0
line crack_a 60,20 66,28 c8
line crack_b 22,96 28,90 c8`,
    cycles: [
      { name: "the lamp glow", areas: ["lamp_glow"], colors: [14, 7], style: "flicker", ms: [700, 2200] }
    ],
    loops: []
  },
  open_tank: {
    version: 1,
    shot: "dusk; the block's water tank tipped open on the roof, its water spilling across the flat roof while the stair door stays shut; moves: the spilling water (the running water recipe: a scroll down), the puddle's glints (the shimmer recipe: a pingpong)",
    draw: `rect sky 0,0,320,70 1
rect sky_low 0,70,320,26 5
rect horizon 0,96,320,8 12
ellipse sun 42,92,9,9 14
rect roof 0,104,320,32 0
line roof_seam_a 0,114 320,114 c5
line roof_seam_b 0,126 320,126 c5
rect tank_side 118,58,84,44 5
rect tank_front 114,52,84,44 12 e0
rect tank_lid 110,46,92,7 6 e0
line lid_crack 130,49 150,49 c0
rect leg_l 122,96,5,10 0
rect leg_r 190,96,5,10 0
rect spout 150,96,10,6 0
poly spill_body 151,101 161,101 168,124 142,124 1
line spill_a 153,106 160,106 c9
line spill_b 152,112 165,112 c9
line spill_c 150,118 162,118 c9
poly puddle 118,122 236,122 246,130 108,130 1 e0
line glint_a 150,126 160,126 c15
line glint_b 190,127 200,127 c11
line glint_c 220,126 226,126 c15
rect door 282,94,16,42 0
rect door_top 276,88,28,6 0
line roof_mark_a 20,110 40,110 c5
line roof_mark_b 60,120 80,120 c5
line roof_mark_c 250,116 270,116 c5`,
    cycles: [
      {
        name: "the spilling water",
        areas: ["spill_body", "spill_a", "spill_b", "spill_c"],
        style: "scroll",
        dir: "down",
        ms: 90
      },
      {
        name: "the puddle's glints",
        areas: ["glint_a", "glint_b", "glint_c"],
        colors: [15, 11, 9],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: []
  },
  died: {
    version: 1,
    shot: "cellar palette; a lone figure waist-deep in black cistern water under a dying shaft of light from the grate; moves: the grate's light fading (the light recipe: a flicker from yellow to brown), the water's glints (the shimmer recipe: a pingpong)",
    draw: `rect wall 0,0,320,136 0
rect wall_back 30,10,260,78 8
line brick_a 30,28 290,28 c0
line brick_b 30,46 290,46 c0
line brick_c 30,64 290,64 c0
line brick_d 30,80 290,80 c0
line seam_a 90,10 90,28 c0
line seam_b 210,28 210,46 c0
line seam_c 150,46 150,64 c0
line seam_d 60,64 60,80 c0
poly beam 138,8 180,8 200,88 118,88 14 e0
line grate_a 138,4 182,4 c0
line grate_b 138,6 182,6 c0
ellipse head 160,52,5,6 0
poly torso 152,62 168,62 170,90 150,90 0
poly arm_l 150,64 145,64 141,80 145,82 0
poly arm_r 168,64 175,64 179,78 175,80 0
rect water 0,88,320,48 1
line wl_a 20,100 110,100 c9
line wl_b 200,108 300,108 c9
line wl_c 0,122 320,122 c0
poly lit_water 122,88 198,88 186,94 134,94 14
line ripple_a 138,89 150,89 c9
line ripple_b 170,89 183,89 c9
line glint_a 60,100 66,100 c15
line glint_b 72,106 78,106 c11
line glint_c 232,98 238,98 c15
line glint_d 246,104 250,104 c11`,
    cycles: [
      {
        name: "the grate's light",
        areas: ["beam", "lit_water"],
        colors: [14, 6],
        style: "flicker",
        ms: [500, 1600]
      },
      {
        name: "the water's glints",
        areas: ["glint_a", "glint_b", "glint_c", "glint_d"],
        colors: [15, 11, 9],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: []
  }
};

export const cover = {
  shot: "a dwarf composition: a small figure before a huge open census ledger, centred on a grey fog block; fog palette (light grey and dark grey, one red light); the subject is the ledger, the figure is Pilar, who holds the pen beside her name; question: whose name is crossed off the water?; moves: the red cross (the pingpong recipe: a slow glint on a red mark) and a drip falling from the cistern pipe edge (the drip recipe: a bead that falls and splashes)",
  draw: `rect wall 0,120,480,140 8
rect floor 0,260,480,40 7
rect floorband 0,280,480,20 8
rect shadow_book 128,282,248,8 0
poly shadow 130,282 376,282 386,292 140,292 0
rect cover 120,130,240,150 6
rect spine 118,130,14,150 0
rect pages 134,138,224,134 15
rect pagefold 220,138,6,134 7
line rule1 140,160 340,160 c7
line rule2 140,174 340,174 c7
line rule3 140,188 340,188 c7
line rule4 140,202 340,202 c7
line rule5 140,216 340,216 c7
line rule6 140,230 340,230 c7
line rule7 140,244 340,244 c7
line rule8 140,258 340,258 c7
line cross_a 150,166 200,186 c4
line cross_b 200,166 150,186 c4
rect pipe 268,120,8,22 0
rect drip_mark 270,142,4,4 7
ellipse head 96,224,6,7 0
poly body 90,234 106,234 110,268 86,268 0
poly arm_l 84,238 90,236 88,262 82,262 0
poly arm_r 106,236 112,238 114,262 108,262 0
rect leg_l 90,268,6,14 0
rect leg_r 100,268,6,14 0
line rim 98,217 102,216 c15
rect puddle 350,276,22,4 9
dots drip_pts 372,264 c9`,
  cycles: [
    {
      name: "the red cross",
      areas: ["cross_a", "cross_b"],
      colors: [4, 12],
      style: "pingpong",
      ms: 600
    }
  ],
  loops: [
    {
      name: "the drip from the pipe",
      at: [370, 250],
      frames: [
        [
          "..........",
          "....9.....",
          "....9.....",
          "..........",
          "..........",
          "..........",
          "..........",
          "..........",
          "..........",
          ".........."
        ],
        [
          "..........",
          "..........",
          "....9.....",
          "....9.....",
          "..........",
          "..........",
          "..........",
          "..........",
          "..........",
          ".........."
        ],
        [
          "..........",
          "..........",
          "..........",
          "....9.....",
          "....f.....",
          "..........",
          "..........",
          "..........",
          "..........",
          ".........."
        ],
        [
          "..........",
          "..........",
          "..........",
          "..........",
          "...9f9....",
          "..9.....9.",
          "..........",
          "..........",
          "..........",
          ".........."
        ]
      ],
      style: "loop",
      ms: 380
    }
  ],
  titleAt: "top"
};

export const boxart = {
  shot: "a corridor-dark room; institution palette; a tiny woman outlined at the lower left before a huge open census ledger whose pages are blank of water; who will she cross out?",
  draw: `rect wall 0,0,480,305 8
rect wall_band 0,0,480,70 7
line crack1 300,20 308,52 310,80 c7
line crack2 120,8 116,40 124,62 c7
rect floor 0,250,480,55 7
rect floor_edge 0,250,480,4 8
line tile1 0,270 480,270 c8
line tile2 0,290 480,290 c8
poly shadow 46,292 436,292 452,302 30,302 0
rect cover 52,62,376,226 6
rect spine 236,60,8,226 0
poly page_l 60,70 232,64 232,278 60,284 15 e0
poly page_r 244,64 420,70 420,284 244,278 15 e0
line l1 74,98 218,98 c8
line l2 74,116 218,116 c8
line l3 74,134 210,134 c8
line l4 74,152 218,152 c8
line l5 74,170 200,170 c8
line l6 74,188 218,188 c8
line l7 74,206 214,206 c8
line l8 74,224 190,224 c8
line l9 74,242 218,242 c8
line r1 258,98 404,98 c8
line r2 258,116 404,116 c8
line r3 258,134 396,134 c8
line r4 258,152 404,152 c8
line r5 258,170 390,170 c8
line r6 258,188 404,188 c8
line r7 258,206 400,206 c8
line r8 258,224 380,224 c8
line r9 258,242 404,242 c8
rect mark_x 262,250,40,4 12
line cross 262,118 396,190 c12
line cross2 396,118 262,190 c12
rect margin 228,70,2,206 7
ellipse drop 452,40,8,10 10
poly drop_tip 444,40 460,40 452,26 2
ellipse head 30,214,7,8 0
poly body 22,224 40,224 44,270 40,296 18,296 14,270 0
poly arm_l 14,228 20,228 17,262 11,262 0
poly arm_r 44,228 50,228 47,262 41,262 0
rect leg_l 20,290,7,6 0
rect leg_r 30,290,7,6 0
line rim 41,226 45,268 c7`,
  titleAt: "bottom"
};

// The colour the cover and the box art stand on, as the world states it (BRIEF.md §7); a world that states none has none: the game measures it from the rooms.
export const bg = 8;
