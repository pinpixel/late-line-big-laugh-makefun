import { mkdirSync, writeFileSync } from "node:fs";

// The wittiest excuse for arriving late, in one short line.
const line =
  "Sorry I'm late: my bed and I are in a committed relationship, it begged me not to leave, and honestly, it treats me better than this job.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
