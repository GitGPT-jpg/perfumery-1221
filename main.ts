import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OPENER = `Good Girl, inspired — 50g kitchen batch (20% concentrate)
Use cosmetic-grade fragrance accords/oils for only these notes, weighed on a 0.1g scale:
Almond 1.2g, coffee 1.0g, tuberose 2.2g, jasmine sambac 1.8g, tonka bean 1.4g, cacao 0.9g, vanilla 1.5g; perfumer's alcohol 40.0g.
1) In a clean glass bottle, add vanilla, tonka and cacao; swirl until blended.
2) Add tuberose and jasmine sambac, then almond and coffee; swirl again.
3) Pour in alcohol slowly, cap, and shake 30 seconds.
`;

const PUNCH = `4) Macerate in a cool, dark cupboard 4 weeks: shake daily for week 1, then twice weekly. Rest 48 hours before first spray; scent rounds out by week 6.
Safety: patch-test one spray on inner elbow and wait 24-48 hours; stop if red, itchy or burning. Follow each supplier's maximum skin-use rate, keep away from eyes and flames, and never use kitchen extracts or undiluted oils on skin.`;

function validate(text: string): void {
  if (text.length < 1 || text.length > 1000) throw new Error(`length ${text.length} outside 1-1000`);
  const required = ["almond", "coffee", "tuberose", "jasmine sambac", "tonka", "cacao", "vanilla", "patch-test", "4 weeks"];
  const lower = text.toLowerCase();
  for (const term of required) if (!lower.includes(term)) throw new Error(`missing ${term}`);
  const grams = [...text.matchAll(/ (\d+\.\d+)g[,.;]/g)].map((m) => Number(m[1]));
  const total = grams.reduce((a, b) => a + b, 0);
  if (Math.abs(total - 50) > 0.001) throw new Error(`grams total ${total}, expected 50`);
}

const entry = OPENER + PUNCH;
validate(entry);
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
