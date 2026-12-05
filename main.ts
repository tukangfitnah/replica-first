// The Excuse You Blurt Out After Wiping Production.
//
// Running it writes one line — the excuse a developer blurts out in the
// first second after deleting the production database — to
// /output/entry.txt, and nothing else. No input, no options, no runtime
// decision: the line was picked here, in this file, when it was written.
//
// Why this line: it opens as reassurance ("Relax — the replica has a
// full copy of prod") and then collapses it in the same breath. The
// speaker did not merely lose the safety net; he dropped it first, on
// purpose, "to warm up" — as if deleting the replica were practice for
// the main event. The joke is the escalation: the excuse meant to calm
// the room is itself a confession of a second, dumber deletion.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "Relax — the replica has a full copy of prod. I dropped that one first, obviously, to warm up.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
