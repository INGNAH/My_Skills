---
name: 趣味 Codex PPT
slug: ningzimu-codex-ppt-skill
category: 文档类
summary: 用 Codex 把材料组织成风格统一的图像式演示稿。
link: https://github.com/ningzimu/codex-ppt-skill
source: github
installed: false
addedAt: 2026-10-13
tags:
  - 文档类
  - 演示
---

## 适用场景与用法

适合视觉提案。先确定页数和叙事顺序，试做一页，确认画面与字量后批量生成。

## 示例提示词

> 把旅行笔记做成六页绘本式分享，每页只保留一句旁白。

## 注意事项

图像中的文字修改成本较高，生成前先校对。

## 收录原文

这个 skill 主要给大家提供一个还不错的 PPT 生成流程。为了尽量通用，它的流程设计会稍微复杂一些；复杂也会带来不稳定性或者冗余性。比如它同时兼容 Codex 内置生图和 API/CLI fallback 生图，也会兼容有无子 agent 可用这两种情况，但大部分人日常使用时其实只会固定走其中一条路线。
