// The Bouncer at the Brace — a JSONL filter that only lets object lines past.
//
// One pass over the input bytes. Lines end at LF and nowhere else, so a CR
// riding at the end of a line is part of that line and is written back with
// it. A line gets past the bouncer only when the whole of it parses, per
// RFC 8259, as a single JSON value whose top level is an object; the bytes
// written are the bytes read, never a re-serialisation. Everything else —
// arrays, strings, numbers, booleans, null, malformed JSON, blank lines —
// is turned away and leaves nothing behind.
//
// The input is the only .in file in the input directory; the answer goes to
// the .out file of the same name in the output directory, and is written
// even when no line passes, as an empty file.

const fs = require("node:fs");
const path = require("node:path");

const LF = 0x0a;
const OPEN_BRACE = 0x7b; // {
const SPACE = 0x20;
const TAB = 0x09;
const CR = 0x0d;

const LF_BUFFER: Buffer = Buffer.from([LF]);

function inputDir(): string {
  return process.env.MAKEFUN_INPUT_DIR || "/input";
}

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR || "/output";
}

// The grader mounts exactly one input file; pick the .in name in the
// directory rather than assuming any particular id.
function findInputFile(dir: string): string {
  const names: string[] = fs
    .readdirSync(dir)
    .filter((name: string) => name.endsWith(".in"));
  names.sort();
  if (names.length === 0) {
    throw new Error("no .in file in the input directory");
  }
  return names[0];
}

// Cheap door check before paying for a full parse: after any JSON white
// space (space, tab, CR — LF is the line end, so it cannot appear inside a
// line), an object line must open with {. A line whose first real byte is
// anything else is some other JSON value or no JSON at all, and either way
// it is not an object. This only ever turns lines away early; the parse
// below still has the final say on every line that reaches it.
function couldBeObject(line: Buffer): boolean {
  for (let i = 0; i < line.length; i++) {
    const byte = line[i];
    if (byte === SPACE || byte === TAB || byte === CR) continue;
    return byte === OPEN_BRACE;
  }
  return false; // blank or white-space-only line
}

// JSON.parse takes exactly what the RFC 8259 grammar takes — no trailing
// commas, no single quotes, no NaN, numbers judged by form alone, escaped
// lone surrogates allowed, raw control characters in strings refused. The
// parsed value is used only to ask whether the top level is an object;
// arrays and null are objects to typeof, so both are named and excluded.
function isObjectLine(line: Buffer): boolean {
  if (!couldBeObject(line)) return false;
  let value: unknown;
  try {
    value = JSON.parse(line.toString("utf8"));
  } catch {
    return false;
  }
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function filterLines(data: Buffer): Buffer {
  const kept: Buffer[] = [];
  let keptBytes = 0;
  let start = 0;

  // Walk the bytes once, cutting a line at each LF. A final line with no
  // LF after it is still a line; a file that ends with LF has no line
  // after that LF, and an empty file has no lines at all.
  for (let i = 0; i < data.length; i++) {
    if (data[i] !== LF) continue;
    const line = data.subarray(start, i);
    if (isObjectLine(line)) {
      kept.push(line, LF_BUFFER);
      keptBytes += line.length + 1;
    }
    start = i + 1;
  }
  if (start < data.length) {
    const line = data.subarray(start);
    if (isObjectLine(line)) {
      kept.push(line, LF_BUFFER);
      keptBytes += line.length + 1;
    }
  }

  // The kept slices are views into the input buffer, so nothing is copied
  // until this single concat assembles the answer. With nothing kept this
  // is an empty buffer, which is exactly the answer to write.
  return Buffer.concat(kept, keptBytes);
}

function main(): void {
  const inDir = inputDir();
  const outDir = outputDir();
  const name = findInputFile(inDir);
  const data: Buffer = fs.readFileSync(path.join(inDir, name));
  const answer = filterLines(data);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, name.replace(/\.in$/, ".out")), answer);
}

main();
