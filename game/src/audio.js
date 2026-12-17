// audio.js — small synthesized sounds, no files: a chime per find, a gutter per miss.
let ctx = null;
function ensure() {
  if (!ctx) {
    try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { ctx = null; }
  }
  if (ctx && ctx.state === "suspended") ctx.resume();
  return ctx;
}
function tone(freq, at, dur, type = "sine", gain = 0.12) {
  const ac = ensure(); if (!ac) return;
  const osc = ac.createOscillator(), amp = ac.createGain();
  osc.type = type; osc.frequency.value = freq;
  amp.gain.setValueAtTime(gain, ac.currentTime + at);
  amp.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + at + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(ac.currentTime + at); osc.stop(ac.currentTime + at + dur + 0.02);
}
export const sounds = {
  unlock() { ensure(); },
  found(streak = 1) { const base = 660 + Math.min(streak, 8) * 45; tone(base, 0, 0.16); tone(base * 1.5, 0.07, 0.22); },
  wrong() { tone(160, 0, 0.22, "triangle", 0.14); tone(118, 0.05, 0.26, "triangle", 0.1); },
  hint() { tone(880, 0, 0.14, "sine", 0.08); tone(1174, 0.1, 0.2, "sine", 0.08); },
  clear() { [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.11, 0.3)); },
  out() { [392, 330, 262, 196].forEach((f, i) => tone(f, i * 0.16, 0.34, "triangle", 0.12)); },
};
