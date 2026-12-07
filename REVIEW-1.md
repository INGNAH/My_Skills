# REVIEW-1 · R3 美术评审 #1（Claude）

依据：PLAN.md §5、HANDOFF.md R2 记录、`review/` 下 8 张截图（home / category-文档类 × 1440 / 375 × light / dark）。
只看图，没读代码。组件按 HANDOFF R1 的文件清单定位；选择器名称是示意，以实际类名为准。截图取色和字高用 Pillow 量出（1px = 1 CSS px）。

## 一、§5.8 红线逐条结论

| # | 红线 | 结论 | 依据（截图实测） |
|---|---|---|---|
| 1 | 正文 ≥14px，文字 ≥13px，深色对比度 ≥4.5:1 | **通过，有 1 处观感问题** | 文字对比度：浅色正文 `#4a4036` / 卡片 9.9:1，`--sub` `#7a6e60` / 卡片 4.9:1、/ 纸面 4.6:1；深色正文 10.9:1，`--sub` 7.0:1。观感问题：Patrick Hand 数字字高只有 10px（日期、侧栏计数、「共 19 项」），中文分类小字字高 12px，数字明显比旁边中文小一号 → 见 P1-3 |
| 2 | ±1° 固定倾斜 | **通过** | 1440 首行 4 张卡上边沿左右高差 ≤3px / 215px ≈ 0.8°；同一卡片在首页与分类页倾向一致 |
| 3 | 装饰不抢标题 | **浅色通过；深色不通过** | 深色卡片描边 `#d9d6c3` 与标题色 `#eeeadb` 几乎同亮，2px 亮框阵列比标题更抢眼 → P1-1。深色胶带发灰发脏 → P1-2 |
| 4 | 只用三种字体 | **通过** | ZCOOL KuaiLe / Noto Sans SC / Patrick Hand 均已加载。拉丁字母在 ZCOOL 下偏硬（`comfy`、`flow`、`Codex`）→ P2-1 |
| 5 | reduced-motion | **静态图无法验证** | 留给 R5 实测 |
| 6 | 禁用风格 | **通过** | 无渐变紫、玻璃拟态、默认蓝链、大圆角弥散阴影 |

此外有 3 个布局问题不在红线内，但影响首屏可用性，列为 P0。

## 二、修改清单

### P0-1 分类页 1440：5 张卡排成 1+2+2+0，第 4 列空着
- 位置：`src/styles/global.css` 瀑布流容器（首页、分类页共用）
- 现象：`category-1440-*` 第 1 列 1 张、第 2/3 列各 2 张、第 4 列空；首页 19 张按「列优先」排，第 1 列全是 12-04 的新条目，横着读日期是乱序的（12-04、12-03、11-23、10-13）。375 单列顺序正常。
- 改法：当前卡片都没有封面，高度差很小，改用行优先的 grid，牺牲不明显的错落换取顺序正确和列不塌陷。
  ```css
  .masonry{ display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:32px 28px; align-items:start; }
  @media (min-width:1440px){ .masonry{ grid-template-columns:repeat(4,minmax(0,1fr)); } }
  @media (max-width:1023px){ .masonry{ grid-template-columns:repeat(2,minmax(0,1fr)); } }
  @media (max-width:639px){ .masonry{ grid-template-columns:1fr; gap:28px; } }
  ```
- 行间距 32px 给胶带（上凸约 7px）和硬投影留空。以后若加了封面图、高度差变大，再换 JS masonry，不在本轮。

### P0-2 375：分类贴纸条首屏只露出 1.4 个分类
- 位置：`src/components/Sidebar.astro` 的 `<1024px` 样式
- 现象：「＋ 新增 Skill」固定在贴纸条右侧，占了约 105px（可视宽度的 1/3）；「网站」被截成「网」；分类页看不到选中的「文档类」，只看到未选中的「全部技能」，用户无法判断当前在哪个分类。
- 改法：
  1. `<640px` 隐藏「新增 Skill」（R1 已做成可配置隐藏），或把它放进滚动轨道末尾，不再固定占位。
  2. 去掉贴纸条外层大框：`border:0; box-shadow:none; background:transparent; padding:0;`，左右各省出约 14px。
  3. 轨道 `display:flex; gap:8px; overflow-x:auto; scroll-snap-type:x proximity; scrollbar-width:none; padding:4px 16px 8px; margin:0 -16px;`（贴边滚动，给倾斜和投影留 4/8px）。
  4. 页面加载后把选中项滚到可视区中间：`activeEl.scrollIntoView({inline:'center', block:'nearest', behavior:'instant'})`。
  5. 截断处现在是一条硬切线，改成右侧 24px 渐隐：`mask-image:linear-gradient(90deg,#000 calc(100% - 24px),transparent);`
- 验收：375 首屏至少露出 3 个完整贴纸，分类页的「文档类」处于可视区且是黄色。

### P0-3 375：选中贴纸是「外框 + 缝 + 内黄块」双层
- 位置：`Sidebar.astro`，选中项在 `<1024px` 的样式
- 现象：`home-375-*` 的「全部技能」外面一圈 1px 描边框，里面再缩进约 4px 一块黄底，像两个按钮叠在一起。
- 改法：`<1024px` 选中贴纸改成单层：`background:var(--accent); border:2px solid var(--line); color:#3a3026;`，隐藏内缩的涂抹层（伪元素 `display:none`）。贴纸本身保留 `--r-hand` 圆角和 `transform:rotate(-1deg)`，桌面端的马克笔涂抹不变。

