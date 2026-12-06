// The art spec (ART-DIRECTION.md §7): the picture size, the 16 EGA colours, the dither, the drawing format, and the
// picture effects. Everything visual about pictures that might be tuned lives here, in one place.

export default {
  picture: { width: 320, height: 136, ratio: "40:17" },
  // `fallback`: what the game draws for a thing that can be held and has no `sprite` (js/sprites.js, spriteRows; BRIEF.md §7, "Sprites"): one plain 16 x 16
  // drawing for each `material` there is (BRIEF.md §8, "Objects": metal a nut, glass a flask, wood a crate, paper a folded sheet, stone a rock, soft a
  // pouch), and `none` for any other word or no material (a plain ball). The sprites' form: rows of palette numbers in hex, "." clear, a black outline one
  // pixel wide, light from the upper left. tools/pictures/fallbacks.mjs draws them all on one sheet.
  sprite: { width: 16, height: 16, transparent: true,
    fallback: {
      metal: [
        "................",
        "................",
        "....00000000....",
        "...0fffffff70...",
        "...0fff88ff70...",
        "..0ff880087770..",
        "..077800007770..",
        ".07780000007880.",
        ".07780000007880.",
        "..077800007880..",
        "..077770077880..",
        "...0777778880...",
        "...0777888880...",
        "....00000000....",
        "................",
        "................"
      ],
      glass: [
        "................",
        ".....000000.....",
        ".....0bbbb0.....",
        "......0bb0......",
        "......0bb0......",
        ".....0bbbb0.....",
        "....0bbbbbb0....",
        "....0bbbbbb0....",
        "...0bffbb3330...",
        "...0bffbb3330...",
        "...0bffbb3330...",
        "...0bffbb3330...",
        "....0bbbb330....",
        ".....00bb00.....",
        ".......00.......",
        "................"
      ],
      wood: [
        "................",
        "................",
        "................",
        "..000000000000..",
        "..0e66666666e0..",
        "..066666660660..",
        "..066666606660..",
        "..000000000000..",
        "..0e6660666660..",
        "..066606666660..",
        "..066066666660..",
        "..060666666660..",
        "..0e66666666e0..",
        "..000000000000..",
        "................",
        "................"
      ],
      paper: [
        "................",
        "...00077........",
        "...0fff77.......",
        "...0ffff77......",
        "...0fffff77.....",
        "...0ffffff77....",
        "...0ffffffff0...",
        "...0f88888870...",
        "...0fffffff70...",
        "...0f88888870...",
        "...0fffffff70...",
        "...0f88888870...",
        "...0fffffff70...",
        "...0f888fff70...",
        "...0000000000...",
        "................"
      ],
      stone: [
        "................",
        "................",
        "................",
        ".......00.......",
        ".....007700.....",
        "....0fff7770....",
        "...0ffff77770...",
        "..07ffff77770...",
        ".0777778777780..",
        ".07777778778880.",
        ".07777778788880.",
        ".0777777788880..",
        ".0888888888800..",
        "..0000000000....",
        "................",
        "................"
      ],
      soft: [
        "................",
        "................",
        ".....000000.....",
        "....00666600....",
        "......0660......",
        "......0660......",
        "......4444......",
        "....00666600....",
        "...0666666660...",
        "..066ee6666660..",
        "..06ee66666660..",
        "..06e666666660..",
        "..066666666660..",
        "...0066666600...",
        ".....000000.....",
        "................"
      ],
      none: [
        "................",
        "................",
        ".....000000.....",
        "...0077777700...",
        "...0fff777770...",
        "..07fff7777770..",
        "..07fff7777770..",
        "..077777777780..",
        "..077777777880..",
        "..077777778880..",
        "..077777788880..",
        "...0777788880...",
        "...0077888800...",
        ".....000000.....",
        "................",
        "................"
      ]
    } },
  // A world's cover (docs/splash/PLAN.md; INTERFACE.md §13a): its own page's poster, 480 x 560, with the world's title drawn into its pixels by the
  // engine (js/title.js) in a band of plain colour: `bands` are the rows [from, to) of the top band and the bottom one (a cover's `titleAt`); the title
  // is set in capitals in `titleFont` (a name in content/titlefonts/, made by tools/titlefont.mjs from a pixel TTF; the debug panel's Typography
  // section tries the others), one line when it fits at a scale of `titleScale.min` or more within `titleWidth` pixels, else two balanced lines, at the
  // largest whole scale up to `titleScale.max` at which every line fits that width and the block fits its band.
  // The box art (the list of games, ui/home.js): a still poster, 480 x 400, shown as its phone crop (columns 80-399). On its card the picture is above and the
  // title is white in a stripe under it, as tall as the top band (the stripe's colour is measured from the picture); a box art that kept its top band empty for
  // the title (`titleAt` "top") is drawn that band's height higher, so its empty band becomes the stripe. The cover's page keeps `titleAt` as it is.
  boxart: { width: 480, height: 400, crop: [80, 399], bands: { top: [0, 96], bottom: [305, 400] },
    // The card's title (js/title.js, layoutTitle): kept this far from the stripe's edges (`margin`, in pixels, sides and top and bottom) and set no larger than `scale.max`.
    title: { margin: { x: 16, y: 12 }, scale: { min: 3, max: 3 } } },
  // The plain box of a world with no box art (ui/home.js): the screenshot's room twice as large, from this row down (16 rows clear of the top and of the stripe).
  plainBox: { scale: 2, top: 16 },
  cover: { width: 480, height: 560, crop: [80, 399], titleFont: "m3x6", bands: { top: [0, 120], bottom: [470, 560] }, kickerScale: 1, titleWidth: 300, titleScale: { min: 4, max: 5 },
    // The poster's motion, calm (checker: coverWarnings): [fewest, most] of each; at most one scatter cycle.
    motion: { cycles: [2, 3], loops: [1, 2] },
    // The cover draws itself when the splash opens (js/cover.js, shownAt; ui/splash.js): its drawing list painted shape by shape, in its own order,
    // the first (the background) at once, in `ms` in all whatever the number of shapes; `ease` > 1 makes the first shapes slower than the last
    // (the shapes shown go as the time's fraction to the power `ease`). Then the title, then the cycles and loops. A tap or key skips it; reduced motion
    // shows the finished poster at once. The cover's size on screen: the crop on an upright phone as wide as the screen, all 480 columns on a wide window as wide as the column, at any scale (ui/splash.js, fit; css/layout.css).
    drawIn: { ms: 2500, ease: 1.4 } },
  palette: {
    name: "EGA",
    colors: ["#000000", "#0000AA", "#00AA00", "#00AAAA", "#AA0000", "#AA00AA", "#AA5500", "#AAAAAA",
             "#555555", "#5555FF", "#55FF55", "#55FFFF", "#FF5555", "#FF55FF", "#FFFF55", "#FFFFFF"]
  },
  dither: { type: "ordered", matrix: [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]] },
  draw: {
    shapes: ["rect", "poly", "ellipse", "line", "dots"],
    fills: ["color", "mix", "fade", "stripes", "null"],
    maxShapes: 250,                                // every picture, in either style (BRIEF.md §7)
    // The shapes a picture is drawn in, by style (BRIEF.md §7, "Counts"), and with the haze modifier (`haze`): [fewest, most]. Fewer than
    // the lowest is warned of by the checker (only for a world whose shots plan their motion); more than `maxShapes` is a problem.
    // An ending's picture has a lower floor than a room's (the same upper limits): `endings`; with haze, the lower of the two floors.
    ranges: { dithered: [60, 120], flat: [80, 160], haze: { dithered: [30, 60], flat: [65, 120] }, endings: { dithered: [40, 120], flat: [55, 160] } },
    edits: ["add", "remove", "replace", "restyle"]
  },
  // The palettes a picture is drawn in, by the names BRIEF.md §7's table gives them (a `shot` names one; a bible's `palettes` line lists the world's):
  // tests/sample.test.js keeps this list and the table the same.
  palettes: ["moonlight", "deepnight", "dusk", "desertdawn", "noon", "sea", "harbournight", "storm", "fog", "forest", "goldenhour", "lowsun", "lamplight", "ember",
             "cellar", "gaslight", "arcade", "institution", "cafe", "pinklobby", "neon", "dream", "eerie"],
  styles: ["dithered", "flat"],                    // a world's `style` (its bible; none means dithered), BRIEF.md §7
  viewpoints: ["eye level", "wide landscape", "far away", "looking up at something outdoors",
               "looking down at an angle from the rim"],   // BRIEF.md §7, "Viewpoints"
  instructionsLanguage: "en",

  // Picture effects (ui/scene.js, ui/effects.js). Change them here; nothing else needs to know. (Transitions: ui/transitions.js.)
  effects: {
    respectReducedMotion: true,                    // with reduce motion: no cycling, and changes simply cut
    // The ways a picture's palette cycles move (ui/effects.js, CYCLES). "scroll" is not a palette cycle: it slides the area's own
    // pixels along `dir` (scrollDirs), wrapping round inside the area. A cycle may also take `scatter: true` (rotate, pingpong,
    // blink, flicker): see `scatter` below; a rotate may take `sweep`, a palette cycle `rest` (ui/effects.js, prepareCycle).
    cycleStyles: ["rotate", "pingpong", "flicker", "blink", "scroll"],
    scrollDirs: ["down", "up", "left", "right"],
    // Scatter (a cycle's `scatter: true`): each pixel has its own phase, a stable number from its place (ui/effects.js, hash), so a
    // field shimmers instead of changing at once. For flicker, time runs in windows of `window` ms and a pixel jumps in a window
    // when a hash of the pixel and the window falls under window / the mean of the cycle's own `ms` [min, max]: each pixel flickers
    // on average once in that mean.
    scatter: { window: 100 },
    // What the checker warns of in a picture's motion (never a problem; BRIEF.md §7, "Animation"): the fastest steps (ms) of
    // pingpong, rotate and blink without a sweep, the shortest flicker wait, scroll and sweep steps; and the most of the picture's
    // pixels all the cycles together move (flicker not counted).
    pace: { step: 300, flicker: 400, scroll: 40, sweep: 45 },
    // Loops (a picture's `loops`: small animated sprites drawn on the picture, as Sierra's views were): the styles they step by,
    // and the limits the checker holds them to. `size` is the most a frame is, in pixels each way.
    loopStyles: ["loop", "pingpong", "random"],
    loops: { max: 1, size: 32, frames: [2, 6], coverMax: 3 },   // (a room: `max`; a cover: `coverMax`; a loop may name `under: "<id>"`: it passes behind the shapes of that id, ui/draw.js underMask)
    // Picture filters (ui/effects.js, FILTERS; js/filters.js): drawn on the scene's own 320×136 pixels while the state has
    // them on (the `filter` effect; a condition's `filters`). Each one's tunables, all sizes in picture pixels. The order
    // here is the order they are drawn in when several are on, whatever order they came on in: first what changes the
    // picture itself (mosaic), then what moves it (sway, shake, wave), then what lies over it (ghost, static, vignette), and
    // last the colours (tint), so a tint colours everything, the static and the dark edges too.
    filters: {
      // Bigger blocks, less detail (dazed, half-asleep, a poor memory): each block shows the colour at its middle.
      // block: the block's size. Still by nature.
      mosaic: { block: 4 },
      // The scene sways: each row slides sideways along a slow wave, and the wave drifts (drunk, dizzy, seasick).
      // amplitude: the furthest a row moves; rows: the wave's length in rows; ms: one full sway;
      // still: with reduce motion, the wave held at this phase (0 to 1), so the picture is still visibly off.
      sway: { amplitude: 3, rows: 48, ms: 4200, still: 0.25 },
      // A jolt of the whole picture, once (a blow, a fall, a door slammed, a quake): it shakes, less and less, and is still
      // again. amplitude: the furthest it moves; ms: how long it lasts; shakes: how many times it goes back and forth;
      // ease: 1 an even jolt; more, the most of it at once, then slowing down as it dies away (2 eases out).
      // Off with reduce motion (the story says what happened).
      shake: { amplitude: 4, ms: 450, shakes: 5, ease: 1 },
      // A ripple, once (relief, a breath, something soothing): the rows slide sideways on a short wave, as in sway but gentler,
      // that runs down the picture and dies away. amplitude: the furthest a row moves; rows: the wave's length in rows;
      // ms: how long it lasts; travel: how many waves run past in that time; rise: the share of it the wave takes to swell;
      // fade: how it dies away after that (1 evenly to nothing at the end; less, it stays fuller for longer). Off with reduce motion.
      wave: { amplitude: 2, rows: 40, ms: 2100, travel: 1, rise: 0.15, fade: 0.5 },
      // Seeing double (drunk, concussed, a ghost of yourself): a second copy of the picture, dx, dy off, drawn through a
      // checkerboard so it reads as see-through. Still by nature.
      ghost: { dx: 2, dy: 1 },
      // A bad signal (a haunted set, a failing camera, a fever): a few pixels flicker. share: how many of the pixels, 0 to 1;
      // ms: how long one sprinkle stays; colors: the palette numbers they flicker to; still: with reduce motion, the one
      // sprinkle shown (any whole number: which).
      static: { share: 0.006, ms: 90, colors: [7, 8, 15], still: 1 },
      // Darkness closing in from the edges, dithered (faint, tired, a narrow lamp, tunnel vision). from: how far out it
      // starts, to: where it is all dark (0 the middle, 1 the middle of an edge, 1.41 a corner). Still by nature.
      vignette: { from: 0.62, to: 1.18 },
      // The 16 colours swapped for another set (cold, poisoned, an old memory, washed out), each palette number for its
      // own colour here. Named: { "filter": "tint:cold" }. Still by nature.
      tint: {
        palettes: {
          cold:   ["#070A14", "#11173D", "#3D6562", "#48728A", "#3C2B3C", "#473864", "#575962", "#8C9AAE",
                   "#424E63", "#4D5B8B", "#8DB3AC", "#9EC4D3", "#7A718A", "#8C81B1", "#D4DECF", "#E6EEF7"],   // blue-grey
          poison: ["#120004", "#28041C", "#842B17", "#983332", "#600C0E", "#771026", "#9A2118", "#C7665C",
                   "#7E1E1F", "#942237", "#C57F5E", "#CF9382", "#BF3A36", "#CA4D5A", "#F5B287", "#FFC6AB"],   // red
          sepia:  ["#170D05", "#27181C", "#685724", "#77623B", "#512A15", "#61352C", "#794F25", "#AF906B",
                   "#644628", "#74513F", "#B2A672", "#C1B998", "#9E663E", "#AD7964", "#EAD8A8", "#F9EACE"],   // warm, old
          faint:  ["#6E6E6C", "#6E6EB8", "#6EBB6C", "#6EBBB8", "#BB6E6C", "#BB6EB8", "#BB946C", "#BBBBB8",
                   "#949492", "#9494DF", "#94E192", "#94E1DF", "#E19492", "#E194DF", "#E1E192", "#E1E1DF"]    // washed out
        }
      }
    },
    // Reactions (INTERFACE.md §6c): what the picture does when you are hurt or healed, whatever did it (and a light rattle when something locked refuses you, or any way you cannot go) (the engine counts them
    // in state.reactions; a world writes nothing). Each is one of the moments above, `filter`, with these tunables in place of
    // its own. The page background flashes with it (css/base.css; its colours and timings: css/tokens.css), and the picture's
    // part lasts longer than the flash, so it lingers after it. A death is a hurt: its jolt plays, then the ending's picture.
    // Off with reduce motion (the flash stays, softer).
    reactions: {
      // Hurt: a jolt that hits with the flash and slows as it dies away, past the flash's end.
      hurt: { filter: "shake", ms: 1000, shakes: 6, ease: 1.5 },
      // Healed: one calm ripple down the picture, long after the flash has gone.
      heal: { filter: "wave", ms: 2100 },
      // A locked thing refusing (OPEN, UNLOCK, PUSH, PULL, ENTER) or any way you cannot go (the engine counts it in state.reactions.locked): a
      // light, short rattle of the picture, no flash. Lighter and shorter than a hurt: a door that will not give, not a blow.
      locked: { filter: "shake", amplitude: 2, ms: 350, shakes: 4, ease: 1 }
    },
    // The old-CRT look (ART-DIRECTION.md §6.2; ui/crt.js draws it): one GPU pass over the finished picture and over the landing page's
    // thumbnails, on top of every effect above. Never changes the game. The debug panel's CRT section tries these live (and can
    // copy its values here). Strengths are 0 (off) to 1 (full) unless said; sizes are in the picture's own pixels unless said.
    crt: {
      on: true,                                    // the whole look; off, or with no WebGL, the plain picture shows
      scan: 0.2,                                   // scanlines: how dark every picture row gets at its darkest (a smooth wave, darkest at the row's lower quarter)
      mask: 0.06,                                  // RGB phosphor stripes, 1 CSS pixel each (R, G, B repeating across): how dark the other two colours are
      vignette: 0.24,                              // black at this opacity at the edge of the visible picture, clear inside 55% of the way out
      rgb: 0.4,                                    // colour fringing: red shifted left and blue right by this many picture pixels
      glow: 0.3,                                   // a soft blur of about 1.5 picture pixels, screen-blended over the picture at this strength
      flicker: 0.02,                               // a small random brightness change (up to this much, up or down) on each frame the scene draws; none on thumbnails nor with reduce motion
      contrast: 1.1,                               // the grade: 1 leaves the picture as it is
      saturation: 1.15,
      brightness: 1.05
    },
    // Sleep (INTERFACE.md §6c, "Sleep"; ui/scene.js plays it, ui/effects.js draws it, on the picture only): two black eyelids close
    // over the picture, the dark between them, and the lids open again to wake. One of three, by the sleep's kind (js/sleep.js: a
    // nap under 2 hours, a few hours under 6, until morning). All sizes in picture pixels, all times in ms unless said.
    sleep: {
      // The lids, each kind: `close` and `open` are steps [where the lids go (0 open … 1 shut), ms], one after another, each eased
      // (slow in, slow out); `dark`, how long the dark lasts at least. Until morning flutters: half shut, a breath, then shut;
      // waking, most of the way open, a breath, then open.
      nap:     { close: [[1, 1600]], dark: 2000, open: [[0, 1600]] },
      few:     { close: [[1, 2200]], dark: 4000, open: [[0, 2200]] },
      morning: { close: [[0.55, 1400], [0.45, 500], [1, 1600]], dark: 6000, open: [[0.7, 1500], [0.85, 500], [0, 2000]] },
      // The dark lasts at least until the dream or the vision has been told, and this much longer, to read it.
      afterText: 1500,
      // The lids' edge: `curve`, how much higher it sits at the sides than in the middle (a gentle arc); `soft`, half the width of
      // its dithered edge; `over`, how far past the middle each lid goes when shut, so they meet with no gap.
      lid: { curve: 6, soft: 3, over: 6 },
      // The dark is not quite black: `glowIn` and `glowOut`, how long it takes to come and to go (at the start and the end of the
      // dark, the lids shut). Colours are palette numbers (content/art.js, palette): the dark, its grey, and the rare warm speck.
      glowIn: 300, glowOut: 700,
      colors: { dark: 0, grey: 8, warm: 6 },
      // Specks: a few pixels, each glowing and fading slowly at its own pace. `lit` [min, max] seconds one glows for; `share`, how
      // many pixels are lit at a time (1 in 300); `warm`, the share of them that glow warm brown instead of grey.
      specks: { lit: [1.2, 2.4], share: 1 / 300, warm: 1 / 15 },
      // The afterimage: the room's brightest parts (its picture's luminance, blurred `blur` pixels each way, above `from` of its
      // brightest), dithered in grey at `strength`, fading with a time constant of `fade` seconds (gone in about 2.5 s); then a
      // darker patch where they were, where nothing glows: it comes in from `hole.at` seconds over `hole.rise`, and fades over
      // `hole.fade`.
      afterimage: { blur: 5, from: 0.5, strength: 0.38, fade: 1.4, hole: { at: 1.5, rise: 2, fade: 6 } },
      // One very faint wide band of grey, closing slowly in on the middle: it starts `from` out (1 the middle of an edge), moves in
      // `speed` a second, is `width` wide, as strong as `strength` at most, reached over `rise` seconds.
      band: { from: 1.15, speed: 0.07, width: 0.22, strength: 0.09, rise: 3 },
      // A vision's picture (a world's `dream`): it fades in from the dark and back out before waking, by the dither, over these.
      vision: { fadeIn: 1200, fadeOut: 1200 },
      // With reduce motion: a plain fade to black over `fade`, and back (a vision's picture shown still, in the dark).
      calm: { fade: 700 }
    }
  }
};
