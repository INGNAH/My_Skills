import fs from "node:fs";
import { pinyin } from "pinyin-pro";
import YAML from "yaml";

export const dir = "src/content/skills";
export function slugFor(link, name) {
  const url = new URL(link);
  const [owner, repo, kind, branch, ...path] = url.pathname
    .split("/")
    .filter(Boolean);
  const raw =
    url.hostname === "github.com"
      ? kind === "tree" && path.length
        ? path.at(-1)
        : owner + "-" + repo
      : pinyin(name, { toneType: "none", nonZh: "consecutive" });
  const slug = decodeURIComponent(raw)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  if (!slug) throw Error("无法生成 slug: " + link);
  return slug;
}
export function read(file) {
  const match = fs
    .readFileSync(file, "utf8")
    .match(/^---\r?\n([\s\S]*?)^---[ \t]*\r?\n([\s\S]*)$/m);
  if (!match) throw Error(file);
  return { doc: YAML.parseDocument(match[1]), body: match[2] };
}
export function save(file, data, body) {
  const temp = file + "." + process.pid + ".tmp";
  fs.writeFileSync(
    temp,
    "---\n" + YAML.stringify(data, { lineWidth: 0 }) + "---\n" + body,
  );
  fs.renameSync(temp, file);
}
export function entries() {
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const file = dir + "/" + f;
      return { file, ...read(file) };
    });
}
export async function api(path, optional = false) {
  const headers = { Accept: "application/vnd.github+json" };
  if (process.env.GITHUB_TOKEN)
    headers.Authorization = "Bearer " + process.env.GITHUB_TOKEN;
  const response = await fetch("https://api.github.com/repos/" + path, {
    headers,
    signal: AbortSignal.timeout(30000),
  });
  if (optional && response.status === 404) return null;
  if (!response.ok) {
    const rateLimited = response.status === 429 ||
      (response.status === 403 &&
        (response.headers.get("x-ratelimit-remaining") === "0" ||
          response.headers.has("retry-after") ||
          /rate limit/i.test(await response.text())));
    if (rateLimited)
      throw Error("GitHub API 已限流，请等待额度恢复或设置 GITHUB_TOKEN 后重试。");
    throw Error(path + " HTTP " + response.status);
  }
  return response.json();
}
export function repository(link) {
  const url = new URL(link);
  const [owner, name] = url.pathname.split("/").slice(1);
  if (url.hostname !== "github.com" || !owner || !name)
    throw Error("需要 GitHub 仓库链接");
  return owner + "/" + name.replace(/\.git$/, "");
}
export async function metadata(id) {
  const r = await api(id);
  return {
    owner: r.owner.login,
    name: r.name,
    avatar: r.owner.avatar_url,
    stars: r.stargazers_count,
    forks: r.forks_count,
    license: r.license?.spdx_id ?? null,
    createdAt: r.created_at,
    pushedAt: r.pushed_at,
    syncedAt: new Date().toISOString(),
  };
}
