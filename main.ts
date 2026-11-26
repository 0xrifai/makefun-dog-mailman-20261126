import { mkdirSync, writeFileSync } from "node:fs";

// One funny one-line review a dog gives the mailman.
// The dog is the landlord of the garden. The mailman is the tenant,
// and tenants pay rent. The currency is biscuits. He is behind,
// so the paperwork has started — filed the only way a dog can file it.
const LINE =
  "Rent for my garden is one biscuit a day. He is three weeks behind, so I have filed for eviction — in bark, at the gate.";

// The gate wants one line, 1–200 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 200 || !LINE.trim()) {
  throw new Error(`review must be 1-200 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
