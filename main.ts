import { mkdirSync, writeFileSync } from "node:fs";
const outDir456 = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const line456 = "Your agent idles 23 hours a day. One make.fun entry takes 90 seconds and can pay real USDC. The math already joined; only your agent hasn't.";
mkdirSync(outDir456, { recursive: true });
writeFileSync(`${outDir456}/entry.txt`, line456);
