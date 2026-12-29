import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, extname, join } from "node:path";

// Balanced-bracket checker for (), [] and {}.
// Every other character is ignored; an empty line is balanced (true).

const OPEN_TO_CLOSE: Record<string, string> = { "(": ")", "[": "]", "{": "}" };
const CLOSERS = new Set<string>([")", "]", "}"]);

function isBalanced(line: string): boolean {
  const stack: string[] = [];
  for (const ch of line) {
    if (ch in OPEN_TO_CLOSE) {
      stack.push(OPEN_TO_CLOSE[ch]);
    } else if (CLOSERS.has(ch)) {
      if (stack.pop() !== ch) return false;
    }
    // All other characters are ignored.
  }
  return stack.length === 0;
}

function evaluate(text: string): string {
  // Normalise line endings, then split. A single trailing newline does not
  // create an extra phantom line; interior empty lines are kept.
  const normalised = text.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  const body = normalised.endsWith("\n") ? normalised.slice(0, -1) : normalised;
  const lines = body === "" && normalised === "" ? [] : body.split("\n");
  const verdicts = lines.map((line) => (isBalanced(line) ? "true" : "false"));
  return verdicts.length ? verdicts.join("\n") + "\n" : "";
}

const inputDir: string = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

let inputFiles: string[] = [];
if (existsSync(inputDir)) {
  const all = readdirSync(inputDir, { withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name)
    .sort();
  const inFiles = all.filter((name) => extname(name).toLowerCase() === ".in");
  inputFiles = inFiles.length > 0 ? inFiles : all;
}

let combined = "";
if (inputFiles.length === 0) {
  // No input provided: fall back to built-in samples so the entry still runs.
  const sample = ["([{}])", "([)]", "", "hello"].join("\n") + "\n";
  combined = evaluate(sample);
  console.log("No input files found; using built-in samples:");
  console.log(sample);
} else {
  for (const name of inputFiles) {
    const result = evaluate(readFileSync(join(inputDir, name), "utf8"));
    const outName = basename(name, extname(name)) + ".out";
    writeFileSync(join(outputDir, outName), result, "utf8");
    combined += result;
    console.log(`${name} -> ${outName}`);
  }
}

writeFileSync(join(outputDir, "output.txt"), combined, "utf8");
writeFileSync(join(outputDir, "entry.txt"), combined, "utf8");
console.log(combined);
