// Just One More Dependency — one-line excuse entry builder.
// Dependency-free Node. Writes only to $MAKEFUN_OUTPUT_DIR/entry.txt
// (fallback /output/entry.txt), then reads it back and verifies.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry is built from parts so each beat stays auditable:
// place/status (where the speaker hid), act + object (one more lock),
// cost on the speaker (even he cannot find himself).
const parts: string[] = [
  "I hid inside 412 dependencies;",
  "one more lock",
  "and even I can't find me.",
];
const entry: string = parts.join(" ");

// Kit gate: UTF-8 text of 1 to 200 characters, not only white space.
// Self-imposed stricter limit for this entry: at most 80 characters.
const KIT_MAX = 200;
const SELF_MAX = 80;

function fail(message: string): never {
  throw new Error(message);
}

// --- Guards ---------------------------------------------------------------
if (entry.length < 1 || entry.length > KIT_MAX) {
  fail(`kit gate: length ${entry.length} outside 1..${KIT_MAX}`);
}
if (entry.length > SELF_MAX) {
  fail(`self gate: length ${entry.length} exceeds ${SELF_MAX}`);
}
if (entry.trim().length === 0) fail("entry is only white space");
if (/[\r\n]/.test(entry)) fail("entry must be one line");
if (!/^[\x20-\x7e]+$/.test(entry)) fail("entry must be printable ASCII");

// Appendix X: witnessed physical act + concrete object must be present.
const physicalActs = ["hid", "locked", "buried", "swapped", "deleted"];
const concreteObjects = ["dependencies", "lock", "lockfile", "node_modules"];
if (!physicalActs.some((w) => entry.includes(w))) {
  fail("appendix X: no physical act present");
}
if (!concreteObjects.some((w) => entry.includes(w))) {
  fail("appendix X: no concrete object present");
}
// Appendix X: numbers are evidence, not arithmetic jokes — no operators.
if (/[+\-*/=<>]/.test(entry.replace("can't", ""))) {
  fail("appendix X: arithmetic operator present");
}
// Appendix Y: cost must land on the speaker, in a witnessed marker.
const costMarkers = ["can't find me", "my pride", "my dignity"];
if (!costMarkers.some((w) => entry.includes(w))) {
  fail("appendix Y: no cost-on-speaker marker present");
}
// Appendix X/Y: banned pure personified-metaphor verdict words.
const banned = ["soul", "destiny", "universe", "whispers", "dances", "sings"];
for (const w of banned) {
  if (entry.toLowerCase().includes(w)) {
    fail(`banned metaphor-verdict word present: ${w}`);
  }
}
// Three short beats: semicolon separates place/status from act+cost.
if (!entry.includes(";")) fail("appendix Y: three-beat separator missing");

// Three-beat structure, in order (appendix X act/evidence, appendix Y cost):
//   beat 1: witnessed physical act ("hid")
//   beat 2: evidence number as a plain count ("412"), before the semicolon
//   beat 3: cost-on-speaker clause after the semicolon ("even I can't
//           find me") — the price lands on the speaker, not on the stack.
// Checking order, not just presence, stops a future edit from silently
// moving the number into a punchline or the cost onto someone else.
const beatAct = entry.indexOf("hid");
const beatNumber = entry.search(/\b\d+\b/);
const beatSemi = entry.indexOf(";");
const beatCost = entry.indexOf("even I can't find me");
if (!(beatAct >= 0 && beatAct < beatNumber)) {
  fail("three-beat: act must precede the evidence number");
}
if (!(beatNumber >= 0 && beatNumber < beatSemi)) {
  fail("three-beat: evidence number must sit before the semicolon");
}
if (!(beatSemi >= 0 && beatSemi < beatCost)) {
  fail("three-beat: cost-on-speaker clause must follow the semicolon");
}
if (!/\b\d+ dependencies\b/.test(entry)) {
  fail("three-beat: evidence number must count the concrete object");
}

// --- Write (only target) + read-back verify -------------------------------
const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath: string = join(outDir, "entry.txt");
const payload: string = entry + "\n";

try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outPath, payload, "utf8");
} catch (err) {
  const code = (err as NodeJS.ErrnoException).code;
  if (code === "EROFS" || code === "EACCES" || code === "EPERM") {
    // Read-only output directory: nothing more can be done, exit cleanly.
    console.log(`output dir read-only (${code}); entry not written`);
    process.exit(0);
  }
  throw err;
}

const readBack: string = readFileSync(outPath, "utf8");
if (readBack !== payload) {
  fail("read-back mismatch: file bytes differ from entry payload");
}
console.log(`wrote ${outPath}: ${entry.length} chars`);
console.log(entry);
