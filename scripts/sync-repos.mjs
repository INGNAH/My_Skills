import fs from "node:fs";
import { entries, metadata, repository } from "./catalog.mjs";
const fileName = ".cache/repos.json";
const previous = fs.existsSync(fileName)
  ? JSON.parse(fs.readFileSync(fileName, "utf8"))
  : {};
const result = {};
const cache = new Map();
for (const { file, doc } of entries()) {
  const link = doc.get("link");
  if (doc.get("draft") || new URL(link).hostname !== "github.com") continue;
  const slug = doc.get("slug") ?? file.split("/").pop().slice(0, -3);
  const id = repository(link);
  try {
    if (!cache.has(id)) cache.set(id, await metadata(id));
    result[slug] = cache.get(id);
  } catch (error) {
    console.warn("::warning::", file, error.message);
    const old = previous[slug];
    if (old && (old.owner + "/" + old.name).toLowerCase() === id.toLowerCase())
      result[slug] = old;
  }
}
fs.mkdirSync(".cache", { recursive: true });
const temp = fileName + "." + process.pid;
fs.writeFileSync(temp, JSON.stringify(result, null, 2));
fs.renameSync(temp, fileName);
console.log("已缓存仓库", Object.keys(result).length);
