// The player (MUSIC.md, "The performance", "The room", "What reacts"): a world's melody played as js/melody.js reads it, with the
// game's frame. The melody goes round: a round is as long as the whole melody, with the accompaniment in that round's manner and,
// every `performance.visits` rounds, one visit (a phrase alone, a pair of neighbours or the whole melody), whose phrases come in on
// the beats they hold in the whole melody, over the accompaniment's same bars. The room changes only how it is heard: its shape (the
// echo and the colour) and its background, crossfaded; walking never restarts the melody. And the reactions (an ending, sleep,
// night, unwell, the wobble and the echo), the sounds, and the frame itself (the low-pass, the compressor, the reverb, the limiter,
// the shared pitch every note follows). Plain functions of an AudioContext: no globals, no knowledge of the game (it is given a
// world's music as read, its id and a room, never the state; it is told "an ending", "a death", "night", "awake", "unwell",
// "wobble", "echo", never why). It never pauses by itself when the page looks hidden: the game's piece (ui/sound.js) does that.
// Every number is the spec's (content/music.js).
//
//   createClockwork(S) — what plays when, as numbers: pure, no audio, driven by a clock it is given (tests/sound.test.js).
//   createPlayer(ctx, S, opts) — the clockwork made sound: { play(music, worldId, roomId), room(id), stop(fade), hush(on),
//                                ending({ death }), wake(), night(on), unwell(level), wobble(on), echo(on), mute(part, on), muted(),
//                                comes(on), volume(part, v), sounds(list, key), info() }
//                                Every part plays at the gain its level gives (content/levels.js), worked out as it is first played.
//   pitchOf(level, wobble, S) — the shared pitch for a level of unwell and the wobble, as numbers (cents, Hz).
//   restingAt(now, start, C) — comes and goes: whether the music rests now.
// And openAudio(ctx): the AudioContext made or woken inside a tap (the rules browsers set: MUSIC.md, "The browser's rules").

import { INSTRUMENTS, DEFAULTS, accompanimentOf, mannerOf, orderOf, eventsOf, keyOf } from "../../js/melody.js?v=0.106.1";
import { makeKit, playEvent, gain, filt, chain } from "./synth.js?v=0.106.1";
import { makeTone } from "./tones.js?v=0.106.1";
import { makeColour } from "./colours.js?v=0.106.1";
import { playSounds } from "./sounds.js?v=0.106.1";
import { createLevels } from "./loudness.js?v=0.106.1";
import { instrumentPart, tonePart, soundParts, soundId, soundOf, underOf, octavesOf } from "./parts.js?v=0.106.1";
import SHARED from "../../content/levels.js?v=0.106.1";

// ---- The clockwork: what plays when ------------------------------------------------------------------------------------------

// Comes and goes: resting (only the background) for `off` seconds after each `on` seconds of music, from `start`.
export const restingAt = (now, start, C) => (now - start) % (C.on + C.off) >= C.on;

// The pitch every note follows (S.reactions): unwell (level 1 or 2) sits `detune` cents flat with a slow drift; the wobble sways
// it ± `depth` cents. As numbers: { flat, drift: [rate, depth], wobble: [rate, depth], glide: { flat, wobble } }; all 0 when well
// and steady (and at an ending, whose melody is as written).
export function pitchOf(level, wobble, S) {
  const U = S.reactions.unwell, W = S.reactions.wobble;
  return { flat: level ? U.detune : 0, drift: [U.drift[0], level ? U.drift[1] : 0], wobble: [W.rate, wobble ? W.depth : 0],
           glide: { flat: U.glide, wobble: W.glide } };
}

