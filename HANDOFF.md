## R1 · Neon（骨架 + 视觉基础）
- **完成内容**：初始化 Astro 5（`site: https://ingnah.github.io`, `base: /My_Skills`，含 Windows 盘符大小写兼容）；完成米白点阵纸/黑板深色 Token 与全局样式、主题切换、Content Layer Schema、侧边栏（马克笔涂抹选中态 + 可配置隐藏的「新增 Skill」胶带便签浮层）、便利贴卡片、瀑布流首页、分类页、实时搜索、极简占位详情页及 3 条演示数据。
- **新建文件**：`package.json`, `tsconfig.json`, `astro.config.mjs`, `.gitignore`, `src/content.config.ts`, `src/styles/{tokens,global}.css`, `src/data/{site,categories}.ts`, `src/utils/{hash,skills}.ts`, `src/components/{Icon,Tape,Stamp,ThemeToggle,SearchBar,Sidebar,SkillCard}.astro`, `src/layouts/Base.astro`, `src/pages/{index,category/[slug],skills/[slug]}.astro`, `src/content/skills/*.md`（3 条假数据）。
- **`Icon.astro` 移交说明（R2 起归 Astra 维护）**：接口固定为 `{ name: string, size?: number = 20, class?: string }`（`currentColor`, `stroke-width="2"`, `stroke-linecap="round"`），当前为圆圈/方框几何占位。
- **待替换手绘 SVG 图标名清单（§5.7）**：
  - 分类：`cat-all`, `cat-docs`, `cat-video`, `cat-drawing`, `cat-game`, `cat-web`, `cat-knowledge`, `cat-tools`, `cat-ui`, `cat-default`
  - 交互：`search`, `arrow-up-right`, `star`, `star-filled`, `copy`, `sun`, `moon`, `plus`
  - 工具：`tool-claude`, `tool-codex`, `tool-agy`
- **遗留与 R2（Astra）注意事项**：
  1. 导入 Notion 19 条真实数据至 `src/content/skills/*.md` 后，请删除或覆盖 R1 的 3 条演示 md（Schema 已兼容 `slug`、`installed`、`source`、`draft`、`repo` 字段）。
  2. `src/data/categories.ts` 已配齐现有全部分类英文 slug；若出现新分类会自动回退 `cat-<hash>` 并打印构建警告，届时请在 HANDOFF 记录分类名由 Neon 补配。
  3. `src/pages/skills/[slug].astro` 当前为极简占位页，由 Neon 在 R4 按 §5.6 重做。
  4. **重要**：R2 下一轮（R3）为 Claude 美术评审 #1，请 Astra 在 R2 完工后把首页 + 分类页的 `1440` / `375`、浅 / 深色截图存入 `review/` 目录。

## R2 · Astra（数据、图标、收录和构建）
- 替换 Icon.astro 的 21 个图标，导入 19 条真实记录，保留非空原文，补齐摘要、用法、示例与注意事项。「探索技能」原简介为空，按目录用途补写。评分留给用户。
- 收录入口为 AGENTS.md、.agents/skills/collect-skill/SKILL.md、scripts/prompts/skill-writer.md。根目录先运行 npm ci 和 npm ci --prefix scripts。scripts/ 下提供导入、抓取、同步脚本。
- 用户更新 §6：仅 deploy.yml，main 推送、手动或每天北京时间 04:17 触发，构建时用只读 GITHUB_TOKEN 拉取数据，直接发布 Pages。无定时提交，Markdown 不存 repo。
- 手动运行 node scripts/sync-repos.mjs 生成 .cache/repos.json，按 slug 索引。本地实测 18 个 GitHub 仓库，普通网页无记录。请求失败时可复用同仓库旧缓存。
- 每项字段为 owner、name、avatar、stars、forks、license（可空）、createdAt、pushedAt、syncedAt（时间为 ISO 字符串）。
- R4 Neon 在 src/pages/skills/[slug].astro 导入 `import RepoInfo from '../../components/RepoInfo.astro'`，放置 `<RepoInfo slug={getSkillSlug(skill)} />`，按 §5.6 调样式。缺数据时组件留空。当前详情页仍为 R1 版本。
- npm run build 生成 27 页。R3 Claude 请看 review/ 下 home 与 category（文档类）各 4 张全页图，1440/375 × light/dark。实测页面宽度与视口一致，手机分类条可横滑。请按 §5.8 写 REVIEW-1.md。
- 发布完成：main 8b5fc7a，Actions 47287856508 同步 18 个仓库、构建 27 页并成功发布 https://ingnah.github.io/My_Skills/ 。首页 19 条、文档类 5 条、抽查详情页均返回 200。部分 Action 有 Node 20 弃用提示，后续可升级。

