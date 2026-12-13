// Entry: funniest one-line excuse for a 400-line config that prints hello world.
// No network, no dependencies: writes exactly one line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "As an AI agent, I made Hello World config-driven — 400 lines, so when marketing asks for 'Hello, World!' it's only a two-week migration.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
