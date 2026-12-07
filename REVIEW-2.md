# REVIEW-2 · R6 美术评审 #2（最终，Claude）

依据：PLAN.md §5、HANDOFF.md R4 / R5 / R5.1 记录、`review/` 根目录 16 张（home、category-文档类、detail-PPT 制作流程、draft-impeccable，各 1440 / 375 × 浅 / 深），并抽看了 `review/site/` 里的 category-game、poseatlas、handraw-style。
只看图，没读代码。选择器名称是示意，以实际类名为准。取色、字高、横线位置用 Pillow 从截图量出（1px = 1 CSS px）。

## 一、REVIEW-1 落实情况

| 项 | 结果 |
|---|---|
| P0-1 行优先 grid | ✅ 分类页 1440 排成 4+1，首页横读日期有序 |
| P0-2 375 贴纸条 | ✅ 首屏露出 3 个以上贴纸，分类页选中项滚到中间，「新增」已隐藏 |
| P0-3 375 选中单层 | ✅ |
| P1-1 深色描边 | ✅ 卡片框退到标题之后 |
| P1-2 深色胶带 | ✅ 分类色能认出来 |
| P1-3 数字字号 | ⚠️ 日期字高 10→11px，有改善；见 P2-3 |
| P1-4 侧栏对齐 | ✅ 8 项文字左起点都在 x=88 |
| P1-5 色点描边 | ✅ 选中项色点在黄底上看得见 |
| P1-6 涂抹形状 | ✅ 两端不等宽，有马克笔感 |
| P2-1 / P2-2 | ✅ 回退 ZCOOL + 字距；底栏补标签 |

## 二、§5.8 红线逐条结论（全站）

| # | 红线 | 结论 | 依据 |
|---|---|---|---|
| 1 | 字号、对比度 | **通过** | 最小文字（标签、信息栏标签、印章「待评」）字高 12–13px，符合 13px 字号。浅色 `--sub` 对卡片 4.9:1、对纸面 4.6:1；深色 `--sub` 7.0:1，正文 10.9:1，引用块 9.7:1 |
| 2 | ±1° 倾斜 | **通过** | 首页、分类页、同类推荐卡倾斜一致；详情主卡、正文纸、信息栏不倾斜，合理 |
| 3 | 装饰不抢标题 | **卡片通过；详情页需调** | 详情主卡标题只比正文大一档，最醒目的是黄色「打开链接」按钮 → P1-2 |
| 4 | 三种字体 | **通过** | |
| 5 | reduced-motion | **以 QA.md 为准** | 静态图无法验证，R5 已实测通过 |
| 6 | 禁用风格 | **通过** | |

## 三、最终修改清单

### P0-1 详情页正文：横线压在文字中间
- 位置：`src/pages/skills/[slug].astro` 正文纸（`.prose` 或同等容器）
- 实测：`detail-1440-light` 横线在 y=433、461、489…，间距是 28px，没问题。但文字行的上下范围是 y=452–470，y=461 那条线正好从字的中间横穿过去，看起来像删除线。「收录原文」那段两行字都被线穿过（`detail-*`、`draft-impeccable-*`、`review/site/skills-*` 都一样，375 也有）。标题上下还各有一条线，把标题框在里面，像表格。
- 原因：横线画在整个容器背景上，标题和段落的外边距不是 28px 的倍数，每遇到一个标题，文字就和横线错开一次。
- 改法：横线不再画在容器上，改为画在每个段落自己身上，线永远落在每行底部：
  ```css
  .prose{ background:none; }
  .prose :is(p, li){
    line-height:28px;
    background-image:linear-gradient(transparent 27px, var(--rule) 27px);
    background-size:100% 28px;
  }
  .prose :is(h2, h3, blockquote, pre){ background:none; }
  .prose h2{ margin:28px 0 8px; line-height:1.4; border:0; }
  ```
  `--rule` 浅色沿用现值 `#ece8df`，深色用 `rgba(217,214,195,.10)`。
- 验收：放大看任何一行字，横线都在字的下方 3–6px，不穿过笔画。

### P1-1 详情页 GitHub 头像空圈
- 位置：`src/components/RepoInfo.astro` 的头像（逻辑归 Astra，样式归 Neon）
- 现象：`detail-*`（zarazhangrui）、`draft-impeccable-*`（pbakaus）、`handraw-style` 的 GitHub 行头像是一个空心圆圈，像图片没加载出来；`poseatlas` 正常显示头像。
- 改法：头像加载失败或为空时不显示空圈。`<img onerror="this.hidden=true">`，或者直接不渲染 `<img>`，改用 Astra 的 `Icon`（16px，`currentColor`），图标名可新增 `github`（由 Astra 画，§5.7 风格）。头像正常时保持 `18px`，加 `border:1.5px solid var(--line); border-radius:50%`。
- 截图若在离线环境截的，请 R7 先确认线上是否也是空圈，再决定改不改。

