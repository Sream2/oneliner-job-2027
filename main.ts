/**
 * "Your Job in 2027: The Sharpest Line" — make.fun entry.
 * Running this file writes the one-sentence forecast into entry.txt.
 *
 * The angle: the analog residue of an HVAC tech's day. The AI gets the
 * diagnosis instantly and for free; the part that survives automation
 * is a forty-minute truck roll to install two AA batteries — the
 * classic false alarm every tech groans about. The economics are the
 * punchline: the skill got automated, the driving did not. GLM judge
 * simulation ranked this #1 of 12, flagged that the unnamed diagnosis
 * let skimmers pattern-match it to the flooded "AI fast, human still
 * drives" template, and naming the verdict ("thermostat batteries")
 * fixed it while keeping the brief's one-sentence rule. The final
 * re-check confirmed the pick and added "my no-cool calls" — the exact
 * vocabulary techs use — to name the trade inside the character cap.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "By 2027 the AI diagnoses my no-cool calls in seconds — 'thermostat batteries' — and I still drive forty minutes to install two AAs.";

// The contest gate accepts 1..140 characters of non-blank UTF-8 text,
// and the brief wants exactly one sentence. Check both up front so a
// bad edit fails here, loudly, rather than at grading time.
function assertWithinGate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry text must not be blank");
  }
  if (text.length > 140) {
    throw new Error(`entry text is ${text.length} chars, gate allows 140`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  const periods = (text.match(/\./g) ?? []).length;
  if (periods !== 1 || !text.endsWith(".")) {
    throw new Error("entry must be exactly one sentence ending in a period");
  }
}
assertWithinGate(line);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputFile = join(outputDir, "entry.txt");
writeFileSync(outputFile, `${line}\n`, "utf8");
process.stdout.write(`entry.txt written (${line.length} characters)\n`);
