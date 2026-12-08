# REVIEW-5 · R13 美术评审（收录弹窗分类 / 备注 / 「其他」分类）

依据 PLAN.md §5 与 §5.8 红线，审阅 `review/r13/` 6 张 2x DPR 截图（弹窗 1440 浅/深色、下拉展开、375 浅色，侧栏「其他 0」，「其他」空状态页）。

## 总体结论
有条件通过。弹窗手绘描边、黄色马克笔主按钮、胶带、深色黑板配色与整站一致，无系统默认蓝、无玻璃拟态，字号 ≥13px，深色对比度目测达标。侧栏「其他 0」显示正常。需修 1 项 P0、4 项 P1、4 项 P2。

## P0 · 375px 暂存条目被挤坏（CollectModal.astro 暂存列表条目）
- 名称、分类 chip、删除按钮挤一行，日期被挤到下一行，链接在单词中间断开（paper-gr / ain-lab）且带虚线下划线，显得碎。
- 修改：条目头部改 `display: grid; grid-template-columns: 1fr auto; gap: 4px 8px;`，名称 + chip 一行，日期独立小字行（`font-size: 13px; color: var(--sub)`）。链接改单行省略 `white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%;`，默认去掉虚线下划线，hover 时再加 `1px dashed`。
- 分类下拉浮层 `max-height: 260px; overflow: auto;`，层级高于条目。

## P1
1. **无备注条目下边距**：链接虚线与卡片下边框几乎贴住。条目 `padding: 12px 16px 14px`，链接 `line-height: 1.6`。
2. **分类下拉触发器对齐**：文字居中、箭头偏上。改 `justify-content: space-between; text-align: left; padding: 6px 12px;`，箭头换成与排序下拉相同的 SVG chevron（14px、stroke-width 2）并垂直居中，两处下拉共用同一套样式。
3. **下拉菜单项**：项高偏大。`padding: 6px 12px; font-size: 14px;`，选中项黄色涂抹改为与侧栏一致的 `--r-hand` + `rotate(-1deg)`。
4. **「其他」空状态**：一行字 + 横贯整行虚线框，留白过多。`.empty-note` 改 `max-width: 520px; margin: 48px auto 0; padding: 32px 24px; text-align: center; border-radius: var(--r-hand);`，顶部加该分类色胶带（46×14、-2°），文案下加一行 13px `var(--sub)` 引导：「点左下「收录」添加第一条」。

## P2
1. 「仓库名称」聚焦出现双层框：去掉外层虚线 outline，统一为 R12 的手绘聚焦态（`box-shadow: 0 0 0 2px var(--accent)`）。
2. 暂存条目的分类 chip 底色改用对应分类马卡龙色（`--m1`…`--m6`），与卡片胶带呼应。
3. 备注字数「0/200」与标签对齐：`align-items: baseline`。
4. 375 底部提示「处理收录队列」被断成「队/列」：加 `text-wrap: balance`。

## 验收
修完后重截 `review/r13/` 对应图，`npm run build` 28 页零警告，375px 零横滚。