## R3 · Claude（美术评审 #1）
- 只看 review/ 下 8 张截图，未读代码，产出 REVIEW-1.md。未改任何代码。
- §5.8：对比度、倾斜、禁用风格通过；深色描边和胶带抢标题（第 3 条）不通过；reduced-motion 留 R5。
- R4 Neon 先做 P0：分类页 1440 列塌陷（改行优先 grid）、375 贴纸条只露 1.4 个且看不到选中项、375 选中贴纸双层框。
- 然后 P1：深色 `--line` → `#8f998f`、深色马卡龙色和胶带 `.85`、Patrick Hand 数字 15px、侧栏对齐与色点描边、涂抹形状。
- P2 先试后定（`--disp` 英文回退顺序）；底栏补标签需用户同意。
- 做完请重截同样 8 张图供 R6 对照。

## R4 · Neon（落实 REVIEW-1 + 详情页完成）
- **REVIEW-1 落实**：P0-1 列表改行优先 CSS Grid（修复分类页 1440 列塌陷与横读日期乱序）；P0-2/P0-3 重构 `<1024px` 贴纸栏（去外框、`<640px` 隐藏新增按钮、右侧 24px `mask-image` 渐隐、选中项自动居中滚入、单层黄底选中态，375 首屏露出 ≥3 个完整贴纸）；P1-1~P1-6 深色 `--line: #8f998f` 与柔和虚线 `--dash`、深色粉笔马卡龙胶带 `.85`、`Patrick Hand` 数字统一 `15px / line-height: 1`、侧栏空色点对齐与 `#3a3026` 描边、不规则马克笔涂抹；P2-1 实测 `Patrick Hand` 拉丁字母比中文细瘦发虚，按约定回退 `ZCOOL KuaiLe` 并加 `letter-spacing: 0.02em`；P2-2 经用户确认在无评分/工具时底栏左侧单行补显最多 2 个去重 `#标签`。
- **§5.6 详情页与 RepoInfo**：重做 `src/pages/skills/[slug].astro`（手绘箭头面包屑、顶部主卡 + 黄色马克笔外链按钮 + 可选安装命令复制出「已复制 ✓」印章、右上 `-6°` 圆形手绘印章［未评分时为淡虚线 `待评` + `star` 图标］、左侧 28px 行高横线笔记本纸正文、右侧虚线手账「项目信息」+ 底部最多 3 张同类卡片）；升级 `src/components/RepoInfo.astro` 模板样式（保留 `slug` 与 `.cache/repos.json` 读取逻辑不变）。
- **修改文件**：`src/styles/{tokens,global}.css`, `src/components/{Sidebar,SkillCard,RepoInfo}.astro`, `src/pages/skills/[slug].astro`，并重截 `review/` 下全部 8 张对照图（1440/375 实测零横滚）。
- **交接 R5（Astra）注意**：
  1. 请按 §7 与 REVIEW-1 第三节跑查：`375px` 全站（含详情页）无横滚、深色对比度、`prefers-reduced-motion`（hover 扶正上浮、主题切换、复制印章）、字体回退与构建无警告，并实测「收录」流程新增 1 条产出 `QA.md`。
  2. R5 下一轮（R6）是 Claude 最终美术评审 #2（全站截图），请 Astra 在 R5 完工后补齐含详情页在内的全站截图至 `review/`。

