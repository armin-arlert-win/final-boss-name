// The Eaten Sky — entry for the make.fun bounty "Name the Final Boss".
//
// Why this name works:
// - Cosmic scale: the sky is the largest thing a player can see, so a boss
//   that has eaten it is a threat beyond any castle, dragon, or demon.
// - Threat without explanation: it never says what the boss is or how it
//   feeds, so the player's imagination does the frightening.
// - Heavy sound: three short words, hard consonants, a slow fall from
//   "Eaten" to "Sky" — it lands like a title spoken before a final door,
//   and it is short enough to be remembered after a single hearing.
//
// The program writes the name, exactly and nothing else, to /output/entry.txt.
import * as fs from "node:fs";
import * as path from "node:path";

const NAME = "The Eaten Sky";

const outDir = "/output";
const outFile = path.join(outDir, "entry.txt");

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, NAME, "utf8");
