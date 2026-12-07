// Text helpers shared by the grader and Fill the Blank.
export const clean = (s) => String(s || "").toLowerCase().replace(/[“”]/g, '"').replace(/[‘’]/g, "'").replace(/[-–—/]/g, " ").replace(/&/g, " and ").replace(/[^a-z0-9€$%'+×. ]/g, " ").replace(/\.(?!\d)/g, " ").replace(/\s+/g, " ").trim();
export const letters = (s) => clean(s).replace(/[^a-z0-9]/g, "");

export function lev(a, b) {
  if (a === b) return 0; const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) { const cur = [i]; for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = cur; }
  return prev[n];
}
// 1 typo allowed, 2 if the term is over 8 letters. Never for digits or very short terms.
export const typosAllowed = (alias, exact) => { const l = letters(alias); if (exact || l.length <= 4) return 0; return l.length > 8 ? 2 : 1; };

// Forgiving spelling for Fill the Blank.
export function fuzzyEq(input, answers) {
  const a = clean(input); if (!a) return false;
  return answers.some((ans) => { const b = clean(ans); return a === b || lev(a.replace(/ /g, ""), b.replace(/ /g, "")) <= typosAllowed(b); });
}
