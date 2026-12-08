# 我的 Skill 手账站 · 开发方案（交接给 Neon / Codex）

> 统筹：Claude（方案 + 美术把关）｜执行：Neon（主开发）、Codex（协同）
> 参考：skillhey.com/zh/skills 的「左侧分类 + 右侧瀑布流 + 详情页」结构；视觉沿用 `参考手绘风/手绘风看板_提示词与代码.pdf`

---

## 1. 目标与范围

| 阶段 | 内容 |
|---|---|
| **MVP（本次）** | 首页：左侧分类栏 + 右侧瀑布流卡片 + 搜索；详情页：每个 skill 一页；19 条数据从 Notion 导出迁入；浅色 / 黑板深色主题；部署到 GitHub Pages |
| **V1.1** | 收藏（localStorage），详情页收藏按钮已在 R11 移除 |
| **以后** | 独立域名、Decap CMS 在线编辑、分享给别人 |

不做：账号体系、后端数据库、评分系统（skillhey 的「质量评分」改为自己的「推荐指数 ★1–5」）。

## 2. 技术选型

- **Astro 5 + 原生 CSS（CSS 变量）**，不用 Tailwind（手绘风用细腻的自定义 CSS 更好控）。
  - 理由：纯静态输出，GitHub Pages 原生支持；Content Collections 天生适合「一个 skill 一个 Markdown」；详情页自动生成。
- 交互用少量原生 JS（搜索、分类筛选、主题切换），不引入 React。
- 瀑布流：CSS `columns`（简单稳定）；卡片 `break-inside: avoid`。
- 部署：GitHub Actions `withastro/action` → Pages。`astro.config` 需设 `site` 和 `base`（**仓库名待定，需用户确认**）。

## 3. 目录结构

```
SKILL/
├─ PLAN.md
├─ 参考手绘风/                  # 只读参考
├─ scripts/
│  └─ import-notion.mjs        # Notion CSV → src/content/skills/*.md（一次性）
├─ data/notion-export.csv      # 用户从 Notion 导出后放这里
├─ src/
│  ├─ content.config.ts        # skills 集合 schema
│  ├─ content/skills/*.md      # 每个 skill 一份
│  ├─ styles/tokens.css        # 颜色/字体/圆角变量（§5）
│  ├─ styles/global.css
│  ├─ components/
│  │  ├─ Sidebar.astro  SkillCard.astro  SearchBar.astro
│  │  ├─ Stamp.astro（印章标签） Tape.astro  Icon.astro（手绘 SVG）
│  │  └─ ThemeToggle.astro
│  ├─ layouts/Base.astro
│  └─ pages/
│     ├─ index.astro              # 全部
│     ├─ category/[slug].astro    # 分类页（与首页同布局）
│     ├─ skills/[slug].astro      # 详情页
└─ public/covers/                 # 封面图（可选）
```

## 4. 数据模型（Markdown frontmatter）

```yaml
---
name: Impeccable                 # 必填，来自 Notion「名称」
slug: impeccable                 # 必填，URL 用，英文小写-连字符
category: 网页与界面              # 必填，来自 Notion「分类」
summary: 面向 AI 编程 Agent 的前端设计 Skill   # 必填，「简单描述」，卡片显示，≤60 字
link: https://github.com/pbakaus/impeccable   # 必填，「链接」
install: npx impeccable install  # 选填，详情页带复制按钮
cover: /covers/impeccable.png    # 选填，没有则显示手绘占位图
rating: 4                        # 选填 1–5，我的推荐指数
tools: [claude, codex, agy]      # 选填，适用工具，决定胶带颜色
addedAt: 2026-12-04              # 必填
---
（正文 = 详情页的「详细介绍」：用途、使用心得、示例 prompt、注意事项，自由 Markdown）
```

- 分类列表**由数据自动汇总**，侧边栏显示「分类名 + 数量」，不需要另维护。
- 分类 → 手绘图标/色的映射写在 `src/data/categories.ts`，未配置的分类用默认图标。

**导入脚本**：读 `Notion导出/GITHUB ..._all.csv`（UTF-8，已确认列名）：