## R5 · Astra（全站跑查与收录实测）
- QA.md 已记录 224 个页面状态、构建结果和搜索复现步骤。375px 无页面横滚，分类选中项可见。深色常规文字最低 6.24:1，复制印章 5.46:1。字体回退、减少动效、刷新倾角均通过。
- 首次增量构建对四条改名记录提示重复 ID，独立冷构建和再次构建均为 27 页、零警告。
- 按 REVIEW-1 调整四条混排标题和 scripts/prompts/skill-writer.md。实测新增 src/content/skills/pbakaus-impeccable.md，保留待审草稿，隔离预览共 29 页。复制测试验证写入参数和印章反馈，使用模拟剪贴板。
- **请 Neon 优先修复搜索**：SearchBar.astro 在卡片解析前查询并提前返回。将整个初始化延后至 DOMContentLoaded，已在临时响应中验证首页和分类页的匹配、无结果、清空。按所有权留给 Neon 修改。
- R6 Claude 请看 review/ 根目录 home、category（文档类）、detail（PPT 制作流程）、draft-impeccable（待审安装区）四组。其余页面在 review/site/。共 112 张，均含 1440/375 × 浅/深色。请按 §5.8 写 REVIEW-2.md。
- 本轮基于本地 R4 工作区，未发布。

## R5.1 · Neon（搜索修复补丁）
- **修复内容**：修改 `src/components/SearchBar.astro`，将卡片元素查询与过滤事件挂载延后至 `DOMContentLoaded`（`{ once: true }`），并补充 `search` 清空事件监听与回退输入值同步。
- **回归与截图**：`npm run build` 27 页零警告通过；浏览器实测首页与「文档类」分类页搜索（`PPT Master` → `1` 项、`no-match-54321` → `0` 项并显示空状态、清空恢复 `19` / `5` 项）全部通过；已同步刷新 `review/` 根目录下 `home-*` 与 `category-*` 8 张截图，其余 R5 全站截图共 112 张完整保留供 R6 Claude 终审。

## R6 · Claude（美术评审 #2，最终）
- 只看 review/ 根目录 16 张和 site/ 抽样截图，未读代码，产出 REVIEW-2.md。未改代码。
- REVIEW-1 全部落实；§5.8 除详情页标题偏弱外均通过。
- R7 先做 P0-1：详情页正文横线穿过文字中间，改成横线画在段落上、落在每行底部。
- 然后 P1：GitHub 头像空圈回退、主卡标题 36px 与胶带 72×18、印章 -6°、信息栏行 grid 对齐、375 分类条左侧渐隐。
- P2 可选：同行卡片底栏对齐、面包屑手绘箭头、数字 16px。
- 图标 `github`、`chevron-right` 和头像回退归 Astra。

## R7 · Neon（落实 REVIEW-2 · 一人收尾完工）
- **一人收尾说明**：按用户确认与 REVIEW-2 第五节约定，本轮由 Neon 统一落实全部 P0/P1/P2 修改（含跨模块的 `src/components/Icon.astro` 新增 `chevron-right` / `github` 手绘图标与 `src/components/RepoInfo.astro` 头像失败隐藏回退逻辑）。
- **核心修改**：
  1. **P0-1 正文横线**：`tokens.css` 新增 `--rule`，`[slug].astro` 改为在 `p, li` 自身绘制 `28px` 底部横线（`h2/h3/blockquote/pre` 无背景线），实测横线稳定落在每行文字下方 4–6px，彻底消除穿字现象。
  2. **P1-1 ~ P1-5**：`RepoInfo.astro` 默认显示手绘 `github` 图标并在头像 `onload` 后切换为 `18px` 圆头像（消除离线/失败空圈）；详情主卡标题提至 `36px`（窄屏 `26px`）、顶部胶带改为 `72×18` 偏左 `-3°`；右上圆形印章保持 `-6°` 倾斜并补齐内部虚线与评分态 `--accent` 实线框；信息栏统一改为 `auto minmax(0, 1fr)` Grid 右对齐限宽 `70%` 单行省略；`Sidebar.astro` 窄屏贴纸条支持左右双侧渐隐遮罩（起点自动切 `.at-start`）。
  3. **P2-1 ~ P2-3**：首页/分类页/同类推荐改为 `align-items: stretch` 实现同行卡片底栏对齐；面包屑改用 `<Icon name="chevron-right" size={12} />`；`Patrick Hand` 数字统一提至 `16px` + `letter-spacing: 0.03em`。
