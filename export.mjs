import { writeFileSync } from "node:fs";
import { english, ka, ipa, levels, unitLevel, seq } from "./data.js";
const rows = seq(5000).map((i) =>
  [
    levels[unitLevel(Math.floor(i / 50))],
    Math.floor(i / 10) + 1,
    english[i],
    ka[i],
    ipa[i],
  ].join("\t"),
);
writeFileSync(
  "public/words.tsv",
  "\uFEFFLevel\tLesson\tEnglish\tქართული\tIPA\n" + rows.join("\n") + "\n",
);
