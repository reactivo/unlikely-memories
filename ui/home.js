// Landing page: the list of games. One card per world (thumbnail, title, blurb, and buttons: NEW GAME, with CONTINUE beside it when
// the world has a saved game), under the logo. Drawn from the list the controller hands it, not from the game's state.
// Never decides which games exist or what a saved game is (js/session.js and js/screens.js read them; worlds/index.js, js/saves.js); CONTINUE is the intent
// on.play(id), NEW GAME on.play(id, true) when there is a saved game it replaces (else on.play(id)). A world with a cover has a page of its own
// (/<id>/, ui/splash.js: CONTINUE and NEW GAME are there), so its card has one button, PLAY GAME (the pack's `loadGame`), on.open(id).

import { VERSION } from "../js/version.js?v=0.107.0";
import { THUMB, thumbnailPixels, plainBoxPixels, putPixels, RGB, paintPicture } from "./draw.js?v=0.107.0";
import art from "../content/art.js?v=0.107.0";
import { layoutTitle, titlePixels, stampTitle, fontNamed } from "../js/title.js?v=0.107.0";
import { thumbnails } from "./crt.js?v=0.107.0";

// The buttons on a card, left to right: CONTINUE (continues the saved game) when the world has one, then NEW GAME, which starts
// from scratch and drops the saved game (fresh: true; Diego, 27 Oct 2026: no question, choosing NEW GAME is the answer).
// A world with a cover (cover: true): one button, PLAY GAME (`loadGame`), which goes to the world's page (open: true), saved game or not.
// t: the language pack's home texts.
export function buttonsFor(saved, t, cover = false) {
  if (cover) return [{ label: t.loadGame, open: true }];
  return saved ? [{ label: t.resume, fresh: false }, { label: t.newGame, fresh: true }] : [{ label: t.newGame, fresh: false }];
}

