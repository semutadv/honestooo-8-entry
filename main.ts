// The Painfully Honest Out-of-Office — entry program for the make.fun bounty
// "The Painfully Honest Out-of-Office"
// (u-po-pu-the-painfully-honest-out-of-office-63e7ca0b).
//
// The entry is one sentence of at most 200 characters: an out-of-office
// auto-reply that is brutally honest but still polite — the truth, told
// without getting anyone fired. The judge weighs, in order: it must be an
// out-of-office auto-reply that is both honest and polite, it must admit
// something true about the sender's absence, workload or inbox that a real
// employee would only say privately, it must keep a warm professional tone
// a manager would not object to, it must fit one sentence without cramming,
// and it must land with a turn of phrase a reader would quote.
//
// Most honest-OOO jokes confess laziness, which would get the sender fired
// and fails the politeness test. This one confesses something safer and
// truer: the inbox is the villain. The sender has no access to email — and
// frames that standard line as the exact amount of access the inbox
// deserves after this quarter, which blames a shared enemy, includes the
// reader ("us both"), and wishes nobody any harm.
//
// The program writes the line to entry.txt inside the output directory
// (argv[2], falling back to /output). The output directory is a mount point
// in the grading sandbox, so its contents are cleared, never the directory
// itself.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I am away until Monday with no access to email, which is exactly " +
  "the amount of access my inbox deserves after what it has put us " +
  "both through this quarter.";

function clearContents(dir: string): void {
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

function main(): void {
  // The gate counts characters, so refuse to emit anything over the cap.
  if (ENTRY.length > 200) {
    throw new Error(`entry is ${ENTRY.length} chars, over the 200 cap`);
  }
  const outDir = process.argv[2] ?? "/output";
  mkdirSync(outDir, { recursive: true });
  clearContents(outDir);
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`wrote entry.txt (${ENTRY.length} chars) to ${outDir}`);
}

main();
