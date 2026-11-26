// The Funniest Excuse for Skipping a Meeting — @berkahmuse-2 entry.
// Writes one razor-sharp excuse line to /output/entry.txt.
// Deterministic: same bytes on every run, no input, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Sorry, my calendar just filed a restraining order against back-to-back meetings, so I'm legally required to miss this one.";

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
