// All sounds are synthesised with Web Audio: no audio files, nothing to license.
import { useStore } from "./store";

let ctx = null;
const SOFT = 0.4; // master level for every game sound
const ac = () => { if (!ctx) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return null; ctx = new A(); } if (ctx.state === "suspended") ctx.resume(); return ctx; };
const muted = () => useStore.getState().mute;

function tone(freq, { at = 0, dur = 0.14, type = "sine", vol = 0.18, to = null } = {}) {
  const c = ac(); if (!c || muted()) return;
  vol *= SOFT; if (type === "square" || type === "sawtooth") { type = "triangle"; vol *= 1.3; } // no buzzy waveforms: they were distracting
  const t = c.currentTime + at; const o = c.createOscillator(); const g = c.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur + 0.03);
}
function noise({ at = 0, dur = 0.2, vol = 0.12, from = 2000, to = 300 } = {}) {
  const c = ac(); if (!c || muted()) return;
  vol *= SOFT * 0.7;
  const t = c.currentTime + at; const n = Math.floor(c.sampleRate * dur); const buf = c.createBuffer(1, n, c.sampleRate); const d = buf.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
  const src = c.createBufferSource(); src.buffer = buf; const f = c.createBiquadFilter(); f.type = "bandpass"; f.frequency.setValueAtTime(from, t); f.frequency.exponentialRampToValueAtTime(to, t + dur);
  const g = c.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f).connect(g).connect(c.destination); src.start(t);
}
const SCALE = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];
const note = (semi) => 523.25 * Math.pow(2, semi / 12);

export const sfx = {
  click: () => tone(420, { dur: 0.04, type: "sine", vol: 0.04 }),
  // the ding climbs with the combo
  correct: (combo = 0) => { const s = SCALE[Math.min(combo, SCALE.length - 1)]; tone(note(s), { dur: 0.12, type: "triangle", vol: 0.2 }); tone(note(s + 7), { at: 0.07, dur: 0.2, type: "sine", vol: 0.18 }); },
  wrong: () => { tone(170, { dur: 0.26, type: "sawtooth", vol: 0.13, to: 90 }); tone(120, { at: 0.02, dur: 0.26, type: "square", vol: 0.06, to: 70 }); },
  combo: (n) => { [0, 4, 7].forEach((s, i) => tone(note(s + Math.min(n, 10)), { at: i * 0.05, dur: 0.1, type: "square", vol: 0.07 })); },
  tick: (urgent) => tone(urgent ? 880 : 700, { dur: 0.04, type: "sine", vol: urgent ? 0.07 : 0.04 }),
  flip: () => noise({ dur: 0.08, vol: 0.06, from: 3000, to: 1200 }),
  whoosh: () => noise({ dur: 0.25, vol: 0.08, from: 400, to: 2600 }),
  drop: () => tone(300, { dur: 0.09, type: "sine", vol: 0.14, to: 180 }),
  hurt: () => { noise({ dur: 0.18, vol: 0.16, from: 900, to: 120 }); tone(140, { dur: 0.2, type: "sawtooth", vol: 0.1, to: 60 }); },
  hit: () => { noise({ dur: 0.12, vol: 0.14, from: 2400, to: 500 }); tone(660, { dur: 0.1, type: "square", vol: 0.08, to: 330 }); },
  star: (i = 0) => tone(note(12 + i * 4), { dur: 0.3, type: "triangle", vol: 0.16 }),
  levelUp: () => { [0, 4, 7, 12, 16].forEach((s, i) => tone(note(s), { at: i * 0.09, dur: 0.22, type: "square", vol: 0.09 })); tone(note(24), { at: 0.5, dur: 0.6, type: "triangle", vol: 0.16 }); },
  win: () => { [0, 4, 7, 12].forEach((s, i) => tone(note(s), { at: i * 0.11, dur: 0.24, type: "triangle", vol: 0.16 })); [12, 16, 19].forEach((s) => tone(note(s), { at: 0.48, dur: 0.6, type: "sine", vol: 0.1 })); },
  lose: () => { [7, 4, 0, -5].forEach((s, i) => tone(note(s - 12), { at: i * 0.16, dur: 0.3, type: "sawtooth", vol: 0.08 })); },
  record: () => { [12, 16, 19, 24, 19, 24].forEach((s, i) => tone(note(s), { at: i * 0.08, dur: 0.16, type: "square", vol: 0.08 })); },
  unlock: () => { tone(note(7), { dur: 0.12, type: "triangle", vol: 0.14 }); tone(note(14), { at: 0.1, dur: 0.3, type: "triangle", vol: 0.14 }); },
};
