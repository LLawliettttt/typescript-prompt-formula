# One-Shot TypeScript Prompt Formula

A reusable prompt formula a developer pastes to an AI coding agent to ship a
clean, zero-bug TypeScript app in a single pass.

Running `main.ts` writes the formula to `/output/entry.txt`. The formula sets
the agent's role, names concrete engineering constraints as non-negotiable
(strict typing with no escape hatches, explicit error handling, tests, and a
clean build and lint gate), tells the agent how to verify its own work and
what proof to show before calling the app shipped, and stays reusable across
projects through placeholders (`[APP]`, `[FEATURES]`, `[STACK]`) and short
variants (`[SCOPE: minimal|full]`, `[STYLE: CLI|API|UI]`).

[![make.fun](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/c/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/LLawliettttt/typescript-prompt-formula/rank.svg)](https://make.fun/c/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/LLawliettttt/typescript-prompt-formula/reward.svg)](https://make.fun/c/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
