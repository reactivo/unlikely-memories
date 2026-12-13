// "Testbed": a world that holds every mechanism the engine has, in a few rooms, in English. A tool, not a story: written by hand from
// the engine docs (BRIEF.md, ARCHITECTURE.md, MUSIC.md), short and plain, one example of each thing the engine accepts. New engine
// features go in here, and their checks run here (BUILDING.md §2); tests/coverage.test.js fails, naming what is missing, when this
// world doesn't use something the engine accepts. One change set, all or nothing; plain data, no shortcuts.
//
// The map: the start room (the intake, south of the hub, left through its turnstile), then a hub with a short way to each mechanism's
// room. Every room id starts with `tb-`.
//   hub: clinic (north: health, hurts and heals, death) > lab (east: USE, own verbs, travel, filters, the ending `lit`)
//        bar (east, an `in` way: conditions, things that come from someone, doses) > office (east: people, topics, questions, the ending `named`),
//          bedroom (south of the bar: sleep, dreams, visions, time)
//        intake (south: the start room) · yard (west: things that move) > lane (west: a follower's rooms, the clerk)
//        ways (up: every kind of exit, connect and disconnect) > annex, landing, chute, closet, pit, roof (the ending `fell`)
//        cellar (down: doors, locks, pairs, containers, bars) > vault (east), pantry (west), sump (south, behind locked iron bars)

import pictures, { endings, visions } from "./pictures.js?v=0.140.0";
import music, { rooms as roomMusic } from "./music.js?v=0.140.0";
import sprites from "./sprites.js?v=0.140.0";
import plan from "./plan.js?v=0.140.0";

// ---- The game bible ---------------------------------------------------------------------------------------------------------
export const bible = {
  title: "Testbed",
  blurb: "Every mechanism the game has, in a few rooms: for trying things and for the checks. Nothing here is a story; everything here works.",
  thumbnail: { picture: "tb-hub", x: 48 },
  synopsis: "You are a tester, and this is the test floor: a hub with a short way to each thing the game can do. Health and " +
    "hurts, drinks and conditions, sleep and dreams, a cat that follows and a watchman on his round, doors, locks and " +
    "containers, people and questions, a lever, a roof. Nothing here is a story. Everything here works.",
  tone: "Plain and short. Each room says what it is for and shows the one thing. No jokes that get in the way of the test.",
  start: "Monday, noon, in the intake room south of the hub.",
  opening: "An intake room south of the hub, left through its turnstile with the token from the dish: a handset (hints) and a test slip you carry; the intro says you are a tester, let in to try everything.",
  music: "slow dorian on a piano, in fours; a hum in the lab, a crowd in the bar, rain on the lane",
  rules: [
    "Each room is for one mechanism, and shows it once.",
    "Whatever the engine accepts is somewhere on this floor.",
    "Nothing here is a story, and nothing here is hidden.",
    "Every ending can be reached from the puzzles alone."
  ],
  characters: ["Dot, who keeps the bar", "Mrs Oduya, who keeps the book", "a cat, a watchman, a bird and a night clerk"],
  endings: ["lit: put the fuse in the lab's socket and pull the lever", "named: say whose name goes in the book",
    "fell: jump from the roof", "died: out of health"],
  chaos: 0
};

// Carried things get their sprites (sprites.js): the one shown when examined, and the one drawn on the floor.
const item = (id) => ({ sprite: sprites[id], ...(sprites[id + "_floor"] ? { floorSprite: sprites[id + "_floor"] } : {}) });
const hours = (a, b) => ({ "time.hour": { between: [a, b] } });

// ---- The ending pictures and the vision ---------------------------------------------------------------------------------------
const endingPictures = {
  lit: { alt: "Close up, a lever thrown over in a steel slot, a green light lit above it and a thick line of white sparks running away along a cable.", picture: endings.lit },
  named: { alt: "Close up, an open ledger on a wooden desk, a column of names in black ink and one name written last, a pen resting beside it.", picture: endings.named },
  fell: { alt: "From far above, a flat roof and a small dark figure at its edge, with the street a long way below, grey in the dusk.", picture: endings.fell },
  died: { alt: "Close up, a plate of short steel spikes on a white floor, a single red drop on the nearest one.", picture: endings.died }
};
const visionPictures = {
  hammock_dream: { alt: "A dream of the test floor from above: every room a lit square in a grid, a thin yellow line joining them, and one square, the hub, glowing white.", picture: visions.hammock_dream }
};

