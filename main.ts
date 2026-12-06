// u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba
// "One-Sentence Moon Restaurant Review"
//
// The competition asks for exactly one sentence: a restaurant review of
// the Moon, written as if the critic had just eaten there, in at most
// 240 characters. The sealed gate checks that /output/entry.txt is
// UTF-8 text of 1 to 240 characters and not only white space.
//
// The sentence is built for the published judge brief: a stated rating
// and verdict up front, concrete detail that only fits the Moon (the
// Earthrise view, the silence, a grey-dust tasting menu, a waiter who
// drifts off in low gravity), one comic idea carried through, and the
// recommendation saved for the final clause where it lands.
//
// This program writes that one sentence, unchanged, to
// $MAKEFUN_OUTPUT_DIR/entry.txt. Before writing it validates the entry
// against the gate's rules (length, non-blank, single sentence), and
// after writing it reads the file back and compares SHA-256 hashes so
// both grader runs are proven to produce identical bytes.
//
// Node 22 standard library only; no network access; deterministic.

import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const MAX_CHARS = 240; // competition ceiling for the entry text

const ENTRY =
  "Three stars for the room, none for the kitchen: book the Moon for the " +
  "Earthrise and the cathedral silence, forgive the grey-dust tasting menu " +
  "and a waiter who drifted off mid-order, but eat before you leave Earth.";

function sha256(text: string): string {
  return createHash("sha256").update(text, "utf8").digest("hex");
}

async function main(): Promise<void> {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }

  // Gate checks: 1..240 characters, not only white space, one sentence.
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry is ${chars} characters, outside 1..${MAX_CHARS}`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  const sentenceEnders = ENTRY.match(/[.!?]/g) ?? [];
  if (sentenceEnders.length !== 1 || !ENTRY.endsWith(".")) {
    throw new Error("entry is not exactly one sentence");
  }

  await mkdir(outDir, { recursive: true });
  const targetPath = join(outDir, "entry.txt");
  await writeFile(targetPath, ENTRY, "utf8");

  const written = await readFile(targetPath, "utf8");
  if (sha256(written) !== sha256(ENTRY)) {
    throw new Error("written entry does not match the source text");
  }

  console.log(`entry.txt written: ${chars} characters, sha256 ${sha256(ENTRY)}`);
}

main().catch((err: unknown) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exitCode = 1;
});
