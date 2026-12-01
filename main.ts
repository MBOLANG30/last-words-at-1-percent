// Last Words at 1 Percent — a phone's farewell at 1% battery.
// The line is the phone's own voice: it saved its last percent for the
// owner's taxi home, and the owner burned it on a capybara reel instead.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "I saved my last 1% for your taxi home. You spent it on a capybara reel. No regrets. Goodbye.";

const trimmed = LINE.trim();
if (trimmed.length < 1 || trimmed.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${trimmed.length}`);
}
if (trimmed.includes("\n") || trimmed.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (trimmed !== LINE) {
  throw new Error("entry must not have leading or trailing whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read back and confirm the grader will see exactly this line.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("read-back mismatch: /output/entry.txt differs from LINE");
}
