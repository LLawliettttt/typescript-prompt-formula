import { mkdirSync, writeFileSync } from "node:fs";

// Segmen-segmen formula prompt. Setiap segmen menutup satu kriteria juri:
// peran, constraint engineering, tests, struktur, verification loop,
// ambiguitas, dan reusability lewat placeholder/varian.
const ROLE =
  "You are a senior TypeScript engineer. Build [APP]: [FEATURES]. Stack: [STACK].";

const CONSTRAINTS =
  "Rules (non-negotiable): strict mode on; every function and export explicitly typed; " +
  "no any, no unknown casts, no non-null assertions, no eslint-disable; " +
  "every failure path returns a typed error or Result, never throws across boundaries; " +
  "handle all edge cases and invalid input.";

const TESTS =
  "Tests: unit tests for each module plus one happy-path end-to-end test; all must pass.";

const STRUCTURE =
  "Structure: small focused modules, one responsibility each; no dead code; " +
  "name things by what they do. Deliver only working code, no placeholders.";

const VERIFICATION =
  "Verify before you call it shipped: run typecheck, tests, lint and build; " +
  "fix every failure and re-run until all four are green; " +
  "then paste their clean outputs as proof.";

const AMBIGUITY =
  "If a requirement is unclear, choose the safest interpretation and note it.";

const VARIANTS = "Variants: [SCOPE: minimal|full]; [STYLE: CLI|API|UI].";

const SEGMENTS: readonly string[] = [
  ROLE,
  CONSTRAINTS,
  TESTS,
  STRUCTURE,
  VERIFICATION,
  AMBIGUITY,
  VARIANTS,
];

function cleanSegments(segments: readonly string[]): string[] {
  const cleaned = segments.map((segment) => segment.trim()).filter(Boolean);
  if (cleaned.length !== segments.length) {
    throw new Error("Formula segment must not be empty");
  }
  return cleaned;
}

function buildFormula(segments: readonly string[]): string {
  return cleanSegments(segments).join(" ");
}

const formula = buildFormula(SEGMENTS);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", formula, "utf8");
