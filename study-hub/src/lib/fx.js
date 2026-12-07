import confetti from "canvas-confetti";

const COLORS = ["#FFB547", "#FF4D4D", "#4DD9FF", "#B26CFF", "#3DF5A0", "#FFD84D"];
export const reduced = () => typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

// A small burst where the correct answer was clicked.
export function burst(el, n = 22) {
  if (reduced()) return;
  const r = el?.getBoundingClientRect?.();
  const origin = r ? { x: (r.left + r.width / 2) / window.innerWidth, y: (r.top + r.height / 2) / window.innerHeight } : { x: 0.5, y: 0.5 };
  confetti({ particleCount: n, spread: 70, startVelocity: 24, gravity: 0.9, scalar: 0.7, ticks: 60, origin, colors: COLORS, disableForReducedMotion: true });
}
export function party() {
  if (reduced()) return;
  const end = Date.now() + 900;
  (function frame() {
    confetti({ particleCount: 5, angle: 60, spread: 60, origin: { x: 0, y: 0.75 }, colors: COLORS });
    confetti({ particleCount: 5, angle: 120, spread: 60, origin: { x: 1, y: 0.75 }, colors: COLORS });
    if (Date.now() < end) requestAnimationFrame(frame);
  })();
}
export function fireworks() {
  if (reduced()) return;
  [0, 250, 500, 800].forEach((d, i) => setTimeout(() => confetti({ particleCount: 70, spread: 100, startVelocity: 38, origin: { x: 0.2 + 0.2 * i, y: 0.45 }, colors: COLORS }), d));
}
export function shake(el) { if (!el || reduced()) return; el.classList.remove("shake"); void el.offsetWidth; el.classList.add("shake"); }
