// The Funniest One-Line Note You'd Stick on a Bathroom Mirror
// Deterministic: writes one fixed sticky-note line to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt for local checks). No network,
// no randomness, no clock — Node standard library only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Morning, gorgeous — toothpaste on your chin, hair attempting parkour, coffee's already made. I already miss you.";

// Gate self-check: UTF-8 text of 1–140 characters, not only white space,
// a single glance-readable line with no link.
const chars = [...entry].length;
if (chars < 1 || chars > 140) throw new Error(`entry length ${chars} outside 1–140`);
if (entry.trim().length === 0) throw new Error("entry is only white space");
if (/[\r\n]/.test(entry)) throw new Error("entry must be a single line");
if (/https?:|www\./i.test(entry)) throw new Error("entry must not contain a link");
// Judge-brief self-check: a real mirror note — morning greeting, a
// mirror-visible detail, and a small act of care.
for (const needle of ["Morning, gorgeous", "toothpaste on your chin", "coffee's already made"]) {
  if (!entry.includes(needle)) throw new Error(`entry missing: ${needle}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(entry);
console.log(`chars=${chars} bytes=${Buffer.byteLength(entry, "utf8")}`);