### P1-1 深色：卡片描边太亮，压过标题
- 位置：`src/styles/tokens.css` 深色主题
- 实测：深色 `--line` = `#d9d6c3`，卡片底 `#26332e`；标题 `#eeeadb`。
- 改法：深色 `--line: #8f998f;`（与卡片底约 4.3:1，高于非文字 UI 的 3:1，又明显暗于标题）。侧栏框、搜索框、主题按钮共用 `--line`，会一起变柔，这是想要的效果。
- 若顶部分隔虚线、卡片内虚线也用 `--line`，深色下再降一档：`opacity:.6`。

### P1-2 深色：胶带灰脏，分类色认不出来
- 位置：`tokens.css` 深色马卡龙色 + `src/components/Tape.astro`
- 现象：深色下知识类胶带采样 `#707e86`、游戏类 `#6b7f68`，网站/文档类是米灰、灰粉，看上去都是同一块灰胶布，起不到分类色作用。
- 改法：深色单独给一组粉笔色，胶带不透明度提到 `.85`：
  ```css
  [data-theme="dark"]{
    --m1:#e7b7cd; --m2:#c2aee8; --m3:#9fd5d1; --m4:#b2d29d; --m5:#ebc78c; --m6:#a8c3e8;
    --tape-opacity:.85;
  }
  ```
  胶带保持 46×14、-2°，不加阴影、不加高光，免得抢标题。

### P1-3 Patrick Hand 数字偏小
- 位置：`SkillCard.astro` 日期、`Sidebar.astro` 计数、首页/分类页标题右侧「共 N 项」
- 实测：数字字高 10px，同排中文 12–13px。「共 19 项」里的 19 比「共」「项」小一圈。
- 改法：凡是 `font-family:var(--num)` 的地方 `font-size:15px; line-height:1;`，颜色保持 `--sub`。侧栏选中项的计数同样 15px。

### P1-4 桌面侧栏：「全部技能」与下面分类文字没对齐
- 位置：`Sidebar.astro`
- 现象：「全部技能」没有色点，文字从 x≈68 起；其余 7 项「图标 + 色点 + 文字」，文字从 x≈84 起，左边缘差 16px。
- 改法：「全部技能」前保留一个同尺寸的空色点占位（`visibility:hidden`），让 8 项文字起跑线一致。不建议把色点挪到文字右边，右边已经有计数，会挤。

### P1-5 侧栏选中项的色点消失在黄底里
- 位置：`Sidebar.astro`
- 实测：文档类粉点 `#f5d6e6` 对黄底 `#f4c95d` 只有 1.2:1；深色下点的描边也变成黄色，整个点糊进黄底。
- 改法：色点统一加深色描边 `box-shadow:0 0 0 1.5px #3a3026;`（浅色、深色、选中、未选中都用这一个值，深色下未选中的点也因此更清楚）。色点直径保持当前约 8px。

### P1-6 桌面选中态涂抹太像圆角矩形
- 位置：`Sidebar.astro` 选中涂抹层
- 现象：§5.4 要求马克笔涂抹（不规则 + 轻微倾斜），截图中是四角接近相同的圆角矩形，只有轻微倾斜。
- 改法：`border-radius:4px 16px 6px 14px / 12px 6px 14px 5px; transform:rotate(-1deg) skewX(-2deg);`，左右各外扩 4px（`inset:2px -4px`），右端比左端略宽，像一笔刷过去。不用渐变、不用阴影。

### P2-1 标题里的拉丁字母
- 位置：`tokens.css` 的 `--disp`
- 现象：ZCOOL KuaiLe 的英文偏方硬，`comfy白垩光插件`、`反重力调用flow` 中 f、y 字形别扭，`趣味Codex PPT` 中西文挤在一起。
- 改法（先试再定）：`--disp:"Patrick Hand","ZCOOL KuaiLe","Noto Sans SC",...`。Patrick Hand 没有中文字形，中文仍走 ZCOOL，不新增字体。试完截 1440 浅色对比：如果英文比中文细太多、显得发虚，就回退原顺序，只给标题加 `letter-spacing:.02em`。
- 中西文之间的空格（`趣味 Codex PPT`）属于数据，归 Astra 在收录流程里统一，不改样式。

### P2-2 卡片底栏左侧空着（可选）
- 现象：所有卡片底栏只有右下日期。原因是评分留给用户填、工具字段为空，属于数据未填，结构没错。
- 建议：先不动。用户补了评分后再看效果；如果仍然大面积为空，R4 可考虑在底栏左侧显示最多 2 个标签（13px，`--sub`），这属于新增展示内容，需要用户点头。

## 三、交给 R4 / R5 的提醒
- R4（Neon）：P0、P1 全部属于 tokens.css / global.css / Sidebar / SkillCard / Tape，都归 Neon。做完请重截同样 8 张图放进 `review/`。
- R4 详情页沿用本单结论：深色描边用新 `--line`；推荐印章、复制印章都不能比大标题更亮、更大。
- R5（Astra）：重点测 reduced-motion（卡片 hover 扶正上浮、主题切换、复制印章）、375 分类贴纸条滚入选中项、深色胶带新色值的对比。
