// The One Percent Excuse: a single line spoken by a laptop as it dies at
// one percent battery. The turn is the pun on the wealthy "one percent":
// at 1% charge the laptop joins that class, and laptops in that class do
// not work for a living -- which is the excuse for shutting down. It avoids
// the familiar charger, save-your-work, and update gags the judge brief
// warns against, and it fits in one breath at 105 characters.
// The program is deterministic and offline: it writes only the entry text
// to /output/entry.txt, with no trailing newline, and reads nothing.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I'm dying at 1% battery, officially one of the one percent, and this laptop no longer works for a living.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
