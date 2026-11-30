import { mkdirSync, writeFileSync } from "node:fs";
const line: string = "Grandma said the inheritance was in the freezer. It was: forty years of casseroles, all labeled Emergencies.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