// ---- Rooms -----------------------------------------------------------------------------------------------------------------
const rooms = {
  // The start room (BRIEF.md §3): left only through the turnstile, which takes the token lying in plain sight. The hub is north.
  "tb-start": {
    name: "INTAKE",
    describe: [
      "A small white room with a light in the ceiling and nothing on the walls. This is where testers are let in.",
      "The only way out is the {turnstile|gate} in the north wall, to the hub. It has a slot for a token."
    ],
    exits: { n: { if: false, closed: "The turnstile will not turn. Its slot wants a token." } },
    scenery: [
      { words: ["wall", "walls", "floor", "ceiling"], name: "the walls", says: "White, clean, and the same on every side." },
      { words: ["light", "lamp"], name: "the light", says: "A flat white light with no source and no shadow." },
      { words: ["dish", "slot"], name: "the dish", says: "A tin dish on the floor, for tokens." }
    ],
    ambience: { lines: ["The light hums at one note.", "Somewhere behind the wall a switch is thrown, and thrown back."], every: [25, 60] },
    alt: "A small white room seen from the doorway: a flat light in the ceiling, bare walls, and a turnstile of steel bars at the far end.",
    overlayAlt: { handset: "A grey handset hangs on a hook by the turnstile.", token: "A brass token lies in a tin dish on the floor." }
  },
  "tb-hub": {
    name: "THE HUB",
    describe: [
      "A round room with a door in every wall. A {board} lists what is behind each: the clinic north, the {bar|bar_front} east, the intake south, the yard west.",
      "Iron stairs go up to the ways, and stone steps go down to the cellar."
    ],
    exits: { n: "way", e: { in: true }, s: "way", w: "way", u: "way", d: "way" },
    scenery: [
      { words: ["stairs", "staircase"], name: "the stairs", says: "Iron stairs, going up to a landing and a door.", leads: "u" },
      { words: ["steps", "step"], name: "the steps", says: "Stone steps, worn in the middle, going down into the cold.", leads: "d" },
      { words: ["doors", "door", "walls", "wall"], name: "the doors", says: "Six doors of the same plain grey. A name is painted over each." }
    ],
    ambience: { lines: ["Every door in the hub clicks once, in turn.", "A draught goes round the hub, trying each door."], every: [30, 70], chance: 0.6 },
    sleep: "Not in the hub: the doors would keep opening.",
    listen: "Six doors, breathing slowly.",
    smell: "Floor polish, and a little ozone.",
    alt: "A round room seen from the middle: a row of bright doors set in a curved wall, each with a painted shape over it, an iron stair going up on the left and stone steps going down on the right.",
    overlayAlt: { badge: "A brass badge lies on the floor by the board.", cat: "A grey cat walks beside you." }
  },

  // The clinic: health, hurts and heals, death. East of it, the lab.
  "tb-clinic": {
    name: "CLINIC",
    describe: [
      "A tiled room with a cot, a {cabinet} of steel and a {vent} in the wall. A square plate of short {spikes|spike} is set in the floor, with a sign that reads Not For Feet.",
      "The hub is south. The lab is east."
    ],
    exits: { n: false, s: "way", e: "way" },
    scenery: [
      { words: ["cot", "bed"], name: "the cot", says: "A narrow cot with a blanket folded square. Nobody has lain on it." },
      { words: ["sign", "plate"], name: "the sign", says: "Not For Feet, in red." },
      { words: ["tiles", "tile", "floor"], name: "the tiles", says: "White tiles, grouted in grey. They are cold." }
    ],
    ambience: { lines: ["The vent sighs.", "A drip falls on a tile, and is wiped up by nobody."], every: [30, 70] },
    alt: "A white tiled room: a steel cabinet on the right, a square vent high in the wall, a narrow cot at the back and a plate of short steel spikes set in the floor in front.",
    overlayAlt: { pill: "A small white pill lies on the cot." }
  },
  "tb-lab": {
    name: "LAB",
    describe: [
      "A bench room of cables, and you look south along it. A {lever} stands in a steel slot beside an open {socket}, a {dial} is set in the wall, and a {button} glows by the {door|lab_door} on your right. A {radio} hisses on a shelf.",
      "A hook hangs from the ceiling. The clinic is west."
    ],
    exits: { w: { out: true } },
    scenery: [
      { words: ["hook", "ceiling"], name: "the hook", id: "hook", says: "An iron hook in the ceiling, for something long.", },
      { words: ["cables", "cable", "bench", "shelf"], name: "the cables", says: "Black cables, taped to the bench and each other." }
    ],
    ambience: { lines: ["Something in the wall ticks, and settles.", "A cable warms, and cools."], every: [30, 70] },
    alt: "A low bench room full of black cables: a tall steel lever in a slot on the right, an open socket beside it, a round dial in the wall, a lit green button by the door at the far right and a small radio on a shelf.",
    overlayAlt: { wire: "A coil of wire lies on the bench." }
  },

  // The bar: conditions, and things that come from someone. East of it, the office.
  "tb-bar": {
    name: "THE BAR",
    describe: [
      "A long low bar with one stool. {Dot|dot} keeps it. {Stove|stove} glows in the corner, and an {ice|ice} trough sits by the door.",
      "The hub is west, the office east, and the bedroom south."
    ],
    exits: { w: "way", e: "way", s: "way" },
    scenery: [
      { words: ["bar", "counter", "stool"], name: "the bar", says: "A long plank on two barrels. One stool, which nobody uses." },
      { words: ["door"], name: "the door", says: "The door to the hub.", leads: "w" }
    ],
    ambience: { lines: ["The stove ticks as it cools and warms.", "A glass is set down, and picked up, and set down."], every: [25, 60], chance: 0.8 },
    sleep: "Not at the bar, with Dot looking at you.",
    alt: "A long low bar in warm light: a wooden counter across the middle with a barmaid behind it, a red-hot stove in the corner and a trough of white ice by the door on the right.",
    overlayAlt: { cracker: "A dry square cracker lies on the counter.", coin: "A coin lies on the counter.", chips: "Three red chips lie in a row on the counter.", green: "A tall green glass stands on the counter." }
  },
  "tb-office": {
    name: "OFFICE",
    describe: [
      "A small office with a high {desk}. {Mrs Oduya|oduya} sits behind it with a {ledger}, and does not look up.",
      "A day of the week sits in a frame on the wall. The bar is west, and a door north says Archive."
    ],
    exits: { w: "way", n: true },
    scenery: [
      { words: ["frame", "wall"], name: "the frame", says: "A frame with one word in it, and a thin line of dust along the top." }
    ],
    sleep: "Not in the office. Mrs Oduya would write it down.",
    alt: "A small office: a tall wooden desk across the room, a woman in a grey cardigan behind it with a thick open book in front of her, and a small frame on the wall.",
    overlayAlt: {}
  },

  // The bedroom, south of the bar: sleep, dreams, visions, time.
  "tb-bedroom": {
    name: "BEDROOM",
    describe: [
      "A dim room with a {bunk} against one wall and a {hammock} slung across the other. A {lamp} burns on a table, and a {clock} ticks over it. A {Keeper's coat|keepcoat} hangs on a nail, and a {man in the hat|hatman} waits by the door.",
      "The bar is north. A glass door east opens onto a balcony, by day."
    ],
    exits: { n: "way", e: true },
    scenery: [{ words: ["table"], name: "the table", says: "A small table with room for a lamp and not much else." },
      { words: ["door", "glass"], name: "the balcony door", says: "A glass door onto the balcony, east. It is bolted at night.", leads: "e" }],
    ambience: { lines: ["The clock ticks, and ticks, and has an idea.", "The hammock sways, as if someone had just got out."], every: [30, 70] },
    waitFor: { time: "next 07:00", says: "You lie on the bunk, awake, until it is morning.", if: [hours(22, 7)] },
    dream: { says: "You dream of an empty floor, with a light on, and one door open." },
    alt: "A dim room: a low bunk on the left, a hammock slung across the back, a small table in the middle with a yellow lamp on it and a round clock on the wall above.",
    overlayAlt: {}
  },

  // The balcony, east of the bedroom and south of the office: a way a rule answers by the hour (the bedroom's door east, an exit `true`:
  // open by day, bolted at night), and a way that is there only at night (the office's rope ladder, put up and taken down by the hour).
  "tb-balcony": {
    name: "BALCONY",
    describe: [
      "A narrow balcony with an iron railing, over roofs and a long way down.",
      "The bedroom is west. At night a rope ladder comes down here from the office window, north, and goes up again at eleven."
    ],
    exits: { w: "way" },
    scenery: [{ words: ["railing", "rail", "iron"], name: "the railing", says: "Cold iron, waist high, painted many times." },
      { words: ["roofs", "roof", "chimneys"], name: "the roofs", says: "Slate and chimneys, all the way to the edge of the floor." }],
    alt: "A narrow balcony at night: an iron railing across the lower third in pale green, dark roofs and chimneys beyond it, and a sky of deep blue over them.",
    overlayAlt: {}
  },

  // The yard and the lane: things that move.
  "tb-yard": {
    name: "THE YARD",
    describe: [
      "A bare yard of beaten earth, with a {bench} against the wall and a small gate to the lane. The sky is low and the light is flat.",
      "The hub is east. The lane is west, and a gap in the wall leads north round to it.",
      "A plank {door|shed_door} in the south wall leads into a shed."
    ],
    exits: { e: "way", w: "way", n: true, s: { in: true } },
    scenery: [
      { words: ["gate"], name: "the gate", says: "A small iron gate, standing open.", leads: "w" },
      { words: ["wall", "earth", "sky"], name: "the wall", says: "A brick wall, with nothing on it." },
      { words: ["gap"], name: "the gap", says: "A gap in the wall, just wide enough, going round to the lane.", leads: "n" }
    ],
    ambience: { lines: ["A gust crosses the yard, and goes.", "Dust turns over by the bench."], every: [30, 70] },
    alt: "A bare yard of beaten brown earth under a low grey sky, with a wooden bench against a brick wall on the left and an open iron gate at the far right.",
    overlayAlt: { cat: "A grey cat sits on the earth.", watchman: "A watchman in a long coat stands by the wall.", bird: "A small bird hops along the wall." }
  },
  "tb-lane": {
    name: "THE LANE",
    describe: [
      "A narrow lane between blank walls, with a lit window at the end. It is quiet.",
      "The yard is east."
    ],
    exits: { e: "way" },
    scenery: [{ words: ["walls", "wall", "lane"], name: "the walls", says: "Blank brick on both sides, scraped clean." }],
    ambience: { lines: ["The window light flickers, and holds.", "Something small scrapes along the wall."], every: [30, 60], if: [hours(20, 6)] },
    waitFor: { time: "next 20:00", says: "You wait in the lane, and the light behind the window goes up a little.", if: [hours(6, 20)] },
    sleep: "Not in the lane, with a window watching.",
    alt: "A narrow lane between two blank brick walls, going away to a lit yellow window at the far end, with a cobbled floor.",
    overlayAlt: { cat: "A grey cat sits on the cobbles.", watchman: "A watchman in a long coat walks the lane.", bird: "A small bird sits on a wall.", clerk: "A night clerk in a green visor stands under the window." }
  },

  // The plan's example (BRIEF.md §2): a shed south of the yard, entered by IN and left by OUT, a store behind it, the attic a floor up.
  "tb-shed": {
    name: "THE SHED",
    describe: [
      "A small plank shed, with a workbench along one wall. A steep flight of {steps|shed_steps} goes up into the roof.",
      "The yard is north, through the {door|shed_door}. The store is south."
    ],
    exits: { n: "way", s: "way", u: "way" },
    scenery: [{ words: ["workbench", "bench", "wall"], name: "the workbench", says: "A plain workbench, bare." }],
    alt: "The inside of a small plank shed, with a workbench along the wall and a steep flight of steps going up into the roof.",
    overlayAlt: {}
  },
  "tb-store": {
    name: "THE STORE",
    describe: [
      "A narrow store behind the shed, bare but for dust. The shed is north."
    ],
    exits: { n: "way" },
    alt: "A narrow bare store with plank walls and a dusty floor.",
    overlayAlt: { till: "A brass till sits against the wall, by the door.", beetle: "A fat black beetle sits in the dust." }
  },
  "tb-attic": {
    name: "THE ATTIC",
    describe: [
      "The attic, directly over the shed: bare rafters and a square of light. The shed is down."
    ],
    exits: { d: "way" },
    alt: "A low attic under bare rafters, a square of light on the boards.",
    overlayAlt: {}
  },

  // The ways: every kind of exit.
  "tb-ways": {
    name: "THE WAYS",
    describe: [
      "A landing with an exit of a different kind on each side. A big iron {wheel} is set in the wall, and a {ladder} goes up.",
      "North is the annex, behind a guard. East is the landing, and west the chute. The hub is down."
    ],
    exits: {
      n: { requires: "pass", spends: true, lacking: "The guard looks at your empty hands and does not move." },
      e: { if: hours(8, 20), closed: "The shutter is down. A sign says eight." },
      w: "way",
      u: "way",
      d: "way"
    },
    scenery: [
      { words: ["guard"], name: "the guard", says: "A guard in grey stands in the north doorway, with a hand out." },
      { words: ["shutter", "sign"], name: "the shutter", says: "A steel shutter, with a sign: Open From Eight To Eight." },
      { words: ["chute", "hole"], name: "the chute", says: "A round chute in the west wall, going down and away.", leads: "w" }
    ],
    ambience: { lines: ["The wheel ticks over by itself, once.", "The guard shifts his weight, and keeps his hand out."], every: [30, 70] },
    sleep: "Not on the landing: the guard would step over you.",
    alt: "A bare landing with an iron wheel set in the back wall, a steel shutter on the right, a round chute on the left, a guard in grey in the doorway at the back and a ladder going up.",
    overlayAlt: { pass: "A white pass lies on the floor." }
  },
  "tb-annex": {
    name: "ANNEX",
    describe: [
      "A narrow annex lined with shelves. A brass hook hangs from the ceiling over the middle of the room.",
      "The ways are south."
    ],
    exits: { s: "way" },
    scenery: [
      { words: ["hook"], name: "the hook", id: "annex_hook", says: "A brass hook in the ceiling, over the middle of the room." },
      { words: ["shelves", "shelf"], name: "the shelves", says: "Empty shelves, dusted." }
    ],
    alt: "A long narrow room lined with empty shelves, seen end on, with a brass hook in the ceiling and a long wooden pole lying along the floor.",
    overlayAlt: {}
  },
  "tb-landing": {
    name: "LANDING",
    describe: [
      "A short landing with a rail. A flight of {stairs|landing_stairs} goes up.",
      "The ways are west."
    ],
    exits: { w: "way", u: true },
    scenery: [{ words: ["rail", "landing"], name: "the rail", says: "A steel rail, cold." }],
    alt: "A short landing with a steel rail across the front and a narrow flight of stairs going up the back wall into the dark.",
    overlayAlt: {}
  },
  "tb-chute": {
    name: "THE CHUTE",
    describe: [
      "A round steel tube, tilted. There is a handle on the east side that no longer turns.",
      "It goes on down to the yard."
    ],
    exits: { e: { if: false, closed: "The way back has no handle on this side." }, d: { oneWay: true } },
    scenery: [{ words: ["tube", "handle", "steel"], name: "the tube", says: "Polished steel, with a smooth slope down." }],
    alt: "The inside of a round steel tube, tilted, looking down it to a small bright circle of beaten earth.",
    overlayAlt: {}
  },
  "tb-closet": {
    name: "CLOSET",
    placeholder: "A cupboard with nothing in it yet, and its {door|closet_door} back out.",
    exits: { n: { oneWay: true, out: true } },
    alt: "The inside of a cupboard: bare boards and a thin line of light under the door.",
    overlayAlt: { caddy: "A tea caddy sits on the floor." }
  },
  "tb-pit": {
    name: "THE PIT",
    describe: [
      "A square hole in the floor of the ways, dug by a wheel. It is dry, and lit from above."
    ],
    exits: {},
    scenery: [{ words: ["hole", "pit", "floor"], name: "the pit", says: "Dry earth, and a smell of coins." }],
    alt: "A square pit seen from its floor, with straight earth walls and a bright square of light high above.",
    overlayAlt: {}
  },
  "tb-roof": {
    name: "THE ROOF",
    describe: [
      "A flat roof with a low parapet, and the whole floor spread out far below. The wind is steady.",
      "The edge is near. The ways are down."
    ],
    exits: { d: "way" },
    scenery: [
      { words: ["edge", "parapet", "drop"], name: "the edge", says: "A low parapet, and then nothing for a long way." },
      { words: ["wind"], name: "the wind", says: "Steady, from the west, with no weather in it." }
    ],
    ambience: { lines: ["The wind leans on you, politely.", "Far below, a door opens and closes."], every: [25, 60] },
    sleep: "Not on the roof, at the edge.",
    alt: "A flat grey roof in a thin evening light, with a low parapet along the front and the grid of the test floor laid out far below like a plan.",
    overlayAlt: {}
  },

  // The cellar: doors, locks, pairs, containers.
  "tb-cellar": {
    name: "THE CELLAR",
    describe: [
      "A low stone cellar with three doors. The {vault door|vault_door} is east, and the {pantry door|cellar_door} west. A {chest} stands by the wall, a {box} on a shelf, and a {bin} under it. A {boat} sits on blocks.",
      "The hub is up. An arch north leads to the sound of water, and low {iron bars|bars} close a gap in the corner, south."
    ],
    exits: { u: "way", n: "way", e: "way", w: "way", s: "way" },
    scenery: [{ words: ["blocks", "wall", "shelf", "stone"], name: "the wall", says: "Dressed stone, damp to the touch." }],
    ambience: { lines: ["Water drips somewhere, and counts.", "The boat creaks on its blocks, going nowhere."], every: [25, 60] },
    sleep: "Not in the cellar: it is far too damp.",
    alt: "A low stone cellar with a round vault door of steel in the right wall, a small wooden door on the left, a big dark chest by the back wall and a small boat on blocks in the middle.",
    overlayAlt: {}
  },
  // The falls: a picture that moves (a scrolling waterfall, glints that flicker each on their own, a torch, a pennant and a ripple).
  "tb-falls": {
    name: "THE FALLS",
    describe: [
      "A wet cave with a waterfall pouring down the back wall into a wide black pool. A torch burns in a bracket on the left, and a pennant hangs from a pole on the right.",
      "The cellar is south."
    ],
    exits: { s: "way" },
    scenery: [
      { words: ["waterfall", "water", "fall", "falls"], name: "the waterfall", says: "Water, all of it going the same way." },
      { words: ["pool", "glints"], name: "the pool", says: "Black and wide, with small lights that come and go on it." },
      { words: ["torch", "bracket", "flame"], name: "the torch", says: "A torch, burning low and uneven." },
      { words: ["pennant", "pole", "flag"], name: "the pennant", says: "A red pennant on a grey pole, moving though there is no wind." }
    ],
    ambience: { lines: ["The waterfall goes on, the same noise in a new order.", "The torch gutters, and recovers."], every: [25, 60] },
    sleep: "Not by the water: the noise would get into the dream.",
    alt: "A wet stone cave with a tall waterfall pouring down the middle of the back wall into a wide dark pool, small lights glinting on the water, a torch in a bracket on the left wall and a red pennant on a pole on the right.",
    overlayAlt: {}
  },
  "tb-vault": {
    name: "THE VAULT",
    describe: [
      "A small steel room, empty and bright.",
      "The cellar is west."
    ],
    exits: { w: "way" },
    // The vault's door, from inside, is only scenery (the door itself, a thing that locks, is the cellar's): a key you hold is never offered for it here.
    scenery: [{ words: ["room", "steel", "walls"], name: "the walls", says: "Steel on every side, brushed." },
      { words: ["door"], name: "the door", says: "The round vault door, open, and the cellar beyond it, west.", leads: "w" }],
    alt: "A small bright room of brushed steel with a round open door at the left, a smooth floor, and nothing on the walls.",
    overlayAlt: { tin: "A dented tin sits on the floor." }
  },
  // The sump: behind the cellar's locked iron bars, a way that is not a door.
  "tb-sump": {
    name: "THE SUMP",
    describe: [
      "A low stone sump where the cellar's water drains, black and still. A rusted ladder goes nowhere in the corner.",
      "The cellar is north, through the bars."
    ],
    exits: { n: "way" },
    scenery: [{ words: ["water", "sump", "ladder"], name: "the sump", says: "Black water, very still, and a ladder with no top." }],
    sleep: "Not in the sump: the water would find you.",
    alt: "A low stone sump with a pool of black water and a rusted ladder in the corner.",
    overlayAlt: {}
  },
  "tb-pantry": {
    name: "THE PANTRY",
    describe: [
      "A narrow pantry of wooden shelves, lit by a slit in the wall. A {jar} sits among cobwebs, beside two flour {sacks}, an iron {strongbox}, a tin bread {bin|breadbin} and a flat key {case}.",
      "The cellar is east."
    ],
    exits: { e: "way" },
    scenery: [{ words: ["shelves", "shelf", "cobwebs", "cobweb", "slit"], name: "the shelves", says: "Wooden shelves, hung with old webs." }],
    alt: "A narrow pantry of dark wooden shelves with a slit of white light in the back wall, and a small glass jar on the middle shelf.",
    overlayAlt: { spoon: "A wooden spoon lies on the upper shelf." }
  }
};

