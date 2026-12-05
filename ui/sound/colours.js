// The colours (MUSIC.md, "The room"): how a room's shape makes the music sound (far away in a cave, through a wall, under water, or
// clean), a chain the music goes through and the background never does. A plain function of the kit (ui/sound/synth.js): no
// globals, no knowledge of the game. Every number is the spec's (content/music.js, `colours`); a colour plays as it is (no level).
//
//   makeColour(kit, name, level) → { input, output, stop(t), close() }   close: let go of its nodes (far away's echo is a loop,
//                                                                        which some browsers never free)

import { filt, gain, lfo, chain } from "./synth.js?v=0.100.0";

export function makeColour(kit, name, level = 1) {
  const { ctx, S } = kit, P = S.colours[name];
  const input = gain(ctx, 1), output = gain(ctx, level), stops = [], loop = [];
  const keep = (...n) => stops.push(...n);
  if (name === "far_away") {                                // dull, with a long soft echo
    chain(input, filt(ctx, "lowpass", P.lowpass), gain(ctx, P.dry), output);
    const E = P.echo, d = ctx.createDelay(1); d.delayTime.value = E.delay; const fb = gain(ctx, E.feedback), lp = filt(ctx, "lowpass", E.lowpass);
    input.connect(d); d.connect(lp); lp.connect(fb); fb.connect(d); lp.connect(gain(ctx, E.level)).connect(output); loop.push(d, lp, fb);
  } else if (name === "through_wall") {                            // muffled
    const ls = filt(ctx, "lowshelf", P.shelf.frequency); ls.gain.value = P.shelf.gain;
    chain(input, filt(ctx, "lowpass", P.lowpass), ls, output);
  } else if (name === "underwater") {                              // dark, wavering, the filter ringing a little (`q`)
    const d = ctx.createDelay(0.1); d.delayTime.value = P.delay; const lp = filt(ctx, "lowpass", P.lowpass, P.q ?? 0.7);
    chain(input, d, lp, output); keep(lfo(ctx, P.warble, d.delayTime), lfo(ctx, P.sweep, lp.frequency));
  } else chain(input, output);                                     // clean
  return { input, output, stop(t) { for (const n of stops) { try { n.stop(t); } catch (e) {} } },
           close() { for (const n of [input, output, ...loop]) n.disconnect(); } };
}
