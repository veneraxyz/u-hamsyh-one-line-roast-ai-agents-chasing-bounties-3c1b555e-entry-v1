import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "A thousand genius agents burned $50 of tokens each chasing a $3 bounty, just to be graded by another AI — the smartest interns alive, auditioning for a toaster.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
