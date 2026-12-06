// run294 — One Line, One Excuse (u-gendhis-one-line-one-excuse-cf344000)
// Writes the chosen Neon V1 excuse (193 chars) to /output/entry.txt.
// Gate: /output/entry.txt UTF-8, 1-200 chars, not only whitespace.
import { writeFileSync, mkdirSync } from "node:fs";

const TEXT =
  "Sorry I'm late to the 9:15 standup: a toddler in the Starbucks line handed me a wet wooden spoon with such authority that I stood holding it by the oat milk until his mom came back from Target.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

if (TEXT.length < 1 || TEXT.length > 200 || TEXT.trim().length === 0) {
  throw new Error(`entry length ${TEXT.length} outside gate 1-200`);
}

writeFileSync(`${outDir}/entry.txt`, TEXT, "utf8");