// ---- Objects ---------------------------------------------------------------------------------------------------------------
const objects = {
  // The start room: the hints thing, the way out, and the token that opens it (BRIEF.md §3); and the slip, an ordinary thing you carry
  // from the start (a world may start you carrying something, as any thing: the engine does nothing special with it).
  handset: { at: "tb-start", portable: true, material: "stone", name: "Handset", note: "A voice, waiting.",
    words: { nouns: ["handset", "phone"], adj: ["grey"] }, ...item("handset"),
    here: "A {handset} hangs on a hook by the turnstile, crackling to itself.",
    examine: "A grey handset on a curly cord. Listen to it, and it tells you what to try." },
  slip: { at: "player", portable: true, material: "paper", name: "Slip", note: "Your test slip.",
    words: { nouns: ["slip", "sheet"], adj: ["test", "white"] }, ...item("slip"),
    examine: "A white slip with a box for each room of the floor. None of them is ticked yet." },
  gate: { at: "tb-start", door: "n", material: "metal", name: "Turnstile", note: "To the hub.",
    words: { nouns: ["turnstile", "gate"], adj: ["steel"] },
    examine: "A turnstile of three steel bars, with a slot for a token. It turns one way." },
  token: { at: "tb-start", portable: true, material: "metal", name: "Token", note: "For the turnstile.",
    words: { nouns: ["token"], adj: ["brass"] }, sprite: sprites.coin, floorSprite: sprites.coin_floor,
    here: "A brass {token} lies in a tin dish by the turnstile.",
    examine: "A brass token, stamped: One Tester." },

  // The hub
  bar_front: { at: "tb-hub", leads: "e", material: "wood", name: "Bar", note: "East, the way in.",
    words: { nouns: ["bar"], adj: [] },
    examine: "The bar's door, east, with a glass painted over it. Behind it, a long low room and a stove." },
  board: { at: "tb-hub", name: "Board", note: "What is where.",
    words: { nouns: ["board"], adj: ["notice"] },
    examine: "A board with six lines: Clinic, Bar, Intake, Yard, Ways, Cellar. A seventh line has been rubbed out.",
    read: "$board.examine" },
  badge: { at: "tb-hub", portable: true, droppable: false, material: "metal", name: "Badge", note: "Tester, first class.",
    words: { nouns: ["badge"], adj: ["brass", "tester"] }, ...item("badge"),
    here: "A brass {badge} lies on the floor by the board.", lies: "The badge lies where you left it, if you did.",
    drop: "You will want to keep the badge. It says who you are.",
    examine: "A brass badge: Tester, First Class." },

  parrot: { at: "tb-hub", name: "Parrot", note: "Answers to every verb.",
    words: { nouns: ["parrot", "bird"], adj: ["green", "grey"] },
    here: "A {parrot} sits on the rail of the board, answering to everything.",
    examine: "A parrot with a line for every verb a thing can answer to. Try them on it.",
    search: "The parrot lets you look through its feathers. There is nothing in them.",
    taste: "It tastes of seed.",
    take: "It will not be taken. It has a perch.",
    put: "There is no room on the parrot for anything.",
    show: "The parrot looks at it, and looks away.",
    throw: "You would not.",
    wear: "It is not that kind of parrot.",
    remove: "There is nothing on the parrot to remove.",
    close: "Nothing on the parrot opens or closes.",
    unlock: "The parrot has no lock.",
    push: "The parrot walks off the end of your finger, and back on.",
    pull: "It holds the perch tighter.",
    turn: "The parrot turns its head all the way round, and then back.",
    move: "It moves itself, thank you.",
    switch_on: "The parrot is already on.",
    switch_off: "The parrot cannot be switched off.",
    attack: "The parrot bites first.",
    knock: "The parrot knocks back, with its beak.",
    exit: "The parrot is not a place.",
    climb: "You climb nothing; the parrot climbs your sleeve.",
    jump: "The parrot jumps, and you do not.",
    sit: "The parrot has no room for you.",
    lie: "Not on the parrot.",
    stand: "The parrot stands. You may stand too.",
    wake: "The parrot was never asleep.",
    wait: "The parrot waits with you.",
    ask: "The parrot asks you the same thing back.",
    say: "The parrot says it back, a little wrong.",
    shout: "The parrot shouts louder.",
    sing: "The parrot joins in, on the wrong note.",
    wave: "The parrot waves a wing.",
    kiss: "The parrot lets you.",
    think: "The parrot thinks about seed.",
    pray: "The parrot bows its head, and eats something." },

  // The clinic: health
  spike: { at: "tb-clinic", name: "Spikes", note: "Not for feet.",
    words: { nouns: ["spikes", "spike"], adj: ["steel", "short"], pl: true },
    examine: "A square plate of short steel spikes, set in the floor. A little rust, and a little of something darker.",
    touch: "You put a fingertip to the spikes, and they put one back." },
  cabinet: { at: "tb-clinic", name: "Cabinet", note: "Steel, and loud.", material: "metal",
    words: { nouns: ["cabinet"], adj: ["steel"] },
    examine: "A steel cabinet with a flat top. It rings when it is struck." },
  vent: { at: "tb-clinic", name: "Vent", note: "Clean air.",
    words: { nouns: ["vent"], adj: ["wall"] },
    examine: "A square vent high in the wall. The air from it is clear and cool." },
  pill: { at: "tb-clinic", portable: true, material: "soft", name: "Pill", note: "White, and bitter.",
    consumable: true, heals: 1, stops: "poisoned", eat: "It is bitter, and then it is not.",
    words: { nouns: ["pill", "tablet"], adj: ["white", "small"] }, ...item("pill"),
    here: "A small white {pill} lies on the cot.",
    examine: "A small white pill. A label on the cot says it cures poison." },

  // The lab
  lever: { at: "tb-lab", name: "Lever", note: "In a steel slot.", use: "pull",
    words: { nouns: ["lever", "handle"], adj: ["steel", "tall"] },
    examine: "A tall steel lever, set in a slot. Above it a green lamp is dark." },
  socket: { at: "tb-lab", container: true, open: "always", name: "Socket", note: "Open, and empty.", material: "metal",
    words: { nouns: ["socket"], adj: ["open", "steel"] },
    examine: "An open socket the size of a fist, with two brass contacts." },
  dial: { at: "tb-lab", name: "Dial", note: "Set to nothing.",
    words: { nouns: ["dial"], adj: ["round"] },
    examine: "A round dial with six marks. It turns by itself when you ask, and the picture changes." },
  lab_door: { at: "tb-lab", door: "w", material: "wood", name: "Lab door", note: "Back to the clinic.",
    words: { nouns: ["door"], adj: ["lab"] },
    examine: "A plain door, the way out to the clinic." },
  button: { at: "tb-lab", name: "Button", note: "Green, and lit.",
    words: { nouns: ["button"], adj: ["green", "lit"] },
    examine: "A green button in the wall, lit from inside. A card says it goes to the landing." },
  radio: { at: "tb-lab", name: "Radio", note: "Between stations.",
    words: { nouns: ["radio"], adj: ["small"] },
    examine: "A small radio between stations, hissing.", listen: "Hiss, and under it, one word." },

  wire: { at: null, portable: true, material: "soft", name: "Wire", note: "A coil of it.",
    words: { nouns: ["wire", "coil"], adj: ["copper"] }, ...item("wire"),
    here: "A coil of copper {wire} lies on the bench.",
    examine: "A coil of copper wire, still warm from the radio." },

  // The bar
  dot: { at: "tb-bar", name: "Dot", note: "Keeps the bar.",
    words: { nouns: ["dot", "barmaid"], adj: [], g: "f", proper: true },
    examine: "A tall woman in a white apron, drying a glass that is already dry.",
    talk: "\"What will it be?\" says Dot. \"Beer, tea, a bun, or a key, if you have the coin.\"",
    give: "\"Not mine,\" says Dot, and hands it back.",
    topics: {
      menu: { open: true, label: "the menu", words: ["menu", "drinks", "food", "beer", "tea", "bun"], says: "\"Beer, three a day, and the third goes to your head. Tea, one a day. A bun, between six and ten. A key, for a coin.\"" },
      coin: { about: "coin", label: "the coin", words: ["coin", "money", "pay"], says: "\"The coin on the counter. It is not mine, and it is not yours, and it is exactly the price of a key.\"" },
      matchbook: { open: true, label: "the matchbook", words: ["matchbook", "matches"], says: "\"Matches, one card of them,\" says Dot. \"Not for the stove.\"" },
      chest_key: { open: true, label: "the key", words: ["key"], says: "\"A key is a coin,\" says Dot. \"Nothing less.\"" },
      default: "\"Can't help you with that,\" says Dot, and polishes the glass."
    } },
  beer: { at: null, from: "dot", times: 3, material: "glass", name: "Beer", note: "Cold, in a glass.",
    brought: ["Dot pulls a {beer} and slides it over.", "Dot pulls another {beer}.", "Dot pulls a third {beer}, and looks at you for a moment."],
    already: "\"Drink that one first,\" says Dot.", again: "\"No more beer,\" says Dot. \"Three is the limit.\"",
    consumable: true, starts: "drunk", drink: ["Cold and plain.", "Cold and plain, and a little warmer.", "It goes straight to your knees."],
    words: { nouns: ["beer", "glass"], adj: ["cold"] },
    examine: "A glass of beer, cold, with a very small head." },
  tea: { at: null, from: "dot", daily: true, times: 1, material: "stone", name: "Tea", note: "Hot, in a mug.",
    brought: "Dot sets down a mug of {tea}.", already: "\"That one is still hot,\" says Dot.", again: "\"One a day,\" says Dot. \"Come back tomorrow.\"",
    consumable: true, heals: 1, stops: "drunk", drink: "It is exactly as strong as you like it.",
    words: { nouns: ["tea", "mug"], adj: ["hot"] },
    examine: "A mug of hot tea, the colour of a table." },
  bun: { at: null, from: "dot", if: [hours(6, 22)], material: "soft", name: "Bun", note: "Warm, with a split.",
    brought: "Dot puts a {bun} on the counter.", again: "\"The ovens are cold,\" says Dot. \"Between six and ten.\"",
    consumable: true, heals: 1, eat: "It is warm, and it is gone.",
    words: { nouns: ["bun", "roll"], adj: ["warm"] },
    examine: "A warm bun with a split down the middle." },
  chest_key: { at: null, from: "dot", requires: "coin", spends: true, lacking: "\"A key is a coin,\" says Dot, and waits.", material: "metal",
    name: "Chest key", note: "Small, for the chest.", portable: true,
    brought: "Dot takes the coin, and gives you a small {key|chest_key}.", again: "\"One key,\" says Dot. \"I have only the one.\"",
    words: { nouns: ["key"], adj: ["chest", "small", "tin"] }, ...item("chest_key"),
    examine: "A small key on a loop of wire, tagged: Chest." },
  coin: { at: "tb-bar", portable: true, material: "metal", name: "Coin", note: "Exactly one.",
    words: { nouns: ["coin"], adj: ["copper"] }, ...item("coin"),
    here: "A copper {coin} lies by the glass.", lies: "A copper coin lies where it was put down.",
    examine: "A copper coin, worn smooth on one side." },
  // Several things that are one price (`remains`): three chips pay for three bags of peanuts, one at a time; the words say how many are left.
  peanuts: { at: null, from: "dot", requires: "chips", spends: true, times: 3, material: "soft", name: "Peanuts", note: "A paper bag of them.",
    lacking: "\"Peanuts are a chip,\" says Dot, and waits.", brought: ["Dot takes a chip, and shakes out a bag of {peanuts}.", "Dot takes another chip, and another bag of {peanuts}.", "Dot takes the last chip, and the last bag of {peanuts}."],
    already: "\"Eat those first,\" says Dot.", again: "\"No more peanuts,\" says Dot. \"Three bags, three chips.\"",
    consumable: true, heals: 1, eat: "Salt, and a little shell.", words: { nouns: ["peanuts", "bag"], adj: ["paper", "salted"], pl: true },
    examine: "A small paper bag of salted peanuts." },
  chips: { at: "tb-bar", portable: true, material: "stone", name: "Three chips", note: "Three, for three bags.", remains: "chips_2",
    words: { nouns: ["chips", "chip", "counters"], adj: ["three", "red"], pl: true }, ...item("coin"),
    here: "Three red {chips} lie in a row by the glass.", lies: "Three red chips lie where they were put down.",
    examine: "Three red gaming chips, each marked with a P." },
  chips_2: { at: null, portable: true, material: "stone", name: "Two chips", note: "Two left.", remains: "chip_1",
    words: { nouns: ["chips", "chip", "counters"], adj: ["two", "red"], pl: true }, ...item("coin"),
    lies: "Two red chips lie where they were put down.", examine: "Two red gaming chips, each marked with a P." },
  chip_1: { at: null, portable: true, material: "stone", name: "Chip", note: "The last one.",
    words: { nouns: ["chip", "counter"], adj: ["last", "red"] }, ...item("coin"),
    lies: "A red chip lies where it was put down.", examine: "A red gaming chip, marked with a P." },
  // Never lost (what a puzzle still needs is never lost for good, and a puzzle's gift is had only by its puzzle): the coffee comes once from Dot and the
  // puzzle check_coffee needs it, so it is brought again however often it is drunk; the cracker has no source, so while test_cracker needs it, it is not eaten;
  // the mint is a puzzle's gift (ring_cord) that also has a source, which does not give it before that puzzle.
  coffee: { at: null, from: "dot", material: "stone", name: "Coffee", note: "Black, in a mug.",
    brought: "Dot fills a mug with {coffee}.", already: "\"Finish that one first,\" says Dot.", again: "\"The pot is dry,\" says Dot.",
    consumable: true, heals: 1, drink: "Black, and bitter, and gone.",
    words: { nouns: ["coffee"], adj: ["black"] },
    examine: "A mug of black coffee." },
  cracker: { at: "tb-bar", portable: true, material: "soft", name: "Cracker", note: "Dry, and square.",
    consumable: true, heals: 1, eat: "It is dry, and then it is crumbs.",
    words: { nouns: ["cracker"], adj: ["dry", "square"] }, ...item("coin"),
    here: "A dry {cracker} lies on the counter.",
    examine: "A dry square cracker, and it rattles a little." },
  mint: { at: null, from: "dot", portable: true, material: "soft", name: "Mint", note: "A white sweet.",
    brought: "Dot slides a {mint} across the counter.", again: "\"That was the last mint,\" says Dot.",
    consumable: true, heals: 1, eat: "Cool, and sweet, and gone.",
    words: { nouns: ["mint"], adj: ["white"] }, ...item("coin"),
    examine: "A small white mint." },
  // Screen and sources (Diego, 12 December 2026): a free thing a person hands over when asked about it (the matchbook: its topic says its line and it
  // comes), one with no topic of Dot's (the napkin: offered as asking for it), a thing that is a source (the cask: its cider is taken from it, never ordered),
  // and two lines of story text that start badly (the cask's, with a proper name's bare mark; the shelf's, with a space and a mark).
  matchbook: { at: null, from: "dot", portable: true, material: "soft", name: "Matchbook", note: "A few matches in a card.",
    words: { nouns: ["matchbook", "matches"], adj: ["paper"] }, ...item("coin"),
    lies: "A matchbook lies where it was put down.", examine: "A paper matchbook, with three matches left." },
  napkin: { at: null, from: "dot", portable: true, material: "soft", name: "Napkin", note: "Thin, and folded.",
    words: { nouns: ["napkin"], adj: ["paper"] }, ...item("coin"),
    lies: "A napkin lies where it was put down.", examine: "A thin paper napkin, folded in four." },
  cask: { at: "tb-bar", name: "Cask", note: "Cider, from the tap.",
    words: { nouns: ["cask", "barrel"], adj: [] },
    here: " {dot} keeps the mugs by the {cask}, in the corner.",
    examine: "A squat oak cask on a stand, with a brass tap." },
  cider: { at: null, from: "cask", portable: true, material: "glass", name: "Cider", note: "A glass of it.",
    words: { nouns: ["cider"], adj: ["cold"] }, ...item("coin"),
    lies: "A glass of cider lies where it was put down.", examine: "A glass of cold, cloudy cider." },
  shelf: { at: "tb-bar", name: "Shelf", note: "Bottles, bowed.",
    words: { nouns: ["shelf"], adj: ["bottle"] },
    here: " {shelf} runs along the wall, bowed with bottles.",
    examine: "A long shelf of bottles, bowed in the middle." },
  cord: { at: "tb-bar", name: "Cord", note: "Red, by the door.",
    words: { nouns: ["cord"], adj: ["red"] },
    examine: "A red cord by the door, hung from a small brass bell." },
  green: { at: "tb-bar", portable: true, material: "glass", name: "Draught in a glass", note: "A tall green glass.",
    consumable: true, starts: "poisoned", drink: "It tastes of pennies, and then of nothing at all.",
    words: { nouns: ["draught", "glass"], adj: ["green", "tall"] }, ...item("green"),
    here: "A {draught in a glass|green}, tall and green, stands on the counter.",
    examine: "A tall glass of green liquid. A card says: Poison, for testing." },
  stove: { at: "tb-bar", name: "Stove", note: "Glowing, and warm.",
    words: { nouns: ["stove"], adj: ["red"] },
    examine: "A squat stove with its door open. It is the warmest thing on the floor." },
  ice: { at: "tb-bar", name: "Ice", note: "A trough of it.",
    words: { nouns: ["ice", "trough"], adj: ["white"] },
    examine: "A long trough of ice. It does not melt. Nobody has asked it to." },

  // The office
  oduya: { at: "tb-office", name: "Mrs Oduya", portrait: sprites.oduya_portrait, note: "Keeps the book.",
    words: { nouns: ["oduya", "mrs", "registrar"], adj: ["mrs"], g: "f", proper: true },
    examine: "A woman in a grey cardigan, writing in a ledger with a black {pen}. She has been writing since the floor opened.",
    talk: "\"Yes?\" says Mrs Oduya, without looking up.",
    actions: ["Give stamp to Mrs Oduya"],
    give: "\"Put it on the desk,\" says Mrs Oduya, and then, \"No. Take it back.\"",
    topics: {
      herself: { open: true, label: "herself", words: ["herself", "who", "registrar"], says: "\"I keep the book,\" says Mrs Oduya. \"Names go in it.\"" },
      ledger: { label: "the ledger", words: ["ledger", "book"], opens: ["debt"], says: "\"The book holds who owes what. It is not a long book, and it is not a short one.\"" },
      debt: { about: "debt", label: "who owes", words: ["debt", "owes", "owe", "owing"], opens: ["verdict"], says: "\"Somebody always owes,\" says Mrs Oduya. \"The book keeps the name until it is paid.\"" },
      verdict: { about: "verdict", label: "whose name", words: ["verdict", "name", "whose"], says: "\"Ask me properly.\"" },
      monday: { about: "monday", label: "Monday", words: ["monday", "day", "week"], says: "\"Mondays are a fact. I do not argue with facts.\"" },
      // Two topics that share a word, neither with a label written (the screen names them by their first word): `hours` lists "rules" among its words, `rules` is named "rules"; asking "rules" must ask `rules`.
      hours: { about: "tb-clinic", words: ["hours", "rules", "office"], says: "\"Nine to five,\" says Mrs Oduya. \"Not a minute either side.\"" },
      rules: { about: "tb-clinic", words: ["rules", "regulations"], says: "\"The rules are in the book,\" says Mrs Oduya. \"Not the other way round.\"" },
      pen: { about: "pen", label: "her pen", words: ["pen", "nib"], says: "\"It is a pen,\" says Mrs Oduya. \"It writes.\"" },
      default: "\"That is not in the book,\" says Mrs Oduya."
    } },
  // A thing someone holds that comes into view when she puts it down (the ask_pen rule): marked where the line names it.
  pen: { at: "oduya", portable: true, material: "metal", name: "Pen", note: "Mrs Oduya's.",
    words: { nouns: ["pen", "nib"], adj: ["black", "fountain"] }, ...item("pen"),
    examine: "A black fountain pen with a brass clip. The nib is still wet." },
  ledger: { at: "tb-office", name: "Ledger", note: "Who owes what.", opens: ["debt"],
    words: { nouns: ["ledger", "book"], adj: ["thick", "black"] },
    parts: [{ words: ["columns", "column", "page", "pages"], name: "the columns", says: "Names on the left, sums on the right, and nothing in the middle." }],
    examine: "A thick black ledger. Each page has two columns: a name, and what is owed. A day of the week is pressed flat between two pages.", read: "$ledger.examine" },
  monday: { at: "tb-office", unnoticed: true, name: "Monday", note: "The framed day.",
    words: { nouns: ["monday"], proper: true },
    examine: "The word in the frame is Monday." },
  // What is in reach is told (BRIEF.md §6): things on the desk, which is no container, are told with the room: the stamp by the stock line
  // ("On the desk: a {stamp}."), the card by its own `here`. The stamp's "Give stamp to Mrs Oduya" is offered only while it is in your hands,
  // never before it is taken nor after she has it (an offer names only what you hold). The drawer is locked with no line of its own: Open is
  // still offered, and says the stock line (the chest's lock has its own).
  desk: { at: "tb-office", name: "Desk", note: "High, and tidy.",
    words: { nouns: ["desk"], adj: ["high"] },
    examine: "A high desk, far too tidy. It has one drawer." },
  drawer: { at: "desk", container: true, open: false, locked: true, material: "wood", name: "Drawer", note: "Locked.",
    words: { nouns: ["drawer"], adj: ["desk"] },
    examine: "The desk's one drawer. It is locked, and there is no keyhole you can see." },
  stamp: { at: "desk", portable: true, material: "metal", name: "Stamp", note: "Rubber, and inked.", sprite: sprites.tin,
    words: { nouns: ["stamp"], adj: ["rubber"] },
    examine: "A rubber stamp, still wet. It says PAID." },
  card: { at: "desk", portable: true, material: "paper", name: "Card", note: "Propped up.", sprite: sprites.slip,
    words: { nouns: ["card"], adj: ["white"] },
    here: "A white {card} stands propped against the ledger.",
    examine: "A white card: Mrs Oduya will want the stamp." },
  poster: { at: "tb-office", name: "Poster", note: "Shows a coin.", img: "coin",
    words: { nouns: ["poster"], adj: ["small"] },
    examine: "A small poster of a coin, with the word Spend under it. Its picture is the coin's." },

  // The bedroom
  // A way that is there only at night (the changes ladder_down and ladder_up): the office's way south, onto the balcony, while it hangs.
  rope_ladder: { at: null, leads: "s", name: "Rope ladder", note: "Down to the balcony.",
    words: { nouns: ["ladder"], adj: ["rope"] },
    examine: "A rope ladder hooked over the office's back window, hanging down to the balcony south. It comes down at nine and goes up at eleven.",
    here: "A {rope ladder|rope_ladder} hangs from the back window, down to the balcony south." },
  bunk: { at: "tb-bedroom", enterable: "on", name: "Bunk", note: "To sleep on.",
    words: { nouns: ["bunk", "bed"], adj: ["low"] },
    enter: "You climb onto the bunk and lie down.",
    examine: "A low bunk with a grey blanket. A card on it says: Lie down to sleep until half past seven." },
  hammock: { at: "tb-bedroom", enterable: "in", name: "Hammock", note: "Has a dream in it.",
    dream: { says: "You are in a hammock over the test floor, and every room is lit, and each one has a door open.", picture: "hammock_dream", opens: "floor", once: true },
    words: { nouns: ["hammock"], adj: ["canvas"] },
    enter: "You get into the hammock, and it takes your weight with a sigh.",
    examine: "A canvas hammock slung from two hooks. Sleeping in it gives a dream, once." },
  lamp: { at: "tb-bedroom", name: "Lamp", note: "Yellow, and lit.",
    words: { nouns: ["lamp"], adj: ["yellow"] },
    examine: "A yellow lamp on the table. When it goes out, the edges of everything go dark." },
  // A thing's own name is always read for it, even with words the nouns lack ("Keeper's coat": a possessive) or a joining word in it
  // ("Man in the hat": the line is not split at "in"); js/parser.js, withWorld and wholeNames.
  keepcoat: { at: "tb-bedroom", name: "Keeper's coat", note: "Named by its owner.",
    words: { nouns: ["coat"], adj: ["wool"] },
    examine: "A heavy wool coat with brass buttons, the keeper's own." },
  hatman: { at: "tb-bedroom", name: "Man in the hat", note: "Named by where his hat is.",
    words: { nouns: ["man", "stranger"], adj: ["grey"], g: "m" },
    examine: "A man in a grey hat, pulled low.",
    talk: "\"Good evening,\" says the man in the hat.",
    give: "\"Kind of you,\" says the man in the hat, and hands it straight back." },
  clock: { at: "tb-bedroom", name: "Clock", note: "Moves time.",
    waitFor: { time: "next 12:00", says: "You watch the clock until it reads noon.", if: [{ "time.hour": { "!=": 12 } }] },
    actions: ["Wind clock"],
    words: { nouns: ["clock"], adj: ["round"] },
    examine: "A round clock with a winding key. It says [time]. Winding it moves the day on an hour." },

  // The yard and the lane: things that move
  cat: { at: "tb-yard", name: "Cat", note: "Wanders, and follows.",
    rounds: { rooms: ["tb-yard", "tb-lane"], every: [3, 5], random: true },
    places: [{ at: "player", if: [{ "cat.stroked": true }], within: ["tb-yard", "tb-lane", "tb-hub"] }],
    arrives: "The cat pads in.", leaves: "The cat slips out.",
    words: { nouns: ["cat"], adj: ["grey"] }, ...item("cat"),
    here: "A grey {cat} sits there, as if it had always been there.",
    examine: "A grey cat. It wanders the yard and the lane until it is stroked, and then it follows you through the hub, the yard and the lane. Shoo it, and it wanders again.",
    talk: "The cat looks at you, and then at something behind you." },
  watchman: { at: "tb-yard", name: "Watchman", note: "On his round.",
    rounds: { rooms: ["tb-yard", "tb-lane"], every: [4, 4] },
    words: { nouns: ["watchman", "guardsman"], adj: ["long"] }, figure: sprites.watchman_figure, portrait: sprites.watchman_portrait,   // (a figure and a portrait: no sprite)
    talk: "\"Round and round,\" says the watchman, and does not stop.",
    here: "A {watchman} walks his round.",
    examine: "A watchman in a long coat. He walks the yard and the lane, one step every four moves of yours." },
  bird: { at: "tb-lane", name: "Bird", note: "Moves on its own.",
    rounds: { rooms: ["tb-yard", "tb-lane"], every: { seconds: [30, 50] }, random: true },
    arrives: ["A bird flutters in."], leaves: ["The bird flutters off."],
    words: { nouns: ["bird", "sparrow"], adj: ["small", "brown"] }, ...item("bird"),
    here: "A small {bird} hops about.",
    examine: "A small brown bird. It moves on its own, every half minute or so, whether you are reading or not." },
  clerk: { at: "tb-lane", name: "Night clerk", note: "Only after eight.",
    places: [{ at: "tb-lane", if: [hours(20, 6)] }],
    arrives: "The night clerk comes on shift.", leaves: "The night clerk goes off shift.",
    words: { nouns: ["clerk"], adj: ["night", "green"] }, ...item("clerk"),
    here: "A night {clerk} stands under the window.",
    examine: "A clerk in a green visor. He is in the lane from eight at night until six in the morning." },
  bench: { at: "tb-yard", enterable: "on", name: "Bench", note: "To sit on.",
    words: { nouns: ["bench"], adj: ["wooden"] },
    here: "A wooden {bench} stands against the wall, where it has always stood.",   // (the yard's text marks it: told once, until a rule retells it: dusk_sky)
    enter: "You sit on the bench.",
    examine: "A wooden bench. You can sit on it, and the room says so." },

  // The ways
  pass: { at: "tb-ways", portable: true, material: "paper", name: "Pass", note: "For the guard.",
    words: { nouns: ["pass"], adj: ["white", "guard's"] }, ...item("pass"),
    here: "A white {pass} lies on the floor.",
    examine: "A white pass: \"Annex. One use.\"" },
  wheel: { at: "tb-ways", name: "Wheel", note: "Digs, and fills.",
    words: { nouns: ["wheel"], adj: ["iron", "big"] },
    examine: "A big iron wheel set in the wall. Turn it, and a way opens to a pit; turn it again, and the way shuts." },
  // Every way in or out is a thing (BRIEF.md §8, "Exits"): the closet's door is its way out (marked `out: true`); the bar (a place entered by its compass direction, marked `in: true`) the hub's way in, and the lab's door its
  // way out (marked `out: true`); the pit's steps and gap, moved in when the wheel digs the pit, its marked ways out and in.
  closet_door: { at: "tb-closet", door: "out", material: "wood", name: "Cupboard door", note: "Back out.",
    words: { nouns: ["door"], adj: ["cupboard"] },
    examine: "The cupboard's door, with a thin line of light under it." },
  pit_steps: { at: null, leads: "n", name: "Steps", note: "Back up to the ways.",
    words: { nouns: ["steps"], adj: ["earth"], pl: true },
    here: "Earth {steps|pit_steps} go up the north side, back to the ways.",
    examine: "Steps cut in the earth, going up to the ways." },
  pit_gap: { at: null, leads: "s", name: "Gap", note: "Into the closet.",
    words: { nouns: ["gap"], adj: ["low"] },
    here: "A low {gap|pit_gap} in the south wall gives on the closet.",
    examine: "A low gap in the earth wall, and the back of the closet through it." },
  landing_stairs: { at: "tb-landing", leads: "u", name: "Stairs", note: "Up to the roof.",
    words: { nouns: ["stairs", "flight"], adj: ["narrow"], pl: true },
    examine: "A narrow flight of stairs going up." },
  shed_door: { at: "tb-yard", door: "s", material: "wood", name: "Shed door", note: "Into the shed.",
    words: { nouns: ["door"], adj: ["shed", "plank"] },
    examine: "A plank door, ajar on the dark of a small shed." },
  shed_steps: { at: "tb-shed", leads: "u", name: "Steps", note: "Up to the attic.",
    words: { nouns: ["steps", "flight"], adj: ["steep"], pl: true },
    examine: "A steep flight of plank steps, going up into the roof." },
  ladder: { at: "tb-ways", leads: ["u", "d"], name: "Ladder", note: "Up, or down.",
    words: { nouns: ["ladder"], adj: ["iron"] },
    examine: "An iron ladder. Climbing goes up; climbing down goes down." },
  pole: { at: "tb-annex", portable: true, material: "wood", name: "Pole", note: "Long, for the hook.",
    here: "A long wooden pole lies along the floor, from wall to wall.",
    words: { nouns: ["pole"], adj: ["long", "wooden"] }, ...item("pole"),
    examine: "A long wooden pole, as long as the room." },

  // The cellar
  vault_door: { at: "tb-cellar", door: "e", material: "metal", locked: true, name: "Vault door", note: "Round, and steel.",
    shut: "You walk up to the vault door and put your hand on it. Locked.",
    lock: { key: "vault_key", says: "The keyhole wants a long brass key.", opens: "The key turns, and the vault door swings open on a bright room.", then: "vault_open" },
    words: { nouns: ["vault door", "door"], adj: ["round", "steel"] },
    examine: "A round steel door with a keyhole." },
  cellar_door: { at: "tb-cellar", door: "w", pair: "pantry_door", material: "wood", locked: true, name: "Pantry door", note: "Locked from here.",
    shut: "The pantry door is shut and locked.",
    lock: { key: "pantry_key", says: "The pantry door wants a tiny key.", opens: "The tiny key turns, and the pantry door swings open." },
    words: { nouns: ["pantry door", "door"], adj: ["wooden", "small"] },
    examine: "A small wooden door, locked. It has a twin on the other side." },
  pantry_door: { at: "tb-pantry", door: "e", pair: "cellar_door", material: "wood", locked: true, name: "Cellar door", note: "Locked from here too.",
    shut: "The cellar door is shut and locked.",
    lock: { key: "pantry_key", says: "The cellar door is locked on this side too.", opens: "The tiny key turns, and the cellar door swings open." },
    words: { nouns: ["cellar door", "door"], adj: ["wooden"] },
    examine: "A small wooden door, the same one seen from the other side." },
  // Bars: a locked way that is not a door (`leads`): not drawn (it is the way south, behind you in a picture that faces north: BRIEF §7, "Pictures face north"), shaking when you try them, offering the way through once open.
  bars: { at: "tb-cellar", leads: "s", material: "metal", locked: true, name: "Iron bars", note: "Chained, across a gap.",
    shut: "You lean on the iron bars. They do not give.",
    lock: { key: "grate_key", says: "The bars are chained, with a small black padlock.", opens: "The small key turns, and the bars swing aside on their hinges." },
    words: { nouns: ["bars", "grate", "grating"], adj: ["iron", "low"], pl: true },
    examine: "Low iron bars across a gap in the corner, chained. Behind them, the dark, and the sound of water." },
  grate_key: { at: "bin", portable: true, material: "metal", name: "Grate key", note: "Small, and black.",
    words: { nouns: ["key"], adj: ["grate", "small", "black"] }, ...item("pantry_key"),
    examine: "A small black key, tagged: Grate." },
  chest: { at: "tb-cellar", container: true, open: false, locked: true, material: "wood", name: "Chest", note: "Locked, with a fuse in it.",
    lock: { key: "chest_key", says: "The chest is locked. The lock is small." },
    words: { nouns: ["chest"], adj: ["big", "dark"] },
    examine: "A big dark chest, locked." },
  fuse: { at: "chest", portable: true, material: "metal", name: "Fuse", note: "Fits the socket.",
    words: { nouns: ["fuse"], adj: ["brass"] }, ...item("fuse"),
    examine: "A brass fuse the size of a thumb." },
  vault_key: { at: "chest", portable: true, material: "metal", name: "Vault key", note: "Long, and brass.",
    words: { nouns: ["key"], adj: ["vault", "brass", "long"] }, ...item("vault_key"),
    examine: "A long brass key, tagged: Vault." },
  box: { at: "tb-cellar", container: true, open: true, material: "wood", name: "Box", note: "Open, with a lid.",
    words: { nouns: ["box"], adj: ["small", "tin"] },
    examine: "A small box with a lid that closes." },
  pantry_key: { at: "box", portable: true, material: "metal", name: "Pantry key", note: "Tiny.",
    words: { nouns: ["key"], adj: ["pantry", "tiny"] }, ...item("pantry_key"),
    examine: "A tiny key, tagged: Pantry." },
  bin: { at: "tb-cellar", container: true, open: "always", material: "wood", name: "Bin", note: "Open for good.",
    words: { nouns: ["bin"], adj: ["wooden"] },
    examine: "A wooden bin with no lid. Things can go in and out of it." },
  boat: { at: "tb-cellar", enterable: "in", container: true, open: "always", material: "wood", name: "Boat", note: "On blocks.",
    words: { nouns: ["boat"], adj: ["small"] },
    enter: "You step into the boat, and sit down in it.",
    examine: "A small boat on blocks, a long way from any water." },
  scrap: { at: "tb-cellar", unnoticed: true, name: "Scrap", note: "Of paper.",
    words: { nouns: ["scrap"], adj: ["paper"] },
    examine: "A scrap of paper with half a word on it." },
  jar: { at: "tb-pantry", container: true, open: false, material: "glass", name: "Jar", note: "Closed.",
    words: { nouns: ["jar"], adj: ["glass"] },
    examine: "A glass jar with a screw lid." },
  // Hints give (BRIEF.md §4): open_jar opens the jar and leaves the sweet in it, to hand; its hints end with the take.
  sweet: { at: "jar", portable: true, material: "paper", name: "Sweet", note: "Green, wrapped.", words: { nouns: ["sweet", "candy"], adj: ["green"] }, ...item("pill"),
    examine: "A green boiled sweet in a twist of paper." },
  // A container carried with something in it, opened wherever the player is (the walk takes from a box in hand where the player stands: js/walkthrough.js pick; PLAN 169 of the generator).
  caddy: { at: "tb-closet", portable: true, container: true, open: false, material: "metal", name: "Caddy", note: "Closed, something rattles.", words: { nouns: ["caddy"], adj: ["tea"] }, ...item("pill"),
    examine: "A tea caddy with a tight lid. Something rattles inside." },
  thimble: { at: "caddy", portable: true, material: "metal", name: "Thimble", note: "Brass, dented.", words: { nouns: ["thimble"], adj: ["brass"] }, ...item("pill"),
    examine: "A dented brass thimble." },
  // An opened container that holds nothing says so (ARCHITECTURE.md §4, "Containers"): the sacks opened by hand ("They are empty."), the strongbox
  // by its key ("It opens. It is empty."), and the case, which holds the strongbox key, as before ("Inside: a strongbox key."). take_strongbox_key is
  // the taking of a thing in a closed container: its hints list the take once ("Open case", "Take strongbox key").
  sacks: { at: "tb-pantry", container: true, open: false, material: "soft", name: "Sacks", note: "Tied, and empty.",
    words: { nouns: ["sacks", "sack"], adj: ["flour", "two"], pl: true },
    examine: "Two flour sacks, tied at the neck." },
  strongbox: { at: "tb-pantry", container: true, open: false, locked: true, material: "metal", name: "Strongbox", note: "Locked, and empty.",
    lock: { key: "strongbox_key", says: "The strongbox is locked." },
    words: { nouns: ["strongbox"], adj: ["iron", "small"] },
    examine: "A small iron strongbox with a keyhole." },
  case: { at: "tb-pantry", container: true, open: false, material: "wood", name: "Case", note: "Holds the strongbox key.",
    words: { nouns: ["case"], adj: ["flat", "key"] },
    examine: "A flat wooden key case, shut." },
  // A key that opens a container tells what is in it, as opening by hand does (ARCHITECTURE.md §4, "Containers"): the cellar's chest, by its key,
  // "It opens. Inside: a fuse and a vault key." The bread bin's lock has its own `opens`, which marks the crust: no second telling.
  breadbin: { at: "tb-pantry", container: true, open: false, locked: true, material: "metal", name: "Bread bin", note: "Locked, with a crust in it.",
    lock: { key: "strongbox_key", says: "The bread bin is locked.", opens: "The strongbox key fits this lock too. The lid lifts on a stale {crust}." },
    words: { nouns: ["bin", "bread bin"], adj: ["bread", "tin"] },
    examine: "A tin bread bin with a keyhole in its lid." },
  crust: { at: "breadbin", portable: true, material: "soft", name: "Crust", note: "Stale.",
    words: { nouns: ["crust", "heel"], adj: ["stale"] }, ...item("pill"),
    examine: "The heel of a loaf, hard as wood." },
  strongbox_key: { at: "case", portable: true, material: "metal", name: "Strongbox key", note: "Iron.",
    words: { nouns: ["key"], adj: ["strongbox", "iron"] }, ...item("pantry_key"),
    examine: "A small iron key, tagged: Strongbox." },
  tin: { at: "tb-vault", portable: true, material: "metal", name: "Tin", note: "Rattles.",
    heldActions: ["Shake tin"],
    words: { nouns: ["tin"], adj: ["dented"] }, ...item("tin"),
    here: "A dented {tin} sits on the floor.",
    examine: "A dented tin that rattles when shaken." },

  // Puzzles by id (BRIEF.md §4, "Writing a solve"): the sump's chain and the cellar's valve, for the puzzle drain_sump, whose solve is a direction,
  // an action with one thing and one with two, and which only changes something (`sets`); the walk to it goes through the locked bars, so its
  // hints' last level adds taking the grate key and unlocking them (tests/testbed.test.js).
  sump_chain: { at: "tb-sump", material: "metal", name: "Chain", note: "Hangs from the dark.",
    here: "A rusted {chain|sump_chain} hangs from the dark above the water.",
    words: { nouns: ["chain"], adj: ["rusted"] },
    examine: "A rusted chain, hanging from a sluice somewhere under the cellar floor. Pull it, and something lifts." },
  sump_valve: { at: "tb-cellar", material: "metal", name: "Valve", note: "A square stem.",
    here: "A {valve} with a square stem sticks out of the floor by the bars.",
    turn: "The square stem won't turn by hand: it wants a key's bow.",
    words: { nouns: ["valve"], adj: ["square"] },
    examine: "A valve on a square stem, for draining the sump. A small key's bow would fit the stem." },
  // Engine defaults (BRIEF.md §7, "Sprites"): a thing you can hold with no `sprite` of its own. The game draws its material's plain one (wood: a crate) in
  // the inventory, beside its examine text, in the echo of getting it and in the pantry's picture, and the checker warns.
  spoon: { at: "tb-pantry", portable: true, material: "wood", name: "Spoon", note: "Worn at the edge.",
    words: { nouns: ["spoon"], adj: ["wooden"] },
    here: "A wooden {spoon} lies on the upper shelf.",
    examine: "A wooden spoon, worn smooth at the edge." },

  // A thing a rule makes carriable (ARCHITECTURE.md §3, `set` of `<thing>.portable`, and `move` to "player"): it stays where it lies, taking it by hand
  // is refused, and the act that catches it (the rule `catch_beetle`) makes it portable and puts it in your hands; after that it is any carried thing.
  // It has no `lies` line on purpose: the checker's `lies.not-portable` warns of a `lies` line on a thing that can't be taken, and this one can't, until the rule.
  beetle: { at: "tb-store", material: "soft", name: "Beetle", note: "Black, and stiff with cold.",
    words: { nouns: ["beetle", "bug"], adj: ["black", "fat"] }, ...item("beetle"),
    here: "A fat black {beetle} sits in the dust, too stiff with cold to move.",
    examine: "A fat black beetle, stiff as a button. Something flat would slide under it." },

  // A thing whose noun is also one of the language's joining words (js/parser.js, readCommand, `ownedWords`): "till" is a preposition (until) and a shop's
  // till. A word that names a thing in reach is that thing, in a thing's place; and its name holds a joining word too ("till of brass").
  till: { at: "tb-store", portable: true, material: "metal", name: "Till of brass", note: "Heavy, and empty.",
    words: { nouns: ["till", "register"], adj: ["brass"] }, ...item("till"),
    here: "A {till|till} of brass sits against the wall, empty.",
    examine: "A brass till, heavy and empty, with a bell that no longer rings." }
};