| CSV 列 | 字段 | 清洗规则 |
|---|---|---|
| 标题 | name | 去掉前缀「「Skill 」「「」、去换行和首尾空格 |
| 仓库链接 | link | 原样；非 github.com 的标记 `source: web` |
| 安装状态 | installed | 「已安装」→ true，其余 false |
| 简介 | summary + 正文初稿 | 超 60 字截断进 summary，全文放正文 |
| 类型 | category | 原样（现有：网站、视频、文档类…） |
| 收集时间 | addedAt | 「2026年12月4日 05:39」→ `2026-12-04` |

slug：GitHub 链接取 `owner-repo`（tree 子路径取最后一段），否则名称转拼音；冲突加后缀。导入后用 §6.2 的批量补全，生成详细介绍。

**额外字段（GitHub 自动同步，对标 skillhey 详情页）**：`repo: {owner, name, avatar, stars, forks, license, createdAt, pushedAt, syncedAt}`，由 Action 定时用 GitHub API 写入，人不手改。`draft: true` 的条目不上线（AI 新增默认 draft，你审核后改 false）。

## 5. 美术规范（重点，Claude 把关）

### 5.1 风格一句话
**「手账收藏夹」**：米白点阵纸上贴着一张张便利贴，每张便利贴就是一个 skill。清晰第一，装饰克制。

### 5.2 设计 Token（直接沿用 PDF，并扩展）
```css
:root{
  --paper:#fbf6ea; --dot:#e4d9bf; --ink:#4a4036; --sub:#7a6e60;
  --line:#6b5d4d;  --card:#fffdf5; --chip:#fff8e1;
  --shadow:rgba(90,70,40,.22);
  --accent:#f4c95d;              /* 主强调：荧光笔黄，用于主按钮/选中态（呼应 skillhey 的黄按钮） */
  /* 分类马卡龙色（卡片顶部胶带 & 侧栏小色点），按分类循环取 */
  --m1:#f5d6e6; --m2:#d9c8f7; --m3:#b9ece9; --m4:#c9e7b8; --m5:#fde2b3; --m6:#cfe0fa;
  --disp:"ZCOOL KuaiLe","Noto Sans SC","PingFang SC","Microsoft YaHei",sans-serif;
  --body:"Noto Sans SC","PingFang SC","Microsoft YaHei",sans-serif;
  --num:"Patrick Hand","Noto Sans SC",sans-serif;
  --r-hand:6px 14px 7px 12px / 12px 7px 14px 6px;
}
```
深色 = 黑板粉笔风，覆写同名变量（值见 PDF 第 3 段代码），`--accent` 深色下改 `#e8c35a`。手动切换按钮 + 跟随系统，存 localStorage。

### 5.3 布局
- **桌面（≥1024px）**：左侧栏固定 240px（sticky），右侧内容区；瀑布流 3 列（≥1440 为 4 列），列间距 28px（要给倾斜和胶带留空）。
- **平板（640–1023）**：侧栏收成顶部横向滚动的「标签贴纸」行；瀑布流 2 列。
- **手机（<640）**：单列；无横向滚动（375px 必测）。
- 顶部：站名（ZCOOL KuaiLe，手绘下划线 SVG）+ 搜索框（手绘框）+ 主题切换。

### 5.4 侧边栏（参考 skillhey，手账化）
- 像「手账目录页」：每项 = 手绘小图标 + 分类名 + 右侧数字（Patrick Hand）。
- 选中态：荧光笔黄色**马克笔涂抹**背景（不规则圆角 + 轻微倾斜的色块），不要用实心矩形。
- 顶部「全部技能」，底部「＋ 新增 Skill」（虚线手绘框按钮）。

### 5.5 卡片（瀑布流单元，对照用户截图结构）
从上到下：
1. 顶部居中**胶带**（46×14，-2°，颜色 = 分类色）
2. **封面图**（可选；有图时加 4px 白边像拍立得，圆角用 `--r-hand`；无图则不显示，靠瀑布流高低错落）
3. 分类小字（`--sub`，12px→最小 13px）
4. **名称**（ZCOOL KuaiLe 20px）+ 右上角 ↗ 手绘箭头（点击直接开外链）
5. 简介，最多 3 行省略
6. 底栏：推荐指数（手绘星星）· 适用工具小图标 · 添加日期
- 卡片：`--r-hand` 圆角、2px `--line` 描边、`3px 4px 0` 硬投影、按 slug 哈希固定 ±1° 倾斜；hover 扶正上浮 2px。
- 整卡可点进详情页。

