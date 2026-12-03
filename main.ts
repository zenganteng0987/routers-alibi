// The Router's Alibi — one funny line, spoken in the first person by the WiFi router.
// Chosen line (122 characters, within the 1-140 gate):
// "I overheard you say 'this call could have been an email,' so I took it personally and left. I have feelings too, you know."
// Why this one: the router mistakes a common complaint about the meeting for a complaint
// about itself, takes it personally, and storms off mid-call — a real swerve, a flimsy,
// very human excuse, and no setup a general reader needs explained.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I overheard you say 'this call could have been an email,' so I took it personally and left. I have feelings too, you know.";

if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
