// Fastest Longest-Line Counter — Node 22, stdlib only.
// Reads a text and prints one line: "<longest line length in bytes> <how many lines tie it>".
// Lines end at LF (byte 10); a trailing LF closes the last line without
// starting a new empty one; empty input gives "0 0". Length is counted in
// BYTES: CR counts as part of its line, multi-byte UTF-8 counts per byte.
// Grader mode: read /input/<id>.in, write /output/<id>.out.
// Fallback: read stdin, write stdout. MAKEFUN_INPUT_DIR /
// MAKEFUN_OUTPUT_DIR override the grader directories for local testing.
import * as fs from "node:fs";

function longestLine(buf: Buffer): string {
  let maxLen = 0;
  let maxCount = 0;
  let start = 0;
  const len = buf.length;
  // One shared update for every line, LF-terminated or final.
  const consider = (lineLen: number): void => {
    if (lineLen > maxLen) {
      maxLen = lineLen;
      maxCount = 1;
    } else if (lineLen === maxLen) {
      maxCount++;
    }
  };
  for (;;) {
    const lf = buf.indexOf(10, start);
    if (lf === -1) break;
    consider(lf - start);
    start = lf + 1;
  }
  if (start < len) {
    // Final line with no trailing LF.
    consider(len - start);
  }
  // Empty input: no line was ever seen, maxCount stays 0 -> "0 0".
  return maxLen + " " + maxCount + "\n";
}

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
let files: string[] = [];
try {
  files = fs.readdirSync(inputDir).filter((f) => f.endsWith(".in"));
} catch {
  files = [];
}
if (files.length > 0) {
  const name = files[0];
  const id = name.slice(0, -3);
  const buf = fs.readFileSync(inputDir + "/" + name);
  fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(outputDir + "/" + id + ".out", longestLine(buf));
} else {
  const buf = fs.readFileSync(0);
  process.stdout.write(longestLine(buf));
}
