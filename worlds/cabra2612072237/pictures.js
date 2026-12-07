// Pictures for "La cabra del prestamista" (shared by the world's languages): one per room (8) and one per ending (4), as the world's AI drew them in the short notation
// (BRIEF.md §7); the poster of its page (cover) and its box art. Written by tools/world.mjs add from the hand-in.

export default {
  sotano_trastero: {
    version: 1,
    shot: "cellar; the dusty basement with stone walls, wooden stairs rising north to {puerta sotano}; moves: the dust specks in the door beam (dust in a sunbeam: pingpong scatter)",
    draw: `rect bg 0,0,320,136 0
rect back_wall 40,0,240,90 fade:8,0/160,0/160,90
poly left_wall 0,0 40,0 40,110 0,136 8
poly right_wall 320,0 280,0 280,110 320,136 8
rect left_shade 0,0,40,136 mix:0,8@0.5
rect right_shade 280,0,40,136 mix:0,8@0.5
poly floor 0,110 40,90 280,90 320,110 mix:6,0@0.6
rect floor_base 0,110,320,26 6
rect floor_dither 0,110,320,26 mix:0,6@0.6
poly stairs_side_l 118,36 128,36 100,105 85,105 6 e0
poly stairs_side_r 192,36 202,36 235,105 220,105 6 e0
poly step_1_top 136,46 184,46 186,51 134,51 6
poly step_1_front 134,51 186,51 185,55 135,55 mix:6,0@0.5
poly step_2_top 130,55 190,55 193,61 127,61 6
poly step_2_front 127,61 193,61 191,66 129,66 mix:6,0@0.5
poly step_3_top 123,66 197,66 200,73 120,73 6
poly step_3_front 120,73 200,73 198,79 122,79 mix:6,0@0.5
poly step_4_top 115,79 205,79 209,87 111,87 6
poly step_4_front 111,87 209,87 207,94 113,94 mix:6,0@0.5
poly step_5_top 105,94 215,94 220,104 100,104 6
poly step_5_front 100,104 220,104 218,112 102,112 mix:6,0@0.5
poly ray_door 138,12 182,12 245,120 75,120 mix:,14@0.15
rect crate_l 45,80,32,28 6 e0
poly crate_l_top 45,80 57,72 89,72 77,80 mix:6,14@0.25 e0
line crate_l_plank1 45,89 77,89 c0
line crate_l_plank2 45,98 77,98 c0
rect crate_l2 52,60,26,20 6 e0
poly crate_l2_top 52,60 62,54 88,54 78,60 mix:6,14@0.25 e0
rect crate_r 242,82,36,30 6 e0
poly crate_r_top 242,82 254,74 290,74 278,82 mix:6,14@0.25 e0
line crate_r_cross1 243,83 277,111 c0
line crate_r_cross2 277,83 243,111 c0
rect barrel_r 216,78,22,26 6 e0
ellipse barrel_r_top 227,78,11,4 mix:6,14@0.3 e0
line barrel_band1 216,85 237,85 c8
line barrel_band2 216,97 237,97 c8
rect doorway_frame 134,8,52,38 0
rect puerta_sotano 137,11,46,35 6 e0
line puerta_sotano_p1 148,11 148,46 c0
line puerta_sotano_p2 160,11 160,46 c0
line puerta_sotano_p3 172,11 172,46 c0
line puerta_sotano_rim 137,28 183,28 c0
dots puerta_sotano_handle 140,29 c14
line puerta_sotano_slit 137,45 183,45 c14
line puerta_sotano_light_u 137,11 183,11 c14
rect puerta_sotano_open_dark 137,11,46,35 14
poly puerta_sotano_open 137,11 148,14 148,43 137,46 6 e0
dots dust_specks 142,22 155,18 168,25 150,33 162,38 145,47 172,49 158,56 140,60 166,63 151,70 178,74 135,78 160,81 148,88 170,91 138,95 185,97 156,102 174,106 144,110 165,113 182,115 c6`,
    cycles: [
      {
        name: "the dust specks",
        areas: ["dust_specks"],
        colors: [6, 6, 6, 14, 15],
        style: "pingpong",
        scatter: true,
        ms: 380
      }
    ],
    loops: [],
    overlays: [{ object: "radio_vieja", at: [56, 44] }, { object: "ganzua_alambre", at: [256, 64] }]
  },
  trascoro_tienda: {
    version: 1,
    shot: "cellar; the cluttered backroom with a mysterious goat in an iron cage; {jaula hierro}, {trampa suelo}, {cabra negra}; moves: the lantern's flame (the candle recipe: a flicker), the lantern's light (the candlelight, lamplight, firelight recipe: a flicker)",
    draw: `rect bg 0,0,320,136 0
rect backwall 0,0,320,86 fade:6,0/160,0/160,86
rect floor 0,86,320,50 mix:6,0@0.75
poly floor_persp_l 0,86 80,86 40,136 0,136 mix:6,0@0.85
poly floor_persp_r 240,86 320,86 320,136 280,136 mix:6,0@0.85
rect shelves_l 10,12,45,74 0
rect shelves_l_back 12,14,41,70 mix:6,0@0.6
line shelf_l1 10,32 55,32 c6
line shelf_l2 10,50 55,50 c6
line shelf_l3 10,68 55,68 c6
rect jar_1 16,22,8,10 8
rect jar_2 30,20,10,12 6
rect box_1 18,38,14,12 mix:8,0@0.5
rect skull 38,40,10,10 7
rect clutter_l 15,56,32,12 8
rect shelves_r 265,15,48,71 0
rect shelves_r_back 267,17,44,67 mix:6,0@0.6
line shelf_r1 265,36 313,36 c6
line shelf_r2 265,56 313,56 c6
rect book_stack 272,25,12,11 mix:4,0@0.5
rect roll_paper 290,22,8,14 7
rect chest_r 270,42,16,14 6
rect bundle_r 292,44,14,12 8
rect clutter_floor_l 25,82,35,20 0
rect clutter_floor_r 260,85,45,25 0
rect clutter_box_l 28,84,22,16 mix:6,0@0.5
rect clutter_box_r 270,88,28,18 6
rect trampa_suelo 125,92,70,30 mix:6,0@0.5 e0
line trampa_plank1 125,99 195,99 c0
line trampa_plank2 125,107 195,107 c0
line trampa_plank3 125,114 195,114 c0
line trampa_strap_l 138,92 138,122 c8
line trampa_strap_r 182,92 182,122 c8
rect trampa_ring 158,105,5,4 8 e0
ellipse halo_outer 215,48,42,42 mix:,14@0.15
ellipse halo_mid 215,48,24,24 mix:,14@0.3
ellipse halo_inner 215,48,10,10 14
rect lamp_cap 210,36,10,4 8 e0
rect lamp_glass 211,40,8,12 mix:14,6@0.3
rect lamp_base 210,52,10,4 8 e0
ellipse flame_body 215,46,2,4 12
dots flame_core 215,46 215,47 c14
rect flame_tip_l 214,42,1,2 12
rect flame_tip_r 215,42,1,2 14
rect jaula_hierro_shadow 110,80,100,10 mix:,0@0.7
poly cabra_negra 135,76 142,50 148,46 156,40 162,38 166,42 164,48 158,56 166,58 176,60 185,68 184,80 180,82 178,74 168,74 166,82 160,82 162,72 152,72 148,82 142,82 144,72 136,72 0
poly goat_horn_l 154,39 150,30 146,26 148,26 153,32 156,38 8
poly goat_horn_r 158,38 156,29 153,25 155,25 159,31 161,37 8
poly goat_ear 164,43 172,45 165,47 8
poly goat_beard 163,52 166,60 160,54 0
dots goat_eye 158,43 c14
dots goat_eye_pupil 158,43 c4
line goat_rim_back 166,58 176,60 185,68 c6
line goat_rim_head 156,40 162,38 165,42 c14
rect jaula_hierro 115,28,90,56 0
rect jaula_hierro_interior 118,31,84,50 mix:6,0@0.85
rect jaula_hierro_top 114,27,92,4 8 e0
rect jaula_hierro_bot 114,78,92,5 8 e0
line jaula_hierro_bar1 122,31 122,78 c8
line jaula_hierro_bar2 130,31 130,78 c8
line jaula_hierro_bar3 138,31 138,78 c8
line jaula_hierro_bar4 146,31 146,78 c8
line jaula_hierro_bar5 154,31 154,78 c8
line jaula_hierro_bar6 162,31 162,78 c8
line jaula_hierro_bar7 170,31 170,78 c8
line jaula_hierro_bar8 178,31 178,78 c8
line jaula_hierro_bar9 186,31 186,78 c8
line jaula_hierro_bar10 194,31 194,78 c8
line jaula_hierro_bar11 202,31 202,78 c8
line jaula_hierro_lit1 194,31 194,78 c14
line jaula_hierro_lit2 202,31 202,78 c14
rect jaula_hierro_padlock 168,54,6,7 14 e0
rect jaula_hierro_shackle 169,51,4,4 8
rect jaula_hierro_open 115,28,90,56 0
rect jaula_hierro_open_interior 118,31,84,50 mix:6,0@0.85
rect jaula_hierro_open_top 114,27,92,4 8 e0
rect jaula_hierro_open_bot 114,78,92,5 8 e0
line jaula_hierro_open_b1 122,31 122,78 c8
line jaula_hierro_open_b2 130,31 130,78 c8
line jaula_hierro_open_b3 138,31 138,78 c8
line jaula_hierro_open_b4 146,31 146,78 c8
line jaula_hierro_open_b9 186,31 186,78 c8
line jaula_hierro_open_b10 194,31 194,78 c8
line jaula_hierro_open_b11 202,31 202,78 c8
poly jaula_hierro_open_door 154,31 175,25 175,72 154,78 mix:8,0@0.5 e0
line jaula_hierro_open_door_bar1 160,29 160,76 c8
line jaula_hierro_open_door_bar2 168,27 168,74 c8
line floor_gap 0,86 320,86 c0`,
    cycles: [
      {
        name: "the flame tip",
        areas: ["flame_tip_l", "flame_tip_r"],
        colors: [12, 14],
        style: "flicker",
        ms: [500, 1600]
      },
      {
        name: "the lamp light",
        areas: ["halo_inner", "jaula_hierro_lit1", "jaula_hierro_lit2"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      }
    ],
    loops: [],
    overlays: []
  },
  bodega_falsa: {
    version: 1,
    shot: "cellar; narrow damp pit beneath floorboards with corrosive pool; {charco}, {vigas}, {trampilla}; moves: the corrosive glints (the shimmer recipe: a pingpong)",
    draw: `rect back_wall 0,0,320,136 0
poly stone_wall 40,0 280,0 290,90 30,90 fade:8,0/160,0/160,90
rect joist_top 0,0,320,18 6 e0
line joist_edge 0,18 320,18 c8
line ceiling_beam_1 70,0 60,30 c0
line ceiling_beam_2 120,0 115,25 c0
line ceiling_beam_3 200,0 205,25 c0
line ceiling_beam_4 250,0 260,30 c0
poly trap_frame 110,0 210,0 200,24 120,24 6 e0
poly trap_void 124,0 196,0 190,20 130,20 1 e0
line trap_ladder_1 140,16 136,80 c6
line trap_ladder_2 180,16 184,80 c6
line rung_1 139,26 181,26 c6
line rung_2 138,38 182,38 c6
line rung_3 137,50 183,50 c6
line rung_4 136,62 184,62 c6
line rung_5 136,74 184,74 c6
rect pit_shelf_l 0,72,80,64 mix:6,0@0.5 e0
rect pit_shelf_r 240,72,80,64 mix:6,0@0.5 e0
poly ground_edge 0,84 80,84 96,96 0,96 6 e0
poly ground_edge_r 240,84 320,84 320,96 224,96 6 e0
poly pool_basin 46,90 274,90 310,136 10,136 1
poly pool_deep 60,98 260,98 290,136 30,136 mix:1,0@0.5
line pool_bank_l 46,90 10,136 c0
line pool_bank_r 274,90 310,136 c0
poly rock_l 16,98 52,98 44,116 12,112 8 e0
poly rock_r 268,102 304,102 312,122 272,120 8 e0
poly stone_slab 100,78 148,78 144,90 96,90 8 e0
poly stone_slab_top 100,78 148,78 146,75 102,75 7
line pool_rim 46,90 274,90 c8
line glint_1 140,105 144,105 c14
line glint_2 148,107 152,107 c15
line glint_3 162,104 165,104 c14
line glint_4 134,112 138,112 c15
line glint_5 156,114 160,114 c14
line glint_6 170,111 173,111 c6
line glint_7 146,120 150,120 c15
line glint_8 180,118 184,118 c14
line glint_9 120,116 123,116 c14
dots moss_1 50,86 52,87 56,86 55,87 72,85 c2
dots moss_2 245,86 248,87 252,86 260,88 c2
line damp_drip_1 90,30 90,65 c0
line damp_drip_2 220,25 220,55 c0`,
    cycles: [
      {
        name: "the corrosive glints",
        areas: ["glint_1", "glint_2", "glint_3", "glint_4", "glint_5", "glint_6", "glint_7", "glint_8", "glint_9"],
        colors: [15, 14, 6],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: [],
    overlays: [{ object: "frasco_acido", at: [112, 63] }]
  },
  mostrador_empenos: {
    version: 1,
    shot: "lamplight; a pawnbroker's heavy wooden counter with thick iron bars and the figure of Don Agustín behind them; {reja empenos}, {don agustin}; moves: the desk lamp's warm light (the candlelight recipe: a flicker)",
    draw: `rect bg 0,0,320,136 0
rect back_wall 0,0,320,86 fade:6,0/160,20/160,86
rect east_door 278,24,42,62 0
poly east_door_frame 274,20 278,24 278,86 274,86 6
rect desk_lamp_glow 68,44,64,42 mix:,14@0.2
ellipse desk_lamp_pool 96,68,28,16 mix:,14@0.35
ellipse desk_lamp_shade 96,52,8,5 6
rect desk_lamp_neck 94,57,4,11 8
rect desk_lamp_base 90,68,12,3 6
ellipse desk_lamp_bulb 96,54,2,2 14
rect counter_top 0,84,320,18 6 e0
line counter_edge 0,84 320,84 c14
rect counter_front 0,102,320,34 fade:6,0/160,102/160,136
line scratch_a 120,92 135,90 c8
line scratch_b 180,95 192,93 c8
line scratch_c 70,89 82,91 c8
poly don_agustin_torso 146,42 174,42 178,84 142,84 8 e0
poly don_agustin_arm_l 138,48 146,44 142,76 134,72 8
poly don_agustin_arm_r 174,44 182,48 186,72 178,76 8
ellipse don_agustin_head 160,30,8,10 6 e0
rect don_agustin_collar 156,38,8,6 15
rect reja_empenos_frame_t 40,0,240,8 8 e0
rect reja_empenos_frame_b 40,80,240,6 8 e0
rect reja_empenos_frame_l 40,8,6,72 8 e0
rect reja_empenos_frame_r 274,8,6,72 8 e0
rect reja_empenos_bar_01 54,8,4,72 8 e0
rect reja_empenos_bar_02 68,8,4,72 8 e0
rect reja_empenos_bar_03 82,8,4,72 8 e0
rect reja_empenos_bar_04 96,8,4,72 8 e0
rect reja_empenos_bar_05 110,8,4,72 8 e0
rect reja_empenos_bar_06 124,8,4,72 8 e0
rect reja_empenos_bar_07 138,8,4,72 8 e0
rect reja_empenos_bar_08 152,8,4,72 8 e0
rect reja_empenos_bar_09 166,8,4,72 8 e0
rect reja_empenos_bar_10 180,8,4,72 8 e0
rect reja_empenos_bar_11 194,8,4,72 8 e0
rect reja_empenos_bar_12 208,8,4,72 8 e0
rect reja_empenos_bar_13 222,8,4,72 8 e0
rect reja_empenos_bar_14 236,8,4,72 8 e0
rect reja_empenos_bar_15 250,8,4,72 8 e0
rect reja_empenos_bar_16 264,8,4,72 8 e0
line reja_empenos_cross_mid 46,44 274,44 c8
rect reja_empenos_open_frame_t 40,0,240,8 8 e0
rect reja_empenos_open_frame_b 40,80,240,6 8 e0
rect reja_empenos_open_frame_l 40,8,6,72 8 e0
rect reja_empenos_open_frame_r 274,8,6,72 8 e0
rect reja_empenos_open_aperture 100,8,120,72 0
poly reja_empenos_open_door 220,8 244,14 244,78 220,80 8 e0
line reja_empenos_open_cross 220,44 244,46 c8
rect reja_empenos_open_bar_01 54,8,4,72 8 e0
rect reja_empenos_open_bar_02 68,8,4,72 8 e0
rect reja_empenos_open_bar_03 82,8,4,72 8 e0
rect reja_empenos_open_bar_14 250,8,4,72 8 e0
rect reja_empenos_open_bar_15 264,8,4,72 8 e0
line counter_hilight 78,84 114,84 c14`,
    cycles: [
      {
        name: "the lamplight",
        areas: ["desk_lamp_bulb", "counter_hilight"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      }
    ],
    loops: [],
    overlays: [{ object: "libro_cuentas", at: [148, 86] }, { object: "billete_falso", at: [198, 88] }]
  },
  calle_embajadores: {
    version: 1,
    shot: "gaslight; warm night sidewalk with old Madrid street lamp and a plastered wall with {cartel se busca}; moves: the street lamp's light (the candlelight, lamplight, firelight recipe: a flicker), moths round the lamp (the moths round a light recipe: a loop)",
    draw: `rect sky 0,0,320,50 0
rect bldg_far 0,20,110,40 8
rect bldg_gap 110,35,45,25 0
poly bldg_roof 0,18 110,18 110,24 0,24 0
rect wall_pawn 155,0,165,115 fade:6,0/155,50/320,50
rect cornice 150,15,170,6 8
rect wall_plinth 155,96,165,19 8
poly pavement 0,80 320,80 320,136 0,136 fade:8,0/160,80/160,136
rect road 0,60,155,42 0
line kerb 0,102 155,102 c7
line kerb_edge 0,103 155,103 c8
poly sidewalk_near 0,104 320,104 320,136 0,136 mix:8,6@0.3
line pave_joint_1 0,118 320,118 c0
line pave_joint_2 90,104 90,136 c0
line pave_joint_3 190,104 190,136 c0
line pave_joint_4 270,104 270,136 c0
poly road_cobbles 0,65 155,65 155,101 0,101 mix:8,0@0.5
line cobble_line_1 10,72 145,72 c0
line cobble_line_2 5,82 150,82 c0
line cobble_line_3 12,92 140,92 c0
rect lamp_pool 180,105,85,26 mix:,14@0.3
ellipse lamp_pool_core 220,117,32,9 mix:,14@0.4
rect lamp_wall_glow 190,20,60,60 mix:,14@0.25
ellipse lamp_wall_core 220,38,20,20 mix:,14@0.35
rect cartel_se_busca 172,55,18,24 7 e0
line cartel_se_busca_t1 174,58 187,58 c8
line cartel_se_busca_t2 174,61 185,61 c8
rect cartel_se_busca_pic 175,64,12,9 6
line cartel_se_busca_t3 174,75 186,75 c8
poly cartel_rip 185,76 190,76 190,71 mix:6,0@0.5
line cartel_pin 181,54 181,56 c0
rect post_base 218,92,6,24 0
rect post_plinth 216,112,10,6 8
line post_shaft 220,36 220,92 c0
line post_shaft_hi 221,36 221,92 c8
poly bracket_l 214,35 220,38 220,40 214,36 0
poly bracket_r 226,35 220,38 220,40 226,36 0
rect lamp_top 214,24,14,3 0
poly lamp_cap 216,20 226,20 228,24 214,24 0
poly lamp_glass 215,27 227,27 225,36 217,36 14 e0
line lamp_bottom 217,36 225,36 c0
poly lamp_finial 220,17 222,17 221,20 0
rect pawn_doorway 285,38,35,77 0
rect pawn_frame 283,36,37,3 6
line pawn_frame_l 283,36 283,115 c6
rect pawn_sign 265,22,45,12 6 e0
rect pawn_sign_inner 267,24,41,8 4
poly sign_bracket 265,26 261,30 265,31 0
line dist_window 40,35 48,35 c14
line dist_window_2 70,42 78,42 c14
dots far_headlights 20,70 24,70 c14
dots far_taillights 80,68 83,68 c4`,
    cycles: [
      {
        name: "the street lamp's light",
        areas: ["lamp_glass", "lamp_wall_core", "lamp_pool_core"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      }
    ],
    loops: [
      {
        name: "moths round the lamp",
        at: [208, 20],
        frames: [
          [
            "..........................",
            ".....77...................",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            "...................7......",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            ".........................."
          ],
          [
            "..........................",
            "......7...................",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            "....................77....",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            ".........................."
          ],
          [
            "..........................",
            "..........................",
            ".......77.................",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            ".....................7....",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            ".........................."
          ],
          [
            "..........................",
            "..........................",
            "........7.................",
            "..........................",
            "..........................",
            "..........................",
            "....................77....",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            ".........................."
          ],
          [
            "..........................",
            "..........................",
            ".......77.................",
            "..........................",
            "..........................",
            "..........................",
            "...................7......",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            ".........................."
          ],
          [
            "..........................",
            "......7...................",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            "..................77......",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            "..........................",
            ".........................."
          ]
        ],
        style: "loop",
        ms: 170
      }
    ],
    overlays: []
  },
  plaza_cascorro: {
    version: 1,
    shot: "gaslight; the paved square under a tall street lamp and old Madrid facades; {farola parpadeante}, {mendigo ciego}; moves: the lamp's light (the candlelight, lamplight, firelight recipe: a flicker), the moths round the lantern (the moths round a light recipe: a loop)",
    draw: `rect sky 0,0,320,50 0
poly skyline_bg 0,18 42,16 65,22 88,18 120,24 168,14 195,19 220,15 258,22 284,18 320,20 320,55 0,55 8
rect facade_w 0,18,80,72 8 e0
poly roof_w 0,12 80,18 80,24 0,18 mix:6,0@0.5
rect win_w1 14,28,12,18 0
rect win_w2 44,30,12,18 0
rect win_w3 16,56,12,20 0
rect win_w4 46,58,12,20 0
rect facade_e 235,16,85,74 8 e0
rect win_e1 250,26,12,18 0
rect win_e2 282,28,12,18 0
rect win_e3 252,54,12,20 0
rect alley_gap 215,36,30,54 0
rect ground 0,80,320,56 fade:6,0/160,82/160,135
poly paving_mid 60,82 250,82 285,135 30,135 mix:6,8@0.4
line cobble_1 30,95 285,95 c0
line cobble_2 20,110 300,110 c0
line cobble_3 10,124 312,124 c0
line cobble_diag1 60,82 40,135 c0
line cobble_diag2 110,82 92,135 c0
line cobble_diag3 160,82 150,135 c0
line cobble_diag4 210,82 215,135 c0
line cobble_diag5 250,82 270,135 c0
ellipse farola_parpadeante_pool 130,108,55,20 mix:,14@0.3
ellipse farola_parpadeante_halo 130,42,28,26 mix:,14@0.4
rect farola_parpadeante_base 126,98,8,14 0
line farola_parpadeante_stem 130,46 130,98 c0
poly farola_parpadeante_bracket 124,46 136,46 130,41 0
rect farola_parpadeante_cap 126,38,8,2 0
poly farola_parpadeante_hood 123,37 137,37 130,33 0
rect farola_parpadeante_glass 126,40,8,6 14
rect farola_parpadeante_frame1 125,40,1,6 0
rect farola_parpadeante_frame2 134,40,1,6 0
rect farola_parpadeante_finial 129,31,2,2 0
poly mendigo_ciego_shadow 175,108 195,108 200,113 170,113 mix:,0@0.7
poly mendigo_ciego_body 176,86 190,88 194,110 172,110 6 e0
poly mendigo_ciego_cloak 174,90 188,91 191,108 171,108 mix:6,0@0.5
ellipse mendigo_ciego_head 183,82,4,5 6 e0
poly mendigo_ciego_hat 178,80 188,80 185,76 180,76 0
line mendigo_ciego_staff 172,84 167,112 c0
rect mendigo_ciego_cup 167,106,3,4 8 e0`,
    cycles: [
      {
        name: "lamp flicker",
        areas: ["farola_parpadeante_glass", "farola_parpadeante_halo", "farola_parpadeante_pool"],
        colors: [14, 6],
        style: "flicker",
        ms: [500, 1800]
      }
    ],
    loops: [
      {
        name: "moths round the lantern",
        at: [117, 32],
        frames: [
          [
            "..........................",
            "........77................",
            "..........................",
            "..........................",
            "...................7......",
            ".........................."
          ],
          [
            "..........................",
            "..........7...............",
            "..........................",
            "..................77......",
            "..........................",
            ".........................."
          ],
          [
            "..........................",
            "............77............",
            "..........................",
            "................7.........",
            "..........................",
            ".........................."
          ],
          [
            "..........................",
            "...........7..............",
            "..........................",
            "..............77..........",
            "..........................",
            ".........................."
          ],
          [
            "..........................",
            ".........77...............",
            "..........................",
            "................7.........",
            "..........................",
            ".........................."
          ],
          [
            "..........................",
            ".......7..................",
            "..........................",
            "..................77......",
            "..........................",
            ".........................."
          ]
        ],
        style: "loop",
        ms: 170
      }
    ],
    overlays: []
  },
  callejon_gatos: {
    version: 1,
    shot: "gaslight; narrow alley between tall grimy walls with a streetlamp glow and a dustbin; {cubo basura}, {collar cascabel}; moves: the lantern's glow (the candlelight, lamplight, firelight recipe: a flicker), moths round the lantern (the moths round a light recipe: a loop)",
    draw: `rect sky 112,0,96,44 0
poly bldg_far 114,18 196,18 196,44 114,44 mix:8,0@0.6 e0
line skyline_edge 114,18 196,18 c8
poly wall_left 0,0 114,0 114,104 0,136 fade:8,0/114,40/0,100
poly wall_right 206,0 320,0 320,136 206,104 fade:8,0/206,40/320,100
rect ground 0,96,320,40 mix:6,0@0.65
poly floor_persp 0,136 114,104 206,104 320,136 fade:6,0/160,135/160,104
line kerb_l 0,135 114,104 c8
line kerb_r 320,135 206,104 c8
rect alley_n_entry 134,60,52,44 0
poly arch_top 134,60 160,52 186,60 186,64 134,64 8 e0
rect arch_depth 136,64,48,40 mix:8,0@0.7
line arch_lintel 134,64 186,64 c6
poly exit_west_shadow 0,96 50,110 0,136 0
rect brick_l1 30,30,14,4 mix:8,6@0.4
rect brick_l2 70,55,12,3 mix:8,6@0.4
rect brick_l3 45,80,16,4 mix:8,0@0.5
rect brick_r1 240,32,14,3 mix:8,6@0.4
rect brick_r2 270,68,15,4 mix:8,6@0.4
rect brick_r3 230,85,12,3 mix:8,0@0.5
line drainpipe 214,0 214,105 c0
line drainpipe_hi 215,0 215,105 c8
line cable_w 0,15 114,35 c0
line cable_e 206,35 320,20 c0
line lamp_bracket_a 90,46 114,40 c0
line lamp_bracket_b 90,46 114,54 c0
poly lamp_glass 86,43 94,43 92,50 88,50 14 e0
rect lamp_core 89,45,2,3 15
ellipse glow_inner 90,47,18,16 mix:,14@0.35
ellipse glow_mid 90,47,30,24 mix:,14@0.2
ellipse glow_outer 90,47,46,36 mix:,6@0.25
ellipse lit_ground 100,116,34,10 mix:,14@0.3
rect lit_patch 130,105,16,6 mix:6,14@0.3
line lit_kerb 85,112 114,104 c14
line wall_sheen 114,48 114,90 c6
poly litter_bag 190,108 204,106 208,114 188,115 mix:8,0@0.5 e0
ellipse litter_puddle 150,116,12,3 0
rect cubo_basura 154,88,20,24 8 e0
line cubo_basura_rib1 154,94 173,94 c0
line cubo_basura_rib2 154,102 173,102 c0
line cubo_basura_hi 155,89 155,111 c7
rect cubo_basura_lid 152,85,24,4 8 e0
poly cubo_basura_sh 154,112 174,112 178,116 150,116 mix:,0@0.7
rect cubo_basura_open 154,88,20,24 8 e0
line cubo_basura_open_rib1 154,94 173,94 c0
line cubo_basura_open_rib2 154,102 173,102 c0
line cubo_basura_open_hi 155,89 155,111 c7
poly cubo_basura_open_mouth 154,88 173,88 171,92 156,92 0
poly cubo_basura_open_lid 173,84 183,72 186,74 175,87 8 e0
poly cubo_basura_open_sh 154,112 174,112 178,116 150,116 mix:,0@0.7`,
    cycles: [
      {
        name: "the lantern glow",
        areas: ["lamp_glass", "lit_ground", "lit_patch", "lit_kerb"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      }
    ],
    loops: [
      {
        name: "moths round the lantern",
        at: [78, 36],
        frames: [
          [
            "..........................",
            ".....77...................",
            "..........................",
            "..........................",
            "..........................",
            "..................7......."
          ],
          [
            "..........................",
            "......7...................",
            "..........................",
            "..........................",
            "...................77.....",
            ".........................."
          ],
          [
            "..........................",
            "..........................",
            ".......77.................",
            "..........................",
            "....................7.....",
            ".........................."
          ],
          [
            "..........................",
            "..........................",
            "........7.................",
            "..........................",
            ".................77.......",
            ".........................."
          ],
          [
            "..........................",
            ".......77.................",
            "..........................",
            "..........................",
            "................7.........",
            ".........................."
          ],
          [
            "..........................",
            "....7.....................",
            "..........................",
            "..........................",
            ".................77.......",
            ".........................."
          ]
        ],
        style: "loop",
        ms: 170
      }
    ],
    overlays: [{ object: "collar_cascabel", at: [136, 118] }]
  },
  patio_vecinas: {
    version: 1,
    shot: "lamplight; a tenement courtyard with clotheslines, dried geranium pots and Doña Maruja leaning out of a low window; {maruja}, {cuerdas}, {macetas}; moves: the lit window's lamplight (the candlelight, lamplight, firelight recipe: a flicker)",
    draw: `rect sky 0,0,320,30 1
poly wall_left 0,0 70,0 70,105 0,112 0
poly wall_back 70,0 250,0 250,96 70,105 fade:7,8/160,0/160,96
poly wall_right 250,0 320,0 320,115 250,96 8
line corner_l 70,0 70,105 c0
line corner_r 250,0 250,96 c0
rect patio_floor 0,96,320,40 fade:6,0/160,96/160,136
line ground_l 0,112 70,105 c0
line ground_b 70,105 250,96 c0
line ground_r 250,96 320,115 c0
rect win_high_l 95,16,26,38 0
rect win_high_r 195,14,24,36 0
line win_bar_l 108,16 108,54 c8
line win_bar_r 207,14 207,50 c8
line win_sill_l 93,54 123,54 c7
line win_sill_r 193,50 221,50 c7
rect win_maruja 120,48,50,42 0 e8
rect glow_win 122,50,46,38 14
rect win_sill_m 116,90,58,4 6
line win_sill_top 116,90 174,90 c14
line win_sill_bot 116,94 174,94 c0
line win_frame_mid 145,48 145,90 c0
rect win_shut_l 110,48,10,42 mix:6,0@0.5 e0
rect win_shut_r 170,48,10,42 mix:6,0@0.5 e0
ellipse maruja_head 145,62,6,7 12
ellipse maruja_hair 145,58,7,5 7
rect maruja_body 137,68,16,22 5
line maruja_arm_l 137,74 130,88 c12
line maruja_arm_r 153,74 160,88 c12
rect maruja_cuffs 128,88,6,3 15
rect maruja_cuffr 158,88,6,3 15
line cuerdas_top 0,34 320,28 c0
line cuerdas_mid 0,42 320,38 c0
line cuerdas_low 30,55 290,48 c0
poly sheet_a 36,42 54,42 52,66 38,66 15 e7
poly sheet_b 78,38 92,38 90,56 80,56 7 e8
poly towel_c 218,34 232,33 231,52 219,53 4 e0
poly dress_d 246,32 264,30 268,60 250,62 1 e0
line peg_a1 40,41 40,43 c6
line peg_a2 50,41 50,43 c6
line peg_b1 81,37 81,39 c6
line peg_b2 89,37 89,39 c6
line peg_c1 221,33 221,35 c6
line peg_c2 229,32 229,34 c6
rect drain 152,114,16,8 0 e8
line drain_bars1 154,116 166,116 c8
line drain_bars2 154,118 166,118 c8
line drain_bars3 154,120 166,120 c8
poly macetas_pot1 82,98 94,98 92,108 84,108 4 e0
line macetas_rim1 81,98 95,98 c6
poly macetas_ger1 83,92 93,92 91,98 85,98 6
dots macetas_blooms1 84,93 88,91 92,94 86,95 c12
poly macetas_pot2 97,97 107,97 105,106 99,106 4 e0
line macetas_rim2 96,97 108,97 c6
poly macetas_ger2 98,90 106,90 104,97 100,97 6
dots macetas_blooms2 99,92 103,91 105,93 c4
poly macetas_pot3 214,92 226,92 224,102 216,102 4 e0
line macetas_rim3 213,92 227,92 c6
poly macetas_ger3 215,86 225,86 223,92 217,92 6
dots macetas_blooms3 216,87 220,85 223,88 c12
poly macetas_pot4 229,91 239,91 237,100 231,100 4 e0
line macetas_rim4 228,91 240,91 c6
poly macetas_ger4 230,85 238,85 236,91 232,91 6
dots macetas_blooms4 231,87 236,86 c4
ellipse patio_lamp_pool 145,100,42,10 mix:,14@0.3
ellipse patio_lamp_dim 145,104,60,14 mix:,6@0.3`,
    cycles: [
      {
        name: "the lit window's lamplight",
        areas: ["glow_win", "win_sill_top"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      }
    ],
    loops: [],
    overlays: [{ object: "leche_condensada", at: [178, 102] }, { object: "collar_cascabel", at: [126, 104] }]
  }
};

export const endings = {
  beber_veneno_bodega: {
    version: 1,
    shot: "cellar; the fallen thief collapsed in the icy mud of a narrow underground pit, the shattered acid bottle leaking a magical glowing green residue beside him; moves: the caustic bottle glints (the shimmer recipe: a pingpong), the murky pit drip (the drip recipe: a loop)",
    draw: `rect bg 0,0,320,136 0
rect stone_wall 0,0,320,80 fade:8,0/160,0/160,80
line crack_1 40,10 48,22 c0
line crack_2 180,5 192,26 c0
line crack_3 270,18 285,35 c0
rect joist_1 0,0,320,6 6
rect joist_2 30,0,12,30 6 e0
rect joist_3 280,0,14,28 6 e0
poly mud_floor 0,76 320,76 320,136 0,136 fade:6,0/160,76/160,136
ellipse mud_pool 160,110,110,24 1 e0
ellipse puddle_inner 160,110,88,18 mix:1,0@0.5
poly floor_boards_left 0,70 70,70 50,86 0,86 6 e0
poly floor_boards_right 250,70 320,70 320,88 270,88 6 e0
line plank_seam_1 15,70 5,86 c0
line plank_seam_2 45,70 32,86 c0
line plank_seam_3 285,70 300,88 c0
poly corpse_shadow 85,116 190,116 180,126 95,126 mix:,0@0.7
poly thief_legs 75,108 120,108 116,114 80,115 8 e0
poly thief_torso 115,103 155,102 152,116 112,115 4 e0
ellipse thief_head 158,107,7,6 6 e0
poly thief_arm 135,108 165,114 163,117 132,112 6 e0
poly thief_hand 165,113 170,116 168,118 163,115 14 e0
poly bottle_shadow 186,118 206,118 203,122 189,122 mix:,0@0.7
poly bottle_neck 180,113 186,112 187,115 181,116 7
rect bottle_body 186,110,16,9 11 e0
poly acid_spill 198,114 225,112 232,120 205,121 2
line spill_glow_1 202,116 220,116 c10
line spill_glow_2 208,118 216,118 c10
line glint_bottle_1 188,111 192,111 c15
line glint_bottle_2 195,112 199,112 c11
line glint_mud_1 130,120 134,120 c9
line glint_mud_2 142,122 145,122 c9`,
    cycles: [
      {
        name: "the caustic bottle glints",
        areas: ["glint_bottle_1", "glint_bottle_2", "glint_mud_1", "glint_mud_2"],
        colors: [15, 11, 9],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: [
      {
        name: "the murky pit drip",
        at: [100, 16],
        style: "loop",
        ms: 380,
        frames: [
          ["....9....", ".........", ".........", ".........", ".........", "........."],
          ["....9....", "....b....", ".........", ".........", ".........", "........."],
          ["....b....", "....b....", "....f....", ".........", ".........", "........."],
          [".........", ".........", "....9....", "....b....", "....f....", "........."],
          [".........", ".........", ".........", "..b...b..", "...9f9...", "....b...."],
          [".........", ".........", ".........", ".9.....9.", ".........", "........."]
        ]
      }
    ]
  },
  escapar_con_amuleto: {
    version: 1,
    shot: "gaslight; the rogue raising the golden amulet under the flickering street lamp in Cascorro; moves: the street lamp's flicker (the streetlight recipe: a flicker), the sparkle on the amulet (the sparkle recipe: a cycle)",
    draw: `rect sky 0,0,320,60 0
poly rooftops 0,42 35,32 75,45 110,28 150,48 190,30 240,46 280,34 320,44 320,60 0,60 8
poly buildings_far 0,48 45,45 90,52 140,46 210,50 270,47 320,53 320,80 0,80 mix:8,0@0.5
rect ground 0,76,320,60 fade:6,0/160,76/160,135
poly square_paving 0,90 320,90 320,135 0,135 mix:8,6@0.6
ellipse pool_outer 160,110,90,24 mix:14,0@0.85
ellipse pool_mid 160,110,60,16 mix:14,6@0.6
ellipse pool_core 160,110,32,8 14
poly shadow_rogue 155,112 175,118 200,121 165,114 mix:0,6@0.7
poly mendigo 52,86 64,88 68,102 48,102 0
poly mendigo_cloak 50,90 62,88 66,101 49,101 mix:8,0@0.5
ellipse mendigo_head 56,84,3,4 8
line mendigo_cane 66,92 72,102 c7
rect post_base 156,98,8,14 0
rect post_pole 159,38,2,60 0
line post_bracket_l 154,42 159,45 c0
line post_bracket_r 166,42 161,45 c0
poly lantern_top 153,36 167,36 163,31 157,31 0
rect lamp_glow 154,37,12,12 14
rect lamp_inner 156,39,8,8 15
line lamp_frame_l 154,37 154,48 c0
line lamp_frame_r 165,37 165,48 c0
line lamp_frame_b 154,48 165,48 c0
ellipse light_halo_a 160,42,22,18 mix:,14@0.3
ellipse light_halo_b 160,42,14,11 mix:,15@0.4
poly rogue_legs 145,108 149,94 153,94 156,108 152,108 149,98 147,108 0
poly rogue_coat 142,76 156,76 158,96 140,96 mix:6,0@0.4
poly rogue_torso 143,65 154,65 156,78 141,78 6
ellipse rogue_head 148,58,4,5 0
line rogue_neck 148,63 148,65 c0
poly rogue_arm_r 152,67 158,62 160,50 162,50 160,64 154,70 6
poly rogue_hand_r 159,50 162,48 162,51 0
line rogue_arm_l 143,67 139,78 140,84 c6
ellipse rogue_hand_l 140,85,2,2 0
ellipse amulet_cord 161,48,2,3 mix:6,0@0.5
ellipse amulet_disc 162,48,3,3 14
dots amulet_core 162,48 c15
dots sparkle_core 162,48 161,48 163,48 162,47 162,49 c6
dots sparkle_mid 160,48 164,48 162,46 162,50 161,47 163,47 161,49 163,49 c6
dots sparkle_tips 158,48 159,48 165,48 166,48 162,44 162,45 162,51 162,52 c6
line rogue_lit_edge 148,54 150,58 154,66 156,75 c14
line cobbles_1 120,118 135,118 c6
line cobbles_2 170,122 192,122 c6
line cobbles_3 140,126 158,126 c6
line cobbles_4 185,114 205,114 c6`,
    cycles: [
      {
        name: "the street lamp",
        areas: ["lamp_glow", "pool_core", "light_halo_a"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      },
      {
        name: "the sparkle",
        areas: ["sparkle_core", "sparkle_mid", "sparkle_tips"],
        colors: [15, 15, 14, 6],
        rest: 46,
        style: "rotate",
        sweep: true,
        ms: 110
      }
    ],
    loops: []
  },
  vender_alma_cabra: {
    version: 1,
    shot: "eerie; the black goat with glowing eyes standing victorious over the kneeling rogue in the trascoro; moves: the goat's eyes (a shimmer recipe: a pingpong)",
    draw: `rect bg 0,0,320,136 0
rect wall_back 0,0,320,95 fade:2,0/160,0/160,95
rect floor_boards 0,95,320,41 mix:2,0@0.5
line seam_floor 0,95 320,95 c0
line plank_1 0,108 320,108 c0
line plank_2 0,121 320,121 c0
rect trapdoor 60,100,70,30 mix:6,0@0.5 e0
line trap_ring 92,112 98,112 c8
rect shelf_left 10,15,45,80 mix:2,0@0.7 e0
line shelf_div1 10,40 55,40 c0
line shelf_div2 10,65 55,65 c0
rect cage_bg 255,25,55,70 mix:2,0@0.7 e0
line cage_bar1 262,25 262,95 c0
line cage_bar2 272,25 272,95 c0
line cage_bar3 282,25 282,95 c0
line cage_bar4 292,25 292,95 c0
line cage_bar5 302,25 302,95 c0
ellipse aura 175,70,50,35 mix:,10@0.25
ellipse shadow_goat 170,110,38,10 mix:,0@0.7
poly goat_hind_leg_r 195,85 204,85 200,112 195,112 0
poly goat_hind_leg_l 182,85 190,85 187,110 182,110 0
poly goat_fore_leg_r 148,85 155,85 152,112 147,112 0
poly goat_fore_leg_l 136,85 143,85 140,110 135,110 0
ellipse goat_torso 168,78,32,20 0
poly goat_neck 142,80 152,65 138,55 130,68 0
ellipse goat_head 132,54,14,10 0
poly horn_r 136,46 142,32 150,28 147,32 138,48 8
poly horn_l 128,46 132,30 139,26 136,30 129,48 8
poly goat_snout 124,53 115,57 122,62 0
poly goat_beard 117,60 114,68 121,65 0
line eye_glint_r 130,50 132,50 c10
line eye_glint_l 125,51 127,51 c10
ellipse eye_burst_r 131,50,3,2 mix:,10@0.4
ellipse eye_burst_l 126,51,3,2 mix:,10@0.4
ellipse shadow_rogue 88,122,24,7 mix:,0@0.7
poly rogue_knees 72,118 102,118 98,124 74,124 0
poly rogue_torso 82,95 96,95 93,118 80,118 0
ellipse rogue_head 90,87,6,7 0
poly rogue_arm_down 82,98 78,110 74,118 78,118 85,102 0
poly rogue_arm_front 92,98 97,110 102,118 98,118 90,102 0
line wall_trim 0,94 320,94 c0`,
    cycles: [
      {
        name: "the goat's eyes",
        areas: ["eye_glint_r", "eye_glint_l"],
        colors: [10, 2, 14],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: []
  },
  died: {
    version: 1,
    shot: "cellar; the fallen rogue dying on the muddy floor beside the spilled acid flask; moves: the fallen lantern's light (the lamplight recipe: a flicker), the acid's toxic glints (the shimmer recipe: a pingpong)",
    draw: `rect back_wall 0,0,320,80 fade:8,0/160,0/160,80
rect stone_blocks 0,0,320,80 mix:8,0@0.7
line mortar_h1 0,26 320,26 c0
line mortar_h2 0,54 320,54 c0
line mortar_v1 40,0 40,26 c0
line mortar_v2 110,0 110,26 c0
line mortar_v3 190,0 190,26 c0
line mortar_v4 270,0 270,26 c0
line mortar_v5 75,26 75,54 c0
line mortar_v6 150,26 150,54 c0
line mortar_v7 230,26 230,54 c0
line mortar_v8 305,26 305,54 c0
line mortar_v9 30,54 30,80 c0
line mortar_v10 115,54 115,80 c0
line mortar_v11 185,54 185,80 c0
line mortar_v12 260,54 260,80 c0
rect beam_left 20,0,24,80 6 e0
line beam_grain_l 28,0 28,80 c0
rect beam_right 280,0,22,80 6 e0
line beam_grain_r 290,0 290,80 c0
poly mud_floor 0,80 320,80 320,136 0,136 fade:6,0/160,80/160,136
line ground_sep 0,80 320,80 c0
ellipse light_halo_outer 110,105,75,28 mix:,14@0.25
ellipse light_halo_inner 105,106,48,18 mix:,14@0.4
ellipse lantern_cast 96,108,26,10 mix:,0@0.7
rect lantern_body 88,103,14,9 8 e0
rect lantern_glass 92,104,6,7 14
poly lantern_cap 86,103 88,100 98,100 102,103 6 e0
line lantern_handle 86,104 78,106 82,111 c8
poly rogue_shadow 110,106 230,106 240,122 120,122 mix:,0@0.7
poly rogue_boots 208,106 226,108 222,114 204,112 0
poly rogue_legs 168,102 212,106 210,114 165,110 8 e0
poly rogue_torso 128,96 172,100 170,114 124,110 6 e0
poly rogue_head 110,95 128,94 126,106 108,104 0
poly rogue_arm_l 132,104 148,114 142,118 126,108 6 e0
poly rogue_arm_r 120,95 106,88 102,93 116,99 6 e0
poly acid_puddle 45,112 90,110 85,124 38,122 2 e10
ellipse acid_glow 62,117,22,7 mix:,10@0.35
poly flask_shadow 74,118 88,118 86,123 72,123 mix:,0@0.7
rect flask_body 72,113,10,6 7 e0
rect flask_neck 82,114,4,4 7 e0
rect flask_rim 86,113,2,6 8
line flask_glint 73,114 78,114 c15
line acid_glint_1 50,115 54,115 c10
line acid_glint_2 58,118 63,118 c14
line acid_glint_3 68,114 72,114 c10
line acid_glint_4 44,119 47,119 c14
line acid_glint_5 76,120 80,120 c10
poly stone_fg1 0,118 22,112 30,136 0,136 8 e0
poly stone_fg2 295,110 320,114 320,136 280,136 8 e0`,
    cycles: [
      {
        name: "the fallen lantern's light",
        areas: ["lantern_glass", "light_halo_inner", "light_halo_outer"],
        colors: [14, 6],
        style: "flicker",
        ms: [700, 2200]
      },
      {
        name: "the acid's toxic glints",
        areas: ["acid_glint_1", "acid_glint_2", "acid_glint_3", "acid_glint_4", "acid_glint_5"],
        colors: [14, 10, 2],
        style: "pingpong",
        scatter: true,
        ms: 420
      }
    ],
    loops: []
  }
};

export const cover = {
  shot: "the dwarf composition; cellar palette; a small roguish thief facing a colossal glowing-eyed black goat in a vaulted El Rastro basement; can the pawned amulet be retrieved in time?; moves: the oil lantern (candlelight recipe: flicker), magical amulet glint (glint along an edge recipe), moths round a light (moths recipe)",
  draw: `rect bg_fill 0,0,480,560 8
rect vault_bg 0,120,480,350 0
poly arch_back 50,120 430,120 450,470 30,470 fade:0,8/240,120/240,470
rect stone_floor 0,390,480,80 fade:8,0/240,390/240,470
poly arch_rim_l 0,120 110,120 90,470 0,470 6
poly arch_rim_r 370,120 480,120 480,470 390,470 6
line mortar_l1 15,180 95,175 c0
line mortar_l2 10,250 88,248 c0
line mortar_l3 5,320 85,322 c0
line mortar_r1 385,180 465,175 c0
line mortar_r2 392,250 470,248 c0
line mortar_r3 395,320 475,322 c0
ellipse basement_glow 180,350,140,80 mix:,14@0.25
ellipse basement_core 180,360,80,45 mix:,6@0.4
rect cage_bar1 60,260,4,140 0
rect cage_bar2 80,250,4,150 0
rect cage_bar3 100,245,4,155 0
rect pawn_counter 20,380,90,70 6 e0
rect counter_top 15,376,100,6 8 e0
poly junk_pile 20,360 50,340 75,355 80,376 20,376 0
poly goat_shadow 220,440 450,440 400,465 240,465 mix:,0@0.7
poly goat_chest 270,220 370,200 420,290 390,440 310,430 260,330 0
poly goat_hind 360,240 440,250 460,350 430,440 380,440 0
poly goat_neck 260,250 310,170 350,190 310,290 0
poly goat_head 210,210 260,165 310,195 270,265 220,245 0
poly goat_snout 185,225 220,210 225,245 195,250 0
poly horn_l 255,165 235,130 215,122 205,125 215,135 245,170 6 e0
poly horn_r 275,160 270,125 250,118 240,122 255,135 270,165 6 e0
poly goat_ear_l 230,185 200,190 225,200 0
poly goat_ear_r 290,180 320,185 295,195 0
poly goat_beard 190,250 205,250 200,290 185,280 0
poly goat_leg_fl 275,360 295,360 290,450 275,450 0
poly goat_leg_fr 315,370 335,370 330,452 315,452 0
poly goat_leg_bl 385,380 405,380 400,455 385,455 0
poly goat_leg_br 425,380 445,380 440,456 425,456 0
rect hoof1 274,448,17,6 6
rect hoof2 314,450,17,6 6
rect hoof3 384,453,17,6 6
rect hoof4 424,454,17,6 6
line goat_rim_back 310,170 370,200 440,250 460,350 c8
line goat_rim_horn 215,122 235,130 255,165 c14
poly eye_socket 228,206 242,203 245,213 231,216 4
rect eye_pupil 230,208,12,3 14
rect eye_slit 233,209,6,1 0
poly thief_shadow 130,445 175,445 185,455 125,455 mix:,0@0.7
poly thief_body 140,360 156,358 162,410 138,412 1 e0
ellipse thief_head 148,345,7,8 6
poly thief_cap 142,342 156,339 154,345 140,347 0
rect thief_leg_l 141,411,7,34 0
rect thief_leg_r 152,410,7,35 0
rect thief_boot_l 137,442,11,5 6
rect thief_boot_r 151,442,11,5 6
poly thief_arm_l 138,365 128,385 134,388 142,370 1
poly thief_arm_r 156,365 172,375 168,382 154,372 1
line thief_rim 154,339 156,358 162,410 159,442 c14
rect ped_shadow 186,432,28,10 mix:,0@0.7
rect pedestal 190,395,20,40 6 e0
rect pedestal_top 186,390,28,6 8 e0
poly amulet_chain 194,386 200,381 206,386 6
ellipse amulet_outer 200,387,5,5 14
ellipse amulet_gem 200,387,2,2 4
line glint_seg1 196,385 197,385 c14
line glint_seg2 198,384 199,384 c14
line glint_seg3 200,383 201,383 c14
line glint_seg4 202,384 203,384 c14
line glint_seg5 204,385 205,385 c14
line glint_seg6 204,387 203,388 c14
line glint_seg7 201,389 200,389 c14
rect lantern_beam 105,290,3,50 0
rect lantern_top 101,338,12,4 0
rect lantern_glass 103,342,8,12 14
rect lantern_base 101,354,12,4 0
ellipse lit_table_pool 107,370,25,10 14
rect shelf_board 20,240,70,5 6 e0
rect jar_acid 30,225,8,15 2 e0
rect can_milk 55,227,10,13 7 e0
rect rat_pipe 410,435,70,30 0
rect rat_hole 420,442,16,18 0
rect cleared_top_band 0,0,480,120 bg
rect cleared_bottom_band 0,470,480,90 bg`,
  cycles: [
    {
      name: "the lantern",
      areas: ["lantern_glass", "lit_table_pool"],
      colors: [14, 6],
      style: "flicker",
      ms: [700, 2200]
    },
    {
      name: "the amulet glint",
      areas: ["glint_seg1", "glint_seg2", "glint_seg3", "glint_seg4", "glint_seg5", "glint_seg6", "glint_seg7"],
      colors: [15, 15, 14],
      rest: 33,
      style: "rotate",
      sweep: true,
      ms: 110
    }
  ],
  loops: [
    {
      name: "moths round the lantern",
      at: [94, 332],
      frames: [
        [
          "..............",
          "..7...........",
          "..............",
          ".......77.....",
          "..............",
          ".............."
        ],
        [
          "..............",
          "...7..........",
          "..............",
          "......7.......",
          "..............",
          ".............."
        ],
        [
          "..............",
          "....77........",
          "..............",
          ".....7........",
          "..............",
          ".............."
        ],
        [
          "..............",
          ".....7........",
          "..............",
          "......77......",
          "..............",
          ".............."
        ],
        [
          "..............",
          "....7.........",
          "..............",
          ".......7......",
          "..............",
          ".............."
        ],
        [
          "..............",
          "...7..........",
          "..............",
          "........7.....",
          "..............",
          ".............."
        ]
      ],
      style: "loop",
      ms: 170
    }
  ],
  titleAt: "top"
};

export const boxart = {
  shot: "the dwarf composition; cellar palette; a small roguish thief trapped in the glowing cellar stares up at the towering silhouette of the monstrous horned goat; will he recover the amulet before the goat breaks free?",
  draw: `rect bg_fill 0,0,480,305 0
rect wall_back 0,0,480,240 fade:8,0/240,0/240,240
rect stone_arch_l 0,0,90,260 mix:8,0@0.6 e0
rect stone_arch_r 390,0,90,260 mix:8,0@0.6 e0
poly arch_top 0,0 480,0 480,48 380,48 240,22 100,48 0,48 mix:6,0@0.7 e0
rect cellar_floor 0,220,480,85 fade:6,0/240,220/240,305
line crack1 110,228 140,244 135,260 c0
line crack2 320,230 360,250 375,270 c0
line crack3 210,240 230,255 220,285 c0
ellipse lamp_glow3 240,110,170,110 mix:,14@0.15
ellipse lamp_glow2 240,110,120,80 mix:,14@0.3
ellipse lamp_glow1 240,110,70,50 mix:,14@0.55
ellipse lamp_core 240,110,32,24 14
poly ceiling_beam 60,0 420,0 410,24 70,24 mix:6,0@0.8 e0
line wire 240,24 240,100 c0
rect socket 237,98,6,8 8
ellipse bulb 240,110,7,9 15
rect bars_back_l 60,60,12,170 mix:8,0@0.7 e0
rect bars_back_r 408,60,12,170 mix:8,0@0.7 e0
rect shelf_l 0,110,75,10 6 e0
rect shelf_r 405,120,75,10 6 e0
rect pawn_box1 12,92,28,18 mix:6,0@0.5 e0
rect pawn_box2 420,102,32,18 mix:6,0@0.5 e0
rect pawn_bottle 435,86,10,16 1 e0
rect pawn_clock 24,76,16,16 14 e0
poly shelf_shadow_l 0,120 75,120 60,135 0,135 mix:,0@0.7
poly shelf_shadow_r 405,130 480,130 480,145 420,145 mix:,0@0.7
ellipse goat_cast_shadow 270,265,110,32 mix:,0@0.7
poly goat_hind_leg_r 330,170 352,220 338,266 322,266 332,220 318,175 0
poly goat_hind_leg_l 295,170 315,220 305,268 290,268 298,220 285,175 0
poly goat_body 205,115 345,125 365,165 345,195 240,195 195,155 0
poly goat_front_leg_r 250,175 260,225 252,272 238,272 244,225 235,175 0
poly goat_front_leg_l 215,165 224,220 216,274 202,274 210,220 200,165 0
poly goat_tail 360,150 382,142 385,152 365,162 0
poly goat_neck 215,145 160,80 185,68 240,120 0
poly goat_beard 128,118 138,142 146,122 0
poly goat_head 130,78 185,68 188,98 140,118 125,102 0
poly goat_snout 125,102 140,118 132,122 118,106 0
poly horn_l1 172,70 178,38 198,18 214,14 208,22 192,34 180,68 0
poly horn_l2 188,34 204,20 214,14 220,18 206,30 194,44 0
poly horn_r1 158,72 152,40 134,22 118,20 124,28 138,40 150,72 0
poly horn_r2 138,40 126,26 118,20 114,24 124,36 134,50 0
line goat_back_rim 210,115 250,118 310,122 345,125 c14
line goat_horn_rim 198,18 214,14 220,18 c14
line goat_snout_rim 118,106 125,102 140,78 c14
poly goat_ear_l 182,78 206,80 190,88 0
poly goat_ear_r 148,82 130,86 142,92 0
poly goat_eye 144,88 154,84 152,90 142,92 14
line goat_pupil 143,89 153,86 c0
ellipse amulet_glow 228,148,20,20 mix:,14@0.4
ellipse amulet_rim 228,148,8,8 14
ellipse amulet_stone 228,148,4,4 4
line amulet_cord 200,128 228,144 240,132 c6
poly rogue_shadow 110,285 170,285 155,295 100,295 mix:,0@0.7
poly rogue_leg_l 102,246 112,246 110,286 100,286 0
poly rogue_leg_r 118,246 128,246 126,286 116,286 0
poly rogue_body 100,205 130,205 128,248 102,248 0
poly rogue_arm_l 98,206 90,230 98,235 105,215 0
poly rogue_arm_r 126,208 146,218 148,228 126,220 0
line rogue_pick 148,226 158,224 c15
poly rogue_head 108,186 124,186 126,204 106,204 0
poly rogue_cap 104,186 128,184 134,189 104,192 0
line rogue_back_rim 108,186 100,205 102,248 100,286 c14
poly cell_door_frame 0,40 38,40 38,260 0,260 mix:6,0@0.6 e0
line door_grate1 6,40 6,260 c0
line door_grate2 16,40 16,260 c0
line door_grate3 26,40 26,260 c0
rect trapdoor 310,270,70,18 mix:6,0@0.7 e0
line trap_ring 342,274 348,274 c14
line trap_ring2 342,278 348,278 c14
line cellar_step 0,260 480,260 c0
rect cellar_lower 0,260,480,45 mix:0,6@0.2
rect pad_lock 34,142,8,12 14 e0
ellipse lock_shackle 38,138,4,5 8
line goat_leg_rim1 216,274 202,274 c14
line goat_leg_rim2 252,272 238,272 c14`,
  titleAt: "bottom"
};

// The colour the cover and the box art stand on, as the world states it (BRIEF.md §7); a world that states none has none: the game measures it from the rooms.
export const bg = 8;
