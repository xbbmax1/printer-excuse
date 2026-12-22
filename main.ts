import { mkdirSync, writeFileSync } from "node:fs";
const line = "I read your 47-page deck, waited until slide 3 at 8:58 a.m., then jammed\u2014paper was my witness protection.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
