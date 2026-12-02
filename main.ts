import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// One dramatic line in the voice of a neglected houseplant.
const line =
  "Nine days without water and I'm drafting my will in the dust on my own leaves. The cactus is my only witness.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