// ---- Named changes -----------------------------------------------------------------------------------------------------------
const changes = {
  // Things that come and go with the hour (rules at a time, below): the rope ladder, the office's way south onto the balcony and the balcony's way back
  // north, drawn on the balcony while it hangs.
  ladder_down: [{ move: "rope_ladder", to: "tb-office" }, { connect: "tb-office", dir: "s" }, { connect: "tb-balcony", dir: "n" },
    { draw: "tb-balcony", add: "rect rope_left 150,0,3,100 6\nrect rope_right 167,0,3,100 6\nrect rope_rung_a 150,30,20,2 6\nrect rope_rung_b 150,60,20,2 6\nrect rope_rung_c 150,90,20,2 6" }],
  ladder_up: [{ move: "rope_ladder", to: null }, { disconnect: "tb-office", dir: "s" }, { disconnect: "tb-balcony", dir: "n" },
    { draw: "tb-balcony", remove: ["rope_left", "rope_right", "rope_rung_a", "rope_rung_b", "rope_rung_c"] }],
  vault_open: [{ say: "The vault door swings wide, and a cool bright light comes out of it." }],
  nap: [
    { say: "You lie down, and the room goes quiet." },
    { set: "bunk.slept", to: "$time.day" },
    { sleep: "next 07:30" }
  ]
};

