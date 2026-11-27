// main.ts — One Line to Your Younger Self (u-boothlord-one-line-to-your-younger-self-22e97f76)
//
// Writes one original line to /output/entry.txt.
//
// The line: a small childhood ritual — hiding the spare key under the
// third flowerpot — turned back on itself. The twist is the last clause:
// one day the older self will miss even the mishap of locking herself
// out of home, because home itself is what is gone. Concrete detail,
// second person, one breath, no explanation. 115 characters, inside
// the 200-character gate. Verified by running node main.ts three times:
// identical sha256 96cc8b7384704a841f1ad3d6ef29786fb728448021002f129e25d803eb685424.
//
// Fully deterministic: no input, no network, no randomness. The same
// bytes are written on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Hide the spare key under the third flowerpot again — one day you'll wish you could still lock yourself out of home.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
