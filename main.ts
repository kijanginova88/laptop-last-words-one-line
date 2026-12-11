import { mkdirSync, writeFileSync } from "node:fs";

// The dying laptop gets one line, so it spends it on its grievance first
// (47 tabs, carried for years), then its two dying wishes: save the
// document, and spare its dignity. Ending on the charger lands the joke.
const lastWords =
  "I carried your 47 tabs for years—save the document, clear my history, and tell the charger I loved her.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", lastWords, "utf8");