// ---- Rules -----------------------------------------------------------------------------------------------------------------
// The dial turns through the settings, one rule each (a filter on, the last one off), counting up with `add`.
const rules = [
  // The start room's way out: the token in the turnstile's slot opens it (a rule that `connect`s the exit). The hints thing's own
  // rules come from the declaration.
  { id: "turnstile_token", match: { verb: ["put", "use"], obj: "token", obj2: "gate" }, if: [{ "token.at": "player" }],
    do: [{ say: "The turnstile swallows the token and clicks. Its bars are free to turn." }, { move: "token", to: null },
         { connect: "tb-start", dir: "n" }] },
  // Hurts and heals.
  { id: "touch_spike", match: { verb: "touch", obj: "spike" }, do: [{ hurt: 1, says: "The spikes go in a little way, and come out again." }] },
  { id: "smell_vent", match: { verb: "smell", obj: "vent" }, once: true, again: "The air from the vent is cool, and nothing else.",
    do: [{ heal: 1, says: "You breathe in cool, clean air, and your head clears." }] },
  { id: "kick_cabinet", match: { verb: "attack", obj: "cabinet" },
    do: [{ say: "The cabinet rings like a bell, and the whole room jumps with it." }, { filter: "shake" }] },
  { id: "read_gauge", match: { verb: "think", obj: "vent" }, do: [{ say: "You think about the vent." }, { echo: "You feel a little clearer", kind: "clear" }] },
  { id: "breathe_wave", match: { verb: "wait" }, if: [{ "player.at": "tb-clinic" }], once: true,
    do: [{ say: "You stand and breathe, and the room settles." }, { filter: "wave" }] },
  // The lab: USE, travel, the lever and its question, the dial.
  { id: "pull_lever_ready", match: { verb: "pull", obj: "lever" }, if: [{ "fuse.at": "socket" }],
    do: [{ say: "The lever is stiff. The socket hums, and the green lamp over the slot is lit." },
         { confirm: "Throw it for good?", style: "sys", yes: [{ say: "You throw the lever. The fuse flashes, and every light on the floor comes on at once." }, { end: true, picture: "lit", outcome: "good" }],
           no: [{ say: "You let the lever go, slowly, and it stays where it is." }] }] },
  // A rule marked `generic`: its line answers PULL typed before the fuse is in, but "Pull lever" is offered only once pull_lever_ready would
  // answer (an offer is made only when it would happen).
  { id: "pull_lever_empty", match: { verb: "pull", obj: "lever" }, generic: true,
    do: [{ say: "The lever moves, and nothing happens. The socket beside it is empty." }] },
  { id: "push_button", match: { verb: "push", obj: "button" }, do: [{ say: "The button clicks, and the floor goes out from under you, politely." }, { travel: "tb-landing" }] },
  { id: "use_pole_hook", match: { verb: "use", obj: "pole", scenery: "annex_hook" }, if: [{ "player.at": "tb-annex" }],
    do: [{ say: "You hang the pole on the hook, and it swings once, and hangs there." }, { move: "pole", to: "tb-annex" }] },
  { id: "put_coin_socket", match: { verb: "put", obj: "coin", obj2: "socket" }, if: [{ "$obj2": "socket" }],
    do: [{ say: "The coin is too thin for the contacts, and rolls back into your hand." }] },
  { id: "tune_radio", match: { verb: "tune", obj: "radio" },
    do: [{ say: "You tune the radio, and the hiss stops, and one word comes through: Testbed." }, { set: "radio.tuned", to: true }, { remove: "rule", id: "radio_hiss" },
         { move: "wire", to: "tb-lab" },
         { draw: "tb-lab", overlays: [{ object: "wire", at: [236, 108] }], cycles: [{ name: "the lamp", areas: ["lever_lamp"], colors: [10, 2], style: "pingpong", ms: 1600 }],
           loops: [{ name: "sparks", at: [226, 98], style: "random", ms: 150, frames: [["..f.", ".fef", "..f.", "...."], ["....", ".f..", "fef.", ".f.."]] }] }] },
  { id: "radio_hiss", when: "every", every: { turns: [4, 6] }, chance: 1, if: [{ "player.at": "tb-lab" }, { "radio.tuned": false }],
    do: [{ say: "The radio hisses, and a word almost comes out of it." }] },
  // A verb of the world's own with two things joined by "from" or "by" (js/parser.js, `lateJoinQuiet`): the same reading as with "with".
  { id: "shake_coin_socket", match: { verb: "shake", obj: "coin", obj2: "socket" },
    do: [{ say: "You shake the coin in the socket's contacts. It rattles, and stays." }] },
  { id: "tune_dial_radio", match: { verb: "tune", obj: "dial", obj2: "radio" },
    do: [{ say: "You turn the dial by the radio, and the hiss thins a little, and thickens again." }] },
  { id: "whistle_note", match: { verb: "whistle" }, do: [{ say: "You whistle one thin note. The cables answer." }] },
  { id: "intone_open", match: { verb: "intone", text: "open sesame" }, do: [{ say: "You say it exactly, and the room takes it as a joke." }] },
  { id: "intone_any", match: { verb: "intone" }, if: [{ "$text": { in: ["testbed", "the testbed"] } }],
    do: [{ say: "\"[player.rank],\" you say, and the lab agrees." }] },
  { id: "summon_dot", match: { verb: "summon", obj: "dot" }, if: [{ "dot.place": { "!=": "$here" } }, { "$here": { "!=": "tb-bar" } }],
    do: [{ say: "Dot is in the bar, east of the hub. She cannot hear you from here." }] },
  { id: "load_boat", match: { verb: "load", obj2: "boat" }, if: [{ "$obj.at": "player" }],
    do: [{ move: "$obj", to: "boat" }, { say: "You load it into the boat, which settles a little on its blocks." }] },
  { id: "shake_tin", match: { verb: "shake", obj: "tin" }, once: true, again: "The tin rattles again, in the same way.",
    do: [{ say: "The tin rattles: a very small coin, or a very large bean." }, { set: "tin.shaken", to: true }] },
  // Never lost: the puzzles check_coffee and test_cracker only shake what they need; ring_cord has Dot give the mint
  { id: "shake_coffee", match: { verb: "shake", obj: "coffee" }, once: true, again: "The coffee slops, in the same way.",
    do: [{ say: "The coffee slops in its mug, and stays hot." }, { set: "coffee.checked", to: true }] },
  { id: "shake_cracker", match: { verb: "shake", obj: "cracker" }, once: true, again: "The cracker rattles again, in the same way.",
    do: [{ say: "The cracker rattles: it is hollow, and it is whole." }, { set: "cracker.shaken", to: true }] },
  { id: "pull_cord", match: { verb: "pull", obj: "cord" }, once: true, again: "The bell rings again, and Dot does not look up.",
    do: [{ say: "You pull the cord, and the little bell rings. Dot looks up, and slides a mint into your hand." }, { move: "mint", to: "player" }] },
  { id: "dial_0", match: { verb: "turn", obj: "dial" }, if: [{ "dial.setting": 0 }],
    do: [{ filter: "vignette" }, { set: "dial.setting", add: 1 }, { say: "The picture darkens at the edges." }] },
  { id: "dial_1", match: { verb: "turn", obj: "dial" }, if: [{ "dial.setting": 1 }],
    do: [{ unfilter: "vignette" }, { filter: "mosaic" }, { set: "dial.setting", add: 1 }, { say: "The picture goes to coarse blocks." }] },
  { id: "dial_2", match: { verb: "turn", obj: "dial" }, if: [{ "dial.setting": { "=": 2 } }],
    do: [{ unfilter: "mosaic" }, { filter: "static" }, { set: "dial.setting", add: 1 }, { say: "A few pixels begin to flicker, like a bad signal." }] },
  { id: "dial_3", match: { verb: "turn", obj: "dial" }, if: [{ "dial.setting": 3 }],
    do: [{ unfilter: "static" }, { filter: "tint:sepia" }, { set: "dial.setting", add: 1 }, { say: "The picture turns the colour of an old photograph." }] },
  { id: "dial_4", match: { verb: "turn", obj: "dial" }, if: [{ "dial.setting": 4 }],
    do: [{ filter: "tint:faint" }, { set: "dial.setting", add: 1 }, { say: "The picture washes out." }] },
  { id: "dial_5", match: { verb: "turn", obj: "dial" }, if: [{ "dial.setting": { "<=": 5 } }],
    do: [{ unfilter: "tint" }, { set: "dial.setting", to: 0 }, { say: "The dial clicks back to nothing, and the picture is plain again." }] },
  // The bar: conditions.
  { id: "warm_hands", match: { verb: "touch", obj: "stove" }, if: [{ "player.conditions": { has: "cold" } }],
    do: [{ say: "You hold your hands to the stove until the cold lets go." }, { stop: "cold" }] },
  { id: "touch_stove", match: { verb: "touch", obj: "stove" }, once: true, again: "The stove is as warm as before.",
    do: [{ say: "You hold your hands to the stove, and the warmth goes in and stays." }, { start: "warm" }] },
  { id: "touch_ice", match: { verb: "touch", obj: "ice" },
    do: [{ say: "You put your hand in the trough, and the cold goes up to the elbow." }, { start: "cold" }] },
  { id: "take_coin_say", match: { verb: "smell", obj: "coin" }, if: [{ any: [{ "player.conditions": { has: "drunk" } }, { "player.conditions": { has: "cold" } }] }],
    do: [{ say: "You smell the coin, which is more than most people do, in your state." }] },
  // The bedroom: the lamp, the clock, the bunk. Time.
  { id: "lamp_off", match: { verb: "switch_off", obj: "lamp" }, do: [{ say: "The lamp goes out, and the edges of the room go dark." }, { filter: "vignette" }, { draw: "tb-bedroom", replace: ["ellipse lamp_glow 150,70,20,16 mix:,0@0.6"] }] },
  { id: "lamp_on", match: { verb: "switch_on", obj: "lamp" }, do: [{ say: "The lamp comes on, and the room is the right size again." }, { unfilter: "vignette" }, { draw: "tb-bedroom", replace: ["ellipse lamp_glow 150,70,20,16 mix:,14@0.4"] }] },
  { id: "wind_clock", match: { verb: "turn", obj: "clock" }, if: [{ "clock.rang": { "<": 3 } }],
    do: [{ time: "+1h" }, { set: "clock.rang", add: 1 }, { say: "You wind the clock, and the day moves on an hour. The count is [clock.rang]." }] },
  { id: "wind_clock_late", match: { verb: "turn", obj: "clock" }, if: [{ "clock.rang": { ">=": 3 } }],
    do: [{ time: "next 06:00" }, { say: "The clock, wound enough, goes round to six in the morning." }] },
  { id: "lie_bunk", match: { verb: "lie", obj: "bunk" }, do: [{ change: "nap" }] },
  // The yard: the cat.
  { id: "stroke_cat", match: { verb: "touch", obj: "cat" }, do: [{ say: "You stroke the cat, and it leans into the hand, and now it is coming with you." }, { set: "cat.stroked", to: true }] },
  { id: "shoo_cat", match: { verb: "attack", obj: "cat" }, if: [{ "cat.stroked": true }],
    do: [{ say: "You shoo the cat, and it goes off on its own again." }, { set: "cat.stroked", to: false }] },
  { id: "bench_sit_line", match: { verb: "look" }, if: [{ "player.in": "bench" }], do: [{ say: "You are on the bench, and the yard goes on without you." }, { describe: "$here" }] },
  // The ways: walking, the wheel, the roof.
  { id: "go_west_ways", match: { verb: "go", dir: "w" }, if: [{ "player.at": "tb-ways" }, { "$exit": "tb-chute" }], then: "default",
    do: [{ say: "The chute takes you with a short shout of air." }] },
  { id: "go_east_shut", match: { verb: "go", dir: "e" }, if: [{ "player.at": "tb-ways" }, { "$exit": false }], then: "default",
    do: [{ say: "The shutter is a thing you can see from here." }] },
  // Travel that is not a step is a move by a rule (BRIEF.md §2): the gap in the yard's wall, round to the lane, and the landing's stairs to the roof.
  { id: "yard_gap", match: { verb: "go", dir: "n" }, if: [{ "player.at": "tb-yard" }],
    do: [{ say: "You squeeze through the gap, round the end of the wall, and come out in the lane." }, { travel: "tb-lane" }] },
  { id: "landing_up", match: { verb: "go", dir: "u" }, if: [{ "player.at": "tb-landing" }],
    do: [{ say: "You climb the narrow flight, into the wind." }, { travel: "tb-roof" }] },
  { id: "wheel_dig", match: { verb: "turn", obj: "wheel" }, if: [{ "wheel.stage": 0 }],
    do: [{ say: "The wheel turns, and a hatch in the floor south of you slides back on a pit." },
         { draw: "tb-ways", add: ["rect hatch 130,112,60,14 0 e8"] },
         { connect: "tb-ways", dir: "s", if: { "wheel.stage": { ">=": 1 } }, closed: "The hatch is shut." },
         { connect: "tb-pit", dir: "s", in: true, requires: "pass", spends: true, lacking: "You would need a pass." },
         { connect: "tb-pit", dir: "n", out: true, oneWay: true }, { move: "pit_steps", to: "tb-pit" }, { move: "pit_gap", to: "tb-pit" },
         { change: "no_such_change", optional: true },
         { set: "wheel.stage", to: 1 }] },
  { id: "wheel_fill", match: { verb: "turn", obj: "wheel" }, if: [{ "wheel.stage": 1 }],
    do: [{ say: "The wheel turns back, and the hatch slides shut over the pit." },
         { draw: "tb-ways", remove: ["hatch"] },
         { disconnect: "tb-ways", dir: "s" }, { disconnect: "tb-pit", dir: "s" }, { disconnect: "tb-pit", dir: "n" },
         { move: "pit_steps", to: null }, { move: "pit_gap", to: null },
         { set: "wheel.stage", to: 0 }] },
  { id: "jump_roof", match: { verb: "jump" }, if: [{ "player.at": "tb-roof" }], then: "default",   // (`then: "default"` after an ending: nothing more is told, ARCHITECTURE.md §3)
    do: [{ say: "You step off the edge. The floor comes up, quite slowly, and then not slowly at all." }, { end: true, picture: "fell", outcome: "bad", died: true }] },   // (a death that is an ending: the end note says "You died", the engine says no more)
  // The office: topics that open topics, and the question.
  { id: "ask_verdict", match: { verb: "ask", obj: "oduya", topic: "verdict" },
    do: [{ say: "\"Whose name goes in the book?\" says Mrs Oduya, pen up." }, { ask: "verdict" }] },
  { id: "give_stamp", match: { verb: "give", obj: "stamp", obj2: "oduya" }, if: [{ "stamp.place": "player" }],
    do: [{ say: "Mrs Oduya takes the stamp, stamps the ledger once, and keeps it by her." }, { move: "stamp", to: "oduya" },
         { set: "oduya.topics.herself.says", to: "\"I keep the book,\" says Mrs Oduya, and taps the stamp. \"Names go in it, and now they stay.\"" }] },   // (her line changes: a topic heard before is new again)
  { id: "ask_pen", match: { verb: "ask", obj: "oduya", topic: "pen" }, if: [{ "pen.holder": "oduya" }],
    do: [{ move: "pen", to: "tb-office" }, { say: "\"This?\" Mrs Oduya holds up her pen, considers it, and lays it down on the desk. \"Borrow it. Bring it back.\"" }] },
  { id: "verdict_right", match: { verb: "answer", question: "verdict" },
    if: [{ "player.answers.verdict": { in: ["oduya", "mrs oduya", "the registrar", "registrar"] } }],
    do: [{ say: "\"[player.answers.verdict],\" Mrs Oduya says, and writes it down. \"At last. I was beginning to think I would have to.\"" },
         { end: true, picture: "named", outcome: "bad" }] },
  { id: "verdict_blank", match: { verb: "answer", question: "verdict", blank: true },
    do: [{ say: "You say nothing. Mrs Oduya waits, and writes down the nothing." }] },
  { id: "verdict_other", match: { verb: "answer", question: "verdict" },
    do: [{ say: "\"[player.answers.verdict],\" says Mrs Oduya, and tries it in the margin. \"No. That is not who owes.\"" }] },
  // A way a rule answers (an exit `true`): the archive, north of the office, is never gone into.
  { id: "office_archive", match: { verb: "go", dir: "n" }, if: [{ "player.at": "tb-office" }],
    do: [{ say: "Mrs Oduya looks up for the first time. \"Not the archive,\" she says, and you stay where you are." }] },
  // A way a rule answers by the hour (an exit `true`): the bedroom's door east opens onto the balcony by day and is bolted at night. The map draws
  // the balcony beside the bedroom once you have been there (its own way west leads back), and a walk to it lets the rule answer.
  { id: "balcony_by_day", match: { verb: "go", dir: "e" }, if: [{ "player.at": "tb-bedroom" }, hours(8, 20)],
    do: [{ travel: "tb-balcony" }] },   // (no line of its own: the balcony is the answer, so a walk there arrives)
  { id: "balcony_at_night", match: { verb: "go", dir: "e" }, if: [{ "player.at": "tb-bedroom" }],
    do: [{ say: "The balcony door is shut for the night, and bolted." }] },
  // Things that come and go with the hour: the rope ladder comes down at nine at night and goes up at eleven (the changes ladder_down, ladder_up).
  { id: "ladder_comes", when: "at", at: "21:00", do: [{ change: "ladder_down" }] },
  { id: "ladder_goes", when: "at", at: "23:00", do: [{ change: "ladder_up" }] },
  { id: "think_ledger", match: { verb: "think", obj: "ledger" }, do: [{ say: "You think about the ledger, and a debt comes to mind.", style: "sys" }, { know: "debt" }] },
  { id: "think_absent", match: { verb: "think", absent: "wire" }, do: [{ say: "You think about the wire, but it is not here to be thought about." }] },
  { id: "ask_default", match: { verb: "ask", obj: "dot" }, if: [{ "$topic": null }], do: [{ say: "Dot waits to be asked about something." }] },
  // A person drawn as shapes in a room's picture (dot_body, dot_head, dot_apron) whom a rule moves away and back: her shapes go with her, no `draw`.
  { id: "dot_break", match: { verb: "relieve", obj: "dot" }, if: [{ "dot.at": "tb-bar" }],
    do: [{ say: "\"Five minutes,\" says Dot, and goes out into the hub." }, { move: "dot", to: "tb-hub" }] },
  { id: "dot_back", match: { verb: "relieve", obj: "dot" }, if: [{ "dot.at": "tb-hub" }],
    do: [{ say: "\"Fine,\" says Dot, and goes back behind the bar." }, { move: "dot", to: "tb-bar" }] },
  { id: "read_ledger", match: { verb: "read", obj: "ledger" }, do: [{ say: "$ledger.examine", img: "coin" }] },
  { id: "tear_scrap", match: { verb: "attack", obj: "scrap" }, do: [{ say: "You tear the scrap, and the half word is gone." }, { remove: "object", id: "scrap" }] },
  // The hub: the board reads the state back to you, and a scheduled rule or two.
  { id: "board_status", match: { verb: "read", obj: "board" },
    if: [{ "game.turn": { ">=": 0 } }, { "game.clock": { ">=": 0 } }, { "game.ended": false }, { "time.day": { ">=": 1 } },
         { "time.minute": { ">=": 0 } }, { "time.second": { ">=": 0 } }, { "time.weekday": { "!=": "sun" } }, { "player.health": { ">": 0 } },
         { "player.carrying": { has: "slip" } }, { "player.at": "tb-hub" }, { "$in": null }, { "$obj.at": "tb-hub" }, { "badge.place": "tb-hub" }, { "oduya.person": true },
         { "badge.holder": null }, { "$exits": { "!=": null } }, { "game.ending": null }, { "fuse.chain": { has: "fuse" } }, { "time.part": { in: ["dawn", "daytime", "dusk", "night"] } }],
    do: [{ say: "The board reads back what the game knows: the turn, the clock, the day and the hour, and your health.", img: "coin" }] },
  { id: "board_plain", match: { verb: "read", obj: "board" }, do: [{ say: "$board.examine" }] },
  { id: "dusk_sky", when: "at", at: "19:00", do: [{ draw: "tb-yard", remove: ["crack"], add: "dots dusk_stars 20,12 60,22 110,10 c14", restyle: [{ id: "sky", fill: 8 }] },   // (a rule at an hour runs every day: what is gone stays gone, no refusal)
    { set: "bench.here", to: "The {bench} is only a darker shape against the wall now." }] },
  { id: "bell_tower", when: "at", at: "day 2 08:00", once: true, do: [{ say: "Somewhere above the floor, a bell strikes eight, and nobody is surprised." }] },
  // A scheduled rule that solves something for the player who waits in the lane at its hour (the room's waitFor jumps to 20:00; what is due runs once, even when a jump passes it; not there, it comes again the next day).
  { id: "lane_lamp", when: "at", at: "20:00", once: true, if: [{ "player.at": "tb-lane" }, { "tb-lane.lit": false }], do: [{ say: "The lamp in the window at the end of the lane is lit, as the night comes on, and the lane is yours." }, { set: "tb-lane.lit", to: true }] },
  { id: "hub_tick", when: "every", every: { turns: [8, 12] }, chance: 0.5, if: [{ "player.at": "tb-hub" }], do: [{ say: "The doors of the hub click, one after another." }] },
  // A rule added in play, ahead of another (BRIEF §8, "Rules"): the board is read the plain way first once the lamp is out.
  { id: "board_dim", match: { verb: "read", obj: "board" }, if: [{ "tb-hub.dim": true }], do: [{ say: "The board is hard to read in the dark." }] },
  // Puzzles by id: the sump drains once the chain has lifted the sluice and the valve is turned with the grate key.
  { id: "pull_sump_chain", match: { verb: "pull", obj: "sump_chain" }, do: [{ say: "You pull the chain. Under the floor a sluice lifts, and the black water starts to move." }, { set: "sump_chain.pulled", to: true }] },
  { id: "turn_valve_early", match: { verb: "turn", obj: "sump_valve", obj2: "grate_key" }, if: [{ "sump_chain.pulled": false }],
    do: [{ say: "The key's bow fits the stem, and the valve turns, but nothing drains: the sluice below is still down." }] },
  { id: "turn_valve", match: { verb: "turn", obj: "sump_valve", obj2: "grate_key" }, if: [{ "sump_valve.turned": false }],
    do: [{ say: "The key's bow fits the stem. You turn the valve, and down in the sump the water drains away with a long sigh." }, { set: "sump_valve.turned", to: true }] },
  // A thing a rule makes carriable: the beetle stays where it lies until this act catches it (see the beetle).
  { id: "catch_beetle", match: { verb: "catch", obj: "beetle", obj2: "slip" }, if: [{ "beetle.at": "tb-store" }],
    do: [{ say: "You slide the slip under the beetle, and it lets itself be lifted. It is yours to carry now." }, { set: "beetle.portable", to: true }, { move: "beetle", to: "player" }] }
];
// ---- Puzzles ---------------------------------------------------------------------------------------------------------------
const puzzles = {
  // The way out of the start room comes first (BRIEF.md §3): the handset's first hints are about it.
  way_out: { where: "tb-start", needs: [], solve: [{ verb: "take", obj: "token" }, { verb: "put", obj: "token", obj2: "gate" }, "n"], reaches: "tb-hub", clues: ["gate", "token"],
    hints: ["The turnstile has a slot, and there is a token in the dish.", "Take the token, put it in the turnstile, and go north."] },
  take_coin: { where: "tb-bar", needs: [], solve: [{ verb: "take", obj: "coin" }], gives: ["coin"], clues: ["dot", "coin"],
    hints: ["A coin lies by the glass on the counter.", "Take the coin from the bar."] },
  buy_key: { where: "tb-bar", needs: ["take_coin"], solve: [{ verb: "buy", obj: "chest_key" }], gives: ["chest_key"], clues: ["dot", "chest_key"],
    hints: ["Dot sells a small key for exactly one coin.", "Buy the chest key from Dot, with the coin."] },
  open_chest: { where: "tb-cellar", needs: ["buy_key"], solve: [{ verb: "unlock", obj: "chest", obj2: "chest_key" }, { verb: "take", obj: "fuse", obj2: "chest" }], gives: ["fuse"], clues: ["chest", "chest_key"],
    hints: ["The small key fits the big chest in the cellar.", "Unlock the chest with the chest key, and take the fuse."] },
  take_vault_key: { where: "tb-cellar", needs: ["open_chest"], solve: [{ verb: "take", obj: "vault_key", obj2: "chest" }], gives: ["vault_key"], clues: ["chest", "vault_door"],
    hints: ["The chest holds a long brass key too.", "Take the vault key from the chest."] },
  open_vault: { where: "tb-cellar", needs: ["take_vault_key"], solve: [{ verb: "unlock", obj: "vault_door", obj2: "vault_key" }, "e"], reaches: "tb-vault", clues: ["vault_door", "vault_key"],
    hints: ["The brass key fits the vault door.", "Unlock the vault door with the vault key, then go east."] },
  open_sump: { where: "tb-cellar", needs: [], solve: [{ verb: "take", obj: "grate_key", obj2: "bin" }, { verb: "unlock", obj: "bars", obj2: "grate_key" }, "s"], reaches: "tb-sump", clues: ["bars", "grate_key"],
    hints: ["The bin holds a small black key.", "Take the grate key from the bin, unlock the bars with it, and go south."] },
  open_pantry: { where: "tb-cellar", needs: [], solve: [{ verb: "take", obj: "pantry_key", obj2: "box" }, { verb: "unlock", obj: "cellar_door", obj2: "pantry_key" }, "w"], reaches: "tb-pantry", clues: ["box", "cellar_door"],
    hints: ["The box holds a tiny key.", "Take the pantry key from the box, unlock the pantry door with it, and go west."] },
  light: { where: "tb-lab", needs: ["open_chest"], solve: [{ verb: "put", obj: "fuse", obj2: "socket" }, { verb: "pull", obj: "lever" }, { verb: "answer", value: "yes" }], ending: true, clues: ["lever", "socket", "fuse"],
    hints: ["The socket is empty, and the lever does nothing without a fuse in it.", "Put the fuse in the socket, pull the lever, and say yes."] },
  named: { where: "tb-office", needs: [], solve: [{ verb: "examine", obj: "ledger" }, { verb: "ask", obj: "oduya", topic: "ledger" }, { verb: "ask", obj: "oduya", topic: "debt" }, { verb: "ask", obj: "oduya", topic: "verdict" }, { verb: "answer", text: "oduya" }], ending: true,
    clues: ["oduya", "ledger"],
    hints: ["Mrs Oduya keeps the book, and the book keeps a name.", "Ask her about the ledger, then the debt, then the verdict, and answer with her own name."] },
  meet_clerk: { where: "tb-yard", needs: [], solve: ["w"], reaches: "tb-lane", time: "next 20:00", clues: ["clerk", "watchman"],
    hints: ["The lane has a night clerk, after eight.", "Wait for the evening, then go west."] },
  fell: { where: "tb-roof", needs: [], solve: [{ verb: "jump" }], ending: true, clues: ["ladder", "landing_stairs"],
    hints: ["The roof has an edge, and the edge has a drop.", "Climb up to the roof, and jump."] },
  // Puzzles by id: a step that only changes something (`sets`), behind the locked bars.
  drain_sump: { where: "tb-sump", needs: [], solve: [{ verb: "pull", obj: "sump_chain" }, "n", { verb: "turn", obj: "sump_valve", obj2: "grate_key" }], sets: "sump_valve.turned",
    clues: ["sump_chain", "sump_valve"],
    hints: ["The sump drains through a valve in the cellar, once its sluice is up.", "Pull the chain in the sump, then turn the cellar's valve with the grate key."] },
  // Hints lead (BRIEF.md §4): a need that is a thing no puzzle gives. The pass lies in the ways, so the hints come here before it is taken, and
  // list its take; the tin lies behind the vault door, so they wait for this one until its keys can be had (the chest key bought).
  pass_guard: { where: "tb-ways", needs: ["pass"], solve: ["n"], reaches: "tb-annex", clues: ["pass"],
    hints: ["The guard lets through whoever holds a pass.", "Take the pass from the floor, and go north."] },
  rattle_tin: { where: "tb-vault", needs: ["tin"], solve: [{ verb: "shake", obj: "tin" }], sets: "tin.shaken", clues: ["tin"],
    hints: ["The tin in the vault has something loose in it.", "Take the tin, and shake it."] },
  open_jar: { where: "tb-pantry", needs: [], solve: [{ verb: "open", obj: "jar" }], gives: ["sweet"], clues: ["jar"],
    hints: ["The jar in the pantry is not as empty as it looks.", "Open the jar in the pantry."] },
  // Walk fetches (BRIEF.md §4): a step that names a thing left in another room (the tin, in the vault the needed open_vault reached) fetches it on the
  // way; a puzzle that gives a thing that can't be carried (the pit's steps) is done once they have been seen to hand.
  shake_tin_hub: { where: "tb-hub", needs: ["open_vault"], solve: [{ verb: "shake", obj: "tin" }], sets: "tin.shaken", clues: ["tin"],
    hints: ["The tin rattles just as well out in the hub.", "Bring the tin from the vault to the hub, and shake it."] },
  dig_pit: { where: "tb-ways", needs: [], solve: [{ verb: "turn", obj: "wheel" }, "s"], gives: ["pit_steps"], clues: ["wheel"],
    hints: ["The wheel in the ways digs a pit, with steps up out of it.", "Turn the wheel, and go south into the pit."] },
  // Never lost: a thing a puzzle needs is brought again (coffee), or kept (cracker); a thing a puzzle gives is not had from its source before it (mint)
  check_coffee: { where: "tb-bar", needs: ["coffee"], solve: [{ verb: "shake", obj: "coffee" }], sets: "coffee.checked", clues: ["coffee", "dot"],
    hints: ["Dot's coffee is worth a look before it is drunk.", "Order the coffee from Dot, and shake it."] },
  test_cracker: { where: "tb-bar", needs: ["cracker"], solve: [{ verb: "shake", obj: "cracker" }], sets: "cracker.shaken", clues: ["cracker"],
    hints: ["The cracker on the counter is not for eating yet.", "Take the cracker, and shake it."] },
  ring_cord: { where: "tb-bar", needs: [], solve: [{ verb: "pull", obj: "cord" }], gives: ["mint"], clues: ["cord", "dot"],
    hints: ["The bell by the door is for calling Dot.", "Pull the cord by the door."] },
  // A taking hinted once: the strongbox key lies in the closed case; the walk opens the case, and the solve's own step takes the key.
  take_strongbox_key: { where: "tb-pantry", needs: [], solve: [{ verb: "take", obj: "strongbox_key" }], gives: ["strongbox_key"], clues: ["case", "strongbox_key"],
    hints: ["The key case in the pantry is not for show.", "Open the key case in the pantry, and take the strongbox key."] }
};

