import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function longestPalindromeLength(line: string): number {
  const s = Array.from(line);
  const n = s.length;
  if (n === 0) return 0;

  // Odd-length radii: palindrome centered at i has length 2*d1[i]-1
  const d1 = new Array<number>(n).fill(0);
  let l = 0;
  let r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 1 : Math.min(d1[l + r - i], r - i + 1);
    while (i - k >= 0 && i + k < n && s[i - k] === s[i + k]) k++;
    d1[i] = k;
    if (i + k - 1 > r) {
      l = i - k + 1;
      r = i + k - 1;
    }
  }

  // Even-length radii: palindrome centered between i-1 and i has length 2*d2[i]
  const d2 = new Array<number>(n).fill(0);
  l = 0;
  r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 0 : Math.min(d2[l + r - i + 1], r - i + 1);
    while (i - k - 1 >= 0 && i + k < n && s[i - k - 1] === s[i + k]) k++;
    d2[i] = k;
    if (i + k - 1 > r) {
      l = i - k;
      r = i + k - 1;
    }
  }

  let best = 0;
  for (let i = 0; i < n; i++) {
    const odd = 2 * d1[i] - 1;
    const even = 2 * d2[i];
    if (odd > best) best = odd;
    if (even > best) best = even;
  }
  return best;
}

function main(): void {
  const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

  const entry = readdirSync(inputDir, { withFileTypes: true }).find((e) =>
    e.isFile()
  );
  if (!entry) throw new Error(`no input file found in ${inputDir}`);

  const inputPath = join(inputDir, entry.name);
  const content = readFileSync(inputPath, "utf8");

  // A trailing final newline does not produce an extra line.
  const lines = content.split("\n");
  if (lines.length > 0 && lines[lines.length - 1] === "") lines.pop();

  const answers = lines.map((raw) => {
    // A trailing carriage return is not part of the line.
    const line = raw.endsWith("\r") ? raw.slice(0, -1) : raw;
    return String(longestPalindromeLength(line));
  });

  const outName = entry.name.endsWith(".in")
    ? entry.name.slice(0, -3) + ".out"
    : entry.name + ".out";
  writeFileSync(join(outputDir, outName), answers.join("\n") + "\n");
}

main();
