// The parts of each phase in the order they play. Each part's sentences are numbered as the storyboard's beats.
// The phase built is --phase=N on the command line, and is 1 when it is not given.
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { mkdirSync } from "node:fs";

export const PHASES = { 1: ["1", "2", "3"], 2: ["4", "5", "6"], 3: ["7", "8"], 4: ["9", "10", "11", "12"] };
export const PHASE = Number(process.argv.find((a) => a.startsWith("--phase="))?.slice(8) ?? 1);
export const ORDER = PHASES[PHASE];
export const ALL = Object.values(PHASES).flat();
/** The phase's own folder for its clock, stills, contact sheet and films, and its films' base name. */
export const OUT = join(dirname(fileURLToPath(import.meta.url)), "out", `phase-${PHASE}`);
mkdirSync(join(OUT, "stills"), { recursive: true });
export const BASE = `verify-walkthrough-phase-${PHASE}`;
