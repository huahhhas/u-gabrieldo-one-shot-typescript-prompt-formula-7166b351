// One-Shot TypeScript Prompt Formula — make.fun bounty entry.
// Writes the reusable prompt formula to /output/entry.txt.
// Runs on plain Node 22+ (TypeScript type-stripping), no dependencies.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY = `ROLE: You are a senior TypeScript engineer. Build [APP: one-line description] in a single pass.
STACK: TypeScript strict mode, [RUNTIME/FRAMEWORK], no new deps without a reason.
NON-NEGOTIABLES:
1. Strict types everywhere — no \`any\`, no \`as\` casts, no ts-ignore; fix the type, don't escape it.
2. Every failure handled explicitly: validate all inputs, return typed errors, never swallow exceptions.
3. Small pure functions, no globals, no magic numbers.
4. Tests: unit tests for every public function + one end-to-end happy path; all pass.
VERIFY: run \`tsc --noEmit\`, lint, and the full test suite — all green, zero warnings. Then self-review your diff for type holes, unhandled errors, dead code; fix and re-run the gates.
PROOF before "done": paste build, lint and test output + a 3-line summary of what shipped and what you left out. A failing gate is fixed, never lowered or worked around.
VARIANTS: [MINIMAL: smoke test only] [STRICT: 100% branch coverage].`;

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${outPath}`);
