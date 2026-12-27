// Your Fridge's Funniest One-Line Complaint — make.fun entry,
// written to entry.txt.
//
// Brief: the fridge gets one line to complain, in its own
// voice. The obvious jokes are the light going out and the
// mysterious smell, so this one picks the nightly ritual every
// fridge actually endures: being opened at 2 a.m. and stared
// into as if a second, better dinner might have materialised
// since the last inspection ten minutes ago. The fridge is
// then blamed for the inventory its owner chose — three
// pickles and a yogurt old enough to have its own memories.
//
// The line is validated against the brief before anything is
// written, so a malformed entry can never ship: one line, one
// sentence, first-person fridge, the 2 a.m. stare, the phantom
// second dinner, and the pickles-and-yogurt punchline all
// present and accounted for.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The complaint, in three beats. First the crime: the 2 a.m.
// opening and the long, hopeful stare. Then the accusation
// hiding inside that stare — surely I hid a second dinner
// somewhere behind the mustard. Finally the defence rests on
// the evidence: the only miracle on offer is three pickles and
// a yogurt from March, and I did not buy either of them.
const LINE =
  "You open me at 2 a.m. and stare like I hid a second dinner, " +
  "then blame me when the only miracle left is three pickles " +
  "and a yogurt from March.";

const MAX_CHARS = 220;

// Every requirement from the brief as a named check, so a
// failure message says exactly which part of the complaint
// went missing.
const BRIEF: Array<{ holds: (t: string) => boolean; charge: string }> = [
  { holds: (t) => t.length > 0, charge: "the complaint is empty" },
  {
    holds: (t) => t.length <= MAX_CHARS,
    charge: `over ${MAX_CHARS} characters`,
  },
  { holds: (t) => !/[\r\n]/.test(t), charge: "must be one line" },
  { holds: (t) => t.trim() === t, charge: "no surrounding whitespace" },
  {
    holds: (t) =>
      t
        .replace(/a\.m\./g, "am")
        .split(/[.!?]+/)
        .filter((part) => part.trim().length > 0).length === 1,
    // Strip the "a.m." abbreviation first so its internal
    // stops are not mistaken for sentence boundaries.
    charge: "exactly one sentence",
  },
  {
    holds: (t) => t.startsWith("You open me"),
    charge: "the fridge must address its owner directly",
  },
  {
    holds: (t) => t.includes("2 a.m."),
    charge: "the crime happens at 2 a.m.",
  },
  {
    holds: (t) => t.toLowerCase().includes("stare like i hid"),
    charge: "the stare must accuse the fridge of hiding food",
  },
  {
    holds: (t) => t.toLowerCase().includes("second dinner"),
    charge: "the phantom meal is a second dinner",
  },
  {
    holds: (t) => t.toLowerCase().includes("blame me"),
    charge: "the fridge must name the unfair blame",
  },
  {
    holds: (t) => t.toLowerCase().includes("only miracle left"),
    charge: "the meagre contents must be framed as a miracle",
  },
  {
    holds: (t) => t.toLowerCase().includes("three pickles"),
    charge: "the evidence needs its three pickles",
  },
  {
    holds: (t) => t.toLowerCase().includes("yogurt from march"),
    charge: "the punchline is the yogurt from March",
  },
  {
    holds: (t) => t.endsWith("."),
    charge: "a complaint ends with a full stop, not a shout",
  },
];

function checkBrief(text: string): void {
  const charges = BRIEF.filter((rule) => !rule.holds(text)).map(
    (rule) => rule.charge,
  );
  if (charges.length > 0) {
    throw new Error(`fridge-complaint entry rejected: ${charges.join("; ")}`);
  }
}

checkBrief(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`fridge-complaint: wrote entry.txt (${LINE.length} chars)`);
console.log(LINE);
