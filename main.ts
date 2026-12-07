import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "In 200 meters, turn left into the lake. It is a shortcut — I have done the math.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
