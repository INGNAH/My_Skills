# REVIEW-3 · R8 美术评审（Claude）

只看 review/r8/ 截图（detail-impeccable 1440 浅色、375 深色，modal 1440 浅色）。弹窗整体通过 §5.8，无需修改。

## P0 · 详情页按钮行（[slug].astro）
1. 375 下三项各占一行，复制按钮掉到命令下面，过于松散。改为：
   - 「查看 GitHub 项目」和「收藏」保持同一行（GitHub 按钮 `flex: 1`，收藏按钮宽度自适应）；
   - 安装命令框单独占满一行（`width: 100%`），命令文字和复制按钮在同一行：命令 `flex: 1; min-width: 0; overflow-x: auto; white-space: nowrap`，复制按钮固定在右侧，**只显示 copy 图标**（加 `aria-label="复制安装命令"`），点击区域 ≥ 36×36。
2. 1440 下命令框太短，像个小标签。改为 `flex: 1 1 320px; max-width: 520px`，高度和左侧两个按钮一致（同样的 2px 描边和高度，不用虚线框，背景用 `--chip`），复制按钮同样只显示图标、放在框内右侧。

## P1
- 数据行（Stars/Forks/推送）在 impeccable 截图里没有显示（缺缓存数据，符合预期）。请确认 detail-github-* 截图里数据行和按钮行之间有虚线分隔，上下间距 16px。

## 验收
改完后重截 review/r8/detail-*（8 张），npm run build 通过，375 零横滚。
