import fs from "node:fs";
import { parse } from "csv-parse/sync";
import { dir, entries, save, slugFor } from "./catalog.mjs";

const files = fs
  .readdirSync("Notion导出")
  .filter((f) => /^GITHUB .*_all\.csv$/.test(f));
if (files.length !== 1) throw Error("需要唯一的 GITHUB *_all.csv");
const rows = parse(fs.readFileSync("Notion导出/" + files[0]), {
  bom: true,
  columns: true,
  skip_empty_lines: true,
});
fs.mkdirSync(dir, { recursive: true });
const existing = entries();
const used = new Set(existing.map((e) => e.doc.get("slug")));
for (const row of rows) {
  const name = row.标题
    .replace(/^\s*「(?:Skill\s*)?/i, "")
    .replace(/\r?\n/g, "")
    .trim();
  const link = row.仓库链接.trim();
  if (existing.some((e) => e.doc.get("link") === link)) continue;
  const category = row.类型.trim();
  const [, year, month, day] = row.收集时间.match(/(\d{4})年(\d+)月(\d+)日/);
  const addedAt = [year, month.padStart(2, "0"), day.padStart(2, "0")].join(
    "-",
  );
  const body = row.简介.trim() || name;
  const chars = Array.from(body.replace(/\s+/g, " "));
  const summary =
    chars.length > 60 ? chars.slice(0, 59).join("") + "…" : chars.join("");
  const base = slugFor(link, name);
  let slug = base;
  for (
    let i = 2;
    used.has(slug) || fs.existsSync(dir + "/" + slug + ".md");
    i++
  )
    slug = base + "-" + i;
  used.add(slug);
  const source = new URL(link).hostname === "github.com" ? "github" : "web";
  save(
    dir + "/" + slug + ".md",
    {
      name,
      slug,
      category,
      summary,
      link,
      source,
      installed: row.安装状态 === "已安装",
      addedAt,
    },
    "\n" + body + "\n",
  );
  console.log(slug);
}
