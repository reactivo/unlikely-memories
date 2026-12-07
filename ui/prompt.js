// Command line: shows what you type, sends it on Enter, keeps itself focused (on a computer; see focus()). (It's always on screen: layout.css.)
// The real <input> is invisible on top; the visible line (pixel font + block cursor) mirrors it.
// The line is a box (Diego, 29 Nov 2026, from his Figma design): empty, it shows a faint placeholder ("What do you want to do?")
// after the cursor, and the whole line is faint; typing, it is yellow and the ↵ at its right end (a send button) is bright.
// The form's data-empty says which (ui/prompt.css).

import { makeHistory } from "./history.js?v=0.122.0";
import { touch } from "./media.js?v=0.122.0";

// Earlier commands (↑ / ↓): the commands run, typed or clicked (js/turn.js runCommand calls remember()), kept for this visit to the page (ui/history.js). This module
// is created once, so they carry across a new game and a loaded one; they are never saved.

// Set up the command line on its <form>. Returns update(), focus(), remember(), typing() and clear().
export function mount(root, on) {
  const cmd = root.querySelector("#cmd"), placeholder = root.querySelector("#prompt-placeholder"), line = root.querySelector(".line");
  const before = line.querySelector(".before"), cursor = line.querySelector(".cursor"), after = line.querySelector(".after");

  // The visible line, drawn from the input: the text before the cursor, the letter under it (in the block, inverted: prompt.css),
  // the text after. A selection is the block stretched over the selected letters; at the end of the line the block is empty.
  // (Diego, 1 Dec 2026: "there's no indication on where the cursor is". Earlier the block sat after the last letter, always.)
  // The invisible input lies exactly over the visible text (the same font, size and start), so a click lands on the letter
  // under the pointer; the line scrolls with the input when the text is wider than the box.
  function draw() {
    const v = cmd.value, a = cmd.selectionStart ?? v.length, b = cmd.selectionEnd ?? a;
    before.textContent = v.slice(0, a);
    cursor.textContent = a === b ? v.slice(a, a + 1) : v.slice(a, b);
    after.textContent = v.slice(a === b ? a + 1 : b);
    root.toggleAttribute("data-empty", v === "");                 // the placeholder and the faint line (prompt.css)
    root.toggleAttribute("data-selecting", a !== b);
    line.scrollLeft = cmd.scrollLeft;
  }
  const drawSoon = () => requestAnimationFrame(draw);            // after the browser has moved the cursor
  for (const ev of ["input", "keyup", "select", "click", "focus", "scroll"]) cmd.addEventListener(ev, ev === "input" ? draw : drawSoon);
  cmd.addEventListener("keydown", drawSoon);
  document.addEventListener("selectionchange", () => { if (document.activeElement === cmd) draw(); });
  draw();

  // Touch screens (a phone or tablet: no hover, a coarse pointer; asked of the device, not of the window's width):
  // focusing the input opens the on-screen keyboard, which covers half the screen. So on touch the game never focuses
  // the line by itself (not on a tap in the story or the picture, not after a button, a panel or a new game): the
  // keyboard opens only when the player taps the command line, and the input itself takes that tap.

  // The line is focused only when the player chooses it (Diego, 1 Dec 2026: it was kept focused all the time on a computer, so
  // its focused look meant nothing): a click or tap on it, Tab, or typing a letter anywhere on the page (that letter lands in
  // it). `chosen` remembers that choice: a click anywhere else ends it, and while it lasts, the line gets the focus back after
  // what took it for a moment (a command sent with ↵, the options or the map closing, the window coming back). focus() is
  // that "back": every caller, in this file, js/main.js and the panels, goes through it. Never on touch screens, where focusing
  // opens the keyboard: there only the player's tap on the line does.
  let chosen = false;
  function focus() {
    if (touch.matches || !chosen) return;
    if (document.activeElement !== cmd) cmd.focus({ preventScroll: true });
  }
  cmd.addEventListener("focus", () => { chosen = true; });
  // Leaving the line puts its cursor at the end: a letter typed later, anywhere, adds to the end and never replaces a selection
  // left behind. (A click on the text still puts the cursor where it lands.)
  cmd.addEventListener("blur", () => { cmd.setSelectionRange(cmd.value.length, cmd.value.length); draw(); });
  window.addEventListener("focus", focus);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) focus(); });
  // A press outside the line (not in a panel or a popover, which close back to it) ends the choice.
  document.addEventListener("pointerdown", (e) => {
    if (!root.contains(e.target) && !e.target.closest("[popover], dialog")) chosen = false;
  });
  // A click with the mouse on a button leaves no focus on it: Enter, meant for the line, must not press it again. (Tab and
  // Enter or Space on a button keep the focus there, as they should: e.detail is 0 for those.) Not inside an open popover
  // or a dialog, which keep their focus. The directions and the inventory are popovers too, but on a wide window they are
  // shown in the strip, not open: there a button is like any other. (Diego, 3 Dec 2026: after a click on an inventory item,
  // typing went nowhere and only lit the item's focus ring.)
  const opened = "[popover]:popover-open, dialog";
  document.addEventListener("click", (e) => {
    const b = e.detail && e.target.closest("button, [role=button]");
    if (b && document.activeElement === b && !b.closest(opened)) b.blur();
  });
  // A click or tap anywhere on the box (the ">", the empty space, the placeholder) takes the line; on the text itself the
  // input lies on top and takes the click, placing the cursor. A tap on ↵ sends (the form's submit) instead.
  root.addEventListener("click", (e) => {
    if (e.target === cmd || e.target.closest("button, [role=button], a")) return;
    chosen = true;
    if (touch.matches) cmd.focus();                               // (letting the browser scroll it into view, above the keyboard)
    else { cmd.focus({ preventScroll: true }); cmd.setSelectionRange(cmd.value.length, cmd.value.length); }
    draw();
  });
  // While you type on a touch screen, a tap on a button in the story or on the line (↵) keeps the keyboard open: the tap
  // would take focus from the line, the keyboard closing changed the page under the finger, and the click was lost (Diego's
  // iPhone, 28 Oct 2026).
  document.addEventListener("mousedown", (e) => {
    if (touch.matches && document.activeElement === cmd && e.target.closest(".log [role=button], .prompt [role=button], .log button, .prompt button")) e.preventDefault();
  });
  document.addEventListener("keydown", (e) => {
    if (e.target === cmd || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.target.closest && e.target.closest(opened)) return;      // (an open panel keeps its keys: above)
    if (e.target.closest && e.target.closest("button, [role=button], select") && (e.key === "Enter" || e.key === " " || e.key === "Tab")) return;
    // A letter (or an accent key, which starts one: ´ then e) typed with focus elsewhere goes to the line, and chooses it.
    if (e.key.length === 1 || e.key === "Dead" || e.key === "Backspace" || e.key === "Enter") { chosen = true; focus(); }
  });
  cmd.addEventListener("input", () => earlier.edited());           // (the line itself is drawn by draw(), above)
  // ↑ / ↓ step through earlier commands. These are handled here and not in ui/keys.js on purpose: that table acts
  // once on key release and ignores held keys, but stepping back quickly by holding ↑ is normal, so each press and
  // each repeat acts at once. Still the command line's own keys: never with Cmd/Ctrl/Alt/Shift, nor while a panel or
  // the options are open. (Phones have no arrow keys; nothing is drawn for them.)
  const earlier = makeHistory();
  cmd.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
    if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey || document.querySelector(":popover-open")) return;
    e.preventDefault();                                            // (the arrow would move the cursor to an end)
    const recalled = e.key === "ArrowUp" ? earlier.back(cmd.value) : earlier.forward();
    if (recalled === null) return;
    cmd.value = recalled;
    cmd.setSelectionRange(recalled.length, recalled.length);               // the cursor at the end of the recalled line
    draw();
  });
  // Enter (or "send" on a phone) sends the command. While the game isn't taking input, the text stays.
  root.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!on.canSend()) return;
    const raw = cmd.value; cmd.value = "";
    draw();
    focus();                                                       // (a click on ↵ took the focus: back to the line, if chosen)
    on.submit(raw);
  });

  return {
    // On a language change: the input's label for screen readers, the placeholder and the ↵'s label.
    update(prev, next) {
      if (prev && prev.state.lang === next.state.lang) return;
      cmd.setAttribute("aria-label", next.pack.a11y.command);
      placeholder.textContent = next.pack.placeholder;
      root.querySelector(".send").setAttribute("aria-label", next.pack.a11y.send);
    },
    focus,
    // A command is being run, typed or clicked (js/turn.js runCommand): remember it for ↑ / ↓.
    remember(line) { earlier.add(line); },
    // Is something typed on the line? (The world waits while you type.)
    typing() { return cmd.value !== ""; },
    // A game starts or is loaded: nothing typed is left on the line.
    clear() { cmd.value = ""; draw(); }
  };
}