### 5.6 详情页（对照用户截图结构）
- 面包屑：全部技能 › 分类 › 名称（手写体箭头）
- 左：大标题、简介、按钮组（**黄色马克笔主按钮「打开链接 ↗」**、安装命令框带复制按钮——复制后弹出「已复制 ✓」小印章）
- 右上：推荐指数做成**圆形手绘印章**（替代 skillhey 的质量评分框，轻微 -6° 旋转）
- 正文区：Markdown 渲染，像贴在笔记本上的一张大纸（横线纸背景可选，行高对齐 28px）
- 右侧栏「项目信息」：分类、适用工具、添加时间、链接 —— 用虚线分隔，像表格手账
- 底部：「同分类的其他 skill」3 张小卡片

### 5.7 手绘图标
内联 SVG，`stroke-width:2`，`stroke-linecap:round`，2px 抖动感手画路径，单色 `currentColor`。需要：每个分类 1 个、搜索、箭头 ↗、星星、复制、太阳/月亮、＋、Claude/Codex/agy 工具小图标。**禁止**使用 emoji 当图标、禁止引入图标库（风格会不统一）。

### 5.8 美术红线（验收时逐条检查）
1. 正文 ≥14px，任何文字 ≥13px；深色模式对比度 ≥ 4.5:1
2. 倾斜严格 ±1°，同一卡片刷新不变
3. 同屏装饰（胶带/印章/涂抹）不抢标题：名称永远是卡片最醒目元素
4. 字体只用这三种；加载失败回退系统字体不崩布局
5. `prefers-reduced-motion` 关闭所有动画
6. 不允许出现：渐变紫色背景、玻璃拟态、默认蓝色链接、AI 味的大圆角阴影卡片
7. 描边与手写数字统一：大弹窗外框 3px，常规卡片/输入框/按钮/标签/角标一律 2px solid var(--line) + 硬投影，仅虚线分隔线与虚线容器用 1.5px dashed，禁止 1px 细实线边框；Patrick Hand（--num）数字字号 ≥ 15px

## 6. 新增 Skill：agy / Codex 本地收录（不做后台）

仓库：https://github.com/INGNAH/My_Skills → 站点 `https://ingnah.github.io/My_Skills/`（Astro `base: '/My_Skills'`）。
不做 `/admin` 后台，不使用任何付费 LLM API。Git 仓库就是数据库，AI 编写由本地 agy / Codex 完成。

```mermaid
flowchart LR
  C["agy / Codex<br/>『收录 链接』"] --> F["fetch-skill.mjs<br/>抓 README+元数据"] --> G["AI 按模板写<br/>draft md"] --> H["你预览/修改"] --> R[(git push)] --> S["Actions → Pages"]
```

1. 用户说：**「收录 https://github.com/xxx/yyy」**（可附「分类：视频，重点写 xxx」）
2. `node scripts/fetch-skill.mjs <链接>`：GitHub 公开 API（无需 Key，60 次/小时）拉 repo 元数据 + README（+ SKILL.md）→ `.cache/<slug>.json`，并预填 frontmatter 机器字段
3. AI 按 `scripts/prompts/skill-writer.md` 写：名称、≤60 字 summary、分类（优先已有分类）、安装命令、详细介绍（用途 / 适合场景 / 使用方法 / 示例 prompt / 注意事项）→ `src/content/skills/<slug>.md`，`draft: true`
4. `npm run dev` 预览 → 用户确认后改 `draft: false` → commit + push
- 批量：「补全所有缺详细介绍的条目」（首次导入的 19 条用这个补全）
- 指令文件：`AGENTS.md`（Codex）+ agy 项目级 skill（**目录路径待查 agy 文档确认**，内容同 AGENTS.md）
- `sync-repos.yml`：每天用 Actions 自带 `GITHUB_TOKEN` 更新 stars / forks / 推送时间

## 7. 分工（按顺序依次执行，一次只一个人干活）

额度：Opus（Claude）最少 → 只做「美术评审」，且尽量合并成 2 次；Neon ≈ Astra → 均分开发。

