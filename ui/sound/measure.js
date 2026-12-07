// The measuring (MUSIC.md, "Even loudness"): each part rendered offline by the code that plays it live, and its perceived loudness
// weighed (ui/sound/loudness.js). Done once, by the developer's tool (`python3 game/tools/music/levels.py`, which writes
// content/levels.js: generated, never written by hand), never while playing; a world carries no levels.
// Browser only (an OfflineAudioContext). Each part's randomness (noise, a door's layers) is seeded from its key, so a part measures
// the same every time and the file changes only when a part does; a part with chance in it is rendered `loudness.renders` times,
// each seeded apart, and averaged. One render at a time, each let go before the next.
//
//   render(part, seed) → { full, phone }           one render, weighed: mean squares
//   sharedLevels(S, onPart) → { key: level }       every part's level [full, phone] in dB, one after another (onPart(part, level, i,
//                                                  n): progress)

import S0 from "../../content/music.js?v=0.120.0";
import { weighSlices, hash, toDb } from "./loudness.js?v=0.120.0";
import { fixedParts } from "./parts.js?v=0.120.0";

const RATE = 44100;
const round = (v) => Math.round(v * 100) / 100;

// Math.random, seeded (mulberry32), while fn runs: a part's graph is built synchronously, so this covers all its randomness.
function seeded(seed, fn) {
  const was = Math.random;
  let a = seed >>> 0;
  Math.random = () => { a = (a + 0x6d2b79f5) >>> 0; let t = Math.imul(a ^ (a >>> 15), a | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  try { return fn(); } finally { Math.random = was; }
}

export async function render(part, seed = 0, rate = RATE) {
  const Offline = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  const ctx = new Offline(1, Math.ceil(rate * part.seconds), rate);       // the three-argument form: Safari's prefixed one takes only this
  seeded(parseInt(hash(part.key), 16) + seed, () => part.play(ctx, ctx.destination));
  const buf = await new Promise((resolve, reject) => {
    ctx.oncomplete = (e) => resolve(e.renderedBuffer);                     // (old Safari: an event, no promise)
    const p = ctx.startRendering();
    if (p && p.then) p.then(resolve, reject);
  });
  const { full, phone } = weighSlices(buf.getChannelData(0), buf.sampleRate, part.slices);
  return { full: 10 ** (full / 10), phone: 10 ** (phone / 10) };
}

// Each part's level: its renders' mean squares averaged, in dB.
async function measureParts(parts, onPart = () => {}, S = S0) {
  const out = {};
  for (const [i, p] of parts.entries()) {
    if (out[p.key]) continue;
    const n = p.chance ? S.loudness.renders : 1;
    let full = 0, phone = 0;
    for (let k = 0; k < n; k++) {
      const r = await render(p, k);
      full += r.full / n; phone += r.phone / n;
      await new Promise(res => setTimeout(res, 0));                        // (the page breathes between renders)
    }
    out[p.key] = [round(toDb(full)), round(toDb(phone))];
    onPart(p, out[p.key], i, parts.length);
  }
  return out;
}

export const sharedLevels = (S = S0, onPart) => measureParts(fixedParts(S), onPart, S);
