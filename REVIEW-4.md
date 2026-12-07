# REVIEW-4 · R12 美术评审（Neon）

依据 [PLAN.md §5](file:///E:/codex/SKILL/PLAN.md#L120-L151) 与 [手绘风看板_提示词与代码.pdf](file:///E:/codex/SKILL/参考手绘风/手绘风看板_提示词与代码.pdf)，逐图审阅 `review/r12/` 共 6 张 2x DPR 截图（首页 1440 浅/深色、首页 375 浅色、详情页 1440 浅/深色含打分与已安装态、详情页 375 浅色）。

## 总体结论

整体高度符合手绘手账风：米白点阵纸与黑板粉笔质感、不规则 8 值圆角、三款网络字体（`ZCOOL KuaiLe` / `Noto Sans SC` / `Patrick Hand`）加载正常，6 张图均无水平溢出。本轮新增的 3 项排序框（2px 描边 + 手绘体）、手绘风面包屑、详情页「本地状态」手绘滑条开关均视觉和谐。

存在 **1 项 P0、3 项 P1、1 项 P2** 需修复：

## P0 · 详情页 5 星打分点亮色未统一（`skills/[slug].astro`）
1. 在 `detail-1440-dark.png` 中，右上角圆形印章内的 `★ 4` 为荧光笔黄（`var(--accent)`），但下方 5 颗可点击星星点亮的前 4 颗显示为浅米白色，与印章及首页卡片星级颜色脱节，且与未点亮星区分度不足。
2. **修改建议**：5 星打分控件的点亮/悬停态星星统一使用与卡片星星及印章一致的色值——浅色 `#d99b26`、深色 `var(--accent)`。

## P1 · 排版与裁切修复
1. **详情页 375px 窄屏标题与简介被右侧 5 星挤压**（`skills/[slug].astro`）：
   - 在 `detail-375-light.png` 中，`.hero-top` 左右并排，右侧 5 颗星横排宽度拉宽了 `.rating-widget`，导致左侧简介被挤成 3 行半（末行孤字「词。」）。
   - **修改建议**：在 `@media (max-width: 639px)` 下，将 `.hero-summary` 放到 `.hero-top` 之下全宽展示，或缩小窄屏下 5 颗星按钮的横向占位（如按钮宽 `22px`、`gap: 1px`、星标 `15px`），避免挤压主标题与简介。
2. **详情页「来源链接」末尾手绘 `↗` 箭头被裁切**（`skills/[slug].astro`）：
   - 1440 与 375 详情页的「项目信息 → 来源链接」行（`github.com/yang0/handra…`）末尾外链箭头被 `overflow: hidden` 截掉。
   - **修改建议**：`.ledger-ext-link` 使用 `display: inline-flex; align-items: center; gap: 4px; max-width: 100%; min-width: 0;`，将 `overflow: hidden; text-overflow: ellipsis; white-space: nowrap;` 移到内部文字 `<span>` 上，箭头 `<Icon>` 加 `flex-shrink: 0`。
3. **首页 375px 搜索框 placeholder 被截断**（`SearchBar.astro`）：
   - `home-375-light.png` 中搜索框只显示到「搜索技能、简介，或」，最核心的 `#标签…` 提示被裁掉。
   - **修改建议**：将 `placeholder` 精简为 `搜索技能或 #标签…`，确保 375px 下完整可见。

## P2 · §5.8 字号红线兜底
- 检查详情页 5 星下方状态提示（`#detail-rating-status`）与本地状态开关下方提示（`#detail-installed-status`）的 `font-size`，确保严格 `>= 13px`（符合 §5.8 红线「任何文字 ≥ 13px」）。

## 附记（环境提醒）
- CodeBuddy 截图时发现原 4321 端口 dev server 存在 Vite CSS 模块缓存过期（导致「本地状态」滑条曾渲染为旧样式），后续验收前需重启 4321 dev server。