| 轮次 | 谁 | 任务 | 交付物 |
|---|---|---|---|
| **R1** | **Neon** | 骨架 + 视觉基础：Astro 初始化、`base` 配置、tokens.css / global.css（§5.2）、Base 布局、主题切换、Content schema（§4）、Sidebar、SkillCard、瀑布流首页、分类页、搜索；先用 3 条假数据 | 能 `npm run dev` 看到首页 |
| **R2** | **Astra** | 数据 + 工具链：`Icon.astro` 全部手绘 SVG（§5.7）并替换 R1 占位图标；`import-notion.mjs` 导入 19 条（§4）；`fetch-skill.mjs`、`skill-writer.md`、`AGENTS.md`、agy skill（§6）；用该流程补全 19 条详细介绍；部署 Action + `sync-repos.yml` | 真实数据上线 GitHub Pages |
| **R3** | **Claude** | **美术评审 #1**：看首页 + 分类页截图（1440 / 375，浅 / 深色），按 §5.8 出一份**具体到 CSS 值**的修改清单 | `REVIEW-1.md` |
| **R4** | **Neon** | 落实 REVIEW-1；做详情页（§5.6，含 GitHub 信息块、复制按钮、推荐印章、同类推荐） | 详情页完成 |
| **R5** | **Astra** | 跑查：375px 无横滚、深色对比度、reduced-motion、字体回退、构建无警告；用「收录」流程实测新增 1 条 | `QA.md` + 修复 |
| **R6** | **Claude** | **美术评审 #2**（最终）：全站截图，出最终微调清单 | `REVIEW-2.md` |
| **R7** | **Neon 或 Astra** | 落实 REVIEW-2，收尾 | 完工 |
| **R8** | **agy + Codex** | 收录弹窗、队列脚本、详情页改版（收藏 + GitHub 信息） | `CollectModal.astro`、`collect-queue.mjs`、`repos.ts` |
| **R9** | **Claude** | **美术评审 #3**（弹窗与详情页截图） | `REVIEW-3.md` |
| **R11** | **Codex + WorkBuddy** | 详情页在线编辑：移除收藏、安装命令框常驻、手绘 Token 弹窗直连 GitHub 提交 | `DetailEditor.astro`、`review/r11/` 截图 |
| **R12** | **Neon + Codex + CodeBuddy** | 手绘风自定义排序、`#标签` 搜索、详情页 5 星打分与「本地状态」滑条开关（本地即时 + Token 写回 GitHub）、美术评审与修复 | `SortBar.astro`、`ratings.ts`、`REVIEW-4.md`、`review/r12/` 截图（已上线 `a9b245d`） |
| **R13** | **Neon + Codex + CodeBuddy** | 收录弹窗分类必选 + 备注 +「其他」常驻末位分类、美术评审与描边红线统一、彻底清理全站小标签 `tags`（含 20 篇 md） | `DropdownChevron.astro`、`CollectModal.astro`、`REVIEW-5.md`、`review/r13/` 截图 |

**交接规则（省 Opus 额度的关键）**
- 每轮结束，执行者在 `HANDOFF.md` 末尾追加：做了什么、改了哪些文件、遗留问题、下一位该注意什么（≤15 行）
- 给 Claude 评审前，**由上一位把截图存到 `review/` 目录**（文件名如 `home-1440-light.png`），Claude 只看图 + 读 HANDOFF，不读代码
- 文件所有权：tokens.css / 布局组件归 Neon；scripts、Icon、Actions 归 Astra；对方需要改时写进 HANDOFF 而不是直接改

## 8. 用户需要做的

- [x] Notion CSV 在 `Notion导出/`；仓库 INGNAH/My_Skills
- [x] 仓库 Settings → Pages → Source 选 **GitHub Actions**（R2 前完成）
- [x] 站名：「我的 Skill 手账」
- [x] 本地 push 权限：确认电脑上 git 已登录 GitHub

## 9. 开场 Prompt（每轮复制到对应新对话，把 Rn 和名字换掉）

```
你是本项目的 {Neon/Astra}。请先读 e:\codex\SKILL\PLAN.md 和 HANDOFF.md（如有），
执行 §7 表格里的 {R1} 任务，严格遵守 §5 美术规范与 §5.8 红线（参考 参考手绘风/ 下的 PDF）。
只改自己负责的文件。无法确认的接口/路径先标出来问我，不要猜。
完成后：在 HANDOFF.md 追加交接记录；若下一轮是 Claude 评审，把 1440/375、浅/深色截图存到 review/。
```

Claude 评审轮用：
```
读 e:\codex\SKILL\PLAN.md §5 与 HANDOFF.md 最后一条，查看 review/ 下截图，
按 §5.8 出修改清单写入 REVIEW-{1/2}.md，要具体到组件和 CSS 值。不读代码。
```
