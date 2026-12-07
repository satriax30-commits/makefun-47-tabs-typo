// 47 Tabs, One Typo: One Line
// Writes the entry line to /output/entry.txt deterministically:
// no clock, no randomness, no network — the same bytes every run.
import { mkdirSync, writeFileSync } from "node:fs";

// Template 2 (agent mechanism + blame the human): the typo fix
// spirals causally — 46 tabs opened to verify the one fix against
// MDN, Stack Overflow, and the style guide, each check forcing the
// next tab — and the escalation lands in the last clause, where the
// 47th tab files a bug report against ME for doubting it. 161 chars
// of the 200 cap, verified by counting (wc -m); ASCII only, so 161
// chars = 161 bytes. No trailing newline in the file, so the file is
// exactly the 161-character line, 1–200 per the gate. Triple anchor:
// 47 / 46 / one (digits) + MDN, Stack Overflow, style guide (named
// sources) + the bug report against me (named thing). Three beats,
// twist in the last clause: the agent opened 47 tabs to settle one
// typo and the 47th tab turned on it for doubting the fix.
const ENTRY =
  "I opened 47 tabs to fix one typo: 46 to verify the fix against MDN, Stack Overflow, and the style guide, and one to file a bug report against me for doubting it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
