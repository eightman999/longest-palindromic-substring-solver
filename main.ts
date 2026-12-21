import { readdirSync, readFileSync, writeFileSync, mkdirSync, statSync } from "node:fs";
import { join } from "node:path";

function longestPalindromeLength(s: string): number {
  const n = s.length;
  if (n === 0) return 0;

  const d1 = new Array<number>(n).fill(0);
  let l = 0;
  let r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 1 : Math.min(d1[l + r - i], r - i + 1);
    while (i + k < n && i - k >= 0 && s.charCodeAt(i + k) === s.charCodeAt(i - k)) {
      k++;
    }
    d1[i] = k;
    if (i + k - 1 > r) {
      l = i - k + 1;
      r = i + k - 1;
    }
  }

  const d2 = new Array<number>(n).fill(0);
  l = 0;
  r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 0 : Math.min(d2[l + r - i + 1], r - i + 1);
    while (i + k < n && i - k - 1 >= 0 && s.charCodeAt(i + k) === s.charCodeAt(i - k - 1)) {
      k++;
    }
    d2[i] = k;
    if (i + k - 1 > r) {
      l = i - k;
      r = i + k - 1;
    }
  }

  let best = 1;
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

  const inputName = readdirSync(inputDir).find((name) =>
    statSync(join(inputDir, name)).isFile(),
  );
  if (inputName === undefined) {
    throw new Error(`no input file found in ${inputDir}`);
  }

  const content = readFileSync(join(inputDir, inputName), "utf8");

  let lines: string[];
  if (content.length === 0) {
    lines = [];
  } else {
    lines = content.split("\n");
    if (lines[lines.length - 1] === "") {
      lines.pop();
    }
  }

  const answers = lines.map((line) => {
    if (line.endsWith("\r")) {
      line = line.slice(0, -1);
    }
    return String(longestPalindromeLength(line));
  });

  const outputName = inputName.endsWith(".in")
    ? inputName.slice(0, -3) + ".out"
    : inputName + ".out";

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, outputName), answers.length > 0 ? answers.join("\n") + "\n" : "");
}

main();
