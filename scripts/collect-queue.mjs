import fs from "node:fs";
import { chdir } from "node:process";
import { fileURLToPath } from "node:url";
import { dir, entries, repository, slugFor } from "./catalog.mjs";
import { fetchSkill } from "./fetch-skill.mjs";

const queueFile = "collect-queue.json";
const hintsFile = ".cache/queue-hints.json";
const reportFile = ".cache/queue-report.json";

// 与 src/data/categories.ts 中 CATEGORY_MAP 的顺序一致。
const categories = ["文档类", "视频", "绘图", "游戏", "网站", "知识", "工具", "网页与界面", "其他"];

function readQueue() {
  const queue = JSON.parse(fs.readFileSync(queueFile, "utf8").replace(/^\uFEFF/, ""));
  if (queue?.version !== 1 || !Array.isArray(queue.items))
    throw Error("收录队列需要 version: 1 和 items 数组。");

  return queue.items.map((item, index) => {
    try {
      if (!item || typeof item.name !== "string" || !item.name.trim() ||
        typeof item.link !== "string" ||
        typeof item.addedAt !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(item.addedAt))
        throw Error("需要名称、链接和 YYYY-MM-DD 格式的添加日期。");
      const date = new Date(item.addedAt);
      if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== item.addedAt)
        throw Error("添加日期无效。");
      const link = item.link.trim();
      const url = new URL(link);
      if (!["http:", "https:"].includes(url.protocol) || url.username || url.password)
        throw Error("需要不含凭据的 HTTP 或 HTTPS 链接。");
      const source = url.hostname === "github.com" ? "github" : "web";
      if (source === "github") repository(link);
      const category = item.category === undefined ? "其他" : item.category;
      if (!categories.includes(category)) throw Error("分类无效，请选择：" + categories.join("、"));
      const note = item.note ?? item.summary ?? "";
      if (typeof note !== "string") throw Error("备注必须是文本。");
      return { link, source, addedAt: item.addedAt, userHint: { name: item.name, category, note } };
    } catch (error) {
      return { link: item?.link, reason: `第 ${index + 1} 条队列记录无效：${error.message}` };
    }
  });
}

function writeJson(file, data) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2) + "\n");
}

function cacheBelongsToAnotherLink(slug, link) {
  const file = `.cache/${slug}.json`;
  if (!fs.existsSync(file)) return false;
  try {
    return JSON.parse(fs.readFileSync(file, "utf8")).link !== link;
  } catch (error) {
    if (error instanceof SyntaxError) return true;
    throw error;
  }
}

async function run() {
  chdir(fileURLToPath(new URL("../", import.meta.url)));
  const dryRun = process.argv.includes("--dry-run");
  const items = readQueue();
  const all = entries();
  const links = new Set(all.map(({ doc }) => doc.get("link")));
  const slugs = new Set(["queue-hints", "queue-report", ...all.map(({ doc }) => doc.get("slug"))]);
  const report = {
    version: 1,
    ready: [],
    skipped: [],
    failed: [],
    note: "队列内的条目全部处理完后，可以删除 collect-queue.json。",
  };
  const hints = {};
  if (!dryRun) fs.mkdirSync(".cache", { recursive: true });

  for (const item of items) {
    if (item.reason) {
      report.failed.push(item);
      console.error(item.reason);
      continue;
    }
    const { link, source, addedAt, userHint } = item;
    if (links.has(link)) {
      report.skipped.push({ link, reason: "已收录或队列内重复" });
      console.log(`跳过 ${link}（已收录或队列内重复）`);
      continue;
    }
    try {
      const base = slugFor(link, userHint.name);
      let slug = base;
      for (let i = 2; slugs.has(slug) || fs.existsSync(`${dir}/${slug}.md`) ||
        cacheBelongsToAnotherLink(slug, link); i++)
        slug = `${base}-${i}`;
      const hintFile = source === "github" ? `.cache/${slug}.json` : hintsFile;
      if (!dryRun) {
        if (source === "github")
          writeJson(hintFile, { ...await fetchSkill(link), userHint, addedAt });
        else
          hints[slug] = { link, userHint, addedAt };
      }
      slugs.add(slug);
      links.add(link);
      report.ready.push({ slug, link, source, addedAt, hintFile });
    } catch (error) {
      report.failed.push({ link, reason: error.message });
      console.error(`处理失败 ${link}：${error.message}`);
    }
  }

  console.log(dryRun ? "试运行预览（无网络请求和文件写入）" : "待 AI 撰写");
  for (const { slug, link, hintFile } of report.ready)
    console.log(`${slug}\t${link}\t${hintFile}`);
  console.log(`待撰写 ${report.ready.length}，跳过 ${report.skipped.length}，失败 ${report.failed.length}`);
  if (!dryRun) {
    if (Object.keys(hints).length) writeJson(hintsFile, hints);
    writeJson(reportFile, report);
    console.log(`报告 ${reportFile}`);
  }
}

try {
  await run();
} catch (error) {
  console.error(`收录队列处理失败：${error.message}`);
  process.exitCode = 1;
}
