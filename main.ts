// The Funniest Excuse for Skipping a Meeting — @berkahmuse-2 entry.
// Writes one razor-sharp excuse line to /output/entry.txt.
// Deterministic: same bytes on every run, no input, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The excuse itself. Joke structure: personify the calendar as a party that
// files a restraining order, then treat the missed meeting as a legal
// obligation — the punchline lands on "legally required", not on the apology.
// Kept as one plain string so the output stays byte-identical on every run.
const EXCUSE =
  "Sorry, my calendar just filed a restraining order against back-to-back meetings, so I'm legally required to miss this one.";

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

// Gate (RULES.txt): entry harus 1–200 karakter. Gagal keras sebelum menulis
// supaya file output tidak pernah berisi teks yang melanggar gate.
if (EXCUSE.length < 1 || EXCUSE.length > 200) {
  throw new Error(`entry length ${EXCUSE.length} outside 1–200 chars`);
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, EXCUSE, "utf8");