// Set up the page on its element (.home). Returns update(data).
export function mount(root, on) {
  const switcher = root.querySelector(".lang"), column = root.querySelector(".column"), version = root.querySelector(".version"), subtitle = root.querySelector(".subtitle"), about = root.querySelector(".about");
  // A thumbnail: the bible's fixed crop (THUMB: 225 × 135, from column x), drawn once on a canvas of its own size. CSS stretches the
  // canvas to fill its slot, hard-edged (ui/home.css), so nothing here depends on the screen.
  // The pictures are painted once for each world and language (painting is the slow part: the list is drawn again on every visit to the
  // landing page, and a world's pictures don't change while the page is open); the canvases are new each time.
  const painted = new Map();
  let drawing = 0;                                                 // the list's drawing now (a newer one stops an older one's painting)
  const looks = thumbnails();                                      // the CRT look on each thumbnail, through one shared context
  function paintThumb(thumb, id, lang) {
    const key = lang + "/" + id + "@" + thumb.x;
    if (!painted.has(key)) painted.set(key, thumbnailPixels(thumb.draw, thumb.x));
    const canvas = document.createElement("canvas");
    canvas.width = THUMB.width; canvas.height = THUMB.height;
    const image = new ImageData(THUMB.width, THUMB.height);
    putPixels(image, painted.get(key), RGB);
    looks.add(canvas, image);                                     // drawn on the canvas, with the CRT look when it can (ui/crt.js)
    return canvas;
  }
  // A box art (art.boxart: 480 x 400, the title in its top band), still, as its phone crop (columns 80-399): 320 x 400, with the CRT look.
  const BOX = art.boxart, BW = BOX.crop[1] - BOX.crop[0] + 1, BH = BOX.height;
  function paintBox(box, id, lang) {
    const key = "box/" + lang + "/" + id;
    if (!painted.has(key)) {
      const full = paintPicture(box.draw, BOX.width, BOX.height, box.bg ?? 0).px;   // (the canvas starts in the world's colour, `bg`: the shapes may write it too)
      const ink = titlePixels(layoutTitle(box.title, fontNamed(art.cover.titleFont), box.titleAt, lang, "", 1, BOX), BOX.width, BOX.height);
      stampTitle(full, ink, box.titleColor);
      const out = new Uint8Array(BW * BH);
      for (let y = 0; y < BH; y++) out.set(full.subarray(y * BOX.width + BOX.crop[0], y * BOX.width + BOX.crop[0] + BW), y * BW);
      painted.set(key, out);
    }
    const canvas = document.createElement("canvas");
    canvas.width = BW; canvas.height = BH;
    const image = new ImageData(BW, BH);
    putPixels(image, painted.get(key), RGB);
    looks.add(canvas, image);
    return canvas;
  }

  // A world with no box art (a generated world whose posters were not drawn): a plain box the game makes itself, so that no card is without its title. The box art's
  // own size and bands: the world's colour, the title in the top band as on a box art, and under it the screenshot's room, each pixel twice as large, the 160 columns
  // at the middle of the thumbnail's crop (art.plainBox: where it sits).
  function paintPlain(thumb, title, id, lang) {
    const key = "plain/" + lang + "/" + id;
    if (!painted.has(key)) painted.set(key, plainBoxPixels(thumb.draw, thumb.x, thumb.bg ?? 0, title, lang));
    const canvas = document.createElement("canvas");
    canvas.width = BW; canvas.height = BH;
    const image = new ImageData(BW, BH);
    putPixels(image, painted.get(key), RGB);
    looks.add(canvas, image);
    return canvas;
  }

  // The game's popup (Diego, 1 Dec 2026): the box art comes forward to the middle of the window, turning over like a card as it
  // goes, and its back is the game's details: title, blurb, screenshot, the button(s), when it was made and by which model. Its slot
  // in the grid stays empty while it is open (the box art's own canvas travels with it). Esc or a click outside turns it back and
  // puts it home. The page behind darkens and lightens with the turn.
  // One movement, moving, growing and turning at once from the click on (Diego, 1 Dec 2026). The two faces go along one path, each
  // by its own animation, both started in the same frame and lasting the whole turn: the box art at the tile's size, the details at
  // their own, each scaled to the card's size of the moment, so nothing reflows or redraws as it moves (ui/home.css: .moving). The
  // card's centre goes in a straight line from the tile to the middle of the window and its height from the tile's to the
  // details'; the box art turns 0° to 180° and the details -180° to 0°, so the box art shows until 90°, edge-on, and the details
  // after. (Until 2 Dec it was two animations one after the other, the card swapped at 90°: the second could only start a frame
  // after the first ended, so the card stood still at its fastest; and the swap redrew the screenshot. Diego: "a small stop".)
  // At rest the card sits in the middle by CSS (.flip.open). With reduce motion, no movement: the details appear at once.
  const dialog = document.createElement("dialog");
  dialog.className = "game-pop";
  dialog.innerHTML = '<div class="flip"><div class="face front ring"></div><div class="face back ring"><div class="pop" tabindex="-1"></div></div></div>';
  root.append(dialog);
  const flip = dialog.querySelector(".flip"), front = dialog.querySelector(".front"), back = dialog.querySelector(".back"), pop = dialog.querySelector(".pop");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  let shown = null, moving = Promise.resolve();                   // shown: { tile, canvas } while open; moving: the animation now
  // The whole turn's length, in ms (css/tokens.css --duration-pop; each half is half of it).
  // The turn's length and easings, opening or closing (css/tokens.css: --duration-pop, --ease-pop-move, --ease-pop-turn, and the
  // same with -close).
  const token = (name) => getComputedStyle(root).getPropertyValue(name).trim();
  const ms = (closing) => parseFloat(token(closing ? "--duration-pop-close" : "--duration-pop")) || 0;
  const ease = (what, closing) => token(`--ease-pop-${what}${closing ? "-close" : ""}`) || "ease-in-out";

  dialog.addEventListener("click", (e) => { if (e.target === dialog) closePop(); });   // (outside the card is the dialog itself)
  dialog.addEventListener("cancel", (e) => { e.preventDefault(); closePop(); });        // Esc: turned back, not just gone
  dialog.addEventListener("close", putBack);                      // however it closed (a button that leaves the page, too)

  const px = (r) => ({ left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px" });
  // The page behind, darkening (in) or lightening (out) over the whole turn. (A browser that can't animate the backdrop just shows it.)
  let fade = null;
  function shade(into) {
    fade?.cancel();
    try { fade = dialog.animate({ opacity: into ? [0, 1] : [1, 0] }, { duration: ms(!into), easing: into ? "ease-out" : "ease-in", pseudoElement: "::backdrop", fill: "forwards" }); } catch { }
  }
  // Where the card goes: from the tile's place to the details' own place in the middle (their width, and their height up to the
  // window's), or the one given (closing: where it is). dx, dy: from the tile's centre to the middle's.
  function places(tile, done) {
    if (!done) {
      const vw = document.documentElement.clientWidth, vh = innerHeight;
      flip.classList.add("measure");                              // (the details at their own width and height, unseen: ui/home.css)
      const W = back.offsetWidth, H = back.offsetHeight;
      flip.classList.remove("measure");
      done = { left: (vw - W) / 2, top: (vh - H) / 2, width: W, height: H };
    }
    const r = tile.getBoundingClientRect();
    return { tile: r, done, dx: (done.left + done.width / 2) - (r.left + r.width / 2), dy: (done.top + done.height / 2) - (r.top + r.height / 2) };
  }
  // The turn, opening (or backwards, closing): both faces placed at their own places and sizes, and animated together on one path.
  // Each face has two animations: its place and size (translate, scale) and its turn (rotate), each with its own easing
  // (--ease-pop-move and --ease-pop-turn), so the card can travel and turn at different paces. From the tile to the middle the
  // card's centre goes in a straight line and its height from the tile's to the details'; the box art turns 0° to 180° and the
  // details -180° to 0° (the box art shows until edge-on, the details after). Closing plays the same poses the other way, with the
  // closing easings. (Separate properties, not one transform: the scale comes before the turn, so the card scales as a whole.)
  function turn(p, backwards) {
    flip.classList.add("moving");
    Object.assign(front.style, px(p.tile)); Object.assign(back.style, px(p.done));
    const a = p.tile.height, b = p.done.height, { dx, dy } = p;
    const way = (k) => backwards ? [...k].reverse() : k;
    const go = (face, move, deg) => [
      face.animate(way(move), { duration: ms(backwards), easing: ease("move", backwards), fill: "both" }),
      face.animate(way(deg.map(d => ({ rotate: `y ${d}deg` }))), { duration: ms(backwards), easing: ease("turn", backwards), fill: "both" }),
    ];
    const all = [
      ...go(front, [{ translate: "0px 0px", scale: 1 }, { translate: `${dx}px ${dy}px`, scale: b / a }], [0, 180]),
      ...go(back, [{ translate: `${-dx}px ${-dy}px`, scale: a / b }, { translate: "0px 0px", scale: 1 }], [-180, 0]),
    ];
    shade(!backwards);
    return Promise.all(all.map(x => x.finished));
  }
  // The card at rest, in the middle, or not shown: the faces' places and turns gone.
  function rest(open) {
    for (const f of [front, back]) { f.getAnimations().forEach(a => a.cancel()); f.removeAttribute("style"); }
    flip.className = open ? "flip open" : "flip";
  }

  async function openPop(w, t, lang, tile) {
    await moving;
    if (dialog.open) return;
    on.preload?.(w.id);                                            // the game's files start loading now, so PLAY is instant (js/main.js)
    const saved = on.saved ? await on.saved(w.id) : !!w.saved;
    const shot = el("div", "tile");
    if (w.thumb) { const c = paintThumb(w.thumb, w.id, lang); c.setAttribute("role", "img"); c.setAttribute("aria-label", w.thumb.alt || w.title); shot.append(c); }
    const buttons = el("div", "buttons text-button");
    for (const b of buttonsFor(saved, t, w.cover)) buttons.append(button(b.label, w.title, () => { dialog.close(); b.open ? on.open(w.id) : on.play(w.id, b.fresh); }));
    const meta = el("p", "meta text-label");
    meta.append(el("span", "", madeOn(w.made)), el("span", "", t.madeBy(String(w.model || "").replace(/^Claude /, ""), w.minutes)));
    pop.replaceChildren(el("h2", "title text-ui", w.title), el("p", "blurb text-story", w.blurb), shot, buttons, meta);
    pop.setAttribute("aria-label", w.title);

    const canvas = tile.querySelector("canvas");
    shown = { tile, canvas };
    rest(false);
    if (canvas) front.replaceChildren(canvas);                    // the box art itself leaves its slot…
    tile.style.visibility = "hidden";                              // …and the slot stays empty while it is out
    dialog.showModal();
    pop.focus({ preventScroll: true, focusVisible: false });     // the card takes the focus, not its button: no ring on anything

    if (still.matches) { rest(true); return; }
    const p = places(tile);
    moving = turn(p, false).then(() => rest(true));
  }

  // Turned back and home: the same movement backwards, to the tile's place now (the page may have scrolled under the dialog).
  async function closePop() {
    await moving;
    if (!dialog.open || !shown) return;
    if (still.matches) { dialog.close(); return; }
    const p = places(shown.tile, back.getBoundingClientRect());   // (from where it is)
    flip.classList.remove("open");
    moving = turn(p, true).then(() => {
      putBack();                                                   // (first: the focus goes back to the tile, which must be shown)
      dialog.close();
    });
    await moving;
  }

  // The box art back in its slot, the slot shown, the card at rest (on every close, animated or not).
  function putBack() {
    if (!shown) return;
    const { tile, canvas } = shown; shown = null;
    if (canvas) tile.append(canvas);
    tile.style.visibility = "";
    rest(false);
  }

  // The day a world was made, as on the popup's foot: 22/10/2026 in both languages.
  function madeOn(iso) {
    const [y, m, d] = String(iso || "").split("-");
    return d ? `${d}/${m}/${y}` : "";
  }

  // One element with a class and text.
  function el(tag, cls, text) { const e = document.createElement(tag); e.className = cls; if (text !== undefined) e.textContent = text; return e; }

  // A card's button: its label in capitals (.text-button, typography.css), named for the world, and what a click does.
  function button(label, title, click) {
    const b = el("button", "play key", label);
    b.type = "button"; b.setAttribute("aria-label", `${label}: ${title}`); b.addEventListener("click", click);
    return b;
  }

  switcher.querySelectorAll("button").forEach(b => b.addEventListener("click", () => on.homeLanguage(b.dataset.lang)));

  return {
    // Draw the list: data = { lang, pack, worlds: [{ id, title, blurb, made, model, minutes, thumb: { draw, alt, x }, boxart, saved, cover }], failed },
    // newest first. (made, model, minutes: the popup's foot; minutes may be null, for worlds built before it was kept.)
    // failed: a game's files didn't load: a short line says so above the list.
    update({ lang, pack, worlds, failed = false }) {
      const t = pack.home;
      switcher.querySelectorAll("button").forEach(b => {                 // the switch: the current language is pressed
        b.setAttribute("aria-pressed", String(b.dataset.lang === lang)); b.setAttribute("aria-label", t.language(b.dataset.lang));
      });
      version.textContent = "v" + VERSION;
      version.setAttribute("aria-label", `${t.version} ${VERSION}`);
      subtitle.textContent = t.subtitle;
      about.firstChild.textContent = t.about + " ";                 // "AI generated stories…", then the link to the public repository
      about.querySelector("a").textContent = t.aboutLink;
      looks.clear();                                                // (the canvases of the last drawing are gone)
      if (!worlds.length) { column.replaceChildren(el("p", "none text-story", t.none)); return; }
      const list = el("ul", "list boxes"), queue = [], run = ++drawing;
      list.setAttribute("role", "list");                           // (a list with no bullets loses its role in Safari)
      for (const w of worlds) {
        // The box art alone in the card's square (its border and padding); a click opens the game's popup.
        const card = el("li", "card box"), open = el("button", "box-open ring");
        open.type = "button"; open.setAttribute("aria-label", w.title); open.setAttribute("aria-haspopup", "dialog");
        // Painted one box a frame, the first at once: the grid shows straight away and fills in (17 November 2026: all of them first, a wait).
        queue.push(() => { const c = w.boxart ? paintBox(w.boxart, w.id, lang) : w.thumb ? paintPlain(w.thumb, w.title, w.id, lang) : null; if (c) { c.setAttribute("aria-hidden", "true"); open.append(c); } });
        open.addEventListener("click", () => openPop(w, t, lang, open));
        card.append(open);
        list.append(card);
      }
      column.replaceChildren(...(failed ? [Object.assign(el("p", "none text-story", t.loadFailed), { role: "status" })] : []), list);
      const next = () => { if (run !== drawing || !queue.length) return; queue.shift()(); if (queue.length) requestAnimationFrame(next); };
      next();
    }
  };
}