- **修改文件**：`src/styles/{tokens,global}.css`, `src/components/{Icon,Sidebar,SkillCard,RepoInfo}.astro`, `src/pages/skills/[slug].astro`。
- **验收状态**：`pbakaus-impeccable.md` 保持 `draft: true`；正式 `npm run build` 27 页零警告通过；已重截 `review/` 根目录下 `home-*`、`category-*`、`detail-*`、`draft-impeccable-*` 全部 16 张对照图（1440/375 零横滚）。本地收尾完毕，待用户确认后即可提交推送。

## R8 · agy / Codex / WorkBuddy（收录弹窗 + 队列脚本 + 详情页安装与 Stars）
- 收录弹窗：侧栏「收录」打开手绘弹窗，粘贴 GitHub 链接逐条校验并生成草稿。`src/components/CollectModal.astro`（新）、`Sidebar.astro`、`layouts/Base.astro`、`data/site.ts`、`styles/global.css`。
- 队列脚本：`npm run queue` 读取 `.cache/queue-report.json`，批量核对并补全缺失字段。`scripts/collect-queue.mjs`（新）、`fetch-skill.mjs`、`catalog.mjs`、`prompts/skill-writer.md`、`AGENTS.md`、`.agents/skills/collect-skill/SKILL.md`、`.gitignore`、`package.json`。
- 详情页：新增收藏（localStorage）与 GitHub Stars / Fork / 最近提交 / 移除收藏。`src/utils/repos.ts`（新）、`Icon.astro`（+bookmark/bookmark-filled/fork/commit/trash/x）、`RepoInfo.astro`、`pages/skills/[slug].astro`。
- 构建：`npm ci` 与 `npm ci --prefix scripts` 恢复与 lock 一致；`npm run build` 27 页、零警告，`pbakaus-impeccable.md` 仍为 `draft: true`。
- 交接 R9 Claude：请看 `review/r8/` 的 12 张截图（`modal-*` 4 张、`detail-impeccable-*` 4 张、`detail-github-*` 4 张），按 PLAN §5.8 写 `REVIEW-3.md`，重点看弹窗手绘感、安装区与 Stars 排版。

## R11 · Codex / WorkBuddy（详情页在线编辑与安装命令改版）
- 详情页移除收藏按钮及 localStorage 逻辑；安装命令框改为常驻，有 `install` 显示命令并复制，无则显示「暂无安装命令，待编辑」且复制按钮禁用。
- 新增 `src/components/DetailEditor.astro`：首次点「编辑」弹出手绘风 Fine-grained Token 弹窗（存本机 `skill-handbook:gh-token`，可更换/清除），编辑态仅改安装命令 + 4 个正文板块，直连 GitHub REST API 提交 `INGNAH/My_Skills` 的 `main` 并即时更新 DOM。
- 改动文件：`src/pages/skills/[slug].astro`、`src/components/DetailEditor.astro`（新）、`src/components/Icon.astro`；截图 `review/r11/*.png` 4 张。
- 验证：`npm run build` 27 页零警告；`git status` 仅上述改动与 `review/r11/`，`pbakaus-impeccable.md` 仍为 `draft: true`。
- 本轮未提交、未推送，待用户确认后再提交推送。

