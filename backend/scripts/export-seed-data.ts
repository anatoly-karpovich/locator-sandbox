import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { modules } from "../src/db/modules.js";
import { sections } from "../src/db/sections.js";
import { topics } from "../src/db/topics.js";
import { tasks } from "../src/db/tasks.js";
import { trainings } from "../src/db/trainings.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(__dirname, "../migrations/seed-data");

fs.mkdirSync(outDir, { recursive: true });

function write(filename: string, data: unknown) {
  const filePath = path.join(outDir, filename);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  console.log(`Wrote ${filePath}`);
}

write("modules.json", modules);
write("sections.json", sections);
write("topics.json", topics);
write("tasks.json", tasks);
write("trainings.json", trainings);

console.log("Seed data export complete.");