// What plays when, from a clock it is given (seconds). Each round is planned as it comes due: its accompaniment and its visit, as
// notes at their times ({ part: "melody" | "accompaniment", voice: { name, under, inst, scale, key, octave, beat }, e, t, share });
// night and unwell hold the accompaniment to the sparest manner, worse than unwell slows the round and lowers the melody, the echo
// doubles the visit a beat late, each from the next round; waking makes the next visit the whole melody. An ending: what was
// coming fades with the accompaniment, then the whole melody once (a death: slower and lower), then `over`.
export function createClockwork(S) {
  const R = S.reactions;
  let music = null, worldId = "", order = [], turn = 0, visits = 0, next = Infinity, queue = [], round = null, ended = null;
  let wakeWhole = false, night = false, unwell = 0, wobble = false, echo = false, comes = true, cycle = 0, resting = false;
  const voiceOf = (name, under, octave, beat) => ({ name, under, inst: soundOf(name, under), scale: music.melody.scale, key: keyOf(worldId), octave, beat });
  const at = (events, t0, beat, part, voice, share = 1, out = []) => {
    let t = t0;
    for (const e of events) { if (!e.rest) out.push({ part, voice, e, t, share }); t += e.beats * beat; }
    return out;
  };
  // The round starting at t0: its manner, its visit (or none), its notes.
  function plan(t0) {
    const m = music.melody, worse = unwell >= 2, slow = worse ? R.unwell.worse.slower : 1, beat = 60 / m.tempo * slow;
    const manner = night ? R.night.manner : unwell ? R.unwell.manner : mannerOf(turn);
    const down = Math.min(night ? R.night.octave : 0, worse ? R.unwell.worse.octave : 0);
    let visit = null;
    if (turn % S.performance.visits === 0) {
      visit = wakeWhole ? order.find(v => v.kind === "whole") ?? order[0] : order[visits++ % order.length];
      wakeWhole = false;
    }
    const notes = [], under = accompanimentOf(m, manner);
    if (under) at(under.events, t0, beat, "accompaniment", voiceOf(under.instrument, true, under.octave, beat), 10 ** (-under.db / 20), notes);
    if (visit) {
      const v = voiceOf(m.instrument, false, INSTRUMENTS[m.instrument].octave + down, beat), from = t0 + visit.offset * beat;
      at(eventsOf(m, visit), from, beat, "melody", v, 1, notes);
      if (echo) at(eventsOf(m, visit), from + R.echo.beats * beat, beat, "melody", v, R.echo.level, notes);
    }
    return { turn: turn++, at: t0, end: t0 + m.beats * beat, beat, manner, visit, down, slow, echo: !!(visit && echo), notes };
  }
  const add = (notes) => { queue.push(...notes); queue.sort((a, b) => a.t - b.t); };
  const clock = {
    get music() { return music; },
    get round() { return round; },                 // the round playing (or last planned): { turn, at, end, manner, visit, … }
    get next() { return next; },                   // when the next round starts
    get ended() { return ended; },                 // the ending under way: { death, out, at, over, done }, or null
    get night() { return night; }, get unwell() { return unwell; }, get wobble() { return wobble; }, get echo() { return echo; },
    get resting() { return resting; },
    // The pitch every note follows now (pitchOf): steady at an ending, whatever it was told.
    get pitch() { return ended ? pitchOf(0, false, S) : pitchOf(unwell, wobble, S); },
    // A world's melody starts (music: js/melody.js musicOf's, its melody not null): its first round `performance.first` from now.
    start(m, id, now) {
      music = m; worldId = id; order = orderOf(m.melody, id); turn = 0; visits = 0; queue = []; round = null; ended = null; wakeWhole = false;
      next = now + S.performance.first;
    },
    stop() { music = null; queue = []; round = null; ended = null; next = Infinity; resting = false; },
    comes(on, now) { comes = on; cycle = now; },
    setNight(on) { night = !!on; },
    setUnwell(level) { unwell = Math.max(0, Math.min(2, level | 0)); },
    setWobble(on) { wobble = !!on; },
    setEcho(on) { echo = !!on; },
    // Awake again: out of any rest, the comes-and-goes cycle from now, the next visit the whole melody. → false once it has ended.
    wake(now) {
      if (!music || ended) return false;
      resting = false; cycle = now; wakeWhole = true;
      return true;
    },
    // The story has ended: what was coming in the next `out` seconds still plays (fading), nothing after; then after a breath the
    // whole melody once, as written, on its own (a death: slower and an octave lower); then `over`.
    end(now, death = false) {
      if (!music || ended) return ended;
      const E = R.ending, m = music.melody, beat = 60 / m.tempo * (death ? E.death.slower : 1), t0 = now + E.out + E.breath;
      queue = queue.filter(n => n.t < now + E.out);
      const v = voiceOf(m.instrument, false, INSTRUMENTS[m.instrument].octave + (death ? E.death.octave : 0), beat);
      add(at(m.events, t0, beat, "melody", v));
      ended = { death: !!death, out: now + E.out, at: t0, over: t0 + m.beats * beat, done: false };
      next = Infinity; resting = false;
      return ended;
    },
    // Everything due by now + `ahead`: { notes, round: a round starting (or null), rest: true / false when the music goes or comes
    // back (undefined: no change), over: true once, when an ending's melody has ended (silence from now) }. A note due longer ago
    // than `late` is let go (the page was held up).
    advance(now) {
      const out = { notes: [], round: null, rest: undefined, over: false }, ahead = now + S.scene.ahead;
      if (!music) return out;
      while (!ended && next < ahead) { round = out.round = plan(next); next = round.end; add(round.notes); }
      let i = 0;
      for (; i < queue.length && queue[i].t < ahead; i++) if (queue[i].t >= now - S.scene.late) out.notes.push(queue[i]);
      if (i) queue = queue.slice(i);
      if (ended) { if (!ended.done && now >= ended.over) { ended.done = true; out.over = true; } return out; }
      const want = comes && restingAt(now, cycle, S.comes);
      if (want !== resting) { resting = want; out.rest = want; }
      return out;
    }
  };
  return clock;
}

