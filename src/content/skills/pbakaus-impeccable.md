---
name: Impeccable
slug: pbakaus-impeccable
link: https://github.com/pbakaus/impeccable
source: github
draft: true
category: 网页与界面
summary: 让编码助手评审页面布局、配色与可读性，按优先级列出问题，再逐块调整界面。
tags: [前端, 设计, 可访问性]
tools: [claude, codex, agy]
install: npx impeccable install
addedAt: 2026-12-04
---

## 什么时候用

页面能用了，但读者找不到主按钮，或切到深色后小字很难读时，可以让 Impeccable 帮忙定位问题。用 `critique` 看信息层级和操作路径，用 `audit` 检查对比度、响应式布局和性能。

## 使用方法

安装后重新加载编码工具。在 Codex 中输入 `$impeccable init`，说明产品面向谁、主要任务是什么，以及要保留哪些视觉特征。选一个具体页面做评审，确认优先级后再修改。

## 示例提示词

> 检查收藏页在 375px 下的分类导航。指出哪些文字难读、当前分类是否完整可见。保留纸张底纹和手绘边框，给出最小修改方案。

## 如何验收

用同一组长短标题分别查看手机和桌面布局，再切换浅色与深色。自动检查只能覆盖部分问题，仍需实际走一遍查找和打开条目的流程。
