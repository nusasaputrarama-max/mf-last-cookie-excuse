// Last Cookie Excuse: A One-Line Comedy Bout
// Writes exactly one short line: the excuse for eating the last
// Christmas cookie.
//
// The joke works as an excuse first, then turns: the cookie was not
// dessert, it was a witness. The missing milk is the real crime, Santa
// is the incoming investigator, and eating the evidence is framed as
// the only responsible move left. Short, family-friendly, no brands.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Revised on a second read: kept at 99 characters so the punchline
// ("Santa was coming to investigate") lands without any spare words.
const LINE =
  "I had to eat it — it was the only witness to the missing milk, and Santa was coming to investigate.";

// The gate accepts 1 to 120 characters; fail loudly rather than submit junk.
if (LINE.length < 1 || LINE.length > 120) {
  throw new Error(`entry line is ${LINE.length} characters, outside 1..120`);
}

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE + "\n", "utf8");