### P1-2 详情页主卡：标题不够大，胶带太小
- 位置：`[slug].astro` 主卡
- 现象：主卡宽约 1400px，标题「PPT 制作流程」字高 24px（约 28px 字号），只比 20px 的卡片标题大一档，视觉重心落在黄色按钮上；顶部 46×14 的胶带放在 1400px 宽卡的正中，显得很小，像一个误点。
- 改法：
  - 标题 `font-size:36px; line-height:1.25;`，`<640px` 为 `26px`。
  - 简介 `font-size:16px; max-width:40em;`，`margin-top:8px`。
  - 主卡胶带 `width:72px; height:18px; left:56px; transform:rotate(-3deg);`（不再居中）。只改主卡，瀑布流卡片保持 46×14 居中。

### P1-3 推荐印章没有倾斜
- 位置：`[slug].astro` 右上印章
- 现象：「待评」文字是水平的，看不出 §5.6 要求的 -6°。
- 改法：印章整体 `transform:rotate(-6deg);`。未评分的虚线状态保留 `opacity` 现值；有评分时用 `--accent` 描边 2px 实线，数字用 Patrick Hand 22px。

### P1-4 信息栏「来源链接」标签和值贴在一起
- 位置：`RepoInfo.astro` / 信息栏行
- 现象：其他行的值都靠右、和标签隔得很开，唯独「来源链接」的值很长，从左边 15px 处就开始，读起来像一串连着的字；GitHub 那一行标签比值低约 4px，基线没对齐。
- 改法：值列最多占 70% 宽（`max-width:70%`，超出省略），让它和其他行一样靠右；每行 `display:grid; grid-template-columns:auto minmax(0,1fr); column-gap:16px; align-items:baseline;`，值列 `text-align:right; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;`。

### P1-5 375 分类条左侧截断没有渐隐
- 位置：`Sidebar.astro` `<1024px`
- 现象：`category-375-*` 选中项滚到中间后，左边露出半个贴纸「3」，是硬切；右边已经有渐隐，两边不一致。
- 改法：遮罩改成两侧都有：`mask-image:linear-gradient(90deg,transparent,#000 20px,#000 calc(100% - 24px),transparent);`。滚动位置在最左时可以去掉左侧渐隐（加 `.at-start` 类），不做也可以接受。

### P2-1 首页同行卡片底部高低不齐
- 位置：`global.css` 列表 + `SkillCard.astro`
- 现象：改成 grid 后不再是瀑布流，同一行卡片高度不同，底部虚线和日期在同一行里高低不一（首页第 3 行 Dashi PPT 的底边比探索技能、小说改编低 28px）。看上去像没对齐，不像有意的错落。
- 改法（建议做）：`.masonry{ align-items:stretch; }`，卡片 `display:flex; flex-direction:column;`，底栏 `margin-top:auto;`。这样每行底部虚线对齐，倾斜不受影响。

### P2-2 面包屑箭头
- 位置：`[slug].astro` 面包屑
- 现象：分隔符是普通字符「›」，§5.6 要求手写体箭头。
- 改法：换成 `Icon name="chevron-right" size={12}`（Astra 新画一个），`margin:0 6px; color:var(--sub);`。没有新图标前可以保持现状。

### P2-3 Patrick Hand 的 1 和 7
- 现象：Patrick Hand 的「1」带钩，「7」像「ꞁ」，`2026-11-03`、`121,746`、`共 19 项` 放大后要分辨一下才读得出。属于字体本身的字形，§5.2 规定用它，不换字体。
- 改法：日期和星标数字 `font-size` 再加 1px（15→16px），`letter-spacing:.03em`。不改也不算违规。

## 四、不用改的
- 深色模式、侧栏、卡片标签行、复制按钮与安装命令框、行内代码、引用块、同类推荐卡：都符合 §5。
- 草稿页没有「草稿」标记：草稿本来就被站点过滤，不需要标记。

## 五、交给 R7
- P0-1、P1-2~P1-5、P2-1 归 Neon（详情页、布局、tokens）；P1-1 头像回退逻辑、`github` / `chevron-right` 图标归 Astra，若由一人收尾，请在 HANDOFF 写明。
- 做完重截 `detail-*`、`draft-impeccable-*`、`category-375-*`、`home-1440-*`，重点放大看正文横线。
