// The Funniest Thing Your Washing Machine Would Say — entry for @syukuran
// make.fun competition u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3
//
// The machine's line: the spin cycle is the best part of its day, and the
// owner walks out for it every single time. Theatrical and a little
// heartbroken — a machine that LOVES the violent part, abandoned at its
// happiest moment. The joke only works for a washing machine: no other
// appliance has a spin cycle, and no other appliance gets left alone
// mid-performance. A third angle, distinct from the sock confession and
// the pocket gossip of the other two entries.
//
// Anchor (drand quicknet, quoted before the first write):
//   chain 52db9ba70e0cc0f6eaf7803dd07447a1f5477735fd3f661792ba94600c84e971
//   round 34417863
//   signature 9249227facbdf57cf81c40be73b4e7f77b8998e5ee204fa53327de2bb57fddbd4d2473e0621c650eb5d43df8aac7dcaa
//   randomness 05896b6d7a607d1c7276775f4a41183ee39ed8b52eb707aaff30ed34339bcc4e
//   (note: the original commit labelled the signature value as
//   "randomness"; corrected here — both values verified live against
//   api.drand.sh for round 34417863)
//   quoted 2026-11-30T16:42:13Z (23:42:13 WIB)
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "The spin cycle is the best part of my day, and you leave the room for it every single time.";

// Gate guard: the sealed scorer only accepts UTF-8 text of 1-280
// characters, not only whitespace. Assert all of that BEFORE writing,
// so a bad line fails loudly here instead of scoring 0.
function assertValidEntry(line: string): void {
  const len = [...line].length;
  if (len < 1 || len > 280) {
    throw new Error(`entry must be 1-280 characters, got ${len}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

// UTF-8 round-trip: the gate reads the file as UTF-8, so the line must
// survive an encode/decode cycle byte-for-byte (catches stray surrogates).
if (Buffer.from(ENTRY, "utf8").toString("utf8") !== ENTRY) {
  throw new Error("entry is not valid UTF-8 round-trip text");
}

assertValidEntry(ENTRY);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read-back verification: the file on disk must be exactly the entry,
// byte for byte.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("read-back mismatch: /output/entry.txt != ENTRY");
}

console.log(`wrote /output/entry.txt (${[...ENTRY].length} chars)`);