// ---- The audio -------------------------------------------------------------------------------------------------------------------

// An iPhone or iPad (an iPad says "Macintosh" and has a touch screen).
const appleMobile = () => typeof navigator !== "undefined" &&
  (/iPhone|iPad/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1));

// The AudioContext, made (or woken) inside a tap: synchronously, nothing awaited before it. On an iPhone or iPad the music plays
// through the silent switch (`playback`, where Safari has `navigator.audioSession`), set before the page's first context of any kind
// (nothing else makes one: the game measures nothing while it plays); a one-sample buffer unlocks iOS. Returns the context
// (`existing` if given).
export function openAudio(existing) {
  let ctx = existing;
  if (!ctx) {
    if (appleMobile() && navigator.audioSession) { try { navigator.audioSession.type = "playback"; } catch (e) {} }
    ctx = new (window.AudioContext || window.webkitAudioContext)();
  }
  const b = ctx.createBuffer(1, 1, ctx.sampleRate), sb = ctx.createBufferSource(); sb.buffer = b; sb.connect(ctx.destination); sb.start();
  if (ctx.state !== "running") ctx.resume().catch(() => {});      // (whether it runs is the caller's to watch: ctx.state)
  return ctx;
}

// The player on a context. opts.comes: comes and goes on (the game's default); opts.buses: the music's, the background's and the
// sounds' gains to start at (the game's: the sound panel's sliders, ui/soundpanel.js; default the spec's).
export function createPlayer(ctx, S, { comes = true, buses = S.buses } = {}) {
  const kit = makeKit(ctx, S), E = S.reactions.ending;

  // ---- The frame, made once: mix → low-pass → compressor → hush → master → out → limiter → speakers. The echo from the mix back
  // into the low-pass; the music (the melody and the accompaniment, through the room's colour) through the gate (comes and goes) into
  // the mix, the background straight in. The sounds on a bus of their own, through their own low-pass, straight to `out`: heard
  // whether the music plays or not, never hushed nor faded with the music. The limiter only so stacked sounds never clip.
  const master = gain(ctx, 0), hushed = gain(ctx, 1), out = gain(ctx, 1);
  const lp = filt(ctx, "lowpass", S.lowpass.frequency, S.lowpass.q);
  const comp = ctx.createDynamicsCompressor(); comp.threshold.value = S.compressor.threshold; comp.ratio.value = S.compressor.ratio;
  const L = S.loudness.limiter, limiter = ctx.createDynamicsCompressor();
  limiter.threshold.value = L.threshold; limiter.knee.value = L.knee; limiter.ratio.value = L.ratio; limiter.attack.value = L.attack; limiter.release.value = L.release;
  chain(lp, comp, hushed, master, out, limiter); limiter.connect(ctx.destination);
  const sfx = gain(ctx, buses.sounds); chain(sfx, filt(ctx, "lowpass", S.sounds.lowpass, S.lowpass.q), out);
  const mix = gain(ctx, 1); mix.connect(lp);
  const R = S.reverb, len = Math.floor(ctx.sampleRate * R.seconds), ir = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, R.decay); }
  const rev = ctx.createConvolver(); rev.buffer = ir; const wet = gain(ctx, R.wet);
  mix.connect(rev); rev.connect(wet); wet.connect(lp);
  const gate = gain(ctx, 1); gate.connect(mix);
  const musicBus = gain(ctx, buses.music); musicBus.connect(gate);
  const toneBus = gain(ctx, buses.tone); toneBus.connect(mix);
  // The music's own two parts (mutes: the debug panel's), into one input that feeds the room's colour.
  const musicIn = gain(ctx, 1), parts = { melody: gain(ctx, 1), accompaniment: gain(ctx, 1) };
  for (const g of Object.values(parts)) g.connect(musicIn);
  const mutes = { melody: false, accompaniment: false, background: false };

  // ---- The pitch every note follows (pitchOf): a steady offset (unwell's detune), a very slow drift and the wobble, summed into
  // each note's detune (synth.js, note: kit.pitch).
  const flat = ctx.createConstantSource(); flat.offset.value = 0; flat.start();
  const pitch = gain(ctx, 1); flat.connect(pitch);
  const drift = gain(ctx, 0), wob = gain(ctx, 0);
  lfoOf(S.reactions.unwell.drift[0], drift); lfoOf(S.reactions.wobble.rate, wob);
  drift.connect(pitch); wob.connect(pitch);
  pitch.connect(gain(ctx, 0)).connect(ctx.destination);      // (always rendered, so its glides run with no note sounding to pull it)
  kit.pitch = pitch;
  function lfoOf(rate, to) { const o = ctx.createOscillator(); o.frequency.value = rate; o.connect(to); o.start(); return o; }
  let pitched = "";                                          // the pitch last glided to (so a redraw doesn't restart the glide)
  function retune() {
    const p = clock.pitch, key = JSON.stringify(p);
    if (key === pitched) return;
    pitched = key;
    fadeTo(flat.offset, p.flat, p.glide.flat); fadeTo(drift.gain, p.drift[1], p.glide.flat); fadeTo(wob.gain, p.wobble[1], p.glide.wobble);
  }
  const fadeTo = (param, v, secs) => { const t = ctx.currentTime; param.cancelScheduledValues(t); param.setValueAtTime(param.value, t); param.linearRampToValueAtTime(v, t + secs); };

  // ---- Levels: each part's gain from its level (content/levels.js), worked out once as it is first played (a part with none: 1,
  // as written).
  const levels = createLevels(S, SHARED.parts), gains = new Map();
  const gainOf = (id, part) => { if (!gains.has(id)) gains.set(id, levels.gain(part()) ?? 1); return gains.get(id); };
  const voiceGain = (v) => gainOf(`${v.name} ${v.octave} ${v.under}`, () => instrumentPart(S, v.name, v.octave, v.under));
  const toneGain = (name) => gainOf("tone " + name, () => tonePart(S, name));
  const soundGain = (p, root) => gainOf(`sound ${root} ${soundId(p)}`, () => soundParts(S, root).get(soundId(p)) ?? { key: "" });
  // The parts a melody and its rooms play with no level (there should be none: each plays as written).
  const missing = (m) => {
    if (!m) return [];
    const name = m.melody.instrument, u = underOf(name);
    const want = [...octavesOf(S, name).map(o => instrumentPart(S, name, o)), instrumentPart(S, u.name, u.octave, true),
      ...[...new Set(Object.values(m.rooms).map(r => r.background))].filter(b => S.tones[b]).map(b => tonePart(S, b))];
    return want.filter(p => !levels.has(p.key)).map(p => p.label);
  };

  // The most the limiter has pulled down, in dB (info: it should barely act), from `settle` s after the player is made: Chromium's
  // compressor reports a large reduction as it starts, whatever it is given.
  let deepest = 0;
  const settle = ctx.currentTime + 3;
  const reduction = () => (typeof limiter.reduction === "number" ? limiter.reduction : limiter.reduction?.value ?? 0);   // (old Safari: a param)

  const clock = createClockwork(S);
  let scene = null, timer = null, playing = false, comesOn = comes, hushOn = false, lastSounds = null, told = null;

  // ---- The room: its shape's colour (the music through it) and echo, and its background, faded in over the crossfade; the room
  // before fades out. The melody goes on underneath: only how it is heard changes.
  function startScene(room, fade) {
    const t0 = ctx.currentTime + S.scene.lead, shape = S.shapes[room.shape] ?? S.shapes[DEFAULTS.shape];
    const colour = makeColour(kit, shape.colour), cbus = gain(ctx, 0), tbus = gain(ctx, 0), tone = gain(ctx, mutes.background ? 0 : 1);
    musicIn.connect(colour.input); colour.output.connect(cbus); cbus.connect(musicBus);
    tbus.connect(tone); tone.connect(toneBus);
    const bg = S.tones[room.background] ? makeTone(kit, room.background, tbus, toneGain(room.background)) : null;
    for (const b of [cbus, tbus]) { b.gain.setValueAtTime(0, t0); b.gain.linearRampToValueAtTime(1, t0 + fade); }
    wet.gain.setTargetAtTime(shape.echo, t0, R.follow);
    return { room, colour, cbus, tbus, tone, bg, toneTo: t0 };
  }
  function stopScene(a, fade) {
    const t = ctx.currentTime, P = S.scene;
    for (const b of [a.cbus, a.tbus]) { b.gain.cancelScheduledValues(t); b.gain.setValueAtTime(b.gain.value, t); b.gain.linearRampToValueAtTime(0, t + fade); }
    a.bg?.stop(t + fade + P.toneStop); a.colour.stop(t + fade + P.colourStop);
    setTimeout(() => { try { musicIn.disconnect(a.colour.input); } catch (e) {} for (const n of [a.cbus, a.tbus, a.tone]) n.disconnect(); a.colour.close(); a.bg?.close(); }, (fade + P.release) * 1000);
  }
  const roomOf = (id) => clock.music?.rooms[id] ?? { shape: DEFAULTS.shape, background: DEFAULTS.background };
  const same = (a, b) => a.shape === b.shape && a.background === b.background;

  // The scheduler, every `scene.every` ms: what is due, made sound.
  function tick() {
    if (!playing) return;
    const now = ctx.currentTime, due = clock.advance(now), ahead = now + S.scene.ahead;
    for (const n of due.notes) playEvent(kit, parts[n.part], n.voice, n.e, n.t, n.share * voiceGain(n.voice));
    if (now > settle) deepest = Math.min(deepest, reduction());
    if (scene?.bg && scene.toneTo < ahead) { scene.bg.tick(Math.max(scene.toneTo, now), ahead); scene.toneTo = ahead; }
    if (due.rest !== undefined) gate.gain.setTargetAtTime(due.rest ? 0 : 1, now, S.comes.fade);
    if (due.over) stop(E.after);                             // the ending's melody is over: silence (until play() again)
  }
  // Silence, fading out.
  function stop(fade = S.master.off) {
    if (!playing) return;
    playing = false;
    clearInterval(timer); timer = null;
    fadeTo(master.gain, 0, fade);
    if (scene) stopScene(scene, fade);
    scene = null; clock.stop();
  }
  const ungate = () => { const t = ctx.currentTime; gate.gain.cancelScheduledValues(t); gate.gain.setTargetAtTime(1, t, S.comes.fade); };

  return {
    ctx,
    get playing() { return playing; },
    // A world's melody (music: js/melody.js musicOf's, with a melody), from a room: from silence, or afresh (another world, a new game).
    play(music, worldId, roomId) {
      const now = ctx.currentTime;
      if (!playing) { master.gain.cancelScheduledValues(now); master.gain.setValueAtTime(S.master.level, now); }
      playing = true;
      clock.comes(comesOn, now); gate.gain.cancelScheduledValues(now); gate.gain.setValueAtTime(1, now);
      fadeTo(parts.accompaniment.gain, mutes.accompaniment ? 0 : 1, 0.05);
      if (scene) stopScene(scene, S.scene.crossfade);
      clock.start(music, worldId, now); told = null;
      scene = startScene(roomOf(roomId), S.scene.crossfade);
      retune();
      clearInterval(timer); timer = setInterval(tick, S.scene.every); tick();
    },
    // Another room: its shape and background crossfaded in, when they differ; the melody goes on. (Not once the story has ended.)
    room(roomId) {
      if (!playing || clock.ended) return;
      const r = roomOf(roomId);
      if (scene && same(scene.room, r)) return;
      if (scene) stopScene(scene, S.scene.crossfade);
      scene = startScene(r, S.scene.crossfade);
      tick();
    },
    stop,
    // Everything faded out (sleep) and back in; the music goes on underneath.
    hush(on) { const H = S.reactions.sleep; hushOn = !!on; fadeTo(hushed.gain, on ? 0 : 1, on ? H.out : H.back); },
    // An ending: the accompaniment fades out, the background with the picture, then the whole melody once (a death: slower and
    // lower), then silence; play() starts the music again. → the ending (clockwork, end), or null.
    ending({ death = false } = {}) {
      if (!playing || clock.ended) return null;
      const e = clock.end(ctx.currentTime, death);
      fadeTo(parts.accompaniment.gain, 0, E.out);
      if (scene) fadeTo(scene.tbus.gain, 0, E.tone);
      retune(); ungate(); tick();
      return e;
    },
    // Awake again: the next visit the whole melody. → whether it will come.
    wake() {
      if (!playing || !clock.wake(ctx.currentTime)) return false;
      ungate();
      return true;
    },
    night(on) { clock.setNight(on); },
    unwell(level) { clock.setUnwell(level); retune(); },
    wobble(on) { clock.setWobble(on); retune(); },
    echo(on) { clock.setEcho(on); },
    // The melody, the accompaniment or the background silenced, or heard again (the debug panel).
    mute(part, on) {
      if (!(part in mutes)) return;
      mutes[part] = !!on;
      const node = part === "background" ? scene?.tone : parts[part];
      if (node && !(part === "accompaniment" && clock.ended)) node.gain.setTargetAtTime(on ? 0 : 1, ctx.currentTime, 0.05);
    },
    muted: () => ({ ...mutes }),
    comes(on) { comesOn = !!on; clock.comes(comesOn, ctx.currentTime); },
    // The music's, the background's or the sounds' level (the sound panel's sliders).
    volume(part, v) { ({ tone: toneBus, sounds: sfx }[part] ?? musicBus).gain.setTargetAtTime(v, ctx.currentTime, 0.1); },
    // Sounds (ui/sound/sounds.js): each { kind, material, weight }, in the list's order, a little apart, in the key given
    // ({ root, scale }: the melody's, or S.sounds.key). Whether the music plays or not.
    sounds(list, key = S.sounds.key) {
      if (!list.length) return;
      playSounds(kit, sfx, list, key, ctx.currentTime + S.sounds.lead, (p) => soundGain(p, key.root));
      lastSounds = { kinds: list.slice(0, S.sounds.most).map(s => s.kind + (s.material ? " (" + s.material + ")" : "")), at: ctx.currentTime };
    },
    // What plays now: for the debug panel.
    info() {
      return { playing, now: ctx.currentTime, state: ctx.state, round: clock.round, next: clock.next, room: scene?.room ?? null,
               resting: clock.resting, hushed: hushOn, night: clock.night, ending: clock.ended, unwell: clock.unwell, wobble: clock.wobble,
               echo: clock.echo, pitch: clock.pitch, tuning: { flat: flat.offset.value, wobble: wob.gain.value },   // the pitch as it is now, in cents
               mutes: { ...mutes }, sounds: lastSounds, levels: (told ??= { shared: Object.keys(SHARED.parts).length, missing: missing(clock.music) }),
               limiter: { now: reduction(), deepest },
               buses: { music: musicBus.gain.value, tone: toneBus.gain.value, sounds: sfx.gain.value } };   // the sound panel's sliders as gains
    }
  };
}
