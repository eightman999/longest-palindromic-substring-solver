// Longest palindromic substring length per line, Manacher's algorithm O(n).
// Manacher's keeps odd (d1) and even (d2) palindrome radii for every centre.
// Inside the current rightmost palindrome, each radius is seeded from its
// mirrored position instead of being expanded from scratch; best tracks the
// longest length seen. An empty line answers 0.
import { readFileSync, readdirSync, writeFileSync, mkdirSync } from "fs";
const d = process.env.MAKEFUN_INPUT_DIR || "/input";
const o = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const f = readdirSync(d)[0];
const s = readFileSync(d + "/" + f, "utf8");
let lines = s.split("\n");
if (lines.length && lines[lines.length - 1] === "") lines.pop();
function lps(t: string): number {
  const n = t.length;
  if (n === 0) return 0;
  let best = 1;
  const d1 = new Int32Array(n);
  let l = 0, r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 1 : Math.min(d1[l + r - i], r - i + 1);
    while (i - k >= 0 && i + k < n && t[i - k] === t[i + k]) k++;
    d1[i] = k;
    if (2 * k - 1 > best) best = 2 * k - 1;
    if (i + k - 1 > r) { l = i - k + 1; r = i + k - 1; }
  }
  const d2 = new Int32Array(n);
  l = 0; r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 0 : Math.min(d2[l + r - i + 1], r - i + 1);
    while (i - k - 1 >= 0 && i + k < n && t[i - k - 1] === t[i + k]) k++;
    d2[i] = k;
    if (2 * k > best) best = 2 * k;
    if (i + k - 1 > r) { l = i - k; r = i + k - 1; }
  }
  return best;
}
const out = lines.map((ln) => String(lps(ln.endsWith("\r") ? ln.slice(0, -1) : ln)));
mkdirSync(o, { recursive: true });
writeFileSync(o + "/" + f.slice(0, -3) + ".out", out.length ? out.join("\n") + "\n" : "");
