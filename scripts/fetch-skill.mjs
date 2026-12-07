import fs from "node:fs";
import { pathToFileURL } from "node:url";
import {
  api,
  metadata,
  repository,
  slugFor,
  entries,
  dir,
  save,
} from "./catalog.mjs";

export async function fetchSkill(link) {
  const id = repository(link);
  const [, , , kind, ref, ...parts] = new URL(link).pathname.split("/");
  if (kind === "blob") parts.pop();
  const folder = parts.length ? parts.join("/") + "/" : "";
  const query = ref ? "?ref=" + ref : "";
  const repo = await metadata(id);
  async function content(path) {
    const file = await api(id + "/" + path + query, true);
    return file?.content ? Buffer.from(file.content, "base64").toString() : null;
  }
  const readme =
    (folder && (await content("readme/" + folder.slice(0, -1)))) ||
    (await content("readme"));
  const skill = await content("contents/" + folder + "SKILL.md");
  return { link, repo, readme, skill };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const data = await fetchSkill(process.argv[2]);
  const { link, repo, readme, skill } = data;
  const all = entries();
  const existing = all.find((e) => e.doc.get("link") === link);
  const base = slugFor(link, repo.name);
  let slug = existing?.doc.get("slug") ?? base;
  for (
    let i = 2;
    !existing &&
    (fs.existsSync(dir + "/" + slug + ".md") ||
      all.some((e) => e.doc.get("slug") === slug));
    i++
  )
    slug = base + "-" + i;
  fs.mkdirSync(".cache", { recursive: true });
  fs.writeFileSync(
    ".cache/" + slug + ".json",
    JSON.stringify(data, null, 2),
  );
  if (!existing) {
    save(
      dir + "/" + slug + ".md",
      {
        name: repo.name,
        slug,
        link,
        source: "github",
        draft: true,
        category: "待分类",
        summary: "待补全",
        addedAt: new Date().toISOString().slice(0, 10),
      },
      "",
    );
  }
  console.log(slug, readme?.length ?? 0, skill?.length ?? 0);
}
