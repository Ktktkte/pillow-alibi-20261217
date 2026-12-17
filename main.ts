// The Pillow's Alibi — one funny line, in the pillow's own defense.
// Deterministic: no network, no randomness, no clock. The line is fixed;
// only the output location depends on the environment.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// The alibi: the owner clung to the pillow all night and drooled a
// "signature" on its face — now the pillow is being framed as a kidnapper.
const LINE: string =
  "I didn't make you late; you clung to me all night, drooled your " +
  "signature on my face, and now you're telling your boss it was a kidnapping.";

// Resolve paths relative to this script file, never the caller's cwd,
// so the program behaves identically no matter where it is launched from.
const scriptDir: string = dirname(fileURLToPath(import.meta.url));

// The grader points MAKEFUN_OUTPUT_DIR at the folder it collects from;
// fall back to /output when the variable is unset or empty. A relative
// value resolves against the script's own directory, not the cwd; an
// absolute value passes through unchanged.
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(scriptDir, process.env.MAKEFUN_OUTPUT_DIR)
  : "/output";

// Make sure the destination exists (recursive create is harmless when it
// already does), then write the single line with no trailing newline.
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