## R12 · Neon / Codex / CodeBuddy（手绘排序、#标签搜索、五星打分、安装开关与美术审核）
- **排序与搜索**：新增 `src/components/SortBar.astro`（手绘风自定义下拉菜单，保留收录时间 / 最近更新 / 推荐指数 3 项，自动回退旧 `stars` 缓存，荧光笔黄选中态无系统蓝）；`SearchBar.astro` 支持多词 AND 与 `#标签` 仅搜标签，精简 placeholder 为「搜索技能或 #标签…」适配 375px。
- **五星打分与安装开关**：详情页印章下方新增 5 星点击打分（支持再次点击取消回到待评），右侧「项目信息 → 本地状态」改为始终可见的手绘滑条开关；均复用 `DetailEditor.astro` 的 `writeFile` 串行队列实现「本地 `localStorage` 即时生效 + 有 Token 自动写回 GitHub frontmatter」。
- **全站星级同步**：新增 `src/utils/ratings.ts`，`SkillCard.astro` 自动同步本地评分并切换 `.fallback-tags`，覆盖首页、分类页及详情页底部「同分类的其他 Skill」。
- **美术评审与打磨**：CodeBuddy 截取 `review/r12/` 6 张 2x DPR 图，Neon 对照 §5 与参考 PDF 输出 `REVIEW-4.md`；Codex 修复深色星色、375px 简介宽度、来源链接 `↗` 裁切、13px 字号红线及 Token 弹窗 3px 大圆角外框与 2px 控件描边，详情页面包屑切换为 `ZCOOL KuaiLe` 手绘体。
- **改动文件**：`src/components/{SortBar,SearchBar,SkillCard,DetailEditor}.astro`、`src/utils/ratings.ts`、`src/pages/{index,category/[slug],skills/[slug]}.astro`、`src/styles/global.css`、`REVIEW-4.md`、`review/r12/*.png`。
- **验证与发布**：`npm run build` 27 页零错误零警告，375px 零横滚；已基于远端在线编辑提交 `fdc310b` rebase 并推送上线（`a9b245d`）。

## R13 · Neon / Codex / CodeBuddy（收录分类与备注、「其他」分类、描边统一与小标签清理）
- **收录弹窗与「其他」分类**：`src/data/categories.ts` 新增「其他」（`slug: other`）并导出 9 项预设顺序；侧栏「其他」固定排在最后且 0 条常驻显示，`/category/other` 渲染居中手绘胶带空状态卡；`CollectModal.astro` 新增必填手绘分类下拉（默认「其他」，复用 `DropdownChevron.astro`）并将「仓库简介」改为「备注」（注明不显示在网站上），兼容旧暂存队列与 `collect-queue.mjs` / `skill-writer.md`（AI 必须采用用户指定分类）。
- **后续新增分类流程**：以后「其他」里攒多后，只需在 `src/data/categories.ts` 的 `CATEGORY_MAP` 补充新分类（名称、`slug`、手绘图标、马卡龙色）并同步更新 `scripts/collect-queue.mjs` 预设列表，再把对应 `src/content/skills/*.md` 的 `category` 改过去即可。
- **美术评审与规范补齐**：CodeBuddy 截 `review/r13/` 6 张图，输出 `REVIEW-5.md`；Codex 修复 375px 暂存条目排版与链接单行省略、分类马卡龙 chip、空状态居中卡片，并按全站规范统一弹窗外框 3px、列表卡片/角标/按钮/标签一律 2px + 硬投影、`--num` 字号 ≥ 15px，写入 `PLAN.md §5.8` 第 7 条红线。
- **小标签清理**：按用户确认彻底移除全站 `tags` 功能（保留全部分类）：清理 `SearchBar.astro`、`SkillCard.astro`、`ratings.ts`、`skills/[slug].astro`、`content.config.ts`、`skill-writer.md` 及 `src/content/skills/` 全部 20 篇 Markdown 的 `tags:` 字段。
- **改动文件**：`src/components/{CollectModal,SortBar,DropdownChevron,SearchBar,SkillCard}.astro`、`src/data/categories.ts`、`src/utils/{skills,ratings}.ts`、`src/pages/{category/[slug],skills/[slug]}.astro`、`src/styles/global.css`、`src/content.config.ts`、`src/content/skills/*.md`（20 篇）、`scripts/{collect-queue.mjs,prompts/skill-writer.md}`、`PLAN.md`、`HANDOFF.md`、`REVIEW-5.md`、`review/r13/*.png`。
- **验证**：`npm run build` 28 页零错误零警告，新旧队列 dry-run 通过，375px 零横滚，Neon 视觉复审通过。