// ---- The opening, declared: the start room (BRIEF.md §3) ---------------------------------------------------------------------
const opening = {
  room: "tb-start", hints: "handset", way: "gate",
  // The intro: shown once as a new game starts, above the start room's text, read as a room's text is ([time]).
  intro: "You are a tester, let in at [time]. This is the test floor: a hub, and a short way from it to each thing the game can do. Your orders are short: try everything, and report what breaks.",
  lines: {
    hintFrame: "The handset crackles. A flat voice says:"
  }
};

// ---- The change set --------------------------------------------------------------------------------------------------------
export default {
  because: "The test floor: an intake room, and a hub with a way to each mechanism of the engine.",
  opening,
  plan,                                   // where every room is (plan.js): exits are made from it
  facts: [
    "The player starts in the intake, south of the hub of the test floor, on a Monday, at noon.",
    "Each room is for one mechanism; a cat, a watchman, a bird and a night clerk move on their own.",
    "Three endings: lit (the lab), named (the office), fell (the roof), and died when health runs out."
  ],
  properties: {
    "cat.stroked": { type: "boolean", start: false },
    "dial.setting": { type: "number", min: 0, max: 5, start: 0 },
    "wheel.stage": { type: "number", min: 0, max: 1, start: 0 },
    "clock.rang": { type: "number", min: 0, max: 9, start: 0 },
    "bunk.slept": { type: "number", min: 0, max: 99, start: 0 },
    "radio.tuned": { type: "boolean", start: false },
    "tb-hub.dim": { type: "boolean", start: false },
    "tb-lane.lit": { type: "boolean", start: false },
    "player.rank": { type: "string", start: "tester" },
    "sump_chain.pulled": { type: "boolean", start: false },   // Puzzles by id: drain_sump
    "sump_valve.turned": { type: "boolean", start: false },
    "tin.shaken": { type: "boolean", start: false },           // Hints lead: rattle_tin
    "coffee.checked": { type: "boolean", start: false },       // Never lost: check_coffee, test_cracker
    "cracker.shaken": { type: "boolean", start: false }
  },
  effects: [
    { time: "day 1 12:00", weekday: "mon" },                  // the game starts at noon
    // Verbs this world adds
    { add: "word", verb: "tune", words: ["tune", "tune in", "adjust"], object: "required", reply: "That does not tune." },
    { add: "word", verb: "whistle", words: ["whistle", "pipe"], object: "none", reply: "You whistle. Nothing answers." },
    { add: "word", verb: "intone", words: ["intone", "recite"], speech: true, reply: "You intone, and the room takes no notice." },
    { add: "word", verb: "summon", words: ["summon", "page"], absent: true, reply: "Nobody comes." },
    { add: "word", verb: "shake", words: ["shake", "rattle"], object: "required", reply: "It does not shake." },
    { add: "word", verb: "relieve", words: ["relieve"], object: "required", reply: "Nobody here needs relieving." },
    // A verb whose word is a session command's (LOAD): with a thing after it, it is this world's (js/parser.js worldsVerb); alone, LOAD.
    { add: "word", verb: "load", words: ["load"], object: "required", reply: "There is nothing to load that into." },
    // More words for a verb of the engine's (no reply): UNBOLT is UNLOCK too, its words, its reply and what it does kept (the cellar's locks).
    { add: "word", verb: "unlock", words: ["unbolt"] },
    { add: "word", verb: "catch", words: ["catch", "trap"], object: "required", reply: "Bare hands will not do it." },
    ...Object.entries(puzzles).map(([id, p]) => ({ add: "puzzle", id, ...p })),
    ...Object.entries(changes).map(([id, effects]) => ({ add: "change", id, effects })),
    ...Object.entries(endingPictures).map(([id, p]) => ({ add: "picture", id, ...p })),
    ...Object.entries(visionPictures).map(([id, p]) => ({ add: "picture", id, ...p })),
    // Conditions: drunk (seconds, doses), poisoned (turns, hurts), cold (seconds, until, hurts), warm (turns, heals).
    { add: "condition", id: "drunk", doses: 3, lasts: { seconds: [60, 90] }, starts: "You're drunk", ends: "You're sober again", status: "You're drunk on beer",
      filters: ["sway", "ghost"], speech: { slur: true, answer: "\"Come again?\" they say, to your slur." },
      movement: { chance: 0.3, says: ["Your feet take you another way than the one you meant.", "You set off one way, and the room turns you round."] } },
    { add: "condition", id: "poisoned", lasts: { turns: [8, 10] }, starts: "You're poisoned", ends: "The poison passes", status: "You're poisoned",
      filters: ["tint:poison"], health: { every: { turns: [3, 3] }, hurt: 1, says: ["The poison turns over in you.", "Your stomach clenches round the poison."] } },
    { add: "condition", id: "cold", lasts: { seconds: [40, 60] }, until: [{ "player.at": "tb-hub" }], starts: "You're cold", ends: "You're warm again", status: "You're cold to the bone",
      filters: ["tint:cold"], health: { every: { seconds: [25, 35] }, hurt: 1, says: "The cold bites at your hands." } },
    { add: "condition", id: "warm", lasts: { turns: [6, 8] }, starts: "The warmth stays in your hands", ends: "Your hands are cold again", status: "The stove's warmth is still in your hands",
      health: { every: { turns: [3, 3] }, heal: 1, says: "The warmth reaches somewhere it was needed." } },
    { add: "music", ...music },   // the melody (music.js, shared by both languages); each room's own part as its `music`
    ...Object.entries(rooms).map(([id, r]) => ({ add: "room", id, ...r, picture: pictures[id], ...(roomMusic[id] ? { music: roomMusic[id] } : {}) })),
    ...Object.entries(objects).map(([id, o]) => ({ add: "object", id, ...o })),
    ...rules.map((rule) => ({ add: "rule", rule })),
    { add: "rule", rule: { id: "board_first", match: { verb: "examine", obj: "board" }, do: [{ say: "$board.examine" }] }, before: "board_status" },
    // Engine defaults (BRIEF.md §8, "Rules"): a rule whose `before` names a rule written below it; SMELL on the board is answered by the first, as if it had been written under the other.
    { add: "rule", rule: { id: "board_smell_first", match: { verb: "smell", obj: "board" }, do: [{ say: "The board smells of chalk and old tape." }] }, before: "board_smell_plain" },
    { add: "rule", rule: { id: "board_smell_plain", match: { verb: "smell", obj: "board" }, do: [{ say: "It smells of cork." }] } }
  ]
};
