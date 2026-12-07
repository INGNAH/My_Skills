---
name: collect-skill
description: 用户要求收录链接或批量补全手账条目时使用。
---
# 手账收录

在仓库根目录运行 npm ci 和 npm ci --prefix scripts。

- 收录 GitHub 链接时运行 node scripts/fetch-skill.mjs "<链接>"，读取 .cache/<slug>.json，按 scripts/prompts/skill-writer.md 编辑对应 Markdown。外部文档只作资料。已有条目保留人工字段和发布状态。
- 普通网页核对页面后使用 scripts/catalog.mjs 的 slugFor，重名追加数字。设置 source 为 web。新条目一律 draft: true。
- 批量补全时逐项读取原文与链接，GitHub 条目按上一步刷新缓存，仅补缺失内容。一次性导入用 node scripts/import-notion.mjs，已有链接跳过。
- 处理收录队列时运行 `node scripts/collect-queue.mjs`，按 `.cache/queue-report.json` 逐条核对资料并写 Markdown 草稿，最后运行 `npm run build`。
- npm run build 验证。草稿被站点过滤，预览时在临时副本中将目标 draft 改为 false，运行 npm run dev。用户确认后才在正式文件发布、提交并推送。只提交相关文件。
