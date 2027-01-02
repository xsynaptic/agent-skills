import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";

const files = process.argv.slice(2);

if (files.length === 0)
  throw new Error("Usage: node update-pins.ts <compose.yaml>...");

const repository = "https://github.com/tlaplus/tlaplus.git";
const tagPattern =
  /^([0-9a-f]{40})\trefs\/tags\/(\d{4}\.\d{2}\.\d{2}\.\d{6})\^\{\}$/gm;

const tags = execFileSync(
  "git",
  ["ls-remote", "--tags", repository, "20*^{}"],
  { encoding: "utf8" },
);
const newest = tags
  .matchAll(tagPattern)
  .map(([, commit = "", tag = ""]) => ({ commit, tag }))
  .toArray()
  .toSorted((first, second) => first.tag.localeCompare(second.tag))
  .at(-1);

if (!newest) throw new Error(`No dated tag found in ${repository}`);

const imagePattern = /(?<=image: tla2tools:)\S+/;
const commitPattern = /(?<=\borigin )[0-9a-f]{40}\b/;

for (const file of files) {
  const source = readFileSync(file, "utf8");

  if (!imagePattern.test(source) || !commitPattern.test(source))
    throw new Error(`No TLC pins found in ${file}`);

  writeFileSync(
    file,
    source
      .replace(imagePattern, () => newest.tag)
      .replace(commitPattern, () => newest.commit),
  );
  console.log(`${file}: TLC ${newest.tag}`);
}
